const crypto = require('crypto');

const ALLOWED_SCOPE_TYPES = new Set(['GLOBAL', 'UNIT', 'SECTOR', 'MACHINE']);

const SCOPE_RANK = {
  GLOBAL: 0,
  UNIT: 1,
  SECTOR: 2,
  MACHINE: 3,
};

// Categorias pré-curadas institucionais (domínios base normalizados)
const POLICY_CATEGORIES = [
  {
    key: 'SOCIAL',
    label: 'Redes Sociais',
    description: 'Facebook, Instagram, TikTok, X/Twitter, Reddit, Pinterest e Threads',
    domains: [
      'facebook.com',
      'fb.com',
      'instagram.com',
      'tiktok.com',
      'twitter.com',
      'x.com',
      'threads.net',
      'reddit.com',
      'pinterest.com',
      'kwai.com',
      'snapchat.com',
    ],
  },
  {
    key: 'BETTING',
    label: 'Apostas & Jogos de Azar',
    description: 'Principais casas de apostas esportivas, cassinos online e bets',
    domains: [
      'bet365.com',
      'betano.com',
      'betano.bet.br',
      'sportingbet.com',
      'pixbet.com',
      'blaze.com',
      'blaze1.space',
      'estrelabet.com',
      'betnacional.com',
      'esportesdasorte.com',
      'superbet.com',
      'novibet.com',
      'kto.com',
      'stake.com',
    ],
  },
  {
    key: 'STREAMING',
    label: 'Streaming & Vídeos',
    description: 'YouTube, Netflix, Twitch, Prime Video, Disney+, Globoplay e Spotify Web',
    domains: [
      'youtube.com',
      'youtu.be',
      'youtube-nocookie.com',
      'music.youtube.com',
      'netflix.com',
      'twitch.tv',
      'primevideo.com',
      'disneyplus.com',
      'max.com',
      'globoplay.globo.com',
      'spotify.com',
      'deezer.com',
      'dailymotion.com',
    ],
  },
  {
    key: 'GAMES',
    label: 'Jogos Online',
    description: 'Roblox, Steam, Epic Games, Poki, Friv, CrazyGames e plataformas de games',
    domains: [
      'roblox.com',
      'steampowered.com',
      'steamcommunity.com',
      'epicgames.com',
      'poki.com',
      'friv.com',
      'crazygames.com',
      'miniclip.com',
      'chess.com',
      'leagueoflegends.com',
      'ea.com',
    ],
  },
  {
    key: 'ADULT',
    label: 'Conteúdo Adulto',
    description: 'Portais de conteúdo adulto impróprio para ambiente institucional',
    domains: [
      'pornhub.com',
      'xvideos.com',
      'xnxx.com',
      'redtube.com',
      'xhamster.com',
      'onlyfans.com',
      'chaturbate.com',
    ],
  },
  {
    key: 'MESSAGING',
    label: 'Mensageiros Web',
    description: 'WhatsApp Web, Telegram Web e Discord Web',
    domains: [
      'web.whatsapp.com',
      'web.telegram.org',
      'discord.com',
      'discordapp.com',
    ],
  },
];

const POLICY_CATEGORY_MAP = new Map(POLICY_CATEGORIES.map((c) => [c.key, c]));

const SUGGESTED_BLOCKED_APPS = [
  { exe: 'discord.exe', label: 'Discord', category: 'Comunicação' },
  { exe: 'steam.exe', label: 'Steam', category: 'Jogos' },
  { exe: 'epicgameslauncher.exe', label: 'Epic Games', category: 'Jogos' },
  { exe: 'robloxplayerbeta.exe', label: 'Roblox', category: 'Jogos' },
  { exe: 'utorrent.exe', label: 'uTorrent', category: 'P2P / Torrent' },
  { exe: 'bittorrent.exe', label: 'BitTorrent', category: 'P2P / Torrent' },
  { exe: 'qbittorrent.exe', label: 'qBittorrent', category: 'P2P / Torrent' },
  { exe: 'spotify.exe', label: 'Spotify Desktop', category: 'Streaming' },
  { exe: 'telegram.exe', label: 'Telegram Desktop', category: 'Comunicação' },
  { exe: 'whatsapp.exe', label: 'WhatsApp Desktop', category: 'Comunicação' },
  { exe: 'anydesk.exe', label: 'AnyDesk', category: 'Acesso Remoto Não Autorizado' },
  { exe: 'teamviewer.exe', label: 'TeamViewer', category: 'Acesso Remoto Não Autorizado' },
];

// Trava de segurança inviolável (@security): impede bloquear processos críticos do Windows ou do próprio RMM
const PROTECTED_SYSTEM_APPS = new Set([
  'system',
  'idle',
  'registry',
  'smss.exe',
  'csrss.exe',
  'wininit.exe',
  'winlogon.exe',
  'services.exe',
  'lsass.exe',
  'lsm.exe',
  'svchost.exe',
  'fontdrvhost.exe',
  'dwm.exe',
  'explorer.exe',
  'sihost.exe',
  'taskhostw.exe',
  'taskhost.exe',
  'ctfmon.exe',
  'conhost.exe',
  'spoolsv.exe',
  'msiexec.exe',
  'rundll32.exe',
  'dllhost.exe',
  'audiodg.exe',
  'searchindexer.exe',
  'securityhealthservice.exe',
  'msmpeng.exe',
  'nissrv.exe',
  'cmd.exe',
  'powershell.exe',
  'pwsh.exe',
  'net.exe',
  'net1.exe',
  'sc.exe',
  'ipconfig.exe',
  'taskkill.exe',
  'wmic.exe',
  'ipojucarmm-agent.exe',
  'ipojucarmm-setup.exe',
  'pulsorrm.exe',
  'pulsorrmservice.exe',
  'rustdesk.exe',
]);

const PROTECTED_SYSTEM_DOMAINS = new Set([
  'localhost',
  'localhost.localdomain',
  'ipojuca.pe.gov.br',
]);

// Domínios auxiliares / encurtadores que permitem burlar bloqueio via links de vídeos/compartilhamento
const COMPANION_DOMAINS = {
  'youtube.com': ['youtu.be', 'youtube-nocookie.com', 'music.youtube.com'],
  'facebook.com': ['fb.com', 'fb.watch'],
  'tiktok.com': ['vm.tiktok.com', 'vt.tiktok.com'],
  'instagram.com': ['l.instagram.com'],
};

const DOMAIN_REGEX = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;
const APP_REGEX = /^[a-z0-9][a-z0-9._-]{0,75}\.exe$/;
const IPV4_REGEX = /^\d{1,3}(?:\.\d{1,3}){3}$/;

function createPolicyError(message, statusCode = 400) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

function getDynamicProtectedHosts() {
  const set = new Set(PROTECTED_SYSTEM_DOMAINS);
  const envUrls = [process.env.CORS_ORIGIN, process.env.PUBLIC_BACKEND_URL, process.env.BACKEND_URL];
  for (const raw of envUrls) {
    if (!raw) continue;
    for (const part of String(raw).split(',')) {
      const trimmed = part.trim();
      if (!trimmed || trimmed === '*') continue;
      try {
        const u = new URL(trimmed.includes('://') ? trimmed : `http://${trimmed}`);
        if (u.hostname) set.add(u.hostname.toLowerCase());
      } catch {
        // Ignora entrada não-URL
      }
    }
  }
  return set;
}

function normalizeAndValidateDomain(raw, { allowProtected = false } = {}) {
  const original = String(raw || '').trim();
  if (!original) return null;

  // Bloqueio rigoroso contra injeção de quebras de linha, espaços, comentários (#) ou múltiplos tokens
  if (/[\r\n\t\s#;,'"`\\]/.test(original)) {
    throw createPolicyError(
      `Domínio inválido ("${original.slice(0, 48)}"): espaços, quebras de linha ou caracteres especiais não são permitidos.`
    );
  }

  let cleaned = original.toLowerCase();
  cleaned = cleaned.replace(/^https?:\/\//, '');
  cleaned = cleaned.replace(/^\*\./, '');
  cleaned = cleaned.split('/')[0].split('?')[0].split('#')[0];
  cleaned = cleaned.replace(/:\d+$/, '');
  cleaned = cleaned.replace(/\.+$/, '');
  if (cleaned.startsWith('www.')) {
    cleaned = cleaned.slice(4);
  }

  if (!cleaned || cleaned.length > 253) {
    throw createPolicyError(`Domínio inválido: "${original.slice(0, 48)}".`);
  }

  if (IPV4_REGEX.test(cleaned) || cleaned === 'localhost' || cleaned.includes(':')) {
    throw createPolicyError(
      `Domínio "${cleaned}" não é permitido: informe nomes de domínio válidos (ex.: facebook.com), não endereços IP ou localhost.`
    );
  }

  if (!DOMAIN_REGEX.test(cleaned)) {
    throw createPolicyError(
      `Domínio inválido ("${cleaned}"): use formato válido como exemplo.com ou sub.exemplo.com.`
    );
  }

  const protectedHosts = getDynamicProtectedHosts();
  if (!allowProtected && protectedHosts.has(cleaned)) {
    throw createPolicyError(
      `Domínio "${cleaned}" é protegido pelo sistema institucional e não pode ser bloqueado.`
    );
  }

  return cleaned;
}

function normalizeAndValidateApp(raw, { allowProtected = false } = {}) {
  const original = String(raw || '').trim();
  if (!original) return null;

  if (/[\r\n\t\s/\\:*?"<>|;&$`']/.test(original)) {
    throw createPolicyError(
      `Nome de programa inválido ("${original.slice(0, 48)}"): informe apenas o executável (ex.: steam.exe), sem caminhos nem caracteres especiais.`
    );
  }

  let cleaned = original.toLowerCase();
  if (!cleaned.endsWith('.exe')) {
    cleaned = `${cleaned}.exe`;
  }

  if (!APP_REGEX.test(cleaned)) {
    throw createPolicyError(
      `Nome de programa inválido ("${original.slice(0, 48)}"): use apenas letras, números, ponto, hífen ou sublinhado (ex.: discord.exe).`
    );
  }

  if (!allowProtected && PROTECTED_SYSTEM_APPS.has(cleaned)) {
    throw createPolicyError(
      `O executável "${cleaned}" é protegido (sistema Windows / Pulso RMM) e não pode ser bloqueado.`
    );
  }

  return cleaned;
}

function parseListInput(raw) {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item ?? '').trim()).filter(Boolean);
  }
  if (typeof raw === 'string') {
    return raw
      .split(/[\n,;]+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeDomainList(rawList, opts = {}) {
  const seen = new Set();
  const out = [];
  for (const item of parseListInput(rawList)) {
    const normalized = normalizeAndValidateDomain(item, opts);
    if (normalized && !seen.has(normalized)) {
      seen.add(normalized);
      out.push(normalized);
    }
  }
  if (out.length > 500) {
    throw createPolicyError('Limite máximo de 500 domínios por política excedido.');
  }
  return out.sort();
}

function normalizeAppList(rawList, opts = {}) {
  const seen = new Set();
  const out = [];
  for (const item of parseListInput(rawList)) {
    const normalized = normalizeAndValidateApp(item, opts);
    if (normalized && !seen.has(normalized)) {
      seen.add(normalized);
      out.push(normalized);
    }
  }
  if (out.length > 200) {
    throw createPolicyError('Limite máximo de 200 programas por política excedido.');
  }
  return out.sort();
}

function normalizeCategoryList(rawList, validCategoryKeys = null) {
  const seen = new Set();
  const out = [];
  const items = Array.isArray(rawList) ? rawList : [];
  const allowedKeys = validCategoryKeys instanceof Set ? validCategoryKeys : null;
  for (const item of items) {
    const key = String(item || '').trim().toUpperCase();
    if (!key) continue;
    const isValid = allowedKeys ? allowedKeys.has(key) : POLICY_CATEGORY_MAP.has(key);
    if (!isValid) {
      throw createPolicyError(`Categoria de bloqueio inválida: "${key}".`);
    }
    if (!seen.has(key)) {
      seen.add(key);
      out.push(key);
    }
  }
  return out.sort();
}

function normalizeCategoryKey(rawKey, fallbackLabel = '') {
  const source = String(rawKey || fallbackLabel || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 32);
  if (source.length < 2) {
    throw createPolicyError('Informe um nome ou código válido (mínimo 2 caracteres) para a categoria.');
  }
  return source;
}

function getDefaultPolicyCategories() {
  return POLICY_CATEGORIES.map((c) => ({
    key: c.key,
    label: c.label,
    description: c.description,
    domains: [...c.domains].sort(),
    is_system: 1,
    updated_by_user_id: null,
    created_at: null,
    updated_at: null,
  }));
}

function normalizeStoredCategoryRow(row) {
  if (!row) return null;
  const key = String(row.category_key || row.key || '').trim().toUpperCase();
  const domains = parseJsonArrayField(row.domains).map((d) => String(d).toLowerCase()).sort();
  const factory = POLICY_CATEGORY_MAP.get(key);
  const isSystem = Number(row.is_system ?? (factory ? 1 : 0)) ? 1 : 0;
  const factorySorted = factory ? [...factory.domains].sort() : null;
  const isCustomized = Boolean(
    factorySorted &&
      (factorySorted.length !== domains.length ||
        factorySorted.some((d, i) => d !== domains[i]) ||
        (row.label && row.label !== factory.label))
  );
  return {
    key,
    label: String(row.label || factory?.label || key),
    description: row.description ? String(row.description) : factory?.description || '',
    domains,
    is_system: isSystem,
    is_customized: isCustomized,
    default_domains_count: factorySorted ? factorySorted.length : null,
    updated_by_user_id: row.updated_by_user_id ? Number(row.updated_by_user_id) : null,
    created_at: row.created_at || null,
    updated_at: row.updated_at || null,
  };
}

function validateCategoryPayload(body = {}, { existingKey = null } = {}) {
  const label = String(body.label || '').trim().slice(0, 80);
  if (label.length < 2) {
    throw createPolicyError('Informe um nome com pelo menos 2 caracteres para a categoria.');
  }
  const description = body.description
    ? String(body.description).trim().slice(0, 255)
    : '';
  const key = existingKey
    ? String(existingKey).trim().toUpperCase()
    : normalizeCategoryKey(body.key || body.category_key, label);
  const domains = normalizeDomainList(body.domains, { allowProtected: false });
  if (domains.length === 0) {
    throw createPolicyError('Adicione pelo menos 1 domínio válido na categoria.');
  }
  return { key, label, description, domains };
}

function validatePolicyPayload(body = {}, validCategoryKeys = null) {
  const name = String(body.name || '').trim().slice(0, 120);
  if (name.length < 2) {
    throw createPolicyError('Informe um nome com pelo menos 2 caracteres para a política.');
  }

  const description = body.description
    ? String(body.description).trim().slice(0, 255)
    : null;

  const scopeType = String(body.scope_type || 'GLOBAL').trim().toUpperCase();
  if (!ALLOWED_SCOPE_TYPES.has(scopeType)) {
    throw createPolicyError('Escopo inválido. Use GLOBAL, UNIT, SECTOR ou MACHINE.');
  }

  let scopeId = null;
  if (scopeType !== 'GLOBAL') {
    const parsedId = Number(body.scope_id);
    if (!Number.isInteger(parsedId) || parsedId <= 0) {
      throw createPolicyError(`Selecione o alvo válido para o escopo ${scopeType}.`);
    }
    scopeId = parsedId;
  }

  const blockCategories = normalizeCategoryList(body.block_categories, validCategoryKeys);
  const blockedDomains = normalizeDomainList(body.blocked_domains, { allowProtected: false });
  const allowedDomains = normalizeDomainList(body.allowed_domains, { allowProtected: true });
  const blockedApps = normalizeAppList(body.blocked_apps, { allowProtected: false });
  const allowedApps = normalizeAppList(body.allowed_apps, { allowProtected: true });

  if (
    blockCategories.length === 0 &&
    blockedDomains.length === 0 &&
    allowedDomains.length === 0 &&
    blockedApps.length === 0 &&
    allowedApps.length === 0
  ) {
    throw createPolicyError(
      'Configure ao menos uma categoria, domínio bloqueado, programa bloqueado ou exceção liberada.'
    );
  }

  return {
    name,
    description,
    scope_type: scopeType,
    scope_id: scopeId,
    is_enabled: body.is_enabled === false || Number(body.is_enabled) === 0 ? 0 : 1,
    block_categories: blockCategories,
    blocked_domains: blockedDomains,
    allowed_domains: allowedDomains,
    blocked_apps: blockedApps,
    allowed_apps: allowedApps,
    enforce_browser_policies:
      body.enforce_browser_policies === false || Number(body.enforce_browser_policies) === 0 ? 0 : 1,
    enforce_hosts_file:
      body.enforce_hosts_file === false || Number(body.enforce_hosts_file) === 0 ? 0 : 1,
    enforce_process_guard:
      body.enforce_process_guard === false || Number(body.enforce_process_guard) === 0 ? 0 : 1,
  };
}

function parseJsonArrayField(val) {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string' && val.trim()) {
    try {
      const parsed = JSON.parse(val);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
}

function normalizeStoredPolicyRow(row) {
  if (!row) return null;
  return {
    id: Number(row.id),
    name: String(row.name || ''),
    description: row.description ? String(row.description) : null,
    scope_type: String(row.scope_type || 'GLOBAL').toUpperCase(),
    scope_id: row.scope_id !== null && row.scope_id !== undefined ? Number(row.scope_id) : null,
    is_enabled: Number(row.is_enabled ?? 1) ? 1 : 0,
    block_categories: parseJsonArrayField(row.block_categories),
    blocked_domains: parseJsonArrayField(row.blocked_domains),
    allowed_domains: parseJsonArrayField(row.allowed_domains),
    blocked_apps: parseJsonArrayField(row.blocked_apps),
    allowed_apps: parseJsonArrayField(row.allowed_apps),
    enforce_browser_policies: Number(row.enforce_browser_policies ?? 1) ? 1 : 0,
    enforce_hosts_file: Number(row.enforce_hosts_file ?? 1) ? 1 : 0,
    enforce_process_guard: Number(row.enforce_process_guard ?? 1) ? 1 : 0,
    created_by_user_id: row.created_by_user_id ? Number(row.created_by_user_id) : null,
    updated_by_user_id: row.updated_by_user_id ? Number(row.updated_by_user_id) : null,
    created_at: row.created_at || null,
    updated_at: row.updated_at || null,
  };
}

function doesPolicyMatchMachine(policy, machine) {
  if (!policy || !Number(policy.is_enabled)) return false;
  if (!machine) return false;
  switch (policy.scope_type) {
    case 'GLOBAL':
      return true;
    case 'UNIT':
      return Number(policy.scope_id) === Number(machine.unit_id);
    case 'SECTOR':
      return Number(policy.scope_id) === Number(machine.sector_id);
    case 'MACHINE':
      return Number(policy.scope_id) === Number(machine.id);
    default:
      return false;
  }
}

/**
 * Resolve a política efetiva para uma estação aplicando cascata determinística:
 * GLOBAL -> UNIT -> SECTOR -> MACHINE.
 * Exceções (allowed_domains / allowed_apps) em escopo igual ou mais específico sempre vencem bloqueios mais amplos.
 */
function resolveEffectivePolicyForMachine(machine, allPolicies = [], categoriesList = null) {
  const categoryMap =
    Array.isArray(categoriesList) && categoriesList.length > 0
      ? new Map(categoriesList.map((c) => [String(c.key || c.category_key).toUpperCase(), c]))
      : POLICY_CATEGORY_MAP;

  const matching = (allPolicies || [])
    .map(normalizeStoredPolicyRow)
    .filter((p) => doesPolicyMatchMachine(p, machine))
    .sort(
      (a, b) =>
        (SCOPE_RANK[a.scope_type] ?? 0) - (SCOPE_RANK[b.scope_type] ?? 0) ||
        Number(a.id) - Number(b.id)
    );

  const domainState = new Map(); // domain -> { blocked: bool, source }
  const appState = new Map(); // exe -> { blocked: bool, source }
  const activeCategories = new Set();

  let enforceBrowserPolicies = false;
  let enforceHostsFile = false;
  let enforceProcessGuard = false;

  for (const policy of matching) {
    const source = {
      id: policy.id,
      name: policy.name,
      scope_type: policy.scope_type,
      scope_id: policy.scope_id,
    };

    if (policy.enforce_browser_policies) enforceBrowserPolicies = true;
    if (policy.enforce_hosts_file) enforceHostsFile = true;
    if (policy.enforce_process_guard) enforceProcessGuard = true;

    for (const catKey of policy.block_categories) {
      const cat = categoryMap.get(catKey);
      if (!cat) continue;
      activeCategories.add(catKey);
      for (const dom of cat.domains || []) {
        domainState.set(dom, { blocked: true, source, viaCategory: catKey });
        const companions = COMPANION_DOMAINS[dom];
        if (companions) {
          for (const comp of companions) {
            if (!domainState.has(comp) || domainState.get(comp).blocked) {
              domainState.set(comp, { blocked: true, source, viaCategory: catKey });
            }
          }
        }
      }
    }

    for (const dom of policy.blocked_domains) {
      domainState.set(dom, { blocked: true, source, viaCategory: null });
      const companions = COMPANION_DOMAINS[dom];
      if (companions) {
        for (const comp of companions) {
          if (!domainState.has(comp) || domainState.get(comp).blocked) {
            domainState.set(comp, { blocked: true, source, viaCategory: null });
          }
        }
      }
    }

    // Exceções liberadas do mesmo escopo ou mais específico sobrepõem bloqueios anteriores
    for (const dom of policy.allowed_domains) {
      domainState.set(dom, { blocked: false, source, viaCategory: null });
      const companions = COMPANION_DOMAINS[dom];
      if (companions) {
        for (const comp of companions) {
          domainState.set(comp, { blocked: false, source, viaCategory: null });
        }
      }
    }

    for (const exe of policy.blocked_apps) {
      appState.set(exe, { blocked: true, source });
    }

    for (const exe of policy.allowed_apps) {
      appState.set(exe, { blocked: false, source });
    }
  }

  // Defesa em profundidade (@security): jamais emitir domínios ou executáveis protegidos na lista de bloqueio
  const protectedHosts = getDynamicProtectedHosts();
  const blockedDomains = [];
  const allowedDomains = [];
  for (const [dom, info] of domainState.entries()) {
    if (info.blocked) {
      if (!protectedHosts.has(dom)) {
        blockedDomains.push(dom);
      }
    } else {
      allowedDomains.push(dom);
    }
  }

  const blockedApps = [];
  const allowedApps = [];
  for (const [exe, info] of appState.entries()) {
    if (info.blocked) {
      if (!PROTECTED_SYSTEM_APPS.has(exe)) {
        blockedApps.push(exe);
      }
    } else {
      allowedApps.push(exe);
    }
  }

  blockedDomains.sort();
  allowedDomains.sort();
  blockedApps.sort();
  allowedApps.sort();

  const effectiveFlags = {
    enforce_browser_policies: blockedDomains.length > 0 ? enforceBrowserPolicies : false,
    enforce_hosts_file: blockedDomains.length > 0 ? enforceHostsFile : false,
    enforce_process_guard: blockedApps.length > 0 ? enforceProcessGuard : false,
  };

  // Hash determinístico SHA-256 usado pelo /api/agent/pending para detecção instantânea de mudanças
  const canonicalPayload = {
    blocked_domains: blockedDomains,
    allowed_domains: allowedDomains,
    blocked_apps: blockedApps,
    ...effectiveFlags,
  };

  const policyHash = crypto
    .createHash('sha256')
    .update(JSON.stringify(canonicalPayload))
    .digest('hex');

  return {
    policy_hash: policyHash,
    has_active_restrictions: blockedDomains.length > 0 || blockedApps.length > 0,
    blocked_domains: blockedDomains,
    allowed_domains: allowedDomains,
    blocked_apps: blockedApps,
    allowed_apps: allowedApps,
    active_categories: [...activeCategories].sort(),
    ...effectiveFlags,
    matched_policies: matching.map((p) => ({
      id: p.id,
      name: p.name,
      scope_type: p.scope_type,
      scope_id: p.scope_id,
      block_categories: p.block_categories,
      blocked_domains_count: p.blocked_domains.length,
      allowed_domains_count: p.allowed_domains.length,
      blocked_apps_count: p.blocked_apps.length,
      allowed_apps_count: p.allowed_apps.length,
    })),
  };
}

function getPolicyCatalog(categoriesList = null) {
  const categories =
    Array.isArray(categoriesList) && categoriesList.length > 0
      ? categoriesList
      : getDefaultPolicyCategories();
  return {
    categories,
    suggested_apps: SUGGESTED_BLOCKED_APPS,
    protected_system_apps: [...PROTECTED_SYSTEM_APPS].sort(),
    protected_system_domains: [...getDynamicProtectedHosts()].sort(),
  };
}

module.exports = {
  ALLOWED_SCOPE_TYPES,
  POLICY_CATEGORIES,
  POLICY_CATEGORY_MAP,
  SUGGESTED_BLOCKED_APPS,
  PROTECTED_SYSTEM_APPS,
  PROTECTED_SYSTEM_DOMAINS,
  getDefaultPolicyCategories,
  normalizeCategoryKey,
  normalizeStoredCategoryRow,
  validateCategoryPayload,
  normalizeAndValidateDomain,
  normalizeAndValidateApp,
  validatePolicyPayload,
  normalizeStoredPolicyRow,
  resolveEffectivePolicyForMachine,
  getPolicyCatalog,
};
