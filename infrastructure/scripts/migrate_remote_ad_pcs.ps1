<#
.SYNOPSIS
  Migra remotamente estacoes Windows do dominio AD (ou rede local) do modo usuario legado
  (%LocalAppData%\IpojucaRMM) para o Servico Corporativo PulsoRMMService (LocalSystem),
  sem precisar ir fisicamente ao local e preservando o cadastro/historico no painel.

.EXAMPLE
  .\infrastructure\scripts\migrate_remote_ad_pcs.ps1 -Targets "10.200.33.79"

.EXAMPLE
  .\infrastructure\scripts\migrate_remote_ad_pcs.ps1 -Targets "10.200.33.79","10.200.33.80"

.EXAMPLE
  .\infrastructure\scripts\migrate_remote_ad_pcs.ps1 -TargetsFile "C:\Users\vitor.franca\Desktop\pcs.txt"
#>
param(
  [string[]]$Targets = @(),
  [string]$TargetsFile = "",
  [string]$InstallerPath = (Join-Path $PSScriptRoot "..\..\backend\public\IpojucaRMM-Setup.exe"),
  [switch]$UseCurrentUser
)

$ErrorActionPreference = 'Stop'

function Invoke-Native {
  param(
    [Parameter(Mandatory = $true)][string]$FilePath,
    [string[]]$Arguments = @()
  )
  $prevPref = $ErrorActionPreference
  $ErrorActionPreference = 'Continue'
  try {
    $output = & $FilePath @Arguments 2>&1
    $code = $LASTEXITCODE
    $text = (($output | ForEach-Object { $_.ToString() }) -join " ").Trim()
    return [pscustomobject]@{
      ExitCode = $code
      Output   = $text
    }
  } finally {
    $ErrorActionPreference = $prevPref
  }
}

if ($TargetsFile) {
  if (-not (Test-Path $TargetsFile)) {
    throw "Arquivo de lista nao encontrado: $TargetsFile"
  }
  $fileItems = Get-Content $TargetsFile | ForEach-Object { $_.Trim() } | Where-Object { $_ -and -not $_.StartsWith("#") }
  $Targets = @($Targets) + @($fileItems)
}

$Targets = @($Targets | Where-Object { $_ } | Select-Object -Unique)
if ($Targets.Count -eq 0) {
  Write-Host "Uso: .\infrastructure\scripts\migrate_remote_ad_pcs.ps1 -Targets '10.200.33.79'" -ForegroundColor Yellow
  exit 1
}

if (-not (Test-Path $InstallerPath)) {
  throw "Instalador nao encontrado em: $InstallerPath"
}

$InstallerFull = (Resolve-Path $InstallerPath).Path
$cred = $null
$rawUser = ""
$credPass = ""

if (-not $UseCurrentUser) {
  Write-Host "Informe a conta de ADMINISTRADOR (ex.: DOMINIO\usuario.admin ou .\Administrador) na janela que abriu..." -ForegroundColor Yellow
  $cred = Get-Credential -Message "Digite o usuario e senha de Administrador do Dominio (ou .\Administrador para conta local do PC remoto)"
  if (-not $cred) {
    Write-Host "Operacao cancelada pelo usuario." -ForegroundColor Yellow
    exit 1
  }
  $rawUser = $cred.UserName
  $credPass = $cred.GetNetworkCredential().Password
}

Write-Host ""
Write-Host "==================================================================" -ForegroundColor DarkGreen
Write-Host " PULSO RMM - MIGRACAO REMOTA PARA SERVICO (v2.9.4)" -ForegroundColor Green
Write-Host " Instalador: $InstallerFull" -ForegroundColor Gray
Write-Host " Credencial: $(if ($rawUser) { $rawUser } else { "$env:USERDOMAIN\$env:USERNAME (atual)" })" -ForegroundColor Gray
Write-Host " Alvos:      $($Targets.Count) estacao(oes)" -ForegroundColor Gray
Write-Host "==================================================================" -ForegroundColor DarkGreen
Write-Host ""

$results = @()

try {
  foreach ($pc in $Targets) {
    Write-Host "[$pc] Testando conectividade (ping)..." -ForegroundColor Cyan
    if (-not (Test-Connection -ComputerName $pc -Count 1 -Quiet -ErrorAction SilentlyContinue)) {
      Write-Host "  [OFFLINE] Sem resposta ao ping." -ForegroundColor Yellow
      $results += [pscustomobject]@{ Target = $pc; Status = "OFFLINE"; Method = "-"; Detail = "Sem ping" }
      continue
    }

    # Resolve ".\usuario" para "$pc\usuario" (conta local do destino), mantendo "DOMINIO\usuario" intacto
    $targetUser = $rawUser
    $targetCred = $cred
    if ($cred -and $rawUser.StartsWith(".\")) {
      $targetUser = "$pc\$($rawUser.Substring(2))"
      $targetCred = New-Object System.Management.Automation.PSCredential($targetUser, $cred.Password)
    }

    $mappedIpc = $false
    $remoteStaging = "\\$pc\C`$\Windows\Temp\IpojucaRMM-Setup.exe"
    $localExecPath = "C:\Windows\Temp\IpojucaRMM-Setup.exe"

    try {
      if ($targetCred) {
        # Limpa sessao SMB antiga com o mesmo destino (evita erro 1219) e autentica com a credencial informada
        Invoke-Native -FilePath "net.exe" -Arguments @("use", "\\$pc\IPC`$", "/delete", "/y") | Out-Null
        $netRes = Invoke-Native -FilePath "net.exe" -Arguments @("use", "\\$pc\IPC`$", $credPass, "/user:$targetUser")
        if ($netRes.ExitCode -ne 0) {
          throw $netRes.Output
        }
        $mappedIpc = $true
      }

      Copy-Item -Path $InstallerFull -Destination $remoteStaging -Force -ErrorAction Stop
      Write-Host "  [1/3] Binario v2.9.4 copiado para $remoteStaging" -ForegroundColor Gray
    } catch {
      Write-Host "  [ERRO SMB] Falha ao copiar para \\$pc\C`$: $($_.Exception.Message)" -ForegroundColor Red
      $results += [pscustomobject]@{ Target = $pc; Status = "ERRO_SMB"; Method = "-"; Detail = $_.Exception.Message }
      if ($mappedIpc) { Invoke-Native -FilePath "net.exe" -Arguments @("use", "\\$pc\IPC`$", "/delete", "/y") | Out-Null }
      continue
    }

    $executed = $false
    $usedMethod = ""
    $execErrors = @()

    # Metodo 1: Tarefa Agendada Remota como SYSTEM (porta 445 SMB/atsvc — nao depende de WinRM)
    if (-not $executed) {
      $taskName = "PulsoRMM_RemoteMigrate"
      $schAuth = @()
      if ($targetCred) { $schAuth = @("/U", $targetUser, "/P", $credPass) }

      $createArgs = @("/S", $pc) + $schAuth + @("/Create", "/RU", "SYSTEM", "/TN", $taskName, "/TR", "$localExecPath --install-machine --silent", "/SC", "ONCE", "/ST", "00:00", "/F")
      $resCreate = Invoke-Native -FilePath "schtasks.exe" -Arguments $createArgs
      if ($resCreate.ExitCode -eq 0) {
        $runArgs = @("/S", $pc) + $schAuth + @("/Run", "/TN", $taskName)
        $resRun = Invoke-Native -FilePath "schtasks.exe" -Arguments $runArgs
        if ($resRun.ExitCode -eq 0) {
          $executed = $true
          $usedMethod = "SCHTASKS_SYSTEM"
          Start-Sleep -Seconds 8
        } else {
          $execErrors += "SCHTASKS_RUN: $($resRun.Output)"
        }
        $delArgs = @("/S", $pc) + $schAuth + @("/Delete", "/TN", $taskName, "/F")
        Invoke-Native -FilePath "schtasks.exe" -Arguments $delArgs | Out-Null
      } else {
        $execErrors += "SCHTASKS: $($resCreate.Output)"
      }
    }

    # Metodo 2: SCM Remoto via sc.exe (porta 445 SMB/svcctl — usa a sessao IPC$ ja autenticada)
    if (-not $executed) {
      $bootSvc = "PulsoRMM_Bootstrap"
      Invoke-Native -FilePath "sc.exe" -Arguments @("\\$pc", "delete", $bootSvc) | Out-Null
      $binCmd = "cmd.exe /c $localExecPath --install-machine --silent"
      $resScCreate = Invoke-Native -FilePath "sc.exe" -Arguments @("\\$pc", "create", $bootSvc, "binPath=", $binCmd, "start=", "demand")
      if ($resScCreate.ExitCode -eq 0) {
        # sc start dispara cmd.exe /c start como LocalSystem e retorna 1053 (esperado pois cmd nao e servico)
        $resScStart = Invoke-Native -FilePath "sc.exe" -Arguments @("\\$pc", "start", $bootSvc)
        if ($resScStart.ExitCode -eq 0 -or $resScStart.ExitCode -eq 1053) {
          $executed = $true
          $usedMethod = "SCM_SMB445"
          Start-Sleep -Seconds 8
        } else {
          $execErrors += "SC_START($($resScStart.ExitCode)): $($resScStart.Output)"
        }
        Invoke-Native -FilePath "sc.exe" -Arguments @("\\$pc", "delete", $bootSvc) | Out-Null
      } else {
        $execErrors += "SC_CREATE: $($resScCreate.Output)"
      }
    }

    # Metodo 3: WinRM (Invoke-Command)
    if (-not $executed) {
      try {
        $icParams = @{
          ComputerName = $pc
          ErrorAction  = 'Stop'
          ScriptBlock  = { param($exe) & $exe --install-machine --silent }
          ArgumentList = @($localExecPath)
        }
        if ($targetCred) { $icParams.Credential = $targetCred }
        Invoke-Command @icParams | Out-Null
        $executed = $true
        $usedMethod = "WinRM"
      } catch {
        $execErrors += "WinRM: $($_.Exception.Message)"
      }
    }

    # Metodo 4: WMI / DCOM (Win32_Process.Create)
    if (-not $executed) {
      try {
        $cimOpt = New-CimSessionOption -Protocol Dcom
        $cimParams = @{ ComputerName = $pc; SessionOption = $cimOpt; ErrorAction = 'Stop' }
        if ($targetCred) { $cimParams.Credential = $targetCred }
        $cimSess = New-CimSession @cimParams
        try {
          $wmiRes = Invoke-CimMethod -CimSession $cimSess -ClassName Win32_Process -MethodName Create -Arguments @{
            CommandLine = "`"$localExecPath`" --install-machine --silent"
          } -ErrorAction Stop
          if ($wmiRes.ReturnValue -eq 0) {
            $executed = $true
            $usedMethod = "WMI_DCOM"
            Start-Sleep -Seconds 8
          } else {
            $execErrors += "WMI ReturnValue=$($wmiRes.ReturnValue)"
          }
        } finally {
          Remove-CimSession -CimSession $cimSess -ErrorAction SilentlyContinue
        }
      } catch {
        $execErrors += "WMI: $($_.Exception.Message)"
      }
    }

    if (-not $executed) {
      $errDetail = ($execErrors -join " | ")
      Write-Host "  [ERRO EXEC] Binario copiado, mas a execucao remota foi bloqueada: $errDetail" -ForegroundColor Red
      Write-Host "              Dica: use a GPO infrastructure\scripts\gpo_startup_pulso_rmm.cmd para migrar no boot." -ForegroundColor DarkYellow
      try { Remove-Item -Path $remoteStaging -Force -ErrorAction SilentlyContinue } catch {}
      if ($mappedIpc) { Invoke-Native -FilePath "net.exe" -Arguments @("use", "\\$pc\IPC`$", "/delete", "/y") | Out-Null }
      $results += [pscustomobject]@{ Target = $pc; Status = "ERRO_EXEC"; Method = "-"; Detail = $errDetail }
      continue
    }

    Write-Host "  [2/3] Instalacao silenciosa disparada via $usedMethod. Verificando PulsoRMMService..." -ForegroundColor Gray
    Start-Sleep -Seconds 4

    $svcStatus = "DESCONHECIDO"
    $scQuery = Invoke-Native -FilePath "sc.exe" -Arguments @("\\$pc", "query", "PulsoRMMService")
    if ($scQuery.Output -match "RUNNING") { $svcStatus = "Running" }
    elseif ($scQuery.Output -match "STOPPED") { $svcStatus = "Stopped" }
    elseif ($scQuery.Output -match "START_PENDING") { $svcStatus = "StartPending" }

    try { Remove-Item -Path $remoteStaging -Force -ErrorAction SilentlyContinue } catch {}
    if ($mappedIpc) { Invoke-Native -FilePath "net.exe" -Arguments @("use", "\\$pc\IPC`$", "/delete", "/y") | Out-Null }

    if ($svcStatus -eq "Running") {
      Write-Host "  [3/3] OK! PulsoRMMService em execucao em $pc." -ForegroundColor Green
      $results += [pscustomobject]@{ Target = $pc; Status = "MIGRADO_OK"; Method = $usedMethod; Detail = "PulsoRMMService Running" }
    } else {
      Write-Host "  [3/3] Executado via $usedMethod (Status: $svcStatus). Confira no painel em ~10s." -ForegroundColor Yellow
      $results += [pscustomobject]@{ Target = $pc; Status = "DISPARADO"; Method = $usedMethod; Detail = "Servico=$svcStatus" }
    }
  }
} finally {
  $credPass = ""
}

Write-Host ""
Write-Host "=== RESUMO DA MIGRACAO ===" -ForegroundColor Cyan
$results | Format-Table -AutoSize
