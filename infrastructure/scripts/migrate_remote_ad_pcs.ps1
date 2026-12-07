<#
.SYNOPSIS
  Migra remotamente estacoes Windows do dominio AD (que respondem ping em outras redes/unidades)
  do modo usuario legado (%LocalAppData%\IpojucaRMM) para o Servico Corporativo PulsoRMMService (LocalSystem),
  sem precisar ir fisicamente ao local e preservando o cadastro/historico no painel.

.EXAMPLE
  # Execute em um PowerShell aberto como Administrador de Dominio:
  .\migrate_remote_ad_pcs.ps1 -Targets "10.200.5.12","10.200.5.15","USF-REC-03"

.EXAMPLE
  # Ou usando um arquivo texto (1 IP ou hostname por linha):
  .\migrate_remote_ad_pcs.ps1 -TargetsFile ".\pcs_distantes.txt"
#>
param(
  [string[]]$Targets = @(),
  [string]$TargetsFile = "",
  [string]$InstallerPath = (Join-Path $PSScriptRoot "..\..\backend\public\IpojucaRMM-Setup.exe")
)

$ErrorActionPreference = 'Stop'

if ($TargetsFile) {
  if (-not (Test-Path $TargetsFile)) {
    throw "Arquivo de lista nao encontrado: $TargetsFile"
  }
  $fileItems = Get-Content $TargetsFile | ForEach-Object { $_.Trim() } | Where-Object { $_ -and -not $_.StartsWith("#") }
  $Targets = @($Targets) + @($fileItems)
}

$Targets = @($Targets | Where-Object { $_ } | Select-Object -Unique)
if ($Targets.Count -eq 0) {
  Write-Host "Uso: .\migrate_remote_ad_pcs.ps1 -Targets '10.200.5.12','PC-UNIDADE-01'  (ou -TargetsFile pcs.txt)" -ForegroundColor Yellow
  exit 1
}

if (-not (Test-Path $InstallerPath)) {
  throw "Instalador nao encontrado em: $InstallerPath. Informe -InstallerPath com o caminho do IpojucaRMM-Setup.exe."
}

$InstallerFull = (Resolve-Path $InstallerPath).Path
Write-Host "==================================================================" -ForegroundColor DarkGreen
Write-Host " PULSO RMM - MIGRACAO REMOTA PARA SERVICO (DOMINIO AD)" -ForegroundColor Green
Write-Host " Instalador: $InstallerFull" -ForegroundColor Gray
Write-Host " Alvos: $($Targets.Count) estacao(oes)" -ForegroundColor Gray
Write-Host "==================================================================" -ForegroundColor DarkGreen
Write-Host ""

$results = @()

foreach ($pc in $Targets) {
  Write-Host "[$pc] Testando conectividade (ping)..." -ForegroundColor Cyan
  if (-not (Test-Connection -ComputerName $pc -Count 1 -Quiet -ErrorAction SilentlyContinue)) {
    Write-Host "  [OFFLINE] Sem resposta ao ping." -ForegroundColor Yellow
    $results += [pscustomobject]@{ Target = $pc; Status = "OFFLINE"; Method = "-"; Detail = "Sem ping" }
    continue
  }

  $remoteStaging = "\\$pc\C$\Windows\Temp\IpojucaRMM-Setup.exe"
  $localExecPath = "C:\Windows\Temp\IpojucaRMM-Setup.exe"
  try {
    Copy-Item -Path $InstallerFull -Destination $remoteStaging -Force -ErrorAction Stop
    Write-Host "  [1/3] Binario copiado para $remoteStaging" -ForegroundColor Gray
  } catch {
    Write-Host "  [ERRO SMB] Falha ao copiar para \\$pc\C$ (verifique permissao Admin de Dominio e porta 445): $($_.Exception.Message)" -ForegroundColor Red
    $results += [pscustomobject]@{ Target = $pc; Status = "ERRO_SMB"; Method = "-"; Detail = $_.Exception.Message }
    continue
  }

  $executed = $false
  $usedMethod = ""

  # Metodo 1: WinRM (Invoke-Command)
  if (-not $executed) {
    try {
      Invoke-Command -ComputerName $pc -ErrorAction Stop -ScriptBlock {
        param($exe)
        & $exe --install-machine --silent
      } -ArgumentList $localExecPath | Out-Null
      $executed = $true
      $usedMethod = "WinRM"
    } catch {}
  }

  # Metodo 2: Tarefa Agendada Remota como SYSTEM (funciona sem WinRM, usando apenas SMB/RPC do AD)
  if (-not $executed) {
    try {
      $taskName = "PulsoRMM_RemoteMigrate"
      & schtasks.exe /S $pc /Create /RU "SYSTEM" /TN $taskName /TR "`"$localExecPath`" --install-machine --silent" /SC ONCE /ST 00:00 /F 2>&1 | Out-Null
      if ($LASTEXITCODE -eq 0) {
        & schtasks.exe /S $pc /Run /TN $taskName 2>&1 | Out-Null
        if ($LASTEXITCODE -eq 0) {
          $executed = $true
          $usedMethod = "SCHTASKS_SYSTEM"
          Start-Sleep -Seconds 8
        }
        & schtasks.exe /S $pc /Delete /TN $taskName /F 2>&1 | Out-Null
      }
    } catch {}
  }

  # Metodo 3: WMI (Win32_Process.Create)
  if (-not $executed) {
    try {
      $wmiRes = Invoke-CimMethod -ComputerName $pc -ClassName Win32_Process -MethodName Create -Arguments @{
        CommandLine = "`"$localExecPath`" --install-machine --silent"
      } -ErrorAction Stop
      if ($wmiRes.ReturnValue -eq 0) {
        $executed = $true
        $usedMethod = "WMI_CIM"
        Start-Sleep -Seconds 8
      }
    } catch {}
  }

  if (-not $executed) {
    Write-Host "  [ERRO EXEC] Nao foi possivel disparar remotamente (WinRM, Schtasks e WMI bloqueados por firewall local)." -ForegroundColor Red
    Write-Host "              Dica: use a GPO infrastructure\scripts\gpo_startup_pulso_rmm.cmd para migrar no proximo boot." -ForegroundColor DarkYellow
    $results += [pscustomobject]@{ Target = $pc; Status = "ERRO_EXEC"; Method = "-"; Detail = "Firewall bloqueou WinRM/RPC; use GPO" }
    continue
  }

  Write-Host "  [2/3] Instalacao silenciosa disparada via $usedMethod. Verificando servico PulsoRMMService..." -ForegroundColor Gray
  Start-Sleep -Seconds 4
  $svcStatus = "DESCONHECIDO"
  try {
    $svc = Get-Service -ComputerName $pc -Name "PulsoRMMService" -ErrorAction Stop
    $svcStatus = $svc.Status.ToString()
  } catch {
    $svcStatus = "NAO_VERIFICADO"
  }

  # Limpeza do binario temporario remoto
  try { Remove-Item -Path $remoteStaging -Force -ErrorAction SilentlyContinue } catch {}

  if ($svcStatus -eq "Running") {
    Write-Host "  [3/3] OK! PulsoRMMService em execucao em $pc." -ForegroundColor Green
    $results += [pscustomobject]@{ Target = $pc; Status = "MIGRADO_OK"; Method = $usedMethod; Detail = "PulsoRMMService Running" }
  } else {
    Write-Host "  [3/3] Executado via $usedMethod (Status do servico: $svcStatus). Verifique no painel em ~10s." -ForegroundColor Yellow
    $results += [pscustomobject]@{ Target = $pc; Status = "DISPARADO"; Method = $usedMethod; Detail = "Servico=$svcStatus" }
  }
}

Write-Host ""
Write-Host "=== RESUMO DA MIGRACAO ===" -ForegroundColor Cyan
$results | Format-Table -AutoSize
