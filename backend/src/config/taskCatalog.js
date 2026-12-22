const crypto = require('crypto');
const env = require('./env');

/**
 * Catálogo fechado de tarefas remotas homologadas (@security & @engineer).
 * Bloqueia execução arbitrária de PowerShell ou comandos livres.
 */
const TASK_CATALOG = Object.freeze({
  SYNC_TELEMETRY_NOW: {
    code: 'SYNC_TELEMETRY_NOW',
    title: 'Coletar Telemetria Agora',
    description: 'Solicita coleta imediata de CPU, RAM, Disco, Temperatura e Spooler sob demanda.',
    riskLevel: 'LOW',
    allowedRoles: ['VIEWER', 'TECH_N1', 'ADMIN_N2'],
    validateParams() {
      return { valid: true, sanitized: {} };
    },
  },
  CLEAR_TEMP_CACHE: {
    code: 'CLEAR_TEMP_CACHE',
    title: 'Limpar Cache Temporário',
    description: 'Remove arquivos temporários obsoletos sem afetar documentos de usuários.',
    riskLevel: 'LOW',
    allowedRoles: ['TECH_N1', 'ADMIN_N2'],
    validateParams(params = {}) {
      if (
        params.include_system_temp !== undefined &&
        typeof params.include_system_temp !== 'boolean'
      ) {
        return { valid: false, error: 'Parâmetro include_system_temp deve ser booleano.' };
      }
      return {
        valid: true,
        sanitized: { include_system_temp: Boolean(params.include_system_temp) },
      };
    },
  },
  RESTART_SPOOLER: {
    code: 'RESTART_SPOOLER',
    title: 'Reiniciar Spooler de Impressão',
    description: 'Reinicia o serviço Spooler do Windows e limpa fila de impressão travada.',
    riskLevel: 'LOW',
    allowedRoles: ['TECH_N1', 'ADMIN_N2'],
    validateParams() {
      return { valid: true, sanitized: {} };
    },
  },
  CLEAR_PRINT_QUEUE: {
    code: 'CLEAR_PRINT_QUEUE',
    title: 'Limpar Fila de Impressão',
    description: 'Cancela trabalhos presos na fila da impressora sem reiniciar o serviço Spooler.',
    riskLevel: 'LOW',
    allowedRoles: ['TECH_N1', 'ADMIN_N2'],
    validateParams(params = {}) {
      const sanitized = {};
      if (params.job_id !== undefined && params.job_id !== null && params.job_id !== '') {
        const jid = Number(params.job_id);
        if (!Number.isInteger(jid) || jid < 0 || jid > 100000000) {
          return { valid: false, error: 'Parâmetro job_id inválido.' };
        }
        if (jid > 0) sanitized.job_id = jid;
      }
      if (params.printer_name !== undefined && params.printer_name !== null && params.printer_name !== '') {
        const pName = String(params.printer_name).trim().slice(0, 96);
        if (/[;|&$`<>]/.test(pName)) {
          return { valid: false, error: 'Parâmetro printer_name contém caracteres não permitidos.' };
        }
        if (pName) sanitized.printer_name = pName;
      }
      return { valid: true, sanitized };
    },
  },
  COLLECT_NETWORK_DIAG: {
    code: 'COLLECT_NETWORK_DIAG',
    title: 'Diagnóstico de Rede Local',
    description: 'Coleta configuração de IP, Gateway, DNS e latência local da unidade.',
    riskLevel: 'LOW',
    allowedRoles: ['TECH_N1', 'ADMIN_N2'],
    validateParams() {
      return { valid: true, sanitized: {} };
    },
  },
  FLUSH_DNS_WINSOCK: {
    code: 'FLUSH_DNS_WINSOCK',
    title: 'Limpar Cache DNS',
    description: 'Executa flush do cache de resolução DNS no equipamento.',
    riskLevel: 'MEDIUM',
    allowedRoles: ['TECH_N1', 'ADMIN_N2'],
    validateParams() {
      return { valid: true, sanitized: {} };
    },
  },
  CHECK_DISK_HEALTH: {
    code: 'CHECK_DISK_HEALTH',
    title: 'Verificar Saúde de Disco (SMART/Volume)',
    description: 'Consulta indicadores de integridade física e lógica do volume do sistema.',
    riskLevel: 'MEDIUM',
    allowedRoles: ['TECH_N1', 'ADMIN_N2'],
    validateParams(params = {}) {
      const drive = params.drive || 'C';
      if (!/^[C-Z]$/.test(String(drive))) {
        return { valid: false, error: 'Letra de unidade inválida (permitido C-Z).' };
      }
      return { valid: true, sanitized: { drive: String(drive) } };
    },
  },
  LIST_TOP_PROCESSES: {
    code: 'LIST_TOP_PROCESSES',
    title: 'Listar Top Processos (CPU / RAM)',
    description: 'Coleta em tempo real os processos do Windows que mais consomem memória RAM e CPU na máquina.',
    riskLevel: 'LOW',
    allowedRoles: ['TECH_N1', 'ADMIN_N2'],
    validateParams() {
      return { valid: true, sanitized: {} };
    },
  },
  INSTALL_APPROVED_PRINTER: {
    code: 'INSTALL_APPROVED_PRINTER',
    title: 'Instalar Impressora Homologada',
    description: 'Mapeia impressora de rede autorizada na sub-rede da unidade de saúde.',
    riskLevel: 'HIGH',
    allowedRoles: ['ADMIN_N2'],
    validateParams(params = {}) {
      const printerIp = String(params.printer_ip || '');
      const printerName = String(params.printer_name || '');
      const ipv4Regex =
        /^(10\.\d{1,3}|172\.(1[6-9]|2[0-9]|3[0-1])|192\.168)\.\d{1,3}\.\d{1,3}$/;
      if (!ipv4Regex.test(printerIp)) {
        return {
          valid: false,
          error: 'printer_ip deve ser um endereço IPv4 privado válido da rede institucional.',
        };
      }
      if (!/^[a-zA-Z0-9 _().-]{3,64}$/.test(printerName)) {
        return {
          valid: false,
          error: 'printer_name deve conter letras, números, espaço, hífen, underscore, ponto ou parênteses (3-64 chars).',
        };
      }
      return {
        valid: true,
        sanitized: { printer_ip: printerIp, printer_name: printerName },
      };
    },
  },
  REBOOT_WORKSTATION: {
    code: 'REBOOT_WORKSTATION',
    title: 'Reiniciar Computador (Aviso 30s)',
    description: 'Agenda reinicialização controlada do Windows com aviso de 30 segundos na tela para o usuário salvar seu trabalho.',
    riskLevel: 'HIGH',
    allowedRoles: ['ADMIN_N2'],
    validateParams() {
      return { valid: true, sanitized: {} };
    },
  },
  SHUTDOWN_WORKSTATION: {
    code: 'SHUTDOWN_WORKSTATION',
    title: 'Desligar Computador (Aviso Controlado)',
    description: 'Agenda desligamento controlado do Windows com aviso na tela para o usuário salvar seu trabalho (exclusivo Admin N2).',
    riskLevel: 'HIGH',
    allowedRoles: ['ADMIN_N2'],
    validateParams(params = {}) {
      const rawDelay = params?.delay_seconds;
      const delay =
        rawDelay === undefined || rawDelay === null || rawDelay === ''
          ? 60
          : Math.round(Number(rawDelay));
      if (!Number.isInteger(delay) || delay < 30 || delay > 300) {
        return {
          valid: false,
          error: 'delay_seconds deve ser um inteiro entre 30 e 300 segundos.',
        };
      }
      const cleanReason = String(params?.reason || '')
        .replace(/[\u0000-\u001F\u007F"'`$<>|;&]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 180);
      return {
        valid: true,
        sanitized: {
          delay_seconds: delay,
          ...(cleanReason ? { reason: cleanReason } : {}),
        },
      };
    },
  },
  WAKE_ON_LAN: {
    code: 'WAKE_ON_LAN',
    title: 'Ligar Estação Remotamente (Wake-on-LAN)',
    description: 'Dispara Magic Packet UDP via estação online da mesma unidade para ligar uma máquina desligada com WoL habilitado.',
    riskLevel: 'LOW',
    allowedRoles: ['TECH_N1', 'ADMIN_N2'],
    validateParams(params = {}) {
      const rawMac = String(params?.target_mac || '').trim();
      const macClean = rawMac.replace(/-/g, ':').toUpperCase();
      if (!/^([0-9A-F]{2}:){5}[0-9A-F]{2}$/.test(macClean)) {
        return {
          valid: false,
          error: 'target_mac deve estar no formato AA:BB:CC:DD:EE:FF.',
        };
      }
      const targetIp = String(params?.target_ip || '').trim();
      const ipv4Regex =
        /^(10\.\d{1,3}|172\.(1[6-9]|2[0-9]|3[0-1])|192\.168)\.\d{1,3}\.\d{1,3}$/;
      const safeIp = ipv4Regex.test(targetIp) ? targetIp : '';
      return {
        valid: true,
        sanitized: {
          target_mac: macClean,
          ...(safeIp ? { target_ip: safeIp } : {}),
        },
      };
    },
  },
  UPDATE_AGENT: {
    code: 'UPDATE_AGENT',
    title: 'Atualizar Agente Windows (OTA)',
    description: 'Envia ordem de atualização remota silenciosa para o computador baixar, verificar via SHA-256 e instalar a versão mais recente do Agente em segundo plano.',
    riskLevel: 'MEDIUM',
    allowedRoles: ['TECH_N1', 'ADMIN_N2'],
    validateParams() {
      return { valid: true, sanitized: {} };
    },
  },
});

function signTaskPayload(
  { task_id, machine_id, task_code, expires_at },
  signingSecret = env.taskSigningSecret
) {
  const canonical = `${task_id}:${machine_id}:${task_code}:${expires_at}`;
  return crypto
    .createHmac('sha256', String(signingSecret || env.taskSigningSecret))
    .update(canonical)
    .digest('hex');
}

function verifyTaskSignature(
  { task_id, machine_id, task_code, expires_at, signature },
  signingSecret = env.taskSigningSecret
) {
  const expected = signTaskPayload(
    { task_id, machine_id, task_code, expires_at },
    signingSecret
  );
  if (!signature || signature.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
}

module.exports = {
  TASK_CATALOG,
  signTaskPayload,
  verifyTaskSignature,
};
