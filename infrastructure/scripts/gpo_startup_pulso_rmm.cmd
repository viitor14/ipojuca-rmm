@echo off
REM ============================================================================
REM PULSO RMM IPOJUCA - SCRIPT DE INICIALIZACAO GPO (DOMINIO ACTIVE DIRECTORY)
REM ----------------------------------------------------------------------------
REM Como usar na GPO (gpmc.msc):
REM   1. Copie IpojucaRMM-Setup.exe e este .cmd para o compartilhamento SYSVOL/NETLOGON
REM      Ex.: \\SEU-DOMINIO\NETLOGON\PulsoRMM\
REM   2. Edite a variavel INSTALLER_UNC abaixo com o caminho real do seu dominio.
REM   3. Na GPO: Configuracao do Computador -> Politicas -> Configuracoes do Windows
REM      -> Scripts (Inicializacao/Desligamento) -> Inicializacao -> Adicionar este .cmd
REM   4. No proximo boot, todo PC sem PulsoRMMService migra automaticamente como SYSTEM,
REM      preservando a identidade antiga de C:\Users\*\AppData\Local\IpojucaRMM.
REM ============================================================================

setlocal
set "INSTALLER_UNC=%~dp0IpojucaRMM-Setup.exe"

REM Idempotente: se o servico PulsoRMMService ja existe, sai em 1ms (OTA cuida das atualizacoes)
sc query PulsoRMMService >nul 2>&1
if %errorlevel%==0 exit /b 0

if not exist "%INSTALLER_UNC%" exit /b 0

set "LOCAL_TMP=%SystemRoot%\Temp\IpojucaRMM-Setup.exe"
copy /Y "%INSTALLER_UNC%" "%LOCAL_TMP%" >nul 2>&1
if exist "%LOCAL_TMP%" (
  "%LOCAL_TMP%" --install-machine --silent
  del /F /Q "%LOCAL_TMP%" >nul 2>&1
)
exit /b 0
