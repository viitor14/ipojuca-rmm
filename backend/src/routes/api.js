const { loadExpressAndCors } = require("../utils/frameworkCompat");
const { express } = loadExpressAndCors();
const crypto = require("crypto");
const repository = require("../database/repository");
const {
  createJwtToken,
  revokeJwtToken,
  sanitizeMachine,
  hashPassword,
  verifyPassword,
  isLegacyPasswordHash,
  hashAgentToken,
  requireAuth,
  requireRole,
  createRequireAgentAuth,
  createRequireOperatorOrAgentAuth,
  asyncHandler,
  createRateLimiter,
} = require("../middlewares/auth");
const { TASK_CATALOG, signTaskPayload } = require("../config/taskCatalog");
const {
  DEFAULT_HEALTH_THRESHOLDS,
  validateHealthThresholds,
  evaluateMachineHealth,
} = require("../services/healthEvaluator");
const {
  triggerN8nIncidentWebhook,
  triggerN8nNetworkDeviceWebhook,
} = require("../services/n8nWebhookService");
const { getPolicyCatalog } = require("../services/endpointPolicies");
const {
  decryptRemotePassword,
  buildSessionLaunchPayloads,
  buildTechnicianSetupScript,
  verifyRemoteSessionCallback,
  detectRemotePolicyWeakening,
} = require("../services/remoteAccess");
const recordingVault = require("../services/recordingVault");
const { buildForensicAuditCsv } = require("../services/auditChain");
const { buildExecutiveReportWorkbook } = require("../services/executiveReports");
const {
  classifyInventoryChange,
  formatHardwareChangeSummary,
} = require("../services/hardwareChanges");
const { sanitizeNetworkDevice } = require("../services/networkMonitoring");
const socketHub = require("../realtime/socketHub");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const requireAgentAuth = createRequireAgentAuth(repository);
const requireOperatorOrAgentAuth = createRequireOperatorOrAgentAuth(repository);

// Notifica painel em tempo real quando a fila assincrona concluir compactacao MP4 H.264 (Ciclo #83)
repository.setRecordingTranscodeListener((rec) => {
  if (!rec) return;
  socketHub.broadcastToDashboard("remote:recording_updated", {
    machine_id: Number(rec.machine_id || 0),
    session_uuid: rec.session_uuid,
    status: rec.status || "READY",
    media_format: rec.media_format || "MP4",
    frame_count: Number(rec.frame_count || 0),
    duration_seconds: Number(rec.duration_seconds || 0),
    file_size_bytes: Number(rec.file_size_bytes || 0),
  });
  socketHub.broadcastToDashboard("remote:session_updated", {
    machine_id: Number(rec.machine_id || 0),
    session_uuid: rec.session_uuid,
    recording_media_format: rec.media_format || "MP4",
    recording_file_size_bytes: Number(rec.file_size_bytes || 0),
  });
});

// Filas em memória para sinalização rápida de polling do Super Agente Nativo (.exe)
// (Histórico de chat e tarefas ficam persistidos no banco/repositório)
const pendingRefreshByAgent = new Set();
const pendingSoftwareSyncByAgent = new Set();
const pendingUpdateByAgent = new Set();
const pendingTasksByAgent = new Map();
const pendingRemoteNoticeByAgent = new Map();
const taskResultWaiters = new Map();
const heartbeatWaitersByAgent = new Map();

const LATEST_AGENT_VERSION = "2.22.0-native-exe";

function sanitizeLoggedUserInput(rawValue, maxLen = 120, isDisplay = false) {
  if (rawValue === undefined) return undefined;
  if (rawValue === null) return null;
  let str = String(rawValue);
  if (str.includes("%")) {
    try {
      str = decodeURIComponent(str);
    } catch {
      // Mantém original se não for URI válido
    }
  }
  str = str.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLen);
  if (!str) return null;
  if (!isDisplay) {
    // Remove prefixo de domínio (ex.: IPOJUCA\vitor.franca -> vitor.franca)
    const slashIdx = str.lastIndexOf("\\");
    if (slashIdx >= 0 && slashIdx < str.length - 1) {
      str = str.slice(slashIdx + 1).trim();
    }
    if (
      !str ||
      /^(system|local service|network service|dwm-\d+|umfd-\d+)$/i.test(str) ||
      str.endsWith("$")
    ) {
      return null;
    }
  }
  return str || null;
}

function waitForLiveAgentTaskResult(taskId, timeoutMs = 4500) {
  return new Promise((resolve) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      taskResultWaiters.delete(taskId);
      resolve(null);
    }, timeoutMs);

    taskResultWaiters.set(taskId, (completedTask) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      taskResultWaiters.delete(taskId);
      resolve(completedTask);
    });
  });
}

function notifyLiveAgentTaskResult(taskId, completedTask) {
  const fn = taskResultWaiters.get(taskId);
  if (fn) {
    try {
      fn(completedTask);
    } catch {}
  }
}

function getAgentInstallerInfo() {
  const exePath = path.join(__dirname, "../../public/IpojucaRMM-Setup.exe");
  let sha256 = "";
  let sizeBytes = 0;
  let releasedAt = null;
  try {
    if (fs.existsSync(exePath)) {
      const stat = fs.statSync(exePath);
      const buf = fs.readFileSync(exePath);
      sizeBytes = buf.length;
      sha256 = crypto.createHash("sha256").update(buf).digest("hex");
      releasedAt = stat.mtime.toISOString();
    }
  } catch {}
  return {
    latest_version: LATEST_AGENT_VERSION,
    download_path: "/api/agent/download",
    sha256,
    size_bytes: sizeBytes,
    released_at: releasedAt,
  };
}

function waitForLiveAgentHeartbeat(agentUuid, timeoutMs = 3800) {
  return new Promise((resolve) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      const set = heartbeatWaitersByAgent.get(agentUuid);
      if (set) set.delete(onHeartbeat);
      resolve(null);
    }, timeoutMs);

    function onHeartbeat(updatedMachine) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(updatedMachine);
    }

    if (!heartbeatWaitersByAgent.has(agentUuid)) {
      heartbeatWaitersByAgent.set(agentUuid, new Set());
    }
    heartbeatWaitersByAgent.get(agentUuid).add(onHeartbeat);
  });
}

function notifyLiveAgentHeartbeat(agentUuid, updatedMachine) {
  const waiters = heartbeatWaitersByAgent.get(agentUuid);
  if (!waiters || waiters.size === 0) return;
  for (const fn of Array.from(waiters)) {
    waiters.delete(fn);
    try {
      fn(updatedMachine);
    } catch {}
  }
}

const authLimiter = createRateLimiter({ windowMs: 60000, maxRequests: 30 });
const agentKeyGen = (req) => {
  const uuid = String(
    req.headers["x-agent-uuid"] || req.query?.agent_uuid || req.body?.agent_uuid || "anon"
  )
    .trim()
    .slice(0, 64);
  return `${req.ip}:${uuid}:${req.path}`;
};
const heartbeatLimiter = createRateLimiter({
  windowMs: 60000,
  maxRequests: 240,
  keyGenerator: agentKeyGen,
});
const refreshLimiter = createRateLimiter({
  windowMs: 60000,
  maxRequests: 30,
});
const commandLimiter = createRateLimiter({
  windowMs: 60000,
  maxRequests: 60,
});
const agentMessageLimiter = createRateLimiter({
  windowMs: 60000,
  maxRequests: 30,
  keyGenerator: agentKeyGen,
});
const downloadLimiter = createRateLimiter({
  windowMs: 60000,
  maxRequests: 40,
  keyGenerator: agentKeyGen,
});
const agentPendingLimiter = createRateLimiter({
  windowMs: 60000,
  maxRequests: 120,
  keyGenerator: agentKeyGen,
});

// 1. Healthcheck da API e Observabilidade
router.get("/health", asyncHandler(async (_req, res) => {
  const ffmpegDiag = await recordingVault.getFfmpegDiagnostics();
  const transcodeQueue = repository.getRecordingTranscodeQueueStatus();
  res.json({
    status: "ok",
    service: "ipojuca-rmm-backend",
    db_mode: repository.mode,
    ffmpeg_available: Boolean(ffmpegDiag.available),
    ffmpeg_version: ffmpegDiag.version || null,
    recording_transcode_queue: transcodeQueue.total_pending,
    // Permite detectar container desatualizado sem tentar rotas de escrita
    capabilities: [
      "units:crud",
      "sectors:crud",
      "hardware:identity-upsert",
      "inventory:changes",
      "printers:catalog",
      "printers:discovery",
      "auth:session-me",
      "auth:logout-revoke",
      "auth:change-password",
      "users:crud",
      "inventory:global-changes",
      "agent:authenticated-poll",
      "agent:auth-download",
      "agent:revoke",
      "tasks:honest-queue",
      "alerts:inactivity-24h",
      "network:devices-probe",
      "recordings:mp4-vfr-queue",
    ],
    timestamp: new Date().toISOString(),
  });
}));

// 2. Login de Operadores (RBAC), Sessão e Logout com Revogação Real
router.get("/auth/me", requireAuth, (req, res) => {
  return res.json({
    user: {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  });
});

router.post("/auth/logout", requireAuth, asyncHandler(async (req, res) => {
  const token = (req.headers.authorization || "").slice(7).trim();
  revokeJwtToken(token);
  await repository.recordAuditLog({
    userId: req.user.id,
    actionType: "AUTH_LOGOUT",
    ipAddress: req.ip,
    details: { role: req.user.role },
  });
  return res.json({ status: "logged_out" });
}));

router.post("/auth/change-password", requireAuth, authLimiter, asyncHandler(async (req, res) => {
  if (req.user?.role === "DEMO") {
    return res.status(403).json({ error: "Contas de demonstração não permitem alteração de senha." });
  }
  const { current_password, new_password } = req.body || {};
  if (!current_password || !new_password) {
    return res.status(400).json({ error: "Senha atual e nova senha são obrigatórias." });
  }
  const cleanNew = String(new_password);
  if (cleanNew.length < 8) {
    return res.status(400).json({ error: "A nova senha deve conter no mínimo 8 caracteres." });
  }
  if (cleanNew === String(current_password)) {
    return res.status(400).json({ error: "A nova senha deve ser diferente da senha atual." });
  }

  const user = await repository.findUserById(req.user.id);
  if (!user || !Number(user.is_active) || !verifyPassword(current_password, user.password_hash)) {
    await repository.recordAuditLog({
      userId: req.user.id,
      actionType: "AUTH_PASSWORD_CHANGE_FAILED",
      ipAddress: req.ip,
      details: { reason: "current_password_mismatch" },
    });
    return res.status(401).json({ error: "Senha atual incorreta." });
  }

  await repository.updateUserPasswordHash(user.id, hashPassword(cleanNew));
  await repository.recordAuditLog({
    userId: user.id,
    actionType: "AUTH_PASSWORD_CHANGED",
    ipAddress: req.ip,
    details: { email: user.email },
  });

  return res.json({ status: "ok", message: "Senha atualizada com sucesso." });
}));

// 2.1. Gestão de Usuários e Permissões (Ciclo #59 — restrito a ADMIN_N2)
router.get(
  "/users",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const users = await repository.listUsers();
    return res.json({ users });
  }),
);

router.post(
  "/users",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const { name, email, password, role = "VIEWER" } = req.body || {};
    if (!password || String(password).length < 8) {
      return res.status(400).json({ error: "A senha inicial deve conter no mínimo 8 caracteres." });
    }
    const created = await repository.createUser({
      name,
      email,
      passwordHash: hashPassword(String(password)),
      role,
    });
    await repository.recordAuditLog({
      userId: req.user.id,
      actionType: "USER_CREATED",
      ipAddress: req.ip,
      details: { created_user_id: created.id, email: created.email, role: created.role },
    });
    return res.status(201).json({ status: "created", user: created });
  }),
);

router.put(
  "/users/:id",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const { name, role, is_active, password } = req.body || {};
    let passwordHash;
    if (password !== undefined && String(password).length > 0) {
      if (String(password).length < 8) {
        return res.status(400).json({ error: "A nova senha deve conter no mínimo 8 caracteres." });
      }
      passwordHash = hashPassword(String(password));
    }

    const updated = await repository.updateUser(req.params.id, {
      name,
      role,
      isActive: is_active,
      passwordHash,
      actorUserId: req.user.id,
    });

    await repository.recordAuditLog({
      userId: req.user.id,
      actionType: passwordHash ? "USER_PASSWORD_RESET" : "USER_UPDATED",
      ipAddress: req.ip,
      details: {
        target_user_id: updated.id,
        email: updated.email,
        role: updated.role,
        is_active: updated.is_active,
      },
    });
    return res.json({ status: "updated", user: updated });
  }),
);

router.delete(
  "/users/:id",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const result = await repository.deleteUser(req.params.id, {
      actorUserId: req.user.id,
    });
    await repository.recordAuditLog({
      userId: req.user.id,
      actionType: "USER_DELETED",
      ipAddress: req.ip,
      details: {
        deleted_user_id: result.deletedId,
        deleted_email: result.deletedEmail,
      },
    });
    return res.json({ status: "deleted", deleted_id: result.deletedId });
  }),
);

router.post("/auth/login", authLimiter, asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res
      .status(400)
      .json({ error: "E-mail e senha são obrigatórios." });
  }

  const user = await repository.findUserByEmail(email);

  if (!user || !verifyPassword(password, user.password_hash)) {
    await repository.recordAuditLog({
      actionType: "AUTH_LOGIN_FAILED",
      ipAddress: req.ip,
      details: { email: String(email).slice(0, 100) },
    });
    return res.status(401).json({ error: "Credenciais inválidas." });
  }

  // Migração transparente de hash legado (salt fixo v1) para scrypt com salt aleatório
  if (isLegacyPasswordHash(user.password_hash)) {
    try {
      await repository.updateUserPasswordHash(user.id, hashPassword(password));
    } catch {
      // Nao bloqueia o login caso o upgrade de hash falhe
    }
  }

  const token = createJwtToken({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  });

  await repository.recordAuditLog({
    userId: user.id,
    actionType: "AUTH_LOGIN_SUCCESS",
    ipAddress: req.ip,
    details: { role: user.role },
  });

  return res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}));

// 3. Recebimento de Heartbeat e Telemetria do Agente Windows
router.post("/heartbeat", heartbeatLimiter, async (req, res) => {
  try {
    const agentUuid = req.headers["x-agent-uuid"] || req.body?.agent_uuid;
    const agentToken = req.headers["x-agent-token"] || req.body?.agent_token;
    const enrollmentKey =
      req.headers["x-enrollment-key"] || req.body?.enrollment_key || "";

    if (!agentUuid || !agentToken) {
      return res
        .status(401)
        .json({ error: "Identidade ou credencial do agente ausente." });
    }

    let machine = await repository.findMachineByAgentUuid(String(agentUuid));
    if (!machine) {
      const env = require("../config/env");
      if (enrollmentKey && enrollmentKey === env.agentEnrollmentKey) {
        machine = await repository.enrollNewAgentMachine({
          agentUuid: String(agentUuid),
          agentToken: String(agentToken),
          unitId: Number(req.body?.unit_id || 1),
          sectorId: Number(req.body?.sector_id || 1),
          inventory: req.body?.inventory || {},
          ipAddress: req.ip || "0.0.0.0",
        });
        await repository.recordAuditLog({
          machineId: machine.id,
          actionType: "AGENT_AUTO_ENROLLED",
          ipAddress: req.ip,
          details: { agentUuid, hostname: machine.hostname },
        });
      } else {
        return res.status(401).json({ error: "Agente não reconhecido." });
      }
    }
    if (machine.is_revoked) {
      return res
        .status(403)
        .json({ error: "Credencial do agente foi revogada pelo @security." });
    }

    const incomingHash = hashAgentToken(agentToken);
    if (
      incomingHash.length !== machine.agent_token_hash.length ||
      !crypto.timingSafeEqual(
        Buffer.from(incomingHash),
        Buffer.from(machine.agent_token_hash),
      )
    ) {
      await repository.recordAuditLog({
        machineId: machine.id,
        actionType: "AGENT_AUTH_FAILED",
        ipAddress: req.ip,
        details: { agentUuid },
      });
      return res.status(401).json({ error: "Token do agente inválido." });
    }

    const {
      agent_version,
      inventory = {},
      metrics = {},
      printers = [],
      installed_software,
      software_hash,
      logged_user: bodyLoggedUser,
      logged_user_display: bodyLoggedUserDisplay,
    } = req.body || {};

    const rawLoggedUser =
      bodyLoggedUser !== undefined ? bodyLoggedUser : metrics?.logged_user;
    const rawLoggedUserDisplay =
      bodyLoggedUserDisplay !== undefined
        ? bodyLoggedUserDisplay
        : metrics?.logged_user_display;
    const sanitizedLoggedUser = sanitizeLoggedUserInput(rawLoggedUser, 120, false);
    const sanitizedLoggedUserDisplay =
      sanitizedLoggedUser === null
        ? null
        : sanitizeLoggedUserInput(rawLoggedUserDisplay, 180, true);

    const rawTemp = metrics.temperature_c;
    const sanitizedTemp =
      rawTemp === null || rawTemp === undefined || rawTemp === "" || Number.isNaN(Number(rawTemp))
        ? 0
        : Math.min(130, Math.max(0, Number(rawTemp)));

    // Validação numérica de métricas
    const sanitizedMetrics = {
      cpu_usage_pct: Math.min(
        100,
        Math.max(0, Number(metrics.cpu_usage_pct ?? 0)),
      ),
      ram_usage_pct: Math.min(
        100,
        Math.max(0, Number(metrics.ram_usage_pct ?? 0)),
      ),
      disk_usage_pct: Math.min(
        100,
        Math.max(0, Number(metrics.disk_usage_pct ?? 0)),
      ),
      temperature_c: sanitizedTemp,
      uptime_seconds: Math.max(0, Number(metrics.uptime_seconds ?? 0)),
      idle_seconds: Math.max(0, Number(metrics.idle_seconds ?? 0)),
      spooler_running:
        metrics.spooler_running === undefined
          ? true
          : Boolean(metrics.spooler_running),
    };

    const healthThresholds = await repository.getHealthAlertThresholds();
    const evaluation = evaluateMachineHealth(sanitizedMetrics, healthThresholds);

    const updatedMachine = await repository.upsertHeartbeat({
      agentUuid: String(agentUuid),
      agentVersion: String(agent_version || "1.0.0"),
      inventory,
      metrics: sanitizedMetrics,
      healthStatus: evaluation.health_status,
      loggedUser: sanitizedLoggedUser,
      loggedUserDisplay: sanitizedLoggedUserDisplay,
    });

    // Impressoras descobertas na LAN pela estacao (Ciclo #30)
    if (Array.isArray(printers) && printers.length) {
      try {
        await repository.upsertDiscoveredPrinters(
          updatedMachine.id,
          updatedMachine.unit_id,
          printers
        );
      } catch {
        // Falha de descoberta nao invalida o heartbeat
      }
    }

    // Inventário de softwares instalados na estação (Ciclo #86 - delta hash otimizado)
    let softwareSync = { synced: false, needs_full_sync: false };
    if (Array.isArray(installed_software) || software_hash) {
      try {
        softwareSync = await repository.syncMachineInstalledSoftware(updatedMachine.id, {
          installedSoftware: installed_software,
          softwareHash: software_hash,
        });
        if (typeof softwareSync.count === "number") {
          updatedMachine.software_count = softwareSync.count;
        }
        if (softwareSync.software_hash) {
          updatedMachine.software_hash = softwareSync.software_hash;
        }
        if (softwareSync.software_updated_at) {
          updatedMachine.software_updated_at = softwareSync.software_updated_at;
        }
        if (softwareSync.needs_full_sync) {
          pendingSoftwareSyncByAgent.add(String(agentUuid));
        }
        if (softwareSync.synced) {
          socketHub.broadcastToDashboard("machine:software_updated", {
            machine_id: updatedMachine.id,
            software_count: softwareSync.count,
            software_updated_at: softwareSync.software_updated_at,
          });
        }
      } catch {
        // Falha de sincronização de software nunca invalida o heartbeat
      }
    }

    // Emite atualização imediata sanitizada para o Digital Twin 3D via Socket.io e resolve waiters manuais
    const safeUpdatedMachine = sanitizeMachine(updatedMachine);
    socketHub.broadcastToDashboard("machine:updated", safeUpdatedMachine);
    notifyLiveAgentHeartbeat(String(agentUuid), safeUpdatedMachine);

    let alertTriggered = null;
    if (evaluation.health_status === "CRITICAL") {
      const { alert, isNew } = await repository.findOrCreateActiveAlert({
        machineId: updatedMachine.id,
        severity: "CRITICAL",
        metricName: evaluation.primary_metric,
        message: evaluation.reason,
      });

      if (isNew) {
        const webhookOutcome = await triggerN8nIncidentWebhook({
          alert,
          machine: updatedMachine,
          unit: {
            id: updatedMachine.unit_id,
            code: updatedMachine.unit_code,
            name: updatedMachine.unit_name,
            unit_type: updatedMachine.unit_type,
          },
          sector: {
            id: updatedMachine.sector_id,
            name: updatedMachine.sector_name,
          },
        });

        await repository.markAlertNotified(
          alert.id,
          webhookOutcome.external_ticket_id,
        );
        alert.n8n_notified = 1;
        alert.external_ticket_id = webhookOutcome.external_ticket_id;

        socketHub.broadcastToDashboard("alert:triggered", {
          ...alert,
          hostname: updatedMachine.hostname,
          unit_name: updatedMachine.unit_name,
          sector_name: updatedMachine.sector_name,
        });
      }
      alertTriggered = alert;
    }

    // Alerta patrimonial e trilha para alterações físicas de hardware (Ciclo #93)
    const rawDiffChanges = repository.consumeLastInventoryChanges(updatedMachine.id);
    if (Array.isArray(rawDiffChanges) && rawDiffChanges.length > 0) {
      const classifiedDiff = rawDiffChanges.map(classifyInventoryChange);
      const physicalChanges = classifiedDiff.filter((c) => c.is_hardware_physical);
      if (physicalChanges.length > 0) {
        try {
          const hwSeverity = physicalChanges.some((c) => c.direction === "DOWNGRADE")
            ? "CRITICAL"
            : "WARNING";
          const hwMessage = formatHardwareChangeSummary(
            updatedMachine.hostname,
            physicalChanges,
          );
          const hwAlertRes = await repository.findOrCreateActiveAlert({
            machineId: updatedMachine.id,
            severity: hwSeverity,
            metricName: "HARDWARE_CHANGE",
            message: hwMessage,
          });
          await repository.recordAuditLog({
            machineId: updatedMachine.id,
            actionType: "HARDWARE_CHANGE_DETECTED",
            ipAddress: updatedMachine.ip_address || req.ip,
            details: {
              hostname: updatedMachine.hostname,
              severity: hwSeverity,
              summary: hwMessage,
              changes: physicalChanges.map((c) => ({
                field_name: c.field_name,
                category: c.change_category,
                direction: c.direction,
                old_value: c.old_value,
                new_value: c.new_value,
              })),
            },
          });
          socketHub.broadcastToDashboard("inventory:hardware_changed", {
            machine_id: updatedMachine.id,
            hostname: updatedMachine.hostname,
            unit_id: updatedMachine.unit_id,
            unit_name: updatedMachine.unit_name,
            sector_id: updatedMachine.sector_id,
            sector_name: updatedMachine.sector_name,
            severity: hwSeverity,
            message: hwMessage,
            changes: physicalChanges,
            changed_at: new Date().toISOString(),
          });
          if (hwAlertRes?.isNew && hwAlertRes.alert) {
            const whOut = await triggerN8nIncidentWebhook({
              alert: hwAlertRes.alert,
              machine: updatedMachine,
              unit: {
                id: updatedMachine.unit_id,
                code: updatedMachine.unit_code,
                name: updatedMachine.unit_name,
                unit_type: updatedMachine.unit_type,
              },
              sector: {
                id: updatedMachine.sector_id,
                name: updatedMachine.sector_name,
              },
            });
            await repository.markAlertNotified(
              hwAlertRes.alert.id,
              whOut.external_ticket_id,
            );
            socketHub.broadcastToDashboard("alert:triggered", {
              ...hwAlertRes.alert,
              hostname: updatedMachine.hostname,
              unit_name: updatedMachine.unit_name,
              sector_name: updatedMachine.sector_name,
            });
          }
        } catch {
          // Falha no alerta patrimonial não invalida o heartbeat
        }
      }
    }

    let inactivityAlert = null;
    try {
      const inactivityOutcome = await repository.evaluateMachineInactivityAlert(updatedMachine);
      if (inactivityOutcome.alert) {
        inactivityAlert = inactivityOutcome.alert;
        if (inactivityOutcome.isNew) {
          const webhookOutcome = await triggerN8nIncidentWebhook({
            alert: inactivityAlert,
            machine: updatedMachine,
            unit: {
              id: updatedMachine.unit_id,
              code: updatedMachine.unit_code,
              name: updatedMachine.unit_name,
              unit_type: updatedMachine.unit_type,
            },
            sector: {
              id: updatedMachine.sector_id,
              name: updatedMachine.sector_name,
            },
          });
          await repository.markAlertNotified(
            inactivityAlert.id,
            webhookOutcome.external_ticket_id,
          );
          inactivityAlert.n8n_notified = 1;
          inactivityAlert.external_ticket_id = webhookOutcome.external_ticket_id;

          socketHub.broadcastToDashboard("alert:triggered", {
            ...inactivityAlert,
            hostname: updatedMachine.hostname,
            unit_name: updatedMachine.unit_name,
            sector_name: updatedMachine.sector_name,
          });
        }
      }
    } catch {
      // Falha na avaliacao de inatividade nao invalida o heartbeat
    }

    const installerInfo = getAgentInstallerInfo();
    return res.json({
      status: "ok",
      machine_id: updatedMachine.id,
      health_status: updatedMachine.health_status,
      reason: evaluation.reason,
      alert: alertTriggered,
      inactivity_alert: inactivityAlert,
      software_sync_requested: Boolean(softwareSync?.needs_full_sync),
      latest_agent_version: installerInfo.latest_version,
      server_time: new Date().toISOString(),
    });
  } catch (err) {
    if (err && err.statusCode) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    return res.status(500).json({ error: "Falha ao processar heartbeat." });
  }
});

// 4. Listagem de Unidades de Saúde e Setores (para o Dashboard e Digital Twin)
router.get("/units", requireAuth, asyncHandler(async (req, res) => {
  const units = await repository.listUnitsWithSummary();
  res.setHeader("Cache-Control", "no-store");
  res.json({ units });
}));

async function broadcastUnitsAndRelocations(relocatedMachines = []) {
  const units = await repository.listUnitsWithSummary();
  socketHub.broadcastToDashboard("units:updated", { units });
  for (const m of relocatedMachines) {
    socketHub.broadcastToDashboard("machine:updated", m);
  }
  return units;
}

// 4.1. Criação de Nova Unidade de Saúde (TECH_N1 / ADMIN_N2)
router.post(
  "/units",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  async (req, res) => {
    try {
      const {
        name,
        code,
        unit_type = "USF",
        neighborhood = "",
        address = "",
        create_default_sectors = true,
        corporate_template = null,
      } = req.body || {};

      const unit = await repository.createUnit({
        name,
        code,
        unitType: unit_type,
        neighborhood,
        address,
        createDefaultSectors: create_default_sectors !== false,
        corporateTemplate:
          typeof corporate_template === "boolean" ? corporate_template : null,
      });

      await repository.recordAuditLog({
        userId: req.user.id,
        actionType: "UNIT_CREATED",
        ipAddress: req.ip,
        details: {
          unit_id: unit.id,
          code: unit.code,
          name: unit.name,
          unit_type: unit.unit_type,
          neighborhood: unit.neighborhood || "",
          sectors_count: (unit.sectors || []).length,
        },
      });

      const units = await broadcastUnitsAndRelocations();
      return res.status(201).json({ status: "created", unit, units });
    } catch (err) {
      return res
        .status(err.statusCode || 500)
        .json({ error: err.message || "Erro ao criar unidade de saúde." });
    }
  },
);

// 4.2. Edição de Unidade de Saúde (TECH_N1 / ADMIN_N2)
router.put(
  "/units/:id",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  async (req, res) => {
    try {
      const { name, code, unit_type, neighborhood, address } = req.body || {};
      const unit = await repository.updateUnit(req.params.id, {
        name,
        code,
        unitType: unit_type,
        neighborhood,
        address,
      });

      await repository.recordAuditLog({
        userId: req.user.id,
        actionType: "UNIT_UPDATED",
        ipAddress: req.ip,
        details: {
          unit_id: unit.id,
          code: unit.code,
          name: unit.name,
          unit_type: unit.unit_type,
          neighborhood: unit.neighborhood || "",
        },
      });

      const units = await broadcastUnitsAndRelocations();
      return res.json({ status: "updated", unit, units });
    } catch (err) {
      return res
        .status(err.statusCode || 500)
        .json({ error: err.message || "Erro ao atualizar unidade de saúde." });
    }
  },
);

// 4.3. Exclusão de Unidade de Saúde com Realocação Segura (TECH_N1 / ADMIN_N2)
router.delete(
  "/units/:id",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  async (req, res) => {
    try {
      const targetUnitId =
        req.body?.target_unit_id ?? req.query?.target_unit_id ?? undefined;
      const targetSectorId =
        req.body?.target_sector_id ?? req.query?.target_sector_id ?? undefined;

      const result = await repository.deleteUnit(req.params.id, {
        targetUnitId,
        targetSectorId,
      });

      await repository.recordAuditLog({
        userId: req.user.id,
        actionType: "UNIT_DELETED",
        ipAddress: req.ip,
        details: {
          deleted_unit_id: result.deletedId,
          deleted_name: result.deletedName,
          relocated_machines_count: result.relocatedMachinesCount,
          target_unit_id: result.targetUnitId,
        },
      });

      const units = await broadcastUnitsAndRelocations(result.relocatedMachines);
      return res.json({
        status: "deleted",
        deleted_id: result.deletedId,
        relocated_machines_count: result.relocatedMachinesCount,
        target_unit_id: result.targetUnitId,
        units,
      });
    } catch (err) {
      return res
        .status(err.statusCode || 500)
        .json({ error: err.message || "Erro ao excluir unidade de saúde." });
    }
  },
);

// 4.35. Aplicar Planta Empresarial de 2 Andares (Ciclo #67 — ADMIN_N2)
router.post(
  "/units/:unitId/apply-corporate-template",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  async (req, res) => {
    try {
      const result = await repository.applyCorporateTemplate(req.params.unitId);

      await repository.recordAuditLog({
        userId: req.user.id,
        actionType: "UNIT_CORPORATE_TEMPLATE_APPLIED",
        ipAddress: req.ip,
        details: {
          unit_id: Number(req.params.unitId),
          created_sectors: result.createdCount,
          removed_empty_sectors: result.removedEmptyCount,
          preserved_occupied_sectors: result.preservedOccupiedSectors,
        },
      });

      const units = await broadcastUnitsAndRelocations();
      return res.json({
        status: "applied",
        unit: result.unit,
        created_count: result.createdCount,
        removed_empty_count: result.removedEmptyCount,
        preserved_occupied_sectors: result.preservedOccupiedSectors,
        units,
      });
    } catch (err) {
      return res
        .status(err.statusCode || 500)
        .json({ error: err.message || "Erro ao aplicar planta empresarial de 2 andares." });
    }
  },
);

// 4.36. Reorganizar Planta em Multi-Corredores Balanceados (Ciclo #68 — ADMIN_N2)
router.post(
  "/units/:unitId/reorganize-layout",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  async (req, res) => {
    try {
      const floorLevel = req.body?.floor_level ?? null;
      const result = await repository.reorganizeUnitLayout(req.params.unitId, {
        floorLevel,
      });

      await repository.recordAuditLog({
        userId: req.user.id,
        actionType: "UNIT_LAYOUT_REORGANIZED",
        ipAddress: req.ip,
        details: {
          unit_id: Number(req.params.unitId),
          floor_level: floorLevel ? Number(floorLevel) : "ALL",
          reorganized_sectors: result.reorganizedCount,
          floors: result.floorsReorganized,
        },
      });

      const units = await broadcastUnitsAndRelocations(
        (result.relocatedMachines || []).map((m) => sanitizeMachine(m))
      );
      return res.json({
        status: "reorganized",
        unit: result.unit,
        reorganized_count: result.reorganizedCount,
        floors_reorganized: result.floorsReorganized,
        units,
      });
    } catch (err) {
      return res
        .status(err.statusCode || 500)
        .json({ error: err.message || "Erro ao reorganizar corredores da planta." });
    }
  },
);

// 4.4. Criação de Novo Setor na Unidade com Alocador Espacial 3D (TECH_N1 / ADMIN_N2)
router.post(
  "/units/:unitId/sectors",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  async (req, res) => {
    try {
      const {
        name,
        code,
        room_theme,
        floor_level,
        bounds_x,
        bounds_z,
        width_3d,
        depth_3d,
        auto_size,
      } = req.body || {};

      const sector = await repository.createSector(req.params.unitId, {
        name,
        code,
        roomTheme: room_theme,
        floorLevel: floor_level,
        boundsX: bounds_x,
        boundsZ: bounds_z,
        width3d: width_3d,
        depth3d: depth_3d,
        autoSize: auto_size === true,
      });

      await repository.recordAuditLog({
        userId: req.user.id,
        actionType: "SECTOR_CREATED",
        ipAddress: req.ip,
        details: {
          sector_id: sector.id,
          unit_id: sector.unit_id,
          code: sector.code,
          name: sector.name,
          room_theme: sector.room_theme,
          floor_level: sector.floor_level || 1,
          bounds: [sector.bounds_x, sector.bounds_z, sector.width_3d, sector.depth_3d],
        },
      });

      const units = await broadcastUnitsAndRelocations();
      return res.status(201).json({ status: "created", sector, units });
    } catch (err) {
      return res
        .status(err.statusCode || 500)
        .json({ error: err.message || "Erro ao criar setor na unidade." });
    }
  },
);

// 4.5. Edição de Setor Existente (TECH_N1 / ADMIN_N2)
router.put(
  "/sectors/:id",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  async (req, res) => {
    try {
      const {
        name,
        code,
        room_theme,
        floor_level,
        bounds_x,
        bounds_z,
        width_3d,
        depth_3d,
      } = req.body || {};

      const sector = await repository.updateSector(req.params.id, {
        name,
        code,
        roomTheme: room_theme,
        floorLevel: floor_level,
        boundsX: bounds_x,
        boundsZ: bounds_z,
        width3d: width_3d,
        depth3d: depth_3d,
      });

      const updatedMachines = await repository.listMachines({ sectorId: sector.id });

      await repository.recordAuditLog({
        userId: req.user.id,
        actionType: "SECTOR_UPDATED",
        ipAddress: req.ip,
        details: {
          sector_id: sector.id,
          unit_id: sector.unit_id,
          code: sector.code,
          name: sector.name,
          room_theme: sector.room_theme,
          floor_level: sector.floor_level || 1,
          bounds: [sector.bounds_x, sector.bounds_z, sector.width_3d, sector.depth_3d],
        },
      });

      const units = await broadcastUnitsAndRelocations(updatedMachines);
      return res.json({ status: "updated", sector, units });
    } catch (err) {
      return res
        .status(err.statusCode || 500)
        .json({ error: err.message || "Erro ao atualizar setor." });
    }
  },
);

// 4.6. Exclusão de Setor com Realocação de Máquinas (TECH_N1 / ADMIN_N2)
router.delete(
  "/sectors/:id",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  async (req, res) => {
    try {
      const targetSectorId =
        req.body?.target_sector_id ?? req.query?.target_sector_id ?? undefined;

      const result = await repository.deleteSector(req.params.id, {
        targetSectorId,
      });

      await repository.recordAuditLog({
        userId: req.user.id,
        actionType: "SECTOR_DELETED",
        ipAddress: req.ip,
        details: {
          deleted_sector_id: result.deletedId,
          unit_id: result.unitId,
          deleted_name: result.deletedName,
          relocated_machines_count: result.relocatedMachinesCount,
          target_sector_id: result.targetSectorId,
        },
      });

      const units = await broadcastUnitsAndRelocations(result.relocatedMachines);
      return res.json({
        status: "deleted",
        deleted_id: result.deletedId,
        unit_id: result.unitId,
        relocated_machines_count: result.relocatedMachinesCount,
        target_sector_id: result.targetSectorId,
        units,
      });
    } catch (err) {
      return res
        .status(err.statusCode || 500)
        .json({ error: err.message || "Erro ao excluir setor." });
    }
  },
);

// 5. Listagem de Máquinas (com coordenadas 3D e métricas atuais)
router.get("/machines", requireAuth, asyncHandler(async (req, res) => {
  const { unit_id, sector_id, status } = req.query;
  const machines = await repository.listMachines({
    unitId: unit_id,
    sectorId: sector_id,
    status,
  });
  res.json({ machines });
}));

// 6. Diagnóstico Detalhado de um Computador
router.get("/machines/:id/diagnostics", requireAuth, asyncHandler(async (req, res) => {
  const data = await repository.getMachineDiagnostics(req.params.id);
  if (!data) {
    return res.status(404).json({ error: "Computador não encontrado." });
  }
  return res.json(data);
}));

// 6.0.1. Lista de Softwares Instalados em uma Estação (Ciclo #86)
router.get("/machines/:id/software", requireAuth, asyncHandler(async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const data = await repository.listMachineInstalledSoftware(req.params.id);
  if (!data) {
    return res.status(404).json({ error: "Computador não encontrado." });
  }
  return res.json(data);
}));

// 6.0.2. Catálogo Consolidado de Softwares Instalados na Frota (Ciclo #86)
router.get("/inventory/software", requireAuth, asyncHandler(async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const { unit_id, sector_id, scope, q } = req.query;
  const data = await repository.listFleetInstalledSoftware({
    unitId: unit_id || null,
    sectorId: sector_id || null,
    scope: scope || null,
    search: q || "",
  });
  return res.json(data);
}));

// 6.1. Coleta Manual de Telemetria Sob Demanda (Botão Manual do Operador)
router.post("/machines/:id/refresh-telemetry", requireAuth, refreshLimiter, asyncHandler(async (req, res) => {
  if (req.user?.role === "DEMO") {
    return res.status(403).json({ error: "Perfil de demonstração é somente visualização e não pode acionar coleta remota." });
  }
  try {
    const machine = await repository.findMachineById(req.params.id);
    if (!machine) {
      return res.status(404).json({ error: "Computador não encontrado." });
    }

    const socketOutcome = socketHub.requestImmediateTelemetry(machine.id);
    pendingRefreshByAgent.add(machine.agent_uuid);
    pendingSoftwareSyncByAgent.add(machine.agent_uuid);

    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: machine.id,
      actionType: "MANUAL_TELEMETRY_REFRESH",
      ipAddress: req.ip,
      details: {
        hostname: machine.hostname,
        deliveredToSocket: socketOutcome.deliveredToSocket,
        queuedForNativeAgent: true,
      },
    });

    // Aguarda até 3.8s pela resposta real do Agente Windows (via WebSocket ou Poll do .exe)
    const waitMs = process.env.FORCE_NATIVE_ROUTER === "1" ? 40 : 3800;
    const liveMachine = await waitForLiveAgentHeartbeat(machine.agent_uuid, waitMs);

    if (liveMachine) {
      return res.json({
        status: "ok",
        mode: "agent_live_pull_completed",
        machine: sanitizeMachine(liveMachine),
        message: `Telemetria coletada em tempo real do agente (${liveMachine.ip_address} | CPU ${Number(liveMachine.cpu_usage_pct).toFixed(1)}% | RAM ${Number(liveMachine.ram_usage_pct).toFixed(1)}%).`,
      });
    }

    if (!socketOutcome.deliveredToSocket) {
      const updated = await repository.findMachineById(machine.id);
      return res.json({
        status: "ok",
        mode: "snapshot_refreshed",
        machine: sanitizeMachine(updated),
        message: "Solicitação enfileirada para o Agente Windows em segundo plano.",
      });
    }

    return res.json({
      status: "ok",
      mode: "agent_live_pull",
      machine_id: machine.id,
      message: "Solicitação de coleta instantânea enviada ao Agente Windows.",
    });
  } catch (err) {
    return res.status(500).json({ error: "Falha ao solicitar telemetria manual." });
  }
}));

// 7. Catálogo de Tarefas Autorizadas disponíveis para o operador
router.get("/catalog/tasks", requireAuth, (req, res) => {
  const tasks = Object.values(TASK_CATALOG).map((t) => ({
    code: t.code,
    title: t.title,
    description: t.description,
    riskLevel: t.riskLevel,
    allowedRoles: t.allowedRoles,
    permittedForCurrentUser: t.allowedRoles.includes(req.user.role),
  }));
  res.json({ tasks });
});

// 7.1 Impressoras: catalogo homologado + descobertas na LAN da estacao (Ciclo #30)
router.get("/printers", requireAuth, async (req, res) => {
  try {
    const unitId = Number(req.query.unit_id) || null;
    const machineId = Number(req.query.machine_id) || null;
    const approved = await repository.listApprovedPrinters({ unitId });
    const discovered = await repository.listDiscoveredPrinters({ machineId, unitId });

    const byIp = new Map();
    for (const p of approved) {
      byIp.set(p.ip_address, {
        id: `approved-${p.id}`,
        ip_address: p.ip_address,
        name: p.name,
        model: p.model,
        source: "APPROVED",
      });
    }
    for (const p of discovered) {
      byIp.set(p.ip_address, {
        id: `discovered-${p.id}`,
        ip_address: p.ip_address,
        name: p.name,
        model: p.model,
        source: p.source,
        machine_id: p.machine_id,
        last_seen_at: p.last_seen_at,
      });
    }

    res.json({ printers: Array.from(byIp.values()) });
  } catch {
    res.status(500).json({ error: "Falha ao listar impressoras." });
  }
});

// 8. Disparo de Tarefa Remota Homologada (Inovação C com Controles de @security)
router.post(
  "/command",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  commandLimiter,
  async (req, res) => {
    try {
      const { machine_id, task_code, parameters = {}, reason } = req.body || {};

      // Bloqueio explícito de tentativa de envio de comando/script livre (CA-05 / RN-01)
      if (req.body?.script || req.body?.powershell || req.body?.cmd) {
        await repository.recordAuditLog({
          userId: req.user.id,
          machineId: Number(machine_id) || null,
          actionType: "SECURITY_BLOCKED_ARBITRARY_COMMAND",
          ipAddress: req.ip,
          details: { attemptedKeys: Object.keys(req.body || {}) },
        });
        return res.status(403).json({
          error:
            "Operação bloqueada pelo @security: execução arbitrária de scripts PowerShell não é permitida. Utilize apenas task_code do catálogo autorizado.",
        });
      }

      if (!machine_id || !task_code) {
        return res
          .status(400)
          .json({ error: "Campos machine_id e task_code são obrigatórios." });
      }

      const taskSpec = TASK_CATALOG[String(task_code)];
      if (!taskSpec) {
        await repository.recordAuditLog({
          userId: req.user.id,
          machineId: Number(machine_id),
          actionType: "SECURITY_BLOCKED_UNKNOWN_TASK",
          ipAddress: req.ip,
          details: { task_code },
        });
        return res.status(403).json({
          error: `Tarefa '${task_code}' não consta no catálogo homologado de manutenção remota.`,
        });
      }

      // Verifica se o perfil do operador tem permissão para o nível de risco da tarefa
      if (!taskSpec.allowedRoles.includes(req.user.role)) {
        await repository.recordAuditLog({
          userId: req.user.id,
          machineId: Number(machine_id),
          actionType: "SECURITY_BLOCKED_INSUFFICIENT_ROLE",
          ipAddress: req.ip,
          details: { task_code, userRole: req.user.role },
        });
        return res.status(403).json({
          error: `A tarefa '${task_code}' (Risco: ${taskSpec.riskLevel}) exige perfil ${taskSpec.allowedRoles.join(" ou ")}.`,
        });
      }

      const paramValidation = taskSpec.validateParams(parameters);
      if (!paramValidation.valid) {
        return res.status(400).json({ error: paramValidation.error });
      }

      const machine = await repository.findMachineById(machine_id);
      if (!machine) {
        return res
          .status(404)
          .json({ error: "Computador de destino não encontrado." });
      }

      const taskId = `tsk_${crypto.randomBytes(6).toString("hex")}`;
      const issuedAt = new Date().toISOString();
      const expiresAt = new Date(Date.now() + 120 * 1000).toISOString();
      const signature = signTaskPayload({
        task_id: taskId,
        machine_id: machine.id,
        task_code: taskSpec.code,
        expires_at: expiresAt,
      });

      const taskRecord = await repository.createRemoteTask({
        taskId,
        machineId: machine.id,
        requestedByUserId: req.user.id,
        taskCode: taskSpec.code,
        parameters: paramValidation.sanitized,
        reason: String(
          reason || paramValidation.sanitized?.reason || `Execução autorizada: ${taskSpec.title}`,
        ).slice(0, 240),
        status: "DISPATCHED",
        expiresAt,
      });

      await repository.recordAuditLog({
        userId: req.user.id,
        machineId: machine.id,
        actionType: "REMOTE_TASK_DISPATCHED",
        ipAddress: req.ip,
        details: {
          task_id: taskId,
          task_code: taskSpec.code,
          task_title: taskSpec.title,
          hostname: machine.hostname,
          machine_ip: machine.ip_address || null,
          reason: taskRecord.reason,
          parameters: paramValidation.sanitized,
        },
      });

      const dispatchOutcome = socketHub.dispatchTaskToAgent(machine.id, {
        task_id: taskId,
        machine_id: machine.id,
        task_code: taskSpec.code,
        parameters: paramValidation.sanitized,
        issued_at: issuedAt,
        expires_at: expiresAt,
        signature,
      });

      // Enfileira também para o Super Agente Nativo (.exe) executar de verdade no Windows,
      // assinando com a chave individual da máquina (agent_token_hash) + TTL
      if (taskSpec.code === "SYNC_TELEMETRY_NOW") {
        pendingRefreshByAgent.add(machine.agent_uuid);
        socketHub.requestImmediateTelemetry(machine.id);
      } else if (taskSpec.code === "UPDATE_AGENT") {
        pendingUpdateByAgent.add(machine.agent_uuid);
      } else {
        const agentSignature = signTaskPayload(
          {
            task_id: taskId,
            machine_id: machine.id,
            task_code: taskSpec.code,
            expires_at: expiresAt,
          },
          machine.agent_token_hash
        );
        const agentTaskQueue = pendingTasksByAgent.get(machine.agent_uuid) || [];
        agentTaskQueue.push({
          task_id: taskId,
          machine_id: machine.id,
          task_code: taskSpec.code,
          parameters: paramValidation.sanitized,
          issued_at: issuedAt,
          expires_at: expiresAt,
          signature: agentSignature,
        });
        pendingTasksByAgent.set(machine.agent_uuid, agentTaskQueue);
      }

      if (!dispatchOutcome.deliveredToSocket) {
        if (taskSpec.code === "SYNC_TELEMETRY_NOW") {
          const waitMs = process.env.FORCE_NATIVE_ROUTER === "1" ? 30 : 6500;
          const liveMachine = await waitForLiveAgentHeartbeat(machine.agent_uuid, waitMs);
          if (liveMachine) {
            const completedLive = await repository.completeRemoteTask({
              taskId,
              status: "COMPLETED",
              exitCode: 0,
              outputSummary: `Host: ${liveMachine.hostname} | IPv4: ${liveMachine.ip_address} (${liveMachine.mac_address}) | CPU: ${Number(liveMachine.cpu_usage_pct).toFixed(1)}% | RAM: ${Number(liveMachine.ram_usage_pct).toFixed(1)}% | Disco: ${Number(liveMachine.disk_usage_pct).toFixed(1)}% | Temp: ${Number(liveMachine.temperature_c) > 0 ? `${Number(liveMachine.temperature_c).toFixed(1)}°C` : "N/D"}`,
            });
            socketHub.broadcastToDashboard("task:updated", completedLive);
            return res.status(202).json({
              task: completedLive,
              delivery_mode: "native_agent_live_executed",
            });
          }
        } else if (taskSpec.code !== "UPDATE_AGENT") {
          // Aguarda até 8.5s pelo resultado real executado pelo Agente C# (.exe) no computador
          const waitMs = process.env.FORCE_NATIVE_ROUTER === "1" ? 30 : 8500;
          const liveCompletedTask = await waitForLiveAgentTaskResult(taskId, waitMs);
          if (liveCompletedTask) {
            return res.status(202).json({
              task: liveCompletedTask,
              delivery_mode: "native_agent_live_executed",
            });
          }
        }

        // Nunca forjar COMPLETED quando o agente não respondeu em tempo real:
        // mantém status honesto DISPATCHED na fila até confirmação real ou expiração (TTL).
        socketHub.broadcastToDashboard("task:updated", taskRecord);
        return res.status(202).json({
          task: taskRecord,
          delivery_mode: "queued_for_agent",
        });
      }

      socketHub.broadcastToDashboard("task:updated", taskRecord);
      return res.status(202).json({
        task: taskRecord,
        delivery_mode: "websocket_agent",
      });
    } catch (err) {
      console.error("[RMM-API] Falha em POST /api/command:", err?.message || err);
      try {
        await repository.recordAuditLog({
          userId: req.user?.id || null,
          machineId: Number(req.body?.machine_id) || null,
          actionType: "REMOTE_TASK_DISPATCH_ERROR",
          ipAddress: req.ip,
          details: {
            task_code: String(req.body?.task_code || ""),
            error: String(err?.message || "Erro interno").slice(0, 200),
          },
        });
      } catch {
        // Nao mascare erro original
      }
      return res
        .status(500)
        .json({ error: "Erro ao despachar tarefa remota." });
    }
  },
);

// 9. Listagem de Alertas e Chamados n8n
router.get("/alerts", requireAuth, asyncHandler(async (req, res) => {
  const alerts = await repository.listAlerts(100);
  res.json({ alerts });
}));

// 9.0.1 Confirmação manual de resolução de alertas (individual e em grupo)
router.post(
  "/alerts/:id/resolve",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const resolvedBy = req.user.name || req.user.email;
    const alert = await repository.resolveAlertById(req.params.id, resolvedBy);
    if (!alert) {
      return res.status(404).json({ error: "Alerta não encontrado." });
    }
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: alert.machine_id || null,
      actionType: "ALERT_RESOLVED",
      ipAddress: req.ip,
      details: {
        alert_id: alert.id,
        metric_name: alert.metric_name,
        severity: alert.severity,
        hostname: alert.hostname,
      },
    });
    socketHub.broadcastToDashboard("alert:resolved", { alert });
    return res.json({ status: "resolved", alert });
  }),
);

router.post(
  "/alerts/resolve-group",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const resolvedBy = req.user.name || req.user.email;
    const machineId = Number(req.body?.machine_id) || null;
    const networkDeviceId = Number(req.body?.network_device_id) || null;
    const includeInactivityAck = Boolean(req.body?.include_inactivity_ack);

    if (!machineId && !networkDeviceId) {
      return res.status(400).json({ error: "Informe machine_id ou network_device_id." });
    }

    if (networkDeviceId) {
      const updatedAlerts = await repository.resolveOpenNetworkAlertsForDeviceManual(
        networkDeviceId,
        resolvedBy,
      );
      await repository.recordAuditLog({
        userId: req.user.id,
        machineId: null,
        actionType: "ALERT_GROUP_RESOLVED",
        ipAddress: req.ip,
        details: {
          network_device_id: networkDeviceId,
          resolved_count: updatedAlerts.length,
        },
      });
      for (const al of updatedAlerts) {
        socketHub.broadcastToDashboard("network:alert", { action: "resolved", alert: al });
      }
      return res.json({
        status: "resolved",
        resolved_count: updatedAlerts.length,
        alerts: updatedAlerts,
      });
    }

    const result = await repository.resolveAlertsForMachine(machineId, {
      resolvedBy,
      recordInactivityAck: includeInactivityAck,
    });
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId,
      actionType: "ALERT_GROUP_RESOLVED",
      ipAddress: req.ip,
      details: {
        machine_id: machineId,
        resolved_count: result.alerts.length,
        include_inactivity_ack: includeInactivityAck,
      },
    });
    for (const al of result.alerts) {
      socketHub.broadcastToDashboard("alert:resolved", { alert: al });
    }
    return res.json({
      status: "resolved",
      resolved_count: result.alerts.length,
      alerts: result.alerts,
    });
  }),
);

// 9.1. Histórico Consolidado de Alterações de Hardware (Ciclos #59 e #93)
router.get("/inventory/changes", requireAuth, asyncHandler(async (req, res) => {
  const machineId = Number(req.query.machine_id) || null;
  const category = String(req.query.category || "ALL").trim().toUpperCase();
  const limit = Number(req.query.limit) || 150;
  const payload = await repository.listAllInventoryChanges({
    machineId,
    category,
    limit,
    returnMeta: true,
  });
  res.setHeader("Cache-Control", "no-store");
  res.json(payload);
}));

// 10. Listagem de Trilha de Auditoria (Restrito a ADMIN_N2, filtros completos no servidor, sem cache — Ciclos #77/#80/#81)
router.get(
  "/audit-logs",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const category = String(req.query.category || "ALL").trim().toUpperCase();
    const q = String(req.query.q || "").trim().slice(0, 120);
    const machineId = req.query.machine_id ? Number(req.query.machine_id) : null;
    const userId = req.query.user_id ? Number(req.query.user_id) : null;
    const actorEmail = String(req.query.actor_email || "").trim().slice(0, 160);
    const dateFrom = String(req.query.date_from || "").trim().slice(0, 10);
    const dateTo = String(req.query.date_to || "").trim().slice(0, 10);
    const limit = Math.min(250, Math.max(1, Number(req.query.limit) || 100));
    const offset = Math.max(0, Number(req.query.offset) || 0);
    const result = await repository.queryAuditLogs({
      category,
      q,
      machineId: Number.isFinite(machineId) && machineId > 0 ? machineId : null,
      userId: Number.isFinite(userId) && userId > 0 ? userId : null,
      actorEmail,
      dateFrom,
      dateTo,
      limit,
      offset,
    });
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
    res.json(result);
  }),
);

// 10.1 Lista de operadores (ativos + historicos congelados) para filtro forense (ADMIN_N2)
router.get(
  "/audit-logs/actors",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (_req, res) => {
    const actors = await repository.listAuditActors();
    res.setHeader("Cache-Control", "no-store");
    res.json({ actors });
  }),
);

// 10.2 Verificacao criptografica da cadeia HMAC-SHA-256 de audit_logs (ADMIN_N2)
router.post(
  "/audit-logs/verify-chain",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const verification = await repository.verifyAuditChain();
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: null,
      actionType: "AUDIT_CHAIN_VERIFIED",
      ipAddress: req.ip,
      details: {
        valid: verification.valid,
        total_checked: verification.total_checked,
        legacy_unsealed_count: verification.legacy_unsealed_count,
        first_broken_id: verification.first_broken_id,
        chain_head_hash: verification.chain_head_hash,
      },
    });
    res.setHeader("Cache-Control", "no-store");
    res.json({ verification });
  }),
);

// 10.3 Exportacao forense completa em CSV pelo servidor com selo SHA-256 e auditoria (ADMIN_N2)
router.get(
  "/audit-logs/export",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const category = String(req.query.category || "ALL").trim().toUpperCase();
    const q = String(req.query.q || "").trim().slice(0, 120);
    const machineId = req.query.machine_id ? Number(req.query.machine_id) : null;
    const userId = req.query.user_id ? Number(req.query.user_id) : null;
    const actorEmail = String(req.query.actor_email || "").trim().slice(0, 160);
    const dateFrom = String(req.query.date_from || "").trim().slice(0, 10);
    const dateTo = String(req.query.date_to || "").trim().slice(0, 10);

    const [result, chainSummary] = await Promise.all([
      repository.queryAuditLogs({
        category,
        q,
        machineId: Number.isFinite(machineId) && machineId > 0 ? machineId : null,
        userId: Number.isFinite(userId) && userId > 0 ? userId : null,
        actorEmail,
        dateFrom,
        dateTo,
        limit: 10000,
        offset: 0,
        forExport: true,
      }),
      repository.verifyAuditChain(),
    ]);

    const filtersApplied = {
      category,
      q: q || null,
      machine_id: Number.isFinite(machineId) && machineId > 0 ? machineId : null,
      user_id: Number.isFinite(userId) && userId > 0 ? userId : null,
      actor_email: actorEmail || null,
      date_from: dateFrom || null,
      date_to: dateTo || null,
    };
    const filterParts = [];
    if (category !== "ALL") filterParts.push(`cat=${category}`);
    if (filtersApplied.machine_id) filterParts.push(`pc=${filtersApplied.machine_id}`);
    if (filtersApplied.user_id) filterParts.push(`user=${filtersApplied.user_id}`);
    if (filtersApplied.actor_email) filterParts.push(`actor=${filtersApplied.actor_email}`);
    if (dateFrom || dateTo) filterParts.push(`periodo=${dateFrom || "*"}..${dateTo || "*"}`);
    if (q) filterParts.push(`q=${q}`);

    const exportedBy = `${req.user?.name || "Admin N2"} (${req.user?.email || ""})`.trim();
    const { csvContent, sha256, rowCount } = buildForensicAuditCsv(result.logs || [], {
      exportedBy,
      filtersSummary: filterParts.length > 0 ? filterParts.join(", ") : "Todos",
      chainSummary,
    });

    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: filtersApplied.machine_id,
      actionType: "AUDIT_LOG_EXPORTED",
      ipAddress: req.ip,
      details: {
        format: "csv",
        row_count: rowCount,
        export_sha256: sha256,
        chain_valid: chainSummary.valid,
        filters: filtersApplied,
      },
    });

    const hostSlug =
      filtersApplied.machine_id && result.logs?.[0]?.machine_hostname
        ? `-${String(result.logs[0].machine_hostname).replace(/[^a-zA-Z0-9_-]/g, "")}`
        : "";
    const fileName = `pulso-rmm-auditoria-forense${hostSlug}-${new Date().toISOString().slice(0, 10)}.csv`;

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);
    res.setHeader("X-Export-SHA256", sha256);
    res.setHeader("Access-Control-Expose-Headers", "X-Export-SHA256, Content-Disposition");
    res.setHeader("Cache-Control", "no-store");
    return res.end(Buffer.from(csvContent, "utf8"));
  }),
);

// 10.4 Auditoria de impressao/PDF do Relatorio Forense (ADMIN_N2)
router.post(
  "/audit-logs/audit-report-print",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const machineId = body.machine_id ? Number(body.machine_id) : null;
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: Number.isFinite(machineId) && machineId > 0 ? machineId : null,
      actionType: "AUDIT_LOG_EXPORTED",
      ipAddress: req.ip,
      details: {
        format: "pdf_print",
        row_count: Math.max(0, Number(body.row_count || 0)),
        chain_head_hash: body.chain_head_hash ? String(body.chain_head_hash).slice(0, 64) : null,
        filters: body.filters && typeof body.filters === "object" ? body.filters : {},
      },
    });
    return res.json({ status: "ok" });
  }),
);

// 11. Download Autenticado e Manifesto de Versão do Instalador Executável Nativo (.exe)
router.get("/agent/version", downloadLimiter, (req, res) => {
  return res.json(getAgentInstallerInfo());
});

router.get("/agent/download", downloadLimiter, requireOperatorOrAgentAuth, asyncHandler(async (req, res) => {
  if (req.user?.role === "DEMO") {
    return res.status(403).json({
      error: "Perfil de demonstração (somente visualização) não tem permissão para baixar o instalador do agente.",
    });
  }
  const exePath = path.join(__dirname, "../../public/IpojucaRMM-Setup.exe");
  if (!fs.existsSync(exePath)) {
    return res
      .status(404)
      .json({ error: "Instalador IpojucaRMM-Setup.exe não encontrado no servidor." });
  }
  try {
    await repository.recordAuditLog({
      userId: req.user?.id || null,
      machineId: req.machine?.id || null,
      actionType: "AGENT_INSTALLER_DOWNLOADED",
      ipAddress: req.ip,
      details: {
        version: LATEST_AGENT_VERSION,
        via: req.user ? "dashboard_operator" : "agent_ota",
        hostname: req.machine?.hostname || null,
      },
    });
  } catch {
    // Nao bloqueia download se auditoria falhar
  }
  res.setHeader("Content-Type", "application/octet-stream");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="IpojucaRMM-Setup.exe"',
  );
  if (typeof res.sendFile === "function") {
    return res.sendFile(exePath);
  }
  return fs.createReadStream(exePath).pipe(res);
}));

// 11.1. Disparo de Atualização Remota do Agente (Individual ou Global em Todas as Máquinas)
router.post(
  "/machines/:id/update-agent",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const machine = await repository.findMachineById(req.params.id);
    if (!machine) {
      return res.status(404).json({ error: "Computador não encontrado." });
    }
    pendingUpdateByAgent.add(machine.agent_uuid);
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: machine.id,
      actionType: "AGENT_OTA_UPDATE_REQUESTED",
      ipAddress: req.ip,
      details: { targetVersion: LATEST_AGENT_VERSION, hostname: machine.hostname },
    });
    return res.json({
      status: "ok",
      target_version: LATEST_AGENT_VERSION,
      machine_id: machine.id,
      message: `Ordem de atualização silenciosa (${LATEST_AGENT_VERSION}) enviada para ${machine.hostname}. A estação será atualizada em segundo plano.`,
    });
  }),
);

router.post(
  "/agent/update-all",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const machines = await repository.listMachines({});
    for (const m of machines) {
      if (m.agent_uuid) {
        pendingUpdateByAgent.add(m.agent_uuid);
      }
    }
    await repository.recordAuditLog({
      userId: req.user.id,
      actionType: "AGENT_OTA_UPDATE_ALL_REQUESTED",
      ipAddress: req.ip,
      details: { targetVersion: LATEST_AGENT_VERSION, count: machines.length },
    });
    return res.json({
      status: "ok",
      target_version: LATEST_AGENT_VERSION,
      queued_machines: machines.length,
      message: `Atualização silenciosa (${LATEST_AGENT_VERSION}) enfileirada em segundo plano para todas as ${machines.length} máquina(s) cadastradas.`,
    });
  }),
);

function compareAgentSemVer(a, b) {
  const parse = (raw) => {
    const m = String(raw || "").trim().match(/^v?(\d+)\.(\d+)(?:\.(\d+))?/);
    if (!m) return null;
    return [Number(m[1]), Number(m[2]), Number(m[3] || 0)];
  };
  const va = parse(a);
  const vb = parse(b);
  if (!va || !vb) return 0;
  for (let i = 0; i < 3; i += 1) {
    if (va[i] !== vb[i]) return va[i] - vb[i];
  }
  return 0;
}

// 12. Poll de Comandos e Mensagens Autenticado para o Super Agente Nativo (.exe)
router.get("/agent/pending", agentPendingLimiter, requireAgentAuth, asyncHandler(async (req, res) => {
  const machine = req.machine;
  const agentUuid = machine.agent_uuid;
  const currentAgentVersion = String(
    req.headers["x-agent-version"] || req.query.agent_version || "",
  ).trim();
  const rawIdleSeconds =
    req.headers["x-agent-idle-seconds"] ?? req.query.idle_seconds ?? null;
  const currentIpAddress = String(
    req.headers["x-agent-ip"] || req.query.ip_address || "",
  ).trim();
  const rawCpuPct =
    req.headers["x-agent-cpu-pct"] ?? req.query.cpu_usage_pct ?? null;
  const rawLoggedUser =
    req.headers["x-agent-logged-user"] !== undefined
      ? req.headers["x-agent-logged-user"]
      : req.query.logged_user;
  const rawLoggedUserDisplay =
    req.headers["x-agent-logged-user-display"] !== undefined
      ? req.headers["x-agent-logged-user-display"]
      : req.query.logged_user_display;
  const parsedLoggedUser = sanitizeLoggedUserInput(rawLoggedUser, 120, false);
  const parsedLoggedUserDisplay =
    parsedLoggedUser === null
      ? null
      : sanitizeLoggedUserInput(rawLoggedUserDisplay, 180, true);

  // Atualiza presença leve, IPv4 real, CPU ao vivo, usuário logado e ociosidade em tempo real do agente (com throttle no MySQL)
  try {
    const reactivatedMachine = await repository.touchAgentPresence(
      agentUuid,
      currentAgentVersion,
      rawIdleSeconds,
      currentIpAddress,
      rawCpuPct,
      parsedLoggedUser,
      parsedLoggedUserDisplay,
      machine
    );
    if (reactivatedMachine) {
      socketHub.broadcastToDashboard("machine:updated", reactivatedMachine);
    }
    const presenceTarget = reactivatedMachine || {
      ...machine,
      idle_seconds:
        rawIdleSeconds !== null && rawIdleSeconds !== "" && !Number.isNaN(Number(rawIdleSeconds))
          ? Math.max(0, Math.round(Number(rawIdleSeconds)))
          : Number(machine.idle_seconds || 0),
    };
    const inactRes = await repository.evaluateMachineInactivityAlert(presenceTarget);
    if (inactRes.isNew && inactRes.alert) {
      const fullMachine = reactivatedMachine || (await repository.findMachineById(machine.id)) || machine;
      const webhookOutcome = await triggerN8nIncidentWebhook({
        alert: inactRes.alert,
        machine: fullMachine,
        unit: {
          id: fullMachine.unit_id,
          code: fullMachine.unit_code,
          name: fullMachine.unit_name,
          unit_type: fullMachine.unit_type,
        },
        sector: {
          id: fullMachine.sector_id,
          name: fullMachine.sector_name,
        },
      });
      await repository.markAlertNotified(inactRes.alert.id, webhookOutcome.external_ticket_id);
      inactRes.alert.n8n_notified = 1;
      inactRes.alert.external_ticket_id = webhookOutcome.external_ticket_id;
      socketHub.broadcastToDashboard("alert:triggered", {
        ...inactRes.alert,
        hostname: fullMachine.hostname,
        unit_name: fullMachine.unit_name,
        sector_name: fullMachine.sector_name,
      });
    }
  } catch {
    // Ignora falha silenciosa
  }

  const refreshRequested = pendingRefreshByAgent.has(agentUuid);
  if (refreshRequested) {
    pendingRefreshByAgent.delete(agentUuid);
  }

  const softwareSyncRequested = pendingSoftwareSyncByAgent.has(agentUuid);
  if (softwareSyncRequested) {
    pendingSoftwareSyncByAgent.delete(agentUuid);
  }

  const updateRequested = pendingUpdateByAgent.has(agentUuid);
  if (updateRequested) {
    pendingUpdateByAgent.delete(agentUuid);
  }

  const installerInfo = getAgentInstallerInfo();
  const autoUpdateAvailable =
    Boolean(currentAgentVersion) &&
    compareAgentSemVer(currentAgentVersion, installerInfo.latest_version) < 0;

  const queuedMsgs = await repository.consumePendingAgentMessages(agentUuid);
  if (queuedMsgs.length > 0) {
    socketHub.broadcastToDashboard("agent:messages_delivered", {
      machine_id: req.machine.id,
      message_ids: queuedMsgs.map((m) => Number(m.id)),
      delivered_at: new Date().toISOString(),
    });
  }

  const nowMs = Date.now();
  const rawTasks = pendingTasksByAgent.get(agentUuid) || [];
  if (rawTasks.length > 0) {
    pendingTasksByAgent.set(agentUuid, []);
  }
  const queuedTasks = rawTasks.filter(
    (t) => !t.expires_at || new Date(t.expires_at).getTime() >= nowMs
  );

  let policyHash = null;
  try {
    policyHash = await repository.getEffectivePolicyHashForMachine(machine);
  } catch {
    // Nunca interrompe polling se cálculo de política falhar
  }

  let remoteConfigHash = null;
  let remoteRotateRequested = false;
  let remoteNotice = null;
  let activeRemoteRecording = null;
  try {
    const [remoteCfg, rotateReq, activeSession] = await Promise.all([
      repository.getRemoteAccessConfig(),
      repository.isMachineRemoteRotateRequested(machine.id),
      repository.getActiveRemoteSessionForMachine(machine.id),
    ]);
    remoteConfigHash = remoteCfg?.config_hash || null;
    remoteRotateRequested = Boolean(rotateReq);
    if (pendingRemoteNoticeByAgent.has(agentUuid)) {
      remoteNotice = pendingRemoteNoticeByAgent.get(agentUuid);
      pendingRemoteNoticeByAgent.delete(agentUuid);
    }
    if (activeSession && Number(remoteCfg?.recording_enabled ?? 1) === 1) {
      activeRemoteRecording = {
        session_uuid: activeSession.session_uuid,
        operator_name: activeSession.user_name || "Operador TI",
        fps: Number(remoteCfg.recording_fps || 8),
        jpeg_quality: Number(remoteCfg.recording_quality || 55),
        max_width: Number(remoteCfg.recording_max_width || 1280),
        show_banner: Boolean(Number(remoteCfg.recording_show_banner ?? 1)),
        capture_windows: true,
      };
    }
  } catch {
    // Nunca interrompe polling se cálculo remoto falhar
  }

  let networkProbeJobs = [];
  let networkDiscoveryJob = null;
  try {
    const probeBundle = await repository.getDueNetworkProbeJobsForMachine(machine);
    networkProbeJobs = probeBundle?.due_devices || [];
    networkDiscoveryJob = probeBundle?.discovery_job || null;
  } catch {
    // Nunca interrompe polling se cálculo de sonda falhar
  }

  let powerScheduleHash = "none";
  let powerSchedule = null;
  try {
    const effPower = await repository.getEffectivePowerScheduleForMachine(machine);
    powerScheduleHash = effPower?.schedule_hash || "none";
    powerSchedule = effPower?.active ? effPower.schedule : null;
  } catch {
    // Nunca interrompe polling se cálculo de agenda de desligamento falhar
  }

  return res.json({
    refresh_requested: refreshRequested,
    software_sync_requested: softwareSyncRequested,
    update_requested: updateRequested || autoUpdateAvailable,
    latest_version: installerInfo.latest_version,
    download_path: installerInfo.download_path,
    sha256: installerInfo.sha256,
    policy_hash: policyHash,
    remote_config_hash: remoteConfigHash,
    remote_rotate_requested: remoteRotateRequested,
    remote_notice: remoteNotice,
    active_remote_recording: activeRemoteRecording,
    network_probe_jobs: networkProbeJobs,
    network_discovery_job: networkDiscoveryJob,
    power_schedule_hash: powerScheduleHash,
    power_schedule: powerSchedule,
    tasks: queuedTasks,
    messages: queuedMsgs,
    server_time: new Date().toISOString(),
  });
}));

// 12.05. Recebimento Autenticado do Resultado Real de Tarefa Executada pelo Agente (.exe)
router.post("/agent/task-result", requireAgentAuth, asyncHandler(async (req, res) => {
  const { task_id, status = "COMPLETED", exit_code = 0, output_summary = "" } = req.body || {};
  if (!task_id) {
    return res.status(400).json({ error: "task_id obrigatório." });
  }

  const existingTask = await repository.findRemoteTaskById(String(task_id));
  if (!existingTask) {
    return res.status(404).json({ error: "Tarefa remota não encontrada." });
  }
  if (Number(existingTask.machine_id) !== Number(req.machine.id)) {
    await repository.recordAuditLog({
      machineId: req.machine.id,
      actionType: "SECURITY_BLOCKED_TASK_RESULT_SPOOF",
      ipAddress: req.ip,
      details: {
        task_id: String(task_id),
        ownerMachineId: existingTask.machine_id,
      },
    });
    return res.status(403).json({
      error: "Acesso negado: tarefa pertence a outro equipamento.",
    });
  }

  const validStatus = status === "FAILED" ? "FAILED" : "COMPLETED";
  const cleanSummary = String(output_summary || "Executado pelo Agente Windows.").slice(0, 1000);
  const completedTask = await repository.completeRemoteTask({
    taskId: String(task_id),
    status: validStatus,
    exitCode: Number(exit_code || 0),
    outputSummary: cleanSummary,
  });

  const taskSpecMeta = TASK_CATALOG[String(existingTask.task_code || "")];
  await repository.recordAuditLog({
    userId: existingTask.requested_by_user_id || null,
    machineId: req.machine.id,
    actionType: "REMOTE_TASK_RESULT",
    ipAddress: req.ip,
    details: {
      task_id: String(task_id),
      task_code: existingTask.task_code || null,
      task_title: taskSpecMeta?.title || existingTask.task_code || null,
      hostname: req.machine.hostname,
      machine_ip: req.machine.ip_address || null,
      status: validStatus,
      exit_code: Number(exit_code || 0),
      output_summary: cleanSummary.slice(0, 300),
    },
  });

  if (completedTask) {
    socketHub.broadcastToDashboard("task:updated", completedTask);
    notifyLiveAgentTaskResult(String(task_id), completedTask);
  }
  return res.json({ status: "ok", task: completedTask });
}));

// 12.06. Alocação de Unidade de Saúde e Setor da Máquina pelo Painel
router.post(
  "/machines/:id/location",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const machineId = Number(req.params.id);
    const { unit_id, sector_id } = req.body || {};
    if (!unit_id || !sector_id) {
      return res.status(400).json({ error: "unit_id e sector_id são obrigatórios." });
    }
    const before = await repository.findMachineById(machineId);
    const updated = await repository.updateMachineLocation(machineId, {
      unitId: Number(unit_id),
      sectorId: Number(sector_id),
    });
    if (!updated) {
      return res.status(404).json({ error: "Máquina ou setor não encontrado." });
    }
    const resolveNames = async (rec) => {
      if (!rec) return { unitName: null, sectorName: null };
      let unitName = rec.unit_name || null;
      let sectorName = rec.sector_name || null;
      if (!unitName && rec.unit_id) {
        const u = await repository.findUnitById(rec.unit_id).catch(() => null);
        unitName = u?.name || null;
      }
      if (!sectorName && rec.sector_id) {
        const s = await repository.findSectorById(rec.sector_id).catch(() => null);
        sectorName = s?.name || null;
      }
      return { unitName, sectorName };
    };
    const [fromNames, toNames] = await Promise.all([
      resolveNames(before),
      resolveNames(updated),
    ]);
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: updated.id,
      actionType: "MACHINE_RELOCATED",
      ipAddress: req.ip,
      details: {
        hostname: updated.hostname,
        from_unit_id: before?.unit_id ?? null,
        from_unit_name: fromNames.unitName,
        from_sector_id: before?.sector_id ?? null,
        from_sector_name: fromNames.sectorName,
        unit_id: updated.unit_id,
        unit_name: toNames.unitName,
        sector_id: updated.sector_id,
        sector_name: toNames.sectorName,
      },
    });
    const safeUpdated = sanitizeMachine(updated);
    socketHub.broadcastToDashboard("machine:updated", safeUpdated);
    return res.json({ status: "ok", machine: safeUpdated });
  }),
);

// 12.07. Revogação / Reativação de Credencial de Agente Comprometido (@security S-07, restrito a ADMIN_N2)
router.post(
  "/machines/:id/revoke",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const machineId = Number(req.params.id);
    const revokeFlag = req.body?.revoked !== false;
    const updated = await repository.setMachineRevoked(machineId, revokeFlag);
    if (!updated) {
      return res.status(404).json({ error: "Computador não encontrado." });
    }
    if (revokeFlag) {
      socketHub.disconnectAgentByMachineId(machineId);
      pendingTasksByAgent.delete(updated.agent_uuid);
    }
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: updated.id,
      actionType: revokeFlag ? "AGENT_REVOKED" : "AGENT_UNREVOKED",
      ipAddress: req.ip,
      details: {
        hostname: updated.hostname,
        agent_uuid: updated.agent_uuid,
        reason: String(req.body?.reason || "").slice(0, 200),
      },
    });
    const safeUpdated = sanitizeMachine(updated);
    socketHub.broadcastToDashboard("machine:updated", safeUpdated);
    return res.json({
      status: revokeFlag ? "revoked" : "active",
      machine: safeUpdated,
    });
  }),
);

// 12.1. Desconexão Imediata Autenticada do Agente (Quando encerra ou desliga o PC)
router.post("/agent/disconnect", requireAgentAuth, asyncHandler(async (req, res) => {
  const offlineMachine = await repository.markMachineOfflineById(req.machine.id);
  if (offlineMachine) {
    socketHub.broadcastToDashboard("machine:updated", offlineMachine);
  }
  await repository.recordAuditLog({
    machineId: req.machine.id,
    actionType: "AGENT_DISCONNECTED",
    ipAddress: req.ip,
    details: { agent_uuid: req.machine.agent_uuid },
  });
  return res.json({ status: "offline", agent_uuid: req.machine.agent_uuid });
}));

// 12.2. Exclusão de Máquina Cadastrada (Padrão reversível para Revogados; definitiva restrita a ADMIN_N2 com ?permanent=true)
router.delete(
  "/machines/:id",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const machineId = Number(req.params.id);
    const permanent =
      String(req.query?.permanent ?? req.body?.permanent ?? "").toLowerCase() === "true" ||
      req.body?.permanent === true;

    if (permanent) {
      if (req.user.role !== "ADMIN_N2") {
        return res.status(403).json({
          error: "Exclusão definitiva de estação é restrita a administradores (Admin N2).",
        });
      }
      const existing = await repository.findMachineById(machineId);
      const removed = await repository.deleteMachineById(machineId);
      if (!removed) {
        return res.status(404).json({ error: "Computador não encontrado." });
      }
      await repository.recordAuditLog({
        userId: req.user.id,
        machineId,
        actionType: "MACHINE_DELETED",
        ipAddress: req.ip,
        details: {
          hostname: existing?.hostname || null,
          agent_uuid: existing?.agent_uuid || null,
          permanent: true,
        },
      });
      socketHub.broadcastToDashboard("machine:deleted", { id: machineId });
      return res.json({ status: "deleted", permanent: true, id: machineId });
    }

    const existing = await repository.findMachineById(machineId);
    if (!existing) {
      return res.status(404).json({ error: "Computador não encontrado." });
    }

    const updated = await repository.setMachineRevoked(machineId, true);
    if (!updated) {
      return res.status(404).json({ error: "Computador não encontrado." });
    }

    socketHub.disconnectAgentByMachineId(machineId);
    pendingTasksByAgent.delete(updated.agent_uuid);

    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: updated.id,
      actionType: "MACHINE_REMOVED_TO_REVOKED",
      ipAddress: req.ip,
      details: {
        hostname: updated.hostname,
        agent_uuid: updated.agent_uuid,
        reason: String(
          req.body?.reason || "Removida do painel (enviada para Revogados)",
        ).slice(0, 200),
      },
    });

    const safeUpdated = sanitizeMachine(updated);
    socketHub.broadcastToDashboard("machine:updated", safeUpdated);
    return res.json({
      status: "revoked",
      permanent: false,
      id: machineId,
      machine: safeUpdated,
    });
  }),
);

// 13. Canal Super Agente Cliente -> Servidor (Autenticado)
router.post("/agent/message", agentMessageLimiter, requireAgentAuth, asyncHandler(async (req, res) => {
  const messageText = String(req.body?.message || "").trim().slice(0, 500);
  const sender = String(req.body?.sender || req.machine.hostname || req.machine.agent_uuid)
    .trim()
    .slice(0, 80);

  if (!messageText) {
    return res.status(400).json({ error: "message é obrigatório." });
  }

  const entry = await repository.createMachineMessage({
    machineId: req.machine.id,
    agentUuid: req.machine.agent_uuid,
    direction: "CLIENT_TO_SERVER",
    sender,
    message: messageText,
    deliveredToAgent: true,
  });

  await repository.recordAuditLog({
    machineId: req.machine.id,
    actionType: "AGENT_MESSAGE_RECEIVED",
    ipAddress: req.ip,
    details: {
      message_id: entry.id,
      sender,
      length: messageText.length,
    },
  });

  socketHub.broadcastToDashboard("agent:message", entry);
  return res.json({ status: "ok", message: entry });
}));

// 14. Central Unificada de Mensagens (Inbox da TI — Ciclo #66)
router.get("/messages/inbox", requireAuth, asyncHandler(async (req, res) => {
  const filter = String(req.query?.filter || "ALL").toUpperCase();
  const safeFilter = ["ALL", "PENDING", "ANSWERED"].includes(filter) ? filter : "ALL";
  const sort = String(req.query?.sort || "RECENT").toUpperCase();
  const safeSort = ["RECENT", "OLDEST_PENDING"].includes(sort) ? sort : "RECENT";
  const unitId = req.query?.unit_id ? Number(req.query.unit_id) : null;
  const neighborhood = String(req.query?.neighborhood || "").trim().slice(0, 80);
  const q = String(req.query?.q || "").trim().slice(0, 80);
  const limit = Math.min(200, Math.max(1, Number(req.query?.limit) || 100));

  const payload = await repository.listMessageConversations({
    filter: safeFilter,
    unitId: Number.isFinite(unitId) && unitId > 0 ? unitId : null,
    neighborhood,
    q,
    sort: safeSort,
    limit,
  });
  return res.json(payload);
}));

// 14.1 Canal Super Agente Servidor -> Cliente (Histórico persistido e envio restrito a TECH_N1/ADMIN_N2)
router.get("/machines/:id/messages", requireAuth, asyncHandler(async (req, res) => {
  const machineId = Number(req.params.id);
  const messages = await repository.listMachineMessages(machineId, 100);
  return res.json({ messages });
}));

router.post(
  "/machines/:id/messages",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const machine = await repository.findMachineById(req.params.id);
    if (!machine) {
      return res.status(404).json({ error: "Computador não encontrado." });
    }
    const messageText = String(req.body?.message || "").trim().slice(0, 500);
    if (!messageText) {
      return res.status(400).json({ error: "Mensagem vazia." });
    }

    const entry = await repository.createMachineMessage({
      machineId: machine.id,
      agentUuid: machine.agent_uuid,
      direction: "SERVER_TO_CLIENT",
      sender: req.user?.name || "Central TI",
      message: messageText,
      deliveredToAgent: false,
      readByUserId: req.user?.id || null,
    });

    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: machine.id,
      actionType: "AGENT_MESSAGE_SENT",
      ipAddress: req.ip,
      details: { message_id: entry.id, length: messageText.length },
    });

    socketHub.broadcastToDashboard("agent:message", entry);
    return res.json({ status: "ok", message: entry });
  }),
);

// 14.2 Marcar conversa como atendida/lida sem necessidade de enviar nova resposta (Ciclo #66)
router.post(
  "/machines/:id/messages/ack",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const machine = await repository.findMachineById(req.params.id);
    if (!machine) {
      return res.status(404).json({ error: "Computador não encontrado." });
    }

    const ackResult = await repository.acknowledgeMachineMessages(machine.id, req.user.id);

    const eventPayload = {
      ...ackResult,
      read_by_name: req.user?.name || "Central TI",
    };

    if (ackResult.acknowledged_count > 0) {
      await repository.recordAuditLog({
        userId: req.user.id,
        machineId: machine.id,
        actionType: "AGENT_MESSAGES_ACKNOWLEDGED",
        ipAddress: req.ip,
        details: {
          acknowledged_count: ackResult.acknowledged_count,
          last_message_id: ackResult.last_message_id,
        },
      });
      socketHub.broadcastToDashboard("agent:messages_ack", eventPayload);
    }

    return res.json({ status: "ok", ...eventPayload });
  }),
);

// =========================================================================
// 15. Políticas Centralizadas de Bloqueio de Sites e Programas (Ciclo #70)
// =========================================================================

// 15.1 Catálogo dinâmico de categorias, apps sugeridos e proteções do sistema (Ciclo #70.2)
router.get(
  "/policies/catalog",
  requireAuth,
  asyncHandler(async (_req, res) => {
    const catalog = await repository.getDynamicPolicyCatalog();
    return res.json(catalog);
  }),
);

// 15.1.1 Criar categoria personalizada de sites (ADMIN_N2)
router.post(
  "/policies/categories",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const created = await repository.createPolicyCategory(req.body || {}, req.user.id);
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: null,
      actionType: "ENDPOINT_CATEGORY_CREATED",
      ipAddress: req.ip,
      details: {
        category_key: created.key,
        label: created.label,
        domains_count: created.domains.length,
      },
    });
    const [catalog, overview] = await Promise.all([
      repository.getDynamicPolicyCatalog(),
      repository.getFleetPoliciesOverview(),
    ]);
    socketHub.broadcastToDashboard("policies:updated", overview);
    return res.status(201).json({ category: created, catalog, overview });
  }),
);

// 15.1.2 Editar nome, descrição e lista de domínios de uma categoria (ADMIN_N2)
router.put(
  "/policies/categories/:key",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const updated = await repository.updatePolicyCategory(req.params.key, req.body || {}, req.user.id);
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: null,
      actionType: "ENDPOINT_CATEGORY_UPDATED",
      ipAddress: req.ip,
      details: {
        category_key: updated.key,
        label: updated.label,
        domains_count: updated.domains.length,
      },
    });
    const [catalog, overview] = await Promise.all([
      repository.getDynamicPolicyCatalog(),
      repository.getFleetPoliciesOverview(),
    ]);
    socketHub.broadcastToDashboard("policies:updated", overview);
    return res.json({ category: updated, catalog, overview });
  }),
);

// 15.1.3 Restaurar categoria de fábrica para os domínios padrão (ADMIN_N2)
router.post(
  "/policies/categories/:key/reset",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const restored = await repository.resetPolicyCategory(req.params.key, req.user.id);
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: null,
      actionType: "ENDPOINT_CATEGORY_RESET",
      ipAddress: req.ip,
      details: {
        category_key: restored.key,
        domains_count: restored.domains.length,
      },
    });
    const [catalog, overview] = await Promise.all([
      repository.getDynamicPolicyCatalog(),
      repository.getFleetPoliciesOverview(),
    ]);
    socketHub.broadcastToDashboard("policies:updated", overview);
    return res.json({ category: restored, catalog, overview });
  }),
);

// 15.1.4 Excluir categoria personalizada sem uso (ADMIN_N2)
router.delete(
  "/policies/categories/:key",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const deleted = await repository.deletePolicyCategory(req.params.key);
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: null,
      actionType: "ENDPOINT_CATEGORY_DELETED",
      ipAddress: req.ip,
      details: {
        category_key: deleted.key,
        label: deleted.label,
      },
    });
    const [catalog, overview] = await Promise.all([
      repository.getDynamicPolicyCatalog(),
      repository.getFleetPoliciesOverview(),
    ]);
    socketHub.broadcastToDashboard("policies:updated", overview);
    return res.json({ status: "ok", deleted_key: deleted.key, catalog, overview });
  }),
);

// 15.2 Listar políticas e conformidade geral da frota
router.get(
  "/policies",
  requireAuth,
  asyncHandler(async (_req, res) => {
    const overview = await repository.getFleetPoliciesOverview();
    return res.json(overview);
  }),
);

// 15.3 Criar política de bloqueio (ADMIN_N2 apenas)
router.post(
  "/policies",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const created = await repository.createEndpointPolicy(req.body || {}, req.user.id);
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: created.scope_type === "MACHINE" ? created.scope_id : null,
      actionType: "ENDPOINT_POLICY_CREATED",
      ipAddress: req.ip,
      details: {
        policy_id: created.id,
        name: created.name,
        scope_type: created.scope_type,
        scope_id: created.scope_id,
        categories_count: created.block_categories.length,
        blocked_domains_count: created.blocked_domains.length,
        allowed_domains_count: created.allowed_domains.length,
        blocked_apps_count: created.blocked_apps.length,
        allowed_apps_count: created.allowed_apps.length,
      },
    });
    const overview = await repository.getFleetPoliciesOverview();
    socketHub.broadcastToDashboard("policies:updated", overview);
    return res.status(201).json({ policy: created, overview });
  }),
);

// 15.4 Atualizar política existente (ADMIN_N2 apenas)
router.put(
  "/policies/:id",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const updated = await repository.updateEndpointPolicy(req.params.id, req.body || {}, req.user.id);
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: updated.scope_type === "MACHINE" ? updated.scope_id : null,
      actionType: "ENDPOINT_POLICY_UPDATED",
      ipAddress: req.ip,
      details: {
        policy_id: updated.id,
        name: updated.name,
        scope_type: updated.scope_type,
        scope_id: updated.scope_id,
        is_enabled: updated.is_enabled,
        categories_count: updated.block_categories.length,
        blocked_domains_count: updated.blocked_domains.length,
        allowed_domains_count: updated.allowed_domains.length,
        blocked_apps_count: updated.blocked_apps.length,
      },
    });
    const overview = await repository.getFleetPoliciesOverview();
    socketHub.broadcastToDashboard("policies:updated", overview);
    return res.json({ policy: updated, overview });
  }),
);

// 15.5 Excluir política de bloqueio (ADMIN_N2 apenas — agentes revertem automaticamente)
router.delete(
  "/policies/:id",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const deleted = await repository.deleteEndpointPolicy(req.params.id);
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: deleted.scope_type === "MACHINE" ? deleted.scope_id : null,
      actionType: "ENDPOINT_POLICY_DELETED",
      ipAddress: req.ip,
      details: {
        policy_id: deleted.id,
        name: deleted.name,
        scope_type: deleted.scope_type,
        scope_id: deleted.scope_id,
      },
    });
    const overview = await repository.getFleetPoliciesOverview();
    socketHub.broadcastToDashboard("policies:updated", overview);
    return res.json({ status: "ok", deleted_id: deleted.id, overview });
  }),
);

// 15.6 Política efetiva consolidada de uma estação específica (para DiagnosticDrawer)
router.get(
  "/machines/:id/effective-policy",
  requireAuth,
  asyncHandler(async (req, res) => {
    const effective = await repository.getEffectivePolicyForMachine(req.params.id);
    if (!effective) {
      return res.status(404).json({ error: "Computador não encontrado." });
    }
    return res.json(effective);
  }),
);

// 15.7 Agente Windows busca sua política efetiva compilada (autenticado por X-Agent-Uuid + X-Agent-Token)
router.get(
  "/agent/policy",
  agentPendingLimiter,
  requireAgentAuth,
  asyncHandler(async (req, res) => {
    const effective = await repository.getEffectivePolicyForMachine(req.machine);
    if (!effective) {
      return res.status(404).json({ error: "Estação não encontrada." });
    }
    return res.json({
      machine_id: effective.machine_id,
      policy_hash: effective.policy_hash,
      has_active_restrictions: effective.has_active_restrictions,
      blocked_domains: effective.blocked_domains,
      allowed_domains: effective.allowed_domains,
      blocked_apps: effective.blocked_apps,
      enforce_browser_policies: effective.enforce_browser_policies,
      enforce_hosts_file: effective.enforce_hosts_file,
      enforce_process_guard: effective.enforce_process_guard,
      server_time: new Date().toISOString(),
    });
  }),
);

// 15.8 Agente Windows confirma aplicação da política e reporta tentativas bloqueadas
router.post(
  "/agent/policy-ack",
  agentPendingLimiter,
  requireAgentAuth,
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const statusRow = await repository.upsertMachinePolicyAck(req.machine.id, body);
    const effective = await repository.getEffectivePolicyForMachine(req.machine);

    const blockedEvents = Array.isArray(body.blocked_events)
      ? body.blocked_events.filter(Boolean).slice(0, 10)
      : [];
    if (blockedEvents.length > 0) {
      await repository.recordAuditLog({
        userId: null,
        machineId: req.machine.id,
        actionType: "ENDPOINT_POLICY_ENFORCED",
        ipAddress: req.ip,
        details: {
          hostname: req.machine.hostname,
          events: blockedEvents,
          applied_policy_hash: statusRow?.applied_policy_hash || null,
        },
      });
    }

    socketHub.broadcastToDashboard("policy:machine_synced", {
      machine_id: req.machine.id,
      hostname: req.machine.hostname,
      policy_hash: effective?.policy_hash || null,
      sync: effective?.sync || null,
      blocked_domains_count: effective?.blocked_domains?.length || 0,
      blocked_apps_count: effective?.blocked_apps?.length || 0,
    });

    return res.json({
      status: "ok",
      sync: effective?.sync || statusRow,
    });
  }),
);

// =========================================================================
// 16. Acesso Remoto Desassistido RustDesk Self-Hosted (Ciclo #71)
// =========================================================================

// 16.1 Visão geral da configuração e prontidão da frota
router.get(
  "/remote/config",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (req.user?.role === "DEMO") {
      return res.status(403).json({
        error: "Perfil de demonstração não tem permissão para visualizar configurações do servidor remoto.",
      });
    }
    const overview = await repository.getRemoteAccessOverview();
    return res.json(overview);
  }),
);

// 16.2 Atualizar configuração do servidor RustDesk Self-Hosted (ADMIN_N2 apenas)
router.put(
  "/remote/config",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const previousCfg = await repository.getRemoteAccessConfig();
    const updated = await repository.updateRemoteAccessConfig(req.body || {}, req.user.id);
    const weakenedChanges = detectRemotePolicyWeakening(previousCfg, updated);

    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: null,
      actionType: "REMOTE_CONFIG_UPDATED",
      ipAddress: req.ip,
      details: {
        is_enabled: updated.is_enabled,
        server_host: updated.server_host,
        relay_host: updated.relay_host,
        auto_install_client: updated.auto_install_client,
        default_access_mode: updated.default_access_mode,
        rotate_password_after_session: updated.rotate_password_after_session,
        recording_enabled: updated.recording_enabled,
        recording_fps: updated.recording_fps,
        recording_retention_days: updated.recording_retention_days,
        recording_max_storage_mb: updated.recording_max_storage_mb,
        recording_show_banner: updated.recording_show_banner,
        require_session_reason: updated.require_session_reason,
      },
    });

    if (weakenedChanges.length > 0) {
      const diffSummary = weakenedChanges
        .map((c) => `${c.label}: ${c.before} → ${c.after}`)
        .join(" | ");
      await repository.recordAuditLog({
        userId: req.user.id,
        machineId: null,
        actionType: "SECURITY_RECORDING_POLICY_WEAKENED",
        ipAddress: req.ip,
        details: {
          severity: "CRITICAL",
          operator_name: req.user?.name || req.user?.email || "Admin N2",
          changes: weakenedChanges,
          summary: diffSummary,
        },
      });
      // Alerta best-effort para n8n/WhatsApp sem bloquear resposta HTTP
      triggerN8nIncidentWebhook({
        eventType: "SECURITY_POLICY_WEAKENED",
        severity: "CRITICAL",
        machine: { id: 0, hostname: "SERVIDOR-AUDITORIA", unit_name: "Governança TI", sector_name: "Segurança" },
        alert: {
          id: `sec-weak-${Date.now()}`,
          metric_name: "SECURITY_RECORDING_POLICY_WEAKENED",
          message: `ALERTA DE SEGURANÇA: ${req.user?.name || req.user?.email} enfraqueceu a política de auditoria remota (${diffSummary}).`,
        },
      }).catch(() => {});
    }

    const overview = await repository.getRemoteAccessOverview();
    socketHub.broadcastToDashboard("remote:config_updated", overview);
    return res.json(overview);
  }),
);

// 16.3 Gerar script configurador 1-clique para o PC do Técnico (TECH_N1 / ADMIN_N2)
router.get(
  "/remote/technician-setup-script",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (_req, res) => {
    const cfg = await repository.getRemoteAccessConfig();
    const scriptContent = buildTechnicianSetupScript(cfg);
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="pulso-remote-setup.cmd"');
    return res.send(scriptContent);
  }),
);

// 16.4 Histórico global de sessões remotas (auditoria)
router.get(
  "/remote/sessions",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (req.user?.role === "DEMO") {
      return res.status(403).json({
        error: "Perfil de demonstração não tem permissão para consultar sessões remotas.",
      });
    }
    const sessions = await repository.listRemoteSessions({
      machineId: req.query.machine_id ? Number(req.query.machine_id) : null,
      limit: req.query.limit ? Number(req.query.limit) : 40,
    });
    return res.json({ sessions });
  }),
);

// 16.5 Status remoto sanitizado de uma estação específica (sem senha)
router.get(
  "/machines/:id/remote-status",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (req.user?.role === "DEMO") {
      return res.status(403).json({
        error: "Perfil de demonstração não tem permissão para consultar status de acesso remoto.",
      });
    }
    const status = await repository.getMachineRemoteStatusView(req.params.id);
    if (!status) {
      return res.status(404).json({ error: "Computador não encontrado." });
    }
    return res.json(status);
  }),
);

// 16.6 Iniciar sessão remota desassistida auditada (TECH_N1 / ADMIN_N2)
router.post(
  "/machines/:id/remote-sessions",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const machine = await repository.findMachineById(req.params.id);
    if (!machine) {
      return res.status(404).json({ error: "Computador não encontrado." });
    }
    if (Number(machine.is_revoked)) {
      return res.status(403).json({ error: "Agente revogado: reative a estação antes de acessar remotamente." });
    }

    const cfg = await repository.getRemoteAccessConfig();
    if (!cfg.is_enabled || cfg.default_access_mode !== "UNATTENDED") {
      return res.status(409).json({
        error: "Acesso remoto desassistido está desativado. Ative em Configurações → Acesso Remoto.",
      });
    }

    const rawRemote = await repository.getMachineRemoteAccessRaw(machine.id);
    if (!rawRemote || !Number(rawRemote.unattended_ready) || !rawRemote.rustdesk_id || !rawRemote.password_ciphertext) {
      return res.status(409).json({
        error:
          rawRemote?.last_error ||
          "Esta estação ainda não finalizou o provisionamento do RustDesk (aguardando agente v2.9.0+).",
      });
    }

    const plainPassword = decryptRemotePassword(rawRemote.password_ciphertext);
    if (!plainPassword) {
      return res.status(500).json({
        error: "Falha ao descriptografar credencial do cofre. Solicite rotação de senha na estação.",
      });
    }

    const reason = String(req.body?.reason || "").trim().slice(0, 255) || null;
    const requireReason = Boolean(Number(cfg.require_session_reason ?? 1));
    if (requireReason && (!reason || reason.length < 5)) {
      return res.status(400).json({
        error: "Informe o motivo ou número do chamado (mínimo 5 caracteres) para iniciar o acesso remoto.",
      });
    }
    const operatorName = req.user?.name || req.user?.email || "Operador TI";

    const session = await repository.createRemoteSession({
      machineId: machine.id,
      userId: req.user.id,
      userName: operatorName,
      reason,
      ipAddress: req.ip,
    });

    const recordingEnabled = Boolean(Number(cfg.recording_enabled ?? 1));
    if (recordingEnabled) {
      await repository
        .ensureSessionRecordingRow(session, {
          fps: cfg.recording_fps,
          hostname: machine.hostname,
          machineIp: machine.ip_address || null,
          retentionDays: cfg.recording_retention_days,
        })
        .catch(() => null);
    }

    // Transparência LGPD (@security): aviso discreto exibido na bandeja do usuário sem pedir código nem aceite
    if (machine.agent_uuid) {
      const recLabel = recordingEnabled
        ? "Sessão sendo gravada para auditoria e segurança."
        : "Sessão auditada.";
      const noticeText = reason
        ? `Suporte de TI conectado (${operatorName}) — ${reason}. ${recLabel}`
        : `Suporte de TI conectado (${operatorName}) — ${recLabel}`;
      pendingRemoteNoticeByAgent.set(machine.agent_uuid, {
        session_uuid: session.session_uuid,
        operator: operatorName,
        message: noticeText,
        recording_enabled: recordingEnabled,
        issued_at: new Date().toISOString(),
      });
    }

    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: machine.id,
      actionType: "REMOTE_SESSION_STARTED",
      ipAddress: req.ip,
      details: {
        session_uuid: session.session_uuid,
        hostname: machine.hostname,
        machine_ip: machine.ip_address || null,
        unit_name: machine.unit_name || null,
        sector_name: machine.sector_name || null,
        operator_name: operatorName,
        rustdesk_id: rawRemote.rustdesk_id,
        reason,
      },
    });

    const reqOrigin = String(req.headers?.origin || "").trim();
    const fwdProto = String(req.headers?.["x-forwarded-proto"] || "http").split(",")[0].trim();
    const fwdHost = String(req.headers?.["x-forwarded-host"] || req.headers?.host || "").split(",")[0].trim();
    const baseCallbackOrigin = /^https?:\/\/[^\s"'<>`]+$/i.test(reqOrigin)
      ? reqOrigin.replace(/\/+$/, "")
      : fwdHost
        ? `${fwdProto}://${fwdHost}`.replace(/\/+$/, "")
        : "";
    const autoEndUrl = baseCallbackOrigin
      ? `${baseCallbackOrigin}/api/remote/sessions/${encodeURIComponent(session.session_uuid)}/auto-end`
      : "";

    const launch = buildSessionLaunchPayloads({
      rustdeskId: rawRemote.rustdesk_id,
      password: plainPassword,
      serverHost: cfg.server_host,
      publicKey: cfg.public_key,
      sessionUuid: session.session_uuid,
      autoEndUrl,
    });

    socketHub.broadcastToDashboard("remote:session_updated", {
      machine_id: machine.id,
      hostname: machine.hostname,
      session,
    });

    return res.status(201).json({
      session,
      connection: launch,
    });
  }),
);

// 16.7 Encerrar sessão remota e disparar rotação automática de senha no agente (TECH_N1 / ADMIN_N2)
router.post(
  "/remote/sessions/:sessionUuid/end",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const cfg = await repository.getRemoteAccessConfig();
    const ended = await repository.endRemoteSession(req.params.sessionUuid, {
      rotatePassword: Boolean(cfg.rotate_password_after_session),
    });
    if (!ended) {
      return res.status(404).json({ error: "Sessão remota não encontrada." });
    }

    // Sela imediatamente em FRAMES (resposta HTTP < 20ms) e enfileira compactacao MP4 VFR em background (Ciclo #83)
    const finalizedRec = await repository
      .sealRemoteSessionRecordingFrames(ended.session_uuid)
      .catch(() => null);
    if (finalizedRec && finalizedRec.status === "READY" && finalizedRec.media_format !== "MP4") {
      repository.enqueueRecordingMp4Transcode(ended.session_uuid, { delayMs: 2500 });
    }
    repository.runRecordingRetentionJanitor().catch(() => {});

    const targetMachine = ended.machine_id
      ? await repository.findMachineById(ended.machine_id).catch(() => null)
      : null;

    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: ended.machine_id,
      actionType: "REMOTE_SESSION_ENDED",
      ipAddress: req.ip,
      details: {
        session_uuid: ended.session_uuid,
        hostname: targetMachine?.hostname || ended.hostname || null,
        machine_ip: targetMachine?.ip_address || null,
        unit_name: targetMachine?.unit_name || null,
        sector_name: targetMachine?.sector_name || null,
        operator_name: req.user?.name || req.user?.email || "Operador TI",
        duration_seconds: ended.duration_seconds,
        password_rotation_requested: Boolean(cfg.rotate_password_after_session),
        recording_status: finalizedRec?.status || null,
        recording_frame_count: finalizedRec?.frame_count || 0,
        ended_by: "DASHBOARD_OPERATOR",
      },
    });

    socketHub.broadcastToDashboard("remote:session_updated", {
      machine_id: ended.machine_id,
      session: ended,
    });

    return res.json({
      status: "ok",
      session: ended,
      password_rotation_requested: Boolean(cfg.rotate_password_after_session),
    });
  }),
);

// 16.7.1 Auto-encerramento assinado (HMAC-SHA256) acionado pelo launcher quando a janela do RustDesk é fechada
router.post(
  "/remote/sessions/:sessionUuid/auto-end",
  agentPendingLimiter,
  asyncHandler(async (req, res) => {
    const sessionUuid = String(req.params.sessionUuid || "").trim();
    const sig = String(req.body?.sig || req.query?.sig || "").trim();
    if (!verifyRemoteSessionCallback(sessionUuid, sig)) {
      return res.status(403).json({ error: "Assinatura HMAC de encerramento automático inválida." });
    }

    const before = await repository.findRemoteSessionByUuid(sessionUuid);
    if (!before) {
      return res.status(404).json({ error: "Sessão remota não encontrada." });
    }

    const cfg = await repository.getRemoteAccessConfig();
    const ended = await repository.endRemoteSession(sessionUuid, {
      rotatePassword: Boolean(cfg.rotate_password_after_session),
    });

    // Sela imediatamente em FRAMES (resposta HTTP < 20ms) e enfileira compactacao MP4 VFR em background (Ciclo #83)
    const finalizedRec = await repository
      .sealRemoteSessionRecordingFrames(ended.session_uuid)
      .catch(() => null);
    if (finalizedRec && finalizedRec.status === "READY" && finalizedRec.media_format !== "MP4") {
      repository.enqueueRecordingMp4Transcode(ended.session_uuid, { delayMs: 2500 });
    }
    repository.runRecordingRetentionJanitor().catch(() => {});

    if (before.status === "ACTIVE") {
      const targetMachine = ended.machine_id
        ? await repository.findMachineById(ended.machine_id).catch(() => null)
        : null;
      await repository.recordAuditLog({
        userId: before.user_id || null,
        machineId: ended.machine_id,
        actionType: "REMOTE_SESSION_ENDED",
        ipAddress: req.ip,
        details: {
          session_uuid: ended.session_uuid,
          hostname: targetMachine?.hostname || before.hostname || null,
          machine_ip: targetMachine?.ip_address || null,
          unit_name: targetMachine?.unit_name || null,
          sector_name: targetMachine?.sector_name || null,
          operator_name: before.user_name || null,
          duration_seconds: ended.duration_seconds,
          password_rotation_requested: Boolean(cfg.rotate_password_after_session),
          recording_status: finalizedRec?.status || null,
          recording_frame_count: finalizedRec?.frame_count || 0,
          ended_by: "RUSTDESK_CLOSED",
        },
      });
    }

    socketHub.broadcastToDashboard("remote:session_updated", {
      machine_id: ended.machine_id,
      session: ended,
    });

    return res.json({
      status: "ok",
      session: ended,
      password_rotation_requested: Boolean(cfg.rotate_password_after_session),
    });
  }),
);

// 16.8 Agente busca configuração do servidor RustDesk Self-Hosted (requireAgentAuth)
router.get(
  "/agent/remote-config",
  agentPendingLimiter,
  requireAgentAuth,
  asyncHandler(async (req, res) => {
    const [cfg, machineRemote] = await Promise.all([
      repository.getRemoteAccessConfig(),
      repository.getMachineRemoteAccessRaw(req.machine.id),
    ]);
    return res.json({
      is_enabled: Boolean(cfg.is_enabled),
      provider: cfg.provider,
      server_host: cfg.server_host,
      relay_host: cfg.relay_host,
      public_key: cfg.public_key,
      client_download_url: cfg.client_download_url,
      client_sha256: cfg.client_sha256,
      auto_install_client: Boolean(cfg.auto_install_client),
      default_access_mode: cfg.default_access_mode,
      config_hash: cfg.config_hash,
      rotate_requested: Boolean(Number(machineRemote?.rotate_requested || 0)),
      server_time: new Date().toISOString(),
    });
  }),
);

// 16.9 Agente reporta status do RustDesk + senha individual (cifrada imediatamente em AES-256-GCM)
router.post(
  "/agent/remote-status",
  agentPendingLimiter,
  requireAgentAuth,
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const hadPassword = Boolean(body.password && String(body.password).trim());
    const sanitized = await repository.upsertMachineRemoteStatus(req.machine.id, body);

    if (hadPassword) {
      const [machineFull, recentSessions] = await Promise.all([
        repository.findMachineById(req.machine.id).catch(() => req.machine),
        repository.listRemoteSessions({ machineId: req.machine.id, limit: 1 }).catch(() => []),
      ]);
      const latestSession = Array.isArray(recentSessions) ? recentSessions[0] : null;
      const refIso = latestSession?.ended_at || latestSession?.started_at || null;
      const refAgeMs = refIso ? Date.now() - Date.parse(refIso) : Number.POSITIVE_INFINITY;
      const isPostSession = Boolean(latestSession && Number.isFinite(refAgeMs) && refAgeMs >= -60000 && refAgeMs <= 10 * 60 * 1000);

      await repository.recordAuditLog({
        userId: isPostSession && latestSession?.user_id ? latestSession.user_id : null,
        machineId: req.machine.id,
        actionType: "REMOTE_PASSWORD_ROTATED",
        ipAddress: req.ip,
        details: {
          hostname: machineFull?.hostname || req.machine.hostname,
          machine_ip: machineFull?.ip_address || req.machine.ip_address || null,
          unit_name: machineFull?.unit_name || null,
          sector_name: machineFull?.sector_name || null,
          rustdesk_id: sanitized.rustdesk_id,
          unattended_ready: sanitized.unattended_ready,
          rotation_reason: isPostSession ? "POST_SESSION" : "AUTO_PROVISION",
          session_uuid: isPostSession ? latestSession?.session_uuid || null : null,
          operator_name: isPostSession ? latestSession?.user_name || null : null,
        },
      });
    }

    socketHub.broadcastToDashboard("remote:machine_updated", {
      machine_id: req.machine.id,
      hostname: req.machine.hostname,
      remote: sanitized,
    });

    return res.json({
      status: "ok",
      remote: sanitized,
    });
  }),
);

// 16.10 Agente envia lote de quadros criptografados + eventos de janela da sessão remota (Ciclo #78)
router.post(
  "/agent/remote-sessions/:sessionUuid/recording-chunk",
  agentPendingLimiter,
  requireAgentAuth,
  asyncHandler(async (req, res) => {
    const sessionUuid = String(req.params.sessionUuid || "").trim();
    const session = await repository.findRemoteSessionByUuid(sessionUuid);
    if (!session) {
      return res.status(404).json({ error: "Sessão remota não encontrada para gravação." });
    }
    if (Number(session.machine_id) !== Number(req.machine.id)) {
      await repository.recordAuditLog({
        machineId: req.machine.id,
        actionType: "SECURITY_BLOCKED_RECORDING_SPOOF",
        ipAddress: req.ip,
        details: {
          session_uuid: sessionUuid,
          owner_machine_id: session.machine_id,
          attacker_hostname: req.machine.hostname,
        },
      });
      return res.status(403).json({
        error: "Acesso negado: tentativa de envio de gravação para sessão de outra estação.",
      });
    }

    // Permite envio enquanto ACTIVE ou durante 45s de carência após encerramento (flush final dos últimos quadros)
    if (session.status !== "ACTIVE") {
      const endedMs = session.ended_at ? Date.parse(session.ended_at) : 0;
      const elapsedAfterEnd = endedMs ? Date.now() - endedMs : Number.POSITIVE_INFINITY;
      if (!Number.isFinite(elapsedAfterEnd) || elapsedAfterEnd > 45000) {
        return res.status(409).json({
          error: "Sessão remota já encerrada e selada; novos quadros não são mais aceitos.",
        });
      }
    }

    const frames = Array.isArray(req.body?.frames) ? req.body.frames : [];
    const windowEvents = Array.isArray(req.body?.window_events) ? req.body.window_events : [];
    const isFinal = Boolean(req.body?.is_final);

    const updatedRec = await repository.recordRemoteSessionChunk(session, {
      frames,
      windowEvents,
      isFinal,
    });

    socketHub.broadcastToDashboard("remote:recording_updated", {
      machine_id: Number(session.machine_id),
      session_uuid: session.session_uuid,
      status: updatedRec?.status || "RECORDING",
      frame_count: Number(updatedRec?.frame_count || 0),
      duration_seconds: Number(updatedRec?.duration_seconds || 0),
      file_size_bytes: Number(updatedRec?.file_size_bytes || 0),
    });

    return res.json({
      status: "ok",
      recording: updatedRec,
    });
  }),
);

// 16.11 Resumo de uso de disco, quota (5 GB padrão) e retenção (30 dias) das gravações (ADMIN_N2)
router.get(
  "/remote/recordings/storage",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const summary = await repository.getRemoteRecordingStorageSummary();
    res.setHeader("Cache-Control", "no-store");
    return res.json(summary);
  }),
);

// 16.11.1 Compactação sob demanda de gravações legadas/pendentes em modo FRAMES para MP4 H.264 (ADMIN_N2, Ciclo #83)
router.post(
  "/remote/recordings/recompress",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const limit = Math.max(1, Math.min(25, Math.trunc(Number(req.body?.limit || req.query?.limit || 10))));
    const wait = req.query?.wait === "1" || req.body?.wait === true;
    const summaryBefore = await repository.getRemoteRecordingStorageSummary();

    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: null,
      actionType: "REMOTE_RECORDING_RECOMPRESS_TRIGGERED",
      ipAddress: req.ip,
      details: {
        operator_name: req.user.name || req.user.email,
        pending_frames_count: summaryBefore.uncompacted_frames_count,
        pending_frames_mb: summaryBefore.uncompacted_frames_mb,
        ffmpeg_available: summaryBefore.ffmpeg_available,
      },
    });

    if (!summaryBefore.ffmpeg_available) {
      return res.status(503).json({
        error: "FFmpeg não está disponível no container do backend para compactação MP4.",
        ffmpeg_available: false,
      });
    }

    if (wait) {
      const result = await repository.recompressPendingFrameRecordings({ limit });
      return res.json({ status: "completed", ...result });
    }

    repository.recompressPendingFrameRecordings({ limit }).catch((err) => {
      console.error("[RMM-Recording] Falha na recompactação sob demanda:", err?.message || err);
    });

    return res.status(202).json({
      status: "started",
      pending_frames_count: summaryBefore.uncompacted_frames_count,
      pending_frames_mb: summaryBefore.uncompacted_frames_mb,
      ffmpeg_available: true,
      ffmpeg_version: summaryBefore.ffmpeg_version,
    });
  }),
);

// 16.12 Metadados, índice de quadros e timeline de janelas da gravação (ADMIN_N2, auditado!)
router.get(
  "/remote/sessions/:sessionUuid/recording",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const sessionUuid = String(req.params.sessionUuid || "").trim();
    const rec = await repository.getRemoteSessionRecordingByUuid(sessionUuid);
    if (!rec) {
      return res.status(404).json({ error: "Gravação não encontrada para esta sessão remota." });
    }

    const session = await repository.findRemoteSessionByUuid(sessionUuid).catch(() => null);
    let playback = null;
    if (rec.status === "READY" || rec.status === "RECORDING") {
      try {
        playback = recordingVault.readRecordingPlaybackIndex(sessionUuid);
      } catch {
        playback = null;
      }
    }

    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: rec.machine_id,
      actionType: "REMOTE_RECORDING_VIEWED",
      ipAddress: req.ip,
      details: {
        session_uuid: rec.session_uuid,
        hostname: rec.hostname || null,
        machine_ip: rec.machine_ip || null,
        operator_name: req.user.name || req.user.email,
        session_operator_name: rec.operator_name,
        recording_status: rec.status,
        frame_count: rec.frame_count,
      },
    });

    res.setHeader("Cache-Control", "private, no-store, no-cache");
    const effectiveFormat = playback?.media_format || rec.media_format || "FRAMES";
    return res.json({
      recording: {
        ...rec,
        media_format: effectiveFormat,
        reason: session?.reason || null,
        session_status: session?.status || null,
        session_started_at: session?.started_at || rec.started_at,
        session_ended_at: session?.ended_at || rec.finalized_at,
      },
      media_format: effectiveFormat,
      mp4_meta: playback?.mp4_meta || null,
      frames: playback?.frames || [],
      window_events: playback?.window_events || rec.window_events || [],
    });
  }),
);

// 16.12.1 Entrega do vídeo MP4 H.264 decifrado sob demanda em AES-256-GCM com suporte HTTP Range 206 (ADMIN_N2)
router.get(
  "/remote/sessions/:sessionUuid/recording/video",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const sessionUuid = String(req.params.sessionUuid || "").trim();
    const rec = await repository.getRemoteSessionRecordingByUuid(sessionUuid);
    if (!rec) {
      return res.status(404).json({ error: "Gravação não encontrada." });
    }
    if (rec.status === "EXPIRED_PURGED") {
      return res.status(410).json({ error: "Arquivo desta gravação já foi expurgado pela política de retenção." });
    }

    const { buffer } = recordingVault.readDecryptedMp4(sessionUuid);
    const totalLength = buffer.length;
    res.setHeader("Content-Type", "video/mp4");
    res.setHeader("Accept-Ranges", "bytes");
    res.setHeader("Cache-Control", "private, no-store, max-age=0");

    const rangeHeader = String(req.headers?.range || "").trim();
    const rangeMatch = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader);
    if (rangeMatch && totalLength > 0) {
      const start = rangeMatch[1] ? Number(rangeMatch[1]) : 0;
      const end = rangeMatch[2] ? Math.min(totalLength - 1, Number(rangeMatch[2])) : totalLength - 1;
      if (!Number.isInteger(start) || !Number.isInteger(end) || start > end || start >= totalLength) {
        res.setHeader("Content-Range", `bytes */${totalLength}`);
        return res.status(416).json({ error: "Faixa de bytes inválida." });
      }
      const slice = buffer.subarray(start, end + 1);
      res.setHeader("Content-Range", `bytes ${start}-${end}/${totalLength}`);
      res.setHeader("Content-Length", String(slice.length));
      if (typeof res.status === "function") res.status(206);
      if (typeof res.send === "function") return res.send(slice);
      return res.end(slice);
    }

    res.setHeader("Content-Length", String(totalLength));
    if (typeof res.send === "function") {
      return res.send(buffer);
    }
    return res.end(buffer);
  }),
);

// 16.13 Entrega de quadro JPEG decifrado sob demanda em AES-256-GCM (ADMIN_N2, sem cache)
router.get(
  "/remote/sessions/:sessionUuid/recording/frames/:seq",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const sessionUuid = String(req.params.sessionUuid || "").trim();
    const seq = Number(req.params.seq || 0);
    const rec = await repository.getRemoteSessionRecordingByUuid(sessionUuid);
    if (!rec) {
      return res.status(404).json({ error: "Gravação não encontrada." });
    }
    if (rec.status === "EXPIRED_PURGED") {
      return res.status(410).json({ error: "Arquivo desta gravação já foi expurgado pela política de retenção." });
    }
    const { buffer } = recordingVault.readDecryptedFrame(sessionUuid, seq);
    res.setHeader("Content-Type", "image/jpeg");
    res.setHeader("Cache-Control", "private, no-store, max-age=0");
    if (typeof res.send === "function") {
      return res.send(buffer);
    }
    return res.end(buffer);
  }),
);

// 16.14 Verificação criptográfica de integridade (SHA-256 + tags AES-256-GCM de todos os quadros)
router.post(
  "/remote/sessions/:sessionUuid/recording/verify",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const sessionUuid = String(req.params.sessionUuid || "").trim();
    const rec = await repository.getRemoteSessionRecordingByUuid(sessionUuid);
    if (!rec) {
      return res.status(404).json({ error: "Gravação não encontrada." });
    }

    const verification = recordingVault.verifyRecordingIntegrity(sessionUuid, rec.sha256_hash);

    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: rec.machine_id,
      actionType: "REMOTE_RECORDING_VERIFIED",
      ipAddress: req.ip,
      details: {
        session_uuid: rec.session_uuid,
        hostname: rec.hostname || null,
        machine_ip: rec.machine_ip || null,
        operator_name: req.user.name || req.user.email,
        valid: verification.valid,
        verified_frames: verification.verified_frames,
        total_frames: verification.total_frames,
        sha256_hash: verification.computed_sha256 || rec.sha256_hash || null,
      },
    });

    res.setHeader("Cache-Control", "no-store");
    return res.json({
      verification,
      recording: rec,
    });
  }),
);

// 16.15 Auditoria explícita de exportação de vídeo (.webm) ou comprovante forense (ADMIN_N2)
router.post(
  "/remote/sessions/:sessionUuid/recording/audit-export",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const sessionUuid = String(req.params.sessionUuid || "").trim();
    const rec = await repository.getRemoteSessionRecordingByUuid(sessionUuid);
    if (!rec) {
      return res.status(404).json({ error: "Gravação não encontrada." });
    }
    const format = String(req.body?.format || "webm").trim().toLowerCase().slice(0, 24);
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: rec.machine_id,
      actionType: "REMOTE_RECORDING_EXPORTED",
      ipAddress: req.ip,
      details: {
        session_uuid: rec.session_uuid,
        hostname: rec.hostname || null,
        machine_ip: rec.machine_ip || null,
        operator_name: req.user.name || req.user.email,
        format,
        frame_count: rec.frame_count,
        sha256_hash: rec.sha256_hash || null,
      },
    });
    return res.json({ status: "ok" });
  }),
);

// =========================================================================
// 17. Monitoramento e Controle de Ativos de Rede via Sonda Local (Ciclo #72)
// =========================================================================

// 17.1 Listar ativos monitorados de rede + KPIs + sondas ativas por unidade
router.get(
  "/network/devices",
  requireAuth,
  asyncHandler(async (req, res) => {
    const data = await repository.listNetworkDevices({
      unitId: req.query.unitId ? Number(req.query.unitId) : null,
      type: req.query.type || null,
      status: req.query.status || null,
      search: req.query.search || "",
    });
    return res.json(data);
  }),
);

// 17.2 Detalhe completo de um ativo de rede (métricas, snapshots, alertas, sonda e auditoria de impressões)
router.get(
  "/network/devices/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const days = req.query.days ? Number(req.query.days) : 30;
    const detail = await repository.getNetworkDeviceDetail(req.params.id, { days });
    if (!detail) {
      return res.status(404).json({ error: "Ativo de rede não encontrado." });
    }
    return res.json(detail);
  }),
);

// 17.25 Auditoria de impressões e fila ao vivo de uma impressora (por período 1/7/30 dias)
router.get(
  "/network/devices/:id/print-audit",
  requireAuth,
  asyncHandler(async (req, res) => {
    const raw = await repository.findNetworkDeviceByIdRaw(req.params.id);
    if (!raw) {
      return res.status(404).json({ error: "Impressora não encontrada." });
    }
    const safeDevice = sanitizeNetworkDevice(raw);
    const printAudit = await repository.getPrinterAuditSummary(
      safeDevice || raw,
      { days: req.query.days ? Number(req.query.days) : 30 },
    );
    return res.json({
      device_id: Number(raw.id),
      print_audit: printAudit,
    });
  }),
);

// 17.3 Cadastrar ativo de rede monitorado (TECH_N1 / ADMIN_N2)
router.post(
  "/network/devices",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const created = await repository.createNetworkDevice(req.body || {});
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: null,
      actionType: "NETWORK_DEVICE_CREATED",
      ipAddress: req.ip,
      details: {
        device_id: created.id,
        unit_id: created.unit_id,
        sector_id: created.sector_id,
        name: created.name,
        device_type: created.device_type,
        ip_address: created.ip_address,
      },
    });
    socketHub.broadcastToDashboard("network:device_updated", {
      action: "created",
      device: created,
    });
    return res.status(201).json({ status: "created", device: created });
  }),
);

// 17.4 Editar ativo de rede ou alternar modo manutenção (TECH_N1 / ADMIN_N2)
router.patch(
  "/network/devices/:id",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const updated = await repository.updateNetworkDevice(req.params.id, req.body || {});
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: null,
      actionType: "NETWORK_DEVICE_UPDATED",
      ipAddress: req.ip,
      details: {
        device_id: updated.id,
        unit_id: updated.unit_id,
        sector_id: updated.sector_id,
        name: updated.name,
        device_type: updated.device_type,
        ip_address: updated.ip_address,
        maintenance_mode: updated.maintenance_mode,
        is_enabled: updated.is_enabled,
      },
    });
    socketHub.broadcastToDashboard("network:device_updated", {
      action: "updated",
      device: updated,
    });
    return res.json({ status: "updated", device: updated });
  }),
);

// 17.5 Excluir ativo de rede (ADMIN_N2)
router.delete(
  "/network/devices/:id",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const deleted = await repository.deleteNetworkDevice(req.params.id);
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: null,
      actionType: "NETWORK_DEVICE_DELETED",
      ipAddress: req.ip,
      details: {
        device_id: deleted.id,
        unit_id: deleted.unit_id,
        name: deleted.name,
        device_type: deleted.device_type,
        ip_address: deleted.ip_address,
      },
    });
    socketHub.broadcastToDashboard("network:device_updated", {
      action: "deleted",
      device_id: deleted.id,
      unit_id: deleted.unit_id,
    });
    return res.json({ status: "deleted", device_id: deleted.id });
  }),
);

// 17.6 Sondagem imediata sob demanda ("Testar agora") (TECH_N1 / ADMIN_N2)
router.post(
  "/network/devices/:id/probe-now",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const result = await repository.requestImmediateNetworkProbe(req.params.id);
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: result.probe_machine?.id || null,
      actionType: "NETWORK_DEVICE_PROBE_NOW",
      ipAddress: req.ip,
      details: {
        device_id: result.device_id,
        probe_machine: result.probe_machine?.hostname || null,
      },
    });
    return res.json({ status: "queued", ...result });
  }),
);

// 17.7 Consultar / configurar Sonda Local de uma unidade
router.get(
  "/network/units/:unitId/probe",
  requireAuth,
  asyncHandler(async (req, res) => {
    const unit = await repository.findUnitById(req.params.unitId);
    if (!unit) return res.status(404).json({ error: "Unidade não encontrada." });
    const info = await repository.resolveUnitProbeInfo(unit.id);
    return res.json(info);
  }),
);

router.put(
  "/network/units/:unitId/probe",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const info = await repository.upsertUnitProbeSetting(
      req.params.unitId,
      req.body || {},
      req.user.id,
    );
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: info.settings?.preferred_machine_id || null,
      actionType: "UNIT_PROBE_UPDATED",
      ipAddress: req.ip,
      details: {
        unit_id: info.unit_id,
        probe_mode: info.settings?.probe_mode,
        preferred_machine_id: info.settings?.preferred_machine_id,
        subnet_cidr: info.settings?.subnet_cidr,
      },
    });
    socketHub.broadcastToDashboard("network:probe_updated", info);
    return res.json(info);
  }),
);

// 17.8 Descoberta assistida na LAN da unidade (rate limit 1/60s por unidade)
router.get(
  "/network/units/:unitId/discovered",
  requireAuth,
  asyncHandler(async (req, res) => {
    const unit = await repository.findUnitById(req.params.unitId);
    if (!unit) return res.status(404).json({ error: "Unidade não encontrada." });
    const [discovered, probe] = await Promise.all([
      repository.listDiscoveredNetworkDevices(unit.id),
      repository.resolveUnitProbeInfo(unit.id),
    ]);
    return res.json({ unit_id: unit.id, probe, discovered });
  }),
);

router.post(
  "/network/units/:unitId/discover",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const resJob = await repository.requestUnitNetworkDiscovery(req.params.unitId, {
      subnetCidr: req.body?.subnet_cidr || null,
      probeMachineId: req.body?.probe_machine_id ? Number(req.body.probe_machine_id) : null,
    });
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: resJob.probe_machine?.id || null,
      actionType: "NETWORK_DISCOVERY_REQUESTED",
      ipAddress: req.ip,
      details: {
        unit_id: resJob.unit_id,
        subnet_cidr: resJob.subnet_cidr,
        probe_machine: resJob.probe_machine?.hostname || null,
      },
    });
    return res.status(202).json({ status: "queued", ...resJob });
  }),
);

// 17.9 Listar e reconhecer alertas de ativos de rede
router.get(
  "/network/alerts",
  requireAuth,
  asyncHandler(async (req, res) => {
    const alerts = await repository.listNetworkDeviceAlerts({
      unitId: req.query.unitId ? Number(req.query.unitId) : null,
      deviceId: req.query.deviceId ? Number(req.query.deviceId) : null,
      status: req.query.status || "ALL",
      limit: req.query.limit ? Number(req.query.limit) : 60,
    });
    return res.json({ alerts });
  }),
);

router.post(
  "/network/alerts/:id/ack",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const updated = await repository.acknowledgeNetworkDeviceAlert(
      req.params.id,
      req.user.name || req.user.email,
    );
    if (!updated) {
      return res.status(404).json({ error: "Alerta de ativo de rede não encontrado." });
    }
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: null,
      actionType: "NETWORK_ALERT_ACKNOWLEDGED",
      ipAddress: req.ip,
      details: { alert_id: updated.id, device_id: updated.device_id, alert_type: updated.alert_type },
    });
    socketHub.broadcastToDashboard("network:alert", { action: "acknowledged", alert: updated });
    return res.json({ status: "acknowledged", alert: updated });
  }),
);

router.post(
  "/network/alerts/:id/resolve",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const updated = await repository.resolveNetworkDeviceAlertById(
      req.params.id,
      req.user.name || req.user.email,
    );
    if (!updated) {
      return res.status(404).json({ error: "Alerta de ativo de rede não encontrado." });
    }
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: null,
      actionType: "NETWORK_ALERT_RESOLVED",
      ipAddress: req.ip,
      details: {
        alert_id: updated.id,
        device_id: updated.device_id,
        alert_type: updated.alert_type,
      },
    });
    socketHub.broadcastToDashboard("network:alert", { action: "resolved", alert: updated });
    return res.json({ status: "resolved", alert: updated });
  }),
);

// 17.10 Agente Sonda reporta resultados de sondagem de ativos de rede (requireAgentAuth)
router.post(
  "/agent/network-probe-report",
  agentPendingLimiter,
  requireAgentAuth,
  asyncHandler(async (req, res) => {
    const reports = Array.isArray(req.body?.reports)
      ? req.body.reports
      : req.body?.device_id
      ? [req.body]
      : [];

    const outcome = await repository.recordNetworkProbeReports(req.machine, reports);

    for (const ch of outcome.ipChanges || []) {
      try {
        await repository.recordAuditLog({
          userId: null,
          machineId: req.machine.id,
          actionType: "NETWORK_DEVICE_IP_CHANGED",
          ipAddress: req.ip,
          details: ch,
        });
      } catch {}
    }

    for (const dev of outcome.updatedDevices) {
      socketHub.broadcastToDashboard("network:device_updated", {
        action: "probed",
        device: dev,
      });
    }

    for (const { alert, device } of outcome.openedAlerts) {
      try {
        const unit = await repository.findUnitById(device.unit_id);
        const webhookOutcome = await triggerN8nNetworkDeviceWebhook({
          alert,
          device,
          unit,
          sector: device.sector_id ? { id: device.sector_id, name: device.sector_name } : null,
        });
        await repository.markNetworkAlertNotified(alert.id, webhookOutcome.external_ticket_id);
        alert.external_ticket_id = webhookOutcome.external_ticket_id;
      } catch {
        // Nunca falha relatório da sonda por erro de webhook
      }
      socketHub.broadcastToDashboard("network:alert", {
        action: "opened",
        alert: {
          ...alert,
          device_name: device.name,
          device_type: device.device_type,
          device_ip: device.ip_address,
          unit_name: device.unit_name,
        },
      });
    }

    for (const { alert, device } of outcome.resolvedAlerts) {
      socketHub.broadcastToDashboard("network:alert", {
        action: "resolved",
        alert: {
          ...alert,
          device_name: device.name,
          device_type: device.device_type,
          device_ip: device.ip_address,
          unit_name: device.unit_name,
        },
      });
    }

    return res.json({
      status: "ok",
      processed: outcome.updatedDevices.length,
      opened_alerts: outcome.openedAlerts.length,
      resolved_alerts: outcome.resolvedAlerts.length,
    });
  }),
);

// 17.11 Agente Sonda reporta equipamentos descobertos na LAN da unidade (requireAgentAuth)
router.post(
  "/agent/network-discovery-report",
  agentPendingLimiter,
  requireAgentAuth,
  asyncHandler(async (req, res) => {
    const rawDevices = Array.isArray(req.body?.devices) ? req.body.devices : [];
    const discovered = await repository.recordUnitNetworkDiscovery(req.machine, rawDevices);

    await repository.recordAuditLog({
      userId: null,
      machineId: req.machine.id,
      actionType: "NETWORK_DISCOVERY_COMPLETED",
      ipAddress: req.ip,
      details: {
        unit_id: req.machine.unit_id,
        probe_hostname: req.machine.hostname,
        discovered_count: discovered.length,
      },
    });

    socketHub.broadcastToDashboard("network:discovery_completed", {
      unit_id: Number(req.machine.unit_id),
      probe_hostname: req.machine.hostname,
      discovered,
      completed_at: new Date().toISOString(),
    });

    return res.json({
      status: "ok",
      unit_id: Number(req.machine.unit_id),
      discovered_count: discovered.length,
    });
  }),
);

// 17.12 Agente Windows reporta auditoria de impressões (Event 307/372) e fila ao vivo do Spooler (LGPD: sem nome de documento)
router.post(
  "/agent/print-audit-report",
  agentPendingLimiter,
  requireAgentAuth,
  asyncHandler(async (req, res) => {
    const outcome = await repository.recordAgentPrintAuditReport(req.machine, req.body || {});
    if (outcome.inserted_jobs > 0 || outcome.touched_device_ids.length > 0) {
      socketHub.broadcastToDashboard("network:print_updated", {
        unit_id: Number(req.machine.unit_id),
        machine_id: Number(req.machine.id),
        device_ids: outcome.touched_device_ids,
        inserted_jobs: outcome.inserted_jobs,
        queue_count: outcome.queue_count,
      });
    }
    return res.json({ status: "ok", ...outcome });
  }),
);

// 17.13 Remover erro/item da fila de impressão no painel (TECH_N1 / ADMIN_N2, auditado)
router.delete(
  "/network/print-queue/:id",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const entryId = Number(req.params.id);
    const removed = await repository.dismissPrintQueueEntry(entryId);
    if (!removed) {
      return res.status(404).json({ error: "Item da fila de impressão não encontrado." });
    }
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: removed.machine_id ? Number(removed.machine_id) : null,
      actionType: "PRINT_QUEUE_ENTRY_DISMISSED",
      ipAddress: req.ip,
      details: {
        queue_entry_id: entryId,
        device_id: removed.device_id ? Number(removed.device_id) : null,
        printer_name: removed.printer_name || null,
        user_name: removed.user_name || null,
        spooler_job_id: removed.spooler_job_id || null,
      },
    });
    if (removed.device_id) {
      socketHub.broadcastToDashboard("network:print_updated", {
        unit_id: removed.unit_id ? Number(removed.unit_id) : null,
        machine_id: removed.machine_id ? Number(removed.machine_id) : null,
        device_ids: [Number(removed.device_id)],
        inserted_jobs: 0,
        queue_count: 0,
      });
    }
    return res.json({ status: "ok", deleted_id: entryId });
  }),
);

// 17.14 Remover todos os erros/itens da fila de impressão de uma impressora no painel (TECH_N1 / ADMIN_N2, auditado)
router.delete(
  "/network/devices/:id/print-queue",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const deviceId = Number(req.params.id);
    if (!Number.isInteger(deviceId) || deviceId <= 0) {
      return res.status(400).json({ error: "Identificador de impressora inválido." });
    }
    const result = await repository.dismissAllPrintQueueForDevice(deviceId);
    if (!result) {
      return res.status(404).json({ error: "Impressora não encontrada." });
    }
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: null,
      actionType: "PRINT_QUEUE_DEVICE_DISMISSED",
      ipAddress: req.ip,
      details: {
        device_id: deviceId,
        removed_count: result.removed_count,
      },
    });
    socketHub.broadcastToDashboard("network:print_updated", {
      unit_id: result.unit_id || null,
      machine_id: null,
      device_ids: [deviceId],
      inserted_jobs: 0,
      queue_count: 0,
    });
    return res.json({ status: "ok", device_id: deviceId, removed_count: result.removed_count });
  }),
);

// 17.15 Limpar histórico auditado de impressões (network_print_jobs) de uma impressora, preservando contadores reais SNMP (ADMIN_N2, auditado)
router.delete(
  "/network/devices/:id/print-jobs",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const deviceId = Number(req.params.id);
    if (!Number.isInteger(deviceId) || deviceId <= 0) {
      return res.status(400).json({ error: "Identificador de impressora inválido." });
    }
    const result = await repository.clearPrintJobsForDevice(deviceId);
    if (!result) {
      return res.status(404).json({ error: "Impressora não encontrada." });
    }
    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: null,
      actionType: "PRINT_JOBS_DEVICE_CLEARED",
      ipAddress: req.ip,
      details: {
        device_id: deviceId,
        removed_count: result.removed_count,
      },
    });
    socketHub.broadcastToDashboard("network:print_updated", {
      unit_id: result.unit_id || null,
      machine_id: null,
      device_ids: [deviceId],
      inserted_jobs: 0,
      queue_count: 0,
    });
    return res.json({ status: "ok", device_id: deviceId, removed_count: result.removed_count });
  }),
);

// =============================================================================
// 18. CICLO #73 — MONITORAMENTO E GESTÃO DE CONSUMO DE ENERGIA ELÉTRICA
// =============================================================================

// 18.1 Visão consolidada de consumo real (máquinas ligadas) + projeção por frota instalada (hora/dia/mês)
router.get(
  "/energy/overview",
  requireAuth,
  asyncHandler(async (req, res) => {
    const days = Number(req.query.days || 30);
    const unitId = req.query.unit_id ? Number(req.query.unit_id) : null;
    const assetScope = String(req.query.asset_scope || "ALL").toUpperCase();
    const overview = await repository.getEnergyOverview({ days, unitId, assetScope });
    return res.json(overview);
  }),
);

// 18.2 Detalhe energético individual de uma estação (para o DiagnosticDrawer)
router.get(
  "/energy/machines/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const days = Number(req.query.days || 30);
    const detail = await repository.getMachineEnergyDetail(Number(req.params.id), days);
    if (!detail) {
      return res.status(404).json({ error: "Estação não encontrada." });
    }
    return res.json(detail);
  }),
);

// 18.3 Configurações globais de tarifa/expediente e exceções por unidade
router.get(
  "/energy/settings",
  requireAuth,
  asyncHandler(async (_req, res) => {
    const data = await repository.getEnergySettings();
    return res.json({
      settings: data.settings,
      unit_overrides: data.unit_overrides,
    });
  }),
);

// 18.4 Atualizar tarifa municipal, bandeira ANEEL e expediente padrão (ADMIN_N2)
router.put(
  "/energy/settings",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    try {
      const updated = await repository.updateEnergySettings(req.body || {}, req.user.email);
      await repository.recordAuditLog({
        userId: req.user.id,
        actionType: "ENERGY_SETTINGS_UPDATED",
        ipAddress: req.ip,
        details: {
          city_name: updated.settings.city_name,
          kwh_tariff_brl: updated.settings.kwh_tariff_brl,
          tariff_flag: updated.settings.tariff_flag,
          effective_tariff_brl: updated.settings.effective_tariff_brl,
          work_start_hour: updated.settings.work_start_hour,
          work_end_hour: updated.settings.work_end_hour,
          include_network_devices: updated.settings.include_network_devices,
        },
      });
      socketHub.broadcastToDashboard("energy:updated", {
        reason: "settings_updated",
        updated_at: new Date().toISOString(),
      });
      return res.json({
        status: "ok",
        settings: updated.settings,
        unit_overrides: updated.unit_overrides,
      });
    } catch (err) {
      return res.status(err.statusCode || 400).json({ error: err.message });
    }
  }),
);

// 18.5 Configurar expediente / modo 24h / tarifa específica de uma unidade (ADMIN_N2)
router.put(
  "/energy/units/:unitId/settings",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    try {
      const unitSetting = await repository.updateUnitEnergySettings(
        Number(req.params.unitId),
        req.body || {},
        req.user.email,
      );
      await repository.recordAuditLog({
        userId: req.user.id,
        actionType: "UNIT_ENERGY_SETTINGS_UPDATED",
        ipAddress: req.ip,
        details: {
          unit_id: Number(req.params.unitId),
          is_24h: unitSetting.is_24h,
          work_start_hour: unitSetting.work_start_hour,
          work_end_hour: unitSetting.work_end_hour,
          kwh_tariff_override_brl: unitSetting.kwh_tariff_override_brl,
        },
      });
      socketHub.broadcastToDashboard("energy:updated", {
        reason: "unit_settings_updated",
        unit_id: Number(req.params.unitId),
      });
      return res.json({ status: "ok", unit_setting: unitSetting });
    } catch (err) {
      return res.status(err.statusCode || 400).json({ error: err.message });
    }
  }),
);

// 18.6 Calibração manual de potência (W) de uma estação (ADMIN_N2)
router.put(
  "/energy/machines/:id/calibration",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    try {
      const updated = await repository.updateMachineEnergyCalibration(
        Number(req.params.id),
        req.body || {},
      );
      await repository.recordAuditLog({
        userId: req.user.id,
        machineId: Number(req.params.id),
        actionType: "MACHINE_ENERGY_CALIBRATED",
        ipAddress: req.ip,
        details: {
          custom_idle_watts: updated.custom_idle_watts ?? null,
          custom_active_watts: updated.custom_active_watts ?? null,
        },
      });
      socketHub.broadcastToDashboard("energy:updated", {
        reason: "machine_calibrated",
        machine_id: Number(req.params.id),
      });
      const detail = await repository.getMachineEnergyDetail(Number(req.params.id), 30);
      return res.json({ status: "ok", detail });
    } catch (err) {
      return res.status(err.statusCode || 400).json({ error: err.message });
    }
  }),
);

// 18.7 Calibração manual de potência (W) de um ativo de rede (ADMIN_N2)
router.put(
  "/energy/network-devices/:id/calibration",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    try {
      const updated = await repository.updateNetworkDeviceEnergyCalibration(
        Number(req.params.id),
        req.body || {},
      );
      await repository.recordAuditLog({
        userId: req.user.id,
        actionType: "NETDEV_ENERGY_CALIBRATED",
        ipAddress: req.ip,
        details: {
          device_id: Number(req.params.id),
          custom_watts: updated.custom_watts ?? null,
        },
      });
      socketHub.broadcastToDashboard("energy:updated", {
        reason: "netdev_calibrated",
        device_id: Number(req.params.id),
      });
      return res.json({ status: "ok", device: updated });
    } catch (err) {
      return res.status(err.statusCode || 400).json({ error: err.message });
    }
  }),
);

// 18.8 Ajuste manual do tipo de chassi (Desktop / Notebook / Mini PC / All-in-One / Servidor) (ADMIN_N2)
router.put(
  "/machines/:id/chassis",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    try {
      const updated = await repository.updateMachineChassisType(
        Number(req.params.id),
        req.body?.chassis_type,
      );
      await repository.recordAuditLog({
        userId: req.user.id,
        machineId: Number(req.params.id),
        actionType: "MACHINE_CHASSIS_UPDATED",
        ipAddress: req.ip,
        details: {
          hostname: updated.hostname,
          chassis_type: updated.chassis_type || "AUTO",
          inferred_chassis: updated.inferred_chassis,
        },
      });
      socketHub.broadcastToDashboard("machine:updated", updated);
      socketHub.broadcastToDashboard("energy:updated", {
        reason: "machine_chassis_updated",
        machine_id: Number(req.params.id),
      });
      return res.json({ status: "ok", machine: updated });
    } catch (err) {
      return res.status(err.statusCode || 400).json({ error: err.message });
    }
  }),
);

// =============================================================================
// 19. CICLO #74 — RELATÓRIOS EXECUTIVOS & PRESTAÇÃO DE CONTAS (PDF / EXCEL .XLSX)
// =============================================================================

// 19.1 Dados consolidados das 4 seções (SLA, Energia, Impressões LGPD, Inventário/TI)
router.get(
  "/reports/executive",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (req.user?.role === "DEMO") {
      return res.status(403).json({
        error: "Perfil de demonstração não tem permissão para acessar relatórios executivos.",
      });
    }
    const report = await repository.getExecutiveReport({
      preset: req.query.preset || "30D",
      startDate: req.query.start_date || null,
      endDate: req.query.end_date || null,
      unitId: req.query.unit_id || null,
      sectorId: req.query.sector_id || null,
      neighborhood: req.query.neighborhood || null,
      generatedBy: req.user.name || req.user.email,
    });
    return res.json(report);
  }),
);

// 19.2 Download nativo em Excel (.xlsx multi-abas) com auditoria obrigatória
router.get(
  "/reports/executive/xlsx",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (req.user?.role === "DEMO") {
      return res.status(403).json({
        error: "Perfil de demonstração não tem permissão para exportar relatórios.",
      });
    }
    const sectionsRaw = String(req.query.sections || "SLA,ENERGY,PRINTING,INVENTORY");
    const sections = sectionsRaw
      .split(",")
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);

    const report = await repository.getExecutiveReport({
      preset: req.query.preset || "30D",
      startDate: req.query.start_date || null,
      endDate: req.query.end_date || null,
      unitId: req.query.unit_id || null,
      sectorId: req.query.sector_id || null,
      neighborhood: req.query.neighborhood || null,
      generatedBy: req.user.name || req.user.email,
    });
    const xlsxBuf = buildExecutiveReportWorkbook(report, sections);

    await repository.recordAuditLog({
      userId: req.user.id,
      actionType: "EXECUTIVE_REPORT_EXPORTED",
      ipAddress: req.ip,
      details: {
        format: "XLSX",
        preset: report.period.preset,
        scope: report.filters.scope_label,
        sections,
      },
    });

    const stamp = new Date().toISOString().slice(0, 10);
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="pulso-rmm-relatorio-executivo-${stamp}.xlsx"`,
    );
    return res.status(200).send(xlsxBuf);
  }),
);

// 19.3 Registro de auditoria ao gerar PDF institucional no navegador
router.post(
  "/reports/executive/audit-export",
  requireAuth,
  asyncHandler(async (req, res) => {
    if (req.user?.role === "DEMO") {
      return res.status(403).json({
        error: "Perfil de demonstração não tem permissão para exportar relatórios.",
      });
    }
    const fmt = String(req.body?.format || "PDF").toUpperCase().slice(0, 16);
    await repository.recordAuditLog({
      userId: req.user.id,
      actionType: "EXECUTIVE_REPORT_EXPORTED",
      ipAddress: req.ip,
      details: {
        format: fmt,
        preset: String(req.body?.preset || "30D").slice(0, 32),
        scope: String(req.body?.scope || "Rede completa").slice(0, 120),
        sections: Array.isArray(req.body?.sections) ? req.body.sections.slice(0, 8) : [],
      },
    });
    return res.json({ status: "ok" });
  }),
);

// =============================================================================
// 20. CICLO #75 — DESLIGAMENTO AUTOMÁTICO FORA DO EXPEDIENTE
// =============================================================================

// 20.1 Listar agendas de desligamento e eventos recentes (execuções/adiamentos)
router.get(
  "/power/schedules",
  requireAuth,
  asyncHandler(async (_req, res) => {
    const [schedules, recentEvents] = await Promise.all([
      repository.listPowerShutdownSchedules(),
      repository.listPowerShutdownEvents({ limit: 40 }),
    ]);
    return res.json({ schedules, recent_events: recentEvents });
  }),
);

// 20.2 Criar nova agenda de desligamento automático (ADMIN_N2)
router.post(
  "/power/schedules",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    try {
      const schedule = await repository.createPowerShutdownSchedule(req.body || {}, req.user.email);
      await repository.recordAuditLog({
        userId: req.user.id,
        actionType: "POWER_SCHEDULE_CREATED",
        ipAddress: req.ip,
        details: {
          schedule_id: schedule.id,
          name: schedule.name,
          scope_type: schedule.scope_type,
          shutdown_time: schedule.shutdown_time,
          days_of_week: schedule.days_of_week,
          respect_unit_24h: schedule.respect_unit_24h,
        },
      });
      socketHub.broadcastToDashboard("power:schedules_updated", {
        action: "created",
        schedule_id: schedule.id,
      });
      return res.status(201).json({ status: "ok", schedule });
    } catch (err) {
      return res.status(err.statusCode || 400).json({ error: err.message });
    }
  }),
);

// 20.3 Editar / pausar / reativar agenda de desligamento (ADMIN_N2)
router.put(
  "/power/schedules/:id",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    try {
      const schedule = await repository.updatePowerShutdownSchedule(
        Number(req.params.id),
        req.body || {},
        req.user.email,
      );
      await repository.recordAuditLog({
        userId: req.user.id,
        actionType: "POWER_SCHEDULE_UPDATED",
        ipAddress: req.ip,
        details: {
          schedule_id: schedule.id,
          name: schedule.name,
          is_enabled: schedule.is_enabled,
          shutdown_time: schedule.shutdown_time,
        },
      });
      socketHub.broadcastToDashboard("power:schedules_updated", {
        action: "updated",
        schedule_id: schedule.id,
      });
      return res.json({ status: "ok", schedule });
    } catch (err) {
      return res.status(err.statusCode || 400).json({ error: err.message });
    }
  }),
);

// 20.4 Excluir agenda de desligamento (ADMIN_N2)
router.delete(
  "/power/schedules/:id",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const deleted = await repository.deletePowerShutdownSchedule(Number(req.params.id));
    if (!deleted) {
      return res.status(404).json({ error: "Agenda de desligamento não encontrada." });
    }
    await repository.recordAuditLog({
      userId: req.user.id,
      actionType: "POWER_SCHEDULE_DELETED",
      ipAddress: req.ip,
      details: { schedule_id: Number(req.params.id) },
    });
    socketHub.broadcastToDashboard("power:schedules_updated", {
      action: "deleted",
      schedule_id: Number(req.params.id),
    });
    return res.json({ status: "ok", deleted_id: Number(req.params.id) });
  }),
);

// 20.6 Desligamento imediato em lote (GLOBAL / UNIT / SECTOR) exclusivo ADMIN_N2 (Ciclo #92)
router.post(
  "/power/bulk-shutdown",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  commandLimiter,
  asyncHandler(async (req, res) => {
    const {
      scope_type = "UNIT",
      unit_id = null,
      sector_id = null,
      reason = "",
      delay_seconds = 60,
      skip_active_users = true,
      respect_unit_24h = true,
    } = req.body || {};

    const scope = String(scope_type || "UNIT").trim().toUpperCase();
    if (!["GLOBAL", "UNIT", "SECTOR"].includes(scope)) {
      return res.status(400).json({ error: "Escopo inválido (use GLOBAL, UNIT ou SECTOR)." });
    }
    const uid = unit_id ? Number(unit_id) : null;
    const sid = sector_id ? Number(sector_id) : null;
    if (scope === "UNIT" && (!uid || uid <= 0)) {
      return res.status(400).json({ error: "Selecione uma unidade de saúde." });
    }
    if (scope === "SECTOR" && (!sid || sid <= 0)) {
      return res.status(400).json({ error: "Selecione um setor." });
    }

    const cleanReason = String(reason || "")
      .replace(/[\u0000-\u001F\u007F"'`$<>|;&]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 180);
    if (cleanReason.length < 3) {
      return res.status(400).json({
        error: "Informe um motivo com ao menos 3 caracteres para registrar na auditoria.",
      });
    }

    const delay = Math.round(Number(delay_seconds ?? 60));
    if (!Number.isInteger(delay) || delay < 30 || delay > 300) {
      return res.status(400).json({ error: "Atraso deve estar entre 30 e 300 segundos." });
    }

    const [machines, units, energyCfg] = await Promise.all([
      repository.listMachines({}),
      repository.listUnitsWithSummary(),
      repository.getEnergySettings(),
    ]);
    const unitMap = new Map(units.map((u) => [Number(u.id), u]));
    const ovMap = energyCfg?.unit_overrides_map || new Map();

    const scopedMachines = machines.filter((m) => {
      if (Number(m.is_revoked || 0) === 1) return false;
      if (scope === "UNIT") return Number(m.unit_id) === uid;
      if (scope === "SECTOR") return Number(m.sector_id) === sid;
      return true;
    });

    const dispatchedMachines = [];
    const skippedReasons = {
      offline: 0,
      server_protected: 0,
      unit_24h: 0,
      active_user: 0,
    };

    for (const m of scopedMachines) {
      if (m.health_status === "OFFLINE") {
        skippedReasons.offline += 1;
        continue;
      }
      const chassis = String(m.inferred_chassis || m.chassis_type || "").toUpperCase();
      if (chassis === "SERVER") {
        skippedReasons.server_protected += 1;
        continue;
      }
      const u = unitMap.get(Number(m.unit_id));
      const ov = ovMap.get(Number(m.unit_id));
      const isUnit24h =
        Boolean(ov && Number(ov.is_24h) === 1) ||
        ["UPA", "HOSPITAL"].includes(String(u?.unit_type || "").toUpperCase());
      if (Boolean(respect_unit_24h) && isUnit24h) {
        skippedReasons.unit_24h += 1;
        continue;
      }
      const isUserActive =
        Boolean(m.logged_user) && Number(m.idle_seconds ?? 999) < 180;
      if (Boolean(skip_active_users) && isUserActive) {
        skippedReasons.active_user += 1;
        continue;
      }

      const taskId = `tsk_${crypto.randomBytes(6).toString("hex")}`;
      const issuedAt = new Date().toISOString();
      const expiresAt = new Date(Date.now() + 180 * 1000).toISOString();
      const params = { delay_seconds: delay, reason: cleanReason };
      const taskRecord = await repository.createRemoteTask({
        taskId,
        machineId: m.id,
        requestedByUserId: req.user.id,
        taskCode: "SHUTDOWN_WORKSTATION",
        parameters: params,
        reason: `Lote (${scope}): ${cleanReason}`.slice(0, 240),
        status: "DISPATCHED",
        expiresAt,
      });

      const signature = signTaskPayload({
        task_id: taskId,
        machine_id: m.id,
        task_code: "SHUTDOWN_WORKSTATION",
        expires_at: expiresAt,
      });
      socketHub.dispatchTaskToAgent(m.id, {
        task_id: taskId,
        machine_id: m.id,
        task_code: "SHUTDOWN_WORKSTATION",
        parameters: params,
        issued_at: issuedAt,
        expires_at: expiresAt,
        signature,
      });

      const agentSignature = signTaskPayload(
        {
          task_id: taskId,
          machine_id: m.id,
          task_code: "SHUTDOWN_WORKSTATION",
          expires_at: expiresAt,
        },
        m.agent_token_hash,
      );
      const queue = pendingTasksByAgent.get(m.agent_uuid) || [];
      queue.push({
        task_id: taskId,
        machine_id: m.id,
        task_code: "SHUTDOWN_WORKSTATION",
        parameters: params,
        issued_at: issuedAt,
        expires_at: expiresAt,
        signature: agentSignature,
      });
      pendingTasksByAgent.set(m.agent_uuid, queue);
      socketHub.broadcastToDashboard("task:updated", taskRecord);
      dispatchedMachines.push({ id: m.id, hostname: m.hostname, task_id: taskId });
    }

    const skippedCount =
      skippedReasons.offline +
      skippedReasons.server_protected +
      skippedReasons.unit_24h +
      skippedReasons.active_user;

    await repository.recordAuditLog({
      userId: req.user.id,
      actionType: "BULK_SHUTDOWN_DISPATCHED",
      ipAddress: req.ip,
      details: {
        scope_type: scope,
        unit_id: uid,
        sector_id: sid,
        reason: cleanReason,
        delay_seconds: delay,
        dispatched_count: dispatchedMachines.length,
        skipped_count: skippedCount,
        skipped_reasons: skippedReasons,
      },
    });

    return res.json({
      status: "ok",
      scope_type: scope,
      dispatched_count: dispatchedMachines.length,
      skipped_count: skippedCount,
      skipped_reasons: skippedReasons,
      dispatched_machines: dispatchedMachines,
    });
  }),
);

// 20.7 Ligar estação offline remotamente via Wake-on-LAN (Magic Packet UDP pela sonda da unidade) (Ciclo #92)
router.post(
  "/machines/:id/wake",
  requireAuth,
  requireRole(["TECH_N1", "ADMIN_N2"]),
  commandLimiter,
  asyncHandler(async (req, res) => {
    const target = await repository.findMachineById(Number(req.params.id));
    if (!target) {
      return res.status(404).json({ error: "Estação não encontrada." });
    }
    if (Number(target.is_revoked || 0) === 1) {
      return res.status(400).json({ error: "Estação está revogada; reative antes de enviar Wake-on-LAN." });
    }

    const rawMac = String(target.mac_address || "").trim().replace(/-/g, ":").toUpperCase();
    if (!/^([0-9A-F]{2}:){5}[0-9A-F]{2}$/.test(rawMac)) {
      return res.status(400).json({
        error: "Estação não possui endereço MAC válido registrado para Wake-on-LAN.",
      });
    }

    const [unitMachines, probeCfg] = await Promise.all([
      repository.listMachines({ unitId: target.unit_id }),
      repository.getUnitProbeSettingRaw(target.unit_id).catch(() => null),
    ]);

    const candidates = unitMachines.filter(
      (m) =>
        Number(m.id) !== Number(target.id) &&
        Number(m.is_revoked || 0) === 0 &&
        m.health_status !== "OFFLINE",
    );

    if (candidates.length === 0) {
      return res.status(409).json({
        error: "Nenhuma estação online disponível nesta unidade para enviar o pacote Wake-on-LAN na rede local.",
      });
    }

    const pinnedId = probeCfg?.probe_machine_id ? Number(probeCfg.probe_machine_id) : null;
    candidates.sort((a, b) => {
      const aPinned = pinnedId && Number(a.id) === pinnedId ? 1 : 0;
      const bPinned = pinnedId && Number(b.id) === pinnedId ? 1 : 0;
      if (bPinned !== aPinned) return bPinned - aPinned;
      const aVer = String(a.agent_version || "").localeCompare("2.17.0") >= 0 ? 1 : 0;
      const bVer = String(b.agent_version || "").localeCompare("2.17.0") >= 0 ? 1 : 0;
      if (bVer !== aVer) return bVer - aVer;
      const aNorm = a.health_status === "NORMAL" ? 1 : 0;
      const bNorm = b.health_status === "NORMAL" ? 1 : 0;
      if (bNorm !== aNorm) return bNorm - aNorm;
      return Number(a.id) - Number(b.id);
    });

    const probe = candidates[0];
    const wolSpec = TASK_CATALOG.WAKE_ON_LAN;
    const wolCheck = wolSpec.validateParams({
      target_mac: rawMac,
      target_ip: target.ip_address || "",
    });
    if (!wolCheck.valid) {
      return res.status(400).json({ error: wolCheck.error });
    }

    const taskId = `tsk_${crypto.randomBytes(6).toString("hex")}`;
    const issuedAt = new Date().toISOString();
    const expiresAt = new Date(Date.now() + 120 * 1000).toISOString();

    const taskRecord = await repository.createRemoteTask({
      taskId,
      machineId: probe.id,
      requestedByUserId: req.user.id,
      taskCode: "WAKE_ON_LAN",
      parameters: wolCheck.sanitized,
      reason: `Wake-on-LAN para ${target.hostname} (${rawMac})`,
      status: "DISPATCHED",
      expiresAt,
    });

    const signature = signTaskPayload({
      task_id: taskId,
      machine_id: probe.id,
      task_code: "WAKE_ON_LAN",
      expires_at: expiresAt,
    });
    const dispatchOutcome = socketHub.dispatchTaskToAgent(probe.id, {
      task_id: taskId,
      machine_id: probe.id,
      task_code: "WAKE_ON_LAN",
      parameters: wolCheck.sanitized,
      issued_at: issuedAt,
      expires_at: expiresAt,
      signature,
    });

    const agentSignature = signTaskPayload(
      {
        task_id: taskId,
        machine_id: probe.id,
        task_code: "WAKE_ON_LAN",
        expires_at: expiresAt,
      },
      probe.agent_token_hash,
    );
    const queue = pendingTasksByAgent.get(probe.agent_uuid) || [];
    queue.push({
      task_id: taskId,
      machine_id: probe.id,
      task_code: "WAKE_ON_LAN",
      parameters: wolCheck.sanitized,
      issued_at: issuedAt,
      expires_at: expiresAt,
      signature: agentSignature,
    });
    pendingTasksByAgent.set(probe.agent_uuid, queue);

    await repository.recordAuditLog({
      userId: req.user.id,
      machineId: target.id,
      actionType: "WAKE_ON_LAN_DISPATCHED",
      ipAddress: req.ip,
      details: {
        target_machine_id: target.id,
        target_hostname: target.hostname,
        target_mac: rawMac,
        probe_machine_id: probe.id,
        probe_hostname: probe.hostname,
        task_id: taskId,
      },
    });

    let completedTask = null;
    if (!dispatchOutcome.deliveredToSocket && process.env.FORCE_NATIVE_ROUTER !== "1") {
      completedTask = await waitForLiveAgentTaskResult(taskId, 6500);
    }
    if (!completedTask) {
      socketHub.broadcastToDashboard("task:updated", taskRecord);
    }

    return res.json({
      status: "ok",
      target_machine_id: target.id,
      target_hostname: target.hostname,
      target_mac: rawMac,
      probe_machine_id: probe.id,
      probe_hostname: probe.hostname,
      task_id: taskId,
      delivery_mode: completedTask
        ? "native_agent_live_executed"
        : dispatchOutcome.deliveredToSocket
          ? "websocket_agent"
          : "queued_for_agent",
      task: completedTask || taskRecord,
    });
  }),
);

// 20.5 Agente Windows reporta evento de desligamento agendado / adiamento pelo usuário
router.post(
  "/agent/power-event",
  agentPendingLimiter,
  requireAgentAuth,
  asyncHandler(async (req, res) => {
    try {
      const ev = await repository.recordPowerShutdownEvent(req.machine, req.body || {});
      await repository.recordAuditLog({
        machineId: req.machine.id,
        actionType: `AGENT_POWER_${ev.event_type}`,
        ipAddress: req.ip,
        details: {
          schedule_id: ev.schedule_id,
          event_type: ev.event_type,
          details: ev.details,
        },
      });
      socketHub.broadcastToDashboard("power:schedules_updated", {
        action: "event",
        event: ev,
      });
      return res.json({ status: "ok", event: ev });
    } catch (err) {
      return res.status(err.statusCode || 400).json({ error: err.message });
    }
  }),
);

// =============================================================================
// 21. LIMITES CONFIGURAVEIS DE ATENCAO E CRITICIDADE (CICLO #89)
// =============================================================================

router.get(
  "/settings/health-thresholds",
  requireAuth,
  asyncHandler(async (_req, res) => {
    res.setHeader("Cache-Control", "no-store");
    const thresholds = await repository.getHealthAlertThresholds();
    return res.json({ thresholds, defaults: DEFAULT_HEALTH_THRESHOLDS });
  }),
);

router.put(
  "/settings/health-thresholds",
  requireAuth,
  requireRole(["ADMIN_N2"]),
  asyncHandler(async (req, res) => {
    const validation = validateHealthThresholds(req.body || {});
    if (!validation.ok) {
      return res.status(400).json({ error: validation.error });
    }
    const saved = await repository.updateHealthAlertThresholds(validation.thresholds, req.user.id);
    const changed = await repository.reevaluateOnlineMachinesHealth(saved);

    for (const item of changed) {
      const m = item.machine;
      if (item.evaluation?.health_status === "CRITICAL") {
        await repository.findOrCreateActiveAlert({
          machineId: m.id,
          severity: "CRITICAL",
          metricName: item.evaluation.primary_metric,
          message: item.evaluation.reason,
        });
      }
      socketHub.broadcastToDashboard("machine:updated", sanitizeMachine(m));
    }

    await repository.recordAuditLog({
      userId: req.user.id,
      actionType: "HEALTH_THRESHOLDS_UPDATED",
      ipAddress: req.ip,
      details: {
        thresholds: saved,
        reevaluated_count: changed.length,
      },
    });

    socketHub.broadcastToDashboard("settings:health_thresholds_updated", saved);
    return res.json({
      status: "updated",
      thresholds: saved,
      reevaluated_count: changed.length,
    });
  }),
);

module.exports = router;
