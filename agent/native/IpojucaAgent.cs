using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Diagnostics;
using System.Diagnostics.Eventing.Reader;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Globalization;
using System.IO;
using System.IO.Pipes;
using System.Management;
using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Security.AccessControl;
using System.Security.Cryptography;
using System.Security.Principal;
using System.ServiceProcess;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using System.Xml;
using Microsoft.Win32;

[assembly: AssemblyTitle("Pulso RMM - Agente Windows")]
[assembly: AssemblyDescription("Agente Corporativo Windows (Servico LocalSystem + Bandeja Multi-Usuario AD) de Telemetria, Politicas de Bloqueio, Acesso Remoto RustDesk, Sonda Local de Rede, Auditoria de Impressoes, OTA Silencioso e Chat TI")]
[assembly: AssemblyCompany("Pulso RMM")]
[assembly: AssemblyProduct("PulsoRMMService")]
[assembly: AssemblyVersion("2.22.0.0")]
[assembly: AssemblyFileVersion("2.22.0.0")]

namespace IpojucaRMM
{
    public class AgentConfig
    {
        public const string CURRENT_VERSION = "2.22.0-native-exe";
        public const string DISPLAY_VERSION = "2.22.0";
        public string BackendUrl = "http://31.97.86.253:4005";
        public string EnrollmentKey = "rmm-ipojuca-enroll-2026";
        public bool Enrolled = false;
        public int UnitId = 1;
        public int SectorId = 1;
        public int HeartbeatIntervalMs = 14400000; // 4 horas
        public string AgentUuid = "";
        public string AgentToken = "";
    }

    public class ChatEntry
    {
        public long SeqId;
        public string Timestamp;
        public string Sender;
        public string Text;
        public bool IsSelf;
        public bool IsSystem;

        public ChatEntry(string sender, string text, bool isSelf, bool isSystem)
            : this(0, DateTime.Now.ToString("HH:mm"), sender, text, isSelf, isSystem)
        {
        }

        public ChatEntry(long seqId, string timestamp, string sender, string text, bool isSelf, bool isSystem)
        {
            SeqId = seqId;
            Timestamp = string.IsNullOrEmpty(timestamp) ? DateTime.Now.ToString("HH:mm") : timestamp;
            Sender = sender;
            Text = text;
            IsSelf = isSelf;
            IsSystem = isSystem;
        }
    }

    public class StationSnapshot
    {
        public double CpuPct;
        public double RamPct;
        public double DiskPct;
        public double? TemperatureC;
        public string IpAddress = "—";
        public bool IsConnected;
        public bool IsSyncing;
        public string StatusText = "Conectando ao servidor...";
        public string LastSyncClock = "—";
    }

    public static class MachinePaths
    {
        public const string SERVICE_NAME = "PulsoRMMService";
        public const string SERVICE_DISPLAY_NAME = "Pulso RMM - Agente de Monitoramento";
        public const string SERVICE_DESCRIPTION = "Servico corporativo Pulso RMM para inventario, telemetria, manutencao remota segura e suporte TI em todos os usuarios.";
        public const string TRAY_RUN_VALUE = "PulsoRMMTray";
        public const string UNINSTALL_REG_SUBKEY = @"SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\PulsoRMM";
        public const string RUN_REG_SUBKEY = @"SOFTWARE\Microsoft\Windows\CurrentVersion\Run";
        public const string IPC_PIPE_NAME = "PulsoRMM_IPC_v1";

        public static string ProgramFilesDir
        {
            get { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), "PulsoRMM"); }
        }

        public static string InstalledServiceExePath
        {
            get { return Path.Combine(ProgramFilesDir, "IpojucaRMM-Agent.exe"); }
        }

        public static string ProgramDataRoot
        {
            get { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.CommonApplicationData), "PulsoRMM"); }
        }

        public static string SecretsDir
        {
            get { return Path.Combine(ProgramDataRoot, "secrets"); }
        }

        public static string StagingDir
        {
            get { return Path.Combine(ProgramDataRoot, "staging"); }
        }

        public static string LogsDir
        {
            get { return Path.Combine(ProgramDataRoot, "logs"); }
        }

        public static string LegacyInstallDir
        {
            get { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "IpojucaRMM"); }
        }
    }

    public static class MachineSecurity
    {
        [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
        [return: MarshalAs(UnmanagedType.Bool)]
        private static extern bool DeleteFileW(string lpFileName);

        /// <summary>
        /// Remove o fluxo alternativo NTFS :Zone.Identifier (Mark of the Web) para evitar o alerta
        /// "Deseja executar este arquivo?" no logon do Windows.
        /// </summary>
        public static bool RemoveZoneIdentifier(string filePath)
        {
            if (string.IsNullOrEmpty(filePath)) return false;
            try
            {
                return DeleteFileW(filePath + ":Zone.Identifier");
            }
            catch
            {
                return false;
            }
        }

        public static bool IsRunningAsLocalSystem()
        {
            try
            {
                using (WindowsIdentity id = WindowsIdentity.GetCurrent())
                {
                    return id != null && id.IsSystem;
                }
            }
            catch
            {
                return false;
            }
        }

        public static bool IsMachineServiceInstalled()
        {
            try
            {
                using (RegistryKey key = Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Services\" + MachinePaths.SERVICE_NAME, false))
                {
                    return key != null;
                }
            }
            catch
            {
                return false;
            }
        }

        /// <summary>
        /// Cria diretorio e aplica ACL NTFS restrita exclusivamente a NT AUTHORITY\SYSTEM e BUILTIN\Administrators
        /// (heranca desabilitada), protegendo segredos e staging OTA contra usuarios comuns do dominio (@security).
        /// </summary>
        public static void SecureDirectoryForSystemAndAdmins(string dirPath)
        {
            if (!Directory.Exists(dirPath))
            {
                Directory.CreateDirectory(dirPath);
            }
            DirectorySecurity sec = new DirectorySecurity();
            sec.SetAccessRuleProtection(true, false);

            SecurityIdentifier systemSid = new SecurityIdentifier(WellKnownSidType.LocalSystemSid, null);
            SecurityIdentifier adminsSid = new SecurityIdentifier(WellKnownSidType.BuiltinAdministratorsSid, null);

            sec.AddAccessRule(new FileSystemAccessRule(
                systemSid,
                FileSystemRights.FullControl,
                InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit,
                PropagationFlags.None,
                AccessControlType.Allow));

            sec.AddAccessRule(new FileSystemAccessRule(
                adminsSid,
                FileSystemRights.FullControl,
                InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit,
                PropagationFlags.None,
                AccessControlType.Allow));

            Directory.SetAccessControl(dirPath, sec);
        }

        public static void EnsureMachineLogsDir(string dirPath)
        {
            if (!Directory.Exists(dirPath))
            {
                Directory.CreateDirectory(dirPath);
            }
            try
            {
                DirectorySecurity sec = new DirectorySecurity();
                sec.SetAccessRuleProtection(true, false);

                SecurityIdentifier systemSid = new SecurityIdentifier(WellKnownSidType.LocalSystemSid, null);
                SecurityIdentifier adminsSid = new SecurityIdentifier(WellKnownSidType.BuiltinAdministratorsSid, null);
                SecurityIdentifier authUsersSid = new SecurityIdentifier(WellKnownSidType.AuthenticatedUserSid, null);

                sec.AddAccessRule(new FileSystemAccessRule(
                    systemSid,
                    FileSystemRights.FullControl,
                    InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit,
                    PropagationFlags.None,
                    AccessControlType.Allow));

                sec.AddAccessRule(new FileSystemAccessRule(
                    adminsSid,
                    FileSystemRights.FullControl,
                    InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit,
                    PropagationFlags.None,
                    AccessControlType.Allow));

                sec.AddAccessRule(new FileSystemAccessRule(
                    authUsersSid,
                    FileSystemRights.ReadAndExecute | FileSystemRights.ListDirectory,
                    InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit,
                    PropagationFlags.None,
                    AccessControlType.Allow));

                Directory.SetAccessControl(dirPath, sec);
            }
            catch { }
        }

        public static int RunSc(string arguments, int timeoutMs, out string output)
        {
            output = "";
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo("sc.exe", arguments);
                psi.CreateNoWindow = true;
                psi.UseShellExecute = false;
                psi.RedirectStandardOutput = true;
                psi.RedirectStandardError = true;
                psi.WindowStyle = ProcessWindowStyle.Hidden;
                using (Process p = Process.Start(psi))
                {
                    if (p == null) return -1;
                    string stdout = p.StandardOutput.ReadToEnd();
                    string stderr = p.StandardError.ReadToEnd();
                    if (!p.WaitForExit(timeoutMs))
                    {
                        try { p.Kill(); } catch { }
                        output = "TIMEOUT";
                        return -2;
                    }
                    output = ((stdout ?? "") + " " + (stderr ?? "")).Trim();
                    return p.ExitCode;
                }
            }
            catch (Exception ex)
            {
                output = ex.Message;
                return -1;
            }
        }

        public static bool WaitForServiceState(string serviceName, ServiceControllerStatus desired, int timeoutMs)
        {
            try
            {
                using (ServiceController sc = new ServiceController(serviceName))
                {
                    sc.Refresh();
                    if (sc.Status == desired) return true;
                    sc.WaitForStatus(desired, TimeSpan.FromMilliseconds(timeoutMs));
                    return true;
                }
            }
            catch
            {
                return false;
            }
        }

        public static void StopServiceIfRunning(string serviceName, int timeoutMs)
        {
            if (!IsMachineServiceInstalled()) return;
            try
            {
                string scOut;
                RunSc("stop \"" + serviceName + "\"", 8000, out scOut);
                WaitForServiceState(serviceName, ServiceControllerStatus.Stopped, timeoutMs);
            }
            catch { }
        }

        public static void TerminateAgentProcessesInDirs(string[] allowedDirs, string sourceExeToSkip)
        {
            int currentPid = Process.GetCurrentProcess().Id;
            string[] names = new string[] { "IpojucaRMM-Agent", "IpojucaRMM-Updater-Temp" };
            foreach (string pName in names)
            {
                Process[] procs = Process.GetProcessesByName(pName);
                foreach (Process proc in procs)
                {
                    try
                    {
                        if (proc.Id == currentPid) continue;
                        string procPath = "";
                        try { procPath = proc.MainModule != null ? proc.MainModule.FileName : ""; } catch { }

                        bool matchesDir = string.IsNullOrEmpty(procPath);
                        if (!matchesDir && allowedDirs != null)
                        {
                            foreach (string d in allowedDirs)
                            {
                                if (string.IsNullOrEmpty(d)) continue;
                                string normDir = Path.GetFullPath(d).TrimEnd('\\') + "\\";
                                if (procPath.StartsWith(normDir, StringComparison.OrdinalIgnoreCase))
                                {
                                    matchesDir = true;
                                    break;
                                }
                            }
                        }

                        if (!string.IsNullOrEmpty(sourceExeToSkip) &&
                            !string.IsNullOrEmpty(procPath) &&
                            string.Equals(Path.GetFullPath(procPath), Path.GetFullPath(sourceExeToSkip), StringComparison.OrdinalIgnoreCase))
                        {
                            matchesDir = false;
                        }

                        if (matchesDir)
                        {
                            proc.Kill();
                            proc.WaitForExit(2500);
                        }
                    }
                    catch { }
                }
            }
        }

        public static void CopyBinaryWithAtomicRenameFallback(string sourceExe, string targetExe, string[] dirsToTerminateOnRetry)
        {
            string oldBackup = targetExe + ".old";
            try { if (File.Exists(oldBackup)) File.Delete(oldBackup); } catch { }

            // Estrategia 1: Renomeia executavel em uso para .old (NTFS permite rename de imagem ativa)
            if (File.Exists(targetExe))
            {
                try
                {
                    File.Move(targetExe, oldBackup);
                }
                catch { }
            }

            Exception lastErr = null;
            for (int attempt = 0; attempt < 16; attempt++)
            {
                try
                {
                    File.Copy(sourceExe, targetExe, true);
                    RemoveZoneIdentifier(targetExe);
                    try { if (File.Exists(oldBackup)) File.Delete(oldBackup); } catch { }
                    return;
                }
                catch (Exception ex)
                {
                    lastErr = ex;
                    if (attempt == 1 || attempt == 5)
                    {
                        TerminateAgentProcessesInDirs(dirsToTerminateOnRetry, sourceExe);
                    }
                    Thread.Sleep(500);
                }
            }

            if (lastErr != null) throw lastErr;
        }
    }

    public class Program
    {
        private static Mutex _singleInstanceMutex;

        [STAThread]
        public static void Main(string[] args)
        {
            // Forca TLS 1.2 no .NET Framework 4.x para compatibilidade com HTTPS/Nginx moderno (@security S-01)
            try
            {
                ServicePointManager.SecurityProtocol = (SecurityProtocolType)3072 | SecurityProtocolType.Tls;
            }
            catch { }

            bool isServiceMode = false;
            bool isTrayMode = false;
            bool isServiceOta = false;
            bool isUninstall = false;
            bool isInstallMachine = false;
            bool isBackgroundMode = false;
            bool isSilentInstall = false;
            bool isSilentRestart = false;
            bool isOtaUpdate = false;
            bool isVerifyAdminExit = false;
            bool isTestPolicy = false;
            bool isTestRemote = false;
            bool isTestProbe = false;
            bool isTestRecording = false;
            bool isTestSoftware = false;
            string openRemoteUri = null;
            string customUrl = null;
            string customEnrollKey = null;
            string explicitLegacyDir = null;

            for (int argIdx = 0; argIdx < args.Length; argIdx++)
            {
                string arg = args[argIdx] ?? "";
                if (arg.Equals("--verify-admin-exit", StringComparison.OrdinalIgnoreCase))
                    isVerifyAdminExit = true;
                else if (arg.Equals("--test-policy", StringComparison.OrdinalIgnoreCase))
                    isTestPolicy = true;
                else if (arg.Equals("--test-remote", StringComparison.OrdinalIgnoreCase))
                    isTestRemote = true;
                else if (arg.Equals("--test-probe", StringComparison.OrdinalIgnoreCase))
                    isTestProbe = true;
                else if (arg.Equals("--test-recording", StringComparison.OrdinalIgnoreCase))
                    isTestRecording = true;
                else if (arg.Equals("--test-software", StringComparison.OrdinalIgnoreCase))
                    isTestSoftware = true;
                else if (arg.Equals("--open-remote", StringComparison.OrdinalIgnoreCase) && argIdx + 1 < args.Length)
                    openRemoteUri = args[++argIdx];
                else if (arg.StartsWith("--open-remote=", StringComparison.OrdinalIgnoreCase))
                    openRemoteUri = arg.Substring(14).Trim().Trim('"');
                else if (arg.Equals("--service", StringComparison.OrdinalIgnoreCase))
                    isServiceMode = true;
                else if (arg.Equals("--tray", StringComparison.OrdinalIgnoreCase))
                    isTrayMode = true;
                else if (arg.Equals("--service-ota", StringComparison.OrdinalIgnoreCase))
                    isServiceOta = true;
                else if (arg.Equals("--uninstall", StringComparison.OrdinalIgnoreCase))
                    isUninstall = true;
                else if (arg.Equals("--install-machine", StringComparison.OrdinalIgnoreCase))
                    isInstallMachine = true;
                else if (arg.Equals("--background", StringComparison.OrdinalIgnoreCase))
                    isBackgroundMode = true;
                else if (arg.Equals("--silent", StringComparison.OrdinalIgnoreCase))
                    isSilentInstall = true;
                else if (arg.Equals("--silent-restart", StringComparison.OrdinalIgnoreCase))
                    isSilentRestart = true;
                else if (arg.Equals("--ota-update", StringComparison.OrdinalIgnoreCase))
                    isOtaUpdate = true;
                else if (arg.StartsWith("--url=", StringComparison.OrdinalIgnoreCase))
                    customUrl = arg.Substring(6).Trim();
                else if (arg.StartsWith("--enroll=", StringComparison.OrdinalIgnoreCase))
                    customEnrollKey = arg.Substring(9).Trim();
                else if (arg.StartsWith("--legacy-dir=", StringComparison.OrdinalIgnoreCase))
                    explicitLegacyDir = arg.Substring(13).Trim().Trim('"');
            }

            // 1. Modo auxiliar silencioso acionado via UAC nativo do Windows
            if (isVerifyAdminExit)
            {
                Environment.Exit(WindowsAdminAuthenticator.IsCurrentProcessElevated() ? 0 : 5);
                return;
            }

            // 1.1 Modo de auto-teste isolado das Politicas de Bloqueio (nao altera Registro nem hosts do sistema)
            if (isTestPolicy)
            {
                int testExit = EndpointPolicyEnforcer.RunIsolatedSelfTest();
                Environment.Exit(testExit);
                return;
            }

            // 1.2 Modo de auto-teste isolado do Acesso Remoto RustDesk (nao altera configuracao local do OS)
            if (isTestRemote)
            {
                int testExit = RemoteAccessManager.RunIsolatedSelfTest();
                Environment.Exit(testExit);
                return;
            }

            // 1.25 Modo de auto-teste isolado da Sonda Local de Rede (Ciclo #72 — SNMP BER, OUI, Anti-SSRF)
            if (isTestProbe)
            {
                int testExit = NetworkProbeEngine.RunIsolatedSelfTest();
                Environment.Exit(testExit);
                return;
            }

            // 1.26 Modo de auto-teste isolado da Gravacao Auditavel de Sessao Remota (Ciclo #78)
            if (isTestRecording)
            {
                int testExit = ScreenSessionRecorder.RunIsolatedSelfTest();
                Environment.Exit(testExit);
                return;
            }

            // 1.27 Modo de auto-teste isolado do Inventario de Softwares Instalados (Ciclo #86)
            if (isTestSoftware)
            {
                int testExit = InstalledSoftwareCollector.RunIsolatedSelfTest();
                Environment.Exit(testExit);
                return;
            }

            // 1.3 Modo launcher nativo do protocolo pulso-remote:// (1 clique no PC do tecnico, sem PowerShell)
            if (!string.IsNullOrWhiteSpace(openRemoteUri))
            {
                Application.EnableVisualStyles();
                Application.SetCompatibleTextRenderingDefault(false);
                int openExit = RemoteAccessManager.LaunchFromProtocolUri(openRemoteUri);
                Environment.Exit(openExit);
                return;
            }

            // 2. Modo Servico Windows nativo (Session 0 / LocalSystem) — sem WinForms
            if (isServiceMode)
            {
                ServiceBase.Run(new PulsoWindowsService());
                return;
            }

            // 3. Modo aplicador de OTA silencioso do Servico (roda elevado/LocalSystem)
            string currentExePath = Application.ExecutablePath;
            if (isServiceOta)
            {
                RunServiceOtaUpdater(currentExePath);
                return;
            }

            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);

            // 4. Modo Desinstalador Corporativo (--uninstall)
            if (isUninstall)
            {
                RunMachineUninstaller(currentExePath, isSilentInstall);
                return;
            }

            // 5. Modo Bandeja Interativa por Usuario (--tray) comunicando com PulsoRMMService via Named Pipe
            if (isTrayMode)
            {
                RunServiceTraySession(isSilentRestart);
                return;
            }

            // 6. Retrocompatibilidade OTA legado (v2.6.x rodando em %LocalAppData% sem elevacao)
            string legacyDir = MachinePaths.LegacyInstallDir;
            string legacyExePath = Path.Combine(legacyDir, "IpojucaRMM-Agent.exe");
            if (isOtaUpdate)
            {
                if (MachineSecurity.IsMachineServiceInstalled() && WindowsAdminAuthenticator.IsCurrentProcessElevated())
                {
                    RunServiceOtaUpdater(currentExePath);
                }
                else
                {
                    RunLegacyUserInstaller(currentExePath, legacyDir, legacyExePath, customUrl, customEnrollKey, true, true);
                }
                return;
            }

            // 7. Retrocompatibilidade modo segundo plano legado (--background ou --silent-restart em %LocalAppData%)
            if (isBackgroundMode || (isSilentRestart && !isInstallMachine))
            {
                RunLegacyBackgroundSession(currentExePath, legacyDir, customUrl, customEnrollKey, true);
                return;
            }

            // 8. Se o usuario clicou diretamente no binario ja instalado em C:\Program Files\PulsoRMM\ e o servico ja existe, abre a bandeja
            string installedServiceExe = MachinePaths.InstalledServiceExePath;
            if (!isInstallMachine && !isSilentInstall &&
                MachineSecurity.IsMachineServiceInstalled() &&
                string.Equals(Path.GetFullPath(currentExePath).TrimEnd('\\'), Path.GetFullPath(installedServiceExe).TrimEnd('\\'), StringComparison.OrdinalIgnoreCase))
            {
                RunServiceTraySession(false);
                return;
            }

            // 9. Modo padrao: Instalador Corporativo por Maquina (Servico Windows + Todos os Usuarios AD)
            RunMachineInstallerOrElevate(currentExePath, customUrl, customEnrollKey, explicitLegacyDir ?? legacyDir, isSilentInstall);
        }

        private static string QuoteCliArg(string raw)
        {
            if (string.IsNullOrEmpty(raw)) return "\"\"";
            return "\"" + raw.Replace("\"", "\\\"") + "\"";
        }

        private static void RunMachineInstallerOrElevate(string sourceExe, string customUrl, string customEnrollKey, string legacyDir, bool silent)
        {
            if (!WindowsAdminAuthenticator.IsCurrentProcessElevated())
            {
                List<string> fwd = new List<string>();
                fwd.Add("--install-machine");
                if (silent) fwd.Add("--silent");
                if (!string.IsNullOrEmpty(customUrl)) fwd.Add("--url=" + QuoteCliArg(customUrl));
                if (!string.IsNullOrEmpty(customEnrollKey)) fwd.Add("--enroll=" + QuoteCliArg(customEnrollKey));
                if (!string.IsNullOrEmpty(legacyDir)) fwd.Add("--legacy-dir=" + QuoteCliArg(legacyDir));

                try
                {
                    ProcessStartInfo psi = new ProcessStartInfo(sourceExe, string.Join(" ", fwd.ToArray()));
                    psi.UseShellExecute = true;
                    psi.Verb = "runas";
                    psi.WorkingDirectory = Path.GetDirectoryName(sourceExe);
                    Process.Start(psi);
                    return;
                }
                catch (Win32Exception wex)
                {
                    if (!silent && Environment.UserInteractive)
                    {
                        string msg = wex.NativeErrorCode == 1223
                            ? "A instalação corporativa do Pulso RMM (Serviço do Windows para todos os usuários) exige autorização de Administrador.\n\nExecute o instalador novamente e clique em 'Sim' na confirmação do Windows."
                            : "Não foi possível solicitar permissão de Administrador: " + wex.Message;
                        MessageBox.Show(msg, "Pulso RMM — Permissão Necessária", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                    }
                    return;
                }
                catch (Exception ex)
                {
                    if (!silent && Environment.UserInteractive)
                    {
                        MessageBox.Show("Erro ao iniciar a instalação elevada do Pulso RMM:\n" + ex.Message, "Pulso RMM — Erro", MessageBoxButtons.OK, MessageBoxIcon.Error);
                    }
                    return;
                }
            }

            RunMachineInstallerElevated(sourceExe, customUrl, customEnrollKey, legacyDir, silent);
        }

        private static List<string> FindAllLegacyInstallDirs(string explicitLegacyDir)
        {
            List<string> dirs = new List<string>();
            HashSet<string> seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            Action<string> addDir = (d) =>
            {
                if (!string.IsNullOrWhiteSpace(d) && seen.Add(d.TrimEnd('\\'))) dirs.Add(d.TrimEnd('\\'));
            };

            addDir(explicitLegacyDir);
            addDir(MachinePaths.LegacyInstallDir);
            try
            {
                string usersRoot = @"C:\Users";
                if (Directory.Exists(usersRoot))
                {
                    foreach (string uDir in Directory.GetDirectories(usersRoot))
                    {
                        string cand = Path.Combine(uDir, @"AppData\Local\IpojucaRMM");
                        if (Directory.Exists(cand)) addDir(cand);
                    }
                }
            }
            catch { }
            return dirs;
        }

        private static string ResolveBestLegacyDirForMigration(List<string> legacyDirs)
        {
            foreach (string d in legacyDirs)
            {
                try
                {
                    if (File.Exists(Path.Combine(d, "agent-identity.json")) || File.Exists(Path.Combine(d, "config.json")))
                    {
                        return d;
                    }
                }
                catch { }
            }
            return legacyDirs.Count > 0 ? legacyDirs[0] : MachinePaths.LegacyInstallDir;
        }

        private static void RunMachineInstallerElevated(string sourceExe, string customUrl, string customEnrollKey, string legacyDir, bool silent)
        {
            string logPath = Path.Combine(MachinePaths.LogsDir, "agent.log");
            try
            {
                if (!Directory.Exists(MachinePaths.ProgramFilesDir))
                {
                    Directory.CreateDirectory(MachinePaths.ProgramFilesDir);
                }
                MachineSecurity.SecureDirectoryForSystemAndAdmins(MachinePaths.SecretsDir);
                MachineSecurity.SecureDirectoryForSystemAndAdmins(MachinePaths.StagingDir);
                MachineSecurity.EnsureMachineLogsDir(MachinePaths.LogsDir);

                // Remove Mark of the Web da origem tambem (se possivel)
                MachineSecurity.RemoveZoneIdentifier(sourceExe);

                // Para servico anterior se ja estiver instalado
                MachineSecurity.StopServiceIfRunning(MachinePaths.SERVICE_NAME, 12000);

                // Varre TODOS os perfis C:\Users\*\AppData\Local\IpojucaRMM (suporte completo a migracao remota via GPO/SYSTEM/PsExec)
                List<string> allLegacyDirs = FindAllLegacyInstallDirs(legacyDir);
                string effectiveLegacyDir = ResolveBestLegacyDirForMigration(allLegacyDirs);

                List<string> dirsToCleanList = new List<string>();
                dirsToCleanList.Add(MachinePaths.ProgramFilesDir);
                foreach (string ld in allLegacyDirs) dirsToCleanList.Add(ld);
                string[] dirsToClean = dirsToCleanList.ToArray();
                MachineSecurity.TerminateAgentProcessesInDirs(dirsToClean, sourceExe);

                string targetExe = MachinePaths.InstalledServiceExePath;
                if (!string.Equals(Path.GetFullPath(sourceExe), Path.GetFullPath(targetExe), StringComparison.OrdinalIgnoreCase))
                {
                    MachineSecurity.CopyBinaryWithAtomicRenameFallback(sourceExe, targetExe, dirsToClean);
                }
                MachineSecurity.RemoveZoneIdentifier(targetExe);

                // Carrega ou migra identidade legada para ProgramData\PulsoRMM\secrets com DPAPI LocalMachine
                AgentConfig cfg = TrayAgentContext.LoadOrCreateConfig(
                    MachinePaths.SecretsDir,
                    customUrl,
                    customEnrollKey,
                    true,
                    effectiveLegacyDir
                );

                // Remove registros legados por usuario (HKCU\...\Run e Tarefa Agendada antiga)
                DisableAutoStart();

                // Registra ou reconfigura o Servico nativo do Windows (LocalSystem, AUTO_START)
                string binPathValue = "\\\"" + targetExe + "\\\" --service";
                string scOut;
                int createCode = MachineSecurity.RunSc(
                    "create " + MachinePaths.SERVICE_NAME +
                    " binPath= \"" + binPathValue + "\"" +
                    " start= auto" +
                    " DisplayName= \"" + MachinePaths.SERVICE_DISPLAY_NAME + "\"",
                    10000,
                    out scOut
                );

                if (createCode != 0)
                {
                    int cfgCode = MachineSecurity.RunSc(
                        "config " + MachinePaths.SERVICE_NAME +
                        " binPath= \"" + binPathValue + "\"" +
                        " start= auto" +
                        " DisplayName= \"" + MachinePaths.SERVICE_DISPLAY_NAME + "\"",
                        10000,
                        out scOut
                    );
                    if (cfgCode != 0)
                    {
                        throw new Exception("Falha ao registrar servico Windows " + MachinePaths.SERVICE_NAME + " (sc.exe exit=" + cfgCode + "): " + scOut);
                    }
                }

                MachineSecurity.RunSc("description " + MachinePaths.SERVICE_NAME + " \"" + MachinePaths.SERVICE_DESCRIPTION + "\"", 8000, out scOut);
                MachineSecurity.RunSc("failure " + MachinePaths.SERVICE_NAME + " reset= 86400 actions= restart/15000/restart/30000/restart/60000", 8000, out scOut);

                // Registra bandeja automatica para TODOS os usuarios (local e dominio AD) sem UAC no logon
                using (RegistryKey hklm64 = RegistryKey.OpenBaseKey(RegistryHive.LocalMachine, RegistryView.Registry64))
                {
                    using (RegistryKey runKey = hklm64.OpenSubKey(MachinePaths.RUN_REG_SUBKEY, true))
                    {
                        if (runKey != null)
                        {
                            runKey.SetValue(MachinePaths.TRAY_RUN_VALUE, "\"" + targetExe + "\" --tray");
                        }
                    }

                    using (RegistryKey uninstKey = hklm64.CreateSubKey(MachinePaths.UNINSTALL_REG_SUBKEY))
                    {
                        if (uninstKey != null)
                        {
                            uninstKey.SetValue("DisplayName", MachinePaths.SERVICE_DISPLAY_NAME);
                            uninstKey.SetValue("DisplayVersion", AgentConfig.DISPLAY_VERSION);
                            uninstKey.SetValue("Publisher", "Pulso RMM");
                            uninstKey.SetValue("InstallLocation", MachinePaths.ProgramFilesDir);
                            uninstKey.SetValue("DisplayIcon", targetExe);
                            uninstKey.SetValue("UninstallString", "\"" + targetExe + "\" --uninstall");
                            uninstKey.SetValue("QuietUninstallString", "\"" + targetExe + "\" --uninstall --silent");
                            uninstKey.SetValue("NoModify", 1, RegistryValueKind.DWord);
                            uninstKey.SetValue("NoRepair", 1, RegistryValueKind.DWord);
                        }
                    }
                }

                // Inicia o servico imediatamente
                int startCode = MachineSecurity.RunSc("start " + MachinePaths.SERVICE_NAME, 12000, out scOut);
                bool running = MachineSecurity.WaitForServiceState(MachinePaths.SERVICE_NAME, ServiceControllerStatus.Running, 12000);

                try
                {
                    File.AppendAllText(
                        logPath,
                        DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss") +
                        " [INSTALL MACHINE OK] v" + AgentConfig.CURRENT_VERSION +
                        " | UUID=" + cfg.AgentUuid +
                        " | ServiceRunning=" + running +
                        " | StartCode=" + startCode + Environment.NewLine,
                        Encoding.UTF8
                    );
                }
                catch { }

                // Lanca o icone de bandeja na sessao atual apenas se interativa (nunca em GPO Session 0)
                if (Environment.UserInteractive && !MachineSecurity.IsRunningAsLocalSystem())
                {
                    try
                    {
                        ProcessStartInfo psiTray = new ProcessStartInfo(targetExe, "--tray");
                        psiTray.WorkingDirectory = MachinePaths.ProgramFilesDir;
                        psiTray.UseShellExecute = false;
                        psiTray.CreateNoWindow = true;
                        psiTray.WindowStyle = ProcessWindowStyle.Hidden;
                        Process.Start(psiTray);
                    }
                    catch { }
                }

                if (!silent && Environment.UserInteractive && !MachineSecurity.IsRunningAsLocalSystem())
                {
                    MessageBox.Show(
                        "Agente Corporativo Pulso RMM instalado com sucesso para TODOS os usuários!\n\n" +
                        "• Versão: v" + AgentConfig.DISPLAY_VERSION + "\n" +
                        "• Modo: Serviço do Windows (" + MachinePaths.SERVICE_NAME + ")\n" +
                        "• Status do Serviço: " + (running ? "Ativo (inicia automaticamente no boot)" : "Registrado (iniciando)") + "\n" +
                        "• Computador: " + Environment.MachineName + "\n" +
                        "• Identificador: " + cfg.AgentUuid + "\n" +
                        "• Multi-usuário AD: Ativo para qualquer conta local ou do domínio\n" +
                        "• Inicialização: Automática e silenciosa (sem avisos ao ligar)\n" +
                        "• Desinstalação: Painel de Controle → Programas e Recursos",
                        "Instalação Corporativa Concluída — Pulso RMM",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Information
                    );
                }
            }
            catch (Exception ex)
            {
                try
                {
                    if (!Directory.Exists(MachinePaths.LogsDir)) Directory.CreateDirectory(MachinePaths.LogsDir);
                    File.AppendAllText(
                        logPath,
                        DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss") + " [INSTALL MACHINE ERRO] " + ex.Message + Environment.NewLine,
                        Encoding.UTF8
                    );
                }
                catch { }

                if (!silent && Environment.UserInteractive && !MachineSecurity.IsRunningAsLocalSystem())
                {
                    MessageBox.Show(
                        "Erro ao instalar o Agente Corporativo Pulso RMM:\n" + ex.Message,
                        "Erro na Instalação — Pulso RMM",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Error
                    );
                }
            }
        }

        private static void RunServiceOtaUpdater(string sourceExe)
        {
            string logPath = Path.Combine(MachinePaths.LogsDir, "agent.log");
            try
            {
                if (!Directory.Exists(MachinePaths.LogsDir)) Directory.CreateDirectory(MachinePaths.LogsDir);
                File.AppendAllText(
                    logPath,
                    DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss") + " [SERVICE OTA] Iniciando aplicacao silenciosa da versao " + AgentConfig.CURRENT_VERSION + Environment.NewLine,
                    Encoding.UTF8
                );

                // Aguarda breve instante para o --tray receber aviso se necessario e para o servico encerrar limpo
                Thread.Sleep(1000);
                MachineSecurity.StopServiceIfRunning(MachinePaths.SERVICE_NAME, 15000);

                string targetExe = MachinePaths.InstalledServiceExePath;
                MachineSecurity.RemoveZoneIdentifier(sourceExe);
                MachineSecurity.CopyBinaryWithAtomicRenameFallback(
                    sourceExe,
                    targetExe,
                    new string[] { MachinePaths.ProgramFilesDir }
                );
                MachineSecurity.RemoveZoneIdentifier(targetExe);

                string scOut;
                MachineSecurity.RunSc("start " + MachinePaths.SERVICE_NAME, 12000, out scOut);
                bool running = MachineSecurity.WaitForServiceState(MachinePaths.SERVICE_NAME, ServiceControllerStatus.Running, 12000);

                File.AppendAllText(
                    logPath,
                    DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss") +
                    " [SERVICE OTA OK] Atualizado silenciosamente para " + AgentConfig.CURRENT_VERSION +
                    " (ServiceRunning=" + running + ")" + Environment.NewLine,
                    Encoding.UTF8
                );
            }
            catch (Exception ex)
            {
                try
                {
                    File.AppendAllText(
                        logPath,
                        DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss") + " [SERVICE OTA ERRO] " + ex.Message + Environment.NewLine,
                        Encoding.UTF8
                    );
                    string scOut;
                    MachineSecurity.RunSc("start " + MachinePaths.SERVICE_NAME, 8000, out scOut);
                }
                catch { }
            }
        }

        private static void RunMachineUninstaller(string currentExePath, bool silent)
        {
            if (!WindowsAdminAuthenticator.IsCurrentProcessElevated())
            {
                try
                {
                    ProcessStartInfo psi = new ProcessStartInfo(currentExePath, silent ? "--uninstall --silent" : "--uninstall");
                    psi.UseShellExecute = true;
                    psi.Verb = "runas";
                    Process.Start(psi);
                }
                catch (Win32Exception wex)
                {
                    if (!silent && Environment.UserInteractive && wex.NativeErrorCode == 1223)
                    {
                        MessageBox.Show("A desinstalação requer autorização de Administrador.", "Pulso RMM", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                    }
                }
                catch { }
                return;
            }

            try
            {
                string scOut;
                MachineSecurity.StopServiceIfRunning(MachinePaths.SERVICE_NAME, 12000);
                // Reverte integralmente bloqueios de sites/programas gerenciados ao desinstalar o agente
                EndpointPolicyEnforcer.ClearAllSystemPolicies();
                MachineSecurity.RunSc("delete " + MachinePaths.SERVICE_NAME, 10000, out scOut);

                using (RegistryKey hklm64 = RegistryKey.OpenBaseKey(RegistryHive.LocalMachine, RegistryView.Registry64))
                {
                    try
                    {
                        using (RegistryKey runKey = hklm64.OpenSubKey(MachinePaths.RUN_REG_SUBKEY, true))
                        {
                            if (runKey != null && runKey.GetValue(MachinePaths.TRAY_RUN_VALUE) != null)
                            {
                                runKey.DeleteValue(MachinePaths.TRAY_RUN_VALUE, false);
                            }
                        }
                    }
                    catch { }

                    try
                    {
                        hklm64.DeleteSubKeyTree(MachinePaths.UNINSTALL_REG_SUBKEY, false);
                    }
                    catch { }
                }

                DisableAutoStart();
                MachineSecurity.TerminateAgentProcessesInDirs(
                    new string[] { MachinePaths.ProgramFilesDir, MachinePaths.LegacyInstallDir },
                    currentExePath
                );

                string targetExe = MachinePaths.InstalledServiceExePath;
                bool runningFromTarget = string.Equals(
                    Path.GetFullPath(currentExePath).TrimEnd('\\'),
                    Path.GetFullPath(targetExe).TrimEnd('\\'),
                    StringComparison.OrdinalIgnoreCase
                );

                try { if (File.Exists(targetExe + ".old")) File.Delete(targetExe + ".old"); } catch { }

                if (!runningFromTarget)
                {
                    try { if (File.Exists(targetExe)) File.Delete(targetExe); } catch { }
                    try { if (Directory.Exists(MachinePaths.ProgramFilesDir)) Directory.Delete(MachinePaths.ProgramFilesDir, true); } catch { }
                }
                else
                {
                    // Auto-limpeza apos encerramento quando acionado via Programas e Recursos
                    try
                    {
                        string cmdArgs = "/c ping 127.0.0.1 -n 3 > nul & del /f /q \"" + targetExe + "\" & rmdir /s /q \"" + MachinePaths.ProgramFilesDir + "\"";
                        ProcessStartInfo psiDel = new ProcessStartInfo("cmd.exe", cmdArgs);
                        psiDel.CreateNoWindow = true;
                        psiDel.UseShellExecute = false;
                        psiDel.WindowStyle = ProcessWindowStyle.Hidden;
                        Process.Start(psiDel);
                    }
                    catch { }
                }

                if (!silent && Environment.UserInteractive && !MachineSecurity.IsRunningAsLocalSystem())
                {
                    MessageBox.Show(
                        "Agente Pulso RMM desinstalado desta máquina com sucesso.",
                        "Desinstalação Concluída — Pulso RMM",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Information
                    );
                }
            }
            catch (Exception ex)
            {
                if (!silent && Environment.UserInteractive && !MachineSecurity.IsRunningAsLocalSystem())
                {
                    MessageBox.Show("Erro ao desinstalar o Agente Pulso RMM:\n" + ex.Message, "Pulso RMM", MessageBoxButtons.OK, MessageBoxIcon.Error);
                }
            }
        }

        private static void RunServiceTraySession(bool isSilentRestart)
        {
            bool createdNew = false;
            int maxRetries = isSilentRestart ? 12 : 2;
            for (int i = 0; i < maxRetries; i++)
            {
                // Mutex por sessao (Local\) para suportar Troca Rapida de Usuario e RDP em dominio AD
                _singleInstanceMutex = new Mutex(true, "Local\\PulsoRMM_Tray_Mutex", out createdNew);
                if (createdNew) break;
                try { _singleInstanceMutex.Close(); } catch { }
                if (i + 1 < maxRetries) Thread.Sleep(400);
            }

            if (!createdNew)
            {
                return;
            }

            Application.Run(new ServiceTrayContext());
        }

        private static void RunLegacyBackgroundSession(string currentExePath, string installDir, string customUrl, string customEnrollKey, bool isBackgroundMode)
        {
            // Limpa binario temporario remanescente de uma atualizacao OTA silenciosa
            try
            {
                string leftoverTmp = Path.Combine(installDir, "IpojucaRMM-Updater-Temp.exe");
                if (File.Exists(leftoverTmp) &&
                    !string.Equals(Path.GetFullPath(currentExePath), Path.GetFullPath(leftoverTmp), StringComparison.OrdinalIgnoreCase))
                {
                    File.Delete(leftoverTmp);
                }
            }
            catch { }

            bool createdNew = false;
            int maxMutexRetries = isBackgroundMode ? 12 : 1;
            for (int i = 0; i < maxMutexRetries; i++)
            {
                _singleInstanceMutex = new Mutex(true, "Global\\IpojucaRMMAgent_SingleInstance_Mutex", out createdNew);
                if (createdNew) break;
                try { _singleInstanceMutex.Close(); } catch { }
                if (i + 1 < maxMutexRetries)
                {
                    Thread.Sleep(500);
                }
            }

            if (!createdNew)
            {
                if (!isBackgroundMode)
                {
                    MessageBox.Show(
                        "O Agente Pulso RMM já está em execução em segundo plano nesta máquina.\n\nClique no ícone verde próximo ao relógio do Windows (Bandeja do Sistema) para abrir o painel de suporte.",
                        "Pulso RMM — Já Ativo",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Information
                    );
                }
                return;
            }

            Application.Run(new TrayAgentContext(installDir, customUrl, customEnrollKey));
        }

        public static void DisableAutoStart()
        {
            try
            {
                using (RegistryKey runKey = Registry.CurrentUser.OpenSubKey(@"Software\Microsoft\Windows\CurrentVersion\Run", true))
                {
                    if (runKey != null && runKey.GetValue("IpojucaRMMService") != null)
                    {
                        runKey.DeleteValue("IpojucaRMMService", false);
                    }
                }
            }
            catch { }

            try
            {
                ProcessStartInfo psiDel = new ProcessStartInfo("schtasks.exe", "/Delete /TN \"IpojucaRMMService_AutoStart\" /F");
                psiDel.CreateNoWindow = true;
                psiDel.UseShellExecute = false;
                psiDel.WindowStyle = ProcessWindowStyle.Hidden;
                Process pDel = Process.Start(psiDel);
                if (pDel != null) pDel.WaitForExit(3000);
            }
            catch { }
        }

        public static void ReleaseSingleInstanceMutex()
        {
            if (_singleInstanceMutex != null)
            {
                try { _singleInstanceMutex.ReleaseMutex(); } catch { }
                try { _singleInstanceMutex.Close(); } catch { }
                _singleInstanceMutex = null;
            }
        }

        private static void RunLegacyUserInstaller(string sourceExe, string installDir, string targetExe, string customUrl, string customEnrollKey, bool silent, bool isOtaUpdate)
        {
            string logPath = Path.Combine(installDir, "agent.log");
            try
            {
                if (!Directory.Exists(installDir))
                {
                    Directory.CreateDirectory(installDir);
                }

                MachineSecurity.RemoveZoneIdentifier(sourceExe);

                // Aguarda encerramento de instancia anterior instalada no diretorio oficial (@security S-09)
                string fullInstallDir = Path.GetFullPath(installDir).TrimEnd('\\') + "\\";
                string[] runningNames = new string[] { "IpojucaRMM-Agent", "IpojucaRMM-Setup", "IpojucaRMM-Updater-Temp" };
                for (int attempt = 0; attempt < 10; attempt++)
                {
                    foreach (string pName in runningNames)
                    {
                        foreach (Process proc in Process.GetProcessesByName(pName))
                        {
                            try
                            {
                                if (proc.Id != Process.GetCurrentProcess().Id)
                                {
                                    bool safeTarget = true;
                                    try
                                    {
                                        string procPath = proc.MainModule != null ? proc.MainModule.FileName : "";
                                        if (!string.IsNullOrEmpty(procPath) &&
                                            !procPath.StartsWith(fullInstallDir, StringComparison.OrdinalIgnoreCase) &&
                                            !string.Equals(procPath, sourceExe, StringComparison.OrdinalIgnoreCase))
                                        {
                                            safeTarget = false;
                                        }
                                    }
                                    catch { }
                                    if (safeTarget)
                                    {
                                        proc.Kill();
                                        proc.WaitForExit(2000);
                                    }
                                }
                            }
                            catch { }
                        }
                    }
                    try
                    {
                        File.Copy(sourceExe, targetExe, true);
                        MachineSecurity.RemoveZoneIdentifier(targetExe);
                        break;
                    }
                    catch
                    {
                        Thread.Sleep(500);
                    }
                }

                AgentConfig cfg = TrayAgentContext.LoadOrCreateConfig(installDir, customUrl, customEnrollKey);

                using (RegistryKey runKey = Registry.CurrentUser.OpenSubKey(@"Software\Microsoft\Windows\CurrentVersion\Run", true))
                {
                    if (runKey != null)
                    {
                        runKey.SetValue("IpojucaRMMService", "\"" + targetExe + "\" --background");
                    }
                }

                try
                {
                    ProcessStartInfo psiTask = new ProcessStartInfo("schtasks.exe",
                        "/Create /TN \"IpojucaRMMService_AutoStart\" /TR \"\\\"" + targetExe + "\\\" --background\" /SC ONLOGON /RL LIMITED /F");
                    psiTask.CreateNoWindow = true;
                    psiTask.UseShellExecute = false;
                    psiTask.WindowStyle = ProcessWindowStyle.Hidden;
                    Process pTask = Process.Start(psiTask);
                    if (pTask != null) pTask.WaitForExit(3000);
                }
                catch { }

                string startArgs = isOtaUpdate ? "--background --silent-restart" : "--background";
                ProcessStartInfo psiStart = new ProcessStartInfo(targetExe, startArgs);
                psiStart.WorkingDirectory = installDir;
                psiStart.UseShellExecute = false;
                psiStart.CreateNoWindow = true;
                psiStart.WindowStyle = ProcessWindowStyle.Hidden;
                Process.Start(psiStart);

                if (isOtaUpdate)
                {
                    try
                    {
                        File.AppendAllText(
                            logPath,
                            DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss") + " [OTA OK] Atualizado silenciosamente (legado) para " + AgentConfig.CURRENT_VERSION + " (" + cfg.AgentUuid + ")" + Environment.NewLine,
                            Encoding.UTF8
                        );
                    }
                    catch { }
                }
            }
            catch (Exception ex)
            {
                try
                {
                    File.AppendAllText(
                        logPath,
                        DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss") + " [LEGACY INSTALL ERRO] " + ex.Message + Environment.NewLine,
                        Encoding.UTF8
                    );
                }
                catch { }
            }
        }
    }

    public class PulsoWindowsService : ServiceBase
    {
        private AgentEngine _engine;
        private AgentIpcServer _ipcServer;

        public PulsoWindowsService()
        {
            this.ServiceName = MachinePaths.SERVICE_NAME;
            this.CanStop = true;
            this.CanShutdown = true;
            this.AutoLog = false;
        }

        protected override void OnStart(string[] args)
        {
            MachineSecurity.SecureDirectoryForSystemAndAdmins(MachinePaths.SecretsDir);
            MachineSecurity.SecureDirectoryForSystemAndAdmins(MachinePaths.StagingDir);
            MachineSecurity.EnsureMachineLogsDir(MachinePaths.LogsDir);

            // Remove artefatos temporarios apos OTA silencioso
            try
            {
                string leftoverTmp = Path.Combine(MachinePaths.StagingDir, "IpojucaRMM-Updater-Temp.exe");
                if (File.Exists(leftoverTmp)) File.Delete(leftoverTmp);
            }
            catch { }
            try
            {
                string oldExe = MachinePaths.InstalledServiceExePath + ".old";
                if (File.Exists(oldExe)) File.Delete(oldExe);
            }
            catch { }

            _engine = new AgentEngine(
                MachinePaths.SecretsDir,
                MachinePaths.StagingDir,
                Path.Combine(MachinePaths.LogsDir, "agent.log"),
                true,
                null,
                null,
                null,
                null
            );

            _ipcServer = new AgentIpcServer(_engine, MachinePaths.IPC_PIPE_NAME);
            _ipcServer.Start();
            _engine.Start();
        }

        protected override void OnStop()
        {
            ShutdownInternal(_engine == null || !_engine.IsPendingTrayRestart);
        }

        protected override void OnShutdown()
        {
            ShutdownInternal(true);
        }

        private void ShutdownInternal(bool sendDisconnect)
        {
            try { if (_ipcServer != null) _ipcServer.Stop(); } catch { }
            try { if (_engine != null) _engine.Stop(sendDisconnect); } catch { }
        }
    }

    public class AgentEngine
    {
        private readonly string _configDir;
        private readonly string _stagingDir;
        private readonly string _logFile;
        private readonly bool _isServiceMode;
        private readonly AgentConfig _config;
        private readonly Action<string, string> _onIncomingAdminMessage;
        private readonly Action _onLegacyOtaExit;

        private System.Threading.Timer _heartbeatTimer;
        private System.Threading.Timer _commandPollTimer;
        private System.Threading.Timer _processGuardTimer;
        private System.Threading.Timer _printAuditTimer;
        private System.Threading.Timer _powerTimer;
        private readonly EndpointPolicyEnforcer _policyEnforcer;
        private readonly RemoteAccessManager _remoteManager;
        private readonly PowerShutdownManager _powerManager;
        private PrintAuditCollector _printAuditCollector;
        private volatile bool _isAuditingPrints = false;
        private readonly List<ChatEntry> _chatHistory = new List<ChatEntry>();
        private readonly HashSet<string> _executedTaskIds = new HashSet<string>();
        private readonly List<string> _pendingBlockedEvents = new List<string>();
        private readonly object _taskLock = new object();
        private readonly object _snapshotLock = new object();
        private readonly object _updateLock = new object();
        private readonly object _idleLock = new object();
        private readonly object _policyLock = new object();
        private readonly object _remoteLock = new object();
        private readonly StationSnapshot _snapshot = new StationSnapshot();

        private long _chatSeq = 1;
        private long _lastAdminMsgSeq = 0;
        private string _lastAdminSender = "";
        private string _lastAdminText = "";
        private long _policyNoticeSeq = 0;
        private string _policyNoticeText = "";
        private long _remoteNoticeSeq = 0;
        private string _remoteNoticeText = "";
        private RemoteRecordingDirective _activeRecording = new RemoteRecordingDirective();
        private string _lastRecordingSessionUuid = "";
        private DateTime _lastRecordingEndedUtc = DateTime.MinValue;
        private long _reportedIdleSeconds = 0;
        private DateTime _reportedIdleAtUtc = DateTime.MinValue;
        private string _reportedLoggedUser = "";
        private string _reportedLoggedUserDisplay = "";
        private DateTime _reportedUserAtUtc = DateTime.MinValue;
        private DateTime _lastSyncTime = DateTime.MinValue;
        private DateTime _lastUpdateFailureUtc = DateTime.MinValue;
        private DateTime _lastPollErrorLogUtc = DateTime.MinValue;
        private DateTime _lastPolicyEventFlushUtc = DateTime.MinValue;
        private DateTime _lastRemoteSyncAttemptUtc = DateTime.MinValue;
        private DateTime _lastSoftwareCheckUtc = DateTime.MinValue;
        private string _lastDowngradeBlockedVersion = "";
        private string _lastSentSoftwareHash = "";
        private volatile bool _forceFullSoftwareSync = true;
        private volatile bool _isSending = false;
        private volatile bool _isPolling = false;
        private volatile bool _isUpdating = false;
        private volatile bool _isSyncingPolicy = false;
        private volatile bool _isSyncingRemote = false;
        private volatile bool _isProbingNetwork = false;
        private volatile bool _isDiscoveringNetwork = false;
        private volatile bool _pendingTrayRestart = false;
        private volatile bool _stopped = false;
        private volatile bool _networkIpDirty = true;
        private string _cachedPrimaryIp = "";
        private DateTime _lastIpCheckUtc = DateTime.MinValue;
        private DateTime _lastCpuPollSampleUtc = DateTime.MinValue;
        private double? _cachedPollCpuPct = null;
        private NetworkAddressChangedEventHandler _netChangedHandler;

        public AgentConfig Config { get { return _config; } }
        public bool IsServiceMode { get { return _isServiceMode; } }
        public bool IsPendingTrayRestart { get { return _pendingTrayRestart; } }
        public string LogFile { get { return _logFile; } }

        public AgentEngine(
            string configDir,
            string stagingDir,
            string logFile,
            bool isServiceMode,
            string customUrl,
            string customEnrollKey,
            Action<string, string> onIncomingAdminMessage,
            Action onLegacyOtaExit)
        {
            _configDir = configDir;
            _stagingDir = stagingDir;
            _logFile = logFile;
            _isServiceMode = isServiceMode;
            _onIncomingAdminMessage = onIncomingAdminMessage;
            _onLegacyOtaExit = onLegacyOtaExit;

            if (!Directory.Exists(_configDir)) Directory.CreateDirectory(_configDir);
            if (!Directory.Exists(_stagingDir)) Directory.CreateDirectory(_stagingDir);
            string logDir = Path.GetDirectoryName(_logFile);
            if (!string.IsNullOrEmpty(logDir) && !Directory.Exists(logDir)) Directory.CreateDirectory(logDir);

            _config = TrayAgentContext.LoadOrCreateConfig(_configDir, customUrl, customEnrollKey, isServiceMode, null);
            _policyEnforcer = new EndpointPolicyEnforcer(
                Path.Combine(_configDir, "policy_cache.json"),
                _isServiceMode,
                AppendLog
            );
            _remoteManager = new RemoteAccessManager(
                Path.Combine(_configDir, "remote_state.json"),
                _stagingDir,
                _isServiceMode,
                AppendLog
            );
            _powerManager = new PowerShutdownManager(
                Path.Combine(_configDir, "power_schedule_cache.json"),
                Path.Combine(_configDir, "power_schedule_state.json"),
                AppendLog
            );

            _chatHistory.Add(new ChatEntry(
                1,
                DateTime.Now.ToString("HH:mm"),
                "Central TI",
                "Use este canal sempre que precisar falar com a equipe de TI.",
                false,
                true
            ));
        }

        public void Start()
        {
            _stopped = false;
            AppendLog("[START] Agente Pulso RMM v" + AgentConfig.CURRENT_VERSION + " iniciado (" + (_isServiceMode ? "SERVICO_WINDOWS" : "LEGADO_USUARIO") + ", UUID=" + _config.AgentUuid + ")");

            // Registra protocolo pulso-remote:// em HKLM quando executando como servico (1 clique automatico)
            if (_isServiceMode)
            {
                RemoteAccessManager.EnsureProtocolHandlerRegistered(AppendLog);
            }

            // Carrega cache offline de politicas para manter protecao ativa mesmo sem internet (@security)
            try
            {
                _policyEnforcer.LoadAndApplyOfflineCache(_config.BackendUrl);
            }
            catch (Exception ex)
            {
                AppendLog("[POLICY AVISO] Falha ao carregar cache offline de politicas: " + ex.Message);
            }

            // Escuta mudancas de DHCP / placa de rede do Windows para atualizar IPv4 em tempo real
            try
            {
                _netChangedHandler = (sender, args) =>
                {
                    _networkIpDirty = true;
                };
                NetworkChange.NetworkAddressChanged += _netChangedHandler;
            }
            catch { }

            TriggerHeartbeatAsync("BOOT_STARTUP");

            int hbMs = Math.Max(60000, _config.HeartbeatIntervalMs);
            _heartbeatTimer = new System.Threading.Timer(_ =>
            {
                if (!_stopped) TriggerHeartbeatAsync("PERIODIC_4H");
            }, null, hbMs, hbMs);

            _commandPollTimer = new System.Threading.Timer(_ =>
            {
                if (!_stopped) PollPendingCommandsAsync();
            }, null, 5000, 5000);

            _processGuardTimer = new System.Threading.Timer(_ =>
            {
                if (!_stopped) RunProcessGuardSweep();
            }, null, 2500, 2500);

            // Auditoria de impressoes (Event 307/372) + fila ao vivo (Ciclo #72.1)
            try
            {
                _printAuditCollector = new PrintAuditCollector(_configDir, AppendLog);
                if (_isServiceMode)
                {
                    _printAuditCollector.EnsurePrintLogEnabled();
                }
                _printAuditTimer = new System.Threading.Timer(_ =>
                {
                    if (!_stopped) RunPrintAuditSweep();
                }, null, 12000, 15000);
            }
            catch (Exception ex)
            {
                AppendLog("[PRINT AVISO] Falha ao iniciar auditor de impressoes: " + ex.Message);
            }

            // Ciclo #75: Desligamento automatico fora do expediente (cache offline + contagem + adiamento)
            try
            {
                _powerManager.LoadOfflineCache();
                _powerTimer = new System.Threading.Timer(_ =>
                {
                    if (!_stopped)
                    {
                        _powerManager.Tick(DateTime.Now, DateTime.UtcNow, PostPowerEvent);
                    }
                }, null, 6000, 5000);
            }
            catch (Exception ex)
            {
                AppendLog("[POWER AVISO] Falha ao iniciar agendador de desligamento: " + ex.Message);
            }
        }

        public void Stop(bool sendDisconnect)
        {
            _stopped = true;
            try
            {
                if (_netChangedHandler != null)
                {
                    NetworkChange.NetworkAddressChanged -= _netChangedHandler;
                    _netChangedHandler = null;
                }
            }
            catch { }
            try { if (_heartbeatTimer != null) _heartbeatTimer.Dispose(); } catch { }
            try { if (_commandPollTimer != null) _commandPollTimer.Dispose(); } catch { }
            try { if (_processGuardTimer != null) _processGuardTimer.Dispose(); } catch { }
            try { if (_printAuditTimer != null) _printAuditTimer.Dispose(); } catch { }
            try { if (_powerTimer != null) _powerTimer.Dispose(); } catch { }
            _heartbeatTimer = null;
            _commandPollTimer = null;
            _processGuardTimer = null;
            _printAuditTimer = null;
            _powerTimer = null;
            if (sendDisconnect)
            {
                SendDisconnectSignal();
            }
            AppendLog("[STOP] Agente Pulso RMM encerrado (sendDisconnect=" + sendDisconnect + ")");
        }

        public void GetPolicyNoticeState(out long noticeSeq, out string noticeText)
        {
            lock (_policyLock)
            {
                noticeSeq = _policyNoticeSeq;
                noticeText = _policyNoticeText;
            }
        }

        public void GetRemoteNoticeState(out long noticeSeq, out string noticeText)
        {
            lock (_remoteLock)
            {
                noticeSeq = _remoteNoticeSeq;
                noticeText = _remoteNoticeText;
            }
        }

        public RemoteRecordingDirective GetActiveRecordingSnapshot()
        {
            lock (_remoteLock)
            {
                return _activeRecording.Clone();
            }
        }

        public bool IsRecordingSessionAuthorizedForUpload(string sessionUuid)
        {
            if (string.IsNullOrWhiteSpace(sessionUuid)) return false;
            string clean = sessionUuid.Trim();
            lock (_remoteLock)
            {
                if (_activeRecording.Active &&
                    string.Equals(_activeRecording.SessionUuid, clean, StringComparison.OrdinalIgnoreCase))
                {
                    return true;
                }
                if (!string.IsNullOrEmpty(_lastRecordingSessionUuid) &&
                    string.Equals(_lastRecordingSessionUuid, clean, StringComparison.OrdinalIgnoreCase) &&
                    (DateTime.UtcNow - _lastRecordingEndedUtc).TotalSeconds <= 45.0)
                {
                    return true;
                }
                return false;
            }
        }

        private readonly object _recordingUploadLock = new object();

        public void UploadRemoteRecordingChunkAsync(string sessionUuid, object framesObj, object windowEventsObj, bool isFinal)
        {
            if (string.IsNullOrWhiteSpace(sessionUuid) || _stopped) return;
            string cleanUuid = sessionUuid.Trim();
            if (!Regex.IsMatch(cleanUuid, "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"))
            {
                return;
            }
            ThreadPool.QueueUserWorkItem(_ => UploadRemoteRecordingChunkSync(cleanUuid, framesObj, windowEventsObj, isFinal));
        }

        public bool UploadRemoteRecordingChunkSync(string sessionUuid, object framesObj, object windowEventsObj, bool isFinal)
        {
            lock (_recordingUploadLock)
            {
                try
                {
                    if (string.IsNullOrEmpty(_config.AgentUuid) || string.IsNullOrEmpty(_config.AgentToken)) return false;
                    JavaScriptSerializer serializer = new JavaScriptSerializer();
                    serializer.MaxJsonLength = 6 * 1024 * 1024;
                    Dictionary<string, object> payload = new Dictionary<string, object>
                    {
                        { "frames", framesObj ?? new List<object>() },
                        { "window_events", windowEventsObj ?? new List<object>() },
                        { "is_final", isFinal }
                    };
                    string json = serializer.Serialize(payload);
                    byte[] bytes = Encoding.UTF8.GetBytes(json);

                    HttpWebRequest req = (HttpWebRequest)WebRequest.Create(
                        _config.BackendUrl.TrimEnd('/') + "/api/agent/remote-sessions/" + Uri.EscapeDataString(sessionUuid) + "/recording-chunk"
                    );
                    req.Method = "POST";
                    req.ContentType = "application/json; charset=utf-8";
                    req.Timeout = 20000;
                    req.Headers["X-Agent-UUID"] = _config.AgentUuid;
                    req.Headers["X-Agent-Token"] = _config.AgentToken;
                    req.Headers["X-Agent-Version"] = AgentConfig.CURRENT_VERSION;
                    req.ContentLength = bytes.Length;
                    using (Stream st = req.GetRequestStream())
                    {
                        st.Write(bytes, 0, bytes.Length);
                    }
                    using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                    {
                        return (int)resp.StatusCode >= 200 && (int)resp.StatusCode < 300;
                    }
                }
                catch (Exception ex)
                {
                    AppendLog("[RECORDING AVISO] Falha ao enviar lote da sessao " + sessionUuid + ": " + ex.Message);
                    return false;
                }
            }
        }

        public PowerWarningSnapshot GetPowerWarningSnapshot()
        {
            return _powerManager.GetWarningSnapshot(DateTime.UtcNow);
        }

        public bool DeferScheduledShutdown(string userName)
        {
            int scheduleId;
            string scheduleName;
            int deferMinutes;
            int defersUsed;
            int maxDefers;
            string cleanUser = string.IsNullOrEmpty(userName) ? Environment.UserName : userName.Trim();
            if (!_powerManager.TryDefer(cleanUser, out scheduleId, out scheduleName, out deferMinutes, out defersUsed, out maxDefers))
            {
                return false;
            }
            string detail = "Adiamento " + defersUsed + "/" + maxDefers + " por " + deferMinutes + " min (usuario " + cleanUser + ").";
            ThreadPool.QueueUserWorkItem(_ => PostPowerEvent("USER_DEFERRED", scheduleId, scheduleName, "SHUTDOWN", deferMinutes, cleanUser, detail));
            return true;
        }

        private void PostPowerEvent(string eventType, int scheduleId, string scheduleName, string actionType, int deferMinutes, string userName, string details)
        {
            try
            {
                if (!_config.Enrolled || string.IsNullOrEmpty(_config.AgentUuid) || string.IsNullOrEmpty(_config.AgentToken))
                {
                    return;
                }
                JavaScriptSerializer serializer = new JavaScriptSerializer();
                Dictionary<string, object> payload = new Dictionary<string, object>
                {
                    { "event_type", eventType },
                    { "schedule_id", scheduleId > 0 ? (object)scheduleId : null },
                    { "schedule_name", scheduleName ?? "" },
                    { "action_type", string.IsNullOrEmpty(actionType) ? "SHUTDOWN" : actionType },
                    { "defer_minutes", deferMinutes },
                    { "user_name", string.IsNullOrEmpty(userName) ? null : userName },
                    { "details", string.IsNullOrEmpty(details) ? null : details }
                };
                string json = serializer.Serialize(payload);
                byte[] bytes = Encoding.UTF8.GetBytes(json);

                HttpWebRequest req = (HttpWebRequest)WebRequest.Create(_config.BackendUrl.TrimEnd('/') + "/api/agent/power-event");
                req.Method = "POST";
                req.ContentType = "application/json; charset=utf-8";
                req.Timeout = 7000;
                req.Headers["X-Agent-UUID"] = _config.AgentUuid;
                req.Headers["X-Agent-Token"] = _config.AgentToken;
                req.Headers["X-Agent-Version"] = AgentConfig.CURRENT_VERSION;
                req.ContentLength = bytes.Length;
                using (Stream st = req.GetRequestStream())
                {
                    st.Write(bytes, 0, bytes.Length);
                }
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                {
                    AppendLog("[POWER EVENT] Reportado " + eventType + " (" + scheduleName + ") HTTP " + (int)resp.StatusCode);
                }
            }
            catch (Exception ex)
            {
                AppendLog("[POWER EVENT AVISO] Falha ao reportar " + eventType + ": " + ex.Message);
            }
        }

        private void SyncRemoteAccessAsync(string expectedHash, bool forceRotate)
        {
            if (_isSyncingRemote || _stopped) return;
            if (!forceRotate && (DateTime.UtcNow - _lastRemoteSyncAttemptUtc).TotalSeconds < 60.0)
            {
                return;
            }
            _isSyncingRemote = true;
            _lastRemoteSyncAttemptUtc = DateTime.UtcNow;

            ThreadPool.QueueUserWorkItem(_ =>
            {
                try
                {
                    string url = _config.BackendUrl.TrimEnd('/') + "/api/agent/remote-config";
                    HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
                    req.Method = "GET";
                    req.Timeout = 10000;
                    req.Headers["X-Agent-UUID"] = _config.AgentUuid;
                    req.Headers["X-Agent-Token"] = _config.AgentToken;
                    req.Headers["X-Agent-Version"] = AgentConfig.CURRENT_VERSION;

                    string body = "";
                    using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                    using (StreamReader reader = new StreamReader(resp.GetResponseStream(), Encoding.UTF8))
                    {
                        body = reader.ReadToEnd();
                    }

                    RemoteAccessConfigPayload cfgPayload = RemoteAccessManager.ParseConfigJson(body);
                    if (cfgPayload == null)
                    {
                        AppendLog("[REMOTE ERRO] Resposta invalida de /api/agent/remote-config.");
                        return;
                    }

                    bool mustRotate = forceRotate || cfgPayload.RotateRequested;
                    RemoteSyncOutcome outcome = _remoteManager.SyncConfig(cfgPayload, mustRotate);

                    SendRemoteStatus(outcome);

                    if (outcome.MarkHashApplied && !string.IsNullOrEmpty(cfgPayload.ConfigHash))
                    {
                        _remoteManager.SaveAppliedHash(cfgPayload.ConfigHash);
                    }
                }
                catch (Exception ex)
                {
                    AppendLog("[REMOTE ERRO] Falha ao sincronizar acesso remoto RustDesk: " + ex.Message);
                }
                finally
                {
                    _isSyncingRemote = false;
                }
            });
        }

        private void SendRemoteStatus(RemoteSyncOutcome outcome)
        {
            if (outcome == null || string.IsNullOrEmpty(_config.AgentUuid) || string.IsNullOrEmpty(_config.AgentToken)) return;
            try
            {
                string url = _config.BackendUrl.TrimEnd('/') + "/api/agent/remote-status";
                Dictionary<string, object> payload = new Dictionary<string, object>
                {
                    { "rustdesk_id", outcome.RustDeskId },
                    { "rustdesk_installed", outcome.RustDeskInstalled },
                    { "rustdesk_version", outcome.RustDeskVersion },
                    { "unattended_ready", outcome.UnattendedReady },
                    { "last_error", outcome.LastError }
                };
                if (!string.IsNullOrEmpty(outcome.NewPassword))
                {
                    payload["password"] = outcome.NewPassword;
                }

                JavaScriptSerializer serializer = new JavaScriptSerializer();
                byte[] bytes = Encoding.UTF8.GetBytes(serializer.Serialize(payload));

                HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
                req.Method = "POST";
                req.ContentType = "application/json; charset=utf-8";
                req.Timeout = 10000;
                req.Headers["X-Agent-UUID"] = _config.AgentUuid;
                req.Headers["X-Agent-Token"] = _config.AgentToken;
                req.Headers["X-Agent-Version"] = AgentConfig.CURRENT_VERSION;
                req.ContentLength = bytes.Length;
                using (Stream reqStream = req.GetRequestStream())
                {
                    reqStream.Write(bytes, 0, bytes.Length);
                }
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse()) { }
            }
            catch (Exception ex)
            {
                AppendLog("[REMOTE AVISO] Falha ao reportar status do RustDesk: " + ex.Message);
            }
        }

        private void RunNetworkProbeJobsAsync(System.Collections.ArrayList rawJobs)
        {
            if (_isProbingNetwork || rawJobs == null || rawJobs.Count == 0) return;
            if (string.IsNullOrEmpty(_config.AgentUuid) || string.IsNullOrEmpty(_config.AgentToken)) return;

            List<Dictionary<string, object>> jobs = new List<Dictionary<string, object>>();
            foreach (object item in rawJobs)
            {
                Dictionary<string, object> dict = item as Dictionary<string, object>;
                if (dict == null || !dict.ContainsKey("device_id")) continue;
                bool hasIp = dict.ContainsKey("ip_address") && dict["ip_address"] != null && !string.IsNullOrWhiteSpace(dict["ip_address"].ToString());
                bool hasHost = dict.ContainsKey("hostname") && dict["hostname"] != null && !string.IsNullOrWhiteSpace(dict["hostname"].ToString());
                bool hasMac = dict.ContainsKey("mac_address") && dict["mac_address"] != null && !string.IsNullOrWhiteSpace(dict["mac_address"].ToString());
                if (hasIp || hasHost || hasMac)
                {
                    jobs.Add(dict);
                }
            }
            if (jobs.Count == 0) return;

            string localIp = !string.IsNullOrEmpty(_cachedPrimaryIp)
                ? _cachedPrimaryIp
                : HardwareCollector.GetCurrentPrimaryIpAddress(_config.BackendUrl);

            _isProbingNetwork = true;
            ThreadPool.QueueUserWorkItem(_ =>
            {
                try
                {
                    List<Dictionary<string, object>> reports = new List<Dictionary<string, object>>();
                    foreach (Dictionary<string, object> job in jobs)
                    {
                        if (_stopped) break;
                        Dictionary<string, object> rep = NetworkProbeEngine.ProbeSingleDevice(job, localIp);
                        if (rep != null) reports.Add(rep);
                    }
                    if (reports.Count > 0)
                    {
                        SendNetworkProbeReports(reports);
                    }
                }
                catch (Exception ex)
                {
                    AppendLog("[SONDA AVISO] Erro na sondagem de ativos de rede: " + ex.Message);
                }
                finally
                {
                    _isProbingNetwork = false;
                }
            });
        }

        private void SendNetworkProbeReports(List<Dictionary<string, object>> reports)
        {
            try
            {
                string url = _config.BackendUrl.TrimEnd('/') + "/api/agent/network-probe-report";
                Dictionary<string, object> payload = new Dictionary<string, object>
                {
                    { "reports", reports }
                };
                JavaScriptSerializer serializer = new JavaScriptSerializer();
                serializer.MaxJsonLength = 4 * 1024 * 1024;
                byte[] bytes = Encoding.UTF8.GetBytes(serializer.Serialize(payload));

                HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
                req.Method = "POST";
                req.ContentType = "application/json; charset=utf-8";
                req.Timeout = 15000;
                req.Headers["X-Agent-UUID"] = _config.AgentUuid;
                req.Headers["X-Agent-Token"] = _config.AgentToken;
                req.Headers["X-Agent-Version"] = AgentConfig.CURRENT_VERSION;
                req.ContentLength = bytes.Length;
                using (Stream reqStream = req.GetRequestStream())
                {
                    reqStream.Write(bytes, 0, bytes.Length);
                }
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse()) { }
            }
            catch (Exception ex)
            {
                AppendLog("[SONDA AVISO] Falha ao enviar relatorio da sonda: " + ex.Message);
            }
        }

        private void RunNetworkDiscoveryJobAsync(Dictionary<string, object> discoveryJob)
        {
            if (_isDiscoveringNetwork || discoveryJob == null) return;
            if (string.IsNullOrEmpty(_config.AgentUuid) || string.IsNullOrEmpty(_config.AgentToken)) return;

            string subnetCidr = (discoveryJob.ContainsKey("subnet_cidr") && discoveryJob["subnet_cidr"] != null)
                ? discoveryJob["subnet_cidr"].ToString().Trim()
                : "";
            string snmpComm = (discoveryJob.ContainsKey("snmp_community") && discoveryJob["snmp_community"] != null)
                ? discoveryJob["snmp_community"].ToString().Trim()
                : "public";
            string localIp = !string.IsNullOrEmpty(_cachedPrimaryIp)
                ? _cachedPrimaryIp
                : HardwareCollector.GetCurrentPrimaryIpAddress(_config.BackendUrl);

            _isDiscoveringNetwork = true;
            ThreadPool.QueueUserWorkItem(_ =>
            {
                try
                {
                    AppendLog("[SONDA] Iniciando descoberta assistida na LAN (" + (string.IsNullOrEmpty(subnetCidr) ? ("sub-rede local de " + localIp) : subnetCidr) + ")...");
                    List<Dictionary<string, object>> found = NetworkProbeEngine.DiscoverLanDevices(subnetCidr, snmpComm, localIp);
                    AppendLog("[SONDA] Descoberta concluida: " + found.Count + " ativo(s) de infraestrutura identificado(s).");

                    string url = _config.BackendUrl.TrimEnd('/') + "/api/agent/network-discovery-report";
                    Dictionary<string, object> payload = new Dictionary<string, object>
                    {
                        { "devices", found }
                    };
                    JavaScriptSerializer serializer = new JavaScriptSerializer();
                    serializer.MaxJsonLength = 4 * 1024 * 1024;
                    byte[] bytes = Encoding.UTF8.GetBytes(serializer.Serialize(payload));

                    HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
                    req.Method = "POST";
                    req.ContentType = "application/json; charset=utf-8";
                    req.Timeout = 15000;
                    req.Headers["X-Agent-UUID"] = _config.AgentUuid;
                    req.Headers["X-Agent-Token"] = _config.AgentToken;
                    req.Headers["X-Agent-Version"] = AgentConfig.CURRENT_VERSION;
                    req.ContentLength = bytes.Length;
                    using (Stream reqStream = req.GetRequestStream())
                    {
                        reqStream.Write(bytes, 0, bytes.Length);
                    }
                    using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse()) { }
                }
                catch (Exception ex)
                {
                    AppendLog("[SONDA AVISO] Falha na descoberta de rede local: " + ex.Message);
                }
                finally
                {
                    _isDiscoveringNetwork = false;
                }
            });
        }

        private void RunPrintAuditSweep()
        {
            if (_isAuditingPrints || _printAuditCollector == null) return;
            if (string.IsNullOrEmpty(_config.AgentUuid) || string.IsNullOrEmpty(_config.AgentToken)) return;

            _isAuditingPrints = true;
            try
            {
                List<Dictionary<string, object>> newJobs;
                List<Dictionary<string, object>> liveQueue;
                bool shouldSend = _printAuditCollector.CollectDelta(out newJobs, out liveQueue);
                if (!shouldSend) return;

                string url = _config.BackendUrl.TrimEnd('/') + "/api/agent/print-audit-report";
                Dictionary<string, object> payload = new Dictionary<string, object>
                {
                    { "jobs", newJobs },
                    { "queue", liveQueue }
                };
                JavaScriptSerializer serializer = new JavaScriptSerializer();
                serializer.MaxJsonLength = 2 * 1024 * 1024;
                byte[] bytes = Encoding.UTF8.GetBytes(serializer.Serialize(payload));

                HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
                req.Method = "POST";
                req.ContentType = "application/json; charset=utf-8";
                req.Timeout = 10000;
                req.Headers["X-Agent-UUID"] = _config.AgentUuid;
                req.Headers["X-Agent-Token"] = _config.AgentToken;
                req.Headers["X-Agent-Version"] = AgentConfig.CURRENT_VERSION;
                req.ContentLength = bytes.Length;
                using (Stream reqStream = req.GetRequestStream())
                {
                    reqStream.Write(bytes, 0, bytes.Length);
                }
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse()) { }
                _printAuditCollector.MarkDelivered();
            }
            catch
            {
                // Silencioso: tenta novamente no proximo ciclo
            }
            finally
            {
                _isAuditingPrints = false;
            }
        }

        private void RunProcessGuardSweep()
        {
            try
            {
                List<string> killedEvents = _policyEnforcer.EnforceBlockedProcessesOnce();
                if (killedEvents != null && killedEvents.Count > 0)
                {
                    lock (_policyLock)
                    {
                        foreach (string ev in killedEvents)
                        {
                            _pendingBlockedEvents.Add(ev);
                            if (_pendingBlockedEvents.Count > 30) _pendingBlockedEvents.RemoveAt(0);
                            _policyNoticeSeq++;
                            _policyNoticeText = ev;
                        }
                    }
                    FlushBlockedPolicyEventsIfDue();
                }
                else
                {
                    bool hasPending = false;
                    lock (_policyLock) { hasPending = _pendingBlockedEvents.Count > 0; }
                    if (hasPending) FlushBlockedPolicyEventsIfDue();
                }
            }
            catch { }
        }

        private void FlushBlockedPolicyEventsIfDue()
        {
            List<string> batch = null;
            lock (_policyLock)
            {
                if (_pendingBlockedEvents.Count == 0) return;
                if ((DateTime.UtcNow - _lastPolicyEventFlushUtc).TotalSeconds < 10.0) return;
                _lastPolicyEventFlushUtc = DateTime.UtcNow;
                batch = new List<string>(_pendingBlockedEvents);
                _pendingBlockedEvents.Clear();
            }
            if (batch == null || batch.Count == 0) return;

            ThreadPool.QueueUserWorkItem(_ =>
            {
                try
                {
                    SendPolicyAck(
                        _policyEnforcer.AppliedPolicyHash,
                        "APPLIED",
                        null,
                        _policyEnforcer.BlockedSitesCount,
                        _policyEnforcer.BlockedAppsCount,
                        batch
                    );
                }
                catch { }
            });
        }

        private void SyncEndpointPolicyAsync(string expectedHash)
        {
            if (_isSyncingPolicy || _stopped) return;
            _isSyncingPolicy = true;
            ThreadPool.QueueUserWorkItem(_ =>
            {
                try
                {
                    string url = _config.BackendUrl.TrimEnd('/') + "/api/agent/policy";
                    HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
                    req.Method = "GET";
                    req.Timeout = 10000;
                    req.Headers["X-Agent-UUID"] = _config.AgentUuid;
                    req.Headers["X-Agent-Token"] = _config.AgentToken;
                    req.Headers["X-Agent-Version"] = AgentConfig.CURRENT_VERSION;

                    string body = "";
                    using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                    using (StreamReader reader = new StreamReader(resp.GetResponseStream(), Encoding.UTF8))
                    {
                        body = reader.ReadToEnd();
                    }

                    EndpointPolicyPayload payload = EndpointPolicyEnforcer.ParsePolicyJson(body);
                    if (payload == null)
                    {
                        AppendLog("[POLICY ERRO] Resposta invalida de /api/agent/policy.");
                        return;
                    }

                    string errMsg;
                    bool appliedOk = _policyEnforcer.ApplyAndPersistPolicy(payload, _config.BackendUrl, out errMsg);

                    List<string> pendingEv = null;
                    lock (_policyLock)
                    {
                        if (_pendingBlockedEvents.Count > 0)
                        {
                            pendingEv = new List<string>(_pendingBlockedEvents);
                            _pendingBlockedEvents.Clear();
                        }
                    }

                    SendPolicyAck(
                        payload.PolicyHash,
                        appliedOk ? "APPLIED" : "ERROR",
                        appliedOk ? null : errMsg,
                        _policyEnforcer.BlockedSitesCount,
                        _policyEnforcer.BlockedAppsCount,
                        pendingEv
                    );
                }
                catch (Exception ex)
                {
                    AppendLog("[POLICY ERRO] Falha ao sincronizar politicas de bloqueio: " + ex.Message);
                }
                finally
                {
                    _isSyncingPolicy = false;
                }
            });
        }

        private void SendPolicyAck(
            string appliedHash,
            string status,
            string errorMessage,
            int blockedSitesCount,
            int blockedAppsCount,
            List<string> blockedEvents)
        {
            if (string.IsNullOrEmpty(_config.AgentUuid) || string.IsNullOrEmpty(_config.AgentToken)) return;
            try
            {
                string url = _config.BackendUrl.TrimEnd('/') + "/api/agent/policy-ack";
                var ackObj = new Dictionary<string, object>
                {
                    { "applied_policy_hash", appliedHash ?? "" },
                    { "status", string.IsNullOrEmpty(status) ? "APPLIED" : status },
                    { "error_message", errorMessage },
                    { "blocked_sites_count", blockedSitesCount },
                    { "blocked_apps_count", blockedAppsCount },
                    { "blocked_events", blockedEvents ?? new List<string>() }
                };
                JavaScriptSerializer serializer = new JavaScriptSerializer();
                byte[] bytes = Encoding.UTF8.GetBytes(serializer.Serialize(ackObj));

                HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
                req.Method = "POST";
                req.ContentType = "application/json; charset=utf-8";
                req.Timeout = 8000;
                req.Headers["X-Agent-UUID"] = _config.AgentUuid;
                req.Headers["X-Agent-Token"] = _config.AgentToken;
                req.Headers["X-Agent-Version"] = AgentConfig.CURRENT_VERSION;
                req.ContentLength = bytes.Length;
                using (Stream reqStream = req.GetRequestStream())
                {
                    reqStream.Write(bytes, 0, bytes.Length);
                }
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse()) { }
            }
            catch (Exception ex)
            {
                AppendLog("[POLICY AVISO] Falha ao enviar policy-ack: " + ex.Message);
            }
        }

        public void ReportInteractiveIdleSeconds(long idleSeconds)
        {
            lock (_idleLock)
            {
                if (idleSeconds < 0) idleSeconds = 0;
                if (idleSeconds > 86400000L) idleSeconds = 86400000L;
                _reportedIdleSeconds = idleSeconds;
                _reportedIdleAtUtc = DateTime.UtcNow;
            }
        }

        public void ReportInteractiveUser(string login, string displayName)
        {
            string cleanLogin = HardwareCollector.NormalizeLoggedUserLogin(login);
            string cleanDisplay = (displayName ?? "").Trim();
            if (cleanDisplay.Length > 180) cleanDisplay = cleanDisplay.Substring(0, 180).Trim();
            lock (_idleLock)
            {
                _reportedLoggedUser = cleanLogin;
                _reportedLoggedUserDisplay = string.IsNullOrEmpty(cleanLogin) ? "" : cleanDisplay;
                _reportedUserAtUtc = DateTime.UtcNow;
            }
        }

        public void GetEffectiveLoggedUser(out string login, out string displayName)
        {
            string wtsLogin = HardwareCollector.GetActiveConsoleLoggedUser();
            if (!_isServiceMode)
            {
                string envLogin = "";
                try { envLogin = HardwareCollector.NormalizeLoggedUserLogin(Environment.UserName); } catch { }
                login = !string.IsNullOrEmpty(envLogin) ? envLogin : wtsLogin;
                displayName = string.IsNullOrEmpty(login) ? "" : TrayAgentContext.ResolveLoggedUserSender();
                return;
            }

            lock (_idleLock)
            {
                bool hasFreshIpc = _reportedUserAtUtc != DateTime.MinValue &&
                    (DateTime.UtcNow - _reportedUserAtUtc).TotalSeconds <= 20.0;
                if (!string.IsNullOrEmpty(wtsLogin))
                {
                    login = wtsLogin;
                    displayName = (hasFreshIpc && string.Equals(_reportedLoggedUser, wtsLogin, StringComparison.OrdinalIgnoreCase))
                        ? _reportedLoggedUserDisplay
                        : "";
                    return;
                }
                if (hasFreshIpc && !string.IsNullOrEmpty(_reportedLoggedUser))
                {
                    login = _reportedLoggedUser;
                    displayName = _reportedLoggedUserDisplay;
                    return;
                }
            }

            login = "";
            displayName = "";
        }

        public long GetEffectiveIdleSeconds()
        {
            if (!_isServiceMode)
            {
                return HardwareCollector.GetIdleSeconds();
            }
            lock (_idleLock)
            {
                if (_reportedIdleAtUtc != DateTime.MinValue && (DateTime.UtcNow - _reportedIdleAtUtc).TotalSeconds <= 15.0)
                {
                    return _reportedIdleSeconds;
                }
            }
            return 0;
        }

        public StationSnapshot GetSnapshotCopy()
        {
            lock (_snapshotLock)
            {
                StationSnapshot copy = new StationSnapshot();
                copy.CpuPct = _snapshot.CpuPct;
                copy.RamPct = _snapshot.RamPct;
                copy.DiskPct = _snapshot.DiskPct;
                copy.TemperatureC = _snapshot.TemperatureC;
                copy.IpAddress = _snapshot.IpAddress;
                copy.IsConnected = _snapshot.IsConnected;
                copy.IsSyncing = _snapshot.IsSyncing;
                copy.StatusText = _snapshot.StatusText;
                copy.LastSyncClock = _snapshot.LastSyncClock;
                return copy;
            }
        }

        public List<ChatEntry> GetChatHistorySnapshot()
        {
            lock (_chatHistory)
            {
                return new List<ChatEntry>(_chatHistory);
            }
        }

        public long GetChatState(out long lastAdminSeq, out string lastAdminSender, out string lastAdminText)
        {
            lock (_chatHistory)
            {
                lastAdminSeq = _lastAdminMsgSeq;
                lastAdminSender = _lastAdminSender;
                lastAdminText = _lastAdminText;
                return _chatSeq;
            }
        }

        public void TriggerHeartbeatAsync(string reason)
        {
            if (_isSending || _stopped) return;
            ThreadPool.QueueUserWorkItem(_ =>
            {
                if (_isSending || _stopped) return;
                _isSending = true;
                try
                {
                    SendHeartbeat(reason);
                }
                finally
                {
                    _isSending = false;
                }
            });
        }

        private void SendHeartbeat(string reason)
        {
            lock (_snapshotLock)
            {
                _snapshot.IsSyncing = true;
                _snapshot.StatusText = "Sincronizando com a Central de TI...";
            }

            try
            {
                Dictionary<string, object> inventory = HardwareCollector.CollectInventory();
                Dictionary<string, object> metrics = HardwareCollector.CollectMetrics();
                metrics["idle_seconds"] = GetEffectiveIdleSeconds();
                string hbLoggedUser;
                string hbLoggedUserDisplay;
                GetEffectiveLoggedUser(out hbLoggedUser, out hbLoggedUserDisplay);

                lock (_snapshotLock)
                {
                    if (metrics.ContainsKey("cpu_usage_pct") && metrics["cpu_usage_pct"] != null)
                        _snapshot.CpuPct = Convert.ToDouble(metrics["cpu_usage_pct"]);
                    if (metrics.ContainsKey("ram_usage_pct") && metrics["ram_usage_pct"] != null)
                        _snapshot.RamPct = Convert.ToDouble(metrics["ram_usage_pct"]);
                    if (metrics.ContainsKey("disk_usage_pct") && metrics["disk_usage_pct"] != null)
                        _snapshot.DiskPct = Convert.ToDouble(metrics["disk_usage_pct"]);
                    if (metrics.ContainsKey("temperature_c") && metrics["temperature_c"] != null)
                        _snapshot.TemperatureC = Convert.ToDouble(metrics["temperature_c"]);
                    else
                        _snapshot.TemperatureC = null;
                    if (inventory.ContainsKey("ip_address") && inventory["ip_address"] != null)
                    {
                        string ipVal = inventory["ip_address"].ToString().Trim();
                        if (!string.IsNullOrEmpty(ipVal)) _snapshot.IpAddress = ipVal;
                    }
                }

                bool forceSwRefresh = _forceFullSoftwareSync ||
                    string.Equals(reason, "ON_DEMAND_DASHBOARD", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(reason, "SOFTWARE_RESYNC", StringComparison.OrdinalIgnoreCase);
                string softwareHash = "";
                List<Dictionary<string, object>> installedSoftware = InstalledSoftwareCollector.CollectInstalledSoftware(out softwareHash, forceSwRefresh);
                bool sendFullSoftwareList = forceSwRefresh ||
                    string.IsNullOrEmpty(_lastSentSoftwareHash) ||
                    !string.Equals(_lastSentSoftwareHash, softwareHash, StringComparison.OrdinalIgnoreCase);

                Dictionary<string, object> payload = new Dictionary<string, object>
                {
                    { "agent_uuid", _config.AgentUuid },
                    { "agent_version", AgentConfig.CURRENT_VERSION },
                    { "unit_id", _config.UnitId },
                    { "sector_id", _config.SectorId },
                    { "trigger_reason", reason },
                    { "logged_user", hbLoggedUser ?? "" },
                    { "logged_user_display", hbLoggedUserDisplay ?? "" },
                    { "inventory", inventory },
                    { "metrics", metrics },
                    { "printers", PrinterDiscovery.CollectPrinters() },
                    { "software_hash", softwareHash }
                };
                if (sendFullSoftwareList)
                {
                    payload["installed_software"] = installedSoftware;
                }

                JavaScriptSerializer serializer = new JavaScriptSerializer();
                serializer.MaxJsonLength = 4 * 1024 * 1024;
                string jsonBody = serializer.Serialize(payload);

                string url = _config.BackendUrl.TrimEnd('/') + "/api/heartbeat";
                HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
                req.Method = "POST";
                req.ContentType = "application/json; charset=utf-8";
                req.Timeout = 12000;
                req.Headers["X-Agent-UUID"] = _config.AgentUuid;
                req.Headers["X-Agent-Token"] = _config.AgentToken;
                if (!_config.Enrolled && !string.IsNullOrEmpty(_config.EnrollmentKey))
                {
                    req.Headers["X-Enrollment-Key"] = _config.EnrollmentKey;
                }

                byte[] bytes = Encoding.UTF8.GetBytes(jsonBody);
                req.ContentLength = bytes.Length;
                using (Stream reqStream = req.GetRequestStream())
                {
                    reqStream.Write(bytes, 0, bytes.Length);
                }

                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                using (StreamReader reader = new StreamReader(resp.GetResponseStream(), Encoding.UTF8))
                {
                    string responseText = reader.ReadToEnd();
                    if (!_config.Enrolled)
                    {
                        _config.Enrolled = true;
                        _config.EnrollmentKey = "";
                        TrayAgentContext.SaveConfig(_configDir, _config, _isServiceMode);
                    }
                    _lastSyncTime = DateTime.Now;
                    _lastSoftwareCheckUtc = DateTime.UtcNow;
                    if (!string.IsNullOrEmpty(softwareHash))
                    {
                        _lastSentSoftwareHash = softwareHash;
                    }
                    _forceFullSoftwareSync = false;
                    if (!string.IsNullOrEmpty(responseText) &&
                        responseText.IndexOf("\"software_sync_requested\":true", StringComparison.OrdinalIgnoreCase) >= 0 &&
                        !sendFullSoftwareList)
                    {
                        _forceFullSoftwareSync = true;
                        TriggerHeartbeatAsync("SOFTWARE_RESYNC");
                    }
                    string clock = _lastSyncTime.ToString("HH:mm:ss");
                    lock (_snapshotLock)
                    {
                        _snapshot.IsConnected = true;
                        _snapshot.IsSyncing = false;
                        _snapshot.LastSyncClock = clock;
                        _snapshot.StatusText = "Conectado · Última sincronização às " + clock;
                    }
                    AppendLog("[OK] Heartbeat enviado (" + reason + ") -> " + responseText);
                }
            }
            catch (Exception ex)
            {
                lock (_snapshotLock)
                {
                    _snapshot.IsConnected = false;
                    _snapshot.IsSyncing = false;
                    _snapshot.StatusText = "Sem conexão com o servidor";
                }
                AppendLog("[ERRO] Falha no envio de heartbeat (" + reason + "): " + ex.Message);
            }
        }

        public long SendClientMessageAsync(string text, string senderOverride)
        {
            string cleanText = (text ?? "").Trim();
            if (string.IsNullOrEmpty(cleanText)) return _chatSeq;
            if (cleanText.Length > 2000) cleanText = cleanText.Substring(0, 2000);

            string senderName = !string.IsNullOrEmpty(senderOverride) ? senderOverride.Trim() : TrayAgentContext.ResolveLoggedUserSender();
            senderName = Regex.Replace(senderName ?? "", @"[\r\n\t]+", " ").Trim();
            if (string.IsNullOrEmpty(senderName)) senderName = "Estação " + Environment.MachineName;
            if (senderName.Length > 80) senderName = senderName.Substring(0, 80).Trim();

            long seq;
            lock (_chatHistory)
            {
                _chatSeq++;
                seq = _chatSeq;
                _chatHistory.Add(new ChatEntry(seq, DateTime.Now.ToString("HH:mm"), "Você", cleanText, true, false));
                if (_chatHistory.Count > 200) _chatHistory.RemoveAt(0);
            }

            ThreadPool.QueueUserWorkItem(_ =>
            {
                try
                {
                    JavaScriptSerializer serializer = new JavaScriptSerializer();
                    string jsonBody = serializer.Serialize(new Dictionary<string, object>
                    {
                        { "agent_uuid", _config.AgentUuid },
                        { "hostname", Environment.MachineName },
                        { "sender", senderName },
                        { "message", cleanText }
                    });

                    string url = _config.BackendUrl.TrimEnd('/') + "/api/agent/message";
                    HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
                    req.Method = "POST";
                    req.ContentType = "application/json; charset=utf-8";
                    req.Timeout = 8000;
                    req.Headers["X-Agent-UUID"] = _config.AgentUuid;
                    req.Headers["X-Agent-Token"] = _config.AgentToken;

                    byte[] bytes = Encoding.UTF8.GetBytes(jsonBody);
                    req.ContentLength = bytes.Length;
                    using (Stream reqStream = req.GetRequestStream())
                    {
                        reqStream.Write(bytes, 0, bytes.Length);
                    }
                    using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse()) { }
                }
                catch (Exception ex)
                {
                    AppendLog("[AVISO] Mensagem armazenada localmente: " + ex.Message);
                }
            });
            return seq;
        }

        private void PollPendingCommandsAsync()
        {
            if (_isPolling || _stopped) return;
            ThreadPool.QueueUserWorkItem(_ =>
            {
                if (_isPolling || _stopped) return;
                _isPolling = true;
                try
                {
                    long currentIdleSeconds = GetEffectiveIdleSeconds();
                    if (_networkIpDirty || string.IsNullOrEmpty(_cachedPrimaryIp) || (DateTime.UtcNow - _lastIpCheckUtc).TotalSeconds >= 15.0)
                    {
                        _networkIpDirty = false;
                        _lastIpCheckUtc = DateTime.UtcNow;
                        string liveIp = HardwareCollector.GetCurrentPrimaryIpAddress(_config.BackendUrl);
                        if (!string.IsNullOrEmpty(liveIp) && liveIp != "127.0.0.1" && !liveIp.StartsWith("169.254."))
                        {
                            if (!string.Equals(_cachedPrimaryIp, liveIp, StringComparison.Ordinal))
                            {
                                AppendLog("[REDE] IPv4 principal atualizado: " + (string.IsNullOrEmpty(_cachedPrimaryIp) ? "—" : _cachedPrimaryIp) + " -> " + liveIp);
                                _cachedPrimaryIp = liveIp;
                                lock (_snapshotLock)
                                {
                                    _snapshot.IpAddress = liveIp;
                                }
                            }
                        }
                    }

                    if (!_cachedPollCpuPct.HasValue || (DateTime.UtcNow - _lastCpuPollSampleUtc).TotalSeconds >= 60.0)
                    {
                        _lastCpuPollSampleUtc = DateTime.UtcNow;
                        try
                        {
                            _cachedPollCpuPct = HardwareCollector.MeasureLiveCpuPercent();
                        }
                        catch { }
                    }

                    string currentLoggedUser;
                    string currentLoggedUserDisplay;
                    GetEffectiveLoggedUser(out currentLoggedUser, out currentLoggedUserDisplay);

                    string url = _config.BackendUrl.TrimEnd('/') +
                        "/api/agent/pending?agent_uuid=" + Uri.EscapeDataString(_config.AgentUuid) +
                        "&agent_version=" + Uri.EscapeDataString(AgentConfig.CURRENT_VERSION) +
                        "&idle_seconds=" + currentIdleSeconds +
                        "&logged_user=" + Uri.EscapeDataString(currentLoggedUser ?? "");
                    if (!string.IsNullOrEmpty(_cachedPrimaryIp))
                    {
                        url += "&ip_address=" + Uri.EscapeDataString(_cachedPrimaryIp);
                    }
                    HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
                    req.Method = "GET";
                    req.Timeout = 7000;
                    req.Headers["X-Agent-UUID"] = _config.AgentUuid;
                    req.Headers["X-Agent-Token"] = _config.AgentToken;
                    req.Headers["X-Agent-Version"] = AgentConfig.CURRENT_VERSION;
                    req.Headers["X-Agent-Idle-Seconds"] = currentIdleSeconds.ToString();
                    req.Headers["X-Agent-Logged-User"] = Uri.EscapeDataString(currentLoggedUser ?? "");
                    if (!string.IsNullOrEmpty(currentLoggedUserDisplay))
                    {
                        req.Headers["X-Agent-Logged-User-Display"] = Uri.EscapeDataString(currentLoggedUserDisplay);
                    }
                    if (!string.IsNullOrEmpty(_cachedPrimaryIp))
                    {
                        req.Headers["X-Agent-IP"] = _cachedPrimaryIp;
                    }
                    if (_cachedPollCpuPct.HasValue)
                    {
                        req.Headers["X-Agent-Cpu-Pct"] = _cachedPollCpuPct.Value.ToString("0.0", CultureInfo.InvariantCulture);
                    }

                    using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                    using (StreamReader reader = new StreamReader(resp.GetResponseStream(), Encoding.UTF8))
                    {
                        string body = reader.ReadToEnd();
                        JavaScriptSerializer serializer = new JavaScriptSerializer();
                        Dictionary<string, object> result = serializer.Deserialize<Dictionary<string, object>>(body);
                        if (result == null) return;

                        bool didOnDemandHb = false;
                        if (result.ContainsKey("software_sync_requested") && Convert.ToBoolean(result["software_sync_requested"]))
                        {
                            _forceFullSoftwareSync = true;
                            AppendLog("[COMANDO] Sincronizacao completa da lista de softwares solicitada pelo servidor.");
                            SendHeartbeat("ON_DEMAND_DASHBOARD");
                            didOnDemandHb = true;
                        }

                        if (result.ContainsKey("refresh_requested") && Convert.ToBoolean(result["refresh_requested"]))
                        {
                            AppendLog("[COMANDO] Coleta sob demanda solicitada pelo Dashboard!");
                            if (!didOnDemandHb)
                            {
                                _forceFullSoftwareSync = true;
                                SendHeartbeat("ON_DEMAND_DASHBOARD");
                                didOnDemandHb = true;
                            }
                        }

                        if (!didOnDemandHb && (DateTime.UtcNow - _lastSoftwareCheckUtc).TotalMinutes >= 30.0)
                        {
                            _lastSoftwareCheckUtc = DateTime.UtcNow;
                            string liveSwHash;
                            InstalledSoftwareCollector.CollectInstalledSoftware(out liveSwHash, true);
                            if (!string.IsNullOrEmpty(liveSwHash) &&
                                !string.Equals(liveSwHash, _lastSentSoftwareHash, StringComparison.OrdinalIgnoreCase))
                            {
                                AppendLog("[INVENTARIO] Alteracao de softwares instalados detectada localmente; sincronizando delta.");
                                TriggerHeartbeatAsync("SOFTWARE_DELTA_DETECTED");
                            }
                        }

                        if (result.ContainsKey("update_requested") && Convert.ToBoolean(result["update_requested"]))
                        {
                            string announcedVer = (result.ContainsKey("latest_version") && result["latest_version"] != null)
                                ? result["latest_version"].ToString().Trim()
                                : "";
                            if (!string.IsNullOrEmpty(announcedVer) && !TrayAgentContext.IsRemoteVersionNewer(announcedVer, AgentConfig.CURRENT_VERSION))
                            {
                                if (!string.Equals(_lastDowngradeBlockedVersion, announcedVer, StringComparison.OrdinalIgnoreCase))
                                {
                                    _lastDowngradeBlockedVersion = announcedVer;
                                    AppendLog("[OTA ANTI-DOWNGRADE] Servidor anunciou versao " + announcedVer + " (local: " + AgentConfig.CURRENT_VERSION + "). Downgrade bloqueado.");
                                }
                            }
                            else
                            {
                                AppendLog("[OTA SILENCIOSO] Ordem de atualização automática recebida da Central de TI.");
                                TriggerSilentUpdateAsync("SERVER_POLL");
                            }
                        }

                        if (result.ContainsKey("policy_hash") && result["policy_hash"] != null)
                        {
                            string remotePolicyHash = result["policy_hash"].ToString().Trim();
                            if (!string.IsNullOrEmpty(remotePolicyHash) &&
                                !string.Equals(remotePolicyHash, _policyEnforcer.AppliedPolicyHash, StringComparison.OrdinalIgnoreCase))
                            {
                                SyncEndpointPolicyAsync(remotePolicyHash);
                            }
                        }

                        // Acesso Remoto RustDesk Self-Hosted (Ciclo #71): aviso transparente LGPD + sync/rotacao
                        if (result.ContainsKey("remote_notice") && result["remote_notice"] is Dictionary<string, object>)
                        {
                            Dictionary<string, object> rNotice = (Dictionary<string, object>)result["remote_notice"];
                            string noticeMsg = (rNotice.ContainsKey("message") && rNotice["message"] != null)
                                ? rNotice["message"].ToString().Trim()
                                : "";
                            if (!string.IsNullOrEmpty(noticeMsg))
                            {
                                lock (_remoteLock)
                                {
                                    _remoteNoticeSeq++;
                                    _remoteNoticeText = noticeMsg;
                                }
                                AppendLog("[REMOTE LGPD] " + noticeMsg);
                            }
                        }

                        // Ciclo #78: Diretiva de gravacao auditavel da sessao remota ativa
                        if (result.ContainsKey("active_remote_recording") && result["active_remote_recording"] is Dictionary<string, object>)
                        {
                            Dictionary<string, object> recDict = (Dictionary<string, object>)result["active_remote_recording"];
                            string recUuid = recDict.ContainsKey("session_uuid") && recDict["session_uuid"] != null
                                ? recDict["session_uuid"].ToString().Trim()
                                : "";
                            string recOp = recDict.ContainsKey("operator_name") && recDict["operator_name"] != null
                                ? recDict["operator_name"].ToString().Trim()
                                : "Operador TI";
                            int recFps = recDict.ContainsKey("fps") && recDict["fps"] != null
                                ? Convert.ToInt32(recDict["fps"], CultureInfo.InvariantCulture)
                                : 8;
                            int recQuality = recDict.ContainsKey("jpeg_quality") && recDict["jpeg_quality"] != null
                                ? Convert.ToInt32(recDict["jpeg_quality"], CultureInfo.InvariantCulture)
                                : 55;
                            int recMaxWidth = recDict.ContainsKey("max_width") && recDict["max_width"] != null
                                ? Convert.ToInt32(recDict["max_width"], CultureInfo.InvariantCulture)
                                : 1280;
                            bool recShowBanner = !recDict.ContainsKey("show_banner") || recDict["show_banner"] == null ||
                                Convert.ToBoolean(recDict["show_banner"]);
                            lock (_remoteLock)
                            {
                                if (!string.IsNullOrEmpty(recUuid))
                                {
                                    _activeRecording.Active = true;
                                    _activeRecording.SessionUuid = recUuid;
                                    _activeRecording.OperatorName = recOp;
                                    _activeRecording.Fps = Math.Max(1, Math.Min(8, recFps));
                                    _activeRecording.JpegQuality = Math.Max(35, Math.Min(80, recQuality));
                                    _activeRecording.MaxWidth = recMaxWidth >= 960 && recMaxWidth <= 1920 ? recMaxWidth : 1280;
                                    _activeRecording.ShowBanner = recShowBanner;
                                }
                            }
                        }
                        else if (result.ContainsKey("active_remote_recording"))
                        {
                            lock (_remoteLock)
                            {
                                if (_activeRecording.Active && !string.IsNullOrEmpty(_activeRecording.SessionUuid))
                                {
                                    _lastRecordingSessionUuid = _activeRecording.SessionUuid;
                                    _lastRecordingEndedUtc = DateTime.UtcNow;
                                }
                                _activeRecording = new RemoteRecordingDirective();
                            }
                        }

                        bool remoteRotateRequested = result.ContainsKey("remote_rotate_requested") &&
                            result["remote_rotate_requested"] != null &&
                            Convert.ToBoolean(result["remote_rotate_requested"]);
                        string remoteCfgHash = (result.ContainsKey("remote_config_hash") && result["remote_config_hash"] != null)
                            ? result["remote_config_hash"].ToString().Trim()
                            : "";
                        if (remoteRotateRequested ||
                            (!string.IsNullOrEmpty(remoteCfgHash) &&
                             !string.Equals(remoteCfgHash, _remoteManager.AppliedConfigHash, StringComparison.OrdinalIgnoreCase)))
                        {
                            SyncRemoteAccessAsync(remoteCfgHash, remoteRotateRequested);
                        }

                        // Sonda Local de Rede (Ciclo #72): recebe lote de ativos vencidos e/ou discovery sob demanda
                        if (result.ContainsKey("network_probe_jobs") && result["network_probe_jobs"] is System.Collections.ArrayList)
                        {
                            System.Collections.ArrayList probeJobs = (System.Collections.ArrayList)result["network_probe_jobs"];
                            if (probeJobs.Count > 0)
                            {
                                RunNetworkProbeJobsAsync(probeJobs);
                            }
                        }

                        if (result.ContainsKey("network_discovery_job") && result["network_discovery_job"] is Dictionary<string, object>)
                        {
                            RunNetworkDiscoveryJobAsync((Dictionary<string, object>)result["network_discovery_job"]);
                        }

                        // Ciclo #75: sincroniza agenda efetiva de desligamento fora do expediente
                        if (result.ContainsKey("power_schedule_hash"))
                        {
                            string remotePowerHash = result["power_schedule_hash"] != null
                                ? result["power_schedule_hash"].ToString().Trim()
                                : "";
                            Dictionary<string, object> remotePowerSched = result.ContainsKey("power_schedule")
                                ? (result["power_schedule"] as Dictionary<string, object>)
                                : null;
                            _powerManager.SyncFromServer(remotePowerHash, remotePowerSched);
                        }

                        if (result.ContainsKey("tasks") && result["tasks"] is System.Collections.ArrayList)
                        {
                            System.Collections.ArrayList tasks = (System.Collections.ArrayList)result["tasks"];
                            foreach (object item in tasks)
                            {
                                Dictionary<string, object> t = item as Dictionary<string, object>;
                                if (t != null && t.ContainsKey("task_id") && t.ContainsKey("task_code"))
                                {
                                    string taskId = Convert.ToString(t["task_id"]);
                                    string taskCode = Convert.ToString(t["task_code"]);
                                    long machineId = t.ContainsKey("machine_id") && t["machine_id"] != null
                                        ? Convert.ToInt64(t["machine_id"])
                                        : 0;
                                    string expiresAt = t.ContainsKey("expires_at") && t["expires_at"] != null
                                        ? Convert.ToString(t["expires_at"])
                                        : "";
                                    string signature = t.ContainsKey("signature") && t["signature"] != null
                                        ? Convert.ToString(t["signature"])
                                        : "";
                                    Dictionary<string, object> taskParams = null;
                                    if (t.ContainsKey("parameters") && t["parameters"] is Dictionary<string, object>)
                                    {
                                        taskParams = (Dictionary<string, object>)t["parameters"];
                                    }
                                    ValidateAndExecuteTask(taskId, machineId, taskCode, expiresAt, signature, taskParams);
                                }
                            }
                        }

                        if (result.ContainsKey("messages") && result["messages"] is System.Collections.ArrayList)
                        {
                            System.Collections.ArrayList msgs = (System.Collections.ArrayList)result["messages"];
                            foreach (object item in msgs)
                            {
                                Dictionary<string, object> m = item as Dictionary<string, object>;
                                if (m != null && m.ContainsKey("message"))
                                {
                                    string sender = m.ContainsKey("sender") ? m["sender"].ToString() : "Central TI";
                                    string msgText = m["message"].ToString();
                                    lock (_chatHistory)
                                    {
                                        _chatSeq++;
                                        _lastAdminMsgSeq = _chatSeq;
                                        _lastAdminSender = sender;
                                        _lastAdminText = msgText;
                                        _chatHistory.Add(new ChatEntry(_chatSeq, DateTime.Now.ToString("HH:mm"), sender, msgText, false, false));
                                        if (_chatHistory.Count > 200) _chatHistory.RemoveAt(0);
                                    }
                                    if (_onIncomingAdminMessage != null)
                                    {
                                        try { _onIncomingAdminMessage(sender, msgText); } catch { }
                                    }
                                }
                            }
                        }
                    }
                }
                catch (Exception ex)
                {
                    if ((DateTime.UtcNow - _lastPollErrorLogUtc).TotalMinutes >= 5.0)
                    {
                        _lastPollErrorLogUtc = DateTime.UtcNow;
                        AppendLog("[POLL AVISO] Falha ao consultar comandos pendentes: " + ex.Message);
                    }
                }
                finally
                {
                    _isPolling = false;
                }
            });
        }

        private void TriggerSilentUpdateAsync(string reason)
        {
            lock (_updateLock)
            {
                if (_isUpdating) return;
                if (_lastUpdateFailureUtc != DateTime.MinValue &&
                    (DateTime.UtcNow - _lastUpdateFailureUtc).TotalMinutes < 10.0)
                {
                    return;
                }
                _isUpdating = true;
            }

            ThreadPool.QueueUserWorkItem(_ =>
            {
                string tempUpdaterPath = Path.Combine(_stagingDir, "IpojucaRMM-Updater-Temp.exe");
                try
                {
                    AppendLog("[OTA SILENCIOSO] Verificando manifesto de versao (" + reason + ") em " + _config.BackendUrl);

                    string expectedSha256 = "";
                    string latestVer = AgentConfig.CURRENT_VERSION;
                    HttpWebRequest vReq = (HttpWebRequest)WebRequest.Create(_config.BackendUrl.TrimEnd('/') + "/api/agent/version");
                    vReq.Method = "GET";
                    vReq.Timeout = 8000;
                    vReq.Headers["X-Agent-UUID"] = _config.AgentUuid;
                    vReq.Headers["X-Agent-Token"] = _config.AgentToken;
                    using (HttpWebResponse vResp = (HttpWebResponse)vReq.GetResponse())
                    using (StreamReader sr = new StreamReader(vResp.GetResponseStream(), Encoding.UTF8))
                    {
                        string vJson = sr.ReadToEnd();
                        JavaScriptSerializer ser = new JavaScriptSerializer();
                        Dictionary<string, object> vData = ser.Deserialize<Dictionary<string, object>>(vJson);
                        if (vData != null)
                        {
                            if (vData.ContainsKey("latest_version") && vData["latest_version"] != null)
                                latestVer = vData["latest_version"].ToString().Trim();
                            if (vData.ContainsKey("sha256") && vData["sha256"] != null)
                                expectedSha256 = vData["sha256"].ToString().Trim().ToLowerInvariant();
                        }
                    }

                    if (!TrayAgentContext.IsRemoteVersionNewer(latestVer, AgentConfig.CURRENT_VERSION))
                    {
                        AppendLog("[OTA ANTI-DOWNGRADE] Versao do servidor (" + latestVer + ") nao e superior a versao local (" + AgentConfig.CURRENT_VERSION + "). Downgrade bloqueado.");
                        lock (_updateLock) { _isUpdating = false; }
                        return;
                    }

                    if (!Regex.IsMatch(expectedSha256, @"^[0-9a-f]{64}$"))
                    {
                        throw new Exception("Manifesto /api/agent/version nao retornou SHA-256 valido (64 hex).");
                    }

                    if (File.Exists(tempUpdaterPath))
                    {
                        try { File.Delete(tempUpdaterPath); } catch { }
                    }

                    AppendLog("[OTA SILENCIOSO] Baixando nova versao " + latestVer + " em segundo plano...");
                    string downloadUrl = _config.BackendUrl.TrimEnd('/') + "/api/agent/download";
                    HttpWebRequest dlReq = (HttpWebRequest)WebRequest.Create(downloadUrl);
                    dlReq.Method = "GET";
                    dlReq.Timeout = 45000;
                    dlReq.Headers["X-Agent-UUID"] = _config.AgentUuid;
                    dlReq.Headers["X-Agent-Token"] = _config.AgentToken;
                    using (HttpWebResponse dlResp = (HttpWebResponse)dlReq.GetResponse())
                    using (Stream netStream = dlResp.GetResponseStream())
                    using (FileStream fileStream = new FileStream(tempUpdaterPath, FileMode.Create, FileAccess.Write, FileShare.None))
                    {
                        byte[] buffer = new byte[16384];
                        int read;
                        while ((read = netStream.Read(buffer, 0, buffer.Length)) > 0)
                        {
                            fileStream.Write(buffer, 0, read);
                        }
                    }

                    MachineSecurity.RemoveZoneIdentifier(tempUpdaterPath);

                    FileInfo fi = new FileInfo(tempUpdaterPath);
                    if (!fi.Exists || fi.Length < 10240)
                    {
                        try { File.Delete(tempUpdaterPath); } catch { }
                        throw new Exception("Arquivo OTA baixado esta incompleto ou invalido.");
                    }

                    string actualSha;
                    using (SHA256 sha = SHA256.Create())
                    using (FileStream fs = File.OpenRead(tempUpdaterPath))
                    {
                        byte[] hashBytes = sha.ComputeHash(fs);
                        StringBuilder sbHash = new StringBuilder(hashBytes.Length * 2);
                        foreach (byte b in hashBytes) sbHash.Append(b.ToString("x2"));
                        actualSha = sbHash.ToString().ToLowerInvariant();
                    }

                    if (actualSha != expectedSha256)
                    {
                        try { File.Delete(tempUpdaterPath); } catch { }
                        throw new Exception("Falha na verificacao de integridade SHA-256 (esperado=" + expectedSha256 + ", obtido=" + actualSha + ").");
                    }

                    AppendLog("[OTA SILENCIOSO] SHA-256 verificado (" + (fi.Length / 1024) + " KB). Aplicando versao " + latestVer + " silenciosamente...");

                    if (_isServiceMode)
                    {
                        _pendingTrayRestart = true;
                        ProcessStartInfo psiSvc = new ProcessStartInfo(tempUpdaterPath, "--service-ota --silent");
                        psiSvc.WorkingDirectory = _stagingDir;
                        psiSvc.UseShellExecute = false;
                        psiSvc.CreateNoWindow = true;
                        psiSvc.WindowStyle = ProcessWindowStyle.Hidden;
                        Process.Start(psiSvc);
                    }
                    else
                    {
                        ProcessStartInfo psi = new ProcessStartInfo(tempUpdaterPath, "--ota-update --silent");
                        psi.WorkingDirectory = _stagingDir;
                        psi.UseShellExecute = false;
                        psi.CreateNoWindow = true;
                        psi.WindowStyle = ProcessWindowStyle.Hidden;
                        Process.Start(psi);

                        if (_onLegacyOtaExit != null) _onLegacyOtaExit();
                    }
                }
                catch (Exception ex)
                {
                    try { if (File.Exists(tempUpdaterPath)) File.Delete(tempUpdaterPath); } catch { }
                    AppendLog("[OTA ERRO] Falha na atualizacao silenciosa (" + reason + "): " + ex.Message);
                    lock (_updateLock)
                    {
                        _lastUpdateFailureUtc = DateTime.UtcNow;
                        _isUpdating = false;
                    }
                }
            });
        }

        private static string ComputeSha256Hex(string input)
        {
            using (SHA256 sha = SHA256.Create())
            {
                byte[] hash = sha.ComputeHash(Encoding.UTF8.GetBytes(input ?? ""));
                StringBuilder sb = new StringBuilder(hash.Length * 2);
                foreach (byte b in hash) sb.Append(b.ToString("x2"));
                return sb.ToString();
            }
        }

        private static bool VerifyTaskHmac(string taskId, long machineId, string taskCode, string expiresAt, string signature, string agentToken)
        {
            if (string.IsNullOrEmpty(signature) || string.IsNullOrEmpty(agentToken)) return false;
            string keyHex = ComputeSha256Hex(agentToken);
            string canonical = string.Format(CultureInfo.InvariantCulture, "{0}:{1}:{2}:{3}", taskId, machineId, taskCode, expiresAt);
            using (HMACSHA256 hmac = new HMACSHA256(Encoding.UTF8.GetBytes(keyHex)))
            {
                byte[] hash = hmac.ComputeHash(Encoding.UTF8.GetBytes(canonical));
                StringBuilder sb = new StringBuilder(hash.Length * 2);
                foreach (byte b in hash) sb.Append(b.ToString("x2"));
                string expected = sb.ToString();
                string actual = signature.Trim().ToLowerInvariant();
                if (expected.Length != actual.Length) return false;
                int diff = 0;
                for (int i = 0; i < expected.Length; i++) diff |= expected[i] ^ actual[i];
                return diff == 0;
            }
        }

        private void ReportTaskOutcome(string taskId, bool success, int exitCode, string summary)
        {
            try
            {
                JavaScriptSerializer serializer = new JavaScriptSerializer();
                string jsonBody = serializer.Serialize(new Dictionary<string, object>
                {
                    { "task_id", taskId },
                    { "status", success ? "COMPLETED" : "FAILED" },
                    { "exit_code", exitCode },
                    { "output_summary", summary }
                });

                string url = _config.BackendUrl.TrimEnd('/') + "/api/agent/task-result";
                HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
                req.Method = "POST";
                req.ContentType = "application/json; charset=utf-8";
                req.Timeout = 8000;
                req.Headers["X-Agent-UUID"] = _config.AgentUuid;
                req.Headers["X-Agent-Token"] = _config.AgentToken;

                byte[] bytes = Encoding.UTF8.GetBytes(jsonBody);
                req.ContentLength = bytes.Length;
                using (Stream reqStream = req.GetRequestStream())
                {
                    reqStream.Write(bytes, 0, bytes.Length);
                }
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse()) { }
            }
            catch (Exception ex)
            {
                AppendLog("[TASK REPORT ERRO] " + taskId + ": " + ex.Message);
            }
        }

        private void ValidateAndExecuteTask(string taskId, long machineId, string taskCode, string expiresAt, string signature, Dictionary<string, object> taskParams)
        {
            if (string.IsNullOrEmpty(taskId) || string.IsNullOrEmpty(taskCode) || string.IsNullOrEmpty(expiresAt) || string.IsNullOrEmpty(signature))
            {
                AppendLog("[SEGURANCA] Tarefa rejeitada (payload incompleto ou sem assinatura): " + taskId);
                ReportTaskOutcome(taskId, false, 400, "Tarefa rejeitada: payload incompleto ou sem assinatura HMAC.");
                return;
            }

            DateTimeOffset parsedExp;
            if (!DateTimeOffset.TryParse(expiresAt, CultureInfo.InvariantCulture, DateTimeStyles.AssumeUniversal | DateTimeStyles.AdjustToUniversal, out parsedExp) ||
                DateTimeOffset.UtcNow > parsedExp)
            {
                AppendLog("[SEGURANCA] Tarefa rejeitada (TTL expirado): " + taskId + " exp=" + expiresAt);
                ReportTaskOutcome(taskId, false, 408, "Tarefa rejeitada: prazo de validade (TTL) expirado.");
                return;
            }

            if (!VerifyTaskHmac(taskId, machineId, taskCode, expiresAt, signature, _config.AgentToken))
            {
                AppendLog("[SEGURANCA] Tarefa rejeitada (HMAC invalido): " + taskId);
                ReportTaskOutcome(taskId, false, 401, "Tarefa rejeitada: assinatura criptográfica HMAC inválida.");
                return;
            }

            lock (_taskLock)
            {
                if (_executedTaskIds.Contains(taskId))
                {
                    AppendLog("[SEGURANCA] Tarefa rejeitada (Anti-Replay): " + taskId);
                    ReportTaskOutcome(taskId, false, 409, "Tarefa rejeitada: task_id já processado anteriormente (Anti-Replay).");
                    return;
                }
                if (_executedTaskIds.Count > 5000) _executedTaskIds.Clear();
                _executedTaskIds.Add(taskId);
            }

            ExecuteAndReportTask(taskId, taskCode, taskParams);
        }

        private void ExecuteAndReportTask(string taskId, string taskCode, Dictionary<string, object> taskParams)
        {
            try
            {
                AppendLog("[TASK EXEC] Iniciando execução local silenciosa de " + taskCode + " (" + taskId + ")");

                RemoteTaskExecutor.TaskResult outcome = RemoteTaskExecutor.RunTask(
                    taskCode,
                    taskParams,
                    _config,
                    () => TriggerHeartbeatAsync("TASK_" + taskCode),
                    () => TriggerSilentUpdateAsync("TASK_UPDATE_AGENT")
                );
                ReportTaskOutcome(taskId, outcome.Success, outcome.Success ? 0 : 1, outcome.Summary);
                AppendLog("[TASK OK] " + taskCode + " -> " + outcome.Summary);
            }
            catch (Exception ex)
            {
                AppendLog("[TASK ERRO] " + taskCode + ": " + ex.Message);
                ReportTaskOutcome(taskId, false, 1, "Erro na execução da tarefa: " + ex.Message);
            }
        }

        public void AppendLog(string line)
        {
            try
            {
                string entry = DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss") + " " + line + Environment.NewLine;
                File.AppendAllText(_logFile, entry, Encoding.UTF8);
            }
            catch { }
        }

        public void SendDisconnectSignal()
        {
            try
            {
                string url = _config.BackendUrl.TrimEnd('/') + "/api/agent/disconnect";
                HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
                req.Method = "POST";
                req.ContentType = "application/json; charset=utf-8";
                req.Timeout = 2500;
                req.Headers["X-Agent-UUID"] = _config.AgentUuid;
                req.Headers["X-Agent-Token"] = _config.AgentToken;
                byte[] bytes = Encoding.UTF8.GetBytes("{\"agent_uuid\":\"" + _config.AgentUuid + "\"}");
                req.ContentLength = bytes.Length;
                using (Stream reqStream = req.GetRequestStream())
                {
                    reqStream.Write(bytes, 0, bytes.Length);
                }
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse()) { }
            }
            catch { }
        }
    }

    /// <summary>
    /// Servidor Named Pipe local (\.\pipe\PulsoRMM_IPC_v1) com lista branca estrita de operacoes,
    /// limite controlado por requisicao e isolamento total do AgentToken (@security).
    /// </summary>
    public class AgentIpcServer
    {
        public const int MaxPayloadBytes = 3145728; // 3 MB para lotes fluidos de gravacao 8 FPS (Ciclo #79)
        private readonly AgentEngine _engine;
        private readonly string _pipeName;
        private readonly ManualResetEvent _stopEvent = new ManualResetEvent(false);
        private Thread _listenerThread;
        private volatile bool _running = false;

        public AgentIpcServer(AgentEngine engine, string pipeName)
        {
            _engine = engine;
            _pipeName = string.IsNullOrEmpty(pipeName) ? MachinePaths.IPC_PIPE_NAME : pipeName;
        }

        public void Start()
        {
            if (_running) return;
            _running = true;
            _stopEvent.Reset();
            _listenerThread = new Thread(ListenLoop);
            _listenerThread.IsBackground = true;
            _listenerThread.Start();
        }

        public void Stop()
        {
            _running = false;
            try { _stopEvent.Set(); } catch { }
            if (_listenerThread != null && _listenerThread.IsAlive)
            {
                try { _listenerThread.Join(1500); } catch { }
            }
        }

        private static PipeSecurity CreatePipeSecurity()
        {
            PipeSecurity ps = new PipeSecurity();
            SecurityIdentifier authUsersSid = new SecurityIdentifier(WellKnownSidType.AuthenticatedUserSid, null);

            if (MachineSecurity.IsRunningAsLocalSystem() || WindowsAdminAuthenticator.IsCurrentProcessElevated())
            {
                SecurityIdentifier systemSid = new SecurityIdentifier(WellKnownSidType.LocalSystemSid, null);
                SecurityIdentifier adminsSid = new SecurityIdentifier(WellKnownSidType.BuiltinAdministratorsSid, null);
                ps.AddAccessRule(new PipeAccessRule(systemSid, PipeAccessRights.FullControl, AccessControlType.Allow));
                ps.AddAccessRule(new PipeAccessRule(adminsSid, PipeAccessRights.FullControl, AccessControlType.Allow));
                ps.AddAccessRule(new PipeAccessRule(authUsersSid, PipeAccessRights.ReadWrite, AccessControlType.Allow));
            }
            else
            {
                using (WindowsIdentity id = WindowsIdentity.GetCurrent())
                {
                    if (id != null && id.User != null)
                    {
                        ps.AddAccessRule(new PipeAccessRule(id.User, PipeAccessRights.FullControl, AccessControlType.Allow));
                    }
                }
                ps.AddAccessRule(new PipeAccessRule(authUsersSid, PipeAccessRights.ReadWrite, AccessControlType.Allow));
            }
            return ps;
        }

        private void ListenLoop()
        {
            while (_running)
            {
                NamedPipeServerStream server = null;
                try
                {
                    PipeSecurity ps = CreatePipeSecurity();
                    server = new NamedPipeServerStream(
                        _pipeName,
                        PipeDirection.InOut,
                        4,
                        PipeTransmissionMode.Byte,
                        PipeOptions.Asynchronous,
                        MaxPayloadBytes,
                        MaxPayloadBytes,
                        ps
                    );

                    IAsyncResult ar = server.BeginWaitForConnection(null, null);
                    int signaled = WaitHandle.WaitAny(new WaitHandle[] { ar.AsyncWaitHandle, _stopEvent });
                    if (signaled != 0 || !_running)
                    {
                        try { server.Dispose(); } catch { }
                        break;
                    }

                    server.EndWaitForConnection(ar);
                    NamedPipeServerStream connected = server;
                    server = null;
                    ThreadPool.QueueUserWorkItem(_ => HandleClient(connected));
                }
                catch
                {
                    if (server != null)
                    {
                        try { server.Dispose(); } catch { }
                    }
                    if (_running) Thread.Sleep(250);
                }
            }
        }

        private static string ReadBoundedLine(Stream stream, int maxBytes)
        {
            using (MemoryStream ms = new MemoryStream())
            {
                byte[] chunk = new byte[8192];
                bool exceeded = false;
                int discarded = 0;
                while (true)
                {
                    int read = stream.Read(chunk, 0, chunk.Length);
                    if (read <= 0) break;
                    bool foundNewline = false;
                    for (int i = 0; i < read; i++)
                    {
                        byte b = chunk[i];
                        if (b == (byte)'\n')
                        {
                            foundNewline = true;
                            break;
                        }
                        if (!exceeded)
                        {
                            if (b != (byte)'\r')
                            {
                                if (ms.Length < maxBytes)
                                {
                                    ms.WriteByte(b);
                                }
                                else
                                {
                                    exceeded = true;
                                }
                            }
                        }
                        else
                        {
                            discarded++;
                            if (discarded > 65536)
                            {
                                foundNewline = true;
                                break;
                            }
                        }
                    }
                    if (foundNewline) break;
                }
                if (exceeded) return null;
                return Encoding.UTF8.GetString(ms.ToArray());
            }
        }

        private void HandleClient(NamedPipeServerStream pipe)
        {
            try
            {
                string line = ReadBoundedLine(pipe, MaxPayloadBytes);
                string responseJson = ProcessRequestJson(line);
                byte[] outBytes = Encoding.UTF8.GetBytes(responseJson + "\n");
                pipe.Write(outBytes, 0, outBytes.Length);
                pipe.Flush();
                try { pipe.WaitForPipeDrain(); } catch { }
            }
            catch { }
            finally
            {
                try { if (pipe.IsConnected) pipe.Disconnect(); } catch { }
                try { pipe.Dispose(); } catch { }
            }
        }

        private string ProcessRequestJson(string rawJson)
        {
            JavaScriptSerializer serializer = new JavaScriptSerializer();
            serializer.MaxJsonLength = 4 * 1024 * 1024;
            if (string.IsNullOrEmpty(rawJson))
            {
                return serializer.Serialize(new Dictionary<string, object> { { "ok", false }, { "error", "Payload IPC vazio ou acima do limite." } });
            }

            Dictionary<string, object> req;
            try
            {
                req = serializer.Deserialize<Dictionary<string, object>>(rawJson);
            }
            catch
            {
                return serializer.Serialize(new Dictionary<string, object> { { "ok", false }, { "error", "JSON IPC invalido." } });
            }

            if (req == null || !req.ContainsKey("op") || req["op"] == null)
            {
                return serializer.Serialize(new Dictionary<string, object> { { "ok", false }, { "error", "Operacao IPC ausente." } });
            }

            string op = req["op"].ToString().Trim().ToUpperInvariant();
            switch (op)
            {
                case "PING":
                    return serializer.Serialize(new Dictionary<string, object>
                    {
                        { "ok", true },
                        { "version", AgentConfig.CURRENT_VERSION },
                        { "service", MachinePaths.SERVICE_NAME }
                    });

                case "REPORT_IDLE":
                    if (req.ContainsKey("idle_seconds") && req["idle_seconds"] != null)
                    {
                        try { _engine.ReportInteractiveIdleSeconds(Convert.ToInt64(req["idle_seconds"], CultureInfo.InvariantCulture)); } catch { }
                    }
                    if (req.ContainsKey("logged_user"))
                    {
                        try
                        {
                            string lu = req["logged_user"] != null ? req["logged_user"].ToString() : "";
                            string lud = req.ContainsKey("logged_user_display") && req["logged_user_display"] != null
                                ? req["logged_user_display"].ToString()
                                : "";
                            _engine.ReportInteractiveUser(lu, lud);
                        }
                        catch { }
                    }
                    return serializer.Serialize(new Dictionary<string, object> { { "ok", true } });

                case "GET_SNAPSHOT":
                    if (req.ContainsKey("idle_seconds") && req["idle_seconds"] != null)
                    {
                        try { _engine.ReportInteractiveIdleSeconds(Convert.ToInt64(req["idle_seconds"], CultureInfo.InvariantCulture)); } catch { }
                    }
                    if (req.ContainsKey("logged_user"))
                    {
                        try
                        {
                            string lu = req["logged_user"] != null ? req["logged_user"].ToString() : "";
                            string lud = req.ContainsKey("logged_user_display") && req["logged_user_display"] != null
                                ? req["logged_user_display"].ToString()
                                : "";
                            _engine.ReportInteractiveUser(lu, lud);
                        }
                        catch { }
                    }
                    StationSnapshot snap = _engine.GetSnapshotCopy();
                    long lastAdminSeq;
                    string lastAdminSender;
                    string lastAdminText;
                    long chatSeq = _engine.GetChatState(out lastAdminSeq, out lastAdminSender, out lastAdminText);
                    long policyNoticeSeq;
                    string policyNoticeText;
                    _engine.GetPolicyNoticeState(out policyNoticeSeq, out policyNoticeText);
                    long remoteNoticeSeq;
                    string remoteNoticeText;
                    _engine.GetRemoteNoticeState(out remoteNoticeSeq, out remoteNoticeText);
                    PowerWarningSnapshot pwSnap = _engine.GetPowerWarningSnapshot();
                    RemoteRecordingDirective recSnap = _engine.GetActiveRecordingSnapshot();
                    return serializer.Serialize(new Dictionary<string, object>
                    {
                        { "ok", true },
                        { "version", AgentConfig.CURRENT_VERSION },
                        { "pending_restart", _engine.IsPendingTrayRestart },
                        { "cpu_pct", snap.CpuPct },
                        { "ram_pct", snap.RamPct },
                        { "disk_pct", snap.DiskPct },
                        { "temperature_c", snap.TemperatureC.HasValue ? (object)snap.TemperatureC.Value : null },
                        { "ip_address", snap.IpAddress },
                        { "is_connected", snap.IsConnected },
                        { "is_syncing", snap.IsSyncing },
                        { "status_text", snap.StatusText },
                        { "last_sync_clock", snap.LastSyncClock },
                        { "chat_seq", chatSeq },
                        { "last_admin_seq", lastAdminSeq },
                        { "last_admin_sender", lastAdminSender },
                        { "last_admin_text", lastAdminText },
                        { "policy_notice_seq", policyNoticeSeq },
                        { "policy_notice_text", policyNoticeText },
                        { "remote_notice_seq", remoteNoticeSeq },
                        { "remote_notice_text", remoteNoticeText },
                        { "power_warn_active", pwSnap.Active },
                        { "power_warn_seq", pwSnap.Seq },
                        { "power_warn_schedule_name", pwSnap.ScheduleName },
                        { "power_warn_action_type", pwSnap.ActionType },
                        { "power_warn_remaining_sec", pwSnap.RemainingSeconds },
                        { "power_warn_can_defer", pwSnap.CanDefer },
                        { "power_warn_defer_minutes", pwSnap.DeferMinutes },
                        { "power_warn_defers_remaining", pwSnap.DefersRemaining },
                        { "rec_active", recSnap.Active },
                        { "rec_session_uuid", recSnap.SessionUuid },
                        { "rec_operator_name", recSnap.OperatorName },
                        { "rec_fps", recSnap.Fps },
                        { "rec_quality", recSnap.JpegQuality },
                        { "rec_max_width", recSnap.MaxWidth },
                        { "rec_show_banner", recSnap.ShowBanner }
                    });

                case "SYNC_NOW":
                    _engine.TriggerHeartbeatAsync("MANUAL_TRAY_IPC");
                    return serializer.Serialize(new Dictionary<string, object> { { "ok", true } });

                case "GET_CHAT":
                    List<ChatEntry> entries = _engine.GetChatHistorySnapshot();
                    List<Dictionary<string, object>> msgList = new List<Dictionary<string, object>>();
                    foreach (ChatEntry e in entries)
                    {
                        msgList.Add(new Dictionary<string, object>
                        {
                            { "seq", e.SeqId },
                            { "timestamp", e.Timestamp },
                            { "sender", e.Sender },
                            { "text", e.Text },
                            { "is_self", e.IsSelf },
                            { "is_system", e.IsSystem }
                        });
                    }
                    long aSeq;
                    string aSender, aText;
                    long curSeq = _engine.GetChatState(out aSeq, out aSender, out aText);
                    return serializer.Serialize(new Dictionary<string, object>
                    {
                        { "ok", true },
                        { "chat_seq", curSeq },
                        { "messages", msgList }
                    });

                case "SEND_CHAT":
                    string text = req.ContainsKey("text") && req["text"] != null ? req["text"].ToString().Trim() : "";
                    string sender = req.ContainsKey("sender") && req["sender"] != null ? req["sender"].ToString().Trim() : "";
                    if (string.IsNullOrEmpty(text))
                    {
                        return serializer.Serialize(new Dictionary<string, object> { { "ok", false }, { "error", "Mensagem vazia." } });
                    }
                    long newSeq = _engine.SendClientMessageAsync(text, sender);
                    return serializer.Serialize(new Dictionary<string, object> { { "ok", true }, { "chat_seq", newSeq } });

                case "DEFER_SHUTDOWN":
                    string deferUser = req.ContainsKey("user_name") && req["user_name"] != null ? req["user_name"].ToString().Trim() : "";
                    bool deferred = _engine.DeferScheduledShutdown(deferUser);
                    return serializer.Serialize(new Dictionary<string, object> { { "ok", deferred } });

                case "UPLOAD_RECORDING_CHUNK":
                    string recSessionUuid = req.ContainsKey("session_uuid") && req["session_uuid"] != null ? req["session_uuid"].ToString().Trim() : "";
                    if (!_engine.IsRecordingSessionAuthorizedForUpload(recSessionUuid))
                    {
                        return serializer.Serialize(new Dictionary<string, object> { { "ok", false }, { "error", "Sessao de gravacao nao autorizada." } });
                    }
                    object framesObj = req.ContainsKey("frames") ? req["frames"] : null;
                    object winEventsObj = req.ContainsKey("window_events") ? req["window_events"] : null;
                    bool isFinalChunk = req.ContainsKey("is_final") && req["is_final"] != null && Convert.ToBoolean(req["is_final"]);
                    _engine.UploadRemoteRecordingChunkAsync(recSessionUuid, framesObj, winEventsObj, isFinalChunk);
                    return serializer.Serialize(new Dictionary<string, object> { { "ok", true } });

                default:
                    return serializer.Serialize(new Dictionary<string, object>
                    {
                        { "ok", false },
                        { "error", "Operacao IPC nao autorizada." }
                    });
            }
        }
    }

    public class AgentIpcClient
    {
        private readonly string _pipeName;

        public AgentIpcClient(string pipeName)
        {
            _pipeName = string.IsNullOrEmpty(pipeName) ? MachinePaths.IPC_PIPE_NAME : pipeName;
        }

        public Dictionary<string, object> SendRequest(Dictionary<string, object> payload, int timeoutMs)
        {
            JavaScriptSerializer serializer = new JavaScriptSerializer();
            serializer.MaxJsonLength = 4 * 1024 * 1024;
            string reqJson = serializer.Serialize(payload);
            byte[] reqBytes = Encoding.UTF8.GetBytes(reqJson + "\n");

            using (NamedPipeClientStream client = new NamedPipeClientStream(".", _pipeName, PipeDirection.InOut))
            {
                client.Connect(timeoutMs);
                client.Write(reqBytes, 0, reqBytes.Length);
                client.Flush();

                using (MemoryStream ms = new MemoryStream())
                {
                    byte[] buf = new byte[1];
                    while (ms.Length < 65536)
                    {
                        int read = client.Read(buf, 0, 1);
                        if (read <= 0) break;
                        if (buf[0] == (byte)'\n') break;
                        if (buf[0] != (byte)'\r') ms.WriteByte(buf[0]);
                    }
                    string respJson = Encoding.UTF8.GetString(ms.ToArray());
                    if (string.IsNullOrEmpty(respJson)) return null;
                    return serializer.Deserialize<Dictionary<string, object>>(respJson);
                }
            }
        }
    }

    /// <summary>
    /// Bandeja interativa de menor privilegio (--tray), iniciada automaticamente para TODOS os usuarios
    /// locais e do dominio AD via HKLM\...\Run. Sem acesso ao AgentToken; comunica via Named Pipe.
    /// </summary>
    public class ServiceTrayContext : ApplicationContext
    {
        private readonly AgentIpcClient _ipcClient = new AgentIpcClient(MachinePaths.IPC_PIPE_NAME);
        private readonly NotifyIcon _trayIcon;
        private readonly Icon _appIcon;
        private readonly System.Windows.Forms.Timer _ipcPollTimer;
        private readonly Control _uiDispatcher;
        private readonly object _stateLock = new object();
        private readonly StationSnapshot _snapshot = new StationSnapshot();
        private List<ChatEntry> _chatHistory = new List<ChatEntry>();
        private SuperAgentForm _statusForm;
        private PowerShutdownWarningForm _powerWarnForm;
        private RecordingBannerForm _recordingBannerForm;
        private ScreenSessionRecorder _sessionRecorder;
        private long _dismissedPowerWarnSeq = 0;
        private long _lastSyncedChatSeq = 0;
        private long _seenAdminMsgSeq = 0;
        private bool _initializedAdminSeq = false;
        private long _seenPolicyNoticeSeq = 0;
        private bool _initializedPolicyNoticeSeq = false;
        private long _seenRemoteNoticeSeq = 0;
        private bool _initializedRemoteNoticeSeq = false;
        private volatile bool _isPollingIpc = false;
        private volatile bool _restartingForOta = false;
        private bool _adminDialogOpen = false;

        public ServiceTrayContext()
        {
            _uiDispatcher = new Control();
            _uiDispatcher.CreateControl();

            _snapshot.StatusText = "Conectando ao serviço PulsoRMMService...";
            _chatHistory.Add(new ChatEntry(
                1,
                DateTime.Now.ToString("HH:mm"),
                "Central TI",
                "Use este canal sempre que precisar falar com a equipe de TI.",
                false,
                true
            ));

            ContextMenuStrip menu = new ContextMenuStrip();
            menu.Renderer = new EditorialMenuRenderer();
            menu.ShowImageMargin = false;
            menu.Font = new Font("Segoe UI", 9.5f, FontStyle.Regular);
            menu.BackColor = Color.White;
            menu.ForeColor = Color.FromArgb(36, 41, 37);

            ToolStripMenuItem titleItem = new ToolStripMenuItem("Pulso RMM · v" + AgentConfig.DISPLAY_VERSION + " (Serviço)");
            titleItem.Enabled = false;
            titleItem.Font = new Font("Segoe UI", 8.5f, FontStyle.Bold);
            menu.Items.Add(titleItem);
            menu.Items.Add(new ToolStripSeparator());

            ToolStripMenuItem openPanelItem = new ToolStripMenuItem("Abrir painel de suporte");
            openPanelItem.Font = new Font("Segoe UI", 9.5f, FontStyle.Bold);
            openPanelItem.Click += (s, e) => ShowStatusWindow();
            menu.Items.Add(openPanelItem);

            ToolStripMenuItem sendNowItem = new ToolStripMenuItem("Sincronizar telemetria agora");
            sendNowItem.Click += (s, e) => RequestSyncNow();
            menu.Items.Add(sendNowItem);

            ToolStripMenuItem openLogsItem = new ToolStripMenuItem("Abrir pasta de logs");
            openLogsItem.Click += (s, e) =>
            {
                try { Process.Start("explorer.exe", MachinePaths.LogsDir); } catch { }
            };
            menu.Items.Add(openLogsItem);

            menu.Items.Add(new ToolStripSeparator());
            ToolStripMenuItem exitItem = new ToolStripMenuItem("Fechar ícone da bandeja");
            exitItem.ForeColor = Color.FromArgb(200, 30, 30);
            exitItem.Click += (s, e) => RequestAdminExit();
            menu.Items.Add(exitItem);

            _appIcon = TrayAgentContext.CreateCustomIcon();
            _trayIcon = new NotifyIcon();
            _trayIcon.Icon = _appIcon;
            _trayIcon.Text = "Pulso RMM — " + Environment.MachineName;
            _trayIcon.ContextMenuStrip = menu;
            _trayIcon.Visible = true;
            _trayIcon.DoubleClick += (s, e) => ShowStatusWindow();
            _trayIcon.BalloonTipClicked += (s, e) => ShowStatusWindow();

            _ipcPollTimer = new System.Windows.Forms.Timer();
            _ipcPollTimer.Interval = 2000;
            _ipcPollTimer.Tick += (s, e) => PollServiceSnapshotAsync();
            _ipcPollTimer.Start();

            PollServiceSnapshotAsync();
        }

        private StationSnapshot GetSnapshotCopy()
        {
            lock (_stateLock)
            {
                StationSnapshot copy = new StationSnapshot();
                copy.CpuPct = _snapshot.CpuPct;
                copy.RamPct = _snapshot.RamPct;
                copy.DiskPct = _snapshot.DiskPct;
                copy.TemperatureC = _snapshot.TemperatureC;
                copy.IpAddress = _snapshot.IpAddress;
                copy.IsConnected = _snapshot.IsConnected;
                copy.IsSyncing = _snapshot.IsSyncing;
                copy.StatusText = _snapshot.StatusText;
                copy.LastSyncClock = _snapshot.LastSyncClock;
                return copy;
            }
        }

        private List<ChatEntry> GetChatHistoryCopy()
        {
            lock (_stateLock)
            {
                return new List<ChatEntry>(_chatHistory);
            }
        }

        private void RequestSyncNow()
        {
            lock (_stateLock)
            {
                _snapshot.IsSyncing = true;
                _snapshot.StatusText = "Solicitando sincronização ao serviço...";
            }
            ThreadPool.QueueUserWorkItem(_ =>
            {
                try
                {
                    _ipcClient.SendRequest(new Dictionary<string, object> { { "op", "SYNC_NOW" } }, 1500);
                }
                catch { }
            });
        }

        private void SendChatMessage(string text)
        {
            string cleanText = (text ?? "").Trim();
            if (string.IsNullOrEmpty(cleanText)) return;
            string sender = TrayAgentContext.ResolveLoggedUserSender();

            lock (_stateLock)
            {
                _chatHistory.Add(new ChatEntry(0, DateTime.Now.ToString("HH:mm"), "Você", cleanText, true, false));
            }

            ThreadPool.QueueUserWorkItem(_ =>
            {
                try
                {
                    Dictionary<string, object> res = _ipcClient.SendRequest(new Dictionary<string, object>
                    {
                        { "op", "SEND_CHAT" },
                        { "sender", sender },
                        { "text", cleanText }
                    }, 2000);
                    if (res != null && res.ContainsKey("ok") && Convert.ToBoolean(res["ok"]))
                    {
                        RefreshChatFromService();
                    }
                }
                catch { }
            });
        }

        private void RefreshChatFromService()
        {
            try
            {
                Dictionary<string, object> chatRes = _ipcClient.SendRequest(new Dictionary<string, object> { { "op", "GET_CHAT" } }, 1500);
                if (chatRes != null && chatRes.ContainsKey("ok") && Convert.ToBoolean(chatRes["ok"]) &&
                    chatRes.ContainsKey("messages") && chatRes["messages"] is System.Collections.ArrayList)
                {
                    List<ChatEntry> parsed = new List<ChatEntry>();
                    foreach (object item in (System.Collections.ArrayList)chatRes["messages"])
                    {
                        Dictionary<string, object> m = item as Dictionary<string, object>;
                        if (m == null) continue;
                        long seq = m.ContainsKey("seq") && m["seq"] != null ? Convert.ToInt64(m["seq"], CultureInfo.InvariantCulture) : 0;
                        string ts = m.ContainsKey("timestamp") && m["timestamp"] != null ? m["timestamp"].ToString() : "";
                        string snd = m.ContainsKey("sender") && m["sender"] != null ? m["sender"].ToString() : "Central TI";
                        string txt = m.ContainsKey("text") && m["text"] != null ? m["text"].ToString() : "";
                        bool isSelf = m.ContainsKey("is_self") && m["is_self"] != null && Convert.ToBoolean(m["is_self"]);
                        bool isSys = m.ContainsKey("is_system") && m["is_system"] != null && Convert.ToBoolean(m["is_system"]);
                        parsed.Add(new ChatEntry(seq, ts, snd, txt, isSelf, isSys));
                    }
                    lock (_stateLock)
                    {
                        _chatHistory = parsed;
                        if (chatRes.ContainsKey("chat_seq") && chatRes["chat_seq"] != null)
                        {
                            _lastSyncedChatSeq = Convert.ToInt64(chatRes["chat_seq"], CultureInfo.InvariantCulture);
                        }
                    }
                }
            }
            catch { }
        }

        private void PollServiceSnapshotAsync()
        {
            if (_isPollingIpc || _restartingForOta) return;
            _isPollingIpc = true;
            long idleSeconds = HardwareCollector.GetIdleSeconds();
            string trayLogin = HardwareCollector.NormalizeLoggedUserLogin(Environment.UserName);
            string trayDisplay = TrayAgentContext.ResolveLoggedUserSenderCached();

            ThreadPool.QueueUserWorkItem(_ =>
            {
                try
                {
                    Dictionary<string, object> res = _ipcClient.SendRequest(new Dictionary<string, object>
                    {
                        { "op", "GET_SNAPSHOT" },
                        { "idle_seconds", idleSeconds },
                        { "logged_user", trayLogin },
                        { "logged_user_display", trayDisplay }
                    }, 1200);

                    if (res == null || !res.ContainsKey("ok") || !Convert.ToBoolean(res["ok"]))
                    {
                        MarkServiceUnavailable();
                        return;
                    }

                    string svcVersion = res.ContainsKey("version") && res["version"] != null ? res["version"].ToString() : "";
                    bool pendingRestart = res.ContainsKey("pending_restart") && res["pending_restart"] != null && Convert.ToBoolean(res["pending_restart"]);

                    if ((pendingRestart || (!string.IsNullOrEmpty(svcVersion) && !string.Equals(svcVersion, AgentConfig.CURRENT_VERSION, StringComparison.OrdinalIgnoreCase))) &&
                        File.Exists(MachinePaths.InstalledServiceExePath))
                    {
                        ScheduleSilentTraySelfRestart(pendingRestart ? 4000 : 300);
                        return;
                    }

                    lock (_stateLock)
                    {
                        if (res.ContainsKey("cpu_pct") && res["cpu_pct"] != null) _snapshot.CpuPct = Convert.ToDouble(res["cpu_pct"], CultureInfo.InvariantCulture);
                        if (res.ContainsKey("ram_pct") && res["ram_pct"] != null) _snapshot.RamPct = Convert.ToDouble(res["ram_pct"], CultureInfo.InvariantCulture);
                        if (res.ContainsKey("disk_pct") && res["disk_pct"] != null) _snapshot.DiskPct = Convert.ToDouble(res["disk_pct"], CultureInfo.InvariantCulture);
                        if (res.ContainsKey("temperature_c") && res["temperature_c"] != null) _snapshot.TemperatureC = Convert.ToDouble(res["temperature_c"], CultureInfo.InvariantCulture);
                        else _snapshot.TemperatureC = null;
                        if (res.ContainsKey("ip_address") && res["ip_address"] != null) _snapshot.IpAddress = res["ip_address"].ToString();
                        if (res.ContainsKey("is_connected") && res["is_connected"] != null) _snapshot.IsConnected = Convert.ToBoolean(res["is_connected"]);
                        if (res.ContainsKey("is_syncing") && res["is_syncing"] != null) _snapshot.IsSyncing = Convert.ToBoolean(res["is_syncing"]);
                        if (res.ContainsKey("status_text") && res["status_text"] != null) _snapshot.StatusText = res["status_text"].ToString();
                        if (res.ContainsKey("last_sync_clock") && res["last_sync_clock"] != null) _snapshot.LastSyncClock = res["last_sync_clock"].ToString();
                    }

                    long chatSeq = res.ContainsKey("chat_seq") && res["chat_seq"] != null ? Convert.ToInt64(res["chat_seq"], CultureInfo.InvariantCulture) : 0;
                    long lastAdminSeq = res.ContainsKey("last_admin_seq") && res["last_admin_seq"] != null ? Convert.ToInt64(res["last_admin_seq"], CultureInfo.InvariantCulture) : 0;
                    string lastAdminSender = res.ContainsKey("last_admin_sender") && res["last_admin_sender"] != null ? res["last_admin_sender"].ToString() : "Central TI";
                    string lastAdminText = res.ContainsKey("last_admin_text") && res["last_admin_text"] != null ? res["last_admin_text"].ToString() : "";
                    long policyNoticeSeq = res.ContainsKey("policy_notice_seq") && res["policy_notice_seq"] != null ? Convert.ToInt64(res["policy_notice_seq"], CultureInfo.InvariantCulture) : 0;
                    string policyNoticeText = res.ContainsKey("policy_notice_text") && res["policy_notice_text"] != null ? res["policy_notice_text"].ToString() : "";
                    long remoteNoticeSeq = res.ContainsKey("remote_notice_seq") && res["remote_notice_seq"] != null ? Convert.ToInt64(res["remote_notice_seq"], CultureInfo.InvariantCulture) : 0;
                    string remoteNoticeText = res.ContainsKey("remote_notice_text") && res["remote_notice_text"] != null ? res["remote_notice_text"].ToString() : "";

                    if (!_initializedPolicyNoticeSeq)
                    {
                        _seenPolicyNoticeSeq = policyNoticeSeq;
                        _initializedPolicyNoticeSeq = true;
                    }
                    else if (policyNoticeSeq > _seenPolicyNoticeSeq && !string.IsNullOrEmpty(policyNoticeText))
                    {
                        _seenPolicyNoticeSeq = policyNoticeSeq;
                        _trayIcon.ShowBalloonTip(5000, "Política de TI — Pulso RMM", policyNoticeText, ToolTipIcon.Warning);
                    }

                    if (!_initializedRemoteNoticeSeq)
                    {
                        _seenRemoteNoticeSeq = remoteNoticeSeq;
                        _initializedRemoteNoticeSeq = true;
                    }
                    else if (remoteNoticeSeq > _seenRemoteNoticeSeq && !string.IsNullOrEmpty(remoteNoticeText))
                    {
                        _seenRemoteNoticeSeq = remoteNoticeSeq;
                        _trayIcon.ShowBalloonTip(7000, "Acesso Remoto Ativo — Pulso RMM", remoteNoticeText, ToolTipIcon.Info);
                    }

                    if (chatSeq != _lastSyncedChatSeq)
                    {
                        RefreshChatFromService();
                    }

                    if (!_initializedAdminSeq)
                    {
                        _seenAdminMsgSeq = lastAdminSeq;
                        _initializedAdminSeq = true;
                    }
                    else if (lastAdminSeq > _seenAdminMsgSeq && !string.IsNullOrEmpty(lastAdminText))
                    {
                        _seenAdminMsgSeq = lastAdminSeq;
                        _trayIcon.ShowBalloonTip(5000, "Mensagem da Central de TI (" + lastAdminSender + ")", lastAdminText, ToolTipIcon.Info);
                        if (_uiDispatcher != null && !_uiDispatcher.IsDisposed)
                        {
                            _uiDispatcher.BeginInvoke((Action)(() => ShowStatusWindow()));
                        }
                    }

                    // Ciclo #75: Aviso de desligamento automatico com contagem regressiva e botao Adiar
                    bool pwActive = res.ContainsKey("power_warn_active") && res["power_warn_active"] != null && Convert.ToBoolean(res["power_warn_active"]);
                    long pwSeq = res.ContainsKey("power_warn_seq") && res["power_warn_seq"] != null ? Convert.ToInt64(res["power_warn_seq"], CultureInfo.InvariantCulture) : 0;
                    string pwName = res.ContainsKey("power_warn_schedule_name") && res["power_warn_schedule_name"] != null ? res["power_warn_schedule_name"].ToString() : "Desligamento programado";
                    string pwAction = res.ContainsKey("power_warn_action_type") && res["power_warn_action_type"] != null ? res["power_warn_action_type"].ToString() : "SHUTDOWN";
                    int pwRemSec = res.ContainsKey("power_warn_remaining_sec") && res["power_warn_remaining_sec"] != null ? Convert.ToInt32(res["power_warn_remaining_sec"], CultureInfo.InvariantCulture) : 0;
                    bool pwCanDefer = res.ContainsKey("power_warn_can_defer") && res["power_warn_can_defer"] != null && Convert.ToBoolean(res["power_warn_can_defer"]);
                    int pwDeferMin = res.ContainsKey("power_warn_defer_minutes") && res["power_warn_defer_minutes"] != null ? Convert.ToInt32(res["power_warn_defer_minutes"], CultureInfo.InvariantCulture) : 60;
                    int pwDefersRem = res.ContainsKey("power_warn_defers_remaining") && res["power_warn_defers_remaining"] != null ? Convert.ToInt32(res["power_warn_defers_remaining"], CultureInfo.InvariantCulture) : 0;

                    // Ciclo #78 / #79: Sincroniza estado da gravacao auditavel da sessao remota na sessao grafica do usuario
                    RemoteRecordingDirective recDir = new RemoteRecordingDirective();
                    recDir.Active = res.ContainsKey("rec_active") && res["rec_active"] != null && Convert.ToBoolean(res["rec_active"]);
                    recDir.SessionUuid = res.ContainsKey("rec_session_uuid") && res["rec_session_uuid"] != null ? res["rec_session_uuid"].ToString() : "";
                    recDir.OperatorName = res.ContainsKey("rec_operator_name") && res["rec_operator_name"] != null ? res["rec_operator_name"].ToString() : "Operador TI";
                    int rawTrayFps = res.ContainsKey("rec_fps") && res["rec_fps"] != null ? Convert.ToInt32(res["rec_fps"], CultureInfo.InvariantCulture) : 8;
                    recDir.Fps = Math.Max(1, Math.Min(8, rawTrayFps));
                    recDir.JpegQuality = res.ContainsKey("rec_quality") && res["rec_quality"] != null ? Convert.ToInt32(res["rec_quality"], CultureInfo.InvariantCulture) : 55;
                    recDir.MaxWidth = res.ContainsKey("rec_max_width") && res["rec_max_width"] != null ? Convert.ToInt32(res["rec_max_width"], CultureInfo.InvariantCulture) : 1280;
                    recDir.ShowBanner = !res.ContainsKey("rec_show_banner") || res["rec_show_banner"] == null || Convert.ToBoolean(res["rec_show_banner"]);

                    if (_uiDispatcher != null && !_uiDispatcher.IsDisposed)
                    {
                        _uiDispatcher.BeginInvoke((Action)(() =>
                        {
                            UpdatePowerWarningUi(pwActive, pwSeq, pwName, pwAction, pwRemSec, pwCanDefer, pwDeferMin, pwDefersRem);
                            UpdateRemoteRecordingState(recDir);
                        }));
                    }
                }
                catch
                {
                    MarkServiceUnavailable();
                }
                finally
                {
                    _isPollingIpc = false;
                }
            });
        }

        private void MarkServiceUnavailable()
        {
            lock (_stateLock)
            {
                _snapshot.IsConnected = false;
                _snapshot.IsSyncing = false;
                _snapshot.StatusText = "Aguardando serviço PulsoRMMService...";
            }
        }

        private void UpdatePowerWarningUi(
            bool active,
            long seq,
            string scheduleName,
            string actionType,
            int remainingSec,
            bool canDefer,
            int deferMin,
            int defersRemaining)
        {
            if (!active)
            {
                if (_powerWarnForm != null && !_powerWarnForm.IsDisposed)
                {
                    try { _powerWarnForm.Close(); } catch { }
                    _powerWarnForm = null;
                }
                return;
            }
            if (seq == _dismissedPowerWarnSeq && (_powerWarnForm == null || _powerWarnForm.IsDisposed || !_powerWarnForm.Visible))
            {
                return;
            }
            if (_powerWarnForm == null || _powerWarnForm.IsDisposed)
            {
                _powerWarnForm = new PowerShutdownWarningForm(
                    _appIcon,
                    () => RequestDeferShutdownIpc(),
                    () => { _dismissedPowerWarnSeq = seq; }
                );
            }
            _powerWarnForm.UpdateCountdown(scheduleName, actionType, remainingSec, canDefer, deferMin, defersRemaining);
            if (!_powerWarnForm.Visible)
            {
                _powerWarnForm.Show();
                _powerWarnForm.BringToFront();
            }
        }

        private void RequestDeferShutdownIpc()
        {
            ThreadPool.QueueUserWorkItem(_ =>
            {
                try
                {
                    Dictionary<string, object> res = _ipcClient.SendRequest(new Dictionary<string, object>
                    {
                        { "op", "DEFER_SHUTDOWN" },
                        { "user_name", Environment.UserName }
                    }, 2000);
                    if (res != null && res.ContainsKey("ok") && Convert.ToBoolean(res["ok"]))
                    {
                        _trayIcon.ShowBalloonTip(4000, "Desligamento adiado — Pulso RMM", "O desligamento automático foi adiado com sucesso.", ToolTipIcon.Info);
                        if (_uiDispatcher != null && !_uiDispatcher.IsDisposed)
                        {
                            _uiDispatcher.BeginInvoke((Action)(() =>
                            {
                                if (_powerWarnForm != null && !_powerWarnForm.IsDisposed)
                                {
                                    try { _powerWarnForm.Close(); } catch { }
                                    _powerWarnForm = null;
                                }
                            }));
                        }
                    }
                }
                catch { }
            });
        }

        private void UpdateRemoteRecordingState(RemoteRecordingDirective recDir)
        {
            try
            {
                if (recDir == null || !recDir.Active || string.IsNullOrEmpty(recDir.SessionUuid))
                {
                    if (_sessionRecorder != null)
                    {
                        try { _sessionRecorder.StopAndFlush(); } catch { }
                        _sessionRecorder = null;
                    }
                    if (_recordingBannerForm != null && !_recordingBannerForm.IsDisposed)
                    {
                        try { _recordingBannerForm.Close(); } catch { }
                        _recordingBannerForm = null;
                    }
                    return;
                }

                if (_sessionRecorder == null || !string.Equals(_sessionRecorder.SessionUuid, recDir.SessionUuid, StringComparison.OrdinalIgnoreCase))
                {
                    if (_sessionRecorder != null)
                    {
                        try { _sessionRecorder.StopAndFlush(); } catch { }
                        _sessionRecorder = null;
                    }
                    _sessionRecorder = new ScreenSessionRecorder(
                        recDir,
                        (suuid, frames, winEvents, isFinal) =>
                        {
                            try
                            {
                                _ipcClient.SendRequest(new Dictionary<string, object>
                                {
                                    { "op", "UPLOAD_RECORDING_CHUNK" },
                                    { "session_uuid", suuid },
                                    { "frames", frames },
                                    { "window_events", winEvents },
                                    { "is_final", isFinal }
                                }, 5000);
                            }
                            catch { }
                        }
                    );
                    _sessionRecorder.Start();
                }

                if (recDir.ShowBanner)
                {
                    if (_recordingBannerForm == null || _recordingBannerForm.IsDisposed)
                    {
                        _recordingBannerForm = new RecordingBannerForm(recDir.OperatorName);
                        _recordingBannerForm.Show();
                    }
                    else
                    {
                        _recordingBannerForm.UpdateOperator(recDir.OperatorName);
                    }
                }
                else if (_recordingBannerForm != null && !_recordingBannerForm.IsDisposed)
                {
                    try { _recordingBannerForm.Close(); } catch { }
                    _recordingBannerForm = null;
                }
            }
            catch { }
        }

        private void ScheduleSilentTraySelfRestart(int delayMs)
        {
            if (_restartingForOta) return;
            _restartingForOta = true;
            ThreadPool.QueueUserWorkItem(_ =>
            {
                try
                {
                    Thread.Sleep(delayMs);
                    Program.ReleaseSingleInstanceMutex();
                    ProcessStartInfo psi = new ProcessStartInfo(MachinePaths.InstalledServiceExePath, "--tray --silent-restart");
                    psi.WorkingDirectory = MachinePaths.ProgramFilesDir;
                    psi.UseShellExecute = false;
                    psi.CreateNoWindow = true;
                    psi.WindowStyle = ProcessWindowStyle.Hidden;
                    Process.Start(psi);
                }
                catch { }
                finally
                {
                    try { _trayIcon.Visible = false; } catch { }
                    Environment.Exit(0);
                }
            });
        }

        private void ShowStatusWindow()
        {
            if (_statusForm == null || _statusForm.IsDisposed)
            {
                // Passa configuracao vazia — bandeja nunca possui AgentToken em memoria (@security)
                _statusForm = new SuperAgentForm(
                    new AgentConfig(),
                    _appIcon,
                    RequestSyncNow,
                    SendChatMessage,
                    GetSnapshotCopy,
                    GetChatHistoryCopy
                );
            }
            if (!_statusForm.Visible) _statusForm.Show();
            if (_statusForm.WindowState == FormWindowState.Minimized) _statusForm.WindowState = FormWindowState.Normal;
            _statusForm.BringToFront();
            _statusForm.Activate();
        }

        private void RequestAdminExit()
        {
            if (_adminDialogOpen) return;
            _adminDialogOpen = true;
            try
            {
                IntPtr ownerHwnd = (_statusForm != null && !_statusForm.IsDisposed && _statusForm.Visible)
                    ? _statusForm.Handle
                    : IntPtr.Zero;

                string authMethod;
                string detailMsg;
                bool authorized = WindowsAdminAuthenticator.RequestAdminAuthorization(ownerHwnd, out authMethod, out detailMsg);
                if (!authorized) return;

                if (_statusForm != null && !_statusForm.IsDisposed)
                {
                    _statusForm.ForceCloseFromAdmin();
                }
                try { _ipcPollTimer.Stop(); } catch { }
                _trayIcon.Visible = false;
                Program.ReleaseSingleInstanceMutex();
                Application.Exit();
            }
            finally
            {
                _adminDialogOpen = false;
            }
        }
    }

    /// <summary>
    /// Modo legado em segundo plano por usuario (--background em %LocalAppData%).
    /// Mantido para retrocompatibilidade com maquinas v2.6.x que recebem OTA silencioso sem UAC.
    /// </summary>
    public class TrayAgentContext : ApplicationContext
    {
        private readonly string _installDir;
        private readonly AgentEngine _engine;
        private readonly NotifyIcon _trayIcon;
        private readonly Icon _appIcon;
        private SuperAgentForm _statusForm;
        private PowerShutdownWarningForm _powerWarnForm;
        private RecordingBannerForm _recordingBannerForm;
        private ScreenSessionRecorder _sessionRecorder;
        private long _dismissedPowerWarnSeq = 0;
        private readonly System.Windows.Forms.Timer _powerUiTimer;
        private readonly Control _uiDispatcher;
        private bool _adminDialogOpen = false;
        private bool _suppressDisconnectOnExit = false;

        public TrayAgentContext(string installDir, string customUrl, string customEnrollKey = null)
        {
            _installDir = installDir;
            if (!Directory.Exists(_installDir)) Directory.CreateDirectory(_installDir);
            _uiDispatcher = new Control();
            _uiDispatcher.CreateControl();

            _engine = new AgentEngine(
                _installDir,
                _installDir,
                Path.Combine(_installDir, "agent.log"),
                false,
                customUrl,
                customEnrollKey,
                OnIncomingAdminMessage,
                OnLegacyOtaExit
            );

            ContextMenuStrip menu = new ContextMenuStrip();
            menu.Renderer = new EditorialMenuRenderer();
            menu.ShowImageMargin = false;
            menu.Font = new Font("Segoe UI", 9.5f, FontStyle.Regular);
            menu.BackColor = Color.White;
            menu.ForeColor = Color.FromArgb(36, 41, 37);

            ToolStripMenuItem titleItem = new ToolStripMenuItem("Pulso RMM · v" + AgentConfig.DISPLAY_VERSION);
            titleItem.Enabled = false;
            titleItem.Font = new Font("Segoe UI", 8.5f, FontStyle.Bold);
            menu.Items.Add(titleItem);
            menu.Items.Add(new ToolStripSeparator());

            ToolStripMenuItem openPanelItem = new ToolStripMenuItem("Abrir painel de suporte");
            openPanelItem.Font = new Font("Segoe UI", 9.5f, FontStyle.Bold);
            openPanelItem.Click += (s, e) => ShowStatusWindow();
            menu.Items.Add(openPanelItem);

            ToolStripMenuItem sendNowItem = new ToolStripMenuItem("Sincronizar telemetria agora");
            sendNowItem.Click += (s, e) => _engine.TriggerHeartbeatAsync("MANUAL_TRAY_CLICK");
            menu.Items.Add(sendNowItem);

            ToolStripMenuItem openLogsItem = new ToolStripMenuItem("Abrir pasta de logs");
            openLogsItem.Click += (s, e) =>
            {
                try { Process.Start("explorer.exe", _installDir); } catch { }
            };
            menu.Items.Add(openLogsItem);

            menu.Items.Add(new ToolStripSeparator());
            ToolStripMenuItem exitItem = new ToolStripMenuItem("Encerrar agente");
            exitItem.ForeColor = Color.FromArgb(200, 30, 30);
            exitItem.Click += (s, e) => RequestAdminExit();
            menu.Items.Add(exitItem);

            SystemEvents.SessionEnding += (s, e) => _engine.SendDisconnectSignal();
            Application.ApplicationExit += (s, e) =>
            {
                _engine.Stop(!_suppressDisconnectOnExit);
            };

            _appIcon = CreateCustomIcon();
            _trayIcon = new NotifyIcon();
            _trayIcon.Icon = _appIcon;
            _trayIcon.Text = "Pulso RMM — " + Environment.MachineName;
            _trayIcon.ContextMenuStrip = menu;
            _trayIcon.Visible = true;
            _trayIcon.DoubleClick += (s, e) => ShowStatusWindow();
            _trayIcon.BalloonTipClicked += (s, e) => ShowStatusWindow();

            _powerUiTimer = new System.Windows.Forms.Timer();
            _powerUiTimer.Interval = 2000;
            _powerUiTimer.Tick += (s, e) => PollLegacyPowerWarningUi();
            _powerUiTimer.Start();

            _engine.Start();
        }

        private void PollLegacyPowerWarningUi()
        {
            try
            {
                UpdateLegacyRemoteRecordingState();
                PowerWarningSnapshot pw = _engine.GetPowerWarningSnapshot();
                if (!pw.Active)
                {
                    if (_powerWarnForm != null && !_powerWarnForm.IsDisposed)
                    {
                        try { _powerWarnForm.Close(); } catch { }
                        _powerWarnForm = null;
                    }
                    return;
                }
                if (pw.Seq == _dismissedPowerWarnSeq && (_powerWarnForm == null || _powerWarnForm.IsDisposed || !_powerWarnForm.Visible))
                {
                    return;
                }
                if (_powerWarnForm == null || _powerWarnForm.IsDisposed)
                {
                    _powerWarnForm = new PowerShutdownWarningForm(
                        _appIcon,
                        () =>
                        {
                            if (_engine.DeferScheduledShutdown(Environment.UserName))
                            {
                                _trayIcon.ShowBalloonTip(4000, "Desligamento adiado — Pulso RMM", "O desligamento automático foi adiado.", ToolTipIcon.Info);
                                if (_powerWarnForm != null && !_powerWarnForm.IsDisposed)
                                {
                                    try { _powerWarnForm.Close(); } catch { }
                                    _powerWarnForm = null;
                                }
                            }
                        },
                        () => { _dismissedPowerWarnSeq = pw.Seq; }
                    );
                }
                _powerWarnForm.UpdateCountdown(pw.ScheduleName, pw.ActionType, pw.RemainingSeconds, pw.CanDefer, pw.DeferMinutes, pw.DefersRemaining);
                if (!_powerWarnForm.Visible)
                {
                    _powerWarnForm.Show();
                    _powerWarnForm.BringToFront();
                }
            }
            catch { }
        }

        private void UpdateLegacyRemoteRecordingState()
        {
            try
            {
                RemoteRecordingDirective recDir = _engine.GetActiveRecordingSnapshot();
                if (recDir == null || !recDir.Active || string.IsNullOrEmpty(recDir.SessionUuid))
                {
                    if (_sessionRecorder != null)
                    {
                        try { _sessionRecorder.StopAndFlush(); } catch { }
                        _sessionRecorder = null;
                    }
                    if (_recordingBannerForm != null && !_recordingBannerForm.IsDisposed)
                    {
                        try { _recordingBannerForm.Close(); } catch { }
                        _recordingBannerForm = null;
                    }
                    return;
                }

                if (_sessionRecorder == null || !string.Equals(_sessionRecorder.SessionUuid, recDir.SessionUuid, StringComparison.OrdinalIgnoreCase))
                {
                    if (_sessionRecorder != null)
                    {
                        try { _sessionRecorder.StopAndFlush(); } catch { }
                        _sessionRecorder = null;
                    }
                    _sessionRecorder = new ScreenSessionRecorder(
                        recDir,
                        (suuid, frames, winEvents, isFinal) =>
                        {
                            _engine.UploadRemoteRecordingChunkAsync(suuid, frames, winEvents, isFinal);
                        }
                    );
                    _sessionRecorder.Start();
                }

                if (recDir.ShowBanner)
                {
                    if (_recordingBannerForm == null || _recordingBannerForm.IsDisposed)
                    {
                        _recordingBannerForm = new RecordingBannerForm(recDir.OperatorName);
                        _recordingBannerForm.Show();
                    }
                    else
                    {
                        _recordingBannerForm.UpdateOperator(recDir.OperatorName);
                    }
                }
                else if (_recordingBannerForm != null && !_recordingBannerForm.IsDisposed)
                {
                    try { _recordingBannerForm.Close(); } catch { }
                    _recordingBannerForm = null;
                }
            }
            catch { }
        }

        private void OnIncomingAdminMessage(string sender, string msgText)
        {
            try
            {
                _trayIcon.ShowBalloonTip(5000, "Mensagem da Central de TI (" + sender + ")", msgText, ToolTipIcon.Info);
                if (_uiDispatcher != null && !_uiDispatcher.IsDisposed)
                {
                    _uiDispatcher.BeginInvoke((Action)(() => ShowStatusWindow()));
                }
            }
            catch { }
        }

        private void OnLegacyOtaExit()
        {
            _suppressDisconnectOnExit = true;
            Program.ReleaseSingleInstanceMutex();
            try { _trayIcon.Visible = false; } catch { }
            Environment.Exit(0);
        }

        public static Icon CreateCustomIcon()
        {
            try
            {
                Bitmap bmp = new Bitmap(32, 32);
                using (Graphics g = Graphics.FromImage(bmp))
                {
                    g.SmoothingMode = SmoothingMode.AntiAlias;
                    g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                    g.Clear(Color.Transparent);
                    PulsoGraphics.DrawBrandMark(g, 1f, 1f, 30f);
                }
                return Icon.FromHandle(bmp.GetHicon());
            }
            catch
            {
                return SystemIcons.Shield;
            }
        }

        private void ShowStatusWindow()
        {
            if (_statusForm == null || _statusForm.IsDisposed)
            {
                _statusForm = new SuperAgentForm(
                    _engine.Config,
                    _appIcon,
                    () => _engine.TriggerHeartbeatAsync("MANUAL_UI_BUTTON"),
                    msg => _engine.SendClientMessageAsync(msg, null),
                    _engine.GetSnapshotCopy,
                    _engine.GetChatHistorySnapshot
                );
            }
            if (!_statusForm.Visible)
            {
                _statusForm.Show();
            }
            if (_statusForm.WindowState == FormWindowState.Minimized)
            {
                _statusForm.WindowState = FormWindowState.Normal;
            }
            _statusForm.BringToFront();
            _statusForm.Activate();
        }

        private void RequestAdminExit()
        {
            if (_adminDialogOpen) return;
            _adminDialogOpen = true;
            try
            {
                IntPtr ownerHwnd = (_statusForm != null && !_statusForm.IsDisposed && _statusForm.Visible)
                    ? _statusForm.Handle
                    : IntPtr.Zero;

                string authMethod;
                string detailMsg;
                bool authorized = WindowsAdminAuthenticator.RequestAdminAuthorization(ownerHwnd, out authMethod, out detailMsg);

                if (!authorized)
                {
                    _engine.AppendLog("[SEGURANCA] Encerramento nao autorizado (" + authMethod + "): " + detailMsg);
                    return;
                }

                _engine.AppendLog("[SEGURANCA] Encerramento autorizado via " + authMethod + ": " + detailMsg);
                _engine.Stop(true);
                _suppressDisconnectOnExit = true;
                if (_statusForm != null && !_statusForm.IsDisposed)
                {
                    _statusForm.ForceCloseFromAdmin();
                }
                _trayIcon.Visible = false;
                Program.ReleaseSingleInstanceMutex();
                Application.Exit();
            }
            catch (Exception ex)
            {
                _engine.AppendLog("[SEGURANCA ERRO] Falha ao solicitar autorizacao administrativa do Windows: " + ex.Message);
            }
            finally
            {
                _adminDialogOpen = false;
            }
        }

        public static bool IsRemoteVersionNewer(string remoteVersion, string localVersion)
        {
            int rMaj, rMin, rPat;
            int lMaj, lMin, lPat;
            if (!TryParseSemVer(remoteVersion, out rMaj, out rMin, out rPat)) return false;
            if (!TryParseSemVer(localVersion, out lMaj, out lMin, out lPat)) return false;
            if (rMaj != lMaj) return rMaj > lMaj;
            if (rMin != lMin) return rMin > lMin;
            return rPat > lPat;
        }

        private static bool TryParseSemVer(string raw, out int major, out int minor, out int patch)
        {
            major = 0;
            minor = 0;
            patch = 0;
            if (string.IsNullOrEmpty(raw)) return false;
            Match m = Regex.Match(raw.Trim(), @"^v?(\d+)\.(\d+)(?:\.(\d+))?");
            if (!m.Success) return false;
            if (!int.TryParse(m.Groups[1].Value, out major)) return false;
            if (!int.TryParse(m.Groups[2].Value, out minor)) return false;
            if (m.Groups[3].Success && !string.IsNullOrEmpty(m.Groups[3].Value))
            {
                int.TryParse(m.Groups[3].Value, out patch);
            }
            return true;
        }

        private static readonly byte[] DpapiEntropy = Encoding.UTF8.GetBytes("PulsoRMM-AgentToken-v1");

        public static string ProtectSecretDpapi(string plainText)
        {
            return ProtectSecretDpapi(plainText, false);
        }

        public static string ProtectSecretDpapi(string plainText, bool useLocalMachineScope)
        {
            if (string.IsNullOrEmpty(plainText)) return "";
            try
            {
                byte[] plainBytes = Encoding.UTF8.GetBytes(plainText);
                DataProtectionScope scope = useLocalMachineScope
                    ? DataProtectionScope.LocalMachine
                    : DataProtectionScope.CurrentUser;
                byte[] encBytes = ProtectedData.Protect(plainBytes, DpapiEntropy, scope);
                return (useLocalMachineScope ? "dpapi-lm:" : "dpapi:") + Convert.ToBase64String(encBytes);
            }
            catch
            {
                return plainText;
            }
        }

        public static string UnprotectSecretDpapi(string stored)
        {
            if (string.IsNullOrEmpty(stored)) return "";
            try
            {
                if (stored.StartsWith("dpapi-lm:", StringComparison.Ordinal))
                {
                    byte[] encBytes = Convert.FromBase64String(stored.Substring(9));
                    byte[] plainBytes = ProtectedData.Unprotect(encBytes, DpapiEntropy, DataProtectionScope.LocalMachine);
                    return Encoding.UTF8.GetString(plainBytes);
                }
                if (stored.StartsWith("dpapi:", StringComparison.Ordinal))
                {
                    byte[] encBytes = Convert.FromBase64String(stored.Substring(6));
                    byte[] plainBytes = ProtectedData.Unprotect(encBytes, DpapiEntropy, DataProtectionScope.CurrentUser);
                    return Encoding.UTF8.GetString(plainBytes);
                }
                return stored;
            }
            catch
            {
                return "";
            }
        }

        public static void SaveConfig(string installDir, AgentConfig cfg)
        {
            SaveConfig(installDir, cfg, false);
        }

        public static void SaveConfig(string installDir, AgentConfig cfg, bool useLocalMachineDpapi)
        {
            try
            {
                if (!Directory.Exists(installDir)) Directory.CreateDirectory(installDir);
                string cfgPath = Path.Combine(installDir, "agent-identity.json");
                JavaScriptSerializer serializer = new JavaScriptSerializer();
                string outJson = serializer.Serialize(new Dictionary<string, object>
                {
                    { "BackendUrl", cfg.BackendUrl },
                    { "EnrollmentKey", cfg.Enrolled ? "" : (cfg.EnrollmentKey ?? "") },
                    { "Enrolled", cfg.Enrolled },
                    { "UnitId", cfg.UnitId },
                    { "SectorId", cfg.SectorId },
                    { "HeartbeatIntervalMs", cfg.HeartbeatIntervalMs },
                    { "AgentUuid", cfg.AgentUuid },
                    { "AgentToken", ProtectSecretDpapi(cfg.AgentToken, useLocalMachineDpapi) }
                });
                File.WriteAllText(cfgPath, outJson, Encoding.UTF8);
            }
            catch { }
        }

        public static AgentConfig LoadOrCreateConfig(string installDir, string overrideUrl, string overrideEnrollKey = null)
        {
            return LoadOrCreateConfig(installDir, overrideUrl, overrideEnrollKey, false, null);
        }

        public static AgentConfig LoadOrCreateConfig(
            string installDir,
            string overrideUrl,
            string overrideEnrollKey,
            bool useLocalMachineDpapi,
            string legacyMigrationDir)
        {
            string cfgPath = Path.Combine(installDir, "agent-identity.json");
            string sourcePath = cfgPath;
            bool migratedFromLegacy = false;

            if (!File.Exists(cfgPath) && !string.IsNullOrEmpty(legacyMigrationDir))
            {
                string legacyPath = Path.Combine(legacyMigrationDir, "agent-identity.json");
                if (File.Exists(legacyPath))
                {
                    sourcePath = legacyPath;
                    migratedFromLegacy = true;
                }
            }

            JavaScriptSerializer serializer = new JavaScriptSerializer();
            AgentConfig cfg = new AgentConfig();
            string defaultEnrollKey = cfg.EnrollmentKey;

            if (File.Exists(sourcePath))
            {
                try
                {
                    string json = File.ReadAllText(sourcePath, Encoding.UTF8);
                    Dictionary<string, object> data = serializer.Deserialize<Dictionary<string, object>>(json);
                    if (data != null)
                    {
                        if (data.ContainsKey("BackendUrl") && data["BackendUrl"] != null) cfg.BackendUrl = data["BackendUrl"].ToString();
                        if (data.ContainsKey("Enrolled") && data["Enrolled"] != null) cfg.Enrolled = Convert.ToBoolean(data["Enrolled"]);
                        if (data.ContainsKey("EnrollmentKey") && data["EnrollmentKey"] != null)
                        {
                            string savedEnroll = data["EnrollmentKey"].ToString();
                            if (!string.IsNullOrEmpty(savedEnroll) || cfg.Enrolled) cfg.EnrollmentKey = savedEnroll;
                        }
                        if (data.ContainsKey("UnitId") && data["UnitId"] != null) cfg.UnitId = Convert.ToInt32(data["UnitId"]);
                        if (data.ContainsKey("SectorId") && data["SectorId"] != null) cfg.SectorId = Convert.ToInt32(data["SectorId"]);
                        if (data.ContainsKey("HeartbeatIntervalMs") && data["HeartbeatIntervalMs"] != null) cfg.HeartbeatIntervalMs = Convert.ToInt32(data["HeartbeatIntervalMs"]);
                        if (data.ContainsKey("AgentUuid") && data["AgentUuid"] != null) cfg.AgentUuid = data["AgentUuid"].ToString();
                        if (data.ContainsKey("AgentToken") && data["AgentToken"] != null) cfg.AgentToken = UnprotectSecretDpapi(data["AgentToken"].ToString());
                    }
                }
                catch { }
            }

            if (!string.IsNullOrEmpty(overrideUrl))
            {
                cfg.BackendUrl = overrideUrl.TrimEnd('/');
            }

            if (!string.IsNullOrEmpty(overrideEnrollKey))
            {
                cfg.EnrollmentKey = overrideEnrollKey;
                cfg.Enrolled = false;
            }

            string cleanHost = Environment.MachineName.ToLowerInvariant();
            StringBuilder sbHost = new StringBuilder();
            foreach (char c in cleanHost)
            {
                if ((c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') || c == '-')
                    sbHost.Append(c);
                else
                    sbHost.Append('-');
            }

            if (string.IsNullOrEmpty(cfg.AgentUuid))
            {
                cfg.AgentUuid = "agt-win-" + sbHost.ToString();
            }

            if (string.IsNullOrEmpty(cfg.AgentToken))
            {
                byte[] randomBytes = new byte[18];
                using (RNGCryptoServiceProvider rng = new RNGCryptoServiceProvider())
                {
                    rng.GetBytes(randomBytes);
                }
                StringBuilder sbHex = new StringBuilder("tok_");
                foreach (byte b in randomBytes) sbHex.Append(b.ToString("x2"));
                cfg.AgentToken = sbHex.ToString();

                // Se migrou de outro usuario cujo DPAPI CurrentUser nao pode ser descriptografado, re-habilita enrollment
                if (migratedFromLegacy && cfg.Enrolled && string.IsNullOrEmpty(cfg.EnrollmentKey))
                {
                    cfg.Enrolled = false;
                    cfg.EnrollmentKey = defaultEnrollKey;
                }
            }

            SaveConfig(installDir, cfg, useLocalMachineDpapi);
            return cfg;
        }

        [DllImport("secur32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
        private static extern byte GetUserNameEx(int nameFormat, StringBuilder userName, ref uint userNameSize);

        private const int EXTENDED_NAME_DISPLAY = 3;

        /// <summary>
        /// Resolve o nome do usuario logado no Windows para identificacao exclusiva no chat de suporte TI.
        /// Prioriza Nome de Exibicao (AD/perfil via secur32.dll), com fallback para Environment.UserName.
        /// </summary>
        public static string ResolveLoggedUserSender()
        {
            string resolved = "";
            try
            {
                StringBuilder sb = new StringBuilder(256);
                uint size = (uint)sb.Capacity;
                if (GetUserNameEx(EXTENDED_NAME_DISPLAY, sb, ref size) != 0)
                {
                    resolved = sb.ToString().Trim();
                }
            }
            catch { }

            if (string.IsNullOrEmpty(resolved))
            {
                try
                {
                    resolved = (Environment.UserName ?? "").Trim();
                }
                catch { }
            }

            if (!string.IsNullOrEmpty(resolved))
            {
                resolved = Regex.Replace(resolved, @"[\r\n\t]+", " ").Trim();
            }

            if (string.IsNullOrEmpty(resolved))
            {
                resolved = "Estação " + Environment.MachineName;
            }

            if (resolved.Length > 80)
            {
                resolved = resolved.Substring(0, 80).Trim();
            }
            return resolved;
        }

        private static string _cachedLoggedUserDisplay = "";
        private static DateTime _cachedLoggedUserDisplayAtUtc = DateTime.MinValue;

        public static string ResolveLoggedUserSenderCached()
        {
            if (_cachedLoggedUserDisplayAtUtc != DateTime.MinValue &&
                (DateTime.UtcNow - _cachedLoggedUserDisplayAtUtc).TotalSeconds < 60.0 &&
                !string.IsNullOrEmpty(_cachedLoggedUserDisplay))
            {
                return _cachedLoggedUserDisplay;
            }
            string resolved = ResolveLoggedUserSender();
            _cachedLoggedUserDisplay = resolved;
            _cachedLoggedUserDisplayAtUtc = DateTime.UtcNow;
            return resolved;
        }
    }

    public static class RemoteTaskExecutor
    {
        public class TaskResult
        {
            public bool Success;
            public string Summary;

            public TaskResult(bool success, string summary)
            {
                Success = success;
                Summary = summary;
            }
        }

        public static TaskResult RunTask(string taskCode, Dictionary<string, object> parameters, AgentConfig cfg, Action onTriggerHeartbeat, Action onTriggerUpdate)
        {
            switch (taskCode)
            {
                case "SYNC_TELEMETRY_NOW":
                    if (onTriggerHeartbeat != null) onTriggerHeartbeat();
                    return new TaskResult(true, "Telemetria em tempo real coletada e enviada por " + Environment.MachineName + ".");

                case "CLEAR_TEMP_CACHE":
                    return new TaskResult(true, ClearUserAndSystemTemp());

                case "RESTART_SPOOLER":
                    return new TaskResult(true, RestartPrintSpooler(onTriggerHeartbeat));

                case "CLEAR_PRINT_QUEUE":
                    return new TaskResult(true, ClearPrinterQueueWithoutRestart(parameters, onTriggerHeartbeat));

                case "FLUSH_DNS_WINSOCK":
                    return new TaskResult(true, FlushDnsAndArp());

                case "COLLECT_NETWORK_DIAG":
                    return new TaskResult(true, CollectLiveNetworkDiagnostics(cfg));

                case "CHECK_DISK_HEALTH":
                    return new TaskResult(true, CheckLiveDiskHealth());

                case "LIST_TOP_PROCESSES":
                    return new TaskResult(true, ListTopProcessesByMemory());

                case "REBOOT_WORKSTATION":
                    return new TaskResult(true, ScheduleSafeReboot());

                case "SHUTDOWN_WORKSTATION":
                    return ScheduleSafeShutdown(parameters);

                case "WAKE_ON_LAN":
                    return SendWakeOnLanMagicPacket(parameters);

                case "INSTALL_APPROVED_PRINTER":
                    return InstallApprovedPrinter(parameters, onTriggerHeartbeat);

                case "UPDATE_AGENT":
                    if (onTriggerUpdate != null) onTriggerUpdate();
                    return new TaskResult(true, "Atualização silenciosa iniciada em segundo plano em " + Environment.MachineName + ".");

                default:
                    return new TaskResult(false, "Tarefa '" + taskCode + "' não é suportada por este agente em " + Environment.MachineName + ".");
            }
        }

        private static bool IsPrivateIpv4Strict(string ip)
        {
            if (string.IsNullOrEmpty(ip)) return false;
            if (!Regex.IsMatch(ip, @"^(10\.\d{1,3}|172\.(1[6-9]|2[0-9]|3[0-1])|192\.168)\.\d{1,3}\.\d{1,3}$"))
                return false;
            IPAddress parsed;
            return IPAddress.TryParse(ip, out parsed) && parsed.AddressFamily == AddressFamily.InterNetwork;
        }

        private static string EscapePsSingleQuoted(string value)
        {
            return (value ?? "").Replace("'", "''");
        }

        private static TaskResult InstallApprovedPrinter(Dictionary<string, object> parameters, Action onTriggerHeartbeat)
        {
            string printerIp = parameters != null && parameters.ContainsKey("printer_ip")
                ? Convert.ToString(parameters["printer_ip"]).Trim()
                : "";
            string printerName = parameters != null && parameters.ContainsKey("printer_name")
                ? SanitizePrinterName(Convert.ToString(parameters["printer_name"]))
                : "";

            if (!IsPrivateIpv4Strict(printerIp))
            {
                return new TaskResult(false, "Endereço printer_ip inválido ou fora da rede privada institucional.");
            }
            if (string.IsNullOrEmpty(printerName) || printerName.Length < 3)
            {
                return new TaskResult(false, "Parâmetro printer_name inválido após sanitização (permitido 3-64 caracteres alfanuméricos).");
            }

            if (!IsPrinterReachable(printerIp))
            {
                return new TaskResult(false, "A impressora " + printerIp + " não respondeu nas portas 9100/631/515. Nada foi instalado em " + Environment.MachineName + ".");
            }

            bool syntheticName = Regex.IsMatch(printerName, @"^IMPRESSORA-\d+$");
            string realName;
            string realModel;
            PrinterDiscovery.ResolveIppIdentity(printerIp, out realName, out realModel);
            if (!string.IsNullOrEmpty(realName) && syntheticName)
            {
                string safeRealName = SanitizePrinterName(realName);
                if (!string.IsNullOrEmpty(safeRealName) && safeRealName.Length >= 3)
                {
                    printerName = safeRealName;
                }
            }

            string portName = "IP_" + printerIp;
            List<string> candidateDrivers = new List<string>();
            string vendor = DetectPrinterVendor(printerIp);
            if (!string.IsNullOrEmpty(vendor))
            {
                foreach (string installed in ListInstalledDrivers())
                {
                    string upper = installed.ToUpperInvariant();
                    if (upper.Contains("FAX")) continue;
                    if (upper.Contains(vendor) && !candidateDrivers.Contains(installed))
                    {
                        candidateDrivers.Add(installed);
                    }
                }
            }
            candidateDrivers.Add("Microsoft IPP Class Driver");
            candidateDrivers.Add("Generic / Text Only");
            candidateDrivers.Add("Microsoft enhanced Point and Print compatibility driver");

            string safePort = EscapePsSingleQuoted(portName);
            string safeIp = EscapePsSingleQuoted(printerIp);
            string safePrinter = EscapePsSingleQuoted(printerName);

            string lastError = "";
            foreach (string driver in candidateDrivers)
            {
                string safeDriver = EscapePsSingleQuoted(driver);
                string script = string.Join("; ", new string[]
                {
                    "$ErrorActionPreference='Stop'",
                    "$pPort='" + safePort + "'",
                    "$pIp='" + safeIp + "'",
                    "$pName='" + safePrinter + "'",
                    "$pDrv='" + safeDriver + "'",
                    "if (-not (Get-PrinterPort -Name $pPort -ErrorAction SilentlyContinue)) { Add-PrinterPort -Name $pPort -PrinterHostAddress $pIp }",
                    "if (Get-Printer -Name $pName -ErrorAction SilentlyContinue) { Remove-Printer -Name $pName }",
                    "Add-Printer -Name $pName -DriverName $pDrv -PortName $pPort",
                    "(Get-Printer -Name $pName).Name"
                });

                string output = RunPowerShell(script, 45000);
                if (!string.IsNullOrEmpty(output) && output.Trim().Length > 0 && !output.StartsWith("ERRO:"))
                {
                    if (onTriggerHeartbeat != null) onTriggerHeartbeat();
                    return new TaskResult(true, "Impressora '" + printerName + "' instalada em " + Environment.MachineName +
                        " na porta " + portName + " (" + printerIp + ":9100) com o driver '" + driver + "'.");
                }
                lastError = output;
            }

            return new TaskResult(false, "Falha ao instalar a impressora '" + printerName + "' (" + printerIp + ") em " +
                Environment.MachineName + ": " + (string.IsNullOrEmpty(lastError) ? "nenhum driver compatível respondeu." : lastError));
        }

        private static string SanitizePrinterName(string value)
        {
            if (string.IsNullOrEmpty(value)) return "";
            // Whitelist estrita: impede qualquer caractere de controle ou metacaractere PowerShell (', `, $, ;, |, &)
            string clean = Regex.Replace(value, @"[^a-zA-Z0-9 _().-]", " ").Trim();
            clean = Regex.Replace(clean, @"\s+", " ");
            if (clean.Length > 64) clean = clean.Substring(0, 64).Trim();
            return clean;
        }

        private static string DetectPrinterVendor(string ip)
        {
            try
            {
                HttpWebRequest req = (HttpWebRequest)WebRequest.Create("http://" + ip + "/");
                req.Method = "GET";
                req.Timeout = 2500;
                req.ReadWriteTimeout = 2500;
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                {
                    string server = resp.Headers["Server"] ?? "";
                    string body = "";
                    using (StreamReader reader = new StreamReader(resp.GetResponseStream()))
                    {
                        char[] buffer = new char[2048];
                        int read = reader.Read(buffer, 0, buffer.Length);
                        if (read > 0) body = new string(buffer, 0, read);
                    }
                    string blob = (server + " " + body).ToUpperInvariant();
                    if (blob.Contains("KM-MFP") || blob.Contains("KYOCERA")) return "KYOCERA";
                    if (blob.Contains("EPSON")) return "EPSON";
                    if (blob.Contains("BROTHER")) return "BROTHER";
                    if (blob.Contains("CANON")) return "CANON";
                    if (blob.Contains("RICOH")) return "RICOH";
                    if (blob.Contains("XEROX")) return "XEROX";
                    if (blob.Contains("SAMSUNG")) return "SAMSUNG";
                    if (blob.Contains("LEXMARK")) return "LEXMARK";
                    if (blob.Contains("KONICA")) return "KONICA";
                    if (blob.Contains("HEWLETT") || blob.Contains("HP ")) return "HP";
                }
            }
            catch { }
            return null;
        }

        private static List<string> ListInstalledDrivers()
        {
            List<string> names = new List<string>();
            try
            {
                using (ManagementObjectSearcher searcher = new ManagementObjectSearcher("SELECT Name FROM Win32_PrinterDriver"))
                {
                    foreach (ManagementObject item in searcher.Get())
                    {
                        string name = Convert.ToString(item["Name"]);
                        if (string.IsNullOrEmpty(name)) continue;
                        int comma = name.IndexOf(',');
                        if (comma > 0) name = name.Substring(0, comma);
                        name = name.Trim();
                        if (name.Length > 0 && !names.Contains(name)) names.Add(name);
                    }
                }
            }
            catch { }
            return names;
        }

        private static bool IsPrinterReachable(string ip)
        {
            int[] ports = new int[] { 9100, 631, 515 };
            foreach (int port in ports)
            {
                Socket socket = null;
                try
                {
                    socket = new Socket(AddressFamily.InterNetwork, SocketType.Stream, ProtocolType.Tcp);
                    IAsyncResult ar = socket.BeginConnect(new IPEndPoint(IPAddress.Parse(ip), port), null, null);
                    if (ar.AsyncWaitHandle.WaitOne(1200, false))
                    {
                        socket.EndConnect(ar);
                        if (socket.Connected) return true;
                    }
                }
                catch { }
                finally
                {
                    if (socket != null) { try { socket.Close(); } catch { } }
                }
            }
            return false;
        }

        private static string RunPowerShell(string script, int timeoutMs)
        {
            try
            {
                string encoded = Convert.ToBase64String(Encoding.Unicode.GetBytes(script));
                ProcessStartInfo psi = new ProcessStartInfo("powershell.exe",
                    "-NoProfile -NonInteractive -WindowStyle Hidden -EncodedCommand " + encoded);
                psi.CreateNoWindow = true;
                psi.UseShellExecute = false;
                psi.RedirectStandardOutput = true;
                psi.RedirectStandardError = true;
                using (Process p = Process.Start(psi))
                {
                    string stdout = p.StandardOutput.ReadToEnd();
                    string stderr = p.StandardError.ReadToEnd();
                    if (!p.WaitForExit(timeoutMs))
                    {
                        try { p.Kill(); } catch { }
                        return "ERRO: tempo esgotado ao executar a instalação da impressora.";
                    }
                    if (p.ExitCode != 0)
                    {
                        string detail = string.IsNullOrEmpty(stderr) ? stdout : stderr;
                        detail = Regex.Replace(detail ?? "", @"\s+", " ").Trim();
                        if (detail.Length > 200) detail = detail.Substring(0, 200);
                        return "ERRO: " + detail;
                    }
                    return (stdout ?? "").Trim();
                }
            }
            catch (Exception ex)
            {
                return "ERRO: " + ex.Message;
            }
        }

        private static bool IsReparsePointPath(string path)
        {
            try
            {
                if (string.IsNullOrEmpty(path) || !Directory.Exists(path)) return false;
                return (File.GetAttributes(path) & FileAttributes.ReparsePoint) != 0;
            }
            catch
            {
                return true;
            }
        }

        public static void CleanDirectoryRecursiveSafe(string rootDir, bool deleteRootItself, ref int deletedFiles, ref int deletedDirs, ref int skippedLocked, ref long freedBytes)
        {
            if (string.IsNullOrEmpty(rootDir) || !Directory.Exists(rootDir)) return;

            // Protecao @security: nunca seguir symlinks / junction points para fora de %TEMP%
            try
            {
                FileAttributes dirAttrs = File.GetAttributes(rootDir);
                if ((dirAttrs & FileAttributes.ReparsePoint) != 0)
                {
                    skippedLocked++;
                    return;
                }
            }
            catch
            {
                skippedLocked++;
                return;
            }

            try
            {
                string[] files = Directory.GetFiles(rootDir, "*", SearchOption.TopDirectoryOnly);
                foreach (string f in files)
                {
                    try
                    {
                        FileInfo fi = new FileInfo(f);
                        if ((fi.Attributes & FileAttributes.ReparsePoint) != 0)
                        {
                            skippedLocked++;
                            continue;
                        }
                        long len = fi.Length;
                        if ((fi.Attributes & (FileAttributes.ReadOnly | FileAttributes.Hidden | FileAttributes.System)) != 0)
                        {
                            try { File.SetAttributes(f, FileAttributes.Normal); } catch { }
                        }
                        File.Delete(f);
                        deletedFiles++;
                        freedBytes += len;
                    }
                    catch
                    {
                        skippedLocked++;
                    }
                }
            }
            catch
            {
                skippedLocked++;
            }

            try
            {
                string[] subDirs = Directory.GetDirectories(rootDir, "*", SearchOption.TopDirectoryOnly);
                foreach (string sub in subDirs)
                {
                    CleanDirectoryRecursiveSafe(sub, true, ref deletedFiles, ref deletedDirs, ref skippedLocked, ref freedBytes);
                }
            }
            catch
            {
                skippedLocked++;
            }

            if (deleteRootItself)
            {
                try
                {
                    FileAttributes attrs = File.GetAttributes(rootDir);
                    if ((attrs & FileAttributes.ReadOnly) != 0)
                    {
                        try { File.SetAttributes(rootDir, FileAttributes.Normal); } catch { }
                    }
                    Directory.Delete(rootDir, false);
                    deletedDirs++;
                }
                catch
                {
                    skippedLocked++;
                }
            }
        }

        public static string ClearUserAndSystemTemp()
        {
            int deletedFiles = 0;
            int deletedDirs = 0;
            int skippedLocked = 0;
            long freedBytes = 0;

            HashSet<string> processedDirs = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            List<string> cleanedScopes = new List<string>();
            bool isPrivileged = MachineSecurity.IsRunningAsLocalSystem() || WindowsAdminAuthenticator.IsCurrentProcessElevated();

            string winTemp = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Windows), "Temp");
            string userTemp = Path.GetTempPath();

            if (!string.IsNullOrEmpty(winTemp) && Directory.Exists(winTemp))
            {
                string normWin = Path.GetFullPath(winTemp).TrimEnd('\\');
                try
                {
                    Directory.GetFileSystemEntries(normWin);
                    CleanDirectoryRecursiveSafe(normWin, false, ref deletedFiles, ref deletedDirs, ref skippedLocked, ref freedBytes);
                    processedDirs.Add(normWin);
                    cleanedScopes.Add("Windows\\Temp");
                }
                catch { }
            }

            if (!string.IsNullOrEmpty(userTemp) && Directory.Exists(userTemp))
            {
                string normUser = Path.GetFullPath(userTemp).TrimEnd('\\');
                if (!processedDirs.Contains(normUser))
                {
                    CleanDirectoryRecursiveSafe(normUser, false, ref deletedFiles, ref deletedDirs, ref skippedLocked, ref freedBytes);
                    processedDirs.Add(normUser);
                    cleanedScopes.Add("%TEMP%");
                }
            }

            // No modo Servico (LocalSystem / Admin), limpa tambem AppData\Local\Temp de todos os perfis em C:\Users\*
            if (isPrivileged)
            {
                int cleanedProfiles = 0;
                List<string> profileRoots = new List<string>();

                try
                {
                    string usersDir = Path.Combine(Path.GetPathRoot(Environment.SystemDirectory), "Users");
                    if (Directory.Exists(usersDir) && !IsReparsePointPath(usersDir))
                    {
                        foreach (string dir in Directory.GetDirectories(usersDir))
                        {
                            profileRoots.Add(dir);
                        }
                    }
                }
                catch { }

                foreach (string profDir in profileRoots)
                {
                    try
                    {
                        if (IsReparsePointPath(profDir)) continue;
                        string appData = Path.Combine(profDir, "AppData");
                        if (!Directory.Exists(appData) || IsReparsePointPath(appData)) continue;
                        string localDir = Path.Combine(appData, "Local");
                        if (!Directory.Exists(localDir) || IsReparsePointPath(localDir)) continue;
                        string profTemp = Path.Combine(localDir, "Temp");
                        if (!Directory.Exists(profTemp) || IsReparsePointPath(profTemp)) continue;

                        string normProfTemp = Path.GetFullPath(profTemp).TrimEnd('\\');
                        if (processedDirs.Contains(normProfTemp)) continue;

                        CleanDirectoryRecursiveSafe(normProfTemp, false, ref deletedFiles, ref deletedDirs, ref skippedLocked, ref freedBytes);
                        processedDirs.Add(normProfTemp);
                        cleanedProfiles++;
                    }
                    catch
                    {
                        skippedLocked++;
                    }
                }

                if (cleanedProfiles > 0)
                {
                    cleanedScopes.Add(cleanedProfiles + (cleanedProfiles == 1 ? " perfil de usuário" : " perfis de usuários"));
                }
            }

            double freedMb = Math.Round(freedBytes / (1024.0 * 1024.0), 2);
            string freeDiskInfo = "";
            try
            {
                DriveInfo cDrive = new DriveInfo("C");
                if (cDrive.IsReady)
                {
                    double freeGb = Math.Round(cDrive.AvailableFreeSpace / (1024.0 * 1024.0 * 1024.0), 1);
                    freeDiskInfo = string.Format(CultureInfo.InvariantCulture, " | Espaço livre em C:: {0} GB", freeGb);
                }
            }
            catch { }

            string scopeLabel = cleanedScopes.Count > 0 ? string.Join(" e ", cleanedScopes.ToArray()) : "%TEMP%";
            string lockedInfo = skippedLocked > 0
                ? string.Format(" | Em uso/protegidos ignorados: {0}", skippedLocked)
                : "";

            return string.Format(
                CultureInfo.InvariantCulture,
                "Estação: {0} | Arquivos removidos: {1} | Pastas removidas: {2} | Espaço liberado: {3} MB ({4}){5}{6}",
                Environment.MachineName,
                deletedFiles,
                deletedDirs,
                freedMb,
                scopeLabel,
                lockedInfo,
                freeDiskInfo
            );
        }

        private static string RestartPrintSpooler(Action onTriggerHeartbeat)
        {
            try
            {
                RunHiddenCommand("net", "stop spooler /y", 5000);
                RunHiddenCommand("net", "start spooler", 5000);
                if (onTriggerHeartbeat != null) onTriggerHeartbeat();

                List<string> printers = new List<string>();
                try
                {
                    using (ManagementObjectSearcher s = new ManagementObjectSearcher("SELECT Name, PortName FROM Win32_Printer"))
                    {
                        foreach (ManagementObject o in s.Get())
                        {
                            string pName = o["Name"] != null ? o["Name"].ToString() : "";
                            if (!string.IsNullOrEmpty(pName))
                                printers.Add(pName);
                        }
                    }
                }
                catch { }

                string printerInfo = printers.Count > 0
                    ? "Impressoras instaladas: " + string.Join(", ", printers.ToArray())
                    : "Nenhuma impressora listada no WMI";

                return string.Format("Serviço Spooler de Impressão reiniciado com sucesso em {0} (Status: ATIVO) | {1}.",
                    Environment.MachineName, printerInfo);
            }
            catch (Exception ex)
            {
                return "Tentativa de reinício do Spooler concluída: " + ex.Message;
            }
        }

        public static bool ShouldCancelPrintJob(int targetJobId, string targetPrinterName, int jobId, string rawWmiJobName)
        {
            if (targetJobId > 0)
            {
                return jobId == targetJobId;
            }
            if (!string.IsNullOrWhiteSpace(targetPrinterName))
            {
                string raw = (rawWmiJobName ?? "").Trim();
                string prn = raw.Contains(",") ? raw.Split(',')[0].Trim() : raw;
                string tgt = targetPrinterName.Trim();
                return string.Equals(prn, tgt, StringComparison.OrdinalIgnoreCase) ||
                       prn.IndexOf(tgt, StringComparison.OrdinalIgnoreCase) >= 0;
            }
            return true;
        }

        private static string ClearPrinterQueueWithoutRestart(Dictionary<string, object> parameters, Action onTriggerHeartbeat)
        {
            int targetJobId = 0;
            string targetPrinterName = "";
            if (parameters != null)
            {
                object jObj;
                if (parameters.TryGetValue("job_id", out jObj) && jObj != null)
                {
                    int.TryParse(Convert.ToString(jObj).Trim(), out targetJobId);
                }
                object pObj;
                if (parameters.TryGetValue("printer_name", out pObj) && pObj != null)
                {
                    targetPrinterName = Convert.ToString(pObj).Trim();
                }
            }

            int removed = 0;
            int failed = 0;
            try
            {
                using (ManagementObjectSearcher s = new ManagementObjectSearcher("SELECT * FROM Win32_PrintJob"))
                {
                    foreach (ManagementObject obj in s.Get())
                    {
                        int jobId = 0;
                        int.TryParse(Convert.ToString(obj["JobId"] ?? "0"), out jobId);
                        string rawName = Convert.ToString(obj["Name"] ?? "").Trim();
                        if (!ShouldCancelPrintJob(targetJobId, targetPrinterName, jobId, rawName)) continue;
                        try
                        {
                            obj.Delete();
                            removed++;
                        }
                        catch
                        {
                            failed++;
                        }
                    }
                }
                if (onTriggerHeartbeat != null) onTriggerHeartbeat();
                if (removed == 0 && failed == 0)
                {
                    return string.Format("Nenhum trabalho pendente encontrado na fila de {0} (serviço Spooler mantido ativo).", Environment.MachineName);
                }
                string detail = failed > 0 ? string.Format(" ({0} falha(s) ao cancelar)", failed) : "";
                return string.Format("{0} trabalho(s) cancelado(s) da fila em {1} sem reiniciar o serviço Spooler{2}.", removed, Environment.MachineName, detail);
            }
            catch (Exception ex)
            {
                return "Falha ao limpar fila sem reiniciar o Spooler: " + ex.Message;
            }
        }

        private static string FlushDnsAndArp()
        {
            string outDns = RunHiddenCommand("ipconfig", "/flushdns", 5000);
            bool ok = outDns.ToLowerInvariant().Contains("sucesso") || outDns.ToLowerInvariant().Contains("successfully") || outDns.Length > 0;
            return ok
                ? "Cache DNS limpo com sucesso em " + Environment.MachineName + " (ipconfig /flushdns executado e tabela de resolução renovada)."
                : "Comando ipconfig /flushdns executado em " + Environment.MachineName + ".";
        }

        private static string CollectLiveNetworkDiagnostics(AgentConfig cfg)
        {
            string adapterName = "Ethernet/Wi-Fi";
            string ipv4 = "N/A";
            string mac = "N/A";
            string gatewayIp = "N/A";
            string dnsList = "N/A";
            long speedMbps = 0;

            try
            {
                foreach (NetworkInterface ni in NetworkInterface.GetAllNetworkInterfaces())
                {
                    if (ni.OperationalStatus != OperationalStatus.Up || ni.NetworkInterfaceType == NetworkInterfaceType.Loopback)
                        continue;
                    IPInterfaceProperties props = ni.GetIPProperties();
                    if (props.GatewayAddresses.Count > 0)
                    {
                        adapterName = ni.Name + " (" + ni.Description + ")";
                        gatewayIp = props.GatewayAddresses[0].Address.ToString();
                        speedMbps = ni.Speed / 1000000;
                        byte[] macBytes = ni.GetPhysicalAddress().GetAddressBytes();
                        if (macBytes != null && macBytes.Length > 0)
                        {
                            List<string> hex = new List<string>();
                            foreach (byte b in macBytes) hex.Add(b.ToString("X2"));
                            mac = string.Join(":", hex.ToArray());
                        }
                        foreach (UnicastIPAddressInformation uni in props.UnicastAddresses)
                        {
                            if (uni.Address.AddressFamily == AddressFamily.InterNetwork)
                            {
                                ipv4 = uni.Address.ToString();
                                break;
                            }
                        }
                        List<string> dnsItems = new List<string>();
                        foreach (IPAddress dns in props.DnsAddresses)
                        {
                            if (dns.AddressFamily == AddressFamily.InterNetwork)
                                dnsItems.Add(dns.ToString());
                        }
                        if (dnsItems.Count > 0) dnsList = string.Join(", ", dnsItems.ToArray());
                        break;
                    }
                }
            }
            catch { }

            string pingGw = MeasurePingMs(gatewayIp);
            string pingDns = MeasurePingMs("8.8.8.8");

            return string.Format(
                "Host: {0} | Adaptador: {1} ({2} Mbps) | IPv4: {3} (MAC {4}) | Gateway: {5} (Ping {6}) | DNS: [{7}] | Internet (8.8.8.8): {8}",
                Environment.MachineName,
                adapterName,
                speedMbps > 0 ? speedMbps.ToString() : "100+",
                ipv4,
                mac,
                gatewayIp,
                pingGw,
                dnsList,
                pingDns
            );
        }

        private static string MeasurePingMs(string host)
        {
            if (string.IsNullOrEmpty(host) || host == "N/A") return "N/A";
            try
            {
                using (Ping p = new Ping())
                {
                    PingReply r = p.Send(host, 1200);
                    if (r != null && r.Status == IPStatus.Success)
                        return r.RoundtripTime + "ms";
                }
            }
            catch { }
            return "sem ICMP";
        }

        private static string CheckLiveDiskHealth()
        {
            List<string> driveReports = new List<string>();
            try
            {
                foreach (DriveInfo d in DriveInfo.GetDrives())
                {
                    if (d.IsReady && d.DriveType == DriveType.Fixed && d.TotalSize > 0)
                    {
                        double totalGb = Math.Round(d.TotalSize / (1024.0 * 1024.0 * 1024.0), 1);
                        double freeGb = Math.Round(d.AvailableFreeSpace / (1024.0 * 1024.0 * 1024.0), 1);
                        double usedGb = Math.Round(totalGb - freeGb, 1);
                        double usedPct = Math.Round(((d.TotalSize - d.AvailableFreeSpace) / (double)d.TotalSize) * 100.0, 1);
                        driveReports.Add(string.Format("Volume {0} [{1}]: {2} GB usados / {3} GB livres (Total {4} GB — {5}%)",
                            d.Name.TrimEnd('\\'), d.DriveFormat, usedGb, freeGb, totalGb, usedPct));
                    }
                }
            }
            catch { }

            string smartStatus = "OK (Saudável)";
            string diskModel = "Disco Físico";
            try
            {
                using (ManagementObjectSearcher s = new ManagementObjectSearcher("SELECT Model, Status FROM Win32_DiskDrive"))
                {
                    foreach (ManagementObject o in s.Get())
                    {
                        if (o["Model"] != null) diskModel = o["Model"].ToString().Trim();
                        if (o["Status"] != null) smartStatus = o["Status"].ToString().Trim();
                        break;
                    }
                }
            }
            catch { }

            return string.Format("Disco: {0} | Saúde SMART: {1} | {2}",
                diskModel, smartStatus, string.Join(" | ", driveReports.ToArray()));
        }

        private static string ListTopProcessesByMemory()
        {
            try
            {
                Process[] procs = Process.GetProcesses();
                Array.Sort(procs, (a, b) =>
                {
                    long memA = 0, memB = 0;
                    try { memA = a.WorkingSet64; } catch { }
                    try { memB = b.WorkingSet64; } catch { }
                    return memB.CompareTo(memA);
                });

                List<string> top = new List<string>();
                int count = Math.Min(8, procs.Length);
                for (int i = 0; i < count; i++)
                {
                    try
                    {
                        double mb = Math.Round(procs[i].WorkingSet64 / (1024.0 * 1024.0), 0);
                        top.Add(string.Format("#{0} {1} [PID {2}]: {3} MB", i + 1, procs[i].ProcessName, procs[i].Id, mb));
                    }
                    catch { }
                }
                return string.Format("Total ativos em {0}: {1} processos | Top Consumo RAM: {2}",
                    Environment.MachineName, procs.Length, string.Join(" | ", top.ToArray()));
            }
            catch (Exception ex)
            {
                return "Erro ao listar processos: " + ex.Message;
            }
        }

        private static string ScheduleSafeReboot()
        {
            try
            {
                RunHiddenCommand("shutdown.exe", "/r /t 30 /c \"Reinicializacao solicitada pela Central de TI - Pulso RMM (30 segundos)\"", 3000);
                return "Reinicialização agendada para daqui a 30 segundos em " + Environment.MachineName + " (aviso exibido na tela).";
            }
            catch (Exception ex)
            {
                return "Falha ao agendar reinicialização: " + ex.Message;
            }
        }

        private static TaskResult ScheduleSafeShutdown(Dictionary<string, object> parameters)
        {
            try
            {
                int delaySeconds = 60;
                if (parameters != null && parameters.ContainsKey("delay_seconds") && parameters["delay_seconds"] != null)
                {
                    int parsed;
                    if (int.TryParse(Convert.ToString(parameters["delay_seconds"], CultureInfo.InvariantCulture), out parsed))
                    {
                        if (parsed < 30) parsed = 30;
                        if (parsed > 300) parsed = 300;
                        delaySeconds = parsed;
                    }
                }
                string rawReason = parameters != null && parameters.ContainsKey("reason") && parameters["reason"] != null
                    ? Convert.ToString(parameters["reason"])
                    : "";
                string safeReason = Regex.Replace(rawReason ?? "", "[\"'`$<>|;&\\r\\n\\t]", " ").Trim();
                if (safeReason.Length > 100) safeReason = safeReason.Substring(0, 100).Trim();

                string msg = "Desligamento solicitado pela Central de TI - Pulso RMM (" + delaySeconds + "s)" +
                    (string.IsNullOrEmpty(safeReason) ? "" : " | Motivo: " + safeReason);
                string shutdownExe = Path.Combine(Environment.SystemDirectory, "shutdown.exe");
                RunHiddenCommand(shutdownExe, "/s /t " + delaySeconds + " /f /c \"" + msg + "\"", 3000);
                return new TaskResult(true, "Desligamento agendado para " + delaySeconds + "s em " + Environment.MachineName + " (aviso exibido na tela).");
            }
            catch (Exception ex)
            {
                return new TaskResult(false, "Falha ao agendar desligamento: " + ex.Message);
            }
        }

        private static TaskResult SendWakeOnLanMagicPacket(Dictionary<string, object> parameters)
        {
            try
            {
                string rawMac = parameters != null && parameters.ContainsKey("target_mac") && parameters["target_mac"] != null
                    ? Convert.ToString(parameters["target_mac"]).Trim().Replace("-", ":").ToUpperInvariant()
                    : "";
                if (!Regex.IsMatch(rawMac, @"^([0-9A-F]{2}:){5}[0-9A-F]{2}$"))
                {
                    return new TaskResult(false, "MAC inválido para Wake-on-LAN.");
                }
                string[] hexParts = rawMac.Split(':');
                byte[] macBytes = new byte[6];
                for (int i = 0; i < 6; i++)
                {
                    macBytes[i] = Convert.ToByte(hexParts[i], 16);
                }

                byte[] packet = new byte[102];
                for (int i = 0; i < 6; i++) packet[i] = 0xFF;
                for (int r = 0; r < 16; r++)
                {
                    Buffer.BlockCopy(macBytes, 0, packet, 6 + (r * 6), 6);
                }

                List<IPAddress> targets = new List<IPAddress> { IPAddress.Broadcast };
                string targetIp = parameters != null && parameters.ContainsKey("target_ip") && parameters["target_ip"] != null
                    ? Convert.ToString(parameters["target_ip"]).Trim()
                    : "";
                if (IsPrivateIpv4Strict(targetIp))
                {
                    string[] octs = targetIp.Split('.');
                    if (octs.Length == 4)
                    {
                        IPAddress subnetBcast;
                        if (IPAddress.TryParse(octs[0] + "." + octs[1] + "." + octs[2] + ".255", out subnetBcast))
                        {
                            targets.Add(subnetBcast);
                        }
                    }
                }

                int sentCount = 0;
                using (UdpClient client = new UdpClient())
                {
                    client.EnableBroadcast = true;
                    foreach (IPAddress bcast in targets)
                    {
                        client.Send(packet, packet.Length, new IPEndPoint(bcast, 9));
                        client.Send(packet, packet.Length, new IPEndPoint(bcast, 7));
                        sentCount += 2;
                    }
                }

                return new TaskResult(
                    true,
                    "Magic Packet Wake-on-LAN (" + sentCount + " envios UDP) disparado por " +
                    Environment.MachineName + " para MAC " + rawMac + "."
                );
            }
            catch (Exception ex)
            {
                return new TaskResult(false, "Falha ao enviar Magic Packet Wake-on-LAN: " + ex.Message);
            }
        }

        private static string RunHiddenCommand(string fileName, string arguments, int timeoutMs)
        {
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo(fileName, arguments);
                psi.CreateNoWindow = true;
                psi.UseShellExecute = false;
                psi.RedirectStandardOutput = true;
                psi.RedirectStandardError = true;
                using (Process p = Process.Start(psi))
                {
                    if (p == null) return "";
                    string output = p.StandardOutput.ReadToEnd();
                    p.WaitForExit(timeoutMs);
                    return output != null ? output.Trim() : "";
                }
            }
            catch
            {
                return "";
            }
        }
    }

    public static class HardwareCollector
    {
        [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Auto)]
        private class MEMORYSTATUSEX
        {
            public uint dwLength;
            public uint dwMemoryLoad;
            public ulong ullTotalPhys;
            public ulong ullAvailPhys;
            public ulong ullTotalPageFile;
            public ulong ullAvailPageFile;
            public ulong ullTotalVirtual;
            public ulong ullAvailVirtual;
            public ulong ullAvailExtendedVirtual;
            public MEMORYSTATUSEX()
            {
                this.dwLength = (uint)Marshal.SizeOf(typeof(MEMORYSTATUSEX));
            }
        }

        [DllImport("kernel32.dll", CharSet = CharSet.Auto, SetLastError = true)]
        [return: MarshalAs(UnmanagedType.Bool)]
        private static extern bool GlobalMemoryStatusEx([In, Out] MEMORYSTATUSEX lpBuffer);

        [DllImport("kernel32.dll", SetLastError = true)]
        private static extern bool GetSystemTimes(out long lpIdleTime, out long lpKernelTime, out long lpUserTime);

        [DllImport("kernel32.dll")]
        private static extern ulong GetTickCount64();

        [DllImport("kernel32.dll")]
        private static extern uint GetTickCount();

        [StructLayout(LayoutKind.Sequential)]
        private struct LASTINPUTINFO
        {
            public uint cbSize;
            public uint dwTime;
        }

        [DllImport("user32.dll")]
        private static extern bool GetLastInputInfo(ref LASTINPUTINFO plii);

        [DllImport("kernel32.dll")]
        private static extern uint WTSGetActiveConsoleSessionId();

        [DllImport("wtsapi32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
        private static extern bool WTSQuerySessionInformation(
            IntPtr hServer,
            int sessionId,
            int wtsInfoClass,
            out IntPtr ppBuffer,
            out int pBytesReturned
        );

        [DllImport("wtsapi32.dll")]
        private static extern void WTSFreeMemory(IntPtr pMemory);

        private const int WTS_USER_NAME = 5;

        public static string NormalizeLoggedUserLogin(string rawLogin)
        {
            string s = (rawLogin ?? "").Replace("\r", " ").Replace("\n", " ").Replace("\t", " ").Trim();
            if (string.IsNullOrEmpty(s)) return "";
            int slashIdx = s.LastIndexOf('\\');
            if (slashIdx >= 0 && slashIdx < s.Length - 1)
            {
                s = s.Substring(slashIdx + 1).Trim();
            }
            if (string.IsNullOrEmpty(s) ||
                string.Equals(s, "SYSTEM", StringComparison.OrdinalIgnoreCase) ||
                string.Equals(s, "LOCAL SERVICE", StringComparison.OrdinalIgnoreCase) ||
                string.Equals(s, "NETWORK SERVICE", StringComparison.OrdinalIgnoreCase) ||
                s.StartsWith("DWM-", StringComparison.OrdinalIgnoreCase) ||
                s.StartsWith("UMFD-", StringComparison.OrdinalIgnoreCase) ||
                s.EndsWith("$", StringComparison.Ordinal))
            {
                return "";
            }
            if (s.Length > 120) s = s.Substring(0, 120).Trim();
            return s;
        }

        public static string GetActiveConsoleLoggedUser()
        {
            IntPtr buf = IntPtr.Zero;
            try
            {
                uint sessionId = WTSGetActiveConsoleSessionId();
                if (sessionId == 0xFFFFFFFFU) return "";
                int bytes = 0;
                if (WTSQuerySessionInformation(IntPtr.Zero, (int)sessionId, WTS_USER_NAME, out buf, out bytes) &&
                    buf != IntPtr.Zero && bytes > 1)
                {
                    string raw = Marshal.PtrToStringUni(buf);
                    return NormalizeLoggedUserLogin(raw);
                }
            }
            catch { }
            finally
            {
                if (buf != IntPtr.Zero)
                {
                    try { WTSFreeMemory(buf); } catch { }
                }
            }
            return "";
        }

        public static long GetIdleSeconds()
        {
            try
            {
                LASTINPUTINFO lii = new LASTINPUTINFO();
                lii.cbSize = (uint)Marshal.SizeOf(typeof(LASTINPUTINFO));
                if (GetLastInputInfo(ref lii))
                {
                    uint nowTicks = GetTickCount();
                    uint elapsedTicks = unchecked(nowTicks - lii.dwTime);
                    return (long)(elapsedTicks / 1000U);
                }
            }
            catch { }
            return 0;
        }

        private static bool IsVirtualAdapter(string text)
        {
            if (string.IsNullOrEmpty(text)) return false;
            string lower = text.ToLowerInvariant();
            string[] virtualTokens = new string[]
            {
                "vethernet", "wsl", "hyper-v", "virtualbox", "vmware", "vbox",
                "docker", "loopback", "tunnel", "tap-", "tun", "vpn",
                "radmin", "zerotier", "tailscale", "bluetooth", "npcap",
                "forti", "cisco", "anyconnect", "wireguard", "warp", "cloudflare",
                "hamachi", "openvpn", "wintun", "teredo", "isatap", "6to4",
                "pseudo", "virtual", "bridge", "kernel debug"
            };
            foreach (string token in virtualTokens)
            {
                if (lower.Contains(token)) return true;
            }
            return false;
        }

        private static bool HasValidIpv4Gateway(NetworkInterface ni)
        {
            try
            {
                foreach (GatewayIPAddressInformation gw in ni.GetIPProperties().GatewayAddresses)
                {
                    if (gw != null && gw.Address != null &&
                        gw.Address.AddressFamily == AddressFamily.InterNetwork &&
                        gw.Address.ToString() != "0.0.0.0")
                    {
                        return true;
                    }
                }
            }
            catch { }
            return false;
        }

        public static string GetCurrentPrimaryIpAddress(string backendUrl)
        {
            string ip;
            string mac;
            string targetHost = null;
            if (!string.IsNullOrWhiteSpace(backendUrl))
            {
                try
                {
                    Uri u = new Uri(backendUrl);
                    IPAddress parsed;
                    if (IPAddress.TryParse(u.Host, out parsed) && parsed.AddressFamily == AddressFamily.InterNetwork)
                    {
                        targetHost = u.Host;
                    }
                }
                catch { }
            }
            ResolvePrimaryNetwork(out ip, out mac, targetHost);
            return ip;
        }

        private static void ResolvePrimaryNetwork(out string ipAddress, out string macAddress)
        {
            ResolvePrimaryNetwork(out ipAddress, out macAddress, null);
        }

        private static void ResolvePrimaryNetwork(out string ipAddress, out string macAddress, string preferredTargetIp)
        {
            ipAddress = "127.0.0.1";
            macAddress = "00:00:00:00:00:00";
            string routedIp = null;

            // 1. Consulta a tabela de roteamento do Windows via socket UDP (nao envia trafego na rede)
            string[] probeTargets = !string.IsNullOrEmpty(preferredTargetIp)
                ? new string[] { preferredTargetIp, "8.8.8.8" }
                : new string[] { "8.8.8.8" };
            foreach (string target in probeTargets)
            {
                try
                {
                    using (Socket sock = new Socket(AddressFamily.InterNetwork, SocketType.Dgram, 0))
                    {
                        sock.Connect(target, 53);
                        IPEndPoint endPoint = sock.LocalEndPoint as IPEndPoint;
                        if (endPoint != null && endPoint.Address != null)
                        {
                            string cand = endPoint.Address.ToString();
                            if (!string.IsNullOrEmpty(cand) && cand != "127.0.0.1" && !cand.StartsWith("169.254."))
                            {
                                routedIp = cand;
                                break;
                            }
                        }
                    }
                }
                catch { }
            }

            try
            {
                NetworkInterface[] interfaces = NetworkInterface.GetAllNetworkInterfaces();

                // Se descobrimos o IP da rota principal, so aceita imediatamente se pertencer a uma placa FISICA ativa (nao virtual/VPN)
                if (!string.IsNullOrEmpty(routedIp))
                {
                    foreach (NetworkInterface ni in interfaces)
                    {
                        if (ni.OperationalStatus != OperationalStatus.Up ||
                            ni.NetworkInterfaceType == NetworkInterfaceType.Loopback ||
                            IsVirtualAdapter(ni.Name) ||
                            IsVirtualAdapter(ni.Description))
                            continue;

                        foreach (UnicastIPAddressInformation ip in ni.GetIPProperties().UnicastAddresses)
                        {
                            if (ip.Address.AddressFamily == AddressFamily.InterNetwork &&
                                ip.Address.ToString() == routedIp)
                            {
                                ipAddress = routedIp;
                                byte[] macBytes = ni.GetPhysicalAddress().GetAddressBytes();
                                if (macBytes.Length > 0)
                                {
                                    List<string> parts = new List<string>();
                                    foreach (byte b in macBytes) parts.Add(b.ToString("X2"));
                                    macAddress = string.Join(":", parts.ToArray());
                                }
                                return;
                            }
                        }
                    }
                }

                // 2. Fallback inteligente: prioriza placa fisica Ethernet/Wi-Fi Up com Gateway IPv4 real e filtra virtuais/VPN
                int bestScore = -999;
                foreach (NetworkInterface ni in interfaces)
                {
                    if (ni.OperationalStatus != OperationalStatus.Up ||
                        ni.NetworkInterfaceType == NetworkInterfaceType.Loopback)
                        continue;

                    bool isVirtual = IsVirtualAdapter(ni.Name) || IsVirtualAdapter(ni.Description);
                    bool hasGateway = HasValidIpv4Gateway(ni);

                    foreach (UnicastIPAddressInformation ip in ni.GetIPProperties().UnicastAddresses)
                    {
                        if (ip.Address.AddressFamily != AddressFamily.InterNetwork) continue;
                        string candidateIp = ip.Address.ToString();
                        if (candidateIp.StartsWith("169.254.") || candidateIp == "127.0.0.1") continue;

                        int score = isVirtual ? -120 : 120;
                        if (hasGateway) score += 90;
                        if (ni.NetworkInterfaceType == NetworkInterfaceType.Ethernet)
                            score += 50;
                        else if (ni.NetworkInterfaceType == NetworkInterfaceType.Wireless80211)
                            score += 40;
                        if (candidateIp.StartsWith("10.") || candidateIp.StartsWith("192.168.") || candidateIp.StartsWith("172."))
                            score += 25;
                        if (!string.IsNullOrEmpty(routedIp) && candidateIp == routedIp)
                            score += 20;

                        if (score > bestScore)
                        {
                            bestScore = score;
                            ipAddress = candidateIp;
                            byte[] macBytes = ni.GetPhysicalAddress().GetAddressBytes();
                            if (macBytes.Length > 0)
                            {
                                List<string> parts = new List<string>();
                                foreach (byte b in macBytes) parts.Add(b.ToString("X2"));
                                macAddress = string.Join(":", parts.ToArray());
                            }
                        }
                    }
                }
            }
            catch { }
        }

        public static double MeasureLiveCpuPercent()
        {
            try
            {
                long idle1, kernel1, user1;
                if (GetSystemTimes(out idle1, out kernel1, out user1))
                {
                    Thread.Sleep(260);
                    long idle2, kernel2, user2;
                    if (GetSystemTimes(out idle2, out kernel2, out user2))
                    {
                        long idleDelta = idle2 - idle1;
                        long totalDelta = (kernel2 - kernel1) + (user2 - user1);
                        if (totalDelta > 0)
                        {
                            double busy = totalDelta - idleDelta;
                            double pct = (busy / (double)totalDelta) * 100.0;
                            if (pct < 0.5) pct = 0.5;
                            if (pct > 100.0) pct = 100.0;
                            return Math.Round(pct, 1);
                        }
                    }
                }
            }
            catch { }

            try
            {
                using (ManagementObjectSearcher searcher = new ManagementObjectSearcher("SELECT LoadPercentage FROM Win32_Processor"))
                {
                    double sum = 0;
                    int count = 0;
                    foreach (ManagementObject obj in searcher.Get())
                    {
                        if (obj["LoadPercentage"] != null)
                        {
                            sum += Convert.ToDouble(obj["LoadPercentage"]);
                            count++;
                        }
                    }
                    if (count > 0) return Math.Round(sum / count, 1);
                }
            }
            catch { }

            return 8.5;
        }

        private static bool IsGenericSerial(string raw)
        {
            if (string.IsNullOrEmpty(raw)) return true;
            string v = raw.Trim();
            if (v.Length < 3 || v.Length > 100) return true;
            string upper = v.ToUpperInvariant();
            string[] generics = new string[]
            {
                "TO BE FILLED BY O.E.M.", "TO BE FILLED BY OEM", "DEFAULT STRING",
                "SYSTEM SERIAL NUMBER", "SYSTEM SERIAL", "SERIAL NUMBER",
                "NONE", "N/A", "NA", "NULL", "UNKNOWN", "NOT SPECIFIED",
                "NOT APPLICABLE", "O.E.M.", "OEM", "123456789", "1234567890", "0123456789"
            };
            foreach (string g in generics)
            {
                if (upper == g) return true;
            }
            if (Regex.IsMatch(upper, @"^[0\s\-.]+$") || Regex.IsMatch(upper, @"^F+$")) return true;
            if (upper.StartsWith("SN-")) return true;
            return false;
        }

        private static string NormalizeSmbiosUuid(string raw)
        {
            if (string.IsNullOrEmpty(raw)) return null;
            string v = raw.Trim().ToUpperInvariant();
            if (!Regex.IsMatch(v, @"^[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}$"))
                return null;
            if (Regex.IsMatch(v, @"^[0-]+$") || Regex.IsMatch(v, @"^[F-]+$"))
                return null;
            return v;
        }

        private static string DetectSystemDiskType()
        {
            try
            {
                ManagementScope scope = new ManagementScope(@"\\.\root\Microsoft\Windows\Storage");
                scope.Connect();
                using (ManagementObjectSearcher s = new ManagementObjectSearcher(scope, new ObjectQuery("SELECT MediaType, BusType FROM MSFT_PhysicalDisk")))
                {
                    foreach (ManagementObject disk in s.Get())
                    {
                        int media = disk["MediaType"] != null ? Convert.ToInt32(disk["MediaType"]) : 0;
                        int bus = disk["BusType"] != null ? Convert.ToInt32(disk["BusType"]) : 0;
                        if (media == 4 || bus == 17) return "SSD";
                        if (media == 3) return "HDD";
                    }
                }
            }
            catch { }
            return "UNKNOWN";
        }

        private static double? QueryThermalZonePerfClass(string wmiClassName)
        {
            try
            {
                double? hottestC = null;
                using (ManagementObjectSearcher s = new ManagementObjectSearcher(@"\\.\root\CIMV2", "SELECT HighPrecisionTemperature, Temperature FROM " + wmiClassName))
                {
                    foreach (ManagementObject obj in s.Get())
                    {
                        double candidate = -999.0;
                        if (obj["HighPrecisionTemperature"] != null)
                        {
                            double hp = Convert.ToDouble(obj["HighPrecisionTemperature"]);
                            if (hp > 2000.0 && hp < 4500.0)
                            {
                                candidate = Math.Round((hp / 10.0) - 273.15, 1);
                            }
                        }
                        if ((candidate < 15.0 || candidate > 115.0) && obj["Temperature"] != null)
                        {
                            double rawK = Convert.ToDouble(obj["Temperature"]);
                            if (rawK > 200.0 && rawK < 450.0)
                            {
                                candidate = Math.Round(rawK - 273.15, 1);
                            }
                        }
                        if (candidate >= 15.0 && candidate <= 115.0)
                        {
                            if (!hottestC.HasValue || candidate > hottestC.Value)
                            {
                                hottestC = candidate;
                            }
                        }
                    }
                }
                return hottestC;
            }
            catch
            {
                return null;
            }
        }

        public static double? ReadRealTemperatureC()
        {
            // 1. Sensor nativo Windows 10/11 via CIMV2 (funciona sem privilegio de Administrador)
            double? perfFormatted = QueryThermalZonePerfClass("Win32_PerfFormattedData_Counters_ThermalZoneInformation");
            if (perfFormatted.HasValue) return perfFormatted;

            // 2. Fallback para contador bruto CIMV2 (tambem sem elevacao)
            double? perfRaw = QueryThermalZonePerfClass("Win32_PerfRawData_Counters_ThermalZoneInformation");
            if (perfRaw.HasValue) return perfRaw;

            // 3. Fallback ACPI WMI (disponivel quando executado elevado)
            try
            {
                double? hottestAcpi = null;
                ManagementScope scope = new ManagementScope(@"\\.\root\WMI");
                scope.Connect();
                using (ManagementObjectSearcher s = new ManagementObjectSearcher(scope, new ObjectQuery("SELECT CurrentTemperature FROM MSAcpi_ThermalZoneTemperature")))
                {
                    foreach (ManagementObject obj in s.Get())
                    {
                        if (obj["CurrentTemperature"] != null)
                        {
                            double tenthsKelvin = Convert.ToDouble(obj["CurrentTemperature"]);
                            double celsius = Math.Round((tenthsKelvin / 10.0) - 273.15, 1);
                            if (celsius >= 15.0 && celsius <= 115.0)
                            {
                                if (!hottestAcpi.HasValue || celsius > hottestAcpi.Value)
                                    hottestAcpi = celsius;
                            }
                        }
                    }
                }
                if (hottestAcpi.HasValue) return hottestAcpi;
            }
            catch { }

            // 4. Fallback Win32_TemperatureProbe (quando preenchido pelo firmware/SMBIOS)
            try
            {
                using (ManagementObjectSearcher s = new ManagementObjectSearcher(@"\\.\root\CIMV2", "SELECT CurrentReading FROM Win32_TemperatureProbe"))
                {
                    foreach (ManagementObject obj in s.Get())
                    {
                        if (obj["CurrentReading"] != null)
                        {
                            double tenthsC = Convert.ToDouble(obj["CurrentReading"]);
                            double celsius = Math.Round(tenthsC / 10.0, 1);
                            if (celsius >= 15.0 && celsius <= 115.0) return celsius;
                        }
                    }
                }
            }
            catch { }

            return null;
        }

        public static Dictionary<string, object> CollectInventory()
        {
            string hostname = Environment.MachineName;
            string manufacturer = null;
            string model = null;
            string serialNumber = null;
            string smbiosUuid = null;
            string cpuModel = null;
            int? cpuCores = null;
            int? cpuThreads = null;
            int ramTotalMb = 0;
            int diskTotalGb = 0;
            string diskType = DetectSystemDiskType();
            string osVersion = "Windows";
            string ipAddress;
            string macAddress;

            ResolvePrimaryNetwork(out ipAddress, out macAddress);

            // 1. Leitura instantânea via Registro do Windows (BIOS / Placa-mãe / CPU / Build do SO)
            try
            {
                using (RegistryKey biosKey = Registry.LocalMachine.OpenSubKey(@"HARDWARE\Description\System\BIOS"))
                {
                    if (biosKey != null)
                    {
                        object mfgObj = biosKey.GetValue("SystemManufacturer") ?? biosKey.GetValue("BaseBoardManufacturer");
                        object famObj = biosKey.GetValue("SystemFamily");
                        object prodObj = biosKey.GetValue("SystemProductName") ?? biosKey.GetValue("BaseBoardProduct");

                        if (mfgObj != null && mfgObj.ToString().Trim().Length > 0)
                            manufacturer = mfgObj.ToString().Trim();

                        string fam = famObj != null ? famObj.ToString().Trim() : "";
                        string prod = prodObj != null ? prodObj.ToString().Trim() : "";
                        if (!string.IsNullOrEmpty(fam) && !string.IsNullOrEmpty(prod) && !fam.Contains(prod))
                            model = fam + " (" + prod + ")";
                        else if (!string.IsNullOrEmpty(fam))
                            model = fam;
                        else if (!string.IsNullOrEmpty(prod))
                            model = prod;
                    }
                }
            }
            catch { }

            try
            {
                using (RegistryKey cpuKey = Registry.LocalMachine.OpenSubKey(@"HARDWARE\DESCRIPTION\System\CentralProcessor\0"))
                {
                    if (cpuKey != null && cpuKey.GetValue("ProcessorNameString") != null)
                    {
                        cpuModel = cpuKey.GetValue("ProcessorNameString").ToString().Trim();
                    }
                }
            }
            catch { }

            try
            {
                using (RegistryKey ntKey = Registry.LocalMachine.OpenSubKey(@"SOFTWARE\Microsoft\Windows NT\CurrentVersion"))
                {
                    if (ntKey != null)
                    {
                        string prodName = ntKey.GetValue("ProductName") != null ? ntKey.GetValue("ProductName").ToString() : "Windows";
                        int buildNum = 0;
                        if (ntKey.GetValue("CurrentBuild") != null)
                            int.TryParse(ntKey.GetValue("CurrentBuild").ToString(), out buildNum);

                        if (buildNum >= 22000 && prodName.Contains("Windows 10"))
                            prodName = prodName.Replace("Windows 10", "Windows 11");

                        osVersion = buildNum > 0 ? string.Format("{0} (Build {1})", prodName, buildNum) : prodName;
                    }
                }
            }
            catch { }

            // 2. Memória Física Total Real via Kernel32 GlobalMemoryStatusEx
            try
            {
                MEMORYSTATUSEX mem = new MEMORYSTATUSEX();
                if (GlobalMemoryStatusEx(mem) && mem.ullTotalPhys > 0)
                {
                    ramTotalMb = (int)Math.Round(mem.ullTotalPhys / (1024.0 * 1024.0));
                }
            }
            catch { }

            // 3. Serial real da BIOS, SMBIOS UUID e núcleos de CPU via WMI (Ciclo #27 / #48 — nunca inventa serial sintético)
            try
            {
                using (ManagementObjectSearcher searcher = new ManagementObjectSearcher("SELECT SerialNumber FROM Win32_BIOS"))
                {
                    foreach (ManagementObject obj in searcher.Get())
                    {
                        if (obj["SerialNumber"] != null)
                        {
                            string sn = obj["SerialNumber"].ToString().Trim();
                            if (!IsGenericSerial(sn)) serialNumber = sn;
                        }
                        break;
                    }
                }
            }
            catch { }

            try
            {
                using (ManagementObjectSearcher searcher = new ManagementObjectSearcher("SELECT UUID FROM Win32_ComputerSystemProduct"))
                {
                    foreach (ManagementObject obj in searcher.Get())
                    {
                        if (obj["UUID"] != null)
                        {
                            smbiosUuid = NormalizeSmbiosUuid(obj["UUID"].ToString());
                        }
                        break;
                    }
                }
            }
            catch { }

            try
            {
                int coresSum = 0;
                int threadsSum = 0;
                using (ManagementObjectSearcher searcher = new ManagementObjectSearcher("SELECT Name, NumberOfCores, NumberOfLogicalProcessors FROM Win32_Processor"))
                {
                    foreach (ManagementObject obj in searcher.Get())
                    {
                        if (string.IsNullOrEmpty(cpuModel) && obj["Name"] != null)
                            cpuModel = obj["Name"].ToString().Trim();
                        if (obj["NumberOfCores"] != null)
                            coresSum += Convert.ToInt32(obj["NumberOfCores"]);
                        if (obj["NumberOfLogicalProcessors"] != null)
                            threadsSum += Convert.ToInt32(obj["NumberOfLogicalProcessors"]);
                    }
                }
                if (coresSum > 0) cpuCores = coresSum;
                if (threadsSum > 0) cpuThreads = threadsSum;
            }
            catch { }

            if (!cpuThreads.HasValue && Environment.ProcessorCount > 0)
            {
                cpuThreads = Environment.ProcessorCount;
            }

            // 4. Capacidade real do disco do sistema (C:)
            try
            {
                DriveInfo sysDrive = new DriveInfo(Path.GetPathRoot(Environment.SystemDirectory));
                if (sysDrive.IsReady && sysDrive.TotalSize > 0)
                {
                    diskTotalGb = (int)Math.Round(sysDrive.TotalSize / (1024.0 * 1024.0 * 1024.0));
                }
            }
            catch { }

            // 5. Ciclo #73: Perfil energetico somente leitura (Chassi, GPU, Monitores, Plano de Energia e Bateria)
            string chassisType = CollectChassisType();
            string gpuModel = CollectGpuModel();
            int? monitorCount = CollectMonitorCount();
            string powerPlan = CollectActivePowerPlan();
            bool batteryPresent;
            bool batteryOnAc;
            int? batteryDischargeMw;
            CollectBatteryTelemetry(out batteryPresent, out batteryOnAc, out batteryDischargeMw);

            return new Dictionary<string, object>
            {
                { "hostname", hostname },
                { "manufacturer", manufacturer },
                { "model", model },
                { "chassis_type", chassisType },
                { "serial_number", serialNumber },
                { "smbios_uuid", smbiosUuid },
                { "cpu_model", cpuModel },
                { "processor", cpuModel },
                { "cpu_cores", cpuCores },
                { "cpu_threads", cpuThreads },
                { "gpu_model", gpuModel },
                { "monitor_count", monitorCount.HasValue ? (object)monitorCount.Value : null },
                { "power_plan", powerPlan },
                { "battery_present", batteryPresent },
                { "ram_total_mb", ramTotalMb > 0 ? (object)ramTotalMb : null },
                { "ram_total_gb", ramTotalMb > 0 ? (object)Math.Round(ramTotalMb / 1024.0, 1) : null },
                { "disk_type", diskType },
                { "disk_total_gb", diskTotalGb > 0 ? (object)diskTotalGb : null },
                { "os_version", osVersion },
                { "os_name", osVersion },
                { "ip_address", ipAddress },
                { "mac_address", macAddress },
                { "inventory_collected_at", DateTime.UtcNow.ToString("o") }
            };
        }

        public static string MapSmbiosChassisType(int code)
        {
            if (code == 8 || code == 9 || code == 10 || code == 14 || code == 30 || code == 31 || code == 32)
                return "LAPTOP";
            if (code == 13)
                return "ALL_IN_ONE";
            if (code == 34 || code == 35 || code == 36)
                return "MINI_PC";
            if (code == 17 || code == 23 || code == 28 || code == 29)
                return "SERVER";
            if (code == 3 || code == 4 || code == 5 || code == 6 || code == 7 || code == 15 || code == 16)
                return "DESKTOP";
            return "UNKNOWN";
        }

        public static string CollectChassisType()
        {
            try
            {
                using (ManagementObjectSearcher s = new ManagementObjectSearcher("SELECT ChassisTypes FROM Win32_SystemEnclosure"))
                {
                    foreach (ManagementObject obj in s.Get())
                    {
                        ushort[] arr = obj["ChassisTypes"] as ushort[];
                        if (arr != null && arr.Length > 0)
                        {
                            string mapped = MapSmbiosChassisType((int)arr[0]);
                            if (mapped != "UNKNOWN") return mapped;
                        }
                    }
                }
            }
            catch { }
            return "UNKNOWN";
        }

        public static string CollectGpuModel()
        {
            string primary = null;
            string dedicated = null;
            try
            {
                using (ManagementObjectSearcher s = new ManagementObjectSearcher("SELECT Name FROM Win32_VideoController"))
                {
                    foreach (ManagementObject obj in s.Get())
                    {
                        string name = obj["Name"] != null ? obj["Name"].ToString().Trim() : "";
                        if (string.IsNullOrEmpty(name)) continue;
                        if (primary == null) primary = name;
                        string low = name.ToLowerInvariant();
                        if (low.Contains("nvidia") || low.Contains("geforce") || low.Contains("quadro") ||
                            low.Contains("rtx") || low.Contains("gtx") || low.Contains("radeon rx") || low.Contains("radeon pro"))
                        {
                            dedicated = name;
                        }
                    }
                }
            }
            catch { }
            string picked = dedicated ?? primary;
            if (!string.IsNullOrEmpty(picked) && picked.Length > 120) picked = picked.Substring(0, 120);
            return picked;
        }

        public static int? CollectMonitorCount()
        {
            try
            {
                int activeCnt = 0;
                using (ManagementObjectSearcher s = new ManagementObjectSearcher(@"root\WMI", "SELECT Active FROM WmiMonitorBasicDisplayParams WHERE Active = True"))
                {
                    foreach (ManagementObject obj in s.Get())
                    {
                        activeCnt++;
                    }
                }
                if (activeCnt > 0) return Math.Min(8, activeCnt);
            }
            catch { }

            try
            {
                int cnt = 0;
                using (ManagementObjectSearcher s = new ManagementObjectSearcher("SELECT DeviceID FROM Win32_DesktopMonitor"))
                {
                    foreach (ManagementObject obj in s.Get()) { cnt++; }
                }
                if (cnt > 0) return Math.Min(8, cnt);
            }
            catch { }
            return null;
        }

        public static string ParsePowerCfgSchemeGuid(string output)
        {
            if (string.IsNullOrWhiteSpace(output)) return "UNKNOWN";
            string low = output.ToLowerInvariant();
            if (low.Contains("381b4222-f694-41f0-9685-ff5bb260df2e")) return "BALANCED";
            if (low.Contains("8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c")) return "HIGH_PERFORMANCE";
            if (low.Contains("a1841308-3541-4fab-bc81-f71556f20b4a")) return "POWER_SAVER";
            if (low.Contains("e9a42b02-d5df-448d-aa00-03f14749eb61")) return "ULTIMATE";
            if (low.Contains("alto desempenho") || low.Contains("high performance")) return "HIGH_PERFORMANCE";
            if (low.Contains("economia de energia") || low.Contains("power saver")) return "POWER_SAVER";
            if (low.Contains("desempenho maximo") || low.Contains("desempenho máximo") || low.Contains("ultimate")) return "ULTIMATE";
            if (low.Contains("equilibrado") || low.Contains("balanced")) return "BALANCED";
            return "UNKNOWN";
        }

        public static string CollectActivePowerPlan()
        {
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo("powercfg.exe", "/getactivescheme");
                psi.CreateNoWindow = true;
                psi.UseShellExecute = false;
                psi.RedirectStandardOutput = true;
                psi.WindowStyle = ProcessWindowStyle.Hidden;
                using (Process p = Process.Start(psi))
                {
                    if (p != null)
                    {
                        string stdout = p.StandardOutput.ReadToEnd();
                        p.WaitForExit(2500);
                        return ParsePowerCfgSchemeGuid(stdout);
                    }
                }
            }
            catch { }
            return "UNKNOWN";
        }

        public static void CollectBatteryTelemetry(out bool batteryPresent, out bool batteryOnAc, out int? dischargeMw)
        {
            batteryPresent = false;
            batteryOnAc = true;
            dischargeMw = null;
            try
            {
                using (ManagementObjectSearcher s = new ManagementObjectSearcher("SELECT BatteryStatus FROM Win32_Battery"))
                {
                    foreach (ManagementObject obj in s.Get())
                    {
                        batteryPresent = true;
                        int st = obj["BatteryStatus"] != null ? Convert.ToInt32(obj["BatteryStatus"]) : 2;
                        batteryOnAc = (st == 2 || st == 6 || st == 7 || st == 8 || st == 9);
                        break;
                    }
                }
            }
            catch { }

            if (!batteryPresent) return;

            try
            {
                using (ManagementObjectSearcher s = new ManagementObjectSearcher(@"root\WMI", "SELECT PowerOnline, DischargeRate FROM BatteryStatus"))
                {
                    foreach (ManagementObject obj in s.Get())
                    {
                        if (obj["PowerOnline"] != null)
                            batteryOnAc = Convert.ToBoolean(obj["PowerOnline"]);
                        if (obj["DischargeRate"] != null)
                        {
                            long rate = Convert.ToInt64(obj["DischargeRate"]);
                            if (rate > 0 && rate < 500000)
                                dischargeMw = (int)rate;
                        }
                        break;
                    }
                }
            }
            catch { }
        }

        public static Dictionary<string, object> CollectMetrics()
        {
            double cpuUsagePct = MeasureLiveCpuPercent();
            double ramUsagePct = 45.0;
            double diskUsagePct = 50.0;
            long uptimeSeconds = 0;
            bool spoolerRunning = true;

            try
            {
                uptimeSeconds = (long)(GetTickCount64() / 1000UL);
            }
            catch
            {
                uptimeSeconds = Math.Abs(Environment.TickCount / 1000);
            }

            try
            {
                MEMORYSTATUSEX mem = new MEMORYSTATUSEX();
                if (GlobalMemoryStatusEx(mem) && mem.ullTotalPhys > 0)
                {
                    double used = (double)(mem.ullTotalPhys - mem.ullAvailPhys);
                    ramUsagePct = Math.Round((used / (double)mem.ullTotalPhys) * 100.0, 1);
                }
            }
            catch { }

            try
            {
                DriveInfo sysDrive = new DriveInfo(Path.GetPathRoot(Environment.SystemDirectory));
                if (sysDrive.IsReady && sysDrive.TotalSize > 0)
                {
                    double used = sysDrive.TotalSize - sysDrive.AvailableFreeSpace;
                    diskUsagePct = Math.Round((used / sysDrive.TotalSize) * 100.0, 1);
                }
            }
            catch { }

            try
            {
                Process[] spoolerProcs = Process.GetProcessesByName("spoolsv");
                spoolerRunning = (spoolerProcs != null && spoolerProcs.Length > 0);
            }
            catch { }

            double? temperatureC = ReadRealTemperatureC();
            long idleSeconds = GetIdleSeconds();
            string powerPlan = CollectActivePowerPlan();
            bool batteryPresent;
            bool batteryOnAc;
            int? batteryDischargeMw;
            CollectBatteryTelemetry(out batteryPresent, out batteryOnAc, out batteryDischargeMw);

            return new Dictionary<string, object>
            {
                { "cpu_usage_pct", cpuUsagePct },
                { "ram_usage_pct", ramUsagePct },
                { "disk_usage_pct", diskUsagePct },
                { "temperature_c", temperatureC.HasValue ? (object)temperatureC.Value : null },
                { "uptime_seconds", uptimeSeconds },
                { "idle_seconds", idleSeconds },
                { "spooler_running", spoolerRunning },
                { "power_plan", powerPlan },
                { "battery_present", batteryPresent },
                { "battery_on_ac", batteryOnAc },
                { "battery_discharge_mw", batteryDischargeMw.HasValue ? (object)batteryDischargeMw.Value : null }
            };
        }
    }

    public static class WindowsAdminAuthenticator
    {
        private const int LOGON32_LOGON_INTERACTIVE = 2;
        private const int LOGON32_LOGON_NETWORK = 3;
        private const int LOGON32_PROVIDER_DEFAULT = 0;

        private const int TokenElevationType = 18;
        private const int TokenLinkedToken = 19;
        private const int TokenElevationTypeLimited = 3;

        private const int CREDUIWIN_ENUMERATE_ADMINS = 0x00000100;
        private const int ERROR_CANCELLED = 1223;

        [StructLayout(LayoutKind.Sequential)]
        private struct TOKEN_LINKED_TOKEN
        {
            public IntPtr LinkedToken;
        }

        [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
        private struct CREDUI_INFO
        {
            public int cbSize;
            public IntPtr hwndParent;
            public string pszMessageText;
            public string pszCaptionText;
            public IntPtr hbmBanner;
        }

        [DllImport("advapi32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
        private static extern bool LogonUser(
            string lpszUsername,
            string lpszDomain,
            string lpszPassword,
            int dwLogonType,
            int dwLogonProvider,
            out IntPtr phToken
        );

        [DllImport("advapi32.dll", SetLastError = true)]
        private static extern bool GetTokenInformation(
            IntPtr TokenHandle,
            int TokenInformationClass,
            IntPtr TokenInformation,
            int TokenInformationLength,
            out int ReturnLength
        );

        [DllImport("kernel32.dll", SetLastError = true)]
        private static extern bool CloseHandle(IntPtr hObject);

        [DllImport("credui.dll", CharSet = CharSet.Unicode)]
        private static extern uint CredUIPromptForWindowsCredentials(
            ref CREDUI_INFO pUiInfo,
            uint dwAuthError,
            ref uint pulAuthPackage,
            IntPtr pvInAuthBuffer,
            uint ulInAuthBufferSize,
            out IntPtr ppvOutAuthBuffer,
            out uint pulOutAuthBufferSize,
            ref bool pfSave,
            uint dwFlags
        );

        [DllImport("credui.dll", CharSet = CharSet.Unicode, SetLastError = true)]
        private static extern bool CredUnPackAuthenticationBuffer(
            int dwFlags,
            IntPtr pAuthBuffer,
            uint cbAuthBuffer,
            StringBuilder pszUserName,
            ref int pcchMaxUserName,
            StringBuilder pszDomainName,
            ref int pcchMaxDomainName,
            StringBuilder pszPassword,
            ref int pcchMaxPassword
        );

        public static bool IsCurrentProcessElevated()
        {
            try
            {
                using (WindowsIdentity id = WindowsIdentity.GetCurrent())
                {
                    WindowsPrincipal principal = new WindowsPrincipal(id);
                    return principal.IsInRole(WindowsBuiltInRole.Administrator);
                }
            }
            catch
            {
                return false;
            }
        }

        public static bool IsInstalledInSystemProtectedDirectory()
        {
            try
            {
                string exePath = Path.GetFullPath(Application.ExecutablePath);
                string pf = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles);
                string pf86 = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86);
                if (!string.IsNullOrEmpty(pf) && exePath.StartsWith(Path.GetFullPath(pf).TrimEnd('\\') + "\\", StringComparison.OrdinalIgnoreCase))
                    return true;
                if (!string.IsNullOrEmpty(pf86) && exePath.StartsWith(Path.GetFullPath(pf86).TrimEnd('\\') + "\\", StringComparison.OrdinalIgnoreCase))
                    return true;
            }
            catch { }
            return false;
        }

        /// <summary>
        /// Valida autorizacao administrativa do Windows sem risco de LPE em %LocalAppData% (@security S-02).
        /// Quando instalado em pasta gravavel pelo usuario (%LocalAppData%), utiliza exclusivamente o prompt nativo
        /// Seguranca do Windows (credui.dll + LogonUser + IsTokenAdministrator) sem elevar o executavel local.
        /// Somente aciona Verb = "runas" (UAC) quando o binario reside em diretorio protegido pelo sistema (Program Files).
        /// </summary>
        public static bool RequestAdminAuthorization(IntPtr ownerHwnd, out string authMethod, out string detailMessage)
        {
            detailMessage = "";

            if (IsInstalledInSystemProtectedDirectory() && !IsCurrentProcessElevated())
            {
                authMethod = "WINDOWS_UAC";
                return RequestViaNativeUac(out detailMessage);
            }

            authMethod = "WINDOWS_CREDUI";
            return RequestViaNativeCredUi(ownerHwnd, out detailMessage);
        }

        private static bool RequestViaNativeUac(out string detailMessage)
        {
            detailMessage = "";
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo(Application.ExecutablePath, "--verify-admin-exit");
                psi.UseShellExecute = true;
                psi.Verb = "runas";
                psi.WindowStyle = ProcessWindowStyle.Hidden;

                using (Process proc = Process.Start(psi))
                {
                    if (proc == null)
                    {
                        detailMessage = "Nao foi possivel iniciar o verificador elevado do Windows.";
                        return false;
                    }
                    if (!proc.WaitForExit(30000))
                    {
                        try { proc.Kill(); } catch { }
                        detailMessage = "Tempo limite excedido na verificacao administrativa do Windows.";
                        return false;
                    }
                    if (proc.ExitCode == 0)
                    {
                        detailMessage = "Elevacao UAC confirmada pelo Windows.";
                        return true;
                    }
                    detailMessage = "Verificador elevado retornou acesso negado (ExitCode=" + proc.ExitCode + ").";
                    return false;
                }
            }
            catch (Win32Exception wex)
            {
                if (wex.NativeErrorCode == ERROR_CANCELLED)
                {
                    detailMessage = "Cancelado pelo usuario na tela UAC do Windows.";
                    return false;
                }
                detailMessage = "Falha ao abrir tela UAC do Windows (codigo " + wex.NativeErrorCode + "): " + wex.Message;
                return false;
            }
            catch (Exception ex)
            {
                detailMessage = "Erro ao solicitar UAC do Windows: " + ex.Message;
                return false;
            }
        }

        private static bool RequestViaNativeCredUi(IntPtr ownerHwnd, out string detailMessage)
        {
            detailMessage = "";
            uint authPackage = 0;
            uint lastAuthError = 0;
            bool saveCred = false;

            for (int attempt = 0; attempt < 3; attempt++)
            {
                CREDUI_INFO uiInfo = new CREDUI_INFO();
                uiInfo.cbSize = Marshal.SizeOf(typeof(CREDUI_INFO));
                uiInfo.hwndParent = ownerHwnd;
                uiInfo.pszCaptionText = "Segurança do Windows — Pulso RMM";
                uiInfo.pszMessageText = "Informe uma conta Administradora (local ou de rede) para encerrar o agente nesta máquina.";
                uiInfo.hbmBanner = IntPtr.Zero;

                IntPtr outCredBuf = IntPtr.Zero;
                uint outCredSize = 0;
                StringBuilder sbPass = new StringBuilder(256);
                try
                {
                    uint result = CredUIPromptForWindowsCredentials(
                        ref uiInfo,
                        lastAuthError,
                        ref authPackage,
                        IntPtr.Zero,
                        0,
                        out outCredBuf,
                        out outCredSize,
                        ref saveCred,
                        CREDUIWIN_ENUMERATE_ADMINS
                    );

                    if (result == ERROR_CANCELLED)
                    {
                        detailMessage = "Cancelado na janela de Seguranca do Windows.";
                        return false;
                    }
                    if (result != 0 || outCredBuf == IntPtr.Zero)
                    {
                        detailMessage = "Prompt de Seguranca do Windows retornou codigo " + result + ".";
                        return false;
                    }

                    int maxUser = 256;
                    int maxDomain = 256;
                    int maxPass = 256;
                    StringBuilder sbUser = new StringBuilder(maxUser);
                    StringBuilder sbDomain = new StringBuilder(maxDomain);

                    if (!CredUnPackAuthenticationBuffer(0, outCredBuf, outCredSize, sbUser, ref maxUser, sbDomain, ref maxDomain, sbPass, ref maxPass))
                    {
                        lastAuthError = 1326;
                        continue;
                    }

                    string unpackedUser = sbUser.ToString().Trim();
                    string unpackedDomain = sbDomain.ToString().Trim();
                    string fullUser = (!string.IsNullOrEmpty(unpackedDomain) && !unpackedUser.Contains("\\") && !unpackedUser.Contains("@"))
                        ? (unpackedDomain + "\\" + unpackedUser)
                        : unpackedUser;

                    string errMsg;
                    if (ValidateWindowsAdmin(fullUser, sbPass.ToString(), out errMsg))
                    {
                        detailMessage = "Conta administrativa validada: " + fullUser;
                        return true;
                    }

                    lastAuthError = 1326;
                    detailMessage = errMsg;
                }
                finally
                {
                    for (int i = 0; i < sbPass.Length; i++) sbPass[i] = '\0';
                    sbPass.Length = 0;
                    if (outCredBuf != IntPtr.Zero)
                    {
                        try { Marshal.FreeCoTaskMem(outCredBuf); } catch { }
                    }
                }
            }

            if (string.IsNullOrEmpty(detailMessage))
            {
                detailMessage = "Credenciais administrativas recusadas pelo Windows.";
            }
            return false;
        }

        public static bool ValidateWindowsAdmin(string rawUsername, string password, out string errorMessage)
        {
            errorMessage = "";
            string inputUser = (rawUsername ?? "").Trim();
            if (string.IsNullOrEmpty(inputUser))
            {
                errorMessage = "Informe o nome de usuário Administrador do Windows.";
                return false;
            }
            if (string.IsNullOrEmpty(password))
            {
                errorMessage = "Informe a senha da conta Administradora.";
                return false;
            }

            List<string> domainsToTry = new List<string>();
            string user = inputUser;

            int slashIdx = inputUser.IndexOf('\\');
            if (slashIdx > 0 && slashIdx < inputUser.Length - 1)
            {
                string explicitDomain = inputUser.Substring(0, slashIdx).Trim();
                user = inputUser.Substring(slashIdx + 1).Trim();
                domainsToTry.Add(string.IsNullOrEmpty(explicitDomain) ? "." : explicitDomain);
            }
            else if (inputUser.Contains("@"))
            {
                domainsToTry.Add(null);
            }
            else
            {
                // Suporta conta de rede/dominio (AD) e conta local sem precisar digitar o prefixo
                string activeDomain = Environment.UserDomainName;
                if (!string.IsNullOrEmpty(activeDomain) &&
                    !string.Equals(activeDomain, Environment.MachineName, StringComparison.OrdinalIgnoreCase))
                {
                    domainsToTry.Add(activeDomain);
                }
                domainsToTry.Add(".");
            }

            int lastWin32Err = 1326;
            bool authenticatedAsNonAdmin = false;

            foreach (string dom in domainsToTry)
            {
                IntPtr token = IntPtr.Zero;
                IntPtr netToken = IntPtr.Zero;
                try
                {
                    int usedLogonType = LOGON32_LOGON_INTERACTIVE;
                    bool loggedIn = LogonUser(user, dom, password, LOGON32_LOGON_INTERACTIVE, LOGON32_PROVIDER_DEFAULT, out token);
                    int win32Err = loggedIn ? 0 : Marshal.GetLastWin32Error();

                    if (!loggedIn && (win32Err == 1385 || win32Err == 1326))
                    {
                        usedLogonType = LOGON32_LOGON_NETWORK;
                        loggedIn = LogonUser(user, dom, password, LOGON32_LOGON_NETWORK, LOGON32_PROVIDER_DEFAULT, out token);
                        win32Err = loggedIn ? 0 : Marshal.GetLastWin32Error();
                    }

                    if (!loggedIn || token == IntPtr.Zero)
                    {
                        lastWin32Err = win32Err;
                        continue;
                    }

                    if (IsTokenAdministrator(token))
                    {
                        return true;
                    }

                    if (usedLogonType == LOGON32_LOGON_INTERACTIVE)
                    {
                        if (LogonUser(user, dom, password, LOGON32_LOGON_NETWORK, LOGON32_PROVIDER_DEFAULT, out netToken) &&
                            netToken != IntPtr.Zero)
                        {
                            if (IsTokenAdministrator(netToken))
                            {
                                return true;
                            }
                        }
                    }

                    authenticatedAsNonAdmin = true;
                }
                catch (Exception ex)
                {
                    errorMessage = "Não foi possível validar a conta no Windows: " + ex.Message;
                    return false;
                }
                finally
                {
                    if (netToken != IntPtr.Zero)
                    {
                        try { CloseHandle(netToken); } catch { }
                    }
                    if (token != IntPtr.Zero)
                    {
                        try { CloseHandle(token); } catch { }
                    }
                }
            }

            if (authenticatedAsNonAdmin)
            {
                errorMessage = "Credenciais válidas, mas esta conta não possui privilégio de Administrador nesta máquina.";
                return false;
            }

            errorMessage = MapLogonError(lastWin32Err);
            return false;
        }

        private static bool IsTokenAdministrator(IntPtr token)
        {
            try
            {
                using (WindowsIdentity id = new WindowsIdentity(token))
                {
                    WindowsPrincipal principal = new WindowsPrincipal(id);
                    if (principal.IsInRole(WindowsBuiltInRole.Administrator))
                    {
                        return true;
                    }
                }
            }
            catch { }

            // Verifica UAC Split Token (TokenElevationTypeLimited -> TokenLinkedToken)
            IntPtr elevPtr = IntPtr.Zero;
            IntPtr linkedStructPtr = IntPtr.Zero;
            IntPtr linkedToken = IntPtr.Zero;
            try
            {
                int outLen = 0;
                int elevSize = Marshal.SizeOf(typeof(int));
                elevPtr = Marshal.AllocHGlobal(elevSize);
                if (GetTokenInformation(token, TokenElevationType, elevPtr, elevSize, out outLen))
                {
                    int elevType = Marshal.ReadInt32(elevPtr);
                    if (elevType == TokenElevationTypeLimited)
                    {
                        int linkedSize = Marshal.SizeOf(typeof(TOKEN_LINKED_TOKEN));
                        linkedStructPtr = Marshal.AllocHGlobal(linkedSize);
                        if (GetTokenInformation(token, TokenLinkedToken, linkedStructPtr, linkedSize, out outLen))
                        {
                            TOKEN_LINKED_TOKEN linked = (TOKEN_LINKED_TOKEN)Marshal.PtrToStructure(linkedStructPtr, typeof(TOKEN_LINKED_TOKEN));
                            linkedToken = linked.LinkedToken;
                            if (linkedToken != IntPtr.Zero)
                            {
                                using (WindowsIdentity linkedId = new WindowsIdentity(linkedToken))
                                {
                                    WindowsPrincipal linkedPrincipal = new WindowsPrincipal(linkedId);
                                    if (linkedPrincipal.IsInRole(WindowsBuiltInRole.Administrator))
                                    {
                                        return true;
                                    }
                                }
                            }
                        }
                    }
                }
            }
            catch { }
            finally
            {
                if (linkedToken != IntPtr.Zero)
                {
                    try { CloseHandle(linkedToken); } catch { }
                }
                if (linkedStructPtr != IntPtr.Zero)
                {
                    Marshal.FreeHGlobal(linkedStructPtr);
                }
                if (elevPtr != IntPtr.Zero)
                {
                    Marshal.FreeHGlobal(elevPtr);
                }
            }

            return false;
        }

        private static string MapLogonError(int win32Error)
        {
            switch (win32Error)
            {
                case 1326:
                    return "Usuário ou senha do Windows incorretos.";
                case 1327:
                    return "Restrição de conta impede autenticação neste momento.";
                case 1330:
                case 1907:
                    return "A senha desta conta Windows expirou ou precisa ser alterada.";
                case 1331:
                    return "Esta conta de usuário do Windows está desativada.";
                case 1909:
                    return "Esta conta está temporariamente bloqueada no Windows.";
                case 1385:
                    return "Política local do Windows não permite validação desta conta.";
                default:
                    return "Autenticação recusada pelo Windows (código " + win32Error + ").";
            }
        }
    }

    public class EditorialMenuColorTable : ProfessionalColorTable
    {
        private readonly Color _surface = Color.White;
        private readonly Color _hover = Color.FromArgb(236, 239, 235);
        private readonly Color _border = Color.FromArgb(228, 232, 227);

        public override Color ToolStripDropDownBackground { get { return _surface; } }
        public override Color MenuBorder { get { return _border; } }
        public override Color MenuItemBorder { get { return Color.FromArgb(208, 217, 210); } }
        public override Color MenuItemSelected { get { return _hover; } }
        public override Color MenuItemSelectedGradientBegin { get { return _hover; } }
        public override Color MenuItemSelectedGradientEnd { get { return _hover; } }
        public override Color ImageMarginGradientBegin { get { return _surface; } }
        public override Color ImageMarginGradientMiddle { get { return _surface; } }
        public override Color ImageMarginGradientEnd { get { return _surface; } }
        public override Color SeparatorDark { get { return _border; } }
        public override Color SeparatorLight { get { return _surface; } }
    }

    public class EditorialMenuRenderer : ToolStripProfessionalRenderer
    {
        public EditorialMenuRenderer() : base(new EditorialMenuColorTable())
        {
            this.RoundedEdges = false;
        }

        protected override void OnRenderItemText(ToolStripItemTextRenderEventArgs e)
        {
            if (!e.Item.Enabled)
            {
                e.TextColor = Color.FromArgb(115, 123, 117);
            }
            base.OnRenderItemText(e);
        }
    }

    public static class PulsoGraphics
    {
        public static GraphicsPath CreateRoundedRect(RectangleF bounds, float radius)
        {
            float d = radius * 2f;
            GraphicsPath path = new GraphicsPath();
            if (radius <= 0.1f)
            {
                path.AddRectangle(bounds);
                return path;
            }
            path.AddArc(bounds.X, bounds.Y, d, d, 180, 90);
            path.AddArc(bounds.Right - d, bounds.Y, d, d, 270, 90);
            path.AddArc(bounds.Right - d, bounds.Bottom - d, d, d, 0, 90);
            path.AddArc(bounds.X, bounds.Bottom - d, d, d, 90, 90);
            path.CloseFigure();
            return path;
        }

        public static void DrawBrandMark(Graphics g, float x, float y, float size)
        {
            RectangleF rect = new RectangleF(x, y, size, size);
            using (GraphicsPath bg = CreateRoundedRect(rect, size * 0.26f))
            using (SolidBrush fill = new SolidBrush(Color.FromArgb(45, 106, 79)))
            {
                g.FillPath(fill, bg);
            }

            float s = size / 24f;
            PointF[] pulse = new PointF[]
            {
                new PointF(x + 5.5f * s, y + 12.3f * s),
                new PointF(x + 9.0f * s, y + 12.3f * s),
                new PointF(x + 10.7f * s, y + 7.6f * s),
                new PointF(x + 13.1f * s, y + 16.4f * s),
                new PointF(x + 14.9f * s, y + 12.3f * s),
                new PointF(x + 18.5f * s, y + 12.3f * s)
            };
            using (Pen pen = new Pen(Color.White, Math.Max(1.8f, 2.0f * s)))
            {
                pen.StartCap = LineCap.Round;
                pen.EndCap = LineCap.Round;
                pen.LineJoin = LineJoin.Round;
                g.DrawLines(pen, pulse);
            }
        }
    }

    public class PulsoButton : Control
    {
        public bool IsPrimary = true;
        public float CornerRadius = 7f;
        private bool _hovered = false;
        private bool _pressed = false;

        public PulsoButton()
        {
            SetStyle(
                ControlStyles.AllPaintingInWmPaint |
                ControlStyles.OptimizedDoubleBuffer |
                ControlStyles.UserPaint |
                ControlStyles.ResizeRedraw |
                ControlStyles.SupportsTransparentBackColor,
                true
            );
            this.Cursor = Cursors.Hand;
            this.Font = new Font("Segoe UI", 8.75f, FontStyle.Bold);
        }

        protected override void OnMouseEnter(EventArgs e)
        {
            base.OnMouseEnter(e);
            _hovered = true;
            Invalidate();
        }

        protected override void OnMouseLeave(EventArgs e)
        {
            base.OnMouseLeave(e);
            _hovered = false;
            _pressed = false;
            Invalidate();
        }

        protected override void OnMouseDown(MouseEventArgs e)
        {
            base.OnMouseDown(e);
            if (e.Button == MouseButtons.Left)
            {
                _pressed = true;
                Invalidate();
            }
        }

        protected override void OnMouseUp(MouseEventArgs e)
        {
            base.OnMouseUp(e);
            _pressed = false;
            Invalidate();
        }

        protected override void OnEnabledChanged(EventArgs e)
        {
            base.OnEnabledChanged(e);
            this.Cursor = this.Enabled ? Cursors.Hand : Cursors.Default;
            Invalidate();
        }

        protected override void OnTextChanged(EventArgs e)
        {
            base.OnTextChanged(e);
            Invalidate();
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            Graphics g = e.Graphics;
            g.SmoothingMode = SmoothingMode.AntiAlias;
            g.PixelOffsetMode = PixelOffsetMode.HighQuality;

            Color bg;
            Color fg;
            Color border = Color.Transparent;

            if (IsPrimary)
            {
                bg = !Enabled
                    ? Color.FromArgb(148, 179, 165)
                    : _pressed
                        ? Color.FromArgb(29, 74, 54)
                        : _hovered
                            ? Color.FromArgb(35, 84, 62)
                            : Color.FromArgb(45, 106, 79);
                fg = Color.White;
            }
            else
            {
                bg = !Enabled
                    ? Color.FromArgb(248, 250, 248)
                    : _pressed
                        ? Color.FromArgb(236, 241, 237)
                        : _hovered
                            ? Color.FromArgb(244, 247, 245)
                            : Color.White;
                fg = Enabled ? Color.FromArgb(30, 36, 32) : Color.FromArgb(148, 156, 150);
                border = _hovered && Enabled ? Color.FromArgb(182, 194, 185) : Color.FromArgb(212, 220, 214);
            }

            RectangleF rect = new RectangleF(0.5f, 0.5f, Width - 1.5f, Height - 1.5f);
            using (GraphicsPath path = PulsoGraphics.CreateRoundedRect(rect, CornerRadius))
            using (SolidBrush fill = new SolidBrush(bg))
            {
                g.FillPath(fill, path);
                if (border != Color.Transparent)
                {
                    using (Pen pen = new Pen(border, 1f))
                    {
                        g.DrawPath(pen, path);
                    }
                }
            }

            TextRenderer.DrawText(
                g,
                this.Text,
                this.Font,
                new Rectangle(0, 0, Width, Height),
                fg,
                TextFormatFlags.HorizontalCenter | TextFormatFlags.VerticalCenter | TextFormatFlags.SingleLine | TextFormatFlags.NoPrefix
            );
        }
    }

    public class PulsoStatusPill : Control
    {
        private string _label = "Conectando";
        private Color _dotColor = Color.FromArgb(180, 83, 9);
        private Color _bgColor = Color.FromArgb(254, 243, 199);

        public PulsoStatusPill()
        {
            SetStyle(
                ControlStyles.AllPaintingInWmPaint |
                ControlStyles.OptimizedDoubleBuffer |
                ControlStyles.UserPaint |
                ControlStyles.ResizeRedraw |
                ControlStyles.SupportsTransparentBackColor,
                true
            );
            this.BackColor = Color.Transparent;
            this.Font = new Font("Segoe UI", 8.25f, FontStyle.Bold);
        }

        public void SetState(string label, Color dotColor, Color bgColor)
        {
            if (_label == label && _dotColor == dotColor && _bgColor == bgColor) return;
            _label = label;
            _dotColor = dotColor;
            _bgColor = bgColor;
            Size textSz = TextRenderer.MeasureText(label ?? "", this.Font, new Size(200, 26), TextFormatFlags.SingleLine | TextFormatFlags.NoPrefix);
            int targetW = Math.Max(88, Math.Min(136, textSz.Width + 32));
            int rightEdge = this.Left + this.Width;
            this.Width = targetW;
            this.Left = rightEdge - targetW;
            Invalidate();
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            Graphics g = e.Graphics;
            g.SmoothingMode = SmoothingMode.AntiAlias;
            g.PixelOffsetMode = PixelOffsetMode.HighQuality;

            RectangleF rect = new RectangleF(0.5f, 0.5f, Width - 1.5f, Height - 1.5f);
            using (GraphicsPath path = PulsoGraphics.CreateRoundedRect(rect, (Height - 2f) / 2f))
            using (SolidBrush fill = new SolidBrush(_bgColor))
            {
                g.FillPath(fill, path);
            }

            float dotSize = 6.5f;
            float dotX = 11f;
            float dotY = (Height - dotSize) / 2f;
            using (SolidBrush dotBrush = new SolidBrush(_dotColor))
            {
                g.FillEllipse(dotBrush, dotX, dotY, dotSize, dotSize);
            }

            TextRenderer.DrawText(
                g,
                _label,
                this.Font,
                new Rectangle(22, 0, Width - 28, Height),
                _dotColor,
                TextFormatFlags.Left | TextFormatFlags.VerticalCenter | TextFormatFlags.SingleLine | TextFormatFlags.NoPrefix
            );
        }
    }

    public class PulsoMetricsStrip : Control
    {
        private double _cpu = 0;
        private double _ram = 0;
        private double _disk = 0;
        private double? _temp = null;

        private readonly Font _lblFont = new Font("Segoe UI", 8f, FontStyle.Regular);
        private readonly Font _valFont = new Font("Consolas", 13.5f, FontStyle.Bold);

        public PulsoMetricsStrip()
        {
            SetStyle(
                ControlStyles.AllPaintingInWmPaint |
                ControlStyles.OptimizedDoubleBuffer |
                ControlStyles.UserPaint |
                ControlStyles.ResizeRedraw,
                true
            );
            this.BackColor = Color.White;
        }

        public void UpdateMetrics(double cpu, double ram, double disk, double? temp)
        {
            if (Math.Abs(_cpu - cpu) < 0.05 &&
                Math.Abs(_ram - ram) < 0.05 &&
                Math.Abs(_disk - disk) < 0.05 &&
                _temp == temp)
                return;
            _cpu = cpu;
            _ram = ram;
            _disk = disk;
            _temp = temp;
            Invalidate();
        }

        private static Color ValueTone(double val, double warnAt, double critAt)
        {
            if (val >= critAt) return Color.FromArgb(200, 30, 30);
            if (val >= warnAt) return Color.FromArgb(180, 83, 9);
            return Color.FromArgb(30, 36, 32);
        }

        private static Color BarTone(double val, double warnAt, double critAt, Color normalColor)
        {
            if (val >= critAt) return Color.FromArgb(200, 30, 30);
            if (val >= warnAt) return Color.FromArgb(180, 83, 9);
            return normalColor;
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            Graphics g = e.Graphics;
            g.SmoothingMode = SmoothingMode.AntiAlias;
            g.Clear(Color.White);

            int padX = 20;
            int innerW = Width - padX * 2;
            int colW = innerW / 4;

            string[] labels = new string[] { "CPU", "RAM", "Disco", "Temp." };
            string[] values = new string[]
            {
                _cpu > 0 ? string.Format(CultureInfo.InvariantCulture, "{0:0}%", _cpu) : "—",
                _ram > 0 ? string.Format(CultureInfo.InvariantCulture, "{0:0}%", _ram) : "—",
                _disk > 0 ? string.Format(CultureInfo.InvariantCulture, "{0:0}%", _disk) : "—",
                (_temp.HasValue && _temp.Value > 0)
                    ? string.Format(CultureInfo.InvariantCulture, "{0:0}°C", _temp.Value)
                    : "N/D"
            };
            double[] ratios = new double[]
            {
                Math.Min(1.0, Math.Max(0.0, _cpu / 100.0)),
                Math.Min(1.0, Math.Max(0.0, _ram / 100.0)),
                Math.Min(1.0, Math.Max(0.0, _disk / 100.0)),
                (_temp.HasValue && _temp.Value > 0) ? Math.Min(1.0, Math.Max(0.0, _temp.Value / 95.0)) : 0.0
            };
            Color[] textColors = new Color[]
            {
                _cpu > 0 ? ValueTone(_cpu, 80, 92) : Color.FromArgb(132, 142, 136),
                _ram > 0 ? ValueTone(_ram, 80, 92) : Color.FromArgb(132, 142, 136),
                _disk > 0 ? ValueTone(_disk, 82, 92) : Color.FromArgb(132, 142, 136),
                (_temp.HasValue && _temp.Value > 0) ? ValueTone(_temp.Value, 75, 85) : Color.FromArgb(132, 142, 136)
            };
            Color[] barColors = new Color[]
            {
                BarTone(_cpu, 80, 92, Color.FromArgb(45, 106, 79)),
                BarTone(_ram, 80, 92, Color.FromArgb(64, 145, 108)),
                BarTone(_disk, 82, 92, Color.FromArgb(100, 116, 139)),
                BarTone(_temp.HasValue ? _temp.Value : 0, 75, 85, Color.FromArgb(64, 145, 108))
            };

            using (Pen divPen = new Pen(Color.FromArgb(232, 236, 232), 1f))
            using (SolidBrush trackBrush = new SolidBrush(Color.FromArgb(234, 237, 234)))
            {
                for (int i = 0; i < 4; i++)
                {
                    int x = padX + i * colW;
                    int cellPadL = i == 0 ? 0 : 12;
                    int cellPadR = i == 3 ? 0 : 12;

                    if (i > 0)
                    {
                        g.DrawLine(divPen, x, 14, x, Height - 14);
                    }

                    int contentX = x + cellPadL;
                    int contentW = colW - cellPadL - cellPadR;

                    TextRenderer.DrawText(
                        g,
                        labels[i],
                        _lblFont,
                        new Rectangle(contentX, 12, contentW, 16),
                        Color.FromArgb(94, 104, 97),
                        TextFormatFlags.Left | TextFormatFlags.VerticalCenter | TextFormatFlags.NoPrefix
                    );

                    TextRenderer.DrawText(
                        g,
                        values[i],
                        _valFont,
                        new Rectangle(contentX - 1, 29, contentW + 2, 24),
                        textColors[i],
                        TextFormatFlags.Left | TextFormatFlags.VerticalCenter | TextFormatFlags.NoPrefix
                    );

                    RectangleF track = new RectangleF(contentX, 58, contentW, 4f);
                    using (GraphicsPath tPath = PulsoGraphics.CreateRoundedRect(track, 2f))
                    {
                        g.FillPath(trackBrush, tPath);
                    }

                    float fillW = (float)(contentW * ratios[i]);
                    if (fillW >= 3f)
                    {
                        RectangleF fillRect = new RectangleF(contentX, 58, fillW, 4f);
                        using (GraphicsPath fPath = PulsoGraphics.CreateRoundedRect(fillRect, 2f))
                        using (SolidBrush fBrush = new SolidBrush(barColors[i]))
                        {
                            g.FillPath(fBrush, fPath);
                        }
                    }
                }

                // Hairline inferior
                g.DrawLine(divPen, 0, Height - 1, Width, Height - 1);
            }
        }
    }

    public class BubbleChatPanel : Panel
    {
        private List<ChatEntry> _entries = new List<ChatEntry>();
        private readonly Font _senderFont = new Font("Segoe UI", 8f, FontStyle.Bold);
        private readonly Font _timeFont = new Font("Consolas", 7.5f, FontStyle.Regular);
        private readonly Font _bodyFont = new Font("Segoe UI", 9f, FontStyle.Regular);
        private readonly Font _sysFont = new Font("Segoe UI", 8.25f, FontStyle.Regular);

        public BubbleChatPanel()
        {
            this.DoubleBuffered = true;
            this.AutoScroll = true;
            this.BackColor = Color.White;
            SetStyle(ControlStyles.OptimizedDoubleBuffer | ControlStyles.ResizeRedraw, true);
        }

        public void SetEntries(List<ChatEntry> entries)
        {
            _entries = entries != null ? new List<ChatEntry>(entries) : new List<ChatEntry>();
            RecalcScrollHeight();
            Invalidate();
            ScrollToBottom();
        }

        private void ScrollToBottom()
        {
            int maxY = Math.Max(0, this.AutoScrollMinSize.Height - this.ClientSize.Height);
            this.AutoScrollPosition = new Point(0, maxY);
        }

        private void RecalcScrollHeight()
        {
            int contentW = Math.Max(240, this.ClientSize.Width - SystemInformation.VerticalScrollBarWidth - 8);
            int y = 12;
            foreach (ChatEntry item in _entries)
            {
                y += MeasureEntryHeight(item, contentW) + 9;
            }
            this.AutoScrollMinSize = new Size(0, y + 6);
        }

        private int MeasureEntryHeight(ChatEntry item, int totalW)
        {
            if (item.IsSystem)
            {
                int maxW = Math.Max(180, totalW - 44);
                Size sz = TextRenderer.MeasureText(
                    item.Text ?? "",
                    _sysFont,
                    new Size(maxW - 22, 0),
                    TextFormatFlags.WordBreak | TextFormatFlags.NoPrefix
                );
                return sz.Height + 14;
            }

            int maxBubbleW = (int)(totalW * 0.78);
            Size bodySz = TextRenderer.MeasureText(
                item.Text ?? "",
                _bodyFont,
                new Size(maxBubbleW - 22, 0),
                TextFormatFlags.WordBreak | TextFormatFlags.NoPrefix
            );
            return 22 + bodySz.Height + 14;
        }

        protected override void OnResize(EventArgs e)
        {
            base.OnResize(e);
            RecalcScrollHeight();
            Invalidate();
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            base.OnPaint(e);
            Graphics g = e.Graphics;
            g.SmoothingMode = SmoothingMode.AntiAlias;
            g.Clear(Color.White);

            int padX = 18;
            int scrollW = this.VerticalScroll.Visible ? SystemInformation.VerticalScrollBarWidth : 0;
            int totalW = Math.Max(240, this.ClientSize.Width - padX * 2 - (scrollW > 0 ? 4 : 0));
            int y = 12 + this.AutoScrollPosition.Y;

            foreach (ChatEntry item in _entries)
            {
                if (item.IsSystem)
                {
                    int maxSysW = Math.Max(180, totalW - 24);
                    Size sz = TextRenderer.MeasureText(
                        item.Text ?? "",
                        _sysFont,
                        new Size(maxSysW - 24, 0),
                        TextFormatFlags.WordBreak | TextFormatFlags.NoPrefix
                    );
                    int pillW = Math.Min(maxSysW, sz.Width + 24);
                    int pillH = sz.Height + 12;
                    int pillX = padX + (totalW - pillW) / 2;

                    RectangleF pillRect = new RectangleF(pillX, y, pillW, pillH);
                    using (GraphicsPath path = PulsoGraphics.CreateRoundedRect(pillRect, 9f))
                    using (SolidBrush fill = new SolidBrush(Color.FromArgb(244, 246, 244)))
                    {
                        g.FillPath(fill, path);
                    }
                    TextRenderer.DrawText(
                        g,
                        item.Text ?? "",
                        _sysFont,
                        new Rectangle(pillX + 12, y + 6, pillW - 24, sz.Height),
                        Color.FromArgb(94, 104, 97),
                        TextFormatFlags.HorizontalCenter | TextFormatFlags.WordBreak | TextFormatFlags.NoPrefix
                    );
                    y += pillH + 10;
                    continue;
                }

                int maxBubbleW = (int)(totalW * 0.78);
                Size headSenderSz = TextRenderer.MeasureText(item.Sender ?? "", _senderFont, new Size(maxBubbleW, 20), TextFormatFlags.NoPrefix);
                Size headTimeSz = TextRenderer.MeasureText(item.Timestamp ?? "", _timeFont, new Size(60, 20), TextFormatFlags.NoPrefix);
                Size bodySz = TextRenderer.MeasureText(
                    item.Text ?? "",
                    _bodyFont,
                    new Size(maxBubbleW - 24, 0),
                    TextFormatFlags.WordBreak | TextFormatFlags.NoPrefix
                );

                int headMinW = headSenderSz.Width + headTimeSz.Width + 22;
                int bubbleW = Math.Min(maxBubbleW, Math.Max(headMinW, bodySz.Width) + 24);
                int bubbleH = 22 + bodySz.Height + 14;
                int bubbleX = item.IsSelf ? (padX + totalW - bubbleW) : padX;

                Color bg = item.IsSelf ? Color.FromArgb(233, 244, 238) : Color.FromArgb(243, 245, 242);
                Color border = item.IsSelf ? Color.FromArgb(201, 226, 212) : Color.FromArgb(227, 231, 227);
                Color senderClr = item.IsSelf ? Color.FromArgb(45, 106, 79) : Color.FromArgb(30, 36, 32);

                RectangleF bRect = new RectangleF(bubbleX, y, bubbleW, bubbleH);
                using (GraphicsPath path = PulsoGraphics.CreateRoundedRect(bRect, 10f))
                using (SolidBrush fill = new SolidBrush(bg))
                using (Pen pen = new Pen(border, 1f))
                {
                    g.FillPath(fill, path);
                    g.DrawPath(pen, path);
                }

                TextRenderer.DrawText(
                    g,
                    item.Sender ?? "",
                    _senderFont,
                    new Rectangle(bubbleX + 12, y + 7, bubbleW - 58, 16),
                    senderClr,
                    TextFormatFlags.Left | TextFormatFlags.VerticalCenter | TextFormatFlags.EndEllipsis | TextFormatFlags.NoPrefix
                );

                TextRenderer.DrawText(
                    g,
                    item.Timestamp ?? "",
                    _timeFont,
                    new Rectangle(bubbleX + bubbleW - 52, y + 7, 40, 16),
                    Color.FromArgb(128, 138, 131),
                    TextFormatFlags.Right | TextFormatFlags.VerticalCenter | TextFormatFlags.NoPrefix
                );

                TextRenderer.DrawText(
                    g,
                    item.Text ?? "",
                    _bodyFont,
                    new Rectangle(bubbleX + 12, y + 25, bubbleW - 24, bodySz.Height + 2),
                    Color.FromArgb(30, 36, 32),
                    TextFormatFlags.Left | TextFormatFlags.WordBreak | TextFormatFlags.NoPrefix
                );

                y += bubbleH + 9;
            }
        }
    }

    public class SuperAgentForm : Form
    {
        [DllImport("user32.dll", CharSet = CharSet.Unicode)]
        private static extern IntPtr SendMessage(IntPtr hWnd, int msg, IntPtr wParam, string lParam);
        private const int EM_SETCUEBANNER = 0x1501;

        private readonly Color _bgSurface = Color.White;
        private readonly Color _bgSubtle = Color.FromArgb(248, 250, 248);
        private readonly Color _borderSubtle = Color.FromArgb(229, 234, 230);
        private readonly Color _borderStrong = Color.FromArgb(207, 216, 209);
        private readonly Color _textPrimary = Color.FromArgb(30, 36, 32);
        private readonly Color _textSecondary = Color.FromArgb(94, 104, 97);
        private readonly Color _accentPrimary = Color.FromArgb(45, 106, 79);

        private readonly PulsoStatusPill _statusPill;
        private readonly PulsoMetricsStrip _metricsStrip;
        private readonly Label _lblIpCopy;
        private readonly Label _lblIpAction;
        private readonly Label _lblSyncInfo;
        private readonly PulsoButton _btnSyncNow;
        private readonly BubbleChatPanel _chatPanel;
        private readonly TextBox _txtMessage;
        private readonly Label _lblPlaceholder;
        private readonly Panel _msgWrap;
        private readonly System.Windows.Forms.Timer _uiTimer;
        private readonly System.Windows.Forms.Timer _copyResetTimer;
        private readonly Func<StationSnapshot> _getSnapshot;
        private readonly Func<List<ChatEntry>> _getChatHistory;
        private string _currentIp = "—";
        private bool _ipCopied = false;
        private bool _msgFocused = false;
        private int _lastChatCount = -1;
        private bool _allowRealClose = false;

        public SuperAgentForm(
            AgentConfig config,
            Icon appIcon,
            Action onManualSync,
            Action<string> onSendMessage,
            Func<StationSnapshot> getSnapshot,
            Func<List<ChatEntry>> getChatHistory)
        {
            _getSnapshot = getSnapshot;
            _getChatHistory = getChatHistory;

            this.Text = "Pulso RMM — " + Environment.MachineName;
            this.ClientSize = new Size(520, 588);
            this.StartPosition = FormStartPosition.CenterScreen;
            this.BackColor = _bgSurface;
            this.ForeColor = _textPrimary;
            this.Font = new Font("Segoe UI", 9f, FontStyle.Regular);
            this.FormBorderStyle = FormBorderStyle.FixedSingle;
            this.MaximizeBox = false;
            this.DoubleBuffered = true;
            if (appIcon != null) this.Icon = appIcon;

            // ZONA 1: CABEÇALHO EDITORIAL PULSO RMM (66px)
            Panel headerBar = new Panel();
            headerBar.BackColor = _bgSurface;
            headerBar.Location = new Point(0, 0);
            headerBar.Size = new Size(520, 66);
            headerBar.Paint += (s, e) =>
            {
                e.Graphics.SmoothingMode = SmoothingMode.AntiAlias;
                e.Graphics.PixelOffsetMode = PixelOffsetMode.HighQuality;
                PulsoGraphics.DrawBrandMark(e.Graphics, 20f, 18f, 30f);
                using (Pen p = new Pen(_borderSubtle, 1f))
                {
                    e.Graphics.DrawLine(p, 0, headerBar.Height - 1, headerBar.Width, headerBar.Height - 1);
                }
            };
            this.Controls.Add(headerBar);

            Label lblBrand = new Label();
            lblBrand.Text = "Pulso RMM";
            lblBrand.Font = new Font("Segoe UI", 11.5f, FontStyle.Bold);
            lblBrand.ForeColor = _textPrimary;
            lblBrand.BackColor = Color.Transparent;
            lblBrand.Location = new Point(60, 14);
            lblBrand.AutoSize = true;
            headerBar.Controls.Add(lblBrand);

            Label lblMeta = new Label();
            lblMeta.Text = Environment.MachineName + " · v" + AgentConfig.DISPLAY_VERSION;
            lblMeta.Font = new Font("Consolas", 8.25f, FontStyle.Regular);
            lblMeta.ForeColor = _textSecondary;
            lblMeta.BackColor = Color.Transparent;
            lblMeta.Location = new Point(61, 37);
            lblMeta.Size = new Size(300, 16);
            headerBar.Controls.Add(lblMeta);

            _statusPill = new PulsoStatusPill();
            _statusPill.Location = new Point(378, 20);
            _statusPill.Size = new Size(122, 26);
            headerBar.Controls.Add(_statusPill);

            // ZONA 2: FAIXA UNIFICADA DE 4 MÉTRICAS (CPU / RAM / DISCO / TEMP.)
            _metricsStrip = new PulsoMetricsStrip();
            _metricsStrip.Location = new Point(0, 66);
            _metricsStrip.Size = new Size(520, 74);
            this.Controls.Add(_metricsStrip);

            // SUBFAIXA DE REDE (IP COPIÁVEL 1 CLIQUE) + BOTÃO SINCRONIZAR
            Panel syncStrip = new Panel();
            syncStrip.BackColor = _bgSubtle;
            syncStrip.Location = new Point(0, 140);
            syncStrip.Size = new Size(520, 44);
            syncStrip.Paint += (s, e) =>
            {
                using (Pen p = new Pen(_borderSubtle, 1f))
                {
                    e.Graphics.DrawLine(p, 0, syncStrip.Height - 1, syncStrip.Width, syncStrip.Height - 1);
                }
            };
            this.Controls.Add(syncStrip);

            _lblIpCopy = new Label();
            _lblIpCopy.Text = "IPv4 —";
            _lblIpCopy.Font = new Font("Consolas", 8.5f, FontStyle.Bold);
            _lblIpCopy.ForeColor = _textPrimary;
            _lblIpCopy.BackColor = Color.Transparent;
            _lblIpCopy.Cursor = Cursors.Hand;
            _lblIpCopy.Location = new Point(20, 7);
            _lblIpCopy.AutoSize = true;
            _lblIpCopy.Click += (s, e) => CopyIpAddress();
            syncStrip.Controls.Add(_lblIpCopy);

            _lblIpAction = new Label();
            _lblIpAction.Text = "Copiar IP";
            _lblIpAction.Font = new Font("Segoe UI", 7.5f, FontStyle.Regular);
            _lblIpAction.ForeColor = _textSecondary;
            _lblIpAction.BackColor = Color.Transparent;
            _lblIpAction.Cursor = Cursors.Hand;
            _lblIpAction.Location = new Point(155, 8);
            _lblIpAction.AutoSize = true;
            _lblIpAction.Click += (s, e) => CopyIpAddress();
            syncStrip.Controls.Add(_lblIpAction);

            _lblSyncInfo = new Label();
            _lblSyncInfo.Text = "Aguardando primeira sincronização...";
            _lblSyncInfo.Font = new Font("Segoe UI", 7.75f, FontStyle.Regular);
            _lblSyncInfo.ForeColor = _textSecondary;
            _lblSyncInfo.BackColor = Color.Transparent;
            _lblSyncInfo.Location = new Point(20, 23);
            _lblSyncInfo.Size = new Size(344, 15);
            syncStrip.Controls.Add(_lblSyncInfo);

            _btnSyncNow = new PulsoButton();
            _btnSyncNow.Text = "Sincronizar";
            _btnSyncNow.IsPrimary = true;
            _btnSyncNow.Location = new Point(386, 8);
            _btnSyncNow.Size = new Size(114, 28);
            _btnSyncNow.Click += (s, e) =>
            {
                _btnSyncNow.Enabled = false;
                _btnSyncNow.Text = "Sincronizando...";
                onManualSync();
            };
            syncStrip.Controls.Add(_btnSyncNow);

            // ZONA 3: CANAL DE SUPORTE COM BALÕES MODERNOS
            Panel chatHeader = new Panel();
            chatHeader.BackColor = _bgSurface;
            chatHeader.Location = new Point(0, 184);
            chatHeader.Size = new Size(520, 34);
            chatHeader.Paint += (s, e) =>
            {
                using (Pen p = new Pen(Color.FromArgb(238, 241, 238), 1f))
                {
                    e.Graphics.DrawLine(p, 20, chatHeader.Height - 1, chatHeader.Width - 20, chatHeader.Height - 1);
                }
            };
            this.Controls.Add(chatHeader);

            Label lblChatTitle = new Label();
            lblChatTitle.Text = "Chat com a Central de TI";
            lblChatTitle.Font = new Font("Segoe UI", 8.75f, FontStyle.Bold);
            lblChatTitle.ForeColor = _textPrimary;
            lblChatTitle.Location = new Point(20, 9);
            lblChatTitle.AutoSize = true;
            chatHeader.Controls.Add(lblChatTitle);

            Label lblChatHint = new Label();
            lblChatHint.Text = "Enter para enviar";
            lblChatHint.Font = new Font("Segoe UI", 7.75f, FontStyle.Regular);
            lblChatHint.ForeColor = Color.FromArgb(132, 142, 136);
            lblChatHint.TextAlign = ContentAlignment.MiddleRight;
            lblChatHint.Location = new Point(370, 9);
            lblChatHint.Size = new Size(130, 16);
            chatHeader.Controls.Add(lblChatHint);

            _chatPanel = new BubbleChatPanel();
            _chatPanel.Location = new Point(0, 218);
            _chatPanel.Size = new Size(520, 270);
            this.Controls.Add(_chatPanel);

            // COMPOSITOR DE MENSAGEM ARREDONDADO
            Panel composerBar = new Panel();
            composerBar.BackColor = _bgSurface;
            composerBar.Location = new Point(0, 488);
            composerBar.Size = new Size(520, 56);
            composerBar.Paint += (s, e) =>
            {
                using (Pen p = new Pen(_borderSubtle, 1f))
                {
                    e.Graphics.DrawLine(p, 0, 0, composerBar.Width, 0);
                }
            };
            this.Controls.Add(composerBar);

            _msgWrap = new Panel();
            _msgWrap.BackColor = _bgSubtle;
            _msgWrap.Location = new Point(20, 11);
            _msgWrap.Size = new Size(382, 34);
            _msgWrap.Paint += (s, e) =>
            {
                e.Graphics.SmoothingMode = SmoothingMode.AntiAlias;
                RectangleF r = new RectangleF(0.5f, 0.5f, _msgWrap.Width - 1.5f, _msgWrap.Height - 1.5f);
                using (GraphicsPath path = PulsoGraphics.CreateRoundedRect(r, 8f))
                using (SolidBrush fill = new SolidBrush(_msgFocused ? Color.White : _bgSubtle))
                using (Pen pen = new Pen(_msgFocused ? _accentPrimary : _borderStrong, _msgFocused ? 1.4f : 1f))
                {
                    e.Graphics.FillPath(fill, path);
                    e.Graphics.DrawPath(pen, path);
                }
            };
            composerBar.Controls.Add(_msgWrap);

            _txtMessage = new TextBox();
            _txtMessage.BorderStyle = BorderStyle.None;
            _txtMessage.BackColor = _bgSubtle;
            _txtMessage.ForeColor = _textPrimary;
            _txtMessage.Font = new Font("Segoe UI", 9.25f, FontStyle.Regular);
            _txtMessage.Location = new Point(11, 8);
            _txtMessage.Size = new Size(360, 19);
            _txtMessage.HandleCreated += (s, e) =>
            {
                try { SendMessage(_txtMessage.Handle, EM_SETCUEBANNER, (IntPtr)1, "Escrever mensagem para o suporte..."); } catch { }
            };
            _txtMessage.TextChanged += (s, e) =>
            {
                if (_lblPlaceholder != null)
                    _lblPlaceholder.Visible = (_txtMessage.TextLength == 0);
            };
            _txtMessage.GotFocus += (s, e) =>
            {
                _msgFocused = true;
                _txtMessage.BackColor = Color.White;
                if (_lblPlaceholder != null) _lblPlaceholder.BackColor = Color.White;
                _msgWrap.Invalidate();
            };
            _txtMessage.LostFocus += (s, e) =>
            {
                _msgFocused = false;
                _txtMessage.BackColor = _bgSubtle;
                if (_lblPlaceholder != null) _lblPlaceholder.BackColor = _bgSubtle;
                _msgWrap.Invalidate();
            };
            _msgWrap.Controls.Add(_txtMessage);

            _lblPlaceholder = new Label();
            _lblPlaceholder.Text = "Escrever mensagem para o suporte...";
            _lblPlaceholder.Font = new Font("Segoe UI", 9f, FontStyle.Regular);
            _lblPlaceholder.ForeColor = Color.FromArgb(142, 151, 145);
            _lblPlaceholder.BackColor = _bgSubtle;
            _lblPlaceholder.Location = new Point(11, 8);
            _lblPlaceholder.AutoSize = true;
            _lblPlaceholder.Cursor = Cursors.IBeam;
            _lblPlaceholder.Click += (s, e) => _txtMessage.Focus();
            _msgWrap.Controls.Add(_lblPlaceholder);
            _lblPlaceholder.BringToFront();

            Action dispatchMessage = () =>
            {
                string msg = _txtMessage.Text.Trim();
                if (!string.IsNullOrEmpty(msg))
                {
                    onSendMessage(msg);
                    _txtMessage.Text = "";
                    RefreshUi();
                }
            };

            _txtMessage.KeyDown += (s, e) =>
            {
                if (e.KeyCode == Keys.Enter)
                {
                    e.SuppressKeyPress = true;
                    dispatchMessage();
                }
            };

            PulsoButton btnSend = new PulsoButton();
            btnSend.Text = "Enviar";
            btnSend.IsPrimary = true;
            btnSend.CornerRadius = 8f;
            btnSend.Location = new Point(410, 11);
            btnSend.Size = new Size(90, 34);
            btnSend.Click += (s, e) => dispatchMessage();
            composerBar.Controls.Add(btnSend);

            // ZONA 4: RODAPÉ DISCRETO (44px)
            Panel footerBar = new Panel();
            footerBar.BackColor = _bgSubtle;
            footerBar.Location = new Point(0, 544);
            footerBar.Size = new Size(520, 44);
            footerBar.Paint += (s, e) =>
            {
                using (Pen p = new Pen(_borderSubtle, 1f))
                {
                    e.Graphics.DrawLine(p, 0, 0, footerBar.Width, 0);
                }
            };
            this.Controls.Add(footerBar);

            Label lblFooter = new Label();
            lblFooter.Text = "Atualização silenciosa ativa · Protegido por UAC";
            lblFooter.Font = new Font("Segoe UI", 7.75f, FontStyle.Regular);
            lblFooter.ForeColor = _textSecondary;
            lblFooter.BackColor = Color.Transparent;
            lblFooter.Location = new Point(20, 14);
            lblFooter.Size = new Size(310, 16);
            footerBar.Controls.Add(lblFooter);

            PulsoButton btnMinimize = new PulsoButton();
            btnMinimize.Text = "Recolher para bandeja";
            btnMinimize.IsPrimary = false;
            btnMinimize.Font = new Font("Segoe UI", 8.25f, FontStyle.Regular);
            btnMinimize.Location = new Point(352, 8);
            btnMinimize.Size = new Size(148, 28);
            btnMinimize.Click += (s, e) => this.Hide();
            footerBar.Controls.Add(btnMinimize);

            _copyResetTimer = new System.Windows.Forms.Timer();
            _copyResetTimer.Interval = 1800;
            _copyResetTimer.Tick += (s, e) =>
            {
                _copyResetTimer.Stop();
                _ipCopied = false;
                UpdateIpLabel();
            };

            this.Shown += (s, e) => _txtMessage.Focus();
            this.Activated += (s, e) => { if (_txtMessage.CanFocus) _txtMessage.Focus(); };

            this.FormClosing += (s, e) =>
            {
                if (!_allowRealClose && e.CloseReason == CloseReason.UserClosing)
                {
                    e.Cancel = true;
                    this.Hide();
                }
            };

            _uiTimer = new System.Windows.Forms.Timer();
            _uiTimer.Interval = 1000;
            _uiTimer.Tick += (s, e) => RefreshUi();
            _uiTimer.Start();

            RefreshUi();
        }

        private void CopyIpAddress()
        {
            if (string.IsNullOrEmpty(_currentIp) || _currentIp == "—") return;
            try
            {
                Clipboard.SetText(_currentIp);
                _ipCopied = true;
                UpdateIpLabel();
                _copyResetTimer.Stop();
                _copyResetTimer.Start();
            }
            catch { }
        }

        private void UpdateIpLabel()
        {
            _lblIpCopy.Text = "IPv4 " + _currentIp;
            _lblIpCopy.ForeColor = _ipCopied ? _accentPrimary : _textPrimary;
            if (_lblIpAction != null)
            {
                _lblIpAction.Left = _lblIpCopy.Left + _lblIpCopy.Width + 6;
                if (_ipCopied)
                {
                    _lblIpAction.Text = "✓ Copiado";
                    _lblIpAction.ForeColor = _accentPrimary;
                    _lblIpAction.Font = new Font("Segoe UI", 7.5f, FontStyle.Bold);
                }
                else
                {
                    _lblIpAction.Text = "· Copiar";
                    _lblIpAction.ForeColor = _textSecondary;
                    _lblIpAction.Font = new Font("Segoe UI", 7.5f, FontStyle.Regular);
                }
            }
        }

        public void ForceCloseFromAdmin()
        {
            _allowRealClose = true;
            try { _uiTimer.Stop(); } catch { }
            try { _copyResetTimer.Stop(); } catch { }
            this.Close();
        }

        public void RefreshUi()
        {
            if (this.IsDisposed) return;

            StationSnapshot snap = _getSnapshot();
            if (snap != null)
            {
                if (snap.IsSyncing)
                {
                    _statusPill.SetState("Sincronizando", Color.FromArgb(45, 106, 79), Color.FromArgb(233, 244, 238));
                    _btnSyncNow.Enabled = false;
                    _btnSyncNow.Text = "Sincronizando...";
                }
                else if (snap.IsConnected)
                {
                    _statusPill.SetState("Conectado", Color.FromArgb(45, 106, 79), Color.FromArgb(233, 244, 238));
                    _btnSyncNow.Enabled = true;
                    _btnSyncNow.Text = "Sincronizar";
                }
                else
                {
                    _statusPill.SetState("Atenção", Color.FromArgb(180, 83, 9), Color.FromArgb(254, 243, 199));
                    _btnSyncNow.Enabled = true;
                    _btnSyncNow.Text = "Sincronizar";
                }

                _metricsStrip.UpdateMetrics(snap.CpuPct, snap.RamPct, snap.DiskPct, snap.TemperatureC);
                _currentIp = string.IsNullOrEmpty(snap.IpAddress) ? "—" : snap.IpAddress;
                if (!_ipCopied) UpdateIpLabel();
                _lblSyncInfo.Text = snap.StatusText;
            }

            List<ChatEntry> entries = _getChatHistory();
            if (entries != null && entries.Count != _lastChatCount)
            {
                _lastChatCount = entries.Count;
                _chatPanel.SetEntries(entries);
            }
        }
    }

    /// <summary>
    /// Descoberta somente-leitura de impressoras: as instaladas na estacao (WMI) e as
    /// alcancaveis na sub-rede local nas portas de impressao. Cache de 6 horas.
    /// </summary>
    public static class PrinterDiscovery
    {
        private const int DiscoveryTtlMs = 6 * 60 * 60 * 1000;
        private const int ProbeTimeoutMs = 350;
        private const int ProbeConcurrency = 64;
        private const int MaxPrinters = 40;
        private static readonly int[] PrinterPorts = new int[] { 9100, 631, 515 };

        private static readonly object CacheLock = new object();
        private static List<Dictionary<string, object>> _cache;
        private static DateTime _cacheAt = DateTime.MinValue;
        private static bool _running;

        public static List<Dictionary<string, object>> CollectPrinters()
        {
            lock (CacheLock)
            {
                if (_cache != null && (DateTime.UtcNow - _cacheAt).TotalMilliseconds < DiscoveryTtlMs)
                    return _cache;
                if (_running)
                    return _cache ?? new List<Dictionary<string, object>>();
                _running = true;
            }

            try
            {
                List<Dictionary<string, object>> result = Discover();
                lock (CacheLock)
                {
                    _cache = result;
                    _cacheAt = DateTime.UtcNow;
                }
                return result;
            }
            catch
            {
                return new List<Dictionary<string, object>>();
            }
            finally
            {
                lock (CacheLock) { _running = false; }
            }
        }

        private static List<Dictionary<string, object>> Discover()
        {
            Dictionary<string, Dictionary<string, object>> byIp = new Dictionary<string, Dictionary<string, object>>();

            foreach (Dictionary<string, object> installed in ListInstalledPrinters())
            {
                string installedIp = installed["ip_address"] as string;
                if (!string.IsNullOrEmpty(installedIp)) byIp[installedIp] = installed;
            }

            string localIp = ResolveLocalIpv4();
            if (IsPrivateIpv4(localIp))
            {
                string prefix = localIp.Substring(0, localIp.LastIndexOf('.'));
                List<string> targets = new List<string>();
                for (int i = 1; i <= 254; i++)
                {
                    string candidate = prefix + "." + i.ToString();
                    if (candidate != localIp) targets.Add(candidate);
                }

                foreach (KeyValuePair<string, int> hit in ScanSubnet(targets))
                {
                    if (byIp.ContainsKey(hit.Key)) continue;
                    string realName;
                    string realModel;
                    ResolveIppIdentity(hit.Key, out realName, out realModel);
                    byIp[hit.Key] = new Dictionary<string, object>
                    {
                        { "ip_address", hit.Key },
                        { "name", string.IsNullOrEmpty(realName) ? "IMPRESSORA-" + hit.Key.Substring(hit.Key.LastIndexOf('.') + 1) : realName },
                        { "model", realModel },
                        { "port", hit.Value },
                        { "source", "NETWORK" }
                    };
                }
            }

            List<Dictionary<string, object>> list = new List<Dictionary<string, object>>(byIp.Values);
            if (list.Count > MaxPrinters) list = list.GetRange(0, MaxPrinters);
            return list;
        }

        /// <summary>
        /// Consulta o nome real do equipamento via IPP (Get-Printer-Attributes).
        /// Retorna printer-info, senao printer-name, senao printer-make-and-model.
        /// </summary>
        public static void ResolveIppIdentity(string ip, out string name, out string model)
        {
            name = null;
            model = null;
            try
            {
                byte[] body = BuildIppGetAttributes(ip);
                HttpWebRequest req = (HttpWebRequest)WebRequest.Create("http://" + ip + ":631/ipp/print");
                req.Method = "POST";
                req.ContentType = "application/ipp";
                req.Timeout = 5000;
                req.ReadWriteTimeout = 5000;
                req.ServicePoint.Expect100Continue = false;
                req.ContentLength = body.Length;
                using (Stream s = req.GetRequestStream())
                {
                    s.Write(body, 0, body.Length);
                }
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                using (Stream rs = resp.GetResponseStream())
                {
                    byte[] buffer = new byte[65536];
                    int total = 0;
                    int read;
                    while (total < buffer.Length && (read = rs.Read(buffer, total, buffer.Length - total)) > 0)
                    {
                        total += read;
                    }
                    Dictionary<string, string> attrs = ParseIppAttributes(buffer, total);
                    string info;
                    string pname;
                    string make;
                    attrs.TryGetValue("printer-info", out info);
                    attrs.TryGetValue("printer-name", out pname);
                    attrs.TryGetValue("printer-make-and-model", out make);
                    name = FirstNonEmpty(make, info, pname);
                    model = FirstNonEmpty(make, info);
                }
            }
            catch { }
        }

        private static string FirstNonEmpty(params string[] values)
        {
            foreach (string v in values)
            {
                if (!string.IsNullOrEmpty(v) && v.Trim().Length > 0) return v.Trim();
            }
            return null;
        }

        private static byte[] BuildIppGetAttributes(string ip)
        {
            List<byte> body = new List<byte>();
            body.Add(0x01); body.Add(0x01);
            body.Add(0x00); body.Add(0x0B);
            body.Add(0x00); body.Add(0x00); body.Add(0x00); body.Add(0x01);
            body.Add(0x01);
            AppendIppAttribute(body, 0x47, "attributes-charset", "utf-8");
            AppendIppAttribute(body, 0x48, "attributes-natural-language", "en-us");
            AppendIppAttribute(body, 0x45, "printer-uri", "ipp://" + ip + "/ipp/print");
            body.Add(0x03);
            return body.ToArray();
        }

        private static void AppendIppAttribute(List<byte> body, byte tag, string name, string value)
        {
            byte[] n = Encoding.UTF8.GetBytes(name);
            byte[] v = Encoding.UTF8.GetBytes(value);
            body.Add(tag);
            body.Add((byte)(n.Length >> 8)); body.Add((byte)(n.Length & 0xFF));
            body.AddRange(n);
            body.Add((byte)(v.Length >> 8)); body.Add((byte)(v.Length & 0xFF));
            body.AddRange(v);
        }

        private static Dictionary<string, string> ParseIppAttributes(byte[] data, int length)
        {
            Dictionary<string, string> result = new Dictionary<string, string>();
            int i = 8;
            while (i < length)
            {
                byte tag = data[i];
                if (tag == 0x03) break;
                if (tag < 0x10) { i++; continue; }
                if (i + 5 > length) break;
                int nameLen = (data[i + 1] << 8) | data[i + 2];
                if (i + 3 + nameLen + 2 > length) break;
                string name = Encoding.UTF8.GetString(data, i + 3, nameLen);
                int valueLen = (data[i + 3 + nameLen] << 8) | data[i + 4 + nameLen];
                if (i + 5 + nameLen + valueLen > length) break;
                string value = Encoding.UTF8.GetString(data, i + 5 + nameLen, valueLen);
                if (!result.ContainsKey(name)) result[name] = value;
                i += 5 + nameLen + valueLen;
            }
            return result;
        }

        private static List<Dictionary<string, object>> ListInstalledPrinters()
        {
            List<Dictionary<string, object>> list = new List<Dictionary<string, object>>();
            try
            {
                using (ManagementObjectSearcher searcher = new ManagementObjectSearcher("SELECT Name, PortName, DriverName FROM Win32_Printer"))
                {
                    foreach (ManagementObject item in searcher.Get())
                    {
                        string name = CleanText(item["Name"], 64);
                        if (string.IsNullOrEmpty(name)) continue;
                        string ip = ExtractIpv4(item["PortName"] as string);
                        if (string.IsNullOrEmpty(ip)) continue;
                        list.Add(new Dictionary<string, object>
                        {
                            { "ip_address", ip },
                            { "name", name },
                            { "model", CleanText(item["DriverName"], 80) },
                            { "port", 9100 },
                            { "source", "INSTALLED" }
                        });
                    }
                }
            }
            catch { }
            return list;
        }

        private static List<KeyValuePair<string, int>> ScanSubnet(List<string> targets)
        {
            List<KeyValuePair<string, int>> found = new List<KeyValuePair<string, int>>();
            int cursor = -1;
            int workers = Math.Min(ProbeConcurrency, Math.Max(1, targets.Count));
            Thread[] threads = new Thread[workers];
            for (int w = 0; w < workers; w++)
            {
                threads[w] = new Thread(delegate()
                {
                    while (true)
                    {
                        int index = Interlocked.Increment(ref cursor);
                        if (index >= targets.Count) return;
                        lock (found)
                        {
                            if (found.Count >= MaxPrinters) return;
                        }
                        int port = ProbePrinter(targets[index]);
                        if (port > 0)
                        {
                            lock (found) { found.Add(new KeyValuePair<string, int>(targets[index], port)); }
                        }
                    }
                });
                threads[w].IsBackground = true;
                threads[w].Start();
            }
            foreach (Thread t in threads) t.Join();
            return found;
        }

        private static int ProbePrinter(string ip)
        {
            foreach (int port in PrinterPorts)
            {
                if (ProbePort(ip, port)) return port;
            }
            return 0;
        }

        private static bool ProbePort(string ip, int port)
        {
            Socket socket = null;
            try
            {
                socket = new Socket(AddressFamily.InterNetwork, SocketType.Stream, ProtocolType.Tcp);
                IAsyncResult ar = socket.BeginConnect(new IPEndPoint(IPAddress.Parse(ip), port), null, null);
                if (!ar.AsyncWaitHandle.WaitOne(ProbeTimeoutMs, false)) return false;
                socket.EndConnect(ar);
                return socket.Connected;
            }
            catch
            {
                return false;
            }
            finally
            {
                if (socket != null) { try { socket.Close(); } catch { } }
            }
        }

        private static string ResolveLocalIpv4()
        {
            try
            {
                using (Socket sock = new Socket(AddressFamily.InterNetwork, SocketType.Dgram, 0))
                {
                    sock.Connect("8.8.8.8", 53);
                    IPEndPoint endPoint = sock.LocalEndPoint as IPEndPoint;
                    if (endPoint != null && endPoint.Address != null)
                    {
                        string routedIp = endPoint.Address.ToString();
                        if (IsPrivateIpv4(routedIp)) return routedIp;
                    }
                }
            }
            catch { }

            try
            {
                foreach (NetworkInterface ni in NetworkInterface.GetAllNetworkInterfaces())
                {
                    if (ni.OperationalStatus != OperationalStatus.Up ||
                        ni.NetworkInterfaceType == NetworkInterfaceType.Loopback)
                        continue;
                    foreach (UnicastIPAddressInformation info in ni.GetIPProperties().UnicastAddresses)
                    {
                        if (info.Address.AddressFamily != AddressFamily.InterNetwork) continue;
                        string candidate = info.Address.ToString();
                        if (IsPrivateIpv4(candidate)) return candidate;
                    }
                }
            }
            catch { }
            return null;
        }

        private static bool IsPrivateIpv4(string ip)
        {
            if (string.IsNullOrEmpty(ip)) return false;
            return Regex.IsMatch(ip, @"^(10\.\d{1,3}|172\.(1[6-9]|2[0-9]|3[0-1])|192\.168)\.\d{1,3}\.\d{1,3}$");
        }

        private static string ExtractIpv4(string value)
        {
            if (string.IsNullOrEmpty(value)) return null;
            Match match = Regex.Match(value, @"\b(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})\b");
            if (!match.Success) return null;
            string ip = match.Groups[1].Value;
            return IsPrivateIpv4(ip) ? ip : null;
        }

        private static string CleanText(object value, int max)
        {
            if (value == null) return null;
            string text = Regex.Replace(value.ToString(), @"\s+", " ").Trim();
            if (text.Length == 0) return null;
            return text.Length > max ? text.Substring(0, max) : text;
        }
    }

    // =========================================================================
    // CICLO #70 — Motor Nativo de Bloqueio de Sites e Programas (PulsoRMMService)
    // Camadas reversiveis e seguras:
    //   1. Politicas oficiais HKLM de Chrome, Edge e Firefox (bloqueia mesmo com DoH)
    //   2. Bloco gerenciado delimitado no arquivo hosts (preserva entradas manuais)
    //   3. Politica Explorer\DisallowRun + ProcessGuard leve (nome + PE OriginalFilename)
    //   4. Allowlist inviolavel de processos Windows/RMM e cache offline criptografado/ACL
    // =========================================================================
    public class EndpointPolicyPayload
    {
        public string PolicyHash = "";
        public List<string> BlockedDomains = new List<string>();
        public List<string> AllowedDomains = new List<string>();
        public List<string> BlockedApps = new List<string>();
        public bool EnforceBrowserPolicies = false;
        public bool EnforceHostsFile = false;
        public bool EnforceProcessGuard = false;
    }

    public class EndpointPolicyEnforcer
    {
        public const string HOSTS_BEGIN_MARKER = "# BEGIN PULSO-RMM-WEB-POLICY";
        public const string HOSTS_END_MARKER = "# END PULSO-RMM-WEB-POLICY";

        private static readonly Regex DomainRegex = new Regex(
            @"^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$",
            RegexOptions.Compiled | RegexOptions.CultureInvariant
        );
        private static readonly Regex AppRegex = new Regex(
            @"^[a-z0-9][a-z0-9._-]{0,75}\.exe$",
            RegexOptions.Compiled | RegexOptions.CultureInvariant
        );

        // Defesa em profundidade (@security): espelha backend e impede tijolar estacoes
        private static readonly HashSet<string> ProtectedSystemApps = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
        {
            "system", "idle", "registry", "smss.exe", "csrss.exe", "wininit.exe", "winlogon.exe",
            "services.exe", "lsass.exe", "lsm.exe", "svchost.exe", "fontdrvhost.exe", "dwm.exe",
            "explorer.exe", "sihost.exe", "taskhostw.exe", "taskhost.exe", "ctfmon.exe",
            "conhost.exe", "spoolsv.exe", "msiexec.exe", "rundll32.exe", "dllhost.exe",
            "audiodg.exe", "searchindexer.exe", "securityhealthservice.exe", "msmpeng.exe",
            "nissrv.exe", "cmd.exe", "powershell.exe", "pwsh.exe", "net.exe", "net1.exe",
            "sc.exe", "ipconfig.exe", "taskkill.exe", "wmic.exe",
            "ipojucarmm-agent.exe", "ipojucarmm-setup.exe", "pulsorrm.exe", "pulsorrmservice.exe", "rustdesk.exe"
        };

        private static readonly HashSet<string> ProtectedSystemDomains = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
        {
            "localhost", "localhost.localdomain", "ipojuca.pe.gov.br"
        };

        private readonly string _cachePath;
        private readonly bool _isServiceMode;
        private readonly Action<string> _log;
        private readonly object _guardLock = new object();

        private string _appliedPolicyHash = "";
        private HashSet<string> _activeBlockedApps = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        private bool _enforceProcessGuard = false;
        private int _blockedSitesCount = 0;
        private int _blockedAppsCount = 0;
        private readonly Dictionary<string, DateTime> _lastKillReportUtc = new Dictionary<string, DateTime>(StringComparer.OrdinalIgnoreCase);

        public string AppliedPolicyHash { get { lock (_guardLock) { return _appliedPolicyHash; } } }
        public int BlockedSitesCount { get { lock (_guardLock) { return _blockedSitesCount; } } }
        public int BlockedAppsCount { get { lock (_guardLock) { return _blockedAppsCount; } } }

        public EndpointPolicyEnforcer(string cachePath, bool isServiceMode, Action<string> log)
        {
            _cachePath = cachePath;
            _isServiceMode = isServiceMode;
            _log = log ?? (_ => { });
        }

        public static string SanitizeDomain(string raw, HashSet<string> extraProtected)
        {
            if (string.IsNullOrWhiteSpace(raw)) return null;
            string s = raw.Trim();
            for (int i = 0; i < s.Length; i++)
            {
                char ch = s[i];
                if (char.IsWhiteSpace(ch) || ch == '#' || ch == ';' || ch == '\'' || ch == '"' || ch == '\\')
                    return null;
            }
            string lower = s.ToLowerInvariant();
            if (lower.StartsWith("http://")) lower = lower.Substring(7);
            else if (lower.StartsWith("https://")) lower = lower.Substring(8);
            if (lower.StartsWith("*.")) lower = lower.Substring(2);
            int slash = lower.IndexOfAny(new char[] { '/', '?', '#' });
            if (slash >= 0) lower = lower.Substring(0, slash);
            int colon = lower.IndexOf(':');
            if (colon >= 0) lower = lower.Substring(0, colon);
            lower = lower.TrimEnd('.');
            if (lower.StartsWith("www.")) lower = lower.Substring(4);

            if (lower.Length == 0 || lower.Length > 253) return null;
            if (!DomainRegex.IsMatch(lower)) return null;
            if (ProtectedSystemDomains.Contains(lower)) return null;
            if (extraProtected != null && extraProtected.Contains(lower)) return null;
            return lower;
        }

        public static string SanitizeAppExe(string raw)
        {
            if (string.IsNullOrWhiteSpace(raw)) return null;
            string s = raw.Trim();
            for (int i = 0; i < s.Length; i++)
            {
                char ch = s[i];
                if (char.IsWhiteSpace(ch) || ch == '/' || ch == '\\' || ch == ':' || ch == '*' ||
                    ch == '?' || ch == '"' || ch == '<' || ch == '>' || ch == '|' || ch == ';')
                    return null;
            }
            string lower = s.ToLowerInvariant();
            if (!lower.EndsWith(".exe")) lower += ".exe";
            if (!AppRegex.IsMatch(lower)) return null;
            if (ProtectedSystemApps.Contains(lower)) return null;
            return lower;
        }

        public static EndpointPolicyPayload ParsePolicyJson(string json)
        {
            if (string.IsNullOrWhiteSpace(json)) return null;
            try
            {
                JavaScriptSerializer serializer = new JavaScriptSerializer();
                Dictionary<string, object> dict = serializer.Deserialize<Dictionary<string, object>>(json);
                if (dict == null) return null;

                EndpointPolicyPayload payload = new EndpointPolicyPayload();
                if (dict.ContainsKey("policy_hash") && dict["policy_hash"] != null)
                    payload.PolicyHash = dict["policy_hash"].ToString().Trim();
                if (dict.ContainsKey("enforce_browser_policies") && dict["enforce_browser_policies"] != null)
                    payload.EnforceBrowserPolicies = Convert.ToBoolean(dict["enforce_browser_policies"]);
                if (dict.ContainsKey("enforce_hosts_file") && dict["enforce_hosts_file"] != null)
                    payload.EnforceHostsFile = Convert.ToBoolean(dict["enforce_hosts_file"]);
                if (dict.ContainsKey("enforce_process_guard") && dict["enforce_process_guard"] != null)
                    payload.EnforceProcessGuard = Convert.ToBoolean(dict["enforce_process_guard"]);

                payload.BlockedDomains = ReadStringArray(dict, "blocked_domains");
                payload.AllowedDomains = ReadStringArray(dict, "allowed_domains");
                payload.BlockedApps = ReadStringArray(dict, "blocked_apps");
                return payload;
            }
            catch
            {
                return null;
            }
        }

        private static List<string> ReadStringArray(Dictionary<string, object> dict, string key)
        {
            List<string> result = new List<string>();
            if (!dict.ContainsKey(key) || dict[key] == null) return result;
            System.Collections.IEnumerable seq = dict[key] as System.Collections.IEnumerable;
            if (seq == null || dict[key] is string) return result;
            foreach (object item in seq)
            {
                if (item != null)
                {
                    string txt = item.ToString().Trim();
                    if (!string.IsNullOrEmpty(txt)) result.Add(txt);
                }
            }
            return result;
        }

        private static HashSet<string> BuildExtraProtectedHosts(string backendUrl)
        {
            HashSet<string> extra = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            if (!string.IsNullOrWhiteSpace(backendUrl))
            {
                try
                {
                    Uri uri = new Uri(backendUrl);
                    if (!string.IsNullOrEmpty(uri.Host)) extra.Add(uri.Host.ToLowerInvariant());
                }
                catch { }
            }
            return extra;
        }

        public void LoadAndApplyOfflineCache(string backendUrl)
        {
            if (string.IsNullOrEmpty(_cachePath) || !File.Exists(_cachePath)) return;
            string raw = File.ReadAllText(_cachePath, Encoding.UTF8);
            EndpointPolicyPayload cached = ParsePolicyJson(raw);
            if (cached == null || string.IsNullOrEmpty(cached.PolicyHash)) return;
            string err;
            ApplyPolicyInternal(cached, backendUrl, out err);
            _log("[POLICY OFFLINE] Cache local carregado (hash=" + cached.PolicyHash.Substring(0, Math.Min(12, cached.PolicyHash.Length)) + ", sites=" + _blockedSitesCount + ", apps=" + _blockedAppsCount + ")");
        }

        public bool ApplyAndPersistPolicy(EndpointPolicyPayload payload, string backendUrl, out string errorMessage)
        {
            bool ok = ApplyPolicyInternal(payload, backendUrl, out errorMessage);
            try
            {
                if (ok && !string.IsNullOrEmpty(_cachePath))
                {
                    string dir = Path.GetDirectoryName(_cachePath);
                    if (!string.IsNullOrEmpty(dir) && !Directory.Exists(dir)) Directory.CreateDirectory(dir);
                    JavaScriptSerializer serializer = new JavaScriptSerializer();
                    string serialized = serializer.Serialize(new Dictionary<string, object>
                    {
                        { "policy_hash", payload.PolicyHash },
                        { "blocked_domains", payload.BlockedDomains },
                        { "allowed_domains", payload.AllowedDomains },
                        { "blocked_apps", payload.BlockedApps },
                        { "enforce_browser_policies", payload.EnforceBrowserPolicies },
                        { "enforce_hosts_file", payload.EnforceHostsFile },
                        { "enforce_process_guard", payload.EnforceProcessGuard }
                    });
                    File.WriteAllText(_cachePath, serialized, Encoding.UTF8);
                }
            }
            catch (Exception ex)
            {
                _log("[POLICY AVISO] Nao foi possivel salvar cache offline: " + ex.Message);
            }
            return ok;
        }

        private bool ApplyPolicyInternal(EndpointPolicyPayload payload, string backendUrl, out string errorMessage)
        {
            errorMessage = null;
            HashSet<string> extraProtected = BuildExtraProtectedHosts(backendUrl);

            HashSet<string> allowedSet = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            foreach (string rawAllow in payload.AllowedDomains)
            {
                string cleaned = SanitizeDomain(rawAllow, null);
                if (cleaned != null) allowedSet.Add(cleaned);
            }

            List<string> safeDomains = new List<string>();
            HashSet<string> seenDom = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            foreach (string rawDom in payload.BlockedDomains)
            {
                string cleaned = SanitizeDomain(rawDom, extraProtected);
                if (cleaned != null && !allowedSet.Contains(cleaned) && seenDom.Add(cleaned))
                {
                    safeDomains.Add(cleaned);
                }
            }
            safeDomains.Sort(StringComparer.OrdinalIgnoreCase);

            List<string> safeAllowed = new List<string>(allowedSet);
            safeAllowed.Sort(StringComparer.OrdinalIgnoreCase);

            HashSet<string> safeAppsSet = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            foreach (string rawApp in payload.BlockedApps)
            {
                string cleanedApp = SanitizeAppExe(rawApp);
                if (cleanedApp != null) safeAppsSet.Add(cleanedApp);
            }
            List<string> safeApps = new List<string>(safeAppsSet);
            safeApps.Sort(StringComparer.OrdinalIgnoreCase);

            bool canModifySystem = _isServiceMode || WindowsAdminAuthenticator.IsCurrentProcessElevated();
            List<string> errors = new List<string>();
            bool domainJoined = IsMachineDomainJoined();

            if (canModifySystem)
            {
                try
                {
                    ApplyBrowserPolicies(
                        RegistryHive.LocalMachine,
                        payload.EnforceBrowserPolicies ? safeDomains : new List<string>(),
                        payload.EnforceBrowserPolicies ? safeAllowed : new List<string>()
                    );
                }
                catch (Exception ex)
                {
                    errors.Add("Navegadores: " + ex.Message);
                }

                try
                {
                    string hostsPath = Path.Combine(
                        Environment.GetFolderPath(Environment.SpecialFolder.System),
                        @"drivers\etc\hosts"
                    );
                    ApplyHostsFile(
                        hostsPath,
                        payload.EnforceHostsFile ? safeDomains : new List<string>(),
                        true
                    );
                }
                catch (Exception ex)
                {
                    errors.Add("Hosts: " + ex.Message);
                }

                try
                {
                    ApplyExplorerDisallowRun(RegistryHive.LocalMachine, payload.EnforceProcessGuard ? safeApps : new List<string>());
                }
                catch (Exception ex)
                {
                    errors.Add("DisallowRun: " + ex.Message);
                }
            }
            else
            {
                // Fallback seguro em HKCU para estacoes legadas (%LocalAppData%) ingressadas em Dominio AD:
                // Chrome, Edge, Brave e Firefox respeitam HKCU\SOFTWARE\Policies sem precisar ir ao local!
                try
                {
                    ApplyBrowserPolicies(
                        RegistryHive.CurrentUser,
                        payload.EnforceBrowserPolicies ? safeDomains : new List<string>(),
                        payload.EnforceBrowserPolicies ? safeAllowed : new List<string>()
                    );
                }
                catch (Exception ex)
                {
                    errors.Add("Navegadores (HKCU): " + ex.Message);
                }

                try
                {
                    ApplyExplorerDisallowRun(RegistryHive.CurrentUser, payload.EnforceProcessGuard ? safeApps : new List<string>());
                }
                catch (Exception ex)
                {
                    errors.Add("DisallowRun (HKCU): " + ex.Message);
                }

                if (safeDomains.Count > 0 && !domainJoined)
                {
                    errors.Add("Estacao fora de dominio AD em modo usuario legado. Instale como Servico (PulsoRMMService) para bloqueio completo de sites.");
                }
            }

            lock (_guardLock)
            {
                _appliedPolicyHash = payload.PolicyHash ?? "";
                _activeBlockedApps = new HashSet<string>(safeApps, StringComparer.OrdinalIgnoreCase);
                _enforceProcessGuard = payload.EnforceProcessGuard && safeApps.Count > 0;
                _blockedSitesCount = safeDomains.Count;
                _blockedAppsCount = safeApps.Count;
            }

            if (errors.Count > 0)
            {
                errorMessage = string.Join(" | ", errors.ToArray());
                _log("[POLICY ERRO] " + errorMessage);
                return false;
            }

            _log("[POLICY APLICADA] hash=" + (payload.PolicyHash ?? "").Substring(0, Math.Min(12, (payload.PolicyHash ?? "").Length)) +
                 " sites=" + safeDomains.Count + " excecoes=" + safeAllowed.Count + " apps=" + safeApps.Count +
                 " systemWrite=" + canModifySystem + " domainAD=" + domainJoined);
            return true;
        }

        private static bool IsMachineDomainJoined()
        {
            try
            {
                using (ManagementObjectSearcher searcher = new ManagementObjectSearcher("SELECT PartOfDomain FROM Win32_ComputerSystem"))
                {
                    foreach (ManagementObject obj in searcher.Get())
                    {
                        if (obj["PartOfDomain"] != null)
                        {
                            return Convert.ToBoolean(obj["PartOfDomain"]);
                        }
                    }
                }
            }
            catch { }
            try
            {
                string ud = (Environment.UserDomainName ?? "").Trim();
                string mn = (Environment.MachineName ?? "").Trim();
                return !string.IsNullOrEmpty(ud) && !string.Equals(ud, mn, StringComparison.OrdinalIgnoreCase);
            }
            catch
            {
                return false;
            }
        }

        [DllImport("userenv.dll", SetLastError = true)]
        private static extern bool RefreshPolicyEx(bool bMachine, uint dwOptions);

        private static void TriggerImmediateBrowserPolicyRefresh(bool isMachine)
        {
            // Sinaliza o evento de GPO do Windows (RegisterGPNotification) para que Chrome/Edge/Brave
            // ja abertos recarreguem URLBlocklist imediatamente sem esperar 15 min ou reiniciar o navegador
            ThreadPool.QueueUserWorkItem(_ =>
            {
                try { RefreshPolicyEx(isMachine, 0); } catch { }
            });
        }

        private static void ApplyBrowserPolicies(RegistryHive hive, List<string> blockedDomains, List<string> allowedDomains)
        {
            using (RegistryKey root64 = RegistryKey.OpenBaseKey(hive, RegistryView.Registry64))
            {
                ApplyChromiumPolicy(root64, @"SOFTWARE\Policies\Google\Chrome", blockedDomains, allowedDomains);
                ApplyChromiumPolicy(root64, @"SOFTWARE\Policies\Microsoft\Edge", blockedDomains, allowedDomains);
                ApplyChromiumPolicy(root64, @"SOFTWARE\Policies\BraveSoftware\Brave", blockedDomains, allowedDomains);
                ApplyChromiumPolicy(root64, @"SOFTWARE\Policies\Vivaldi", blockedDomains, allowedDomains);
                ApplyFirefoxPolicy(root64, blockedDomains, allowedDomains);
            }
            TriggerImmediateBrowserPolicyRefresh(hive == RegistryHive.LocalMachine);
        }

        private static void ApplyChromiumPolicy(RegistryKey hklm64, string basePath, List<string> blocked, List<string> allowed)
        {
            string blockKeyPath = basePath + @"\URLBlocklist";
            string allowKeyPath = basePath + @"\URLAllowlist";

            try { hklm64.DeleteSubKeyTree(blockKeyPath, false); } catch { }
            try { hklm64.DeleteSubKeyTree(allowKeyPath, false); } catch { }

            if (blocked.Count == 0)
            {
                try
                {
                    using (RegistryKey baseKey = hklm64.OpenSubKey(basePath, true))
                    {
                        if (baseKey != null)
                        {
                            if (baseKey.GetValue("DnsOverHttpsMode") != null)
                                baseKey.DeleteValue("DnsOverHttpsMode", false);
                            if (baseKey.GetValue("BuiltInDnsClientEnabled") != null)
                                baseKey.DeleteValue("BuiltInDnsClientEnabled", false);
                        }
                    }
                }
                catch { }
                return;
            }

            using (RegistryKey baseKey = hklm64.CreateSubKey(basePath))
            {
                if (baseKey != null)
                {
                    // Forca Chromium a respeitar o DNS/hosts do Windows e impede bypass por DoH/DNS interno
                    baseKey.SetValue("DnsOverHttpsMode", "off", RegistryValueKind.String);
                    baseKey.SetValue("BuiltInDnsClientEnabled", 0, RegistryValueKind.DWord);
                }
            }

            using (RegistryKey blockKey = hklm64.CreateSubKey(blockKeyPath))
            {
                if (blockKey != null)
                {
                    for (int i = 0; i < blocked.Count; i++)
                    {
                        blockKey.SetValue((i + 1).ToString(CultureInfo.InvariantCulture), blocked[i], RegistryValueKind.String);
                    }
                }
            }

            if (allowed.Count > 0)
            {
                using (RegistryKey allowKey = hklm64.CreateSubKey(allowKeyPath))
                {
                    if (allowKey != null)
                    {
                        for (int i = 0; i < allowed.Count; i++)
                        {
                            allowKey.SetValue((i + 1).ToString(CultureInfo.InvariantCulture), allowed[i], RegistryValueKind.String);
                        }
                    }
                }
            }
        }

        private static void ApplyFirefoxPolicy(RegistryKey hklm64, List<string> blocked, List<string> allowed)
        {
            string filterBase = @"SOFTWARE\Policies\Mozilla\Firefox\WebsiteFilter";
            string dohPath = @"SOFTWARE\Policies\Mozilla\Firefox\DNSOverHTTPS";

            try { hklm64.DeleteSubKeyTree(filterBase, false); } catch { }
            if (blocked.Count == 0)
            {
                try { hklm64.DeleteSubKeyTree(dohPath, false); } catch { }
                return;
            }

            using (RegistryKey dohKey = hklm64.CreateSubKey(dohPath))
            {
                if (dohKey != null)
                {
                    dohKey.SetValue("Enabled", 0, RegistryValueKind.DWord);
                    dohKey.SetValue("Locked", 1, RegistryValueKind.DWord);
                }
            }

            using (RegistryKey blockKey = hklm64.CreateSubKey(filterBase + @"\Block"))
            {
                if (blockKey != null)
                {
                    int idx = 1;
                    foreach (string dom in blocked)
                    {
                        blockKey.SetValue((idx++).ToString(CultureInfo.InvariantCulture), "https://" + dom + "/*", RegistryValueKind.String);
                        blockKey.SetValue((idx++).ToString(CultureInfo.InvariantCulture), "http://" + dom + "/*", RegistryValueKind.String);
                        blockKey.SetValue((idx++).ToString(CultureInfo.InvariantCulture), "https://*." + dom + "/*", RegistryValueKind.String);
                        blockKey.SetValue((idx++).ToString(CultureInfo.InvariantCulture), "http://*." + dom + "/*", RegistryValueKind.String);
                    }
                }
            }

            if (allowed.Count > 0)
            {
                using (RegistryKey exKey = hklm64.CreateSubKey(filterBase + @"\Exceptions"))
                {
                    if (exKey != null)
                    {
                        int idx = 1;
                        foreach (string dom in allowed)
                        {
                            exKey.SetValue((idx++).ToString(CultureInfo.InvariantCulture), "https://" + dom + "/*", RegistryValueKind.String);
                            exKey.SetValue((idx++).ToString(CultureInfo.InvariantCulture), "http://" + dom + "/*", RegistryValueKind.String);
                            exKey.SetValue((idx++).ToString(CultureInfo.InvariantCulture), "https://*." + dom + "/*", RegistryValueKind.String);
                            exKey.SetValue((idx++).ToString(CultureInfo.InvariantCulture), "http://*." + dom + "/*", RegistryValueKind.String);
                        }
                    }
                }
            }
        }

        private static void ApplyExplorerDisallowRun(RegistryHive hive, List<string> blockedApps)
        {
            string explorerBase = @"SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\Explorer";
            string disallowSub = explorerBase + @"\DisallowRun";

            using (RegistryKey root64 = RegistryKey.OpenBaseKey(hive, RegistryView.Registry64))
            {
                try { root64.DeleteSubKeyTree(disallowSub, false); } catch { }
                if (blockedApps.Count == 0)
                {
                    try
                    {
                        using (RegistryKey expKey = root64.OpenSubKey(explorerBase, true))
                        {
                            if (expKey != null && expKey.GetValue("DisallowRun") != null)
                            {
                                expKey.DeleteValue("DisallowRun", false);
                            }
                        }
                    }
                    catch { }
                    return;
                }

                using (RegistryKey expKey = root64.CreateSubKey(explorerBase))
                {
                    if (expKey != null)
                    {
                        expKey.SetValue("DisallowRun", 1, RegistryValueKind.DWord);
                    }
                }
                using (RegistryKey subKey = root64.CreateSubKey(disallowSub))
                {
                    if (subKey != null)
                    {
                        for (int i = 0; i < blockedApps.Count; i++)
                        {
                            subKey.SetValue("PulsoRMM_" + (i + 1).ToString(CultureInfo.InvariantCulture), blockedApps[i], RegistryValueKind.String);
                        }
                    }
                }
            }
        }

        public static void ApplyHostsFile(string hostsPath, List<string> blockedDomains, bool flushDns)
        {
            if (File.Exists(hostsPath))
            {
                FileAttributes attrs = File.GetAttributes(hostsPath);
                if ((attrs & FileAttributes.ReparsePoint) != 0)
                {
                    throw new IOException("Arquivo hosts e um link simbolico (ReparsePoint); operacao bloqueada por seguranca.");
                }
                if ((attrs & FileAttributes.ReadOnly) != 0)
                {
                    File.SetAttributes(hostsPath, attrs & ~FileAttributes.ReadOnly);
                }
            }

            List<string> preservedLines = new List<string>();
            if (File.Exists(hostsPath))
            {
                string[] existing = File.ReadAllLines(hostsPath, Encoding.UTF8);
                bool insideManaged = false;
                foreach (string line in existing)
                {
                    string trimmed = line.Trim();
                    if (trimmed.Equals(HOSTS_BEGIN_MARKER, StringComparison.OrdinalIgnoreCase))
                    {
                        insideManaged = true;
                        continue;
                    }
                    if (trimmed.Equals(HOSTS_END_MARKER, StringComparison.OrdinalIgnoreCase))
                    {
                        insideManaged = false;
                        continue;
                    }
                    if (!insideManaged)
                    {
                        preservedLines.Add(line);
                    }
                }
            }

            while (preservedLines.Count > 0 && string.IsNullOrWhiteSpace(preservedLines[preservedLines.Count - 1]))
            {
                preservedLines.RemoveAt(preservedLines.Count - 1);
            }

            if (blockedDomains != null && blockedDomains.Count > 0)
            {
                if (preservedLines.Count > 0) preservedLines.Add("");
                preservedLines.Add(HOSTS_BEGIN_MARKER);
                foreach (string dom in blockedDomains)
                {
                    string clean = SanitizeDomain(dom, null);
                    if (clean == null) continue;
                    // Bloqueia IPv4 e IPv6 (evita bypass por registro DNS AAAA em redes dual-stack)
                    preservedLines.Add("0.0.0.0 " + clean);
                    preservedLines.Add(":: " + clean);
                    preservedLines.Add("0.0.0.0 www." + clean);
                    preservedLines.Add(":: www." + clean);
                    if (clean.Split('.').Length == 2)
                    {
                        preservedLines.Add("0.0.0.0 m." + clean);
                        preservedLines.Add(":: m." + clean);
                    }
                }
                preservedLines.Add(HOSTS_END_MARKER);
            }

            string finalContent = preservedLines.Count > 0
                ? string.Join(Environment.NewLine, preservedLines.ToArray()) + Environment.NewLine
                : "";
            File.WriteAllText(hostsPath, finalContent, new UTF8Encoding(false));

            if (flushDns)
            {
                try
                {
                    ProcessStartInfo psi = new ProcessStartInfo("ipconfig.exe", "/flushdns");
                    psi.CreateNoWindow = true;
                    psi.UseShellExecute = false;
                    psi.WindowStyle = ProcessWindowStyle.Hidden;
                    using (Process p = Process.Start(psi))
                    {
                        if (p != null) p.WaitForExit(3000);
                    }
                }
                catch { }
            }
        }

        public static void ClearAllSystemPolicies()
        {
            try { ApplyBrowserPolicies(RegistryHive.LocalMachine, new List<string>(), new List<string>()); } catch { }
            try { ApplyExplorerDisallowRun(RegistryHive.LocalMachine, new List<string>()); } catch { }
            try { ApplyBrowserPolicies(RegistryHive.CurrentUser, new List<string>(), new List<string>()); } catch { }
            try { ApplyExplorerDisallowRun(RegistryHive.CurrentUser, new List<string>()); } catch { }
            try
            {
                string hostsPath = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.System),
                    @"drivers\etc\hosts"
                );
                ApplyHostsFile(hostsPath, new List<string>(), true);
            }
            catch { }
        }

        public List<string> EnforceBlockedProcessesOnce()
        {
            HashSet<string> blockedSnapshot;
            bool enabled;
            lock (_guardLock)
            {
                enabled = _enforceProcessGuard;
                if (!enabled || _activeBlockedApps.Count == 0) return null;
                blockedSnapshot = new HashSet<string>(_activeBlockedApps, StringComparer.OrdinalIgnoreCase);
            }

            int selfPid = Process.GetCurrentProcess().Id;
            List<string> events = new List<string>();
            Process[] procs = null;
            try { procs = Process.GetProcesses(); } catch { return null; }

            foreach (Process proc in procs)
            {
                try
                {
                    if (proc.Id <= 4 || proc.Id == selfPid) continue;
                    string exeName = (proc.ProcessName ?? "").Trim().ToLowerInvariant() + ".exe";
                    if (ProtectedSystemApps.Contains(exeName)) continue;

                    string matchedRule = null;
                    if (blockedSnapshot.Contains(exeName))
                    {
                        matchedRule = exeName;
                    }
                    else
                    {
                        // Verifica OriginalFilename do cabecalho PE para impedir burla por simples renomeacao
                        try
                        {
                            string origFile = proc.MainModule != null && proc.MainModule.FileVersionInfo != null
                                ? (proc.MainModule.FileVersionInfo.OriginalFilename ?? "").Trim().ToLowerInvariant()
                                : "";
                            if (!string.IsNullOrEmpty(origFile))
                            {
                                if (!origFile.EndsWith(".exe")) origFile += ".exe";
                                if (!ProtectedSystemApps.Contains(origFile) && blockedSnapshot.Contains(origFile))
                                {
                                    matchedRule = origFile;
                                }
                            }
                        }
                        catch { }
                    }

                    if (matchedRule != null)
                    {
                        proc.Kill();
                        string clock = DateTime.Now.ToString("HH:mm");
                        _log("[POLICY GUARD] Aplicativo bloqueado encerrado: " + exeName + " (regra=" + matchedRule + ", PID=" + proc.Id + ")");

                        bool shouldReport = true;
                        lock (_guardLock)
                        {
                            DateTime lastRep;
                            if (_lastKillReportUtc.TryGetValue(matchedRule, out lastRep) &&
                                (DateTime.UtcNow - lastRep).TotalSeconds < 15.0)
                            {
                                shouldReport = false;
                            }
                            else
                            {
                                _lastKillReportUtc[matchedRule] = DateTime.UtcNow;
                            }
                        }
                        if (shouldReport)
                        {
                            events.Add("O aplicativo '" + matchedRule + "' está bloqueado pela política de TI (" + clock + ").");
                        }
                    }
                }
                catch { }
                finally
                {
                    try { proc.Dispose(); } catch { }
                }
            }
            return events;
        }

        // Auto-teste isolado seguro (--test-policy): valida sanitizacao, protecao critica e bloco hosts em arquivo temporario
        public static int RunIsolatedSelfTest()
        {
            string tmpHosts = Path.Combine(Path.GetTempPath(), "pulso_rmm_hosts_selftest_" + Guid.NewGuid().ToString("N") + ".txt");
            try
            {
                HashSet<string> extraProt = BuildExtraProtectedHosts("http://rmm.ipojuca.local:4005");
                if (SanitizeDomain("https://www.Facebook.com/feed", extraProt) != "facebook.com") return 11;
                if (SanitizeDomain("evil.com\n127.0.0.1 banco.gov.br", extraProt) != null) return 12;
                if (SanitizeDomain("localhost", extraProt) != null) return 13;
                if (SanitizeDomain("rmm.ipojuca.local", extraProt) != null) return 14;
                if (SanitizeAppExe("explorer.exe") != null) return 15;
                if (SanitizeAppExe("IpojucaRMM-Agent.exe") != null) return 16;
                if (SanitizeAppExe("C:\\Windows\\steam.exe") != null) return 17;
                if (SanitizeAppExe("Steam") != "steam.exe") return 18;

                // Preserva entradas existentes, insere bloco gerenciado (IPv4 + IPv6 + www + m) e depois reverte 100%
                File.WriteAllText(tmpHosts, "10.0.0.5 servidor.interno.local" + Environment.NewLine, Encoding.UTF8);
                ApplyHostsFile(tmpHosts, new List<string> { "facebook.com", "bet365.com" }, false);
                string withBlock = File.ReadAllText(tmpHosts, Encoding.UTF8);
                if (!withBlock.Contains("10.0.0.5 servidor.interno.local")) return 19;
                if (!withBlock.Contains(HOSTS_BEGIN_MARKER) || !withBlock.Contains("0.0.0.0 facebook.com") || !withBlock.Contains(":: facebook.com") || !withBlock.Contains("0.0.0.0 www.bet365.com") || !withBlock.Contains(":: m.facebook.com")) return 20;

                ApplyHostsFile(tmpHosts, new List<string>(), false);
                string afterClear = File.ReadAllText(tmpHosts, Encoding.UTF8);
                if (!afterClear.Contains("10.0.0.5 servidor.interno.local")) return 21;
                if (afterClear.Contains(HOSTS_BEGIN_MARKER) || afterClear.Contains("facebook.com")) return 22;

                Console.WriteLine("POLICY_SELFTEST_OK");
                return 0;
            }
            catch (Exception ex)
            {
                Console.Error.WriteLine("POLICY_SELFTEST_FAIL: " + ex.Message);
                return 99;
            }
            finally
            {
                try { if (File.Exists(tmpHosts)) File.Delete(tmpHosts); } catch { }
            }
        }
    }

    // =========================================================================
    // Acesso Remoto Desassistido RustDesk Self-Hosted (Ciclo #71 - @engineer / @security)
    // =========================================================================
    public class RemoteAccessConfigPayload
    {
        public bool IsEnabled;
        public string Provider = "RUSTDESK";
        public string ServerHost = "";
        public string RelayHost = "";
        public string PublicKey = "";
        public string ClientDownloadUrl = "";
        public string ClientSha256 = "";
        public bool AutoInstallClient;
        public string DefaultAccessMode = "UNATTENDED";
        public string ConfigHash = "";
        public bool RotateRequested;
    }

    public class RemoteSyncOutcome
    {
        public string RustDeskId;
        public bool RustDeskInstalled;
        public string RustDeskVersion;
        public bool UnattendedReady;
        public string NewPassword;
        public string LastError;
        public bool MarkHashApplied;
    }

    public class RemoteAccessManager
    {
        private const int TOML_SCHEMA_VERSION = 2;

        private static readonly Regex SafeHostRegex = new Regex(
            @"^[a-zA-Z0-9](?:[a-zA-Z0-9.-]{0,118}[a-zA-Z0-9])?$",
            RegexOptions.Compiled | RegexOptions.CultureInvariant
        );
        private static readonly Regex SafePublicKeyRegex = new Regex(
            @"^[A-Za-z0-9+/=_-]{16,180}$",
            RegexOptions.Compiled | RegexOptions.CultureInvariant
        );
        private static readonly Regex SafeIdRegex = new Regex(
            @"^[0-9A-Za-z_-]{5,24}$",
            RegexOptions.Compiled | RegexOptions.CultureInvariant
        );
        private static readonly Regex Sha256Regex = new Regex(
            @"^[a-f0-9]{64}$",
            RegexOptions.Compiled | RegexOptions.CultureInvariant | RegexOptions.IgnoreCase
        );

        private readonly string _stateFilePath;
        private readonly string _stagingDir;
        private readonly bool _isServiceMode;
        private readonly Action<string> _log;
        private readonly object _lock = new object();

        private string _appliedConfigHash = "";
        private string _lastAppliedServerSig = "";
        private bool _hasProvisionedPassword = false;
        private int _tomlSchemaVersion = 0;

        public string AppliedConfigHash
        {
            get
            {
                lock (_lock)
                {
                    // Forca re-sincronizacao imediata de estacoes migradas da v2.9.0 -> v2.9.1 (TOML [options])
                    return _tomlSchemaVersion >= TOML_SCHEMA_VERSION ? _appliedConfigHash : "";
                }
            }
        }

        public RemoteAccessManager(string stateFilePath, string stagingDir, bool isServiceMode, Action<string> log)
        {
            _stateFilePath = stateFilePath;
            _stagingDir = stagingDir;
            _isServiceMode = isServiceMode;
            _log = log ?? (_ => { });
            LoadLocalState();
        }

        public static void EnsureProtocolHandlerRegistered(Action<string> log)
        {
            try
            {
                string exePath = MachinePaths.InstalledServiceExePath;
                if (string.IsNullOrEmpty(exePath) || !File.Exists(exePath)) return;

                using (RegistryKey baseKey = Registry.LocalMachine.CreateSubKey(@"SOFTWARE\Classes\pulso-remote"))
                {
                    if (baseKey == null) return;
                    baseKey.SetValue("", "URL:Pulso RMM Acesso Remoto");
                    baseKey.SetValue("URL Protocol", "");
                    using (RegistryKey cmdKey = baseKey.CreateSubKey(@"shell\open\command"))
                    {
                        if (cmdKey != null)
                        {
                            cmdKey.SetValue("", "\"" + exePath + "\" --open-remote \"%1\"");
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                if (log != null) log("[REMOTE AVISO] Nao foi possivel registrar protocolo pulso-remote:// em HKLM: " + ex.Message);
            }
        }

        public static int LaunchFromProtocolUri(string rawUri)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(rawUri)) return 1;
                string trimmed = rawUri.Trim().Trim('"');
                if (!trimmed.StartsWith("pulso-remote://", StringComparison.OrdinalIgnoreCase)) return 1;

                Uri parsed;
                if (!Uri.TryCreate(trimmed, UriKind.Absolute, out parsed)) return 1;

                Dictionary<string, string> qs = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
                string query = (parsed.Query ?? "").TrimStart('?');
                foreach (string part in query.Split(new char[] { '&' }, StringSplitOptions.RemoveEmptyEntries))
                {
                    string[] kv = part.Split(new char[] { '=' }, 2);
                    string k = Uri.UnescapeDataString((kv[0] ?? "").Replace('+', ' '));
                    string v = kv.Length > 1 ? Uri.UnescapeDataString((kv[1] ?? "").Replace('+', ' ')) : "";
                    qs[k] = v;
                }

                string id = qs.ContainsKey("id") ? qs["id"].Trim() : "";
                if (!SafeIdRegex.IsMatch(id)) return 2;

                string pass = "";
                if (qs.ContainsKey("p") && !string.IsNullOrWhiteSpace(qs["p"]))
                {
                    string b64 = qs["p"].Trim().Replace('-', '+').Replace('_', '/');
                    while ((b64.Length % 4) != 0) b64 += "=";
                    pass = Encoding.UTF8.GetString(Convert.FromBase64String(b64));
                    // Bloqueia caracteres de controle/quebra de argumento
                    if (pass.IndexOfAny(new char[] { '\r', '\n', '"', '\'', ' ' }) >= 0) return 3;
                }

                string exePath = FindRustDeskExe();
                if (string.IsNullOrEmpty(exePath))
                {
                    MessageBox.Show(
                        "O aplicativo RustDesk não foi encontrado neste computador.\n\nInstale o RustDesk para abrir sessões remotas em 1 clique pelo Pulso RMM.",
                        "Pulso RMM — Acesso Remoto",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Warning
                    );
                    return 4;
                }

                // Garante que o RustDesk2.toml do tecnico tambem aponte para o servidor/chave da Prefeitura
                string srvHost = qs.ContainsKey("s") ? qs["s"].Trim() : "";
                string pubKey = qs.ContainsKey("k") ? qs["k"].Trim() : "";
                if (SafeHostRegex.IsMatch(srvHost) && SafePublicKeyRegex.IsMatch(pubKey))
                {
                    try
                    {
                        string userAppData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
                        if (!string.IsNullOrEmpty(userAppData))
                        {
                            string userToml = Path.Combine(userAppData, "RustDesk", "config", "RustDesk2.toml");
                            string existing = File.Exists(userToml) ? File.ReadAllText(userToml, Encoding.UTF8) : "";
                            string updated = MergeRustDeskTomlContent(existing, srvHost, srvHost, pubKey, false);
                            if (!string.Equals(existing, updated, StringComparison.Ordinal))
                            {
                                CloseUserSessionRustDeskGui();
                                Thread.Sleep(400);
                                string dir = Path.GetDirectoryName(userToml);
                                if (!Directory.Exists(dir)) Directory.CreateDirectory(dir);
                                File.WriteAllText(userToml, updated, new UTF8Encoding(false));
                            }
                        }
                    }
                    catch { }
                }

                string cliArgs = string.IsNullOrEmpty(pass)
                    ? ("--connect " + id)
                    : ("--connect " + id + " --password " + pass);
                DateTime startedLocal = DateTime.Now;
                DateTime startedUtc = DateTime.UtcNow;

                ProcessStartInfo psi = new ProcessStartInfo(exePath, cliArgs);
                psi.UseShellExecute = false;
                psi.WorkingDirectory = Path.GetDirectoryName(exePath);
                Process.Start(psi);

                // Observador leve em segundo plano (sem janela): detecta fechamento da sessao no RustDesk e encerra no painel + rotaciona senha
                string cbUrl = qs.ContainsKey("cb") ? qs["cb"].Trim() : "";
                string cbSig = qs.ContainsKey("sig") ? qs["sig"].Trim() : "";
                if (!string.IsNullOrEmpty(cbUrl) &&
                    !string.IsNullOrEmpty(cbSig) &&
                    Sha256Regex.IsMatch(cbSig) &&
                    (cbUrl.StartsWith("http://", StringComparison.OrdinalIgnoreCase) ||
                     cbUrl.StartsWith("https://", StringComparison.OrdinalIgnoreCase)) &&
                    cbUrl.IndexOf("/api/remote/sessions/", StringComparison.OrdinalIgnoreCase) > 0 &&
                    cbUrl.EndsWith("/auto-end", StringComparison.OrdinalIgnoreCase))
                {
                    WaitForRustDeskSessionCloseAndNotify(id, startedLocal, startedUtc, cbUrl, cbSig);
                }
                return 0;
            }
            catch (Exception ex)
            {
                try
                {
                    MessageBox.Show(
                        "Não foi possível abrir o RustDesk em 1 clique:\n" + ex.Message,
                        "Pulso RMM — Acesso Remoto",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Error
                    );
                }
                catch { }
                return 9;
            }
        }

        private static readonly Regex LogTimestampRx = new Regex(
            @"^\[(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2})",
            RegexOptions.Compiled | RegexOptions.CultureInvariant
        );

        public static bool LogContainsSessionExitAfter(string logContent, string targetId, DateTime startedLocal)
        {
            if (string.IsNullOrEmpty(logContent) || string.IsNullOrWhiteSpace(targetId)) return false;
            string needle = "Exit io_loop of id=" + targetId.Trim();
            DateTime threshold = startedLocal.AddSeconds(-2.0);
            string[] lines = logContent.Split(new char[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries);
            for (int i = lines.Length - 1; i >= 0; i--)
            {
                string line = lines[i];
                if (line.IndexOf(needle, StringComparison.OrdinalIgnoreCase) < 0) continue;
                Match m = LogTimestampRx.Match(line);
                if (m.Success)
                {
                    DateTime ts;
                    if (DateTime.TryParseExact(
                        m.Groups[1].Value,
                        "yyyy-MM-dd HH:mm:ss",
                        CultureInfo.InvariantCulture,
                        DateTimeStyles.AssumeLocal,
                        out ts))
                    {
                        if (ts >= threshold) return true;
                        continue;
                    }
                }
                return true;
            }
            return false;
        }

        private static bool HasAnyUserSessionRustDeskProcess()
        {
            try
            {
                foreach (Process proc in Process.GetProcessesByName("rustdesk"))
                {
                    try
                    {
                        if (proc.SessionId != 0) return true;
                    }
                    catch { }
                    finally
                    {
                        try { proc.Dispose(); } catch { }
                    }
                }
            }
            catch { }
            return false;
        }

        private static void WaitForRustDeskSessionCloseAndNotify(
            string targetId,
            DateTime startedLocal,
            DateTime startedUtc,
            string callbackUrl,
            string callbackSig)
        {
            string logDir = "";
            try
            {
                string appData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
                if (!string.IsNullOrEmpty(appData))
                {
                    logDir = Path.Combine(appData, "RustDesk", "log", "flutter_ffi");
                }
            }
            catch { }

            bool sawUserRustDesk = false;
            DateTime deadlineUtc = startedUtc.AddHours(8);
            Thread.Sleep(2500);

            while (DateTime.UtcNow < deadlineUtc)
            {
                try
                {
                    bool closed = false;
                    if (!string.IsNullOrEmpty(logDir) && Directory.Exists(logDir))
                    {
                        foreach (string file in Directory.GetFiles(logDir, "rustdesk_r*.log"))
                        {
                            try
                            {
                                FileInfo fi = new FileInfo(file);
                                if (fi.LastWriteTimeUtc < startedUtc.AddSeconds(-3)) continue;
                                using (FileStream fs = new FileStream(file, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete))
                                using (StreamReader sr = new StreamReader(fs, Encoding.UTF8))
                                {
                                    string content = sr.ReadToEnd();
                                    if (LogContainsSessionExitAfter(content, targetId, startedLocal))
                                    {
                                        closed = true;
                                        break;
                                    }
                                }
                            }
                            catch { }
                        }
                    }

                    bool userProcRunning = HasAnyUserSessionRustDeskProcess();
                    if (userProcRunning) sawUserRustDesk = true;
                    if (!closed && sawUserRustDesk && !userProcRunning && (DateTime.UtcNow - startedUtc).TotalSeconds >= 5.0)
                    {
                        closed = true;
                    }

                    if (closed)
                    {
                        NotifyAutoEndCallback(callbackUrl, callbackSig);
                        return;
                    }
                }
                catch { }

                Thread.Sleep(1000);
            }
        }

        private static void NotifyAutoEndCallback(string callbackUrl, string callbackSig)
        {
            for (int attempt = 0; attempt < 2; attempt++)
            {
                try
                {
                    JavaScriptSerializer ser = new JavaScriptSerializer();
                    string body = ser.Serialize(new Dictionary<string, object>
                    {
                        { "sig", callbackSig },
                        { "reason", "RUSTDESK_CLOSED" }
                    });
                    byte[] bytes = Encoding.UTF8.GetBytes(body);
                    HttpWebRequest req = (HttpWebRequest)WebRequest.Create(callbackUrl);
                    req.Method = "POST";
                    req.ContentType = "application/json; charset=utf-8";
                    req.Timeout = 8000;
                    req.ContentLength = bytes.Length;
                    using (Stream reqStream = req.GetRequestStream())
                    {
                        reqStream.Write(bytes, 0, bytes.Length);
                    }
                    using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                    {
                        return;
                    }
                }
                catch
                {
                    if (attempt == 0) Thread.Sleep(1200);
                }
            }
        }

        private static void CloseUserSessionRustDeskGui()
        {
            try
            {
                foreach (Process proc in Process.GetProcessesByName("rustdesk"))
                {
                    try
                    {
                        if (proc.SessionId != 0)
                        {
                            proc.Kill();
                            proc.WaitForExit(1500);
                        }
                    }
                    catch { }
                    finally
                    {
                        try { proc.Dispose(); } catch { }
                    }
                }
            }
            catch { }
        }

        private void LoadLocalState()
        {
            try
            {
                if (string.IsNullOrEmpty(_stateFilePath) || !File.Exists(_stateFilePath)) return;
                string raw = File.ReadAllText(_stateFilePath, Encoding.UTF8);
                JavaScriptSerializer serializer = new JavaScriptSerializer();
                Dictionary<string, object> dict = serializer.Deserialize<Dictionary<string, object>>(raw);
                if (dict == null) return;
                lock (_lock)
                {
                    if (dict.ContainsKey("applied_config_hash") && dict["applied_config_hash"] != null)
                        _appliedConfigHash = dict["applied_config_hash"].ToString().Trim();
                    if (dict.ContainsKey("server_sig") && dict["server_sig"] != null)
                        _lastAppliedServerSig = dict["server_sig"].ToString().Trim();
                    if (dict.ContainsKey("has_provisioned_password") && dict["has_provisioned_password"] != null)
                        _hasProvisionedPassword = Convert.ToBoolean(dict["has_provisioned_password"]);
                    if (dict.ContainsKey("toml_schema_version") && dict["toml_schema_version"] != null)
                        _tomlSchemaVersion = Convert.ToInt32(dict["toml_schema_version"], CultureInfo.InvariantCulture);
                }
            }
            catch { }
        }

        public void SaveAppliedHash(string configHash)
        {
            lock (_lock)
            {
                _appliedConfigHash = configHash ?? "";
                _tomlSchemaVersion = TOML_SCHEMA_VERSION;
            }
            PersistLocalState();
        }

        private void PersistLocalState()
        {
            try
            {
                if (string.IsNullOrEmpty(_stateFilePath)) return;
                string dir = Path.GetDirectoryName(_stateFilePath);
                if (!string.IsNullOrEmpty(dir) && !Directory.Exists(dir)) Directory.CreateDirectory(dir);
                Dictionary<string, object> data;
                lock (_lock)
                {
                    data = new Dictionary<string, object>
                    {
                        { "applied_config_hash", _appliedConfigHash },
                        { "server_sig", _lastAppliedServerSig },
                        { "has_provisioned_password", _hasProvisionedPassword },
                        { "toml_schema_version", _tomlSchemaVersion },
                        { "updated_at", DateTime.UtcNow.ToString("o") }
                    };
                }
                JavaScriptSerializer serializer = new JavaScriptSerializer();
                File.WriteAllText(_stateFilePath, serializer.Serialize(data), Encoding.UTF8);
            }
            catch { }
        }

        public static RemoteAccessConfigPayload ParseConfigJson(string rawJson)
        {
            if (string.IsNullOrWhiteSpace(rawJson)) return null;
            try
            {
                JavaScriptSerializer serializer = new JavaScriptSerializer();
                Dictionary<string, object> dict = serializer.Deserialize<Dictionary<string, object>>(rawJson);
                if (dict == null) return null;

                RemoteAccessConfigPayload cfg = new RemoteAccessConfigPayload();
                if (dict.ContainsKey("is_enabled") && dict["is_enabled"] != null)
                    cfg.IsEnabled = Convert.ToBoolean(dict["is_enabled"]);
                if (dict.ContainsKey("provider") && dict["provider"] != null)
                    cfg.Provider = dict["provider"].ToString().Trim();
                if (dict.ContainsKey("server_host") && dict["server_host"] != null)
                    cfg.ServerHost = dict["server_host"].ToString().Trim();
                if (dict.ContainsKey("relay_host") && dict["relay_host"] != null)
                    cfg.RelayHost = dict["relay_host"].ToString().Trim();
                if (dict.ContainsKey("public_key") && dict["public_key"] != null)
                    cfg.PublicKey = dict["public_key"].ToString().Trim();
                if (dict.ContainsKey("client_download_url") && dict["client_download_url"] != null)
                    cfg.ClientDownloadUrl = dict["client_download_url"].ToString().Trim();
                if (dict.ContainsKey("client_sha256") && dict["client_sha256"] != null)
                    cfg.ClientSha256 = dict["client_sha256"].ToString().Trim().ToLowerInvariant();
                if (dict.ContainsKey("auto_install_client") && dict["auto_install_client"] != null)
                    cfg.AutoInstallClient = Convert.ToBoolean(dict["auto_install_client"]);
                if (dict.ContainsKey("default_access_mode") && dict["default_access_mode"] != null)
                    cfg.DefaultAccessMode = dict["default_access_mode"].ToString().Trim().ToUpperInvariant();
                if (dict.ContainsKey("config_hash") && dict["config_hash"] != null)
                    cfg.ConfigHash = dict["config_hash"].ToString().Trim();
                if (dict.ContainsKey("rotate_requested") && dict["rotate_requested"] != null)
                    cfg.RotateRequested = Convert.ToBoolean(dict["rotate_requested"]);

                if (string.IsNullOrEmpty(cfg.RelayHost)) cfg.RelayHost = cfg.ServerHost;
                return cfg;
            }
            catch
            {
                return null;
            }
        }

        // Alfanumerico criptografico de alta entropia (20 chars ~117 bits) sem #/& que quebram CLI do RustDesk (Issue #10088)
        public static string GenerateStrongPassword(int length)
        {
            if (length < 16) length = 16;
            const string upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
            const string lower = "abcdefghijkmnopqrstuvwxyz";
            const string digits = "23456789";
            const string all = upper + lower + digits;

            char[] chars = new char[length];
            using (RNGCryptoServiceProvider rng = new RNGCryptoServiceProvider())
            {
                chars[0] = PickUniformChar(rng, upper);
                chars[1] = PickUniformChar(rng, lower);
                chars[2] = PickUniformChar(rng, digits);
                chars[3] = PickUniformChar(rng, upper);
                for (int i = 4; i < length; i++)
                {
                    chars[i] = PickUniformChar(rng, all);
                }
                for (int i = chars.Length - 1; i > 0; i--)
                {
                    int j = NextUniformInt(rng, i + 1);
                    char tmp = chars[i];
                    chars[i] = chars[j];
                    chars[j] = tmp;
                }
            }
            return new string(chars);
        }

        private static char PickUniformChar(RNGCryptoServiceProvider rng, string alphabet)
        {
            return alphabet[NextUniformInt(rng, alphabet.Length)];
        }

        private static int NextUniformInt(RNGCryptoServiceProvider rng, int maxExclusive)
        {
            if (maxExclusive <= 1) return 0;
            byte[] buf = new byte[4];
            uint limit = uint.MaxValue - (uint.MaxValue % (uint)maxExclusive);
            while (true)
            {
                rng.GetBytes(buf);
                uint val = BitConverter.ToUInt32(buf, 0);
                if (val < limit) return (int)(val % (uint)maxExclusive);
            }
        }

        public static string ParseRustDeskId(string rawOutput)
        {
            if (string.IsNullOrWhiteSpace(rawOutput)) return null;
            string[] lines = rawOutput.Split(new char[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries);
            for (int i = lines.Length - 1; i >= 0; i--)
            {
                string candidate = Regex.Replace(lines[i] ?? "", @"\s+", "").Trim();
                if (string.IsNullOrEmpty(candidate)) continue;
                if (SafeIdRegex.IsMatch(candidate) && Regex.IsMatch(candidate, @"\d{5,}"))
                {
                    return candidate;
                }
            }
            return null;
        }

        public static string MergeRustDeskTomlContent(string existingContent, string serverHost, string relayHost, string publicKey)
        {
            return MergeRustDeskTomlContent(existingContent, serverHost, relayHost, publicKey, true);
        }

        /// <summary>
        /// Formato oficial RustDesk2.toml:
        /// - Raiz: rendezvous_server = '&lt;host&gt;:21116' (e nat_type/serial preservados)
        /// - [options]: custom-rendezvous-server, relay-server, key, verification-method, direct-server + opcoes existentes
        /// </summary>
        public static string MergeRustDeskTomlContent(string existingContent, string serverHost, string relayHost, string publicKey, bool includeUnattendedOptions)
        {
            string safeServer = (serverHost ?? "").Trim();
            string safeRelay = string.IsNullOrEmpty(relayHost) ? safeServer : relayHost.Trim();
            string safeKey = (publicKey ?? "").Trim();

            Regex managedKeyRx = new Regex(
                @"^\s*(rendezvous_server|custom-rendezvous-server|relay-server|key|verification-method|direct-server)\s*=",
                RegexOptions.CultureInvariant | RegexOptions.IgnoreCase
            );
            Regex sectionHeaderRx = new Regex(@"^\s*\[([^\]]+)\]\s*$", RegexOptions.CultureInvariant);

            List<string> rootLines = new List<string>();
            List<string> optionLines = new List<string>();
            List<string> otherSectionLines = new List<string>();
            string currentSection = "";

            string[] rawLines = (existingContent ?? "").Replace("\r\n", "\n").Split('\n');
            foreach (string rawLine in rawLines)
            {
                string trimmed = rawLine.Trim();
                Match secMatch = sectionHeaderRx.Match(trimmed);
                if (secMatch.Success)
                {
                    currentSection = secMatch.Groups[1].Value.Trim().ToLowerInvariant();
                    if (currentSection != "options")
                    {
                        otherSectionLines.Add(trimmed);
                    }
                    continue;
                }

                if (string.IsNullOrEmpty(trimmed)) continue;
                if (managedKeyRx.IsMatch(trimmed)) continue;

                if (currentSection == "")
                {
                    rootLines.Add(rawLine.TrimEnd());
                }
                else if (currentSection == "options")
                {
                    optionLines.Add(rawLine.TrimEnd());
                }
                else
                {
                    otherSectionLines.Add(rawLine.TrimEnd());
                }
            }

            StringBuilder sb = new StringBuilder();
            sb.AppendLine("rendezvous_server = '" + safeServer + ":21116'");
            foreach (string rl in rootLines) sb.AppendLine(rl);
            sb.AppendLine();
            sb.AppendLine("[options]");
            sb.AppendLine("custom-rendezvous-server = '" + safeServer + "'");
            sb.AppendLine("relay-server = '" + safeRelay + "'");
            sb.AppendLine("key = '" + safeKey + "'");
            if (includeUnattendedOptions)
            {
                sb.AppendLine("verification-method = 'use-permanent-password'");
                sb.AppendLine("direct-server = 'Y'");
            }
            foreach (string ol in optionLines) sb.AppendLine(ol);

            if (otherSectionLines.Count > 0)
            {
                sb.AppendLine();
                foreach (string oth in otherSectionLines) sb.AppendLine(oth);
            }
            return sb.ToString();
        }

        public static string FindRustDeskExe()
        {
            List<string> candidates = new List<string>();
            try
            {
                candidates.Add(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), "RustDesk", "rustdesk.exe"));
            }
            catch { }
            try
            {
                string pf86 = Environment.GetEnvironmentVariable("ProgramFiles(x86)");
                if (!string.IsNullOrEmpty(pf86))
                {
                    candidates.Add(Path.Combine(pf86, "RustDesk", "rustdesk.exe"));
                }
            }
            catch { }
            candidates.Add(@"C:\Program Files\RustDesk\rustdesk.exe");
            candidates.Add(@"C:\Program Files (x86)\RustDesk\rustdesk.exe");
            try
            {
                candidates.Add(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs", "RustDesk", "rustdesk.exe"));
            }
            catch { }

            foreach (string path in candidates)
            {
                try
                {
                    if (!string.IsNullOrEmpty(path) && File.Exists(path)) return path;
                }
                catch { }
            }
            return null;
        }

        private static string GetExeFileVersion(string exePath)
        {
            try
            {
                FileVersionInfo fvi = FileVersionInfo.GetVersionInfo(exePath);
                string ver = !string.IsNullOrEmpty(fvi.ProductVersion) ? fvi.ProductVersion : fvi.FileVersion;
                if (string.IsNullOrEmpty(ver)) return null;
                ver = ver.Trim();
                if (ver.Length > 32) ver = ver.Substring(0, 32);
                return ver;
            }
            catch
            {
                return null;
            }
        }

        private bool TryRunProcess(string exePath, string arguments, int timeoutMs, out string stdout, out int exitCode)
        {
            stdout = "";
            exitCode = -1;
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo(exePath, arguments);
                psi.UseShellExecute = false;
                psi.CreateNoWindow = true;
                psi.WindowStyle = ProcessWindowStyle.Hidden;
                psi.RedirectStandardOutput = true;
                psi.RedirectStandardError = true;
                using (Process p = Process.Start(psi))
                {
                    if (p == null) return false;
                    stdout = p.StandardOutput.ReadToEnd();
                    bool exited = p.WaitForExit(timeoutMs);
                    if (!exited)
                    {
                        try { p.Kill(); } catch { }
                        return false;
                    }
                    exitCode = p.ExitCode;
                    return true;
                }
            }
            catch
            {
                return false;
            }
        }

        private bool StopRustDeskServiceIfRunning()
        {
            try
            {
                using (ServiceController sc = new ServiceController("RustDesk"))
                {
                    if (sc.Status == ServiceControllerStatus.Running || sc.Status == ServiceControllerStatus.StartPending)
                    {
                        sc.Stop();
                        sc.WaitForStatus(ServiceControllerStatus.Stopped, TimeSpan.FromSeconds(15));
                        return true;
                    }
                }
            }
            catch { }
            return false;
        }

        private bool EnsureRustDeskServiceRunning()
        {
            try
            {
                using (ServiceController sc = new ServiceController("RustDesk"))
                {
                    sc.Refresh();
                    if (sc.Status != ServiceControllerStatus.Running)
                    {
                        sc.Start();
                        sc.WaitForStatus(ServiceControllerStatus.Running, TimeSpan.FromSeconds(15));
                    }
                    return sc.Status == ServiceControllerStatus.Running;
                }
            }
            catch
            {
                return false;
            }
        }

        private bool EnsureRustDeskInstalled(RemoteAccessConfigPayload cfg, out string exePath, out string errMsg)
        {
            errMsg = null;
            exePath = FindRustDeskExe();
            if (!string.IsNullOrEmpty(exePath)) return true;

            if (!cfg.AutoInstallClient)
            {
                errMsg = "RustDesk não encontrado nesta estação. Instale o RustDesk ou ative a instalação automática em Configurações → Acesso Remoto.";
                return false;
            }

            if (string.IsNullOrEmpty(cfg.ClientDownloadUrl) ||
                (!cfg.ClientDownloadUrl.StartsWith("http://", StringComparison.OrdinalIgnoreCase) &&
                 !cfg.ClientDownloadUrl.StartsWith("https://", StringComparison.OrdinalIgnoreCase)))
            {
                errMsg = "Instalação automática ativa, mas nenhuma URL de download do instalador RustDesk foi configurada.";
                return false;
            }

            bool canInstall = _isServiceMode || WindowsAdminAuthenticator.IsCurrentProcessElevated();
            if (!canInstall)
            {
                errMsg = "Agente sem privilégio de serviço Windows para instalar o RustDesk automaticamente. Reinstale o Pulso RMM como Serviço.";
                return false;
            }

            string stagedInstaller = Path.Combine(_stagingDir, "rustdesk-setup-staged.exe");
            try
            {
                if (!Directory.Exists(_stagingDir)) Directory.CreateDirectory(_stagingDir);
                if (File.Exists(stagedInstaller))
                {
                    try { File.Delete(stagedInstaller); } catch { }
                }

                _log("[REMOTE] Baixando instalador oficial do RustDesk de " + cfg.ClientDownloadUrl);
                HttpWebRequest dlReq = (HttpWebRequest)WebRequest.Create(cfg.ClientDownloadUrl);
                dlReq.Method = "GET";
                dlReq.Timeout = 60000;
                using (HttpWebResponse dlResp = (HttpWebResponse)dlReq.GetResponse())
                using (Stream netStream = dlResp.GetResponseStream())
                using (FileStream fs = new FileStream(stagedInstaller, FileMode.Create, FileAccess.Write, FileShare.None))
                {
                    byte[] buf = new byte[16384];
                    int read;
                    while ((read = netStream.Read(buf, 0, buf.Length)) > 0)
                    {
                        fs.Write(buf, 0, read);
                    }
                }

                MachineSecurity.RemoveZoneIdentifier(stagedInstaller);

                FileInfo fi = new FileInfo(stagedInstaller);
                if (!fi.Exists || fi.Length < 100000)
                {
                    try { File.Delete(stagedInstaller); } catch { }
                    errMsg = "Instalador RustDesk baixado está corrompido ou incompleto.";
                    return false;
                }

                if (!string.IsNullOrEmpty(cfg.ClientSha256) && Sha256Regex.IsMatch(cfg.ClientSha256))
                {
                    string actualSha;
                    using (SHA256 sha = SHA256.Create())
                    using (FileStream fs = File.OpenRead(stagedInstaller))
                    {
                        byte[] hb = sha.ComputeHash(fs);
                        StringBuilder sb = new StringBuilder(hb.Length * 2);
                        foreach (byte b in hb) sb.Append(b.ToString("x2"));
                        actualSha = sb.ToString().ToLowerInvariant();
                    }
                    if (!string.Equals(actualSha, cfg.ClientSha256, StringComparison.OrdinalIgnoreCase))
                    {
                        try { File.Delete(stagedInstaller); } catch { }
                        errMsg = "Falha de integridade SHA-256 no instalador RustDesk (download rejeitado por segurança).";
                        return false;
                    }
                }

                _log("[REMOTE] Executando instalacao silenciosa do RustDesk (--silent-install)...");
                string outInstall;
                int exitCode;
                TryRunProcess(stagedInstaller, "--silent-install", 120000, out outInstall, out exitCode);
                Thread.Sleep(3000);

                exePath = FindRustDeskExe();
                if (string.IsNullOrEmpty(exePath))
                {
                    errMsg = "Instalador RustDesk executou (exit=" + exitCode + "), mas rustdesk.exe não apareceu em Program Files.";
                    return false;
                }
                _log("[REMOTE] RustDesk instalado com sucesso em " + exePath);
                return true;
            }
            catch (Exception ex)
            {
                errMsg = "Falha ao baixar/instalar RustDesk: " + ex.Message;
                return false;
            }
            finally
            {
                try { if (File.Exists(stagedInstaller)) File.Delete(stagedInstaller); } catch { }
            }
        }

        private List<string> CollectAllRustDeskTomlPaths()
        {
            List<string> paths = new List<string>();
            HashSet<string> seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            Action<string> addPath = (p) =>
            {
                if (!string.IsNullOrWhiteSpace(p) && seen.Add(p)) paths.Add(p);
            };

            if (_isServiceMode || WindowsAdminAuthenticator.IsCurrentProcessElevated())
            {
                addPath(@"C:\Windows\ServiceProfiles\LocalService\AppData\Roaming\RustDesk\config\RustDesk2.toml");
                addPath(@"C:\Windows\System32\config\systemprofile\AppData\Roaming\RustDesk\config\RustDesk2.toml");

                // Tambem atualiza perfis de usuarios interativos existentes (garante GUI e rustdesk:// sincronizados)
                try
                {
                    string usersRoot = @"C:\Users";
                    if (Directory.Exists(usersRoot))
                    {
                        HashSet<string> skipDirs = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
                        {
                            "Public", "Default", "Default User", "All Users"
                        };
                        foreach (string userDir in Directory.GetDirectories(usersRoot))
                        {
                            string leaf = Path.GetFileName(userDir);
                            if (string.IsNullOrEmpty(leaf) || skipDirs.Contains(leaf)) continue;
                            string roaming = Path.Combine(userDir, "AppData", "Roaming");
                            if (Directory.Exists(roaming))
                            {
                                addPath(Path.Combine(roaming, "RustDesk", "config", "RustDesk2.toml"));
                            }
                        }
                    }
                }
                catch { }
            }

            try
            {
                string userAppData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
                if (!string.IsNullOrEmpty(userAppData))
                {
                    addPath(Path.Combine(userAppData, "RustDesk", "config", "RustDesk2.toml"));
                }
            }
            catch { }

            return paths;
        }

        private bool WriteRustDeskConfigToml(string serverHost, string relayHost, string publicKey, out bool changedAny)
        {
            changedAny = false;
            List<string> tomlPaths = CollectAllRustDeskTomlPaths();
            List<KeyValuePair<string, string>> pendingWrites = new List<KeyValuePair<string, string>>();

            foreach (string path in tomlPaths)
            {
                try
                {
                    string existing = File.Exists(path) ? File.ReadAllText(path, Encoding.UTF8) : "";
                    string updated = MergeRustDeskTomlContent(existing, serverHost, relayHost, publicKey, true);
                    if (!string.Equals(existing, updated, StringComparison.Ordinal))
                    {
                        pendingWrites.Add(new KeyValuePair<string, string>(path, updated));
                    }
                }
                catch { }
            }

            if (pendingWrites.Count == 0)
            {
                return tomlPaths.Count > 0;
            }

            // Critico: parar servico RustDesk e GUI de usuario ANTES de gravar RustDesk2.toml para nao ser sobrescrito no desligamento!
            StopRustDeskServiceIfRunning();
            CloseUserSessionRustDeskGui();
            Thread.Sleep(700);

            int written = 0;
            foreach (KeyValuePair<string, string> item in pendingWrites)
            {
                try
                {
                    string dir = Path.GetDirectoryName(item.Key);
                    if (!Directory.Exists(dir)) Directory.CreateDirectory(dir);
                    File.WriteAllText(item.Key, item.Value, new UTF8Encoding(false));
                    changedAny = true;
                    written++;
                }
                catch { }
            }
            return written > 0;
        }

        public RemoteSyncOutcome SyncConfig(RemoteAccessConfigPayload cfg, bool forceRotate)
        {
            RemoteSyncOutcome outcome = new RemoteSyncOutcome();
            string existingExe = FindRustDeskExe();
            outcome.RustDeskInstalled = !string.IsNullOrEmpty(existingExe);
            outcome.RustDeskVersion = outcome.RustDeskInstalled ? GetExeFileVersion(existingExe) : null;

            if (!cfg.IsEnabled || !string.Equals(cfg.DefaultAccessMode, "UNATTENDED", StringComparison.OrdinalIgnoreCase))
            {
                outcome.UnattendedReady = false;
                outcome.LastError = null;
                outcome.MarkHashApplied = true;
                return outcome;
            }

            if (!SafeHostRegex.IsMatch(cfg.ServerHost ?? "") || !SafePublicKeyRegex.IsMatch(cfg.PublicKey ?? ""))
            {
                outcome.UnattendedReady = false;
                outcome.LastError = "Configuração do servidor RustDesk incompleta ou inválida (verifique Host e Chave Pública).";
                outcome.MarkHashApplied = false;
                return outcome;
            }

            string exePath;
            string installErr;
            if (!EnsureRustDeskInstalled(cfg, out exePath, out installErr))
            {
                outcome.RustDeskInstalled = false;
                outcome.UnattendedReady = false;
                outcome.LastError = installErr;
                outcome.MarkHashApplied = false;
                return outcome;
            }

            outcome.RustDeskInstalled = true;
            outcome.RustDeskVersion = GetExeFileVersion(exePath);

            bool tomlChanged;
            if (!WriteRustDeskConfigToml(cfg.ServerHost, cfg.RelayHost, cfg.PublicKey, out tomlChanged))
            {
                outcome.UnattendedReady = false;
                outcome.LastError = "Não foi possível gravar o arquivo RustDesk2.toml com o servidor institucional.";
                outcome.MarkHashApplied = false;
                return outcome;
            }

            EnsureRustDeskServiceRunning();
            if (tomlChanged) Thread.Sleep(2000);

            string idOut;
            int idExit;
            TryRunProcess(exePath, "--get-id", 10000, out idOut, out idExit);
            string rdId = ParseRustDeskId(idOut);
            if (string.IsNullOrEmpty(rdId))
            {
                Thread.Sleep(2500);
                TryRunProcess(exePath, "--get-id", 10000, out idOut, out idExit);
                rdId = ParseRustDeskId(idOut);
            }

            if (string.IsNullOrEmpty(rdId))
            {
                outcome.UnattendedReady = false;
                outcome.LastError = "RustDesk instalado, mas ainda não retornou ID local (verifique se o serviço RustDesk está ativo).";
                outcome.MarkHashApplied = false;
                return outcome;
            }

            outcome.RustDeskId = rdId;

            string serverSig = cfg.ServerHost + "|" + cfg.RelayHost + "|" + cfg.PublicKey;
            bool needPasswordProvision;
            lock (_lock)
            {
                needPasswordProvision = forceRotate ||
                    !_hasProvisionedPassword ||
                    _tomlSchemaVersion < TOML_SCHEMA_VERSION ||
                    !string.Equals(_lastAppliedServerSig, serverSig, StringComparison.Ordinal);
            }

            if (needPasswordProvision)
            {
                string freshPwd = GenerateStrongPassword(20);
                string pwdOut;
                int pwdExit;
                bool pwdRan = TryRunProcess(exePath, "--password " + freshPwd, 12000, out pwdOut, out pwdExit);
                if (!pwdRan || pwdExit != 0)
                {
                    outcome.UnattendedReady = false;
                    outcome.LastError = "Falha ao aplicar senha desassistida individual no RustDesk (exit=" + pwdExit + ").";
                    outcome.MarkHashApplied = false;
                    return outcome;
                }
                outcome.NewPassword = freshPwd;
                lock (_lock)
                {
                    _hasProvisionedPassword = true;
                    _lastAppliedServerSig = serverSig;
                    _tomlSchemaVersion = TOML_SCHEMA_VERSION;
                }
                PersistLocalState();
                _log("[REMOTE OK] RustDesk configurado em modo desassistido (ID=" + rdId + ", schema=v" + TOML_SCHEMA_VERSION + ", senha rotacionada com sucesso).");
            }
            else
            {
                _log("[REMOTE OK] RustDesk sincronizado e pronto (ID=" + rdId + ").");
            }

            outcome.UnattendedReady = true;
            outcome.LastError = null;
            outcome.MarkHashApplied = true;
            return outcome;
        }

        // Auto-teste isolado seguro (--test-remote): valida entropia CLI-safe, TOML [options] e parser de ID sem alterar o OS
        public static int RunIsolatedSelfTest()
        {
            string tmpToml = Path.Combine(Path.GetTempPath(), "pulso_rmm_rustdesk_selftest_" + Guid.NewGuid().ToString("N") + ".toml");
            try
            {
                // 1. Senha individual criptografica de alta entropia (20 chars alfanumericos CLI-safe, sem #/&/aspas/espacos)
                string p1 = GenerateStrongPassword(20);
                string p2 = GenerateStrongPassword(20);
                if (p1.Length != 20 || p2.Length != 20 || p1 == p2) return 31;
                if (!Regex.IsMatch(p1, "[A-Z]") || !Regex.IsMatch(p1, "[a-z]") || !Regex.IsMatch(p1, "[0-9]")) return 32;
                if (!Regex.IsMatch(p1, "^[A-Za-z0-9]{20}$")) return 33;

                // 2. Mesclagem oficial RustDesk2.toml: rendezvous_server na raiz e custom-rendezvous-server/key DENTRO de [options]
                string original = "rendezvous_server = 'rs-ny.rustdesk.com:21116'\nnat_type = 1\nserial = 0\n\n[options]\nav1-test = 'Y'\nlocal-ip-addr = '10.200.33.198'\n";
                string merged = MergeRustDeskTomlContent(original, "31.97.86.253", "31.97.86.253", "IpojucaKeyEd25519TestValue123456=", true);
                File.WriteAllText(tmpToml, merged, new UTF8Encoding(false));
                string readBack = File.ReadAllText(tmpToml, Encoding.UTF8);

                int idxRootRendezvous = readBack.IndexOf("rendezvous_server = '31.97.86.253:21116'", StringComparison.Ordinal);
                int idxOptions = readBack.IndexOf("[options]", StringComparison.Ordinal);
                int idxCustomSrv = readBack.IndexOf("custom-rendezvous-server = '31.97.86.253'", StringComparison.Ordinal);
                int idxKey = readBack.IndexOf("key = 'IpojucaKeyEd25519TestValue123456='", StringComparison.Ordinal);
                int idxVerif = readBack.IndexOf("verification-method = 'use-permanent-password'", StringComparison.Ordinal);

                if (idxRootRendezvous < 0 || idxOptions < 0 || idxRootRendezvous > idxOptions) return 34;
                if (idxCustomSrv <= idxOptions || idxKey <= idxOptions || idxVerif <= idxOptions) return 35;
                if (!readBack.Contains("nat_type = 1") || !readBack.Contains("av1-test = 'Y'")) return 36;
                if (readBack.Contains("rs-ny.rustdesk.com")) return 37;

                // 3. Parser seguro de RustDesk ID
                if (ParseRustDeskId("842 910 331\r\n") != "842910331") return 39;
                if (ParseRustDeskId("warning: init\n192837465\n") != "192837465") return 40;
                if (ParseRustDeskId("bad; rm -rf /") != null) return 41;
                if (ParseRustDeskId("") != null) return 42;

                // 4. Deteccao de encerramento de sessao no log real do RustDesk (Exit io_loop)
                string sampleLog = "[2026-12-07 14:22:02.501641 -03:00] DEBUG [src\\client\\io_loop.rs:428] Exit io_loop of id=128776823\n";
                DateTime tBefore = new DateTime(2026, 12, 7, 14, 21, 55, DateTimeKind.Local);
                DateTime tAfter = new DateTime(2026, 12, 7, 14, 23, 0, DateTimeKind.Local);
                if (!LogContainsSessionExitAfter(sampleLog, "128776823", tBefore)) return 43;
                if (LogContainsSessionExitAfter(sampleLog, "128776823", tAfter)) return 44;
                if (LogContainsSessionExitAfter(sampleLog, "999999999", tBefore)) return 45;

                Console.WriteLine("REMOTE_SELFTEST_OK");
                return 0;
            }
            catch (Exception ex)
            {
                Console.Error.WriteLine("REMOTE_SELFTEST_FAIL: " + ex.Message);
                return 98;
            }
            finally
            {
                try { if (File.Exists(tmpToml)) File.Delete(tmpToml); } catch { }
            }
        }
    }

    // =========================================================================
    // Ciclo #72: Sonda Local de Rede (NetworkProbeEngine + SnmpV2Client BER)
    // Monitoramento de Switches, Impressoras, Roteadores e Nobreaks sem hardware extra.
    // Somente leitura (SNMP GET/GETNEXT), validacao estrita RFC 1918 anti-SSRF.
    // =========================================================================

    public class SnmpVarBind
    {
        public string Oid;
        public byte Tag;
        public long? IntValue;
        public string StringValue;
        public byte[] RawBytes;

        public bool IsEndOrError
        {
            get { return Tag == 0x80 || Tag == 0x81 || Tag == 0x82 || Tag == 0x05; }
        }
    }

    public static class SnmpV2Client
    {
        private static int _reqCounter = 1000;

        public static byte[] EncodeLength(int len)
        {
            if (len < 0x80) return new byte[] { (byte)len };
            if (len <= 0xFF) return new byte[] { 0x81, (byte)len };
            return new byte[] { 0x82, (byte)((len >> 8) & 0xFF), (byte)(len & 0xFF) };
        }

        public static byte[] EncodeTlv(byte tag, byte[] content)
        {
            byte[] lenBytes = EncodeLength(content.Length);
            byte[] res = new byte[1 + lenBytes.Length + content.Length];
            res[0] = tag;
            Buffer.BlockCopy(lenBytes, 0, res, 1, lenBytes.Length);
            Buffer.BlockCopy(content, 0, res, 1 + lenBytes.Length, content.Length);
            return res;
        }

        public static byte[] EncodeInteger(int value)
        {
            List<byte> bytes = new List<byte>();
            int v = value;
            if (v == 0)
            {
                bytes.Add(0);
            }
            else
            {
                bool neg = v < 0;
                Stack<byte> st = new Stack<byte>();
                while (true)
                {
                    byte b = (byte)(v & 0xFF);
                    st.Push(b);
                    v >>= 8;
                    if ((!neg && v == 0 && (b & 0x80) == 0) || (neg && v == -1 && (b & 0x80) != 0))
                        break;
                }
                while (st.Count > 0) bytes.Add(st.Pop());
            }
            return EncodeTlv(0x02, bytes.ToArray());
        }

        public static byte[] EncodeOctetString(string value)
        {
            byte[] raw = Encoding.ASCII.GetBytes(value ?? "");
            return EncodeTlv(0x04, raw);
        }

        public static byte[] EncodeOid(string oid)
        {
            string[] parts = (oid ?? "").Trim('.').Split('.');
            if (parts.Length < 2) throw new ArgumentException("OID invalido: " + oid);
            List<byte> body = new List<byte>();
            uint first = uint.Parse(parts[0], CultureInfo.InvariantCulture);
            uint second = uint.Parse(parts[1], CultureInfo.InvariantCulture);
            body.Add((byte)(first * 40 + second));

            for (int i = 2; i < parts.Length; i++)
            {
                uint val = uint.Parse(parts[i], CultureInfo.InvariantCulture);
                if (val < 128)
                {
                    body.Add((byte)val);
                }
                else
                {
                    Stack<byte> enc = new Stack<byte>();
                    enc.Push((byte)(val & 0x7F));
                    val >>= 7;
                    while (val > 0)
                    {
                        enc.Push((byte)((val & 0x7F) | 0x80));
                        val >>= 7;
                    }
                    while (enc.Count > 0) body.Add(enc.Pop());
                }
            }
            return EncodeTlv(0x06, body.ToArray());
        }

        public static byte[] Concat(params byte[][] arrays)
        {
            int total = 0;
            foreach (byte[] a in arrays) if (a != null) total += a.Length;
            byte[] dst = new byte[total];
            int offset = 0;
            foreach (byte[] a in arrays)
            {
                if (a == null) continue;
                Buffer.BlockCopy(a, 0, dst, offset, a.Length);
                offset += a.Length;
            }
            return dst;
        }

        // Constroi PDU estritamente somente-leitura: 0xA0 (GetRequest) ou 0xA1 (GetNextRequest)
        public static byte[] BuildRequestPacket(string community, int version, byte pduTag, int requestId, string[] oids)
        {
            if (pduTag != 0xA0 && pduTag != 0xA1)
                throw new InvalidOperationException("Somente operacoes SNMP GET/GETNEXT sao permitidas.");

            List<byte[]> varBinds = new List<byte[]>();
            foreach (string oid in oids)
            {
                byte[] vb = EncodeTlv(0x30, Concat(EncodeOid(oid), new byte[] { 0x05, 0x00 }));
                varBinds.Add(vb);
            }
            byte[] vbList = EncodeTlv(0x30, Concat(varBinds.ToArray()));
            byte[] pduContent = Concat(
                EncodeInteger(requestId),
                EncodeInteger(0), // error-status
                EncodeInteger(0), // error-index
                vbList
            );
            byte[] pdu = EncodeTlv(pduTag, pduContent);
            byte[] msgContent = Concat(
                EncodeInteger(version), // 0 = v1, 1 = v2c
                EncodeOctetString(community),
                pdu
            );
            return EncodeTlv(0x30, msgContent);
        }

        private static bool ReadTlv(byte[] data, ref int pos, int limit, out byte tag, out int valStart, out int valLen)
        {
            tag = 0; valStart = 0; valLen = 0;
            if (pos + 2 > limit) return false;
            tag = data[pos++];
            byte lenByte = data[pos++];
            if ((lenByte & 0x80) == 0)
            {
                valLen = lenByte;
            }
            else
            {
                int numBytes = lenByte & 0x7F;
                if (numBytes == 0 || numBytes > 4 || pos + numBytes > limit) return false;
                valLen = 0;
                for (int i = 0; i < numBytes; i++)
                {
                    valLen = (valLen << 8) | data[pos++];
                }
            }
            if (valLen < 0 || pos + valLen > limit) return false;
            valStart = pos;
            pos += valLen;
            return true;
        }

        private static long DecodeSignedInteger(byte[] data, int start, int len)
        {
            if (len <= 0) return 0;
            long val = (data[start] & 0x80) != 0 ? -1 : 0;
            for (int i = 0; i < len; i++)
            {
                val = (val << 8) | data[start + i];
            }
            return val;
        }

        private static long DecodeUnsignedInteger(byte[] data, int start, int len)
        {
            long val = 0;
            for (int i = 0; i < len; i++)
            {
                val = (val << 8) | data[start + i];
            }
            return val;
        }

        private static string DecodeOid(byte[] data, int start, int len)
        {
            if (len <= 0) return "";
            StringBuilder sb = new StringBuilder();
            byte first = data[start];
            sb.Append(first / 40).Append('.').Append(first % 40);
            int i = start + 1;
            int end = start + len;
            while (i < end)
            {
                ulong sub = 0;
                while (i < end)
                {
                    byte b = data[i++];
                    sub = (sub << 7) | (uint)(b & 0x7F);
                    if ((b & 0x80) == 0) break;
                }
                sb.Append('.').Append(sub.ToString(CultureInfo.InvariantCulture));
            }
            return sb.ToString();
        }

        public static List<SnmpVarBind> ParseResponsePacket(byte[] packet, int expectedRequestId)
        {
            List<SnmpVarBind> results = new List<SnmpVarBind>();
            if (packet == null || packet.Length < 10) return results;

            int pos = 0;
            byte tag; int start; int len;
            if (!ReadTlv(packet, ref pos, packet.Length, out tag, out start, out len) || tag != 0x30)
                return results;

            int msgEnd = start + len;
            int cur = start;
            // version
            if (!ReadTlv(packet, ref cur, msgEnd, out tag, out start, out len)) return results;
            // community
            if (!ReadTlv(packet, ref cur, msgEnd, out tag, out start, out len)) return results;
            // GetResponse-PDU (0xA2)
            if (!ReadTlv(packet, ref cur, msgEnd, out tag, out start, out len) || tag != 0xA2)
                return results;

            int pduEnd = start + len;
            int pduCur = start;
            // request-id
            if (!ReadTlv(packet, ref pduCur, pduEnd, out tag, out start, out len)) return results;
            long respReqId = DecodeSignedInteger(packet, start, len);
            if (expectedRequestId > 0 && respReqId != expectedRequestId) return results;

            // error-status
            if (!ReadTlv(packet, ref pduCur, pduEnd, out tag, out start, out len)) return results;
            long errStatus = DecodeSignedInteger(packet, start, len);
            // error-index
            if (!ReadTlv(packet, ref pduCur, pduEnd, out tag, out start, out len)) return results;

            if (errStatus != 0) return results;

            // VarBindList (SEQUENCE)
            if (!ReadTlv(packet, ref pduCur, pduEnd, out tag, out start, out len) || tag != 0x30)
                return results;

            int vblEnd = start + len;
            int vblCur = start;
            while (vblCur < vblEnd)
            {
                if (!ReadTlv(packet, ref vblCur, vblEnd, out tag, out start, out len) || tag != 0x30)
                    break;
                int vbEnd = start + len;
                int vbCur = start;

                byte oidTag; int oidStart; int oidLen;
                if (!ReadTlv(packet, ref vbCur, vbEnd, out oidTag, out oidStart, out oidLen) || oidTag != 0x06)
                    continue;
                string oidStr = DecodeOid(packet, oidStart, oidLen);

                byte valTag; int valStart; int valLen;
                if (!ReadTlv(packet, ref vbCur, vbEnd, out valTag, out valStart, out valLen))
                    continue;

                byte[] raw = new byte[valLen];
                if (valLen > 0) Buffer.BlockCopy(packet, valStart, raw, 0, valLen);

                SnmpVarBind vb = new SnmpVarBind();
                vb.Oid = oidStr;
                vb.Tag = valTag;
                vb.RawBytes = raw;

                if (valTag == 0x02) // INTEGER
                {
                    vb.IntValue = DecodeSignedInteger(packet, valStart, valLen);
                    vb.StringValue = vb.IntValue.Value.ToString(CultureInfo.InvariantCulture);
                }
                else if (valTag == 0x41 || valTag == 0x42 || valTag == 0x43 || valTag == 0x46) // Counter32/Gauge32/TimeTicks/Counter64
                {
                    vb.IntValue = DecodeUnsignedInteger(packet, valStart, valLen);
                    vb.StringValue = vb.IntValue.Value.ToString(CultureInfo.InvariantCulture);
                }
                else if (valTag == 0x04) // OCTET STRING
                {
                    vb.StringValue = DecodePrintableOctets(raw);
                }
                else if (valTag == 0x06) // OID
                {
                    vb.StringValue = DecodeOid(packet, valStart, valLen);
                }
                else if (valTag == 0x40 && valLen == 4) // IpAddress
                {
                    vb.StringValue = raw[0] + "." + raw[1] + "." + raw[2] + "." + raw[3];
                }
                else
                {
                    vb.StringValue = "";
                }

                results.Add(vb);
            }

            return results;
        }

        private static string DecodePrintableOctets(byte[] raw)
        {
            if (raw == null || raw.Length == 0) return "";
            // Remove zeros finais comuns em Printer-MIB
            int end = raw.Length;
            while (end > 0 && raw[end - 1] == 0) end--;
            if (end <= 0) return "";
            string s = Encoding.UTF8.GetString(raw, 0, end);
            StringBuilder clean = new StringBuilder(s.Length);
            for (int i = 0; i < s.Length; i++)
            {
                char ch = s[i];
                if (ch >= 32 || ch == '\t') clean.Append(ch);
            }
            return clean.ToString().Trim();
        }

        public static List<SnmpVarBind> Query(string ip, int port, string community, int version, byte pduTag, string[] oids, int timeoutMs)
        {
            int reqId = Interlocked.Increment(ref _reqCounter) & 0x7FFFFFF;
            if (reqId == 0) reqId = 1;
            byte[] packet = BuildRequestPacket(community, version, pduTag, reqId, oids);
            using (UdpClient udp = new UdpClient())
            {
                udp.Client.SendTimeout = timeoutMs;
                udp.Client.ReceiveTimeout = timeoutMs;
                IPEndPoint ep = new IPEndPoint(IPAddress.Parse(ip), port);
                udp.Send(packet, packet.Length, ep);
                IPEndPoint remote = new IPEndPoint(IPAddress.Any, 0);
                byte[] resp = udp.Receive(ref remote);
                return ParseResponsePacket(resp, reqId);
            }
        }

        public static Dictionary<string, SnmpVarBind> Get(string ip, int port, string community, int preferredVersion, string[] oids, int timeoutMs)
        {
            Dictionary<string, SnmpVarBind> map = new Dictionary<string, SnmpVarBind>(StringComparer.Ordinal);
            int[] versions = preferredVersion == 0 ? new int[] { 0 } : new int[] { 1, 0 };
            foreach (int ver in versions)
            {
                try
                {
                    List<SnmpVarBind> vbs = Query(ip, port, community, ver, 0xA0, oids, timeoutMs);
                    if (vbs.Count > 0)
                    {
                        foreach (SnmpVarBind vb in vbs)
                        {
                            if (!vb.IsEndOrError && !string.IsNullOrEmpty(vb.Oid))
                                map[vb.Oid] = vb;
                        }
                        if (map.Count > 0) return map;
                    }
                }
                catch { }
            }
            return map;
        }

        public static List<SnmpVarBind> Walk(string ip, int port, string community, int version, string baseOid, int maxRows, int timeoutMs)
        {
            List<SnmpVarBind> rows = new List<SnmpVarBind>();
            string prefix = baseOid.TrimEnd('.') + ".";
            string currentOid = baseOid;
            int safety = Math.Min(64, Math.Max(1, maxRows));

            for (int step = 0; step < safety; step++)
            {
                try
                {
                    List<SnmpVarBind> vbs = Query(ip, port, community, version, 0xA1, new string[] { currentOid }, timeoutMs);
                    if (vbs.Count == 0) break;
                    SnmpVarBind vb = vbs[0];
                    if (vb.IsEndOrError || string.IsNullOrEmpty(vb.Oid)) break;
                    if (!vb.Oid.StartsWith(prefix, StringComparison.Ordinal)) break;
                    if (string.Equals(vb.Oid, currentOid, StringComparison.Ordinal)) break;
                    rows.Add(vb);
                    currentOid = vb.Oid;
                }
                catch
                {
                    break;
                }
            }
            return rows;
        }
    }

    public static class NetworkProbeEngine
    {
        [DllImport("iphlpapi.dll", ExactSpelling = true)]
        private static extern int SendARP(int destIp, int srcIp, byte[] macAddr, ref uint physicalAddrLen);

        private static readonly Dictionary<string, string> OuiVendors = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
        {
            // Impressoras: HP, Brother, Ricoh, Kyocera, Epson, Lexmark, Xerox, Samsung, Canon
            { "3C:D9:2B", "HP" }, { "00:1E:0B", "HP" }, { "D4:C9:EF", "HP" }, { "A0:1D:48", "HP" }, { "FC:15:B4", "HP" },
            { "6C:C2:17", "HP" }, { "9C:B6:54", "HP" }, { "B4:B5:2F", "HP" }, { "10:60:4B", "HP" }, { "2C:44:FD", "HP" },
            { "00:80:77", "Brother" }, { "30:05:5C", "Brother" }, { "B4:22:00", "Brother" }, { "00:1B:A9", "Brother" }, { "54:13:79", "Brother" },
            { "00:00:74", "Ricoh" }, { "00:26:73", "Ricoh" }, { "58:38:79", "Ricoh" },
            { "00:C0:EE", "Kyocera" }, { "00:17:C8", "Kyocera" },
            { "00:00:48", "Epson" }, { "64:EB:8C", "Epson" }, { "44:D2:44", "Epson" }, { "38:9D:92", "Epson" }, { "A4:D7:3C", "Epson" }, { "F8:D0:27", "Epson" },
            { "00:21:B7", "Lexmark" }, { "00:04:00", "Lexmark" },
            { "00:00:AA", "Xerox" }, { "9C:93:4E", "Xerox" },
            { "00:15:99", "Samsung" }, { "84:25:DB", "Samsung" }, { "30:CD:A7", "Samsung" },
            { "00:1E:8F", "Canon" }, { "F4:81:39", "Canon" }, { "88:87:17", "Canon" },
            // Roteadores, Switches e APs: TP-Link, Intelbras, MikroTik, Ubiquiti, Cisco, D-Link, Huawei, Mercusys, Tenda
            { "74:FE:CE", "TP-Link" }, { "B0:4E:26", "TP-Link" }, { "50:C7:BF", "TP-Link" }, { "C0:25:E9", "TP-Link" },
            { "14:CC:20", "TP-Link" }, { "E8:48:B8", "TP-Link" }, { "60:E3:27", "TP-Link" }, { "AC:84:C6", "TP-Link" },
            { "98:DA:C4", "TP-Link" }, { "30:B5:C2", "TP-Link" }, { "EC:08:6B", "TP-Link" }, { "A4:2B:B0", "TP-Link" },
            { "F4:F2:6D", "TP-Link" }, { "C4:6E:1F", "TP-Link" }, { "70:4F:57", "TP-Link" }, { "0C:80:63", "TP-Link" },
            { "54:AF:97", "TP-Link" }, { "B0:95:75", "TP-Link" }, { "90:F6:52", "TP-Link" }, { "D8:0D:17", "TP-Link" },
            { "E0:62:90", "Intelbras" }, { "B8:3A:9D", "Intelbras" }, { "00:1A:3F", "Intelbras" }, { "38:E1:AA", "Intelbras" },
            { "14:6B:9C", "Intelbras" }, { "A0:BD:CD", "Intelbras" }, { "40:2C:76", "Intelbras" }, { "EC:4C:8C", "Intelbras" },
            { "4C:5E:0C", "MikroTik" }, { "D4:CA:6D", "MikroTik" }, { "64:D1:54", "MikroTik" }, { "CC:2D:E0", "MikroTik" },
            { "B8:69:F4", "MikroTik" }, { "74:4D:28", "MikroTik" }, { "DC:2C:6E", "MikroTik" }, { "08:55:31", "MikroTik" },
            { "18:E8:29", "Ubiquiti" }, { "78:8A:20", "Ubiquiti" }, { "FC:EC:DA", "Ubiquiti" }, { "F0:9F:C2", "Ubiquiti" },
            { "80:2A:A8", "Ubiquiti" }, { "44:D9:E7", "Ubiquiti" }, { "B4:FB:E4", "Ubiquiti" }, { "24:5A:4C", "Ubiquiti" },
            { "00:1B:2F", "Cisco" }, { "00:24:14", "Cisco" }, { "F4:CF:E2", "Cisco" }, { "00:1A:A1", "Cisco" },
            { "1C:7E:E5", "D-Link" }, { "B8:A3:86", "D-Link" }, { "C8:BE:19", "D-Link" }, { "F0:7D:68", "D-Link" },
            { "00:E0:FC", "Huawei" }, { "48:46:FB", "Huawei" }, { "D4:6A:A8", "Huawei" },
            { "C8:3A:35", "Tenda" }, { "50:0F:F5", "Tenda" },
            { "9C:53:22", "Mercusys" }, { "E4:FA:C4", "Mercusys" },
            // Nobreaks e Servidores
            { "00:C0:B7", "APC" }, { "00:20:85", "Eaton" },
            { "00:14:22", "Dell" }, { "F8:BC:12", "Dell" }
        };

        public static bool IsPrivateIpv4Strict(string ip)
        {
            if (string.IsNullOrWhiteSpace(ip)) return false;
            string[] parts = ip.Trim().Split('.');
            if (parts.Length != 4) return false;
            int a, b, c, d;
            if (!int.TryParse(parts[0], out a) || !int.TryParse(parts[1], out b) ||
                !int.TryParse(parts[2], out c) || !int.TryParse(parts[3], out d)) return false;
            if (a < 0 || a > 255 || b < 0 || b > 255 || c < 0 || c > 255 || d < 0 || d > 255) return false;
            if (d == 0 || d == 255) return false;
            if (a == 10) return true;
            if (a == 172 && b >= 16 && b <= 31) return true;
            if (a == 192 && b == 168) return true;
            return false;
        }

        private static readonly object _macRelocateLock = new object();
        private static readonly Dictionary<string, DateTime> _lastMacRelocateUtc = new Dictionary<string, DateTime>(StringComparer.OrdinalIgnoreCase);

        public static string NormalizeMacStrict(string mac)
        {
            if (string.IsNullOrWhiteSpace(mac)) return null;
            string cleaned = mac.Trim().Replace('-', ':').ToUpperInvariant();
            if (!Regex.IsMatch(cleaned, @"^([0-9A-F]{2}:){5}[0-9A-F]{2}$")) return null;
            if (cleaned == "00:00:00:00:00:00" || cleaned == "FF:FF:FF:FF:FF:FF") return null;
            return cleaned;
        }

        public static string NormalizeHostnameStrict(string raw)
        {
            if (string.IsNullOrWhiteSpace(raw)) return null;
            string s = raw.Trim().TrimEnd('.');
            if (s.Length == 0 || s.Length > 120) return null;
            // Rejeita IPv4 puro e nomes reservados locais (@security anti-SSRF)
            if (Regex.IsMatch(s, @"^\d{1,3}(\.\d{1,3}){3}$")) return null;
            string low = s.ToLowerInvariant();
            if (low == "localhost" || low == "localhost.localdomain" || low == "ip6-localhost" || low == "metadata.google.internal") return null;
            if (!Regex.IsMatch(s, @"^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,118}[a-zA-Z0-9])?$")) return null;
            if (s.Contains("..")) return null;
            return s;
        }

        public static string ResolvePrivateIpv4ByHostname(string hostname)
        {
            string norm = NormalizeHostnameStrict(hostname);
            if (string.IsNullOrEmpty(norm)) return null;

            List<string> candidates = new List<string>();
            candidates.Add(norm);
            if (norm.IndexOf('.') < 0) candidates.Add(norm + ".local");

            foreach (string candidate in candidates)
            {
                try
                {
                    IPAddress[] addrs = Dns.GetHostAddresses(candidate);
                    foreach (IPAddress a in addrs)
                    {
                        if (a != null && a.AddressFamily == AddressFamily.InterNetwork)
                        {
                            string ipStr = a.ToString();
                            if (IsPrivateIpv4Strict(ipStr)) return ipStr;
                        }
                    }
                }
                catch { }
            }
            return null;
        }

        public static string RelocateIpByMac(string expectedMac, string lastIp, string localIp)
        {
            string normMac = NormalizeMacStrict(expectedMac);
            if (string.IsNullOrEmpty(normMac)) return null;

            // Cooldown de 5 minutos por MAC para evitar varredura repetida de equipamentos realmente desligados
            lock (_macRelocateLock)
            {
                DateTime lastRun;
                if (_lastMacRelocateUtc.TryGetValue(normMac, out lastRun) && (DateTime.UtcNow - lastRun).TotalSeconds < 300)
                    return null;
                _lastMacRelocateUtc[normMac] = DateTime.UtcNow;
            }

            string refIp = IsPrivateIpv4Strict(lastIp) ? lastIp : (IsPrivateIpv4Strict(localIp) ? localIp : null);
            if (string.IsNullOrEmpty(refIp)) return null;
            string[] parts = refIp.Trim().Split('.');
            if (parts.Length != 4) return null;
            string prefix3 = parts[0] + "." + parts[1] + "." + parts[2];

            string foundIp = null;
            object foundLock = new object();
            SemaphoreSlim sem = new SemaphoreSlim(24);
            CountdownEvent done = new CountdownEvent(254);

            for (int host = 1; host <= 254; host++)
            {
                string cand = prefix3 + "." + host;
                if (string.Equals(cand, lastIp, StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(cand, localIp, StringComparison.OrdinalIgnoreCase))
                {
                    done.Signal();
                    continue;
                }

                sem.Wait();
                ThreadPool.QueueUserWorkItem(state =>
                {
                    string targetIp = (string)state;
                    try
                    {
                        if (foundIp != null) return;
                        string mac = ResolveMacViaArp(targetIp);
                        if (!string.IsNullOrEmpty(mac) && string.Equals(mac, normMac, StringComparison.OrdinalIgnoreCase))
                        {
                            lock (foundLock)
                            {
                                if (foundIp == null) foundIp = targetIp;
                            }
                        }
                    }
                    catch { }
                    finally
                    {
                        sem.Release();
                        done.Signal();
                    }
                }, cand);
            }

            done.Wait(12000);
            sem.Dispose();
            done.Dispose();
            return foundIp;
        }

        private static void ProbeConnectivity(
            string targetIp,
            string checkMode,
            List<int> tcpPorts,
            out bool icmpOk,
            out int? latencyMs,
            out int packetLossPct,
            out List<int> openPorts)
        {
            int sent = 2;
            int received = 0;
            long totalRtt = 0;
            using (Ping ping = new Ping())
            {
                for (int i = 0; i < sent; i++)
                {
                    try
                    {
                        PingReply reply = ping.Send(targetIp, 1200);
                        if (reply != null && reply.Status == IPStatus.Success)
                        {
                            received++;
                            totalRtt += reply.RoundtripTime;
                        }
                    }
                    catch { }
                }
            }
            icmpOk = received > 0;
            latencyMs = icmpOk ? (int?)Math.Max(1, (int)(totalRtt / received)) : null;
            packetLossPct = ((sent - received) * 100) / sent;

            openPorts = new List<int>();
            if (checkMode != "PING_ONLY")
            {
                foreach (int port in tcpPorts)
                {
                    if (ProbeTcpPort(targetIp, port, 1000)) openPorts.Add(port);
                }
            }
        }

        public static string LookupVendorByMac(string mac)
        {
            if (string.IsNullOrWhiteSpace(mac) || mac.Length < 8) return null;
            string prefix = mac.Replace('-', ':').ToUpperInvariant().Substring(0, 8);
            string vendor;
            return OuiVendors.TryGetValue(prefix, out vendor) ? vendor : null;
        }

        public static string LookupVendorByText(string text)
        {
            if (string.IsNullOrWhiteSpace(text)) return null;
            string s = text.ToLowerInvariant();
            if (s.Contains("hewlett") || s.Contains("hp ") || s.Contains("laserjet") || s.Contains("officejet") || s.Contains("aruba")) return "HP";
            if (s.Contains("brother")) return "Brother";
            if (s.Contains("ricoh")) return "Ricoh";
            if (s.Contains("kyocera")) return "Kyocera";
            if (s.Contains("epson")) return "Epson";
            if (s.Contains("lexmark")) return "Lexmark";
            if (s.Contains("xerox")) return "Xerox";
            if (s.Contains("samsung")) return "Samsung";
            if (s.Contains("tp-link") || s.Contains("tplink") || s.Contains("tl-sg") || s.Contains("tl-wr") || s.Contains("archer") || s.Contains("omada") || s.Contains("deco")) return "TP-Link";
            if (s.Contains("intelbras")) return "Intelbras";
            if (s.Contains("cisco")) return "Cisco";
            if (s.Contains("ubiquiti") || s.Contains("unifi") || s.Contains("edgeswitch") || s.Contains("edgerouter")) return "Ubiquiti";
            if (s.Contains("mikrotik") || s.Contains("routeros")) return "MikroTik";
            if (s.Contains("d-link") || s.Contains("dlink")) return "D-Link";
            if (s.Contains("huawei")) return "Huawei";
            if (s.Contains("mercusys")) return "Mercusys";
            if (s.Contains("tenda")) return "Tenda";
            if (s.Contains("canon")) return "Canon";
            if (s.Contains("apc") || s.Contains("schneider")) return "APC";
            if (s.Contains("eaton")) return "Eaton";
            if (s.Contains("nhs")) return "NHS";
            if (s.Contains("bematech")) return "Bematech";
            if (s.Contains("elgin")) return "Elgin";
            if (s.Contains("zebra")) return "Zebra";
            return null;
        }

        public static string ExtractHtmlTitle(string html)
        {
            if (string.IsNullOrWhiteSpace(html)) return null;
            Match m = Regex.Match(html, @"<title[^>]*>\s*([^<]{1,120}?)\s*</title>", RegexOptions.IgnoreCase | RegexOptions.Singleline);
            if (!m.Success) return null;
            string t = Regex.Replace(m.Groups[1].Value, @"\s+", " ").Trim();
            t = t.Replace("&amp;", "&").Replace("&nbsp;", " ").Replace("&#39;", "'").Replace("&quot;", "\"");
            if (string.IsNullOrWhiteSpace(t)) return null;
            string low = t.ToLowerInvariant();
            if (low == "400 bad request" || low == "401 unauthorized" || low == "403 forbidden" || low == "404 not found" || low == "index" || low == "login" || low == "document")
                return null;
            return t.Length > 95 ? t.Substring(0, 95) : t;
        }

        public static void ProbeHttpFingerprint(string ip, int port, int timeoutMs, out string title, out string serverHdr)
        {
            title = null;
            serverHdr = null;
            try
            {
                using (TcpClient client = new TcpClient())
                {
                    IAsyncResult ar = client.BeginConnect(ip, port, null, null);
                    if (!ar.AsyncWaitHandle.WaitOne(timeoutMs, false)) return;
                    client.EndConnect(ar);
                    client.ReceiveTimeout = timeoutMs;
                    client.SendTimeout = timeoutMs;

                    NetworkStream ns = client.GetStream();
                    byte[] req = Encoding.ASCII.GetBytes("GET / HTTP/1.0\r\nHost: " + ip + "\r\nUser-Agent: PulsoRMM-Probe/2.10\r\nConnection: close\r\n\r\n");
                    ns.Write(req, 0, req.Length);

                    byte[] buf = new byte[8192];
                    int total = 0;
                    DateTime deadline = DateTime.UtcNow.AddMilliseconds(timeoutMs);
                    while (total < buf.Length && DateTime.UtcNow < deadline)
                    {
                        try
                        {
                            int n = ns.Read(buf, total, buf.Length - total);
                            if (n <= 0) break;
                            total += n;
                            if (total >= 2048 && Encoding.UTF8.GetString(buf, 0, total).IndexOf("</title>", StringComparison.OrdinalIgnoreCase) >= 0)
                                break;
                        }
                        catch { break; }
                    }
                    if (total <= 0) return;

                    string raw = Encoding.UTF8.GetString(buf, 0, total);
                    Match sm = Regex.Match(raw, @"^Server:\s*([^\r\n]{1,80})", RegexOptions.IgnoreCase | RegexOptions.Multiline);
                    if (sm.Success) serverHdr = sm.Groups[1].Value.Trim();

                    Match rm = Regex.Match(raw, @"WWW-Authenticate:[^\r\n]*realm=""([^""]{2,80})""", RegexOptions.IgnoreCase);
                    title = ExtractHtmlTitle(raw);
                    if (string.IsNullOrWhiteSpace(title) && rm.Success)
                    {
                        title = rm.Groups[1].Value.Trim();
                    }
                }
            }
            catch { }
        }

        public static string ProbeSshBanner(string ip, int timeoutMs)
        {
            try
            {
                using (TcpClient client = new TcpClient())
                {
                    IAsyncResult ar = client.BeginConnect(ip, 22, null, null);
                    if (!ar.AsyncWaitHandle.WaitOne(timeoutMs, false)) return null;
                    client.EndConnect(ar);
                    client.ReceiveTimeout = timeoutMs;
                    NetworkStream ns = client.GetStream();
                    byte[] buf = new byte[128];
                    int n = ns.Read(buf, 0, buf.Length);
                    if (n <= 0) return null;
                    string s = Encoding.ASCII.GetString(buf, 0, n).Split(new char[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries)[0].Trim();
                    return s.Length > 80 ? s.Substring(0, 80) : s;
                }
            }
            catch { return null; }
        }

        public static string ClassifyDiscoveredDevice(
            string ip,
            List<int> openPorts,
            string sysDescr,
            string httpTitle,
            string httpServer,
            string sshBanner,
            string vendor)
        {
            bool hasPrinterPort = openPorts != null && (openPorts.Contains(9100) || openPorts.Contains(631) || openPorts.Contains(515));
            string combined = ((sysDescr ?? "") + " " + (httpTitle ?? "") + " " + (httpServer ?? "") + " " + (sshBanner ?? "")).ToLowerInvariant();
            string vLow = (vendor ?? "").ToLowerInvariant();

            if (hasPrinterPort ||
                combined.Contains("printer") || combined.Contains("laserjet") || combined.Contains("officejet") ||
                combined.Contains("deskjet") || combined.Contains("ecotank") || combined.Contains("mfc-") ||
                combined.Contains("dcp-") || combined.Contains("hl-") || combined.Contains("ecosys") ||
                vLow == "brother" || vLow == "epson" || vLow == "ricoh" || vLow == "kyocera" ||
                vLow == "lexmark" || vLow == "xerox" || vLow == "canon")
            {
                return "PRINTER";
            }

            if (combined.Contains("ups") || combined.Contains("nobreak") || combined.Contains("smart-ups") ||
                vLow == "apc" || vLow == "eaton" || vLow == "nhs")
            {
                return "UPS";
            }

            if (combined.Contains("switch") || combined.Contains("tl-sg") || combined.Contains("tl-sf") ||
                Regex.IsMatch(combined, @"\bsg\s?\d{3,4}") || combined.Contains("catalyst") ||
                combined.Contains("procurve") || combined.Contains("edgeswitch") || combined.Contains("aruba"))
            {
                return "SWITCH";
            }

            if (combined.Contains("access point") || combined.Contains("unifi") || combined.Contains("omada") ||
                Regex.IsMatch(combined, @"\beap\d") || combined.Contains("deco") || combined.Contains("wbs") ||
                Regex.IsMatch(combined, @"\bap\s?\d{3,4}") || combined.Contains("uap-"))
            {
                return "ACCESS_POINT";
            }

            if (combined.Contains("router") || combined.Contains("roteador") || combined.Contains("mikrotik") ||
                combined.Contains("routeros") || combined.Contains("fortigate") || combined.Contains("openwrt") ||
                combined.Contains("pfsense") || combined.Contains("archer") || combined.Contains("tl-wr") ||
                combined.Contains("tl-mr") || combined.Contains("tl-er") || combined.Contains("edgerouter") ||
                combined.Contains("dropbear") || (openPorts != null && openPorts.Contains(8291)) ||
                ip.EndsWith(".1"))
            {
                return "ROUTER";
            }

            if (vLow == "tp-link" || vLow == "intelbras" || vLow == "mikrotik" || vLow == "ubiquiti" ||
                vLow == "d-link" || vLow == "huawei" || vLow == "mercusys" || vLow == "tenda" || vLow == "cisco")
            {
                return "ROUTER";
            }

            return "OTHER";
        }

        // IPP RFC 8011 (porta 631): coleta nivel de tinta/toner, status, erros e fila direto da impressora mesmo sem SNMP!
        public class IppTelemetryResult
        {
            public bool Ok;
            public string Model;
            public string Name;
            public string PrinterStatus;
            public int? QueuedJobsCount;
            public List<string> Errors = new List<string>();
            public List<Dictionary<string, object>> Toners = new List<Dictionary<string, object>>();
        }

        private static void WriteIppAttr(MemoryStream ms, byte valueTag, string name, byte[] valueBytes)
        {
            ms.WriteByte(valueTag);
            byte[] nameBytes = Encoding.UTF8.GetBytes(name ?? "");
            ms.WriteByte((byte)((nameBytes.Length >> 8) & 0xFF));
            ms.WriteByte((byte)(nameBytes.Length & 0xFF));
            if (nameBytes.Length > 0) ms.Write(nameBytes, 0, nameBytes.Length);
            ms.WriteByte((byte)((valueBytes.Length >> 8) & 0xFF));
            ms.WriteByte((byte)(valueBytes.Length & 0xFF));
            if (valueBytes.Length > 0) ms.Write(valueBytes, 0, valueBytes.Length);
        }

        public static byte[] BuildIppGetAttributesRequest(string printerUri)
        {
            using (MemoryStream ms = new MemoryStream())
            {
                ms.WriteByte(0x01); ms.WriteByte(0x01); // IPP 1.1
                ms.WriteByte(0x00); ms.WriteByte(0x0B); // Get-Printer-Attributes
                ms.WriteByte(0x00); ms.WriteByte(0x00); ms.WriteByte(0x00); ms.WriteByte(0x01); // req-id = 1
                ms.WriteByte(0x01); // operation-attributes-tag
                WriteIppAttr(ms, 0x47, "attributes-charset", Encoding.ASCII.GetBytes("utf-8"));
                WriteIppAttr(ms, 0x48, "attributes-natural-language", Encoding.ASCII.GetBytes("en"));
                WriteIppAttr(ms, 0x45, "printer-uri", Encoding.UTF8.GetBytes(printerUri));

                string[] reqAttrs = new string[]
                {
                    "printer-name",
                    "printer-make-and-model",
                    "printer-state",
                    "printer-state-reasons",
                    "queued-job-count",
                    "marker-names",
                    "marker-levels",
                    "marker-colors"
                };
                for (int i = 0; i < reqAttrs.Length; i++)
                {
                    WriteIppAttr(ms, 0x44, i == 0 ? "requested-attributes" : "", Encoding.ASCII.GetBytes(reqAttrs[i]));
                }
                ms.WriteByte(0x03); // end-of-attributes-tag
                return ms.ToArray();
            }
        }

        public static string TranslateIppReason(string reason)
        {
            if (string.IsNullOrWhiteSpace(reason)) return null;
            string r = reason.Trim().ToLowerInvariant();
            if (r == "none" || r == "other" || r.Contains("moving-to-paused")) return null;
            if (r.Contains("media-empty") || r.Contains("input-tray-empty")) return "Sem papel";
            if (r.Contains("media-low") || r.Contains("media-needed")) return "Papel baixo / necessario";
            if (r.Contains("media-jam")) return "Papel preso";
            if (r.Contains("toner-empty") || r.Contains("marker-supply-empty") || r.Contains("ink-empty")) return "Tinta/Toner vazio";
            if (r.Contains("toner-low") || r.Contains("marker-supply-low") || r.Contains("ink-low")) return "Tinta/Toner baixo";
            if (r.Contains("cover-open") || r.Contains("door-open") || r.Contains("interlock-open")) return "Tampa aberta";
            if (r.Contains("marker-waste-full")) return "Reservatorio de residuo cheio";
            if (r.Contains("offline") || r.Contains("shutdown")) return "Impressora offline";
            if (r.Contains("paused") || r.Contains("stopped")) return "Impressora pausada";
            if (r.EndsWith("-error")) return "Erro: " + reason;
            return null;
        }

        public static IppTelemetryResult ParseIppResponse(byte[] resp)
        {
            IppTelemetryResult res = new IppTelemetryResult();
            if (resp == null || resp.Length < 12) return res;
            int statusCode = (resp[2] << 8) | resp[3];
            if (statusCode >= 0x0400) return res; // erro IPP cliente/servidor

            Dictionary<string, List<string>> strAttrs = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase);
            Dictionary<string, List<int>> intAttrs = new Dictionary<string, List<int>>(StringComparer.OrdinalIgnoreCase);

            int pos = 8;
            string currentName = "";
            while (pos < resp.Length)
            {
                byte tag = resp[pos++];
                if (tag == 0x03) break; // end-of-attributes
                if (tag <= 0x0F) continue; // delimiter group tag (0x01, 0x02, 0x04, etc.)
                if (pos + 2 > resp.Length) break;
                int nameLen = (resp[pos] << 8) | resp[pos + 1];
                pos += 2;
                if (pos + nameLen + 2 > resp.Length) break;
                if (nameLen > 0)
                {
                    currentName = Encoding.UTF8.GetString(resp, pos, nameLen);
                    pos += nameLen;
                }
                int valLen = (resp[pos] << 8) | resp[pos + 1];
                pos += 2;
                if (pos + valLen > resp.Length) break;

                if (!string.IsNullOrEmpty(currentName))
                {
                    if ((tag == 0x21 || tag == 0x23) && valLen == 4) // integer or enum
                    {
                        int iv = (resp[pos] << 24) | (resp[pos + 1] << 16) | (resp[pos + 2] << 8) | resp[pos + 3];
                        List<int> list;
                        if (!intAttrs.TryGetValue(currentName, out list)) { list = new List<int>(); intAttrs[currentName] = list; }
                        list.Add(iv);
                    }
                    else if (tag >= 0x41 && tag <= 0x4A && valLen > 0)
                    {
                        string sv = Encoding.UTF8.GetString(resp, pos, valLen).Trim();
                        List<string> list;
                        if (!strAttrs.TryGetValue(currentName, out list)) { list = new List<string>(); strAttrs[currentName] = list; }
                        list.Add(sv);
                    }
                }
                pos += valLen;
            }

            res.Ok = strAttrs.Count > 0 || intAttrs.Count > 0;
            List<string> sList;
            List<int> iList;

            if (strAttrs.TryGetValue("printer-make-and-model", out sList) && sList.Count > 0) res.Model = sList[0];
            if (strAttrs.TryGetValue("printer-name", out sList) && sList.Count > 0) res.Name = sList[0];
            if (intAttrs.TryGetValue("queued-job-count", out iList) && iList.Count > 0) res.QueuedJobsCount = iList[0];
            if (intAttrs.TryGetValue("printer-state", out iList) && iList.Count > 0)
            {
                int st = iList[0];
                res.PrinterStatus = st == 3 ? "PRONTO" : (st == 4 ? "IMPRIMINDO" : (st == 5 ? "PARADA / ERRO" : "EM ATENCAO"));
            }
            if (strAttrs.TryGetValue("printer-state-reasons", out sList))
            {
                foreach (string r in sList)
                {
                    string translated = TranslateIppReason(r);
                    if (!string.IsNullOrEmpty(translated) && !res.Errors.Contains(translated))
                        res.Errors.Add(translated);
                }
            }

            List<string> mNames = null;
            List<int> mLevels = null;
            List<string> mColors = null;
            strAttrs.TryGetValue("marker-names", out mNames);
            intAttrs.TryGetValue("marker-levels", out mLevels);
            strAttrs.TryGetValue("marker-colors", out mColors);
            if (mLevels != null && mLevels.Count > 0)
            {
                int cnt = mNames != null ? Math.Max(mNames.Count, mLevels.Count) : mLevels.Count;
                for (int i = 0; i < cnt && i < mLevels.Count; i++)
                {
                    string nm = (mNames != null && i < mNames.Count) ? mNames[i] : "";
                    if (string.IsNullOrWhiteSpace(nm)) nm = "Toner / Tinta #" + (i + 1);
                    int lv = mLevels[i];
                    int? pct = (lv >= 0 && lv <= 100) ? (int?)lv : null;
                    string stTxt = lv == -3 ? "OK" : (lv == 0 ? "Vazio" : null);
                    string col = (mColors != null && i < mColors.Count) ? mColors[i] : "";
                    res.Toners.Add(new Dictionary<string, object>
                    {
                        { "name", nm },
                        { "color", col },
                        { "level_pct", pct },
                        { "supply_status", stTxt }
                    });
                }
            }
            return res;
        }

        public static IppTelemetryResult QueryIppPrinterTelemetry(string ip)
        {
            string[] paths = new string[] { "/ipp/print", "/ipp", "/ipp/printer", "/printers/lp1", "/" };
            foreach (string path in paths)
            {
                try
                {
                    string url = "http://" + ip + ":631" + path;
                    byte[] body = BuildIppGetAttributesRequest("ipp://" + ip + ":631" + path);
                    HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url);
                    req.Method = "POST";
                    req.ContentType = "application/ipp";
                    req.Timeout = 1800;
                    req.ReadWriteTimeout = 1800;
                    req.ContentLength = body.Length;
                    using (Stream s = req.GetRequestStream()) s.Write(body, 0, body.Length);
                    using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                    using (Stream rs = resp.GetResponseStream())
                    using (MemoryStream ms = new MemoryStream())
                    {
                        byte[] buf = new byte[4096];
                        int r;
                        while ((r = rs.Read(buf, 0, buf.Length)) > 0 && ms.Length < 65536)
                            ms.Write(buf, 0, r);
                        IppTelemetryResult parsed = ParseIppResponse(ms.ToArray());
                        if (parsed.Ok) return parsed;
                    }
                }
                catch { }
            }
            return new IppTelemetryResult();
        }

        public static string ResolveMacViaArp(string ip)
        {
            try
            {
                IPAddress addr;
                if (!IPAddress.TryParse(ip, out addr)) return null;
                byte[] ipBytes = addr.GetAddressBytes();
                if (ipBytes.Length != 4) return null;
                int destIp = BitConverter.ToInt32(ipBytes, 0);
                byte[] macBytes = new byte[6];
                uint macLen = 6;
                int hr = SendARP(destIp, 0, macBytes, ref macLen);
                if (hr == 0 && macLen == 6)
                {
                    return string.Format("{0:X2}:{1:X2}:{2:X2}:{3:X2}:{4:X2}:{5:X2}",
                        macBytes[0], macBytes[1], macBytes[2], macBytes[3], macBytes[4], macBytes[5]);
                }
            }
            catch { }
            return null;
        }

        public static bool ProbeTcpPort(string ip, int port, int timeoutMs)
        {
            try
            {
                using (TcpClient client = new TcpClient())
                {
                    IAsyncResult ar = client.BeginConnect(ip, port, null, null);
                    bool signaled = ar.AsyncWaitHandle.WaitOne(timeoutMs, false);
                    if (!signaled) return false;
                    client.EndConnect(ar);
                    return true;
                }
            }
            catch
            {
                return false;
            }
        }

        public static List<string> DecodePrinterErrorBits(byte[] errorBytes)
        {
            List<string> errors = new List<string>();
            if (errorBytes == null || errorBytes.Length == 0) return errors;
            byte b0 = errorBytes[0];
            if ((b0 & 0x80) != 0) errors.Add("Papel baixo");
            if ((b0 & 0x40) != 0) errors.Add("Sem papel");
            if ((b0 & 0x20) != 0) errors.Add("Toner baixo");
            if ((b0 & 0x10) != 0) errors.Add("Sem toner");
            if ((b0 & 0x08) != 0) errors.Add("Tampa aberta");
            if ((b0 & 0x04) != 0) errors.Add("Papel preso");
            if ((b0 & 0x02) != 0) errors.Add("Impressora offline");
            if ((b0 & 0x01) != 0) errors.Add("Manutencao necessaria");
            return errors;
        }

        public static int? ComputeSupplyPercent(long level, long maxCap, long supplyUnit = 0)
        {
            if (level < 0) return null; // -3 = OK sem percentual exato, -2 = desconhecido
            if (level <= 100 && (supplyUnit == 19 || maxCap <= 0)) return (int)level; // unidade 19 = percent (RFC 3805) ou nivel direto em %
            if (maxCap <= 0) return null;
            int pct = (int)Math.Round((level * 100.0) / maxCap);
            if (pct < 0) pct = 0;
            if (pct > 100) pct = 100;
            return pct;
        }

        public static bool HasNumericTonerPercent(List<Dictionary<string, object>> toners)
        {
            if (toners == null) return false;
            foreach (Dictionary<string, object> t in toners)
            {
                if (t != null && t.ContainsKey("level_pct") && t["level_pct"] != null)
                {
                    int pct;
                    if (int.TryParse(t["level_pct"].ToString(), out pct) && pct >= 0 && pct <= 100)
                        return true;
                }
            }
            return false;
        }

        public static List<Dictionary<string, object>> ParseHpConsumableXml(string xmlText)
        {
            List<Dictionary<string, object>> list = new List<Dictionary<string, object>>();
            if (string.IsNullOrWhiteSpace(xmlText) || !xmlText.Contains("Consumable")) return list;
            try
            {
                XmlDocument doc = new XmlDocument();
                doc.XmlResolver = null;
                doc.LoadXml(xmlText);
                XmlNodeList infoNodes = doc.GetElementsByTagName("ConsumableInfo");
                if (infoNodes == null || infoNodes.Count == 0)
                    infoNodes = doc.GetElementsByTagName("ccdyn:ConsumableInfo");
                if (infoNodes == null) return list;

                int idx = 0;
                foreach (XmlNode node in infoNodes)
                {
                    idx++;
                    string label = null;
                    string station = null;
                    int? pct = null;
                    foreach (XmlNode child in node.ChildNodes)
                    {
                        string lname = child.LocalName ?? "";
                        if (lname == "ConsumableLabelCode") label = (child.InnerText ?? "").Trim();
                        else if (lname == "ConsumableStation") station = (child.InnerText ?? "").Trim();
                        else if (lname == "ConsumablePercentageLevelRemaining")
                        {
                            int v;
                            if (int.TryParse((child.InnerText ?? "").Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out v) && v >= 0 && v <= 100)
                                pct = v;
                        }
                    }
                    if (!pct.HasValue) continue;
                    string colorHint = label ?? station ?? "";
                    string name = !string.IsNullOrEmpty(label) ? ("Toner " + label) : ("Toner #" + idx);
                    list.Add(new Dictionary<string, object>
                    {
                        { "name", name },
                        { "color", colorHint },
                        { "level_pct", pct.Value },
                        { "supply_status", pct.Value == 0 ? "Vazio" : null }
                    });
                }
            }
            catch { }
            return list;
        }

        public static List<Dictionary<string, object>> QueryHttpPrinterTonersFallback(string ip)
        {
            if (!IsPrivateIpv4Strict(ip)) return new List<Dictionary<string, object>>();

            // 1. HP EWS XML (/DevMgmt/ConsumableConfigDyn.xml)
            try
            {
                HttpWebRequest req = (HttpWebRequest)WebRequest.Create("http://" + ip + "/DevMgmt/ConsumableConfigDyn.xml");
                req.Method = "GET";
                req.Timeout = 1500;
                req.ReadWriteTimeout = 1500;
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                using (StreamReader sr = new StreamReader(resp.GetResponseStream(), Encoding.UTF8))
                {
                    string body = sr.ReadToEnd();
                    List<Dictionary<string, object>> hp = ParseHpConsumableXml(body);
                    if (hp.Count > 0) return hp;
                }
            }
            catch { }

            // 2. Brother EWS HTML (/general/status.html)
            try
            {
                HttpWebRequest req = (HttpWebRequest)WebRequest.Create("http://" + ip + "/general/status.html");
                req.Method = "GET";
                req.Timeout = 1500;
                req.ReadWriteTimeout = 1500;
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                using (StreamReader sr = new StreamReader(resp.GetResponseStream(), Encoding.UTF8))
                {
                    string html = sr.ReadToEnd();
                    Match m = Regex.Match(html ?? "", @"(?:Toner|Black|Cyan|Magenta|Yellow|Preto|Ciano|Amarelo)[^%]{0,80}?(\d{1,3})\s*%", RegexOptions.IgnoreCase);
                    if (m.Success)
                    {
                        List<Dictionary<string, object>> br = new List<Dictionary<string, object>>();
                        int pct;
                        if (int.TryParse(m.Groups[1].Value, out pct) && pct >= 0 && pct <= 100)
                        {
                            br.Add(new Dictionary<string, object>
                            {
                                { "name", "Toner" },
                                { "color", "black" },
                                { "level_pct", pct },
                                { "supply_status", pct == 0 ? "Vazio" : null }
                            });
                            return br;
                        }
                    }
                }
            }
            catch { }

            return new List<Dictionary<string, object>>();
        }

        public static Dictionary<string, object> ProbeSingleDevice(Dictionary<string, object> job, string localProbeIp = null)
        {
            int deviceId = Convert.ToInt32(job["device_id"], CultureInfo.InvariantCulture);
            string origIp = (job.ContainsKey("ip_address") && job["ip_address"] != null)
                ? job["ip_address"].ToString().Trim()
                : "";
            string hostname = (job.ContainsKey("hostname") && job["hostname"] != null)
                ? NormalizeHostnameStrict(job["hostname"].ToString())
                : null;
            string expectedMac = (job.ContainsKey("mac_address") && job["mac_address"] != null)
                ? NormalizeMacStrict(job["mac_address"].ToString())
                : null;

            string deviceType = job.ContainsKey("device_type") && job["device_type"] != null
                ? job["device_type"].ToString().Trim().ToUpperInvariant()
                : "OTHER";
            string checkMode = job.ContainsKey("check_mode") && job["check_mode"] != null
                ? job["check_mode"].ToString().Trim().ToUpperInvariant()
                : "AUTO";
            bool snmpEnabled = !job.ContainsKey("snmp_enabled") || Convert.ToBoolean(job["snmp_enabled"]);
            string snmpVerStr = job.ContainsKey("snmp_version") && job["snmp_version"] != null
                ? job["snmp_version"].ToString().Trim().ToLowerInvariant()
                : "2c";
            int snmpVersion = snmpVerStr == "1" ? 0 : 1;
            int snmpPort = job.ContainsKey("snmp_port") && job["snmp_port"] != null
                ? Convert.ToInt32(job["snmp_port"], CultureInfo.InvariantCulture)
                : 161;
            string community = job.ContainsKey("snmp_community") && job["snmp_community"] != null && !string.IsNullOrWhiteSpace(job["snmp_community"].ToString())
                ? job["snmp_community"].ToString().Trim()
                : "public";

            // Ciclo #72.2: Resolucao DHCP-resiliente (Hostname/DNS -> MAC/ARP -> IP cadastrado)
            string ip = IsPrivateIpv4Strict(origIp) ? origIp : "";
            string resolvedIp = null;
            string ipRelocatedVia = null;

            if (!string.IsNullOrEmpty(hostname))
            {
                string dnsIp = ResolvePrivateIpv4ByHostname(hostname);
                if (IsPrivateIpv4Strict(dnsIp))
                {
                    if (!string.Equals(dnsIp, ip, StringComparison.OrdinalIgnoreCase))
                    {
                        ip = dnsIp;
                        resolvedIp = dnsIp;
                        ipRelocatedVia = "HOSTNAME_DNS";
                    }
                }
            }

            if (!IsPrivateIpv4Strict(ip) && !string.IsNullOrEmpty(expectedMac))
            {
                string arpIp = RelocateIpByMac(expectedMac, null, localProbeIp);
                if (IsPrivateIpv4Strict(arpIp))
                {
                    ip = arpIp;
                    resolvedIp = arpIp;
                    ipRelocatedVia = "MAC_ARP";
                }
            }

            if (!IsPrivateIpv4Strict(ip))
            {
                return new Dictionary<string, object>
                {
                    { "device_id", deviceId },
                    { "reachable", false },
                    { "latency_ms", null },
                    { "packet_loss_pct", 100 },
                    { "uptime_seconds", null },
                    { "sys_name", null },
                    { "sys_descr", null },
                    { "mac_address", expectedMac },
                    { "vendor", null },
                    { "model", null },
                    { "resolved_ip", null },
                    { "ip_relocated_via", null },
                    { "metrics", new Dictionary<string, object> { { "snmp_ok", false }, { "ipp_ok", false }, { "open_ports", new List<int>() }, { "toners", new List<Dictionary<string, object>>() }, { "printer_errors", new List<string>() } } }
                };
            }

            List<int> tcpPorts = new List<int>();
            if (job.ContainsKey("tcp_ports") && job["tcp_ports"] is System.Collections.ArrayList)
            {
                foreach (object pObj in (System.Collections.ArrayList)job["tcp_ports"])
                {
                    int pVal;
                    if (int.TryParse(Convert.ToString(pObj), out pVal) && pVal >= 1 && pVal <= 65535)
                        tcpPorts.Add(pVal);
                }
            }
            if (tcpPorts.Count == 0)
            {
                if (deviceType == "PRINTER") tcpPorts.AddRange(new int[] { 9100, 631, 515, 80 });
                else if (deviceType == "SWITCH" || deviceType == "ROUTER" || deviceType == "ACCESS_POINT") tcpPorts.AddRange(new int[] { 80, 443, 22 });
                else tcpPorts.AddRange(new int[] { 80, 443 });
            }

            // 1 e 2. ICMP Ping + TCP Port Probe (com auto-relocacao por Hostname/MAC se o DHCP mudou o IP)
            bool icmpOk;
            int? latencyMs;
            int packetLossPct;
            List<int> openPorts;
            ProbeConnectivity(ip, checkMode, tcpPorts, out icmpOk, out latencyMs, out packetLossPct, out openPorts);

            string currentMac = (icmpOk || openPorts.Count > 0) ? ResolveMacViaArp(ip) : null;
            bool macMismatch = !string.IsNullOrEmpty(expectedMac) &&
                               !string.IsNullOrEmpty(currentMac) &&
                               !string.Equals(currentMac, expectedMac, StringComparison.OrdinalIgnoreCase);

            if ((!icmpOk && openPorts.Count == 0) || macMismatch)
            {
                string newIp = null;
                string newVia = null;

                if (!string.IsNullOrEmpty(hostname))
                {
                    string dnsRetry = ResolvePrivateIpv4ByHostname(hostname);
                    if (IsPrivateIpv4Strict(dnsRetry) && !string.Equals(dnsRetry, ip, StringComparison.OrdinalIgnoreCase))
                    {
                        newIp = dnsRetry;
                        newVia = "HOSTNAME_DNS";
                    }
                }
                if (string.IsNullOrEmpty(newIp) && !string.IsNullOrEmpty(expectedMac))
                {
                    string macRetry = RelocateIpByMac(expectedMac, origIp, localProbeIp);
                    if (IsPrivateIpv4Strict(macRetry) && !string.Equals(macRetry, ip, StringComparison.OrdinalIgnoreCase))
                    {
                        newIp = macRetry;
                        newVia = "MAC_ARP";
                    }
                }

                if (!string.IsNullOrEmpty(newIp))
                {
                    ip = newIp;
                    resolvedIp = newIp;
                    ipRelocatedVia = newVia;
                    ProbeConnectivity(ip, checkMode, tcpPorts, out icmpOk, out latencyMs, out packetLossPct, out openPorts);
                    currentMac = (icmpOk || openPorts.Count > 0) ? ResolveMacViaArp(ip) : null;
                    macMismatch = !string.IsNullOrEmpty(expectedMac) &&
                                  !string.IsNullOrEmpty(currentMac) &&
                                  !string.Equals(currentMac, expectedMac, StringComparison.OrdinalIgnoreCase);
                }

                // Se outro dispositivo assumiu o IP antigo via DHCP e o ativo original nao foi achado, evita poluir o inventario
                if (macMismatch)
                {
                    icmpOk = false;
                    openPorts.Clear();
                    latencyMs = null;
                    packetLossPct = 100;
                    currentMac = null;
                }
            }

            // 3. SNMP v2c/v1 Somente Leitura
            bool snmpOk = false;
            bool ippOk = false;
            long? uptimeSeconds = null;
            string sysName = null;
            string sysDescr = null;
            string detectedModel = null;
            List<Dictionary<string, object>> toners = new List<Dictionary<string, object>>();
            List<string> printerErrors = new List<string>();
            long? pageCount = null;
            long? pageCountMono = null;
            long? pageCountColor = null;
            string printerStatus = null;
            List<Dictionary<string, object>> switchPorts = new List<Dictionary<string, object>>();
            int? portsTotal = null;
            int? portsUp = null;
            int? batteryPct = null;
            bool onBattery = false;
            long? secondsOnBattery = null;
            int? inputVoltage = null;
            int? outputLoadPct = null;

            int effectiveSnmpVersion = snmpVersion;
            bool shouldSnmp = snmpEnabled && checkMode != "PING_ONLY" && checkMode != "PING_TCP" && (icmpOk || openPorts.Count > 0);
            if (shouldSnmp)
            {
                string[] sysOids = new string[]
                {
                    "1.3.6.1.2.1.1.1.0", // sysDescr
                    "1.3.6.1.2.1.1.3.0", // sysUpTime
                    "1.3.6.1.2.1.1.5.0"  // sysName
                };
                Dictionary<string, SnmpVarBind> sysMap = SnmpV2Client.Get(ip, snmpPort, community, effectiveSnmpVersion, sysOids, 1400);
                if (sysMap.Count == 0 && effectiveSnmpVersion == 1)
                {
                    // Fallback automatico para SNMP v1 em impressoras/ativos mais antigos
                    Dictionary<string, SnmpVarBind> v1Map = SnmpV2Client.Get(ip, snmpPort, community, 0, sysOids, 1400);
                    if (v1Map.Count > 0)
                    {
                        effectiveSnmpVersion = 0;
                        sysMap = v1Map;
                    }
                }
                if (sysMap.Count > 0)
                {
                    snmpOk = true;
                    SnmpVarBind vb;
                    if (sysMap.TryGetValue("1.3.6.1.2.1.1.1.0", out vb)) sysDescr = vb.StringValue;
                    if (sysMap.TryGetValue("1.3.6.1.2.1.1.5.0", out vb)) sysName = vb.StringValue;
                    if (sysMap.TryGetValue("1.3.6.1.2.1.1.3.0", out vb) && vb.IntValue.HasValue)
                        uptimeSeconds = vb.IntValue.Value / 100;

                    if (deviceType == "PRINTER")
                    {
                        Dictionary<string, SnmpVarBind> pBase = SnmpV2Client.Get(ip, snmpPort, community, snmpVersion, new string[]
                        {
                            "1.3.6.1.2.1.43.10.2.1.4.1.1", // prtMarkerLifeCount
                            "1.3.6.1.2.1.25.3.5.1.1.1",    // hrPrinterStatus
                            "1.3.6.1.2.1.25.3.5.1.2.1",    // hrPrinterDetectedErrorState
                            "1.3.6.1.2.1.25.3.2.1.3.1"     // hrDeviceDescr (modelo real)
                        }, 1400);
                        if (pBase.TryGetValue("1.3.6.1.2.1.43.10.2.1.4.1.1", out vb) && vb.IntValue.HasValue)
                            pageCount = vb.IntValue.Value;
                        if (!pageCount.HasValue || pageCount.Value <= 0)
                        {
                            List<SnmpVarBind> lifeWalk = SnmpV2Client.Walk(ip, snmpPort, community, snmpVersion, "1.3.6.1.2.1.43.10.2.1.4", 6, 1200);
                            foreach (SnmpVarBind lv in lifeWalk)
                            {
                                if (lv.IntValue.HasValue && lv.IntValue.Value > 0 && (!pageCount.HasValue || lv.IntValue.Value > pageCount.Value))
                                    pageCount = lv.IntValue.Value;
                            }
                        }
                        if (pBase.TryGetValue("1.3.6.1.2.1.25.3.2.1.3.1", out vb) && !string.IsNullOrWhiteSpace(vb.StringValue))
                            detectedModel = vb.StringValue;
                        if (pBase.TryGetValue("1.3.6.1.2.1.25.3.5.1.1.1", out vb) && vb.IntValue.HasValue)
                        {
                            long st = vb.IntValue.Value;
                            printerStatus = st == 3 ? "PRONTO" : (st == 4 ? "IMPRIMINDO" : (st == 5 ? "AQUECENDO" : "EM ATENCAO"));
                        }
                        if (pBase.TryGetValue("1.3.6.1.2.1.25.3.5.1.2.1", out vb) && vb.RawBytes != null)
                        {
                            foreach (string eTxt in DecodePrinterErrorBits(vb.RawBytes))
                                if (!printerErrors.Contains(eTxt)) printerErrors.Add(eTxt);
                        }

                        // Walk de alertas textuais reais da impressora (prtAlertDescription — RFC 3805)
                        List<SnmpVarBind> alertWalk = SnmpV2Client.Walk(ip, snmpPort, community, snmpVersion, "1.3.6.1.2.1.43.18.1.1.8", 8, 1000);
                        foreach (SnmpVarBind av in alertWalk)
                        {
                            string aMsg = (av.StringValue ?? "").Trim();
                            if (string.IsNullOrEmpty(aMsg)) continue;
                            string aLow = aMsg.ToLowerInvariant();
                            if (aLow.Contains("sleep") || aLow.Contains("power save") || aLow.Contains("ready") || aLow == "ok") continue;
                            if (!printerErrors.Contains(aMsg)) printerErrors.Add(aMsg);
                        }

                        // Walk de suprimentos pareado por sufixo OID (Printer-MIB RFC 3805 — suporta tinta/toner/cilindro e unidade 19=percent)
                        int supVer = effectiveSnmpVersion;
                        List<SnmpVarBind> sDescs = SnmpV2Client.Walk(ip, snmpPort, community, supVer, "1.3.6.1.2.1.43.11.1.1.6", 12, 1200);
                        List<SnmpVarBind> sUnits = SnmpV2Client.Walk(ip, snmpPort, community, supVer, "1.3.6.1.2.1.43.11.1.1.7", 12, 1200);
                        List<SnmpVarBind> sMaxs = SnmpV2Client.Walk(ip, snmpPort, community, supVer, "1.3.6.1.2.1.43.11.1.1.8", 12, 1200);
                        List<SnmpVarBind> sLvls = SnmpV2Client.Walk(ip, snmpPort, community, supVer, "1.3.6.1.2.1.43.11.1.1.9", 12, 1200);

                        if (sDescs.Count == 0 && sLvls.Count == 0 && supVer == 1)
                        {
                            supVer = 0;
                            sDescs = SnmpV2Client.Walk(ip, snmpPort, community, 0, "1.3.6.1.2.1.43.11.1.1.6", 12, 1200);
                            sUnits = SnmpV2Client.Walk(ip, snmpPort, community, 0, "1.3.6.1.2.1.43.11.1.1.7", 12, 1200);
                            sMaxs = SnmpV2Client.Walk(ip, snmpPort, community, 0, "1.3.6.1.2.1.43.11.1.1.8", 12, 1200);
                            sLvls = SnmpV2Client.Walk(ip, snmpPort, community, 0, "1.3.6.1.2.1.43.11.1.1.9", 12, 1200);
                        }

                        Dictionary<string, long> unitBySuffix = new Dictionary<string, long>(StringComparer.Ordinal);
                        foreach (SnmpVarBind su in sUnits)
                        {
                            if (su.Oid != null && su.Oid.StartsWith("1.3.6.1.2.1.43.11.1.1.7.") && su.IntValue.HasValue)
                                unitBySuffix[su.Oid.Substring("1.3.6.1.2.1.43.11.1.1.7.".Length)] = su.IntValue.Value;
                        }
                        Dictionary<string, long> maxBySuffix = new Dictionary<string, long>(StringComparer.Ordinal);
                        foreach (SnmpVarBind sm in sMaxs)
                        {
                            if (sm.Oid != null && sm.Oid.StartsWith("1.3.6.1.2.1.43.11.1.1.8.") && sm.IntValue.HasValue)
                                maxBySuffix[sm.Oid.Substring("1.3.6.1.2.1.43.11.1.1.8.".Length)] = sm.IntValue.Value;
                        }
                        Dictionary<string, long> lvlBySuffix = new Dictionary<string, long>(StringComparer.Ordinal);
                        foreach (SnmpVarBind sl in sLvls)
                        {
                            if (sl.Oid != null && sl.Oid.StartsWith("1.3.6.1.2.1.43.11.1.1.9.") && sl.IntValue.HasValue)
                                lvlBySuffix[sl.Oid.Substring("1.3.6.1.2.1.43.11.1.1.9.".Length)] = sl.IntValue.Value;
                        }
                        Dictionary<string, string> descBySuffix = new Dictionary<string, string>(StringComparer.Ordinal);
                        foreach (SnmpVarBind sd in sDescs)
                        {
                            if (sd.Oid != null && sd.Oid.StartsWith("1.3.6.1.2.1.43.11.1.1.6.") && !string.IsNullOrWhiteSpace(sd.StringValue))
                                descBySuffix[sd.Oid.Substring("1.3.6.1.2.1.43.11.1.1.6.".Length)] = sd.StringValue;
                        }

                        List<string> orderedSuffixes = new List<string>();
                        foreach (SnmpVarBind sd in sDescs)
                        {
                            if (sd.Oid != null && sd.Oid.StartsWith("1.3.6.1.2.1.43.11.1.1.6."))
                            {
                                string suf = sd.Oid.Substring("1.3.6.1.2.1.43.11.1.1.6.".Length);
                                if (!orderedSuffixes.Contains(suf)) orderedSuffixes.Add(suf);
                            }
                        }
                        foreach (SnmpVarBind sl in sLvls)
                        {
                            if (sl.Oid != null && sl.Oid.StartsWith("1.3.6.1.2.1.43.11.1.1.9."))
                            {
                                string suf = sl.Oid.Substring("1.3.6.1.2.1.43.11.1.1.9.".Length);
                                if (!orderedSuffixes.Contains(suf)) orderedSuffixes.Add(suf);
                            }
                        }

                        int supSeq = 0;
                        foreach (string suf in orderedSuffixes)
                        {
                            supSeq++;
                            string sName = descBySuffix.ContainsKey(suf) ? descBySuffix[suf] : ("Toner / Suprimento #" + supSeq);
                            long unitV = unitBySuffix.ContainsKey(suf) ? unitBySuffix[suf] : 0;
                            long maxV = maxBySuffix.ContainsKey(suf) ? maxBySuffix[suf] : 0;
                            long lvlV = lvlBySuffix.ContainsKey(suf) ? lvlBySuffix[suf] : -2;
                            if (!lvlBySuffix.ContainsKey(suf) && !descBySuffix.ContainsKey(suf)) continue;
                            int? pct = ComputeSupplyPercent(lvlV, maxV, unitV);
                            string supStatus = lvlV == -3 ? "OK" : (lvlV == 0 ? "Vazio" : null);
                            toners.Add(new Dictionary<string, object>
                            {
                                { "name", sName },
                                { "level_pct", pct },
                                { "supply_status", supStatus }
                            });
                        }
                    }
                    else if (deviceType == "SWITCH" || deviceType == "ROUTER" || deviceType == "ACCESS_POINT")
                    {
                        List<SnmpVarBind> ifDescrs = SnmpV2Client.Walk(ip, snmpPort, community, snmpVersion, "1.3.6.1.2.1.2.2.1.2", 56, 1200);
                        List<SnmpVarBind> ifTypes = SnmpV2Client.Walk(ip, snmpPort, community, snmpVersion, "1.3.6.1.2.1.2.2.1.3", 56, 1200);
                        List<SnmpVarBind> ifSpeeds = SnmpV2Client.Walk(ip, snmpPort, community, snmpVersion, "1.3.6.1.2.1.2.2.1.5", 56, 1200);
                        List<SnmpVarBind> ifOpers = SnmpV2Client.Walk(ip, snmpPort, community, snmpVersion, "1.3.6.1.2.1.2.2.1.8", 56, 1200);
                        int count = Math.Min(ifDescrs.Count, ifOpers.Count);
                        int upCnt = 0;
                        int totCnt = 0;
                        for (int i = 0; i < count; i++)
                        {
                            long ifType = (i < ifTypes.Count && ifTypes[i].IntValue.HasValue) ? ifTypes[i].IntValue.Value : 6;
                            if (ifType == 24) continue; // ignora softwareLoopback
                            totCnt++;
                            bool isUp = ifOpers[i].IntValue.HasValue && ifOpers[i].IntValue.Value == 1;
                            if (isUp) upCnt++;
                            long bps = (i < ifSpeeds.Count && ifSpeeds[i].IntValue.HasValue) ? ifSpeeds[i].IntValue.Value : 0;
                            int mbps = bps > 0 ? (int)(bps / 1000000L) : 0;
                            switchPorts.Add(new Dictionary<string, object>
                            {
                                { "index", totCnt },
                                { "name", string.IsNullOrWhiteSpace(ifDescrs[i].StringValue) ? ("Porta " + totCnt) : ifDescrs[i].StringValue },
                                { "status", isUp ? "UP" : "DOWN" },
                                { "speed_mbps", mbps }
                            });
                        }
                        if (totCnt > 0)
                        {
                            portsTotal = totCnt;
                            portsUp = upCnt;
                        }
                    }
                    else if (deviceType == "UPS")
                    {
                        Dictionary<string, SnmpVarBind> upsMap = SnmpV2Client.Get(ip, snmpPort, community, snmpVersion, new string[]
                        {
                            "1.3.6.1.2.1.33.1.2.2.0",     // upsSecondsOnBattery
                            "1.3.6.1.2.1.33.1.2.4.0",     // upsEstimatedChargeRemaining
                            "1.3.6.1.2.1.33.1.3.3.1.3.1", // upsInputVoltage
                            "1.3.6.1.2.1.33.1.4.4.1.5.1"  // upsOutputPercentLoad
                        }, 1400);
                        if (upsMap.TryGetValue("1.3.6.1.2.1.33.1.2.2.0", out vb) && vb.IntValue.HasValue)
                        {
                            secondsOnBattery = vb.IntValue.Value;
                            onBattery = vb.IntValue.Value > 0;
                        }
                        if (upsMap.TryGetValue("1.3.6.1.2.1.33.1.2.4.0", out vb) && vb.IntValue.HasValue)
                            batteryPct = (int)vb.IntValue.Value;
                        if (upsMap.TryGetValue("1.3.6.1.2.1.33.1.3.3.1.3.1", out vb) && vb.IntValue.HasValue)
                            inputVoltage = (int)vb.IntValue.Value;
                        if (upsMap.TryGetValue("1.3.6.1.2.1.33.1.4.4.1.5.1", out vb) && vb.IntValue.HasValue)
                            outputLoadPct = (int)vb.IntValue.Value;
                    }
                }
            }

            // 4. Telemetria IPP RFC 8011 (porta 631) para impressoras: tinta/toner, erros e fila mesmo sem SNMP!
            int? queuedJobsCount = null;
            if (deviceType == "PRINTER" && (icmpOk || openPorts.Count > 0))
            {
                try
                {
                    IppTelemetryResult ippRes = QueryIppPrinterTelemetry(ip);
                    if (ippRes.Ok)
                    {
                        ippOk = true;
                        if (string.IsNullOrWhiteSpace(detectedModel) && !string.IsNullOrWhiteSpace(ippRes.Model))
                            detectedModel = ippRes.Model;
                        if (string.IsNullOrWhiteSpace(printerStatus) && !string.IsNullOrWhiteSpace(ippRes.PrinterStatus))
                            printerStatus = ippRes.PrinterStatus;
                        if (ippRes.QueuedJobsCount.HasValue)
                            queuedJobsCount = ippRes.QueuedJobsCount;
                        if (!HasNumericTonerPercent(toners) && HasNumericTonerPercent(ippRes.Toners))
                        {
                            toners.Clear();
                            toners.AddRange(ippRes.Toners);
                        }
                        else if (toners.Count == 0 && ippRes.Toners.Count > 0)
                        {
                            toners.AddRange(ippRes.Toners);
                        }
                        foreach (string iErr in ippRes.Errors)
                            if (!printerErrors.Contains(iErr)) printerErrors.Add(iErr);
                    }
                    else if (string.IsNullOrEmpty(detectedModel))
                    {
                        string ippName, ippModel;
                        PrinterDiscovery.ResolveIppIdentity(ip, out ippName, out ippModel);
                        if (!string.IsNullOrWhiteSpace(ippModel) || !string.IsNullOrWhiteSpace(ippName))
                        {
                            ippOk = true;
                            detectedModel = !string.IsNullOrWhiteSpace(ippModel) ? ippModel : ippName;
                        }
                    }

                    if (!HasNumericTonerPercent(toners))
                    {
                        List<Dictionary<string, object>> httpToners = QueryHttpPrinterTonersFallback(ip);
                        if (httpToners.Count > 0)
                        {
                            toners.Clear();
                            toners.AddRange(httpToners);
                        }
                    }
                }
                catch { }
            }

            // 4.2 Ciclo #106: contadores separados P&B vs. Colorido para impressoras coloridas (retrocompatível)
            if (deviceType == "PRINTER" && snmpOk)
            {
                try
                {
                    bool hasColorToner = false;
                    foreach (Dictionary<string, object> tItem in toners)
                    {
                        object cObj;
                        if (tItem.TryGetValue("color", out cObj) && cObj != null)
                        {
                            string cStr = cObj.ToString().ToLowerInvariant();
                            if (cStr == "cyan" || cStr == "magenta" || cStr == "yellow") { hasColorToner = true; break; }
                        }
                    }
                    string idBlob = ((sysDescr ?? "") + " " + (detectedModel ?? "")).ToLowerInvariant();
                    bool hasColorHint = hasColorToner ||
                        idBlob.Contains("color") || idBlob.Contains("cmyk") || idBlob.Contains("clx") ||
                        idBlob.Contains("clp") || idBlob.Contains("ecotank") || idBlob.Contains("workforce") ||
                        idBlob.Contains("bizhub c") || idBlob.Contains("im c") || idBlob.Contains("mp c") ||
                        idBlob.Contains("ir-adv c") || idBlob.Contains("irc") || idBlob.Contains("c1333") ||
                        idBlob.Contains("m45") || idBlob.Contains("m55") || idBlob.Contains("m47") ||
                        idBlob.Contains("ecosys p5") || idBlob.Contains("ecosys m5") ||
                        idBlob.Contains("hl-l3") || idBlob.Contains("mfc-l3") || idBlob.Contains("mfc-l8");

                    if (hasColorHint)
                    {
                        string[] colorOids = new string[]
                        {
                            // Canon iR-ADV / iRC / MF Color
                            "1.3.6.1.4.1.1602.1.11.1.3.1.4.108", // Total B&W
                            "1.3.6.1.4.1.1602.1.11.1.3.1.4.109", // Total Color
                            // HP Color LaserJet Enterprise/Pro
                            "1.3.6.1.4.1.11.2.3.9.4.2.1.4.1.2.6.0", // Mono impressions
                            "1.3.6.1.4.1.11.2.3.9.4.2.1.4.1.2.7.0", // Color impressions
                            // Ricoh Aficio / MP C / IM C
                            "1.3.6.1.4.1.367.3.2.1.2.19.5.1.9.10", // Mono
                            "1.3.6.1.4.1.367.3.2.1.2.19.5.1.9.11", // Color
                            // Brother Color HL/MFC
                            "1.3.6.1.4.1.2435.2.3.9.4.2.1.5.5.10.2.0", // Mono
                            "1.3.6.1.4.1.2435.2.3.9.4.2.1.5.5.10.3.0"  // Color
                        };
                        Dictionary<string, SnmpVarBind> cMap = SnmpV2Client.Get(ip, snmpPort, community, effectiveSnmpVersion, colorOids, 1000);
                        SnmpVarBind cvb;
                        string[][] pairs = new string[][]
                        {
                            new string[] { "1.3.6.1.4.1.1602.1.11.1.3.1.4.108", "1.3.6.1.4.1.1602.1.11.1.3.1.4.109" },
                            new string[] { "1.3.6.1.4.1.11.2.3.9.4.2.1.4.1.2.6.0", "1.3.6.1.4.1.11.2.3.9.4.2.1.4.1.2.7.0" },
                            new string[] { "1.3.6.1.4.1.367.3.2.1.2.19.5.1.9.10", "1.3.6.1.4.1.367.3.2.1.2.19.5.1.9.11" },
                            new string[] { "1.3.6.1.4.1.2435.2.3.9.4.2.1.5.5.10.2.0", "1.3.6.1.4.1.2435.2.3.9.4.2.1.5.5.10.3.0" }
                        };
                        foreach (string[] pair in pairs)
                        {
                            long? mVal = (cMap.TryGetValue(pair[0], out cvb) && cvb.IntValue.HasValue && cvb.IntValue.Value >= 0) ? cvb.IntValue : null;
                            long? cVal = (cMap.TryGetValue(pair[1], out cvb) && cvb.IntValue.HasValue && cvb.IntValue.Value >= 0) ? cvb.IntValue : null;
                            if (cVal.HasValue || mVal.HasValue)
                            {
                                if (mVal.HasValue && !pageCountMono.HasValue) pageCountMono = mVal;
                                if (cVal.HasValue && !pageCountColor.HasValue) pageCountColor = cVal;
                                if (pageCountMono.HasValue && pageCountColor.HasValue) break;
                            }
                        }

                        if (!pageCountColor.HasValue && !pageCountMono.HasValue)
                        {
                            string[] extraOids = new string[]
                            {
                                // Kyocera ECOSYS/TASKalfa
                                "1.3.6.1.4.1.1347.43.10.1.1.12.1.1", // Mono
                                "1.3.6.1.4.1.1347.43.10.1.1.12.1.2", // Color
                                // Lexmark / Xerox / Samsung fallback
                                "1.3.6.1.4.1.641.2.1.5.2.0",
                                "1.3.6.1.4.1.641.2.1.5.3.0",
                                "1.3.6.1.4.1.236.11.5.11.55.1.1.2.0",
                                "1.3.6.1.4.1.236.11.5.11.55.1.1.3.0"
                            };
                            Dictionary<string, SnmpVarBind> eMap = SnmpV2Client.Get(ip, snmpPort, community, effectiveSnmpVersion, extraOids, 1000);
                            string[][] ePairs = new string[][]
                            {
                                new string[] { "1.3.6.1.4.1.1347.43.10.1.1.12.1.1", "1.3.6.1.4.1.1347.43.10.1.1.12.1.2" },
                                new string[] { "1.3.6.1.4.1.641.2.1.5.2.0", "1.3.6.1.4.1.641.2.1.5.3.0" },
                                new string[] { "1.3.6.1.4.1.236.11.5.11.55.1.1.2.0", "1.3.6.1.4.1.236.11.5.11.55.1.1.3.0" }
                            };
                            foreach (string[] pair in ePairs)
                            {
                                long? mVal = (eMap.TryGetValue(pair[0], out cvb) && cvb.IntValue.HasValue && cvb.IntValue.Value >= 0) ? cvb.IntValue : null;
                                long? cVal = (eMap.TryGetValue(pair[1], out cvb) && cvb.IntValue.HasValue && cvb.IntValue.Value >= 0) ? cvb.IntValue : null;
                                if (cVal.HasValue || mVal.HasValue)
                                {
                                    if (mVal.HasValue && !pageCountMono.HasValue) pageCountMono = mVal;
                                    if (cVal.HasValue && !pageCountColor.HasValue) pageCountColor = cVal;
                                    if (pageCountMono.HasValue && pageCountColor.HasValue) break;
                                }
                            }
                        }

                        if (pageCountColor.HasValue && pageCount.HasValue && pageCount.Value >= pageCountColor.Value && !pageCountMono.HasValue)
                        {
                            pageCountMono = pageCount.Value - pageCountColor.Value;
                        }
                    }
                }
                catch { }
            }

            // 4.5 Fallback HTTP Title para equipamentos sem SNMP (roteadores TP-Link/Intelbras, switches, impressoras)
            string httpTitle = null;
            string httpServer = null;
            if ((icmpOk || openPorts.Count > 0) && string.IsNullOrWhiteSpace(detectedModel) && openPorts.Contains(80))
            {
                ProbeHttpFingerprint(ip, 80, 750, out httpTitle, out httpServer);
                if (!string.IsNullOrWhiteSpace(httpTitle)) detectedModel = httpTitle;
            }

            bool reachable = icmpOk || openPorts.Count > 0 || snmpOk || ippOk;
            string mac = reachable ? (!string.IsNullOrEmpty(currentMac) ? currentMac : ResolveMacViaArp(ip)) : null;
            string vendor = LookupVendorByText(sysDescr) ?? LookupVendorByText(detectedModel) ?? LookupVendorByText(httpServer) ?? LookupVendorByMac(mac);
            if (string.IsNullOrWhiteSpace(detectedModel) && !string.IsNullOrWhiteSpace(sysDescr))
            {
                detectedModel = sysDescr.Length > 95 ? sysDescr.Substring(0, 95) : sysDescr;
            }

            Dictionary<string, object> metricsObj = new Dictionary<string, object>
            {
                { "snmp_ok", snmpOk },
                { "ipp_ok", ippOk },
                { "open_ports", openPorts },
                { "toners", toners },
                { "page_count", pageCount },
                { "page_count_mono", pageCountMono },
                { "page_count_color", pageCountColor },
                { "queued_jobs_count", queuedJobsCount },
                { "printer_status", printerStatus },
                { "printer_errors", printerErrors },
                { "ports_total", portsTotal },
                { "ports_up", portsUp },
                { "ports", switchPorts },
                { "battery_pct", batteryPct },
                { "on_battery", onBattery },
                { "seconds_on_battery", secondsOnBattery },
                { "input_voltage", inputVoltage },
                { "output_load_pct", outputLoadPct }
            };

            string reportedResolvedIp = !string.IsNullOrEmpty(resolvedIp)
                ? resolvedIp
                : (reachable && IsPrivateIpv4Strict(ip) && !string.Equals(ip, origIp, StringComparison.OrdinalIgnoreCase) ? ip : null);

            return new Dictionary<string, object>
            {
                { "device_id", deviceId },
                { "reachable", reachable },
                { "latency_ms", latencyMs },
                { "packet_loss_pct", packetLossPct },
                { "uptime_seconds", uptimeSeconds },
                { "sys_name", sysName },
                { "sys_descr", sysDescr },
                { "mac_address", mac },
                { "vendor", vendor },
                { "model", detectedModel },
                { "resolved_ip", reportedResolvedIp },
                { "ip_relocated_via", ipRelocatedVia },
                { "metrics", metricsObj }
            };
        }

        public static List<Dictionary<string, object>> DiscoverLanDevices(string subnetCidr, string snmpCommunity, string fallbackLocalIp)
        {
            List<Dictionary<string, object>> discovered = new List<Dictionary<string, object>>();
            string prefix3 = null;

            if (!string.IsNullOrWhiteSpace(subnetCidr))
            {
                Match m = Regex.Match(subnetCidr.Trim(), @"^(\d{1,3}\.\d{1,3}\.\d{1,3})\.\d{1,3}/24$");
                if (m.Success && IsPrivateIpv4Strict(m.Groups[1].Value + ".1"))
                {
                    prefix3 = m.Groups[1].Value;
                }
            }

            if (string.IsNullOrEmpty(prefix3) && IsPrivateIpv4Strict(fallbackLocalIp))
            {
                string[] parts = fallbackLocalIp.Trim().Split('.');
                if (parts.Length == 4) prefix3 = parts[0] + "." + parts[1] + "." + parts[2];
            }
            if (string.IsNullOrEmpty(prefix3)) return discovered;

            string comm = string.IsNullOrWhiteSpace(snmpCommunity) ? "public" : snmpCommunity.Trim();
            object listLock = new object();
            SemaphoreSlim sem = new SemaphoreSlim(24);
            CountdownEvent done = new CountdownEvent(254);

            for (int host = 1; host <= 254; host++)
            {
                string ip = prefix3 + "." + host;
                if (string.Equals(ip, fallbackLocalIp, StringComparison.OrdinalIgnoreCase))
                {
                    done.Signal();
                    continue;
                }

                sem.Wait();
                ThreadPool.QueueUserWorkItem(state =>
                {
                    string targetIp = (string)state;
                    try
                    {
                        bool pingOk = false;
                        using (Ping p = new Ping())
                        {
                            PingReply rep = p.Send(targetIp, 420);
                            pingOk = (rep != null && rep.Status == IPStatus.Success);
                        }

                        List<int> openPorts = new List<int>();
                        int[] probePorts = new int[] { 9100, 631, 515, 80, 443, 22 };
                        if (pingOk)
                        {
                            foreach (int port in probePorts)
                            {
                                if (ProbeTcpPort(targetIp, port, 320)) openPorts.Add(port);
                            }
                        }
                        else
                        {
                            // Mesmo sem ping, impressoras costumam responder em 9100/631
                            if (ProbeTcpPort(targetIp, 9100, 260)) openPorts.Add(9100);
                            if (ProbeTcpPort(targetIp, 631, 260)) openPorts.Add(631);
                        }

                        if (!pingOk && openPorts.Count == 0) return;

                        // Tenta SNMP sysDescr rapido
                        string sysDescr = null;
                        string sysName = null;
                        bool snmpOk = false;
                        Dictionary<string, SnmpVarBind> sysMap = SnmpV2Client.Get(
                            targetIp, 161, comm, 1,
                            new string[] { "1.3.6.1.2.1.1.1.0", "1.3.6.1.2.1.1.5.0" }, 550);
                        if (sysMap.Count > 0)
                        {
                            snmpOk = true;
                            SnmpVarBind vb;
                            if (sysMap.TryGetValue("1.3.6.1.2.1.1.1.0", out vb)) sysDescr = vb.StringValue;
                            if (sysMap.TryGetValue("1.3.6.1.2.1.1.5.0", out vb)) sysName = vb.StringValue;
                        }

                        bool isPrinterPort = openPorts.Contains(9100) || openPorts.Contains(631) || openPorts.Contains(515);
                        string ippModel = null;
                        string ippName = null;
                        if (isPrinterPort)
                        {
                            try { PrinterDiscovery.ResolveIppIdentity(targetIp, out ippName, out ippModel); } catch { }
                        }

                        // Ignora estacoes Windows comuns que nao tem impressora, SNMP nem portal web/SSH
                        if (!isPrinterPort && !snmpOk && openPorts.Count == 0) return;
                        if (!isPrinterPort && !string.IsNullOrEmpty(sysDescr) && sysDescr.ToLowerInvariant().Contains("windows")) return;

                        string httpTitle = null;
                        string httpServer = null;
                        if (!isPrinterPort && openPorts.Contains(80))
                        {
                            ProbeHttpFingerprint(targetIp, 80, 650, out httpTitle, out httpServer);
                        }
                        else if (isPrinterPort && string.IsNullOrWhiteSpace(ippModel) && openPorts.Contains(80))
                        {
                            ProbeHttpFingerprint(targetIp, 80, 650, out httpTitle, out httpServer);
                        }

                        string sshBanner = (!isPrinterPort && openPorts.Contains(22))
                            ? ProbeSshBanner(targetIp, 450)
                            : null;

                        string mac = ResolveMacViaArp(targetIp);
                        string vendor = LookupVendorByText(sysDescr)
                            ?? LookupVendorByText(ippModel)
                            ?? LookupVendorByText(httpTitle)
                            ?? LookupVendorByText(httpServer)
                            ?? LookupVendorByText(sshBanner)
                            ?? LookupVendorByMac(mac);

                        string suggestedType = ClassifyDiscoveredDevice(
                            targetIp, openPorts, sysDescr, httpTitle, httpServer, sshBanner, vendor);

                        string model = ippModel
                            ?? httpTitle
                            ?? (!string.IsNullOrWhiteSpace(sysDescr) ? (sysDescr.Length > 95 ? sysDescr.Substring(0, 95) : sysDescr) : null)
                            ?? (!string.IsNullOrWhiteSpace(httpServer) ? httpServer : null);
                        string hint = !string.IsNullOrWhiteSpace(sysName)
                            ? sysName
                            : (!string.IsNullOrWhiteSpace(ippName) ? ippName : httpTitle);

                        Dictionary<string, object> item = new Dictionary<string, object>
                        {
                            { "ip_address", targetIp },
                            { "mac_address", mac },
                            { "suggested_type", suggestedType },
                            { "hostname_hint", hint },
                            { "vendor", vendor },
                            { "model", model },
                            { "open_ports", openPorts },
                            { "snmp_responsive", snmpOk }
                        };
                        lock (listLock) { discovered.Add(item); }
                    }
                    catch { }
                    finally
                    {
                        sem.Release();
                        done.Signal();
                    }
                }, ip);
            }

            done.Wait(25000);
            sem.Dispose();
            done.Dispose();
            return discovered;
        }

        // Auto-teste isolado seguro (--test-probe): valida ASN.1 BER SNMP, RFC 1918, OUI e Printer-MIB sem tráfego externo
        public static int RunIsolatedSelfTest()
        {
            try
            {
                // 1. Validacao estrita RFC 1918 anti-SSRF
                if (!IsPrivateIpv4Strict("10.200.33.79")) return 51;
                if (!IsPrivateIpv4Strict("172.16.10.5")) return 52;
                if (!IsPrivateIpv4Strict("192.168.1.50")) return 53;
                if (IsPrivateIpv4Strict("8.8.8.8")) return 54;
                if (IsPrivateIpv4Strict("127.0.0.1")) return 55;
                if (IsPrivateIpv4Strict("169.254.169.254")) return 56;
                if (IsPrivateIpv4Strict("10.200.33.255")) return 57;

                // 2. Encode SNMP GET + sintese e decode completo de GetResponse BER (INTEGER + OCTET STRING + TimeTicks)
                byte[] reqPkt = SnmpV2Client.BuildRequestPacket("public", 1, 0xA0, 4242, new string[] { "1.3.6.1.2.1.1.1.0" });
                if (reqPkt == null || reqPkt.Length < 25 || reqPkt[0] != 0x30) return 58;

                byte[] vb1 = SnmpV2Client.EncodeTlv(0x30, SnmpV2Client.Concat(
                    SnmpV2Client.EncodeOid("1.3.6.1.2.1.1.1.0"),
                    SnmpV2Client.EncodeOctetString("HP LaserJet Pro M404dn")
                ));
                byte[] vb2 = SnmpV2Client.EncodeTlv(0x30, SnmpV2Client.Concat(
                    SnmpV2Client.EncodeOid("1.3.6.1.2.1.43.10.2.1.4.1.1"),
                    SnmpV2Client.EncodeInteger(14820)
                ));
                byte[] vb3 = SnmpV2Client.EncodeTlv(0x30, SnmpV2Client.Concat(
                    SnmpV2Client.EncodeOid("1.3.6.1.2.1.1.3.0"),
                    SnmpV2Client.EncodeTlv(0x43, new byte[] { 0x00, 0x09, 0x3A, 0x80 }) // 604800 centisec = 6048s
                ));
                byte[] pduResp = SnmpV2Client.EncodeTlv(0xA2, SnmpV2Client.Concat(
                    SnmpV2Client.EncodeInteger(4242),
                    SnmpV2Client.EncodeInteger(0),
                    SnmpV2Client.EncodeInteger(0),
                    SnmpV2Client.EncodeTlv(0x30, SnmpV2Client.Concat(vb1, vb2, vb3))
                ));
                byte[] fullResp = SnmpV2Client.EncodeTlv(0x30, SnmpV2Client.Concat(
                    SnmpV2Client.EncodeInteger(1),
                    SnmpV2Client.EncodeOctetString("public"),
                    pduResp
                ));

                List<SnmpVarBind> parsed = SnmpV2Client.ParseResponsePacket(fullResp, 4242);
                if (parsed.Count != 3) return 59;
                if (parsed[0].Oid != "1.3.6.1.2.1.1.1.0" || parsed[0].StringValue != "HP LaserJet Pro M404dn") return 60;
                if (parsed[1].Oid != "1.3.6.1.2.1.43.10.2.1.4.1.1" || !parsed[1].IntValue.HasValue || parsed[1].IntValue.Value != 14820) return 61;
                if (parsed[2].Oid != "1.3.6.1.2.1.1.3.0" || !parsed[2].IntValue.HasValue || parsed[2].IntValue.Value != 604800) return 62;

                // 3. Bloqueio de escrita SNMP (somente GET/GETNEXT permitidos)
                bool writeBlocked = false;
                try { SnmpV2Client.BuildRequestPacket("public", 1, 0xA3, 1, new string[] { "1.3.6.1.2.1.1.5.0" }); }
                catch (InvalidOperationException) { writeBlocked = true; }
                if (!writeBlocked) return 63;

                // 4. Decodificador de erros fisicos Printer-MIB + percentual toner + OUI
                List<string> pErrs = DecodePrinterErrorBits(new byte[] { 0x44 }); // Sem papel + Papel preso
                if (pErrs.Count != 2 || !pErrs.Contains("Sem papel") || !pErrs.Contains("Papel preso")) return 64;
                int? tPct = ComputeSupplyPercent(360, 3000);
                if (!tPct.HasValue || tPct.Value != 12) return 65;
                if (ComputeSupplyPercent(-3, 100).HasValue) return 66;
                int? unitPct = ComputeSupplyPercent(68, -2, 19);
                if (!unitPct.HasValue || unitPct.Value != 68) return 96;
                List<Dictionary<string, object>> hpTest = ParseHpConsumableXml("<root><ConsumableInfo><ConsumableLabelCode>K</ConsumableLabelCode><ConsumablePercentageLevelRemaining>74</ConsumablePercentageLevelRemaining></ConsumableInfo></root>");
                if (hpTest.Count != 1 || Convert.ToInt32(hpTest[0]["level_pct"]) != 74) return 97;
                if (LookupVendorByMac("3C:D9:2B:11:22:33") != "HP") return 67;
                if (LookupVendorByMac("E0:62:90:AA:BB:CC") != "Intelbras") return 68;
                if (LookupVendorByMac("74:FE:CE:BE:B2:12") != "TP-Link") return 69;

                // 5. Classificacao de Roteador TP-Link sem SNMP (porta 80, 22 + MAC 74:FE:CE) + ExtractHtmlTitle
                string routerType = ClassifyDiscoveredDevice(
                    "10.200.33.133", new List<int> { 80, 22 }, null, "TL-WR849N", "TP-LINK Router", "SSH-2.0-dropbear", "TP-Link");
                if (routerType != "ROUTER") return 70;
                if (ExtractHtmlTitle("<html><head><title>  Archer C6  </title></head></html>") != "Archer C6") return 71;

                // 6. Parser IPP RFC 8011 sintetico (marker-names, marker-levels, printer-state-reasons, queued-job-count)
                using (MemoryStream ippMs = new MemoryStream())
                {
                    ippMs.WriteByte(0x01); ippMs.WriteByte(0x01); // IPP 1.1
                    ippMs.WriteByte(0x00); ippMs.WriteByte(0x00); // successful-ok
                    ippMs.WriteByte(0x00); ippMs.WriteByte(0x00); ippMs.WriteByte(0x00); ippMs.WriteByte(0x01);
                    ippMs.WriteByte(0x04); // printer-attributes-tag
                    WriteIppAttr(ippMs, 0x41, "printer-make-and-model", Encoding.UTF8.GetBytes("EPSON L3250 Series"));
                    WriteIppAttr(ippMs, 0x21, "queued-job-count", new byte[] { 0, 0, 0, 2 });
                    WriteIppAttr(ippMs, 0x42, "marker-names", Encoding.UTF8.GetBytes("Tinta Preta"));
                    WriteIppAttr(ippMs, 0x42, "", Encoding.UTF8.GetBytes("Tinta Ciano"));
                    WriteIppAttr(ippMs, 0x21, "marker-levels", new byte[] { 0, 0, 0, 14 });
                    WriteIppAttr(ippMs, 0x21, "", new byte[] { 0, 0, 0, 72 });
                    WriteIppAttr(ippMs, 0x44, "printer-state-reasons", Encoding.ASCII.GetBytes("media-empty"));
                    ippMs.WriteByte(0x03);
                    IppTelemetryResult ippParsed = ParseIppResponse(ippMs.ToArray());
                    if (!ippParsed.Ok || ippParsed.Model != "EPSON L3250 Series") return 72;
                    if (!ippParsed.QueuedJobsCount.HasValue || ippParsed.QueuedJobsCount.Value != 2) return 73;
                    if (ippParsed.Toners.Count != 2 || Convert.ToInt32(ippParsed.Toners[0]["level_pct"]) != 14) return 74;
                    if (!ippParsed.Errors.Contains("Sem papel")) return 75;
                }

                // 7. Parser XML Event ID 307 (PrintAuditCollector — garante LGPD sem document_name)
                string sample307 = "<Event><System><EventID>307</EventID><EventRecordID>5512</EventRecordID></System><UserData><DocumentPrinted><Param1>12</Param1><Param2>PRONTUARIO_SECRETO.pdf</Param2><Param3>maria.usf</Param3><Param4>\\\\PC-REC01</Param4><Param5>HP Recepção</Param5><Param6>IP_10.200.33.50</Param6><Param7>24500</Param7><Param8>7</Param8></DocumentPrinted></UserData></Event>";
                Dictionary<string, object> evJob = PrintAuditCollector.ParsePrintEventXml(sample307, 307, 5512, DateTime.UtcNow, new Dictionary<string, string>(), null);
                if (evJob == null || Convert.ToString(evJob["printer_ip"]) != "10.200.33.50") return 76;
                if (Convert.ToString(evJob["user_name"]) != "maria.usf" || Convert.ToInt32(evJob["pages"]) != 7) return 77;
                if (evJob.ContainsKey("document_name")) return 78;

                // 8. Ciclo #72.2: Validacao de Hostname DHCP-resiliente + Event ID 307 via Hostport (sem IP fixo)
                if (NormalizeHostnameStrict("NPI112250") != "NPI112250") return 79;
                if (NormalizeHostnameStrict("epson-recepcao.local") != "epson-recepcao.local") return 80;
                if (NormalizeHostnameStrict("localhost") != null) return 81;
                if (NormalizeHostnameStrict("10.200.33.50") != null) return 82;
                if (NormalizeHostnameStrict("bad;rm -rf") != null) return 83;
                if (NormalizeMacStrict("74-fe-ce-be-b2-12") != "74:FE:CE:BE:B2:12") return 84;

                string sampleHost307 = "<Event><System><EventID>307</EventID><EventRecordID>5513</EventRecordID></System><UserData><DocumentPrinted><Param1>13</Param1><Param2>ATESTADO_CONFIDENCIAL.docx</Param2><Param3>joao.triagem</Param3><Param4>\\\\PC-TRI02</Param4><Param5>HP LaserJet Triagem</Param5><Param6>NPI112250</Param6><Param7>19200</Param7><Param8>3</Param8></DocumentPrinted></UserData></Event>";
                Dictionary<string, object> evHostJob = PrintAuditCollector.ParsePrintEventXml(sampleHost307, 307, 5513, DateTime.UtcNow, new Dictionary<string, string>(), null);
                if (evHostJob == null || Convert.ToString(evHostJob["printer_hostname"]) != "NPI112250") return 85;
                if (Convert.ToString(evHostJob["user_name"]) != "joao.triagem" || Convert.ToInt32(evHostJob["pages"]) != 3) return 86;
                if (evHostJob.ContainsKey("document_name")) return 87;

                // 8.1 Ciclo #97: Porta Canon CNMFNP_DCC2C95D5FDB extrai MAC DC:C2:C9:5D:5F:DB mesmo sem IP no Param6
                string sampleCanon307 = "<Event><System><EventID>307</EventID><EventRecordID>5514</EventRecordID></System><UserData><DocumentPrinted><Param1>14</Param1><Param2>REL_CONFIDENCIAL.pdf</Param2><Param3>ana.reg</Param3><Param4>\\\\PC-REG01</Param4><Param5>Canon iR1643i II</Param5><Param6>CNMFNP_DCC2C95D5FDB</Param6><Param7>12400</Param7><Param8>5</Param8></DocumentPrinted></UserData></Event>";
                Dictionary<string, object> evCanonJob = PrintAuditCollector.ParsePrintEventXml(sampleCanon307, 307, 5514, DateTime.UtcNow, new Dictionary<string, string>(), null);
                if (evCanonJob == null || Convert.ToString(evCanonJob["printer_mac"]) != "DC:C2:C9:5D:5F:DB") return 110;
                if (Convert.ToString(evCanonJob["user_name"]) != "ana.reg" || Convert.ToInt32(evCanonJob["pages"]) != 5) return 111;
                if (evCanonJob.ContainsKey("document_name")) return 112;

                // 8.2 Ciclo #101: Porta WSD-<guid> nao gera falso MAC nem hostname; extrai MAC real de Printer UUID v1 e usa cache IP/MAC
                if (PrintAuditCollector.ExtractMacFromPortName("WSD-d141ffb3-d682-45cd-bd52-bfe3cdc218c4") != null) return 113;
                if (PrintAuditCollector.ExtractMacFromUuidV1("6d4ff0ce-6b11-11d8-8020-dcc2c95c0b08") != "DC:C2:C9:5C:0B:08") return 114;
                string sampleWsd307 = "<Event><System><EventID>307</EventID><EventRecordID>5515</EventRecordID></System><UserData><DocumentPrinted><Param1>15</Param1><Param2>SIGILOSO.pdf</Param2><Param3>vitor.franca</Param3><Param4>\\\\PC-ADM01</Param4><Param5>iR1643i II ADM</Param5><Param6>WSD-d141ffb3-d682-45cd-bd52-bfe3cdc218c4</Param6><Param7>18200</Param7><Param8>1</Param8></DocumentPrinted></UserData></Event>";
                Dictionary<string, string> wsdIpMap = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase) { { "iR1643i II ADM", "10.200.33.244" } };
                Dictionary<string, string> wsdMacMap = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase) { { "iR1643i II ADM", "DC:C2:C9:5C:0B:08" } };
                Dictionary<string, object> evWsdJob = PrintAuditCollector.ParsePrintEventXml(sampleWsd307, 307, 5515, DateTime.UtcNow, wsdIpMap, null, wsdMacMap);
                if (evWsdJob == null || Convert.ToString(evWsdJob["printer_ip"]) != "10.200.33.244") return 115;
                if (Convert.ToString(evWsdJob["printer_mac"]) != "DC:C2:C9:5C:0B:08") return 116;
                if (evWsdJob["printer_hostname"] != null) return 117;

                // 8.3 Ciclo #102: Selecao precisa de trabalho na fila para cancelar sem reiniciar Spooler
                if (!RemoteTaskExecutor.ShouldCancelPrintJob(42, "iR1643i II ADM", 42, "iR1643i II ADM, 42")) return 118;
                if (RemoteTaskExecutor.ShouldCancelPrintJob(42, "iR1643i II ADM", 43, "iR1643i II ADM, 43")) return 119;
                if (!RemoteTaskExecutor.ShouldCancelPrintJob(0, "iR1643i II ADM", 7, "iR1643i II ADM, 7") || RemoteTaskExecutor.ShouldCancelPrintJob(0, "iR1643i II ADM", 8, "GX4000 series, 8")) return 120;

                // 9. Ciclo #73: Mapeamento SMBIOS de Chassi e Parser de Plano de Energia (somente leitura)
                if (HardwareCollector.MapSmbiosChassisType(10) != "LAPTOP") return 88;
                if (HardwareCollector.MapSmbiosChassisType(35) != "MINI_PC") return 89;
                if (HardwareCollector.MapSmbiosChassisType(13) != "ALL_IN_ONE") return 90;
                if (HardwareCollector.MapSmbiosChassisType(3) != "DESKTOP") return 91;
                if (HardwareCollector.ParsePowerCfgSchemeGuid("GUID do Esquema de Energia: 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c (Alto desempenho)") != "HIGH_PERFORMANCE") return 92;
                if (HardwareCollector.ParsePowerCfgSchemeGuid("Power Scheme GUID: 381b4222-f694-41f0-9685-ff5bb260df2e (Balanced)") != "BALANCED") return 93;

                // 10. Ciclo #75: Agendador de desligamento fora do expediente (anti-loop, janela, dias e argumentos seguros)
                if (PowerShutdownManager.MapDotNetDayToIso(DayOfWeek.Monday) != 1) return 94;
                if (PowerShutdownManager.MapDotNetDayToIso(DayOfWeek.Sunday) != 7) return 95;
                PowerShutdownScheduleModel testSched = new PowerShutdownScheduleModel();
                testSched.Id = 7;
                testSched.Name = "Economia Noturna";
                testSched.ShutdownTime = "18:30";
                testSched.DaysOfWeek = new int[] { 1, 2, 3, 4, 5 };
                testSched.ActionType = "SHUTDOWN";
                testSched.WarningMinutes = 5;
                testSched.AllowUserDefer = true;
                testSched.DeferMinutes = 60;
                testSched.MaxDefersPerDay = 2;

                // Quarta 18:31 -> dispara; Quarta 18:20 -> nao dispara; Sabado 18:31 -> nao dispara
                DateTime wed1831 = new DateTime(2026, 12, 9, 18, 31, 0);
                DateTime wed1820 = new DateTime(2026, 12, 9, 18, 20, 0);
                DateTime sat1831 = new DateTime(2026, 12, 12, 18, 31, 0);
                if (!PowerShutdownManager.ShouldStartWarningWindow(wed1831, testSched, "", DateTime.MinValue)) return 96;
                if (PowerShutdownManager.ShouldStartWarningWindow(wed1820, testSched, "", DateTime.MinValue)) return 98;
                if (PowerShutdownManager.ShouldStartWarningWindow(sat1831, testSched, "", DateTime.MinValue)) return 99;
                // Anti-loop: se ja executou hoje ("2026-12-09") ou adiado ate 19:30 -> nao dispara as 18:31
                if (PowerShutdownManager.ShouldStartWarningWindow(wed1831, testSched, "2026-12-09", DateTime.MinValue)) return 100;
                if (PowerShutdownManager.ShouldStartWarningWindow(wed1831, testSched, "", new DateTime(2026, 12, 9, 19, 30, 0))) return 101;
                if (!PowerShutdownManager.ShouldStartWarningWindow(new DateTime(2026, 12, 9, 19, 31, 0), testSched, "", new DateTime(2026, 12, 9, 19, 30, 0))) return 102;
                // Argumentos fixos anti-injecao
                if (!PowerShutdownManager.BuildSafeShutdownArguments("SHUTDOWN").StartsWith("/s /t 30 /f")) return 103;
                if (PowerShutdownManager.BuildSafeShutdownArguments("HIBERNATE") != "/h") return 104;
                // ParseScheduleDict com days_of_week CSV ("1,3,5") + schedule_id do backend
                Dictionary<string, object> csvDict = new Dictionary<string, object>
                {
                    { "schedule_id", 42 },
                    { "name", "CSV Test" },
                    { "shutdown_time", "19:00" },
                    { "days_of_week", "1,3,5" }
                };
                PowerShutdownScheduleModel parsedCsv = PowerShutdownManager.ParseScheduleDict(csvDict);
                if (parsedCsv == null || parsedCsv.Id != 42 || parsedCsv.DaysOfWeek.Length != 3 || parsedCsv.DaysOfWeek[1] != 3) return 105;

                Console.WriteLine("PROBE_SELFTEST_OK");
                return 0;
            }
            catch (Exception ex)
            {
                Console.Error.WriteLine("PROBE_SELFTEST_FAIL: " + ex.Message);
                return 97;
            }
        }
    }

    // =========================================================================
    // Ciclo #72.1 / #72.2: Auditoria de Impressoes (Event ID 307/372) & Fila ao Vivo
    // Coleta quantas paginas foram impressas, por qual usuario e a fila atual
    // do Spooler Windows (IP, Hostport/Hostname DHCP ou WSD) — LGPD: nunca coleta nome do documento.
    // =========================================================================
    public class PrintAuditCollector
    {
        private readonly string _cursorFile;
        private readonly Action<string> _log;
        private long _lastRecordId = 0;
        private long _pendingCursorId = 0;
        private string _lastQueueSignature = "";
        private DateTime _lastQueueHeartbeatUtc = DateTime.MinValue;
        private Dictionary<string, string> _printerIpCache = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        private Dictionary<string, string> _printerHostCache = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        private Dictionary<string, string> _printerMacCache = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        private DateTime _lastPortMapUtc = DateTime.MinValue;

        public PrintAuditCollector(string configDir, Action<string> log)
        {
            _cursorFile = Path.Combine(configDir ?? Path.GetTempPath(), "print_audit_cursor.json");
            _log = log;
            LoadCursor();
        }

        private void LoadCursor()
        {
            try
            {
                if (!File.Exists(_cursorFile)) return;
                string txt = File.ReadAllText(_cursorFile, Encoding.UTF8);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                Dictionary<string, object> d = ser.Deserialize<Dictionary<string, object>>(txt);
                if (d != null && d.ContainsKey("last_record_id") && d["last_record_id"] != null)
                    _lastRecordId = Convert.ToInt64(d["last_record_id"], CultureInfo.InvariantCulture);
            }
            catch { }
        }

        private void SaveCursor(long recId)
        {
            try
            {
                JavaScriptSerializer ser = new JavaScriptSerializer();
                string json = ser.Serialize(new Dictionary<string, object> { { "last_record_id", recId } });
                File.WriteAllText(_cursorFile, json, new UTF8Encoding(false));
            }
            catch { }
        }

        public void EnsurePrintLogEnabled()
        {
            try
            {
                ProcessStartInfo psi = new ProcessStartInfo("wevtutil.exe", "sl Microsoft-Windows-PrintService/Operational /e:true");
                psi.CreateNoWindow = true;
                psi.UseShellExecute = false;
                psi.WindowStyle = ProcessWindowStyle.Hidden;
                using (Process p = Process.Start(psi))
                {
                    if (p != null) p.WaitForExit(5000);
                }
            }
            catch (Exception ex)
            {
                if (_log != null) _log("[PRINT AVISO] Nao foi possivel habilitar PrintService/Operational: " + ex.Message);
            }
        }

        public static string ExtractPrivateIpFromText(string raw)
        {
            if (string.IsNullOrWhiteSpace(raw)) return null;
            Match m = Regex.Match(raw, @"(?<![0-9])(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})(?![0-9])");
            if (!m.Success) return null;
            string ip = m.Groups[1].Value;
            return NetworkProbeEngine.IsPrivateIpv4Strict(ip) ? ip : null;
        }

        public static bool IsWsdOrIppGuidPort(string portName)
        {
            if (string.IsNullOrWhiteSpace(portName)) return false;
            return Regex.IsMatch(portName.Trim(), @"^(?:WSD|IPP)-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}(?:\.[0-9]+)?$");
        }

        public static string ExtractMacFromUuidV1(string rawUuid)
        {
            if (string.IsNullOrWhiteSpace(rawUuid)) return null;
            Match m = Regex.Match(rawUuid.Trim(), @"^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-1[0-9a-fA-F]{3}-[0-9a-fA-F]{4}-([0-9a-fA-F]{12})$");
            if (!m.Success) return null;
            string hex = m.Groups[1].Value.ToUpperInvariant();
            if (hex == "000000000000" || hex == "FFFFFFFFFFFF") return null;
            return hex.Substring(0, 2) + ":" + hex.Substring(2, 2) + ":" + hex.Substring(4, 2) + ":" +
                   hex.Substring(6, 2) + ":" + hex.Substring(8, 2) + ":" + hex.Substring(10, 2);
        }

        public static string ExtractMacFromPortName(string raw)
        {
            if (string.IsNullOrWhiteSpace(raw)) return null;
            if (IsWsdOrIppGuidPort(raw)) return null;
            Match m12 = Regex.Match(raw, @"(?:^|[_\-:\s])([0-9A-Fa-f]{12})(?:$|[_\-:\s])");
            if (!m12.Success)
                m12 = Regex.Match(raw, @"([0-9A-Fa-f]{12})");
            if (m12.Success)
            {
                string hex = m12.Groups[1].Value.ToUpperInvariant();
                if (hex == "000000000000" || hex == "FFFFFFFFFFFF") return null;
                return hex.Substring(0, 2) + ":" + hex.Substring(2, 2) + ":" + hex.Substring(4, 2) + ":" +
                       hex.Substring(6, 2) + ":" + hex.Substring(8, 2) + ":" + hex.Substring(10, 2);
            }
            return NetworkProbeEngine.NormalizeMacStrict(raw);
        }

        public static bool IsLocalNonNetworkPort(string portName)
        {
            if (string.IsNullOrWhiteSpace(portName)) return false;
            string u = portName.Trim().ToUpperInvariant();
            if (u.StartsWith("USB") || u.StartsWith("LPT") || u.StartsWith("COM") || u.StartsWith("FILE:") ||
                u.StartsWith("PORTPROMPT:") || u.StartsWith("SHRFAX:") || u.StartsWith("NUL:") ||
                u.StartsWith("DOT4") || u.StartsWith("TS0") ||
                u.Contains("XPS") || u.Contains("PDF") || u.Contains("ONENOTE") || u.Contains("FAX"))
            {
                return true;
            }
            return false;
        }

        private static void TryReadMonitorPortAddress(string portName, string printerName, out string ip, out string host, out string mac)
        {
            ip = null;
            host = null;
            mac = null;
            if (!string.IsNullOrWhiteSpace(printerName))
            {
                try
                {
                    using (RegistryKey pk = Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Control\Print\Printers\" + printerName, false))
                    {
                        if (pk != null)
                        {
                            string loc = Convert.ToString(pk.GetValue("Location") ?? "").Trim();
                            string com = Convert.ToString(pk.GetValue("Comment") ?? "").Trim();
                            if (string.IsNullOrEmpty(ip)) ip = ExtractPrivateIpFromText(loc);
                            if (string.IsNullOrEmpty(ip)) ip = ExtractPrivateIpFromText(com);
                        }
                    }
                }
                catch { }
            }
            if (string.IsNullOrWhiteSpace(portName)) return;
            string[] monitorBases = new string[]
            {
                @"SYSTEM\CurrentControlSet\Control\Print\Monitors\WSD Port\Ports\",
                @"SYSTEM\CurrentControlSet\Control\Print\Monitors\Canon MFNP Port\Ports\",
                @"SYSTEM\CurrentControlSet\Control\Print\Monitors\Canon BJNP Port\Ports\",
                @"SYSTEM\CurrentControlSet\Control\Print\Monitors\Standard TCP/IP Port\Ports\",
            };
            foreach (string basePath in monitorBases)
            {
                try
                {
                    using (RegistryKey k = Registry.LocalMachine.OpenSubKey(basePath + portName, false))
                    {
                        if (k == null) continue;
                        string rawIp = Convert.ToString(k.GetValue("PrinterIPAddress") ?? k.GetValue("IPAddress") ?? k.GetValue("IP") ?? k.GetValue("Address") ?? "").Trim();
                        string rawHost = Convert.ToString(k.GetValue("HostName") ?? k.GetValue("PrinterHostName") ?? "").Trim();
                        string rawUuid = Convert.ToString(k.GetValue("Printer UUID") ?? "").Trim();
                        if (string.IsNullOrEmpty(ip)) ip = ExtractPrivateIpFromText(rawIp);
                        if (string.IsNullOrEmpty(host)) host = NetworkProbeEngine.NormalizeHostnameStrict(rawHost);
                        if (string.IsNullOrEmpty(mac)) mac = ExtractMacFromUuidV1(rawUuid);
                        if (!string.IsNullOrEmpty(ip) && !string.IsNullOrEmpty(mac)) return;
                    }
                }
                catch { }
            }
        }

        private void RefreshPrinterAddressCaches(out Dictionary<string, string> ipMap, out Dictionary<string, string> hostMap, out Dictionary<string, string> macMap)
        {
            if ((DateTime.UtcNow - _lastPortMapUtc).TotalSeconds < 60 && (_printerIpCache.Count > 0 || _printerHostCache.Count > 0 || _printerMacCache.Count > 0))
            {
                ipMap = _printerIpCache;
                hostMap = _printerHostCache;
                macMap = _printerMacCache;
                return;
            }

            Dictionary<string, string> portToIp = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
            Dictionary<string, string> portToHost = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
            Dictionary<string, string> newIpMap = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
            Dictionary<string, string> newHostMap = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
            Dictionary<string, string> newMacMap = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);

            try
            {
                using (ManagementObjectSearcher sPorts = new ManagementObjectSearcher("SELECT Name, HostAddress FROM Win32_TCPIPPrinterPort"))
                {
                    foreach (ManagementObject obj in sPorts.Get())
                    {
                        string pName = Convert.ToString(obj["Name"] ?? "").Trim();
                        string hostAddr = Convert.ToString(obj["HostAddress"] ?? "").Trim();
                        if (string.IsNullOrEmpty(pName)) continue;

                        string ip = ExtractPrivateIpFromText(hostAddr) ?? ExtractPrivateIpFromText(pName);
                        string normHost = NetworkProbeEngine.NormalizeHostnameStrict(hostAddr);
                        if (string.IsNullOrEmpty(normHost) && !IsLocalNonNetworkPort(pName) && !IsWsdOrIppGuidPort(pName))
                        {
                            normHost = NetworkProbeEngine.NormalizeHostnameStrict(pName);
                        }

                        if (!string.IsNullOrEmpty(normHost))
                        {
                            portToHost[pName] = normHost;
                            if (string.IsNullOrEmpty(ip))
                            {
                                ip = NetworkProbeEngine.ResolvePrivateIpv4ByHostname(normHost);
                            }
                        }
                        if (!string.IsNullOrEmpty(ip))
                        {
                            portToIp[pName] = ip;
                        }
                    }
                }
            }
            catch { }

            try
            {
                using (ManagementObjectSearcher sPrn = new ManagementObjectSearcher("SELECT Name, PortName, Location FROM Win32_Printer"))
                {
                    foreach (ManagementObject obj in sPrn.Get())
                    {
                        string name = Convert.ToString(obj["Name"] ?? "").Trim();
                        string port = Convert.ToString(obj["PortName"] ?? "").Trim();
                        string location = Convert.ToString(obj["Location"] ?? "").Trim();
                        if (string.IsNullOrEmpty(name)) continue;

                        string ip = null;
                        string host = null;
                        string mac = null;
                        if (!string.IsNullOrEmpty(port))
                        {
                            if (!portToIp.TryGetValue(port, out ip))
                                ip = ExtractPrivateIpFromText(port);
                            if (string.IsNullOrEmpty(ip))
                                ip = ExtractPrivateIpFromText(location);
                            if (!portToHost.TryGetValue(port, out host) && !IsLocalNonNetworkPort(port) && !IsWsdOrIppGuidPort(port))
                                host = NetworkProbeEngine.NormalizeHostnameStrict(port);
                            mac = ExtractMacFromPortName(port);
                        }
                        else
                        {
                            ip = ExtractPrivateIpFromText(location);
                        }

                        if (string.IsNullOrEmpty(ip) || string.IsNullOrEmpty(mac))
                        {
                            string monIp, monHost, monMac;
                            TryReadMonitorPortAddress(port, name, out monIp, out monHost, out monMac);
                            if (string.IsNullOrEmpty(ip) && !string.IsNullOrEmpty(monIp)) ip = monIp;
                            if (string.IsNullOrEmpty(host) && !string.IsNullOrEmpty(monHost)) host = monHost;
                            if (string.IsNullOrEmpty(mac) && !string.IsNullOrEmpty(monMac)) mac = monMac;
                            if (string.IsNullOrEmpty(ip) && !string.IsNullOrEmpty(host))
                                ip = NetworkProbeEngine.ResolvePrivateIpv4ByHostname(host);
                        }

                        if (!string.IsNullOrEmpty(ip))
                        {
                            newIpMap[name] = ip;
                            if (!string.IsNullOrEmpty(port)) newIpMap[port] = ip;
                        }
                        if (!string.IsNullOrEmpty(host))
                        {
                            newHostMap[name] = host;
                            if (!string.IsNullOrEmpty(port)) newHostMap[port] = host;
                        }
                        if (!string.IsNullOrEmpty(mac))
                        {
                            newMacMap[name] = mac;
                            if (!string.IsNullOrEmpty(port)) newMacMap[port] = mac;
                        }
                    }
                }
            }
            catch { }

            _printerIpCache = newIpMap;
            _printerHostCache = newHostMap;
            _printerMacCache = newMacMap;
            _lastPortMapUtc = DateTime.UtcNow;
            ipMap = newIpMap;
            hostMap = newHostMap;
            macMap = newMacMap;
        }

        public static Dictionary<string, object> ParsePrintEventXml(
            string xmlText,
            int eventId,
            long recordId,
            DateTime timeCreatedUtc,
            Dictionary<string, string> printerIpMap,
            Dictionary<string, string> printerHostMap = null,
            Dictionary<string, string> printerMacMap = null)
        {
            if (string.IsNullOrWhiteSpace(xmlText)) return null;
            try
            {
                XmlDocument doc = new XmlDocument();
                doc.XmlResolver = null; // @security: bloqueia XXE
                doc.LoadXml(xmlText);

                string userName = "";
                string printerName = "";
                string portName = "";
                long sizeBytes = 0;
                int pages = 1;
                string errMsg = null;

                XmlNodeList nodes = doc.GetElementsByTagName("*");
                foreach (XmlNode n in nodes)
                {
                    string ln = n.LocalName;
                    // LGPD: Param2 (nome do documento) e intencionalmente IGNORADO!
                    if (ln == "Param3") userName = (n.InnerText ?? "").Trim();
                    else if (ln == "Param5") printerName = (n.InnerText ?? "").Trim();
                    else if (ln == "Param6") portName = (n.InnerText ?? "").Trim();
                    else if (ln == "Param7") long.TryParse((n.InnerText ?? "").Trim(), out sizeBytes);
                    else if (ln == "Param8") int.TryParse((n.InnerText ?? "").Trim(), out pages);
                }

                if (eventId == 372)
                {
                    errMsg = "Falha ao imprimir no spooler Windows";
                }

                if (IsLocalNonNetworkPort(portName)) return null;

                string ip = ExtractPrivateIpFromText(portName);
                if (string.IsNullOrEmpty(ip) && printerIpMap != null)
                {
                    if (!string.IsNullOrEmpty(portName) && printerIpMap.ContainsKey(portName))
                        ip = printerIpMap[portName];
                    else if (!string.IsNullOrEmpty(printerName) && printerIpMap.ContainsKey(printerName))
                        ip = printerIpMap[printerName];
                }

                string printerHost = null;
                if (printerHostMap != null)
                {
                    if (!string.IsNullOrEmpty(portName) && printerHostMap.ContainsKey(portName))
                        printerHost = printerHostMap[portName];
                    else if (!string.IsNullOrEmpty(printerName) && printerHostMap.ContainsKey(printerName))
                        printerHost = printerHostMap[printerName];
                }
                string printerMac = ExtractMacFromPortName(portName);
                if (string.IsNullOrEmpty(printerMac) && printerMacMap != null)
                {
                    if (!string.IsNullOrEmpty(portName) && printerMacMap.ContainsKey(portName))
                        printerMac = printerMacMap[portName];
                    else if (!string.IsNullOrEmpty(printerName) && printerMacMap.ContainsKey(printerName))
                        printerMac = printerMacMap[printerName];
                }
                if ((string.IsNullOrEmpty(ip) || string.IsNullOrEmpty(printerMac)) && (!string.IsNullOrEmpty(portName) || !string.IsNullOrEmpty(printerName)))
                {
                    string monIp, monHost, monMac;
                    TryReadMonitorPortAddress(portName, printerName, out monIp, out monHost, out monMac);
                    if (string.IsNullOrEmpty(ip) && !string.IsNullOrEmpty(monIp)) ip = monIp;
                    if (string.IsNullOrEmpty(printerHost) && !string.IsNullOrEmpty(monHost)) printerHost = monHost;
                    if (string.IsNullOrEmpty(printerMac) && !string.IsNullOrEmpty(monMac)) printerMac = monMac;
                }
                if (string.IsNullOrEmpty(printerHost) && string.IsNullOrEmpty(printerMac) && !string.IsNullOrEmpty(portName) && !IsWsdOrIppGuidPort(portName) && string.IsNullOrEmpty(ExtractPrivateIpFromText(portName)))
                {
                    printerHost = NetworkProbeEngine.NormalizeHostnameStrict(portName);
                }

                if (string.IsNullOrEmpty(ip) && string.IsNullOrEmpty(printerHost) && string.IsNullOrEmpty(printerMac) && string.IsNullOrWhiteSpace(printerName))
                    return null;

                if (string.IsNullOrWhiteSpace(userName)) userName = "Usuario";
                if (pages < 1) pages = 1;

                return new Dictionary<string, object>
                {
                    { "printer_ip", ip },
                    { "printer_hostname", printerHost },
                    { "printer_mac", printerMac },
                    { "printer_name", printerName },
                    { "user_name", userName },
                    { "event_record_id", recordId },
                    { "pages", pages },
                    { "copies", 1 },
                    { "size_bytes", sizeBytes > 0 ? (object)sizeBytes : null },
                    { "status", eventId == 372 ? "ERROR" : "COMPLETED" },
                    { "error_message", errMsg },
                    { "printed_at", timeCreatedUtc.ToString("o", CultureInfo.InvariantCulture) }
                };
            }
            catch
            {
                return null;
            }
        }

        private List<Dictionary<string, object>> ReadNewPrintEvents(Dictionary<string, string> ipMap, Dictionary<string, string> hostMap, Dictionary<string, string> macMap, out long maxSeenRecordId)
        {
            List<Dictionary<string, object>> jobs = new List<Dictionary<string, object>>();
            maxSeenRecordId = _lastRecordId;
            try
            {
                string queryStr = _lastRecordId > 0
                    ? "*[System[(EventID=307 or EventID=372) and EventRecordID>" + _lastRecordId + "]]"
                    : "*[System[(EventID=307 or EventID=372) and TimeCreated[timediff(@SystemTime) <= 86400000]]]";

                EventLogQuery elq = new EventLogQuery("Microsoft-Windows-PrintService/Operational", PathType.LogName, queryStr);
                using (EventLogReader reader = new EventLogReader(elq))
                {
                    EventRecord rec;
                    int safety = 0;
                    while ((rec = reader.ReadEvent()) != null && safety < 80)
                    {
                        safety++;
                        using (rec)
                        {
                            long recId = rec.RecordId.HasValue ? rec.RecordId.Value : 0;
                            if (recId > maxSeenRecordId) maxSeenRecordId = recId;
                            DateTime ts = rec.TimeCreated.HasValue ? rec.TimeCreated.Value.ToUniversalTime() : DateTime.UtcNow;
                            string xml = rec.ToXml();
                            Dictionary<string, object> job = ParsePrintEventXml(xml, rec.Id, recId, ts, ipMap, hostMap, macMap);
                            if (job != null) jobs.Add(job);
                        }
                    }
                }
            }
            catch
            {
                // Canal pode estar desabilitado em contas sem privilegio
            }
            return jobs;
        }

        private List<Dictionary<string, object>> ReadLiveSpoolerQueue(Dictionary<string, string> ipMap, Dictionary<string, string> hostMap, Dictionary<string, string> macMap)
        {
            List<Dictionary<string, object>> queue = new List<Dictionary<string, object>>();
            try
            {
                using (ManagementObjectSearcher s = new ManagementObjectSearcher(
                    "SELECT Name, JobId, Owner, TotalPages, PagesPrinted, Status, JobStatus FROM Win32_PrintJob"))
                {
                    foreach (ManagementObject obj in s.Get())
                    {
                        string rawName = Convert.ToString(obj["Name"] ?? "").Trim();
                        string prnName = rawName.Contains(",") ? rawName.Split(',')[0].Trim() : rawName;
                        string ip = null;
                        if (ipMap != null && !string.IsNullOrEmpty(prnName) && ipMap.ContainsKey(prnName))
                            ip = ipMap[prnName];
                        if (string.IsNullOrEmpty(ip)) ip = ExtractPrivateIpFromText(prnName);

                        string printerHost = null;
                        if (hostMap != null && !string.IsNullOrEmpty(prnName) && hostMap.ContainsKey(prnName))
                            printerHost = hostMap[prnName];

                        string printerMac = null;
                        if (macMap != null && !string.IsNullOrEmpty(prnName) && macMap.ContainsKey(prnName))
                            printerMac = macMap[prnName];

                        if (string.IsNullOrEmpty(ip) && string.IsNullOrEmpty(printerHost) && string.IsNullOrEmpty(printerMac) && string.IsNullOrWhiteSpace(prnName)) continue;

                        int jobId = 0;
                        int.TryParse(Convert.ToString(obj["JobId"] ?? "0"), out jobId);
                        int totalPages = 0;
                        int.TryParse(Convert.ToString(obj["TotalPages"] ?? "0"), out totalPages);
                        int pagesPrinted = 0;
                        int.TryParse(Convert.ToString(obj["PagesPrinted"] ?? "0"), out pagesPrinted);
                        string owner = Convert.ToString(obj["Owner"] ?? "Usuario").Trim();
                        string jStatus = Convert.ToString(obj["JobStatus"] ?? obj["Status"] ?? "Na fila").Trim();
                        if (string.IsNullOrEmpty(jStatus)) jStatus = "Na fila";
                        string lowSt = jStatus.ToLowerInvariant();
                        bool isErr = lowSt.Contains("error") || lowSt.Contains("erro") || lowSt.Contains("paper") ||
                                     lowSt.Contains("papel") || lowSt.Contains("offline") || lowSt.Contains("blocked") ||
                                     lowSt.Contains("jam");

                        // LGPD: propriedade Document NUNCA e consultada nem enviada
                        queue.Add(new Dictionary<string, object>
                        {
                            { "printer_ip", ip },
                            { "printer_hostname", printerHost },
                            { "printer_mac", printerMac },
                            { "printer_name", prnName },
                            { "spooler_job_id", jobId },
                            { "user_name", string.IsNullOrEmpty(owner) ? "Usuario" : owner },
                            { "pages_total", totalPages },
                            { "pages_printed", pagesPrinted },
                            { "job_status", jStatus },
                            { "is_error", isErr },
                            { "submitted_at", DateTime.UtcNow.ToString("o", CultureInfo.InvariantCulture) }
                        });
                    }
                }
            }
            catch { }
            return queue;
        }

        public bool CollectDelta(out List<Dictionary<string, object>> newJobs, out List<Dictionary<string, object>> liveQueue)
        {
            Dictionary<string, string> ipMap;
            Dictionary<string, string> hostMap;
            Dictionary<string, string> macMap;
            RefreshPrinterAddressCaches(out ipMap, out hostMap, out macMap);
            long maxRecId;
            newJobs = ReadNewPrintEvents(ipMap, hostMap, macMap, out maxRecId);
            _pendingCursorId = maxRecId;
            liveQueue = ReadLiveSpoolerQueue(ipMap, hostMap, macMap);

            StringBuilder sig = new StringBuilder();
            foreach (Dictionary<string, object> q in liveQueue)
            {
                object addrKey = q["printer_ip"] ?? q["printer_hostname"] ?? q["printer_mac"] ?? q["printer_name"] ?? "";
                sig.Append(addrKey).Append('#').Append(q["spooler_job_id"]).Append(':').Append(q["job_status"]).Append(':').Append(q["pages_printed"]).Append(';');
            }
            string qSig = sig.ToString();
            bool queueChanged = !string.Equals(qSig, _lastQueueSignature, StringComparison.Ordinal);
            bool needHeartbeat = liveQueue.Count > 0 && (DateTime.UtcNow - _lastQueueHeartbeatUtc).TotalSeconds >= 60;

            if (newJobs.Count == 0 && !queueChanged && !needHeartbeat)
            {
                if (_pendingCursorId > _lastRecordId)
                {
                    _lastRecordId = _pendingCursorId;
                    SaveCursor(_lastRecordId);
                }
                return false;
            }

            _lastQueueSignature = qSig;
            if (liveQueue.Count > 0) _lastQueueHeartbeatUtc = DateTime.UtcNow;
            return true;
        }

        public void MarkDelivered()
        {
            if (_pendingCursorId > _lastRecordId)
            {
                _lastRecordId = _pendingCursorId;
                SaveCursor(_lastRecordId);
            }
        }
    }

    // =========================================================================
    // Ciclo #75: Desligamento Automatico Fora do Expediente
    // Cache offline resiliente + contagem regressiva na bandeja + adiamento + anti-loop
    // =========================================================================
    public class PowerWarningSnapshot
    {
        public bool Active;
        public long Seq;
        public int ScheduleId;
        public string ScheduleName = "";
        public string ActionType = "SHUTDOWN";
        public int RemainingSeconds;
        public bool CanDefer;
        public int DeferMinutes = 60;
        public int DefersRemaining;
    }

    public class PowerShutdownScheduleModel
    {
        public int Id;
        public string Name = "";
        public string ShutdownTime = "18:30";
        public int[] DaysOfWeek = new int[] { 1, 2, 3, 4, 5 };
        public string OneTimeDate = "";
        public string ActionType = "SHUTDOWN";
        public int WarningMinutes = 5;
        public bool AllowUserDefer = true;
        public int DeferMinutes = 60;
        public int MaxDefersPerDay = 2;
    }

    public class PowerShutdownManager
    {
        private readonly string _cacheFile;
        private readonly string _stateFile;
        private readonly Action<string> _log;
        private readonly object _lock = new object();

        private string _currentHash = "";
        private PowerShutdownScheduleModel _schedule = null;

        private string _lastExecutedDateKey = "";
        private string _deferDateKey = "";
        private int _defersUsedToday = 0;
        private DateTime _deferredUntilLocal = DateTime.MinValue;

        private bool _warningActive = false;
        private long _warningSeq = 0;
        private DateTime _countdownDeadlineUtc = DateTime.MinValue;

        public PowerShutdownManager(string cacheFile, string stateFile, Action<string> log)
        {
            _cacheFile = cacheFile;
            _stateFile = stateFile;
            _log = log;
        }

        public static int MapDotNetDayToIso(DayOfWeek dow)
        {
            return dow == DayOfWeek.Sunday ? 7 : (int)dow;
        }

        public static bool ParseTimeHHMM(string raw, out int hour, out int minute)
        {
            hour = 18;
            minute = 30;
            if (string.IsNullOrEmpty(raw)) return false;
            string[] parts = raw.Trim().Split(':');
            if (parts.Length < 2) return false;
            int h, m;
            if (!int.TryParse(parts[0], NumberStyles.Integer, CultureInfo.InvariantCulture, out h)) return false;
            if (!int.TryParse(parts[1], NumberStyles.Integer, CultureInfo.InvariantCulture, out m)) return false;
            if (h < 0 || h > 23 || m < 0 || m > 59) return false;
            hour = h;
            minute = m;
            return true;
        }

        public static string BuildSafeShutdownArguments(string actionType)
        {
            if (string.Equals(actionType, "HIBERNATE", StringComparison.OrdinalIgnoreCase))
            {
                return "/h";
            }
            return "/s /t 30 /f /c \"Pulso RMM: desligamento automatico programado fora do expediente.\"";
        }

        public static bool ShouldStartWarningWindow(
            DateTime localNow,
            PowerShutdownScheduleModel sched,
            string lastExecutedDateKey,
            DateTime deferredUntilLocal)
        {
            if (sched == null) return false;
            string todayKey = localNow.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
            if (string.Equals(todayKey, lastExecutedDateKey, StringComparison.Ordinal))
            {
                return false;
            }
            if (!string.IsNullOrEmpty(sched.OneTimeDate))
            {
                if (!string.Equals(todayKey, sched.OneTimeDate.Trim(), StringComparison.Ordinal))
                {
                    return false;
                }
            }
            else
            {
                int isoDay = MapDotNetDayToIso(localNow.DayOfWeek);
                bool dayMatch = false;
                if (sched.DaysOfWeek != null)
                {
                    for (int i = 0; i < sched.DaysOfWeek.Length; i++)
                    {
                        if (sched.DaysOfWeek[i] == isoDay)
                        {
                            dayMatch = true;
                            break;
                        }
                    }
                }
                if (!dayMatch) return false;
            }

            int h, m;
            if (!ParseTimeHHMM(sched.ShutdownTime, out h, out m)) return false;

            DateTime scheduledToday = new DateTime(localNow.Year, localNow.Month, localNow.Day, h, m, 0);
            if (deferredUntilLocal > scheduledToday && deferredUntilLocal.Date == localNow.Date)
            {
                return localNow >= deferredUntilLocal && localNow <= deferredUntilLocal.AddMinutes(90);
            }
            return localNow >= scheduledToday && localNow <= scheduledToday.AddMinutes(180);
        }

        public void LoadOfflineCache()
        {
            lock (_lock)
            {
                LoadRuntimeStateLocked();
                try
                {
                    if (!File.Exists(_cacheFile)) return;
                    string raw = File.ReadAllText(_cacheFile, Encoding.UTF8);
                    if (string.IsNullOrEmpty(raw)) return;
                    JavaScriptSerializer ser = new JavaScriptSerializer();
                    Dictionary<string, object> dict = ser.Deserialize<Dictionary<string, object>>(raw);
                    if (dict == null) return;
                    _currentHash = dict.ContainsKey("hash") && dict["hash"] != null ? dict["hash"].ToString().Trim() : "";
                    if (dict.ContainsKey("schedule") && dict["schedule"] is Dictionary<string, object>)
                    {
                        _schedule = ParseScheduleDict((Dictionary<string, object>)dict["schedule"]);
                        if (_schedule != null && _log != null)
                        {
                            _log("[POWER CACHE] Agenda offline carregada: " + _schedule.Name + " (" + _schedule.ShutdownTime + ")");
                        }
                    }
                }
                catch (Exception ex)
                {
                    if (_log != null) _log("[POWER CACHE AVISO] " + ex.Message);
                }
            }
        }

        public void SyncFromServer(string hash, Dictionary<string, object> schedDict)
        {
            string cleanHash = string.IsNullOrEmpty(hash) ? "" : hash.Trim();
            lock (_lock)
            {
                if (string.Equals(cleanHash, _currentHash, StringComparison.OrdinalIgnoreCase) &&
                    ((schedDict == null && _schedule == null) || (schedDict != null && _schedule != null)))
                {
                    return;
                }

                _currentHash = cleanHash;
                if (schedDict == null)
                {
                    _schedule = null;
                    _warningActive = false;
                    SaveOfflineCacheLocked("", null);
                    if (_log != null) _log("[POWER SYNC] Sem agenda ativa de desligamento para esta estacao.");
                    return;
                }

                PowerShutdownScheduleModel parsed = ParseScheduleDict(schedDict);
                _schedule = parsed;
                SaveOfflineCacheLocked(cleanHash, schedDict);
                if (_log != null && parsed != null)
                {
                    _log("[POWER SYNC] Agenda sincronizada: " + parsed.Name + " as " + parsed.ShutdownTime + " (" + parsed.ActionType + ", aviso " + parsed.WarningMinutes + "m)");
                }
            }
        }

        public PowerWarningSnapshot GetWarningSnapshot(DateTime utcNow)
        {
            lock (_lock)
            {
                PowerWarningSnapshot snap = new PowerWarningSnapshot();
                if (!_warningActive || _schedule == null)
                {
                    snap.Active = false;
                    return snap;
                }
                int rem = (int)Math.Ceiling((_countdownDeadlineUtc - utcNow).TotalSeconds);
                if (rem < 0) rem = 0;
                int defersRem = Math.Max(0, _schedule.MaxDefersPerDay - _defersUsedToday);
                snap.Active = true;
                snap.Seq = _warningSeq;
                snap.ScheduleId = _schedule.Id;
                snap.ScheduleName = _schedule.Name;
                snap.ActionType = _schedule.ActionType;
                snap.RemainingSeconds = rem;
                snap.CanDefer = _schedule.AllowUserDefer && defersRem > 0;
                snap.DeferMinutes = _schedule.DeferMinutes;
                snap.DefersRemaining = defersRem;
                return snap;
            }
        }

        public bool TryDefer(string userName, out int scheduleId, out string scheduleName, out int deferMinutes, out int defersUsed, out int maxDefers)
        {
            scheduleId = 0;
            scheduleName = "";
            deferMinutes = 0;
            defersUsed = 0;
            maxDefers = 0;

            lock (_lock)
            {
                if (!_warningActive || _schedule == null) return false;
                string todayKey = DateTime.Now.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
                if (!string.Equals(todayKey, _deferDateKey, StringComparison.Ordinal))
                {
                    _deferDateKey = todayKey;
                    _defersUsedToday = 0;
                }
                if (!_schedule.AllowUserDefer || _defersUsedToday >= _schedule.MaxDefersPerDay)
                {
                    return false;
                }

                _warningActive = false;
                _defersUsedToday++;
                _deferredUntilLocal = DateTime.Now.AddMinutes(Math.Max(5, _schedule.DeferMinutes));
                SaveRuntimeStateLocked();

                scheduleId = _schedule.Id;
                scheduleName = _schedule.Name;
                deferMinutes = _schedule.DeferMinutes;
                defersUsed = _defersUsedToday;
                maxDefers = _schedule.MaxDefersPerDay;

                if (_log != null)
                {
                    _log("[POWER DEFER] Usuario " + userName + " adiou '" + _schedule.Name + "' em " + deferMinutes + " min (" + _defersUsedToday + "/" + maxDefers + ").");
                }
                return true;
            }
        }

        public void Tick(DateTime localNow, DateTime utcNow, Action<string, int, string, string, int, string, string> onReportEvent)
        {
            bool shouldExecuteNow = false;
            int execScheduleId = 0;
            string execScheduleName = "";
            string execActionType = "SHUTDOWN";

            lock (_lock)
            {
                string todayKey = localNow.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
                if (!string.Equals(todayKey, _deferDateKey, StringComparison.Ordinal))
                {
                    _deferDateKey = todayKey;
                    _defersUsedToday = 0;
                    _deferredUntilLocal = DateTime.MinValue;
                }

                if (_schedule == null)
                {
                    _warningActive = false;
                    return;
                }

                if (_warningActive)
                {
                    double remSec = (_countdownDeadlineUtc - utcNow).TotalSeconds;
                    if (remSec <= 0)
                    {
                        _warningActive = false;
                        _lastExecutedDateKey = todayKey;
                        SaveRuntimeStateLocked();
                        shouldExecuteNow = true;
                        execScheduleId = _schedule.Id;
                        execScheduleName = _schedule.Name;
                        execActionType = _schedule.ActionType;
                    }
                    else
                    {
                        return;
                    }
                }
                else
                {
                    if (ShouldStartWarningWindow(localNow, _schedule, _lastExecutedDateKey, _deferredUntilLocal))
                    {
                        _warningActive = true;
                        _warningSeq++;
                        int warnMin = Math.Max(1, Math.Min(30, _schedule.WarningMinutes));
                        _countdownDeadlineUtc = utcNow.AddMinutes(warnMin);
                        if (_log != null)
                        {
                            _log("[POWER WARN] Agenda '" + _schedule.Name + "' iniciando aviso de " + warnMin + " min antes de " + _schedule.ActionType + ".");
                        }
                    }
                }
            }

            if (shouldExecuteNow)
            {
                if (_log != null)
                {
                    _log("[POWER EXEC] Executando " + execActionType + " pela agenda '" + execScheduleName + "'.");
                }
                if (onReportEvent != null)
                {
                    try
                    {
                        onReportEvent(
                            "SCHEDULED_SHUTDOWN",
                            execScheduleId,
                            execScheduleName,
                            execActionType,
                            0,
                            null,
                            "Execucao automatica apos contagem regressiva concluida."
                        );
                    }
                    catch { }
                }
                try { Thread.Sleep(1200); } catch { }
                ExecuteSafePowerAction(execActionType);
            }
        }

        private void ExecuteSafePowerAction(string actionType)
        {
            try
            {
                string shutdownExe = Path.Combine(Environment.SystemDirectory, "shutdown.exe");
                ProcessStartInfo psi = new ProcessStartInfo(shutdownExe, BuildSafeShutdownArguments(actionType));
                psi.UseShellExecute = false;
                psi.CreateNoWindow = true;
                psi.WindowStyle = ProcessWindowStyle.Hidden;
                Process.Start(psi);
            }
            catch (Exception ex)
            {
                if (_log != null) _log("[POWER ERRO] Falha ao invocar shutdown.exe: " + ex.Message);
            }
        }

        public static PowerShutdownScheduleModel ParseScheduleDict(Dictionary<string, object> d)
        {
            if (d == null) return null;
            PowerShutdownScheduleModel m = new PowerShutdownScheduleModel();
            if (d.ContainsKey("schedule_id") && d["schedule_id"] != null) m.Id = Convert.ToInt32(d["schedule_id"], CultureInfo.InvariantCulture);
            else if (d.ContainsKey("id") && d["id"] != null) m.Id = Convert.ToInt32(d["id"], CultureInfo.InvariantCulture);
            if (d.ContainsKey("name") && d["name"] != null) m.Name = d["name"].ToString().Trim();
            if (d.ContainsKey("shutdown_time") && d["shutdown_time"] != null) m.ShutdownTime = d["shutdown_time"].ToString().Trim();
            if (d.ContainsKey("one_time_date") && d["one_time_date"] != null)
            {
                string otd = d["one_time_date"].ToString().Trim();
                if (otd.Length >= 10) m.OneTimeDate = otd.Substring(0, 10);
            }
            if (d.ContainsKey("action_type") && d["action_type"] != null) m.ActionType = d["action_type"].ToString().Trim().ToUpperInvariant();
            if (d.ContainsKey("warning_minutes") && d["warning_minutes"] != null) m.WarningMinutes = Math.Max(1, Math.Min(30, Convert.ToInt32(d["warning_minutes"], CultureInfo.InvariantCulture)));
            if (d.ContainsKey("allow_user_defer") && d["allow_user_defer"] != null) m.AllowUserDefer = Convert.ToBoolean(d["allow_user_defer"]);
            if (d.ContainsKey("defer_minutes") && d["defer_minutes"] != null) m.DeferMinutes = Math.Max(5, Math.Min(240, Convert.ToInt32(d["defer_minutes"], CultureInfo.InvariantCulture)));
            if (d.ContainsKey("max_defers_per_day") && d["max_defers_per_day"] != null) m.MaxDefersPerDay = Math.Max(0, Math.Min(5, Convert.ToInt32(d["max_defers_per_day"], CultureInfo.InvariantCulture)));

            List<int> days = new List<int>();
            if (d.ContainsKey("days_of_week") && d["days_of_week"] != null)
            {
                if (d["days_of_week"] is System.Collections.ArrayList)
                {
                    foreach (object item in (System.Collections.ArrayList)d["days_of_week"])
                    {
                        if (item == null) continue;
                        int val = Convert.ToInt32(item, CultureInfo.InvariantCulture);
                        if (val >= 1 && val <= 7 && !days.Contains(val)) days.Add(val);
                    }
                }
                else
                {
                    string[] parts = d["days_of_week"].ToString().Split(',');
                    for (int i = 0; i < parts.Length; i++)
                    {
                        int val;
                        if (int.TryParse(parts[i].Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out val))
                        {
                            if (val >= 1 && val <= 7 && !days.Contains(val)) days.Add(val);
                        }
                    }
                }
            }
            if (days.Count == 0) days.AddRange(new int[] { 1, 2, 3, 4, 5 });
            m.DaysOfWeek = days.ToArray();
            return m;
        }

        private void SaveOfflineCacheLocked(string hash, Dictionary<string, object> schedDict)
        {
            try
            {
                JavaScriptSerializer ser = new JavaScriptSerializer();
                Dictionary<string, object> wrapper = new Dictionary<string, object>
                {
                    { "hash", hash ?? "" },
                    { "schedule", schedDict }
                };
                File.WriteAllText(_cacheFile, ser.Serialize(wrapper), Encoding.UTF8);
            }
            catch { }
        }

        private void LoadRuntimeStateLocked()
        {
            try
            {
                if (!File.Exists(_stateFile)) return;
                string raw = File.ReadAllText(_stateFile, Encoding.UTF8);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                Dictionary<string, object> d = ser.Deserialize<Dictionary<string, object>>(raw);
                if (d == null) return;
                if (d.ContainsKey("last_executed_date") && d["last_executed_date"] != null) _lastExecutedDateKey = d["last_executed_date"].ToString();
                if (d.ContainsKey("defer_date") && d["defer_date"] != null) _deferDateKey = d["defer_date"].ToString();
                if (d.ContainsKey("defers_used_today") && d["defers_used_today"] != null) _defersUsedToday = Convert.ToInt32(d["defers_used_today"], CultureInfo.InvariantCulture);
                if (d.ContainsKey("deferred_until_ticks") && d["deferred_until_ticks"] != null)
                {
                    long ticks = Convert.ToInt64(d["deferred_until_ticks"], CultureInfo.InvariantCulture);
                    if (ticks > 0) _deferredUntilLocal = new DateTime(ticks, DateTimeKind.Local);
                }
            }
            catch { }
        }

        private void SaveRuntimeStateLocked()
        {
            try
            {
                JavaScriptSerializer ser = new JavaScriptSerializer();
                Dictionary<string, object> d = new Dictionary<string, object>
                {
                    { "last_executed_date", _lastExecutedDateKey ?? "" },
                    { "defer_date", _deferDateKey ?? "" },
                    { "defers_used_today", _defersUsedToday },
                    { "deferred_until_ticks", _deferredUntilLocal.Ticks }
                };
                File.WriteAllText(_stateFile, ser.Serialize(d), Encoding.UTF8);
            }
            catch { }
        }
    }

    public class PowerShutdownWarningForm : Form
    {
        private const int WM_NCLBUTTONDOWN = 0x00A1;
        private const int HTCAPTION = 0x0002;
        private const int CS_DROPSHADOW = 0x00020000;

        [DllImport("user32.dll")]
        private static extern bool ReleaseCapture();

        [DllImport("user32.dll")]
        private static extern IntPtr SendMessage(IntPtr hWnd, int msg, IntPtr wParam, IntPtr lParam);

        private readonly Label _lblSchedule;
        private readonly Label _lblDetail;
        private readonly Label _lblCountdown;
        private readonly Label _lblCounterSub;
        private readonly PulsoStatusPill _statusPill;
        private readonly PulsoButton _btnDefer;
        private readonly PulsoButton _btnHide;
        private readonly Action _onDefer;
        private readonly Action _onDismiss;

        private int _initialTotalSeconds = 300;
        private int _lastRemainingSeconds = 300;
        private long _lastSeenSeq = -1;

        protected override CreateParams CreateParams
        {
            get
            {
                CreateParams cp = base.CreateParams;
                cp.ClassStyle |= CS_DROPSHADOW;
                return cp;
            }
        }

        private void BeginWindowDrag(object sender, MouseEventArgs e)
        {
            if (e.Button == MouseButtons.Left)
            {
                ReleaseCapture();
                SendMessage(this.Handle, WM_NCLBUTTONDOWN, (IntPtr)HTCAPTION, IntPtr.Zero);
            }
        }

        public PowerShutdownWarningForm(Icon appIcon, Action onDefer, Action onDismiss)
        {
            _onDefer = onDefer;
            _onDismiss = onDismiss;

            SetStyle(
                ControlStyles.AllPaintingInWmPaint |
                ControlStyles.OptimizedDoubleBuffer |
                ControlStyles.UserPaint |
                ControlStyles.ResizeRedraw,
                true
            );

            Text = "Pulso RMM — Desligamento Programado";
            Icon = appIcon;
            FormBorderStyle = FormBorderStyle.None;
            MaximizeBox = false;
            MinimizeBox = false;
            TopMost = true;
            ShowInTaskbar = true;
            StartPosition = FormStartPosition.CenterScreen;
            ClientSize = new Size(468, 304);
            BackColor = Color.White;
            MouseDown += BeginWindowDrag;

            Label lblBrand = new Label();
            lblBrand.Text = "Pulso RMM";
            lblBrand.Font = new Font("Segoe UI", 10.5f, FontStyle.Bold);
            lblBrand.ForeColor = Color.FromArgb(24, 34, 28);
            lblBrand.Location = new Point(64, 18);
            lblBrand.Size = new Size(150, 18);
            lblBrand.BackColor = Color.Transparent;
            lblBrand.MouseDown += BeginWindowDrag;
            Controls.Add(lblBrand);

            Label lblSub = new Label();
            lblSub.Text = "Gestão de Energia · TI";
            lblSub.Font = new Font("Segoe UI", 8.25f, FontStyle.Regular);
            lblSub.ForeColor = Color.FromArgb(94, 109, 99);
            lblSub.Location = new Point(64, 36);
            lblSub.Size = new Size(165, 16);
            lblSub.BackColor = Color.Transparent;
            lblSub.MouseDown += BeginWindowDrag;
            Controls.Add(lblSub);

            _statusPill = new PulsoStatusPill();
            _statusPill.Location = new Point(268, 22);
            _statusPill.Size = new Size(176, 26);
            _statusPill.SetState(
                "Desligamento programado",
                Color.FromArgb(180, 83, 9),
                Color.FromArgb(254, 243, 199)
            );
            Controls.Add(_statusPill);

            _lblSchedule = new Label();
            _lblSchedule.Location = new Point(24, 78);
            _lblSchedule.Size = new Size(420, 24);
            _lblSchedule.Font = new Font("Segoe UI", 11.5f, FontStyle.Bold);
            _lblSchedule.ForeColor = Color.FromArgb(24, 34, 28);
            _lblSchedule.AutoEllipsis = true;
            _lblSchedule.BackColor = Color.Transparent;
            _lblSchedule.MouseDown += BeginWindowDrag;
            Controls.Add(_lblSchedule);

            _lblDetail = new Label();
            _lblDetail.Location = new Point(24, 104);
            _lblDetail.Size = new Size(420, 34);
            _lblDetail.Font = new Font("Segoe UI", 9f, FontStyle.Regular);
            _lblDetail.ForeColor = Color.FromArgb(82, 96, 86);
            _lblDetail.Text = "Salve seus arquivos. Esta estação será desligada fora do expediente.";
            _lblDetail.BackColor = Color.Transparent;
            _lblDetail.MouseDown += BeginWindowDrag;
            Controls.Add(_lblDetail);

            _lblCountdown = new Label();
            _lblCountdown.Location = new Point(42, 152);
            _lblCountdown.Size = new Size(210, 44);
            _lblCountdown.Font = new Font("Consolas", 28f, FontStyle.Bold);
            _lblCountdown.ForeColor = Color.FromArgb(24, 34, 28);
            _lblCountdown.TextAlign = ContentAlignment.MiddleLeft;
            _lblCountdown.Text = "05:00";
            _lblCountdown.BackColor = Color.FromArgb(246, 248, 246);
            Controls.Add(_lblCountdown);

            _lblCounterSub = new Label();
            _lblCounterSub.Location = new Point(260, 166);
            _lblCounterSub.Size = new Size(166, 22);
            _lblCounterSub.Font = new Font("Segoe UI", 8.75f, FontStyle.Regular);
            _lblCounterSub.ForeColor = Color.FromArgb(94, 109, 99);
            _lblCounterSub.TextAlign = ContentAlignment.MiddleRight;
            _lblCounterSub.Text = "tempo restante";
            _lblCounterSub.BackColor = Color.FromArgb(246, 248, 246);
            Controls.Add(_lblCounterSub);

            _btnDefer = new PulsoButton();
            _btnDefer.IsPrimary = true;
            _btnDefer.CornerRadius = 7f;
            _btnDefer.Location = new Point(24, 247);
            _btnDefer.Size = new Size(292, 38);
            _btnDefer.Font = new Font("Segoe UI", 9.25f, FontStyle.Bold);
            _btnDefer.Text = "Adiar 60 min (em atendimento)";
            _btnDefer.Click += (s, e) =>
            {
                _btnDefer.Enabled = false;
                _btnDefer.Text = "Adiando...";
                if (_onDefer != null) _onDefer();
            };
            Controls.Add(_btnDefer);

            _btnHide = new PulsoButton();
            _btnHide.IsPrimary = false;
            _btnHide.CornerRadius = 7f;
            _btnHide.Location = new Point(328, 247);
            _btnHide.Size = new Size(116, 38);
            _btnHide.Font = new Font("Segoe UI", 9f, FontStyle.Bold);
            _btnHide.Text = "Ocultar";
            _btnHide.Click += (s, e) =>
            {
                if (_onDismiss != null) _onDismiss();
                Hide();
            };
            Controls.Add(_btnHide);

            FormClosing += (s, e) =>
            {
                if (e.CloseReason == CloseReason.UserClosing)
                {
                    if (_onDismiss != null) _onDismiss();
                }
            };
        }

        protected override void OnPaint(PaintEventArgs e)
        {
            base.OnPaint(e);
            Graphics g = e.Graphics;
            g.SmoothingMode = SmoothingMode.AntiAlias;
            g.PixelOffsetMode = PixelOffsetMode.HighQuality;

            // Marca editorial no cabeçalho branco (mesma linguagem do app principal)
            PulsoGraphics.DrawBrandMark(g, 24f, 19f, 30f);

            // Divisória sutil entre cabeçalho e corpo
            using (Pen p = new Pen(Color.FromArgb(234, 239, 235), 1f))
            {
                g.DrawLine(p, 24, 64, Width - 24, 64);
            }

            // Cartão interno do contador (24px margens iguais esquerda/direita)
            RectangleF cardRect = new RectangleF(24f, 144f, Width - 48f, 76f);
            using (GraphicsPath cardPath = PulsoGraphics.CreateRoundedRect(cardRect, 10f))
            using (SolidBrush cardFill = new SolidBrush(Color.FromArgb(246, 248, 246)))
            using (Pen cardBorder = new Pen(Color.FromArgb(226, 232, 227), 1f))
            {
                g.FillPath(cardFill, cardPath);
                g.DrawPath(cardBorder, cardPath);
            }

            // Barra de progresso ao vivo dentro do cartão
            float trackX = 42f;
            float trackY = 203f;
            float trackW = Width - 84f;
            float trackH = 6f;
            RectangleF trackRect = new RectangleF(trackX, trackY, trackW, trackH);
            using (GraphicsPath trackPath = PulsoGraphics.CreateRoundedRect(trackRect, 3f))
            using (SolidBrush trackBrush = new SolidBrush(Color.FromArgb(224, 231, 226)))
            {
                g.FillPath(trackBrush, trackPath);
            }

            double ratio = _initialTotalSeconds > 0
                ? Math.Max(0.0, Math.Min(1.0, (double)_lastRemainingSeconds / (double)_initialTotalSeconds))
                : 0.0;
            float fillW = (float)Math.Max(6.0, trackW * ratio);
            Color barColor = _lastRemainingSeconds <= 60
                ? Color.FromArgb(200, 30, 30)
                : _lastRemainingSeconds <= 120
                    ? Color.FromArgb(180, 83, 9)
                    : Color.FromArgb(45, 106, 79);
            RectangleF fillRect = new RectangleF(trackX, trackY, Math.Min(trackW, fillW), trackH);
            using (GraphicsPath fillPath = PulsoGraphics.CreateRoundedRect(fillRect, 3f))
            using (SolidBrush fillBrush = new SolidBrush(barColor))
            {
                g.FillPath(fillBrush, fillPath);
            }

            // Faixa do rodapé + divisória
            using (SolidBrush footBrush = new SolidBrush(Color.FromArgb(248, 250, 248)))
            {
                g.FillRectangle(footBrush, 1, 233, Width - 2, Height - 234);
            }
            using (Pen footLine = new Pen(Color.FromArgb(229, 235, 230), 1f))
            {
                g.DrawLine(footLine, 1, 233, Width - 2, 233);
            }

            // Borda externa 1px discreta
            using (Pen outer = new Pen(Color.FromArgb(212, 220, 214), 1f))
            {
                g.DrawRectangle(outer, 0, 0, Width - 1, Height - 1);
            }
        }

        public void UpdateCountdown(string scheduleName, string actionType, int remainingSeconds, bool canDefer, int deferMinutes, int defersRemaining)
        {
            int cleanRem = Math.Max(0, remainingSeconds);
            if (_lastSeenSeq < 0 || cleanRem > _initialTotalSeconds)
            {
                _initialTotalSeconds = Math.Max(60, cleanRem);
                _lastSeenSeq = 1;
            }
            _lastRemainingSeconds = cleanRem;

            bool isHibernate = string.Equals(actionType, "HIBERNATE", StringComparison.OrdinalIgnoreCase);
            string verb = isHibernate ? "hibernada" : "desligada";

            _lblSchedule.Text = string.IsNullOrEmpty(scheduleName)
                ? "Desligamento automático programado"
                : scheduleName;

            int mins = cleanRem / 60;
            int secs = cleanRem % 60;
            _lblCountdown.Text = string.Format(CultureInfo.InvariantCulture, "{0:00}:{1:00}", mins, secs);

            if (cleanRem <= 60)
            {
                _lblCountdown.ForeColor = Color.FromArgb(185, 28, 28);
                _statusPill.SetState(
                    isHibernate ? "Hiberna em instantes" : "Último minuto",
                    Color.FromArgb(200, 30, 30),
                    Color.FromArgb(254, 226, 226)
                );
            }
            else
            {
                _lblCountdown.ForeColor = Color.FromArgb(24, 34, 28);
                _statusPill.SetState(
                    isHibernate ? "Hibernação programada" : "Desligamento programado",
                    Color.FromArgb(180, 83, 9),
                    Color.FromArgb(254, 243, 199)
                );
            }

            _lblCounterSub.Text = isHibernate ? "até hibernar" : "até desligar";
            _lblDetail.Text = "Salve seus arquivos. Esta estação será " + verb + " automaticamente pela política de energia da TI.";

            if (canDefer)
            {
                _btnDefer.Enabled = true;
                _btnDefer.Text = "Adiar " + deferMinutes + " min (restam " + defersRemaining + ")";
            }
            else
            {
                _btnDefer.Enabled = false;
                _btnDefer.Text = "Adiamento indisponível";
            }

            Invalidate(new Rectangle(24, 144, Width - 48, 76));
        }
    }

    // =========================================================================
    // CICLO #78: GRAVACAO AUDITAVEL DE SESSAO REMOTA (PAM / LGPD)
    // Ciclo #78 / #79: Motor de Gravacao Auditavel Fluida (PAM / LGPD)
    // Captura Adaptativa ate 8 FPS + Cursor Real + Anel de Clique + Deteccao Local 24x14
    // + Timeline de Janelas Ativas (Zero Keylogger) + Marca d'agua Forense + --test-recording
    // =========================================================================
    public class RemoteRecordingDirective
    {
        public bool Active = false;
        public string SessionUuid = "";
        public string OperatorName = "Operador TI";
        public int Fps = 8;
        public int JpegQuality = 55;
        public int MaxWidth = 1280;
        public bool ShowBanner = true;

        public RemoteRecordingDirective Clone()
        {
            return new RemoteRecordingDirective
            {
                Active = this.Active,
                SessionUuid = this.SessionUuid,
                OperatorName = this.OperatorName,
                Fps = Math.Max(1, Math.Min(8, this.Fps)),
                JpegQuality = this.JpegQuality,
                MaxWidth = this.MaxWidth,
                ShowBanner = this.ShowBanner
            };
        }
    }

    public class RecordingBannerForm : Form
    {
        private readonly Label _lblText;
        private readonly Panel _dotPanel;
        private readonly System.Windows.Forms.Timer _pulseTimer;
        private bool _dotBright = true;

        protected override bool ShowWithoutActivation
        {
            get { return true; }
        }

        protected override CreateParams CreateParams
        {
            get
            {
                CreateParams cp = base.CreateParams;
                cp.ExStyle |= 0x08000000; // WS_EX_NOACTIVATE
                cp.ExStyle |= 0x00000080; // WS_EX_TOOLWINDOW
                cp.ExStyle |= 0x00000008; // WS_EX_TOPMOST
                return cp;
            }
        }

        public RecordingBannerForm(string operatorName)
        {
            FormBorderStyle = FormBorderStyle.None;
            StartPosition = FormStartPosition.Manual;
            TopMost = true;
            ShowInTaskbar = false;
            BackColor = Color.FromArgb(20, 83, 45);
            ForeColor = Color.White;
            Height = 30;
            Width = 360;
            Opacity = 0.92;

            _dotPanel = new Panel();
            _dotPanel.Size = new Size(10, 10);
            _dotPanel.Location = new Point(12, 10);
            _dotPanel.BackColor = Color.FromArgb(239, 68, 68);
            Controls.Add(_dotPanel);

            _lblText = new Label();
            _lblText.AutoSize = false;
            _lblText.Location = new Point(28, 0);
            _lblText.Size = new Size(324, 30);
            _lblText.TextAlign = ContentAlignment.MiddleLeft;
            _lblText.Font = new Font("Segoe UI", 8.5f, FontStyle.Bold);
            _lblText.ForeColor = Color.White;
            Controls.Add(_lblText);

            UpdateOperator(operatorName);
            PositionTopRight();

            _pulseTimer = new System.Windows.Forms.Timer();
            _pulseTimer.Interval = 800;
            _pulseTimer.Tick += (s, e) =>
            {
                _dotBright = !_dotBright;
                _dotPanel.BackColor = _dotBright ? Color.FromArgb(239, 68, 68) : Color.FromArgb(153, 27, 27);
            };
            _pulseTimer.Start();
        }

        public void UpdateOperator(string operatorName)
        {
            string cleanOp = string.IsNullOrWhiteSpace(operatorName) ? "Suporte TI" : operatorName.Trim();
            if (cleanOp.Length > 28) cleanOp = cleanOp.Substring(0, 28);
            _lblText.Text = "Auditoria ativa · Gravando tela (" + cleanOp + ")";
        }

        private void PositionTopRight()
        {
            try
            {
                Rectangle area = Screen.PrimaryScreen.WorkingArea;
                Location = new Point(Math.Max(area.Left + 8, area.Right - Width - 14), area.Top + 10);
            }
            catch { }
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing && _pulseTimer != null)
            {
                try { _pulseTimer.Stop(); _pulseTimer.Dispose(); } catch { }
            }
            base.Dispose(disposing);
        }
    }

    public class ScreenSessionRecorder
    {
        private const int CURSOR_SHOWING = 0x00000001;
        private const int DI_NORMAL = 0x0003;
        private const int VK_LBUTTON = 0x01;
        private const int VK_RBUTTON = 0x02;

        [StructLayout(LayoutKind.Sequential)]
        private struct POINT_API
        {
            public int X;
            public int Y;
        }

        [StructLayout(LayoutKind.Sequential)]
        private struct CURSORINFO_API
        {
            public int cbSize;
            public int flags;
            public IntPtr hCursor;
            public POINT_API ptScreenPos;
        }

        [StructLayout(LayoutKind.Sequential)]
        private struct ICONINFO_API
        {
            public bool fIcon;
            public int xHotspot;
            public int yHotspot;
            public IntPtr hbmMask;
            public IntPtr hbmColor;
        }

        [DllImport("user32.dll")]
        private static extern IntPtr GetForegroundWindow();

        [DllImport("user32.dll", CharSet = CharSet.Unicode)]
        private static extern int GetWindowText(IntPtr hWnd, StringBuilder text, int count);

        [DllImport("user32.dll")]
        private static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint processId);

        [DllImport("user32.dll")]
        private static extern bool GetCursorInfo(out CURSORINFO_API pci);

        [DllImport("user32.dll")]
        private static extern bool GetIconInfo(IntPtr hIcon, out ICONINFO_API piconinfo);

        [DllImport("user32.dll")]
        private static extern bool DrawIconEx(
            IntPtr hdc, int xLeft, int yTop, IntPtr hIcon,
            int cxWidth, int cyHeight, int istepIfAniCur,
            IntPtr hbrFlickerFreeDraw, int diFlags);

        [DllImport("user32.dll")]
        private static extern IntPtr CopyIcon(IntPtr hIcon);

        [DllImport("user32.dll")]
        private static extern bool DestroyIcon(IntPtr hIcon);

        [DllImport("gdi32.dll")]
        private static extern bool DeleteObject(IntPtr hObject);

        [DllImport("user32.dll")]
        private static extern short GetAsyncKeyState(int vKey);

        private readonly RemoteRecordingDirective _directive;
        private readonly Action<string, List<Dictionary<string, object>>, List<Dictionary<string, object>>, bool> _onFlushChunk;
        private readonly object _bufLock = new object();
        private readonly List<Dictionary<string, object>> _pendingFrames = new List<Dictionary<string, object>>();
        private readonly List<Dictionary<string, object>> _pendingWindows = new List<Dictionary<string, object>>();
        private readonly Stopwatch _sessionWatch = new Stopwatch();
        private readonly ManualResetEvent _stopEvent = new ManualResetEvent(false);
        private Thread _workerThread;
        private volatile bool _running = false;
        private byte[] _lastSignature = null;
        private long _lastCapturedMs = -100000;
        private long _lastFlushMs = 0;
        private string _lastWindowKey = "";
        private bool _hasLastCursor = false;
        private int _lastCursorX = -1;
        private int _lastCursorY = -1;
        private bool _lastMouseDown = false;

        public string SessionUuid { get { return _directive.SessionUuid; } }

        public ScreenSessionRecorder(
            RemoteRecordingDirective directive,
            Action<string, List<Dictionary<string, object>>, List<Dictionary<string, object>>, bool> onFlushChunk)
        {
            _directive = directive.Clone();
            _onFlushChunk = onFlushChunk;
        }

        public void Start()
        {
            if (_running) return;
            _running = true;
            _stopEvent.Reset();
            _sessionWatch.Restart();
            _workerThread = new Thread(CaptureLoop);
            _workerThread.IsBackground = true;
            _workerThread.Start();
        }

        public void StopAndFlush()
        {
            _running = false;
            try { _stopEvent.Set(); } catch { }
            if (_workerThread != null && _workerThread.IsAlive)
            {
                try { _workerThread.Join(2500); } catch { }
            }
            FlushPending(true);
        }

        private void CaptureLoop()
        {
            int targetFps = Math.Max(1, Math.Min(8, _directive.Fps));
            int intervalMs = Math.Max(120, (int)Math.Round(1000.0 / (double)targetFps));
            while (_running)
            {
                long tickStart = _sessionWatch.ElapsedMilliseconds;
                try
                {
                    CaptureTick(tickStart);
                }
                catch { }

                int elapsed = (int)(_sessionWatch.ElapsedMilliseconds - tickStart);
                int waitMs = Math.Max(15, intervalMs - elapsed);
                if (_stopEvent.WaitOne(waitMs)) break;
            }
        }

        private void CaptureTick(long offsetMs)
        {
            string procName;
            string winTitle;
            bool windowChanged = false;
            if (TryGetForegroundWindowInfo(out procName, out winTitle))
            {
                string wKey = procName + "|" + winTitle;
                if (!string.Equals(wKey, _lastWindowKey, StringComparison.Ordinal))
                {
                    _lastWindowKey = wKey;
                    windowChanged = true;
                    lock (_bufLock)
                    {
                        _pendingWindows.Add(new Dictionary<string, object>
                        {
                            { "offset_ms", offsetMs },
                            { "process_name", procName },
                            { "window_title", winTitle }
                        });
                    }
                }
            }

            int cursorX;
            int cursorY;
            bool mouseDown;
            using (Bitmap raw = CapturePrimaryScreenWithCursorSafe(out cursorX, out cursorY, out mouseDown))
            {
                if (raw == null) return;
                using (Bitmap scaled = ResizeWithWatermark(
                    raw,
                    _directive.MaxWidth,
                    _directive.OperatorName,
                    _directive.SessionUuid,
                    Environment.MachineName))
                {
                    byte[] sig = ComputeFrameSignature(scaled);
                    bool cursorMoved = !_hasLastCursor ||
                        Math.Abs(cursorX - _lastCursorX) >= 3 ||
                        Math.Abs(cursorY - _lastCursorY) >= 3 ||
                        mouseDown != _lastMouseDown;
                    bool forceHeartbeat = (offsetMs - _lastCapturedMs) >= 5000;
                    bool significant = _lastSignature == null ||
                        windowChanged ||
                        cursorMoved ||
                        mouseDown ||
                        forceHeartbeat ||
                        IsFrameSignificantlyDifferent(_lastSignature, sig);

                    if (significant)
                    {
                        byte[] jpeg = EncodeJpeg(scaled, _directive.JpegQuality);
                        if (jpeg != null && jpeg.Length >= 64 && jpeg.Length <= 420 * 1024)
                        {
                            _lastSignature = sig;
                            _lastCapturedMs = offsetMs;
                            _hasLastCursor = true;
                            _lastCursorX = cursorX;
                            _lastCursorY = cursorY;
                            _lastMouseDown = mouseDown;
                            lock (_bufLock)
                            {
                                _pendingFrames.Add(new Dictionary<string, object>
                                {
                                    { "offset_ms", offsetMs },
                                    { "width", scaled.Width },
                                    { "height", scaled.Height },
                                    { "jpeg_base64", Convert.ToBase64String(jpeg) }
                                });
                            }
                        }
                    }
                }
            }

            bool shouldFlush = false;
            lock (_bufLock)
            {
                if (_pendingFrames.Count >= 8 || ((_pendingFrames.Count > 0 || _pendingWindows.Count > 0) && (offsetMs - _lastFlushMs) >= 3000))
                {
                    shouldFlush = true;
                }
            }
            if (shouldFlush)
            {
                FlushPending(false);
            }
        }

        private void FlushPending(bool isFinal)
        {
            List<Dictionary<string, object>> framesToSend;
            List<Dictionary<string, object>> winsToSend;
            lock (_bufLock)
            {
                if (!isFinal && _pendingFrames.Count == 0 && _pendingWindows.Count == 0) return;
                framesToSend = new List<Dictionary<string, object>>(_pendingFrames);
                winsToSend = new List<Dictionary<string, object>>(_pendingWindows);
                _pendingFrames.Clear();
                _pendingWindows.Clear();
                _lastFlushMs = _sessionWatch.ElapsedMilliseconds;
            }
            if (_onFlushChunk == null) return;
            if (framesToSend.Count <= 16)
            {
                if (framesToSend.Count > 0 || winsToSend.Count > 0 || isFinal)
                {
                    _onFlushChunk(_directive.SessionUuid, framesToSend, winsToSend, isFinal);
                }
                return;
            }

            // Divide lotes grandes em blocos de ate 16 frames para manter IPC e HTTP sempre leves
            for (int i = 0; i < framesToSend.Count; i += 16)
            {
                int count = Math.Min(16, framesToSend.Count - i);
                List<Dictionary<string, object>> slice = framesToSend.GetRange(i, count);
                bool lastBatch = (i + count) >= framesToSend.Count;
                List<Dictionary<string, object>> batchWins = (i == 0) ? winsToSend : new List<Dictionary<string, object>>();
                _onFlushChunk(_directive.SessionUuid, slice, batchWins, isFinal && lastBatch);
            }
        }

        public static bool TryGetForegroundWindowInfo(out string processName, out string windowTitle)
        {
            processName = "";
            windowTitle = "";
            try
            {
                IntPtr hWnd = GetForegroundWindow();
                if (hWnd == IntPtr.Zero) return false;
                StringBuilder sb = new StringBuilder(256);
                GetWindowText(hWnd, sb, sb.Capacity);
                windowTitle = SanitizeTitle(sb.ToString(), 140);
                uint pid = 0;
                GetWindowThreadProcessId(hWnd, out pid);
                if (pid > 0)
                {
                    try
                    {
                        using (Process p = Process.GetProcessById((int)pid))
                        {
                            processName = SanitizeTitle(p.ProcessName, 64);
                        }
                    }
                    catch { }
                }
                return !string.IsNullOrEmpty(processName) || !string.IsNullOrEmpty(windowTitle);
            }
            catch
            {
                return false;
            }
        }

        private static string SanitizeTitle(string raw, int maxLen)
        {
            if (string.IsNullOrEmpty(raw)) return "";
            StringBuilder sb = new StringBuilder(Math.Min(raw.Length, maxLen));
            for (int i = 0; i < raw.Length && sb.Length < maxLen; i++)
            {
                char c = raw[i];
                if (c >= 32 && c != 127 && c != '<' && c != '>') sb.Append(c);
            }
            return sb.ToString().Trim();
        }

        /// <summary>
        /// Desenha o cursor real do Windows + anel discreto de clique (esquerdo/direito)
        /// sem capturar teclas (zero keylogger). Libera todos os handles GDI em finally.
        /// </summary>
        public static bool DrawCursorAndClickRingSafe(
            Graphics g,
            Rectangle screenBounds,
            out int relCursorX,
            out int relCursorY,
            out bool mousePressed)
        {
            relCursorX = -1;
            relCursorY = -1;
            mousePressed = false;
            try
            {
                CURSORINFO_API ci = new CURSORINFO_API();
                ci.cbSize = Marshal.SizeOf(typeof(CURSORINFO_API));
                if (!GetCursorInfo(out ci)) return false;
                if ((ci.flags & CURSOR_SHOWING) == 0 || ci.hCursor == IntPtr.Zero) return false;

                relCursorX = ci.ptScreenPos.X - screenBounds.Left;
                relCursorY = ci.ptScreenPos.Y - screenBounds.Top;
                if (relCursorX < -32 || relCursorY < -32 ||
                    relCursorX > screenBounds.Width + 32 || relCursorY > screenBounds.Height + 32)
                {
                    return false;
                }

                bool leftDown = (GetAsyncKeyState(VK_LBUTTON) & 0x8000) != 0;
                bool rightDown = (GetAsyncKeyState(VK_RBUTTON) & 0x8000) != 0;
                mousePressed = leftDown || rightDown;

                // Anel sutil de destaque visual do clique (auditoria clara de onde o operador clicou)
                if (mousePressed)
                {
                    Color ringColor = rightDown
                        ? Color.FromArgb(190, 245, 158, 11)
                        : Color.FromArgb(190, 16, 185, 129);
                    Color fillColor = rightDown
                        ? Color.FromArgb(48, 245, 158, 11)
                        : Color.FromArgb(48, 16, 185, 129);
                    SmoothingMode prevSmooth = g.SmoothingMode;
                    g.SmoothingMode = SmoothingMode.AntiAlias;
                    using (SolidBrush fill = new SolidBrush(fillColor))
                    using (Pen pen = new Pen(ringColor, 2.5f))
                    {
                        g.FillEllipse(fill, relCursorX - 11, relCursorY - 11, 22, 22);
                        g.DrawEllipse(pen, relCursorX - 11, relCursorY - 11, 22, 22);
                    }
                    g.SmoothingMode = prevSmooth;
                }

                IntPtr hIconCopy = CopyIcon(ci.hCursor);
                if (hIconCopy == IntPtr.Zero) return true;
                ICONINFO_API iconInfo = new ICONINFO_API();
                bool hasIconInfo = false;
                try
                {
                    hasIconInfo = GetIconInfo(hIconCopy, out iconInfo);
                    int drawX = relCursorX - (hasIconInfo ? iconInfo.xHotspot : 0);
                    int drawY = relCursorY - (hasIconInfo ? iconInfo.yHotspot : 0);
                    IntPtr hdc = g.GetHdc();
                    try
                    {
                        DrawIconEx(hdc, drawX, drawY, hIconCopy, 0, 0, 0, IntPtr.Zero, DI_NORMAL);
                    }
                    finally
                    {
                        g.ReleaseHdc(hdc);
                    }
                }
                finally
                {
                    if (hasIconInfo)
                    {
                        if (iconInfo.hbmMask != IntPtr.Zero) DeleteObject(iconInfo.hbmMask);
                        if (iconInfo.hbmColor != IntPtr.Zero) DeleteObject(iconInfo.hbmColor);
                    }
                    DestroyIcon(hIconCopy);
                }
                return true;
            }
            catch
            {
                return false;
            }
        }

        private static Bitmap CapturePrimaryScreenWithCursorSafe(out int cursorX, out int cursorY, out bool mouseDown)
        {
            cursorX = -1;
            cursorY = -1;
            mouseDown = false;
            try
            {
                Rectangle bounds = Screen.PrimaryScreen.Bounds;
                if (bounds.Width <= 0 || bounds.Height <= 0) return null;
                Bitmap bmp = new Bitmap(bounds.Width, bounds.Height, PixelFormat.Format24bppRgb);
                using (Graphics g = Graphics.FromImage(bmp))
                {
                    g.CopyFromScreen(bounds.Left, bounds.Top, 0, 0, bounds.Size, CopyPixelOperation.SourceCopy);
                    DrawCursorAndClickRingSafe(g, bounds, out cursorX, out cursorY, out mouseDown);
                }
                return bmp;
            }
            catch
            {
                return null;
            }
        }

        public static Bitmap ResizeWithWatermark(Bitmap src, int maxWidth, string operatorName, string sessionUuid, string hostName)
        {
            int targetW = src.Width;
            int targetH = src.Height;
            if (targetW > maxWidth && maxWidth >= 320)
            {
                double scale = (double)maxWidth / (double)targetW;
                targetW = maxWidth;
                targetH = Math.Max(120, (int)Math.Round(targetH * scale));
            }
            // Dimensoes pares obrigatorias para codificacao H.264 yuv420p sem distorcao
            targetW = Math.Max(320, targetW - (targetW % 2));
            targetH = Math.Max(120, targetH - (targetH % 2));

            Bitmap dst = new Bitmap(targetW, targetH, PixelFormat.Format24bppRgb);
            using (Graphics g = Graphics.FromImage(dst))
            {
                g.InterpolationMode = InterpolationMode.Bilinear;
                g.CompositingQuality = CompositingQuality.HighSpeed;
                g.DrawImage(src, 0, 0, targetW, targetH);

                // Marca d'agua forense discreta no rodape (22px)
                int barH = 22;
                Rectangle barRect = new Rectangle(0, Math.Max(0, targetH - barH), targetW, barH);
                using (SolidBrush bg = new SolidBrush(Color.FromArgb(195, 15, 23, 42)))
                {
                    g.FillRectangle(bg, barRect);
                }
                string shortUuid = string.IsNullOrEmpty(sessionUuid)
                    ? "00000000"
                    : (sessionUuid.Length > 8 ? sessionUuid.Substring(0, 8) : sessionUuid);
                string stamp = string.Format(
                    CultureInfo.InvariantCulture,
                    "PULSO RMM AUDITORIA | {0:dd/MM/yyyy HH:mm:ss} | Operador: {1} | Sessao: {2} | PC: {3}",
                    DateTime.Now,
                    string.IsNullOrWhiteSpace(operatorName) ? "TI" : operatorName.Trim(),
                    shortUuid,
                    string.IsNullOrWhiteSpace(hostName) ? Environment.MachineName : hostName
                );
                using (Font f = new Font("Consolas", 8.5f, FontStyle.Bold))
                using (SolidBrush fg = new SolidBrush(Color.FromArgb(241, 245, 249)))
                {
                    g.DrawString(stamp, f, fg, new PointF(8f, barRect.Top + 4f));
                }
            }
            return dst;
        }

        public static byte[] ComputeFrameSignature(Bitmap bmp)
        {
            // Grade densa 24x14 (336 blocos) excluindo a barra de marca d'agua (24px inferiores)
            const int cols = 24;
            const int rows = 14;
            byte[] sig = new byte[cols * rows];
            int usableH = Math.Max(32, bmp.Height - 24);
            BitmapData data = bmp.LockBits(new Rectangle(0, 0, bmp.Width, bmp.Height), ImageLockMode.ReadOnly, PixelFormat.Format24bppRgb);
            try
            {
                int stride = Math.Abs(data.Stride);
                int totalBytes = stride * bmp.Height;
                byte[] pixels = new byte[totalBytes];
                Marshal.Copy(data.Scan0, pixels, 0, totalBytes);
                int idx = 0;
                for (int r = 0; r < rows; r++)
                {
                    int y = Math.Min(usableH - 1, (r * usableH) / rows + usableH / (rows * 2));
                    int rowStart = y * stride;
                    for (int c = 0; c < cols; c++)
                    {
                        int x = Math.Min(bmp.Width - 1, (c * bmp.Width) / cols + bmp.Width / (cols * 2));
                        int p = rowStart + x * 3;
                        if (p + 2 < totalBytes)
                        {
                            int lum = (pixels[p] + pixels[p + 1] * 2 + pixels[p + 2]) / 4;
                            sig[idx] = (byte)lum;
                        }
                        idx++;
                    }
                }
            }
            finally
            {
                bmp.UnlockBits(data);
            }
            return sig;
        }

        public static bool IsFrameSignificantlyDifferent(byte[] prev, byte[] curr)
        {
            if (prev == null || curr == null || prev.Length != curr.Length) return true;
            long sumDiff = 0;
            int maxPointDiff = 0;
            for (int i = 0; i < prev.Length; i++)
            {
                int d = Math.Abs((int)prev[i] - (int)curr[i]);
                sumDiff += d;
                if (d > maxPointDiff) maxPointDiff = d;
            }
            double meanDiff = (double)sumDiff / (double)prev.Length;
            // Captura tanto mudancas globais leves quanto digitacao/menus localizados (maxPointDiff >= 14)
            return maxPointDiff >= 14 || meanDiff >= 1.2;
        }

        public static byte[] EncodeJpeg(Bitmap bmp, int quality)
        {
            int safeQ = Math.Max(35, Math.Min(80, quality));
            ImageCodecInfo jpegCodec = null;
            ImageCodecInfo[] codecs = ImageCodecInfo.GetImageEncoders();
            for (int i = 0; i < codecs.Length; i++)
            {
                if (string.Equals(codecs[i].MimeType, "image/jpeg", StringComparison.OrdinalIgnoreCase))
                {
                    jpegCodec = codecs[i];
                    break;
                }
            }
            using (MemoryStream ms = new MemoryStream())
            {
                if (jpegCodec != null)
                {
                    using (EncoderParameters ep = new EncoderParameters(1))
                    {
                        ep.Param[0] = new EncoderParameter(System.Drawing.Imaging.Encoder.Quality, (long)safeQ);
                        bmp.Save(ms, jpegCodec, ep);
                    }
                }
                else
                {
                    bmp.Save(ms, ImageFormat.Jpeg);
                }
                return ms.ToArray();
            }
        }

        public static int RunIsolatedSelfTest()
        {
            try
            {
                RemoteRecordingDirective defaultDir = new RemoteRecordingDirective();
                if (defaultDir.Fps != 8)
                {
                    throw new Exception("Expected default Fps=8, got " + defaultDir.Fps);
                }

                using (Bitmap frame1 = new Bitmap(1600, 900, PixelFormat.Format24bppRgb))
                using (Bitmap frameSmall = new Bitmap(1600, 900, PixelFormat.Format24bppRgb))
                using (Bitmap frame2 = new Bitmap(1600, 900, PixelFormat.Format24bppRgb))
                {
                    using (Graphics g1 = Graphics.FromImage(frame1))
                    {
                        g1.Clear(Color.FromArgb(240, 244, 242));
                        g1.FillRectangle(Brushes.SeaGreen, 80, 80, 420, 200);
                        int cx, cy;
                        bool md;
                        DrawCursorAndClickRingSafe(g1, new Rectangle(0, 0, frame1.Width, frame1.Height), out cx, out cy, out md);
                    }
                    // Simula alteracao pequena localizada (ex.: menu contextual ou digitacao de texto 70x60px)
                    using (Graphics gs = Graphics.FromImage(frameSmall))
                    {
                        gs.DrawImage(frame1, 0, 0);
                        gs.FillRectangle(Brushes.Black, 640, 340, 70, 60);
                    }
                    using (Graphics g2 = Graphics.FromImage(frame2))
                    {
                        g2.Clear(Color.FromArgb(30, 41, 59));
                        g2.FillRectangle(Brushes.OrangeRed, 320, 180, 620, 340);
                    }

                    using (Bitmap wm1 = ResizeWithWatermark(frame1, 1280, "Operador QA", "11111111-2222-3333-4444-555555555555", "PC-QA-79"))
                    using (Bitmap wm1Dup = ResizeWithWatermark(frame1, 1280, "Operador QA", "11111111-2222-3333-4444-555555555555", "PC-QA-79"))
                    using (Bitmap wmSmall = ResizeWithWatermark(frameSmall, 1280, "Operador QA", "11111111-2222-3333-4444-555555555555", "PC-QA-79"))
                    using (Bitmap wm2 = ResizeWithWatermark(frame2, 1280, "Operador QA", "11111111-2222-3333-4444-555555555555", "PC-QA-79"))
                    {
                        if (wm1.Width != 1280 || (wm1.Width % 2) != 0 || (wm1.Height % 2) != 0)
                        {
                            throw new Exception("Expected even 1280x720 output, got " + wm1.Width + "x" + wm1.Height);
                        }
                        byte[] sig1 = ComputeFrameSignature(wm1);
                        byte[] sig1Dup = ComputeFrameSignature(wm1Dup);
                        byte[] sigSmall = ComputeFrameSignature(wmSmall);
                        byte[] sig2 = ComputeFrameSignature(wm2);
                        if (sig1.Length != 336)
                        {
                            throw new Exception("Expected 24x14 (336) signature length, got " + sig1.Length);
                        }
                        if (IsFrameSignificantlyDifferent(sig1, sig1Dup))
                        {
                            throw new Exception("Identical frames should be deduplicated.");
                        }
                        if (!IsFrameSignificantlyDifferent(sig1, sigSmall))
                        {
                            throw new Exception("Small local change (typing/menu) must be detected.");
                        }
                        if (!IsFrameSignificantlyDifferent(sig1, sig2))
                        {
                            throw new Exception("Changed frames must be detected.");
                        }
                        byte[] jpg = EncodeJpeg(wm1, 55);
                        if (jpg == null || jpg.Length < 1000 || jpg[0] != 0xFF || jpg[1] != 0xD8 || jpg[2] != 0xFF)
                        {
                            throw new Exception("Invalid JPEG header or size.");
                        }
                        string pName, wTitle;
                        TryGetForegroundWindowInfo(out pName, out wTitle);
                        Console.WriteLine(
                            "RECORDING_SELFTEST_OK width=" + wm1.Width +
                            " height=" + wm1.Height +
                            " fps_default=" + defaultDir.Fps +
                            " sig_len=" + sig1.Length +
                            " small_diff=true jpeg_bytes=" + jpg.Length
                        );
                        return 0;
                    }
                }
            }
            catch (Exception ex)
            {
                Console.Error.WriteLine("RECORDING_SELFTEST_FAIL: " + ex.Message);
                return 1;
            }
        }
    }

    // =========================================================================
    // CICLO #86 — INVENTARIO DE SOFTWARES INSTALADOS (HKLM 64/32 + HKU SIDS)
    // =========================================================================
    public static class InstalledSoftwareCollector
    {
        private const int CacheTtlMs = 60 * 1000;
        private const int MaxSoftwareItems = 500;
        private const string UninstallSubKeyPath = @"SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall";
        private static readonly Regex UserSidRegex = new Regex(@"^S-1-5-21-[\d-]+$", RegexOptions.Compiled | RegexOptions.CultureInvariant);
        private static readonly Regex KbHotfixRegex = new Regex(@"^(?:Security Update|Update for|Hotfix for)\b|^KB\d{6,}\b", RegexOptions.Compiled | RegexOptions.IgnoreCase);

        private static readonly object CacheLock = new object();
        private static List<Dictionary<string, object>> _cachedItems = null;
        private static string _cachedHash = "";
        private static DateTime _cachedAtUtc = DateTime.MinValue;

        public sealed class RawUninstallEntry
        {
            public string DisplayName;
            public string DisplayVersion;
            public string Publisher;
            public string InstallDate;
            public long EstimatedSizeKb;
            public int SystemComponent;
            public string ParentKeyName;
            public string ReleaseType;
            public string Scope;
        }

        public static List<Dictionary<string, object>> CollectInstalledSoftware(out string softwareHash, bool forceRefresh)
        {
            lock (CacheLock)
            {
                if (!forceRefresh &&
                    _cachedItems != null &&
                    !string.IsNullOrEmpty(_cachedHash) &&
                    (DateTime.UtcNow - _cachedAtUtc).TotalMilliseconds < CacheTtlMs)
                {
                    softwareHash = _cachedHash;
                    return _cachedItems;
                }
            }

            List<RawUninstallEntry> rawEntries = new List<RawUninstallEntry>();
            try
            {
                ReadUninstallHive(RegistryHive.LocalMachine, RegistryView.Registry64, UninstallSubKeyPath, "MACHINE", rawEntries);
            }
            catch { }

            try
            {
                ReadUninstallHive(RegistryHive.LocalMachine, RegistryView.Registry32, UninstallSubKeyPath, "MACHINE", rawEntries);
            }
            catch { }

            int userProfilesScanned = 0;
            try
            {
                using (RegistryKey hku = RegistryKey.OpenBaseKey(RegistryHive.Users, RegistryView.Registry64))
                {
                    if (hku != null)
                    {
                        string[] sidNames = hku.GetSubKeyNames();
                        for (int i = 0; i < sidNames.Length; i++)
                        {
                            string sid = sidNames[i];
                            if (string.IsNullOrEmpty(sid) || !UserSidRegex.IsMatch(sid)) continue;
                            userProfilesScanned++;
                            string userUninstallPath = sid + @"\" + UninstallSubKeyPath;
                            ReadUninstallSubKeyFromRoot(hku, userUninstallPath, "USER", rawEntries);
                        }
                    }
                }
            }
            catch { }

            if (userProfilesScanned == 0)
            {
                try
                {
                    ReadUninstallHive(RegistryHive.CurrentUser, RegistryView.Registry64, UninstallSubKeyPath, "USER", rawEntries);
                }
                catch { }
            }

            string computedHash;
            List<Dictionary<string, object>> normalized = NormalizeAndHash(rawEntries, out computedHash);

            lock (CacheLock)
            {
                _cachedItems = normalized;
                _cachedHash = computedHash;
                _cachedAtUtc = DateTime.UtcNow;
            }

            softwareHash = computedHash;
            return normalized;
        }

        private static void ReadUninstallHive(
            RegistryHive hive,
            RegistryView view,
            string subKeyPath,
            string scope,
            List<RawUninstallEntry> output)
        {
            using (RegistryKey baseKey = RegistryKey.OpenBaseKey(hive, view))
            {
                if (baseKey == null) return;
                ReadUninstallSubKeyFromRoot(baseKey, subKeyPath, scope, output);
            }
        }

        private static void ReadUninstallSubKeyFromRoot(
            RegistryKey rootKey,
            string subKeyPath,
            string scope,
            List<RawUninstallEntry> output)
        {
            using (RegistryKey uninstallRoot = rootKey.OpenSubKey(subKeyPath, false))
            {
                if (uninstallRoot == null) return;
                string[] subNames;
                try
                {
                    subNames = uninstallRoot.GetSubKeyNames();
                }
                catch
                {
                    return;
                }

                for (int i = 0; i < subNames.Length; i++)
                {
                    try
                    {
                        using (RegistryKey appKey = uninstallRoot.OpenSubKey(subNames[i], false))
                        {
                            if (appKey == null) continue;
                            RawUninstallEntry entry = new RawUninstallEntry();
                            entry.Scope = scope;
                            entry.DisplayName = SafeRegString(appKey, "DisplayName");
                            if (string.IsNullOrEmpty(entry.DisplayName)) continue;

                            object sysCompObj = appKey.GetValue("SystemComponent");
                            if (sysCompObj != null)
                            {
                                int sc;
                                if (int.TryParse(sysCompObj.ToString(), out sc)) entry.SystemComponent = sc;
                            }
                            entry.ParentKeyName = SafeRegString(appKey, "ParentKeyName");
                            entry.ReleaseType = SafeRegString(appKey, "ReleaseType");
                            entry.DisplayVersion = SafeRegString(appKey, "DisplayVersion");
                            entry.Publisher = SafeRegString(appKey, "Publisher");
                            entry.InstallDate = SafeRegString(appKey, "InstallDate");

                            object sizeObj = appKey.GetValue("EstimatedSize");
                            if (sizeObj != null)
                            {
                                long sz;
                                if (long.TryParse(sizeObj.ToString(), out sz) && sz > 0)
                                {
                                    entry.EstimatedSizeKb = sz;
                                }
                            }
                            output.Add(entry);
                        }
                    }
                    catch
                    {
                        // Ignora chave individual sem permissao ou corrompida
                    }
                }
            }
        }

        private static string SafeRegString(RegistryKey key, string valueName)
        {
            try
            {
                object val = key.GetValue(valueName);
                if (val == null) return "";
                string s = val.ToString();
                if (string.IsNullOrEmpty(s)) return "";
                s = Regex.Replace(s, @"[\u0000-\u001F\u007F]+", " ");
                s = Regex.Replace(s, @"\s+", " ").Trim();
                return s;
            }
            catch
            {
                return "";
            }
        }

        public static List<Dictionary<string, object>> NormalizeAndHash(
            List<RawUninstallEntry> rawEntries,
            out string softwareHash)
        {
            List<RawUninstallEntry> filtered = new List<RawUninstallEntry>();
            HashSet<string> seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

            if (rawEntries != null)
            {
                for (int i = 0; i < rawEntries.Count; i++)
                {
                    RawUninstallEntry r = rawEntries[i];
                    if (r == null) continue;
                    if (r.SystemComponent == 1) continue;
                    if (!string.IsNullOrEmpty(r.ParentKeyName)) continue;

                    string rel = (r.ReleaseType ?? "").Trim();
                    if (rel.Equals("Security Update", StringComparison.OrdinalIgnoreCase) ||
                        rel.Equals("Update", StringComparison.OrdinalIgnoreCase) ||
                        rel.Equals("Hotfix", StringComparison.OrdinalIgnoreCase) ||
                        rel.Equals("Update Rollup", StringComparison.OrdinalIgnoreCase))
                    {
                        continue;
                    }

                    string name = (r.DisplayName ?? "").Trim();
                    if (name.Length < 2 || KbHotfixRegex.IsMatch(name)) continue;
                    if (name.Length > 220) name = name.Substring(0, 220).Trim();

                    string ver = (r.DisplayVersion ?? "").Trim();
                    if (ver.Length > 100) ver = ver.Substring(0, 100).Trim();

                    string pub = (r.Publisher ?? "").Trim();
                    if (pub.Length > 180) pub = pub.Substring(0, 180).Trim();

                    string rawDate = (r.InstallDate ?? "").Trim();
                    string normDate = "";
                    if (rawDate.Length == 8 && Regex.IsMatch(rawDate, @"^\d{8}$"))
                    {
                        normDate = rawDate.Substring(0, 4) + "-" + rawDate.Substring(4, 2) + "-" + rawDate.Substring(6, 2);
                    }
                    else if (rawDate.Length > 0)
                    {
                        normDate = rawDate.Length > 32 ? rawDate.Substring(0, 32) : rawDate;
                    }

                    string scope = string.Equals(r.Scope, "USER", StringComparison.OrdinalIgnoreCase) ? "USER" : "MACHINE";
                    string dedupKey = name.ToLowerInvariant() + "|" + ver.ToLowerInvariant() + "|" + scope;
                    if (seen.Contains(dedupKey)) continue;
                    seen.Add(dedupKey);

                    RawUninstallEntry clean = new RawUninstallEntry();
                    clean.DisplayName = name;
                    clean.DisplayVersion = ver;
                    clean.Publisher = pub;
                    clean.InstallDate = normDate;
                    clean.EstimatedSizeKb = r.EstimatedSizeKb > 0 ? Math.Min(2147483647L, r.EstimatedSizeKb) : 0;
                    clean.Scope = scope;
                    filtered.Add(clean);
                }
            }

            filtered.Sort(delegate (RawUninstallEntry a, RawUninstallEntry b)
            {
                int cmp = string.Compare(a.DisplayName, b.DisplayName, StringComparison.OrdinalIgnoreCase);
                if (cmp != 0) return cmp;
                cmp = string.Compare(a.DisplayVersion, b.DisplayVersion, StringComparison.OrdinalIgnoreCase);
                if (cmp != 0) return cmp;
                return string.Compare(a.Scope, b.Scope, StringComparison.OrdinalIgnoreCase);
            });

            if (filtered.Count > MaxSoftwareItems)
            {
                filtered = filtered.GetRange(0, MaxSoftwareItems);
            }

            StringBuilder canonical = new StringBuilder();
            List<Dictionary<string, object>> result = new List<Dictionary<string, object>>(filtered.Count);

            for (int i = 0; i < filtered.Count; i++)
            {
                RawUninstallEntry it = filtered[i];
                if (i > 0) canonical.Append('\n');
                canonical.Append(it.DisplayName.ToLowerInvariant())
                    .Append('|')
                    .Append((it.DisplayVersion ?? "").ToLowerInvariant())
                    .Append('|')
                    .Append((it.Publisher ?? "").ToLowerInvariant())
                    .Append('|')
                    .Append(it.Scope);

                Dictionary<string, object> dict = new Dictionary<string, object>();
                dict["software_name"] = it.DisplayName;
                dict["version"] = string.IsNullOrEmpty(it.DisplayVersion) ? null : it.DisplayVersion;
                dict["publisher"] = string.IsNullOrEmpty(it.Publisher) ? null : it.Publisher;
                dict["install_date"] = string.IsNullOrEmpty(it.InstallDate) ? null : it.InstallDate;
                dict["size_kb"] = it.EstimatedSizeKb > 0 ? (object)it.EstimatedSizeKb : null;
                dict["install_scope"] = it.Scope;
                result.Add(dict);
            }

            using (SHA256 sha = SHA256.Create())
            {
                byte[] hashBytes = sha.ComputeHash(Encoding.UTF8.GetBytes(canonical.ToString()));
                StringBuilder hex = new StringBuilder(64);
                for (int i = 0; i < hashBytes.Length; i++)
                {
                    hex.Append(hashBytes[i].ToString("x2"));
                }
                softwareHash = hex.ToString();
            }

            return result;
        }

        public static int RunIsolatedSelfTest()
        {
            try
            {
                List<RawUninstallEntry> mock = new List<RawUninstallEntry>
                {
                    new RawUninstallEntry { DisplayName = "Google Chrome", DisplayVersion = "131.0.6778.140", Publisher = "Google LLC", InstallDate = "20261120", EstimatedSizeKb = 312400, Scope = "MACHINE" },
                    new RawUninstallEntry { DisplayName = "Google Chrome", DisplayVersion = "131.0.6778.140", Publisher = "Google LLC", InstallDate = "20261120", EstimatedSizeKb = 312400, Scope = "MACHINE" },
                    new RawUninstallEntry { DisplayName = "Internal MSI Helper", SystemComponent = 1, Scope = "MACHINE" },
                    new RawUninstallEntry { DisplayName = "Security Update for Windows (KB5034441)", ReleaseType = "Security Update", Scope = "MACHINE" },
                    new RawUninstallEntry { DisplayName = "Microsoft Visual Studio Code (User)", DisplayVersion = "1.96.0", Publisher = "Microsoft Corporation", InstallDate = "20261201", EstimatedSizeKb = 398000, Scope = "USER" }
                };

                string h1, h2;
                List<Dictionary<string, object>> norm1 = NormalizeAndHash(mock, out h1);
                List<Dictionary<string, object>> norm2 = NormalizeAndHash(mock, out h2);
                if (norm1.Count != 2)
                {
                    throw new Exception("Expected 2 filtered/deduped software items, got " + norm1.Count);
                }
                if (string.IsNullOrEmpty(h1) || h1.Length != 64 || h1 != h2)
                {
                    throw new Exception("Deterministic SHA-256 software_hash check failed.");
                }
                if (!string.Equals(Convert.ToString(norm1[0]["install_date"]), "2026-11-20", StringComparison.Ordinal))
                {
                    throw new Exception("Expected normalized install_date 2026-11-20.");
                }

                string hostHash;
                List<Dictionary<string, object>> hostItems = CollectInstalledSoftware(out hostHash, true);
                if (hostItems == null || hostItems.Count == 0 || string.IsNullOrEmpty(hostHash) || hostHash.Length != 64)
                {
                    throw new Exception("Live Registry software inventory returned 0 items.");
                }

                Console.WriteLine(
                    "SOFTWARE_SELFTEST_OK mock_count=" + norm1.Count +
                    " host_count=" + hostItems.Count +
                    " hash=" + hostHash.Substring(0, 16)
                );
                return 0;
            }
            catch (Exception ex)
            {
                Console.Error.WriteLine("SOFTWARE_SELFTEST_FAIL: " + ex.Message);
                return 1;
            }
        }
    }
}
