const crypto = require('crypto');
const env = require('../config/env');

const GENESIS_HASH = '0'.repeat(64);

function getAuditChainKey() {
  const custom = String(process.env.AUDIT_CHAIN_KEY || env.auditChainKey || '').trim();
  if (custom.length >= 16) {
    return crypto.createHash('sha256').update(custom, 'utf8').digest();
  }
  return crypto
    .createHash('sha256')
    .update(`${env.taskSigningSecret}|${env.jwtSecret}|pulso-rmm-audit-chain-v1`, 'utf8')
    .digest();
}

/**
 * Serializacao JSON canonica recursiva (chaves ordenadas alfabeticamente).
 * Garante que o hash HMAC-SHA-256 permaneca 100% identico mesmo quando o MySQL 8
 * reordena internamente as chaves de uma coluna JSON.
 */
function canonicalizeValue(val) {
  if (val === null || val === undefined) return null;
  if (val instanceof Date) return val.toISOString();
  if (Array.isArray(val)) return val.map(canonicalizeValue);
  if (typeof val === 'object') {
    const out = {};
    const keys = Object.keys(val).sort();
    for (const k of keys) {
      if (val[k] !== undefined) {
        out[k] = canonicalizeValue(val[k]);
      }
    }
    return out;
  }
  return val;
}

function parseDetailsForHash(rawDetails) {
  if (rawDetails === null || rawDetails === undefined) return {};
  if (typeof rawDetails === 'string') {
    try {
      const parsed = JSON.parse(rawDetails);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }
  return typeof rawDetails === 'object' ? rawDetails : {};
}

function canonicalJson(val) {
  return JSON.stringify(canonicalizeValue(parseDetailsForHash(val)));
}

function computeAuditEntryHash({
  prevHash,
  chainSeq,
  chainTs,
  userId,
  actorName,
  actorEmail,
  actorRole,
  machineId,
  actionType,
  ipAddress,
  details,
}) {
  const payload = [
    'PULSO-AUDIT-V1',
    String(prevHash || GENESIS_HASH).toLowerCase(),
    String(Number(chainSeq || 0)),
    String(Number(chainTs || 0)),
    userId !== null && userId !== undefined && userId !== '' ? String(Number(userId)) : '',
    String(actorName || ''),
    String(actorEmail || ''),
    String(actorRole || ''),
    machineId !== null && machineId !== undefined && machineId !== '' ? String(Number(machineId)) : '',
    String(actionType || ''),
    String(ipAddress || ''),
    canonicalJson(details),
  ].join('|');

  return crypto.createHmac('sha256', getAuditChainKey()).update(payload, 'utf8').digest('hex');
}

/**
 * Percorre cronologicamente a tabela audit_logs e valida a integridade da cadeia selada:
 * - Registros legados (anteriores ao Ciclo #81, sem entry_hash/chain_seq) antes do inicio da cadeia
 *   sao contabilizados em legacy_unsealed_count sem gerar falso alarme.
 * - Detecta qualquer registro sem selo inserido APOS o inicio da cadeia, qualquer lacuna de
 *   chain_seq (linha removida do meio), quebra de prev_hash ou adulteracao de 1 unico byte.
 */
function verifyAuditChainRows(rows = []) {
  const verifiedAt = new Date().toISOString();
  const ordered = [...(rows || [])].sort((a, b) => Number(a.id || 0) - Number(b.id || 0));

  let legacyUnsealedCount = 0;
  let sealedChecked = 0;
  let chainStarted = false;
  let expectedSeq = 1;
  let expectedPrevHash = GENESIS_HASH;
  let headHash = null;
  let headSeq = 0;

  for (const row of ordered) {
    const rowId = Number(row.id || 0);
    const hasHash = Boolean(row.entry_hash && String(row.entry_hash).trim().length === 64);
    const hasSeq = row.chain_seq !== null && row.chain_seq !== undefined && Number(row.chain_seq) > 0;

    if (!hasHash && !hasSeq) {
      if (!chainStarted) {
        legacyUnsealedCount += 1;
        continue;
      }
      return {
        valid: false,
        total_checked: sealedChecked,
        legacy_unsealed_count: legacyUnsealedCount,
        first_broken_id: rowId,
        broken_reason: `Registro #${rowId} sem selo criptográfico encontrado após o início da cadeia selada (possível inserção manual no banco).`,
        chain_head_hash: headHash,
        chain_head_seq: headSeq,
        verified_at: verifiedAt,
      };
    }

    chainStarted = true;
    const seqNum = Number(row.chain_seq || 0);
    if (seqNum !== expectedSeq) {
      return {
        valid: false,
        total_checked: sealedChecked,
        legacy_unsealed_count: legacyUnsealedCount,
        first_broken_id: rowId,
        broken_reason: `Lacuna detectada na sequência criptográfica no registro #${rowId} (esperado seq ${expectedSeq}, encontrado seq ${seqNum} — possível exclusão de registro anterior).`,
        chain_head_hash: headHash,
        chain_head_seq: headSeq,
        verified_at: verifiedAt,
      };
    }

    const prevHash = String(row.prev_hash || '').trim().toLowerCase();
    if (prevHash !== expectedPrevHash) {
      return {
        valid: false,
        total_checked: sealedChecked,
        legacy_unsealed_count: legacyUnsealedCount,
        first_broken_id: rowId,
        broken_reason: `Quebra de encadeamento prev_hash no registro #${rowId} (elo anterior divergente).`,
        chain_head_hash: headHash,
        chain_head_seq: headSeq,
        verified_at: verifiedAt,
      };
    }

    const recomputed = computeAuditEntryHash({
      prevHash,
      chainSeq: seqNum,
      chainTs: Number(row.chain_ts || 0),
      userId: row.user_id,
      actorName: row.actor_name || '',
      actorEmail: row.actor_email || '',
      actorRole: row.actor_role || '',
      machineId: row.machine_id,
      actionType: row.action_type,
      ipAddress: row.ip_address,
      details: row.details_json,
    });

    const stored = String(row.entry_hash || '').trim().toLowerCase();
    const aBuf = Buffer.from(recomputed, 'utf8');
    const bBuf = Buffer.from(stored, 'utf8');
    if (aBuf.length !== bBuf.length || !crypto.timingSafeEqual(aBuf, bBuf)) {
      return {
        valid: false,
        total_checked: sealedChecked,
        legacy_unsealed_count: legacyUnsealedCount,
        first_broken_id: rowId,
        broken_reason: `Adulteração detectada no conteúdo do registro #${rowId} (assinatura HMAC-SHA-256 não confere).`,
        chain_head_hash: headHash,
        chain_head_seq: headSeq,
        verified_at: verifiedAt,
      };
    }

    sealedChecked += 1;
    headHash = stored;
    headSeq = seqNum;
    expectedPrevHash = stored;
    expectedSeq = seqNum + 1;
  }

  return {
    valid: true,
    total_checked: sealedChecked,
    legacy_unsealed_count: legacyUnsealedCount,
    first_broken_id: null,
    broken_reason:
      sealedChecked > 0
        ? `Cadeia criptográfica íntegra (${sealedChecked} registro(s) selado(s) verificado(s), zero lacunas ou adulterações).`
        : 'Nenhum registro selado encontrado ainda.',
    chain_head_hash: headHash,
    chain_head_seq: headSeq,
    verified_at: verifiedAt,
  };
}

function sanitizeCsvCell(value) {
  let str = String(value ?? '').replace(/\r?\n/g, ' ');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

function formatDatePtBr(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function buildForensicAuditCsv(rows = [], { exportedBy = 'Admin N2', filtersSummary = 'Todos', chainSummary = null } = {}) {
  const headers = [
    'ID',
    'Seq Cadeia',
    'Data/Hora',
    'Codigo Evento',
    'Operador',
    'Email',
    'Perfil',
    'Estacao',
    'IP Estacao (LAN)',
    'IP Origem (WAN)',
    'Detalhes JSON',
    'Selo HMAC-SHA-256',
  ];

  const dataLines = (rows || []).map((l) => {
    const detailsObj = parseDetailsForHash(l.details_json);
    const lanIp = l.machine_ip || detailsObj?.machine_ip || '';
    const hostname = l.machine_hostname || detailsObj?.hostname || '';
    const actorName = l.user_name || l.actor_name || detailsObj?.operator_name || 'Sistema / Agente';
    const actorEmail = l.user_email || l.actor_email || '';
    const actorRole = l.user_role || l.actor_role || '';
    return [
      l.id ?? '',
      l.chain_seq ?? '',
      formatDatePtBr(l.created_at),
      l.action_type || '',
      actorName,
      actorEmail,
      actorRole,
      hostname,
      lanIp,
      l.ip_address || '',
      JSON.stringify(detailsObj),
      l.entry_hash || 'LEGADO_PRE_CADEIA',
    ]
      .map(sanitizeCsvCell)
      .join(';');
  });

  const bodyOnly = [headers.map(sanitizeCsvCell).join(';'), ...dataLines].join('\r\n');
  const contentSha256 = crypto.createHash('sha256').update(bodyOnly, 'utf8').digest('hex');

  const chainNote = chainSummary
    ? `CADEIA_INTEGRA=${chainSummary.valid ? 'SIM' : 'NAO'} | REGISTROS_VERIFICADOS=${chainSummary.total_checked} | HEAD_HASH=${chainSummary.chain_head_hash || 'N/A'}`
    : 'CADEIA_VERIFICACAO=NAO_SOLICITADA';

  const footerLine = sanitizeCsvCell(
    `# PULSO RMM AUDITORIA FORENSE | GERADO_EM=${new Date().toISOString()} | GERADO_POR=${exportedBy} | FILTROS=${filtersSummary} | LINHAS=${rows.length} | ${chainNote} | EXPORT_SHA256=${contentSha256}`
  );

  const csvContent = `\uFEFF${bodyOnly}\r\n${footerLine}\r\n`;
  return {
    csvContent,
    sha256: contentSha256,
    rowCount: rows.length,
  };
}

module.exports = {
  GENESIS_HASH,
  getAuditChainKey,
  canonicalizeValue,
  canonicalJson,
  computeAuditEntryHash,
  verifyAuditChainRows,
  sanitizeCsvCell,
  buildForensicAuditCsv,
};
