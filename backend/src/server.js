try {
  require('dotenv').config();
} catch {
  // Dotenv opcional caso variaveis venham do ambiente/Docker
}
const http = require('http');
const app = require('./app');
const env = require('./config/env');
const repository = require('./database/repository');
const socketHub = require('./realtime/socketHub');
const { triggerN8nIncidentWebhook } = require('./services/n8nWebhookService');
const recordingVault = require('./services/recordingVault');

async function startServer() {
  env.validateProductionConfig();
  const dbStatus = await repository.initialize();

  const server = http.createServer(app);
  let io = null;
  try {
    const { Server } = require('socket.io');
    io = new Server(server, {
      cors: {
        origin: env.corsOrigin,
        methods: ['GET', 'POST'],
      },
    });
    socketHub.attach(io);
  } catch {
    // Opera em modo REST + Event Hub interno caso socket.io ainda nao esteja instalado localmente
  }

  // Worker periódico de presença OFFLINE e expiração de tarefas remotas (a cada 10s)
  const offlineTimer = setInterval(async () => {
    try {
      // Mantém last_seen_at atualizado para agentes com WebSocket ativo
      for (const [, sock] of socketHub.connectedAgents.entries()) {
        if (sock?.connected && sock?.machine?.agent_uuid) {
          await repository.touchAgentPresence(sock.machine.agent_uuid);
        }
      }

      const newlyOffline = await repository.markStaleMachinesOffline(
        env.offlineThresholdSeconds
      );
      for (const machine of newlyOffline) {
        socketHub.broadcastToDashboard('machine:updated', machine);
      }

      const expiredTasks = await repository.expireStaleRemoteTasks();
      for (const task of expiredTasks) {
        socketHub.broadcastToDashboard('task:updated', task);
      }
    } catch {
      // Falha silenciosa para não interromper o loop
    }
  }, 10000);
  offlineTimer.unref();

  // Alerta automático para estações inativas há mais de 24h (a cada 60s para poupar CPU/MySQL)
  const inactivityTimer = setInterval(async () => {
    try {
      const inactivityAlerts = await repository.checkInactiveMachinesAndAlert(
        env.inactivityAlertSeconds
      );
      for (const { alert, machine } of inactivityAlerts) {
        try {
          const webhookOutcome = await triggerN8nIncidentWebhook({
            alert,
            machine,
            unit: {
              id: machine.unit_id,
              code: machine.unit_code,
              name: machine.unit_name,
              unit_type: machine.unit_type,
            },
            sector: {
              id: machine.sector_id,
              name: machine.sector_name,
            },
          });
          await repository.markAlertNotified(alert.id, webhookOutcome.external_ticket_id);
          alert.n8n_notified = 1;
          alert.external_ticket_id = webhookOutcome.external_ticket_id;
        } catch {
          // Segue emitindo no dashboard mesmo se webhook falhar
        }
        socketHub.broadcastToDashboard('alert:triggered', {
          ...alert,
          hostname: machine.hostname,
          unit_name: machine.unit_name,
          sector_name: machine.sector_name,
        });
      }
    } catch {
      // Falha silenciosa para não interromper o loop
    }
  }, 60000);
  inactivityTimer.unref();

  // Worker periódico de acumulação horária real de energia elétrica (Ciclo #73 — a cada 60s)
  const energyTimer = setInterval(async () => {
    try {
      const sampleRes = await repository.sampleFleetEnergyTick(new Date(), { deltaMinutes: 1 });
      if (sampleRes.sampled_assets > 0) {
        socketHub.broadcastToDashboard('energy:updated', {
          reason: 'tick',
          sampled_assets: sampleRes.sampled_assets,
          hour_bucket_utc: sampleRes.hour_bucket_utc,
        });
      }
    } catch {
      // Falha silenciosa para não interromper o loop
    }
  }, 60000);
  energyTimer.unref();

  // Worker periódico de expurgo/retenção e compactação MP4 H.264 retroativa (Ciclos #78 e #83)
  recordingVault
    .getFfmpegDiagnostics()
    .then((diag) => {
      if (diag.available) {
        console.log(`[RMM-Backend] FFmpeg ativo: v${diag.version || 'desconhecida'} (compactação VFR MP4 H.264 habilitada)`);
      } else {
        console.warn('[RMM-Backend] FFmpeg indisponível neste ambiente — gravações operarão em fallback FRAMES.');
      }
    })
    .catch(() => {});

  const runRecordingJanitorSafe = async () => {
    try {
      await repository.runRecordingRetentionJanitor();
    } catch {
      // Falha silenciosa para não interromper o servidor
    }
  };
  const recordingJanitorStartup = setTimeout(runRecordingJanitorSafe, 15000);
  recordingJanitorStartup.unref();
  const recordingJanitorTimer = setInterval(runRecordingJanitorSafe, 60 * 60 * 1000);
  recordingJanitorTimer.unref();

  let recompressRunning = false;
  const runRecordingRecompressSafe = async () => {
    if (recompressRunning) return;
    recompressRunning = true;
    try {
      const res = await repository.recompressPendingFrameRecordings({ limit: 5 });
      if (res.converted > 0) {
        console.log(
          `[RMM-Backend] Compactação retroativa MP4 concluída: ${res.converted} vídeo(s) convertido(s), ${(res.bytes_saved / (1024 * 1024)).toFixed(2)} MB liberados.`
        );
      }
    } catch (err) {
      console.error('[RMM-Backend] Erro no worker de compactação MP4:', err?.message || err);
    } finally {
      recompressRunning = false;
    }
  };
  const recordingRecompressStartup = setTimeout(runRecordingRecompressSafe, 20000);
  recordingRecompressStartup.unref();
  const recordingRecompressTimer = setInterval(runRecordingRecompressSafe, 5 * 60 * 1000);
  recordingRecompressTimer.unref();

  return new Promise((resolve) => {
    server.listen(env.port, () => {
      console.log(
        `[RMM-Backend] Servidor iniciado na porta ${env.port} (DB Mode: ${dbStatus.mode})`
      );
      resolve({ server, io });
    });
  });
}

if (require.main === module) {
  startServer().catch((err) => {
    console.error(err?.message || err);
    process.exit(1);
  });
}

module.exports = { startServer };
