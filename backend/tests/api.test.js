const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('crypto');
const path = require('path');
const { execFileSync } = require('child_process');

process.env.DB_MODE = 'memory';
process.env.FORCE_NATIVE_ROUTER = '1';

const app = require('../src/app');
const repository = require('../src/database/repository');
const socketHub = require('../src/realtime/socketHub');
const { signTaskPayload, verifyTaskSignature } = require('../src/config/taskCatalog');
const {
  createJwtToken,
  hashPassword,
  verifyPassword,
  isLegacyPasswordHash,
} = require('../src/middlewares/auth');
const env = require('../src/config/env');
const { executeAuthorizedTask } = require('../../agent/src/tasks/taskExecutor');
const { collectTelemetrySnapshot } = require('../../agent/src/collectors/systemCollector');

async function requestJson(method, path, { headers = {}, body } = {}) {
  const normalizedHeaders = {};
  for (const [k, v] of Object.entries(headers)) {
    normalizedHeaders[k.toLowerCase()] = v;
  }

  return new Promise((resolve, reject) => {
    const req = {
      method,
      url: path,
      headers: normalizedHeaders,
      body: body !== undefined ? body : {},
      socket: { remoteAddress: '127.0.0.1' },
    };

    const resHeaders = {};
    const res = {
      statusCode: 200,
      headersSent: false,
      writableEnded: false,
      setHeader(k, v) {
        resHeaders[k.toLowerCase()] = v;
      },
      end(payload) {
        this.writableEnded = true;
        this.headersSent = true;
        const rawText = Buffer.isBuffer(payload)
          ? payload.toString('utf8')
          : typeof payload === 'string'
            ? payload
            : '';
        let parsed = {};
        try {
          parsed = rawText ? JSON.parse(rawText) : {};
        } catch {
          parsed = {};
        }
        resolve({ status: this.statusCode, data: parsed, text: rawText, headers: resHeaders });
      },
    };

    Promise.resolve(app(req, res)).catch(reject);
  });
}

async function enrollTestMachine() {
  repository.resetMemoryStore();
  return repository.enrollNewAgentMachine({
    agentUuid: 'agt-usf-nso-rec01',
    agentToken: 'tok-usf-nso-rec01-secret',
    unitId: 1,
    sectorId: 1,
    inventory: {
      hostname: 'USF-NSO-REC01',
      ip_address: '10.14.1.11',
    },
  });
}

test.before(async () => {
  await repository.initialize();
});

test('1. Healthcheck e repositório limpo sem máquinas virtuais pré-criadas', async () => {
  repository.resetMemoryStore();
  assert.equal(repository.machines.length, 0);
  const res = await requestJson('GET', '/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.data.status, 'ok');
});

test('2. Autenticação JWT e bloqueio de credenciais inválidas', async () => {
  const fail = await requestJson('POST', '/api/auth/login', {
    body: { email: 'admin@ipojuca.pe.gov.br', password: 'wrong' },
  });
  assert.equal(fail.status, 401);

  const ok = await requestJson('POST', '/api/auth/login', {
    body: { email: 'suporte@ipojuca.pe.gov.br', password: 'Suporte@Rmm2026' },
  });
  assert.equal(ok.status, 200);
  assert.ok(ok.data.token);
  assert.equal(ok.data.user.role, 'TECH_N1');
});

test('3. CA-01 e CA-03: Heartbeat Crítico atualiza estado e gera Alerta n8n sem duplicidade', async () => {
  await enrollTestMachine();

  const hbPayload = {
    agent_version: '1.0.0',
    inventory: {
      hostname: 'USF-NSO-REC01',
      ip_address: '10.14.1.11',
    },
    metrics: {
      cpu_usage_pct: 40.0,
      ram_usage_pct: 60.0,
      disk_usage_pct: 97.2,
      temperature_c: 55.0,
      uptime_seconds: 3600,
      spooler_running: true,
    },
  };

  const first = await requestJson('POST', '/api/heartbeat', {
    headers: {
      'X-Agent-Uuid': 'agt-usf-nso-rec01',
      'X-Agent-Token': 'tok-usf-nso-rec01-secret',
    },
    body: hbPayload,
  });

  assert.equal(first.status, 200);
  assert.equal(first.data.health_status, 'CRITICAL');
  assert.ok(first.data.alert);
  const firstAlertId = first.data.alert.id;

  const second = await requestJson('POST', '/api/heartbeat', {
    headers: {
      'X-Agent-Uuid': 'agt-usf-nso-rec01',
      'X-Agent-Token': 'tok-usf-nso-rec01-secret',
    },
    body: hbPayload,
  });

  assert.equal(second.status, 200);
  assert.equal(second.data.alert.id, firstAlertId);
});

test('4. CA-02: Detecção automática de máquina OFFLINE após expiração de heartbeat', async () => {
  const m = await enrollTestMachine();
  m.last_seen_at = new Date(Date.now() - 20000 * 1000).toISOString();
  const newlyOffline = await repository.markStaleMachinesOffline(15000);
  assert.equal(newlyOffline.length, 1);
  assert.equal(newlyOffline[0].id, m.id);
  assert.equal(newlyOffline[0].health_status, 'OFFLINE');
});

test('5. CA-04, CA-05 e CA-06: Controle RBAC e Bloqueio de Comandos PowerShell Arbitrários', async () => {
  const m = await enrollTestMachine();

  const viewerLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'gestao@ipojuca.pe.gov.br', password: 'Gestao@Rmm2026' },
  });
  const techLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'suporte@ipojuca.pe.gov.br', password: 'Suporte@Rmm2026' },
  });

  const viewerCmd = await requestJson('POST', '/api/command', {
    headers: { Authorization: `Bearer ${viewerLogin.data.token}` },
    body: { machine_id: m.id, task_code: 'CLEAR_TEMP_CACHE' },
  });
  assert.equal(viewerCmd.status, 403);

  const arbitraryPs = await requestJson('POST', '/api/command', {
    headers: { Authorization: `Bearer ${techLogin.data.token}` },
    body: {
      machine_id: m.id,
      powershell: 'Remove-Item -Recurse -Force C:\\*',
    },
  });
  assert.equal(arbitraryPs.status, 403);

  const highRiskAttempt = await requestJson('POST', '/api/command', {
    headers: { Authorization: `Bearer ${techLogin.data.token}` },
    body: {
      machine_id: m.id,
      task_code: 'INSTALL_APPROVED_PRINTER',
      parameters: { printer_ip: '10.14.1.200', printer_name: 'HP_RECEPCAO' },
    },
  });
  assert.equal(highRiskAttempt.status, 403);

  const validTask = await requestJson('POST', '/api/command', {
    headers: { Authorization: `Bearer ${techLogin.data.token}` },
    body: {
      machine_id: m.id,
      task_code: 'CLEAR_TEMP_CACHE',
      parameters: { include_system_temp: true },
      reason: 'Limpeza preventiva',
    },
  });
  assert.equal(validTask.status, 202);
  assert.equal(validTask.data.delivery_mode, 'queued_for_agent');
  assert.equal(validTask.data.task.task_code, 'CLEAR_TEMP_CACHE');
  assert.equal(validTask.data.task.status, 'DISPATCHED');

  // Agente autenticado consulta fila, verifica assinatura individual e confirma execução real
  const polled = await requestJson('GET', '/api/agent/pending', {
    headers: {
      'X-Agent-Uuid': 'agt-usf-nso-rec01',
      'X-Agent-Token': 'tok-usf-nso-rec01-secret',
    },
  });
  assert.equal(polled.status, 200);
  assert.equal(polled.data.tasks.length, 1);
  assert.equal(polled.data.tasks[0].task_id, validTask.data.task.task_id);
  assert.equal(
    verifyTaskSignature(polled.data.tasks[0], m.agent_token_hash),
    true
  );

  const report = await requestJson('POST', '/api/agent/task-result', {
    headers: {
      'X-Agent-Uuid': 'agt-usf-nso-rec01',
      'X-Agent-Token': 'tok-usf-nso-rec01-secret',
    },
    body: {
      task_id: validTask.data.task.task_id,
      status: 'COMPLETED',
      exit_code: 0,
      output_summary: 'Limpeza concluída no agente Windows.',
    },
  });
  assert.equal(report.status, 200);
  assert.equal(report.data.task.status, 'COMPLETED');
});

test('6. Despacho WebSocket Simulado Backend <-> Agente Windows e Diagnóstico Completo', async () => {
  const m = await enrollTestMachine();

  socketHub.connectedAgents.set(m.id, {
    connected: true,
    emit(event, payload) {
      if (event === 'task:execute') {
        executeAuthorizedTask(payload, env.taskSigningSecret).then((res) => {
          repository.completeRemoteTask({
            taskId: res.task_id,
            status: res.status,
            exitCode: res.exit_code,
            outputSummary: res.output_summary,
          });
        });
      }
    },
  });

  const adminLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'admin@ipojuca.pe.gov.br', password: 'Admin@Rmm2026' },
  });

  const dispatchRes = await requestJson('POST', '/api/command', {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
    body: {
      machine_id: m.id,
      task_code: 'INSTALL_APPROVED_PRINTER',
      parameters: { printer_ip: '10.14.1.250', printer_name: 'BROTHER_USF_01' },
    },
  });

  assert.equal(dispatchRes.status, 202);
  assert.equal(dispatchRes.data.delivery_mode, 'websocket_agent');

  await new Promise((r) => setTimeout(r, 50));

  const diag = await requestJson('GET', `/api/machines/${m.id}/diagnostics`, {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
  });
  assert.equal(diag.status, 200);
  const completedTask = diag.data.tasks.find(
    (t) => t.task_id === dispatchRes.data.task.task_id
  );
  assert.equal(completedTask.status, 'COMPLETED');
  assert.match(completedTask.output_summary, /BROTHER_USF_01/);

  socketHub.connectedAgents.delete(m.id);
});

test('7. Agente Windows: Coleta de Telemetria LGPD-Safe e Rejeição de Replay/Assinatura Inválida', async () => {
  const snapshot = await collectTelemetrySnapshot({ skipNativeQueries: true });
  assert.ok(snapshot.inventory.hostname);
  assert.equal(typeof snapshot.metrics.cpu_usage_pct, 'number');

  const expiresAt = new Date(Date.now() + 60000).toISOString();
  const taskPayload = {
    task_id: 'tsk_unit_replay_test',
    machine_id: 1,
    task_code: 'RESTART_SPOOLER',
    parameters: {},
    expires_at: expiresAt,
    signature: signTaskPayload({
      task_id: 'tsk_unit_replay_test',
      machine_id: 1,
      task_code: 'RESTART_SPOOLER',
      expires_at: expiresAt,
    }),
  };

  const firstExec = await executeAuthorizedTask(taskPayload, env.taskSigningSecret);
  assert.equal(firstExec.status, 'COMPLETED');

  const replayExec = await executeAuthorizedTask(taskPayload, env.taskSigningSecret);
  assert.equal(replayExec.status, 'FAILED');
  assert.equal(replayExec.exit_code, 409);

  const tamperedExec = await executeAuthorizedTask(
    { ...taskPayload, task_id: 'tsk_tampered_01', signature: '0'.repeat(64) },
    env.taskSigningSecret
  );
  assert.equal(tamperedExec.status, 'FAILED');
  assert.equal(tamperedExec.exit_code, 401);
});

test('8. Auto-Enrollment de Máquina Real e Botão Manual de Coleta de Telemetria Sob Demanda', async () => {
  repository.resetMemoryStore();

  const enrollRes = await requestJson('POST', '/api/heartbeat', {
    headers: {
      'X-Agent-Uuid': 'agt-win-posto-teste01',
      'X-Agent-Token': 'tok-posto-teste01-secret',
      'X-Enrollment-Key': 'rmm-ipojuca-enroll-2026',
    },
    body: {
      agent_version: '1.0.0',
      unit_id: 1,
      sector_id: 1,
      inventory: {
        hostname: 'USF-TESTE-PC01',
        ip_address: '10.14.1.99',
      },
      metrics: {
        cpu_usage_pct: 18.5,
        ram_usage_pct: 44.0,
        disk_usage_pct: 51.0,
        temperature_c: 46.0,
        uptime_seconds: 120,
        spooler_running: true,
      },
    },
  });

  assert.equal(enrollRes.status, 200);
  assert.equal(enrollRes.data.health_status, 'NORMAL');
  const newMachineId = enrollRes.data.machine_id;

  const techLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'suporte@ipojuca.pe.gov.br', password: 'Suporte@Rmm2026' },
  });

  const refreshRes = await requestJson(
    'POST',
    `/api/machines/${newMachineId}/refresh-telemetry`,
    {
      headers: { Authorization: `Bearer ${techLogin.data.token}` },
    }
  );
  assert.equal(refreshRes.status, 200);
  assert.equal(refreshRes.data.status, 'ok');

  const verRes = await requestJson('GET', '/api/agent/version');
  assert.equal(verRes.status, 200);
  assert.equal(verRes.data.latest_version, '2.22.0-native-exe');
  assert.match(String(verRes.data.sha256 || ''), /^[a-f0-9]{64}$/i);

  const updateRes = await requestJson(
    'POST',
    `/api/machines/${newMachineId}/update-agent`,
    {
      headers: { Authorization: `Bearer ${techLogin.data.token}` },
    }
  );
  assert.equal(updateRes.status, 200);
  assert.equal(updateRes.data.status, 'ok');

  const pollRes = await requestJson(
    'GET',
    '/api/agent/pending?agent_uuid=agt-win-posto-teste01&agent_version=2.0.0-native-exe&idle_seconds=420',
    {
      headers: {
        'X-Agent-Uuid': 'agt-win-posto-teste01',
        'X-Agent-Token': 'tok-posto-teste01-secret',
      },
    }
  );
  assert.equal(pollRes.status, 200);
  assert.equal(pollRes.data.update_requested, true);

  // Anti-downgrade: versão igual ou superior à do servidor NÃO recebe auto-update
  const pollSameVer = await requestJson(
    'GET',
    '/api/agent/pending?agent_uuid=agt-win-posto-teste01&agent_version=2.22.0-native-exe&idle_seconds=10',
    {
      headers: {
        'X-Agent-Uuid': 'agt-win-posto-teste01',
        'X-Agent-Token': 'tok-posto-teste01-secret',
      },
    }
  );
  assert.equal(pollSameVer.status, 200);
  assert.equal(pollSameVer.data.update_requested, false);

  const pollNewerVer = await requestJson(
    'GET',
    '/api/agent/pending?agent_uuid=agt-win-posto-teste01&agent_version=2.99.0-native-exe&idle_seconds=420',
    {
      headers: {
        'X-Agent-Uuid': 'agt-win-posto-teste01',
        'X-Agent-Token': 'tok-posto-teste01-secret',
      },
    }
  );
  assert.equal(pollNewerVer.status, 200);
  assert.equal(pollNewerVer.data.update_requested, false);

  const diagRes = await requestJson('GET', `/api/machines/${newMachineId}/diagnostics`, {
    headers: { Authorization: `Bearer ${techLogin.data.token}` },
  });
  assert.equal(diagRes.status, 200);
  assert.equal(diagRes.data.machine.idle_seconds, 420);
});


test('9. Ciclo #26 (CA-107 a CA-113): CRUD Completo de Unidades e Setores, Alocação 3D Anti-Colisão e RBAC', async () => {
  const m = await enrollTestMachine();

  const viewerLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'gestao@ipojuca.pe.gov.br', password: 'Gestao@Rmm2026' },
  });
  const adminLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'admin@ipojuca.pe.gov.br', password: 'Admin@Rmm2026' },
  });

  // 1. RBAC (CA-113): VIEWER não pode criar/editar/excluir unidades ou setores
  const viewerCreateUnit = await requestJson('POST', '/api/units', {
    headers: { Authorization: `Bearer ${viewerLogin.data.token}` },
    body: { name: 'USF Não Autorizada', unit_type: 'USF' },
  });
  assert.equal(viewerCreateUnit.status, 403);

  const viewerCreateSector = await requestJson('POST', '/api/units/1/sectors', {
    headers: { Authorization: `Bearer ${viewerLogin.data.token}` },
    body: { name: 'Setor Não Autorizado', room_theme: 'CONS' },
  });
  assert.equal(viewerCreateSector.status, 403);

  // 2. Criar Nova Unidade (CA-107)
  const createUnitRes = await requestJson('POST', '/api/units', {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
    body: {
      name: 'USF Camela',
      code: 'USF-CAM',
      unit_type: 'UPA',
      address: 'Distrito de Camela, Ipojuca - PE',
      create_default_sectors: true,
    },
  });
  assert.equal(createUnitRes.status, 201);
  assert.equal(createUnitRes.data.unit.code, 'USF-CAM');
  assert.equal(createUnitRes.data.unit.unit_type, 'UPA');
  assert.equal(createUnitRes.data.unit.sectors.length, 4);
  const createdUnitId = createUnitRes.data.unit.id;
  const createdUnitFirstSectorId = createUnitRes.data.unit.sectors[0].id;

  // 3. Editar Unidade (CA-108)
  const editUnitRes = await requestJson('PUT', `/api/units/${createdUnitId}`, {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
    body: {
      name: 'UPA Camela 24h',
      code: 'UPA-CAM',
      unit_type: 'UPA',
      address: 'Rodovia PE-60, Camela, Ipojuca - PE',
    },
  });
  assert.equal(editUnitRes.status, 200);
  assert.equal(editUnitRes.data.unit.name, 'UPA Camela 24h');
  assert.equal(editUnitRes.data.unit.code, 'UPA-CAM');

  // 4. Criar 5º e 6º Setores na Unidade 1 com Alocação Balanceada por Corredor Sem Colisão (CA-110 / Ciclo #68)
  const sec5Res = await requestJson('POST', '/api/units/1/sectors', {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
    body: {
      name: 'Sala de Vacinação Especial',
      code: 'VAC-01',
      room_theme: 'FARM',
    },
  });
  assert.equal(sec5Res.status, 201);
  assert.equal(sec5Res.data.sector.bounds_x, 13.5);
  assert.equal(sec5Res.data.sector.bounds_z, -5.5);

  const sec6Res = await requestJson('POST', '/api/units/1/sectors', {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
    body: {
      name: 'CPD / Sala Técnica',
      code: 'CPD-01',
      room_theme: 'TI',
    },
  });
  assert.equal(sec6Res.status, 201);
  assert.equal(sec6Res.data.sector.bounds_x, 13.5);
  assert.equal(sec6Res.data.sector.bounds_z, 1.5);

  // Bloqueio de sigla duplicada na mesma unidade
  const dupSecRes = await requestJson('POST', '/api/units/1/sectors', {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
    body: { name: 'Duplicado', code: 'VAC-01', room_theme: 'FARM' },
  });
  assert.equal(dupSecRes.status, 409);

  // 5. Editar Setor (CA-111)
  const editSec5Res = await requestJson('PUT', `/api/sectors/${sec5Res.data.sector.id}`, {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
    body: {
      name: 'Imunização & Vacinas',
      code: 'VAC-01',
      room_theme: 'FARM',
      width_3d: 9.0,
      depth_3d: 5.0,
    },
  });
  assert.equal(editSec5Res.status, 200);
  assert.equal(editSec5Res.data.sector.name, 'Imunização & Vacinas');

  // 6. Alocar PC no novo setor e Excluir Setor com Realocação Segura (CA-111 / CA-112)
  const moveToSec5 = await requestJson('POST', `/api/machines/${m.id}/location`, {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
    body: { unit_id: 1, sector_id: sec5Res.data.sector.id },
  });
  assert.equal(moveToSec5.status, 200);
  assert.equal(moveToSec5.data.machine.sector_id, sec5Res.data.sector.id);

  const delSec5Res = await requestJson(
    'DELETE',
    `/api/sectors/${sec5Res.data.sector.id}`,
    {
      headers: { Authorization: `Bearer ${adminLogin.data.token}` },
      body: { target_sector_id: 1 },
    }
  );
  assert.equal(delSec5Res.status, 200);
  assert.equal(delSec5Res.data.relocated_machines_count, 1);

  const relocatedCheck = await repository.findMachineById(m.id);
  assert.equal(relocatedCheck.sector_id, 1);

  // Excluir setor vazio 6
  const delSec6Res = await requestJson('DELETE', `/api/sectors/${sec6Res.data.sector.id}`, {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
  });
  assert.equal(delSec6Res.status, 200);

  // 7. Alocar PC na Nova Unidade e Excluir Unidade com Realocação (CA-109)
  const moveToNewUnit = await requestJson('POST', `/api/machines/${m.id}/location`, {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
    body: { unit_id: createdUnitId, sector_id: createdUnitFirstSectorId },
  });
  assert.equal(moveToNewUnit.status, 200);
  assert.equal(moveToNewUnit.data.machine.unit_id, createdUnitId);

  const delUnitRes = await requestJson('DELETE', `/api/units/${createdUnitId}`, {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
    body: { target_unit_id: 1 },
  });
  assert.equal(delUnitRes.status, 200);
  assert.equal(delUnitRes.data.relocated_machines_count, 1);

  const finalMachineState = await repository.findMachineById(m.id);
  assert.equal(finalMachineState.unit_id, 1);

  // 8. Verificar Trilha de Auditoria Completa (RF-106)
  const logs = await repository.listAuditLogs(20);
  const actions = logs.map((l) => l.action_type);
  for (const expected of [
    'UNIT_CREATED',
    'UNIT_UPDATED',
    'UNIT_DELETED',
    'SECTOR_CREATED',
    'SECTOR_UPDATED',
    'SECTOR_DELETED',
  ]) {
    assert.ok(actions.includes(expected), `Audit log deve conter ${expected}`);
  }
});

test('10. Ciclo #27 (CA-124 a CA-128): identidade de hardware, Upsert por serial/MAC, rebind auditado e histórico', async () => {
  const {
    normalizeSerial,
    normalizeMac,
    computeHardwareIdentity,
  } = require('../src/services/hardwareIdentity');
  const { parseInventoryJson } = require('../../agent/src/collectors/hardwareInventory');

  assert.equal(normalizeSerial('To be filled by O.E.M.'), null);
  assert.equal(normalizeSerial('Default string'), null);
  assert.equal(normalizeSerial('0'), null);
  assert.equal(normalizeSerial('SN-DESKTOP01'), null);
  assert.equal(normalizeSerial(' PE03KB4C '), 'PE03KB4C');
  assert.equal(normalizeMac('a4-bb-6d-12-34-56'), 'A4:BB:6D:12:34:56');
  assert.equal(normalizeMac('00:00:00:00:00:00'), null);

  const byMac = computeHardwareIdentity({ serial_number: 'Default string', mac_address: 'A4:BB:6D:12:34:56' });
  assert.equal(byMac.identity_confidence, 'MEDIUM');
  assert.equal(byMac.serial_number, null);
  const none = computeHardwareIdentity({});
  assert.equal(none.hardware_key, null);
  assert.equal(none.identity_confidence, 'LOW');

  const parsed = parseInventoryJson(
    JSON.stringify({ serial: 'ABC1234', manufacturer: 'Dell Inc.', model: 'OptiPlex', ram_bytes: 8589934592, disk_media: 4, cpu_cores: 4 })
  );
  assert.equal(parsed.ram_total_mb, 8192);
  assert.equal(parsed.disk_type, 'SSD');
  assert.equal(parsed.cpu_model, null);
  assert.equal(parsed.os_version, null);

  repository.resetMemoryStore();
  const send = (uuid, token, inventory, extra = {}) =>
    requestJson('POST', '/api/heartbeat', {
      headers: {
        'X-Agent-Uuid': uuid,
        'X-Agent-Token': token,
        'X-Enrollment-Key': env.agentEnrollmentKey,
      },
      body: {
        agent_version: '2.2.0',
        unit_id: 1,
        sector_id: 1,
        inventory,
        metrics: { cpu_usage_pct: 10, ram_usage_pct: 20, disk_usage_pct: 30, uptime_seconds: 60 },
        ...extra,
      },
    });

  const inv = {
    hostname: 'USF-REC01',
    serial_number: 'ABC1234',
    smbios_uuid: '4C4C4544-0042-3510-8051-B8C04F373232',
    mac_address: 'A4:BB:6D:12:34:56',
    ip_address: '10.20.1.15',
    cpu_model: 'Intel i5',
    ram_total_mb: 8192,
    disk_type: 'SSD',
    disk_total_gb: 238,
  };

  const first = await send('agt-a', 'tok-a', inv);
  assert.equal(first.status, 200);
  const machineId = first.data.machine_id;

  const stored = await repository.findMachineById(machineId);
  assert.equal(stored.identity_confidence, 'HIGH');
  assert.equal(stored.serial_number, 'ABC1234');

  const moved = await repository.updateMachineLocation(machineId, { unitId: 2, sectorId: 6 });
  assert.ok(moved);

  // Proteção S-04: tentativa de rebind enquanto máquina está ativa ONLINE deve ser bloqueada (409)
  const hijackAttempt = await send('agt-hijack', 'tok-hijack', { ...inv, hostname: 'USF-HIJACK' });
  assert.equal(hijackAttempt.status, 409);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'SECURITY_BLOCKED_ACTIVE_AGENT_REBIND'));

  // Após máquina ficar OFFLINE (formatação/desconexão), reinstalação legítima rebinda sem duplicar
  await repository.markMachineOfflineById(machineId);
  const reinstall = await send('agt-b', 'tok-b', { ...inv, hostname: 'USF-REC01-NEW', ram_total_mb: 16384 });
  assert.equal(reinstall.status, 200);
  assert.equal(reinstall.data.machine_id, machineId);
  assert.equal((await repository.listMachines()).length, 1);

  const rebound = await repository.findMachineById(machineId);
  assert.equal(rebound.agent_uuid, 'agt-b');
  assert.equal(rebound.unit_id, 2);
  assert.equal(rebound.sector_id, 6);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'AGENT_REBOUND'));

  await repository.markMachineOfflineById(machineId);
  const oldAgent = await send('agt-a', 'tok-a', inv, {});
  assert.equal(oldAgent.status, 200);
  assert.equal((await repository.listMachines()).length, 1, 'agente antigo reenvia com serial já existente quando offline: rebind, sem duplicata');

  const changes = await repository.listInventoryChanges(machineId);
  assert.ok(changes.some((c) => c.field_name === 'ram_total_mb' && c.old_value === '8192' && c.new_value === '16384'));

  await repository.markMachineOfflineById(machineId);
  const spoof = await send('agt-evil', 'tok-evil', { ...inv, smbios_uuid: '11111111-2222-3333-4444-555555555555' });
  assert.equal(spoof.status, 409);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'HARDWARE_KEY_CONFLICT'));
  assert.equal((await repository.listMachines()).length, 1);

  const refresh = await send('agt-a', 'tok-a', { hostname: 'USF-REC01-NEW', serial_number: 'To be filled by O.E.M.', ip_address: '10.20.1.16' });
  assert.equal(refresh.status, 200);
  const kept = await repository.findMachineById(machineId);
  assert.equal(kept.serial_number, 'ABC1234');
  assert.equal(kept.ip_address, '10.20.1.16');
  assert.equal(kept.unit_id, 2);
});

test('11. Ciclo #28 (CA-131 a CA-133): exclusão de unidade/setor não deixa vínculo órfão e valida setor de destino', async () => {
  const adminLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'admin@ipojuca.pe.gov.br', password: 'Admin@Rmm2026' },
  });
  const token = adminLogin.data.token;
  const auth = { Authorization: `Bearer ${token}` };

  const unitA = await requestJson('POST', '/api/units', {
    headers: auth,
    body: { name: 'USF Origem Teste', code: 'USF-ORIG-T', unit_type: 'USF', create_default_sectors: true },
  });
  assert.equal(unitA.status, 201);
  const unitB = await requestJson('POST', '/api/units', {
    headers: auth,
    body: { name: 'USF Destino Teste', code: 'USF-DEST-T', unit_type: 'USF', create_default_sectors: true },
  });
  assert.equal(unitB.status, 201);
  const sectorA = unitA.data.unit.sectors[0];
  const sectorB = unitB.data.unit.sectors[0];

  const machine = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-crud-28',
    agentToken: 'tok-crud-28',
    unitId: unitA.data.unit.id,
    sectorId: sectorA.id,
    inventory: { hostname: 'PC-CRUD-28', serial_number: 'CRUD28SN', ram_total_mb: 4096, disk_total_gb: 120 },
  });
  assert.ok(machine.id);

  const crossUnit = await requestJson('DELETE', `/api/sectors/${sectorA.id}?target_sector_id=${sectorB.id}`, {
    headers: auth,
  });
  assert.equal(crossUnit.status, 400);
  assert.ok(await repository.findSectorById(sectorA.id));

  const deleteUnit = await requestJson(
    `DELETE`,
    `/api/units/${unitA.data.unit.id}?target_unit_id=${unitB.data.unit.id}&target_sector_id=${sectorB.id}`,
    { headers: auth }
  );
  assert.equal(deleteUnit.status, 200);
  assert.equal(deleteUnit.data.relocated_machines_count, 1);
  assert.equal(await repository.findUnitById(unitA.data.unit.id), null);
  assert.equal((await repository.listSectorsByUnit(unitA.data.unit.id)).length, 0);

  const relocated = await repository.findMachineById(machine.id);
  assert.equal(relocated.unit_id, unitB.data.unit.id);
  assert.equal(relocated.sector_id, sectorB.id);

  const sectorC = await requestJson('POST', `/api/units/${unitB.data.unit.id}/sectors`, {
    headers: auth,
    body: { name: 'Sala Exclusão', code: 'DEL-T', room_theme: 'CONS' },
  });
  assert.equal(sectorC.status, 201);
  const delSector = await requestJson(
    'DELETE',
    `/api/sectors/${sectorC.data.sector.id}?target_sector_id=${sectorB.id}`,
    { headers: auth }
  );
  assert.equal(delSector.status, 200);
  assert.equal(await repository.findSectorById(sectorC.data.sector.id), null);
});

test('12. Ciclo #29 (CA-136 a CA-139): catalogo de impressoras homologadas e parametros de instalacao', async () => {
  const adminLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'admin@ipojuca.pe.gov.br', password: 'Admin@Rmm2026' },
  });
  const token = adminLogin.data.token;
  const auth = { Authorization: `Bearer ${token}` };

  const list = await requestJson('GET', '/api/printers?unit_id=1', { headers: auth });
  assert.equal(list.status, 200);
  assert.ok(Array.isArray(list.data.printers));

  const noAuth = await requestJson('GET', '/api/printers');
  assert.equal(noAuth.status, 401);

  const machine = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-printer-29',
    agentToken: 'tok-printer-29',
    unitId: 1,
    sectorId: 1,
    inventory: { hostname: 'PC-PRINTER-29', serial_number: 'PRN29SN', ram_total_mb: 4096, disk_total_gb: 120 },
  });

  // Ciclo #30: impressoras reais descobertas na LAN chegam pelo heartbeat
  const hb = await requestJson('POST', '/api/heartbeat', {
    headers: {
      'X-Agent-Uuid': 'agt-printer-29',
      'X-Agent-Token': 'tok-printer-29',
    },
    body: {
      agent_version: '2.4.0',
      inventory: { hostname: 'PC-PRINTER-29', serial_number: 'PRN29SN' },
      metrics: { cpu_usage_pct: 5, ram_usage_pct: 20, disk_usage_pct: 30, uptime_seconds: 60 },
      printers: [
        { ip_address: '10.200.33.18', name: 'IMPRESSORA-18', port: 9100, source: 'NETWORK' },
        { ip_address: '10.200.33.60', name: 'IMPRESSORA-60', port: 9100, source: 'NETWORK' },
      ],
    },
  });
  assert.equal(hb.status, 200);

  const withDiscovery = await requestJson('GET', `/api/printers?unit_id=1&machine_id=${machine.id}`, {
    headers: auth,
  });
  assert.equal(withDiscovery.status, 200);
  const discovered = withDiscovery.data.printers.filter((p) => p.source === 'NETWORK');
  assert.equal(discovered.length, 2);
  assert.ok(discovered.some((p) => p.ip_address === '10.200.33.18'));
  const printer = discovered[0];

  const withoutParams = await requestJson('POST', '/api/command', {
    headers: auth,
    body: { machine_id: machine.id, task_code: 'INSTALL_APPROVED_PRINTER', parameters: {} },
  });
  assert.equal(withoutParams.status, 400);

  const withParams = await requestJson('POST', '/api/command', {
    headers: auth,
    body: {
      machine_id: machine.id,
      task_code: 'INSTALL_APPROVED_PRINTER',
      parameters: { printer_ip: printer.ip_address, printer_name: printer.name },
    },
  });
  assert.equal(withParams.status, 202);
  assert.equal(withParams.data.delivery_mode, 'queued_for_agent');
  assert.equal(withParams.data.task.status, 'DISPATCHED');

  const printerPoll = await requestJson('GET', '/api/agent/pending', {
    headers: {
      'X-Agent-Uuid': 'agt-printer-29',
      'X-Agent-Token': 'tok-printer-29',
    },
  });
  assert.equal(printerPoll.status, 200);
  const queuedPrinterTask = printerPoll.data.tasks.find(
    (t) => t.task_id === withParams.data.task.task_id
  );
  assert.ok(queuedPrinterTask, 'tarefa de impressora deve estar na fila do agente');
  assert.equal(queuedPrinterTask.parameters.printer_name, printer.name);
  assert.equal(queuedPrinterTask.parameters.printer_ip, printer.ip_address);
  assert.equal(
    verifyTaskSignature(queuedPrinterTask, machine.agent_token_hash),
    true
  );

  const printerDone = await requestJson('POST', '/api/agent/task-result', {
    headers: {
      'X-Agent-Uuid': 'agt-printer-29',
      'X-Agent-Token': 'tok-printer-29',
    },
    body: {
      task_id: withParams.data.task.task_id,
      status: 'COMPLETED',
      exit_code: 0,
      output_summary: `Impressora '${printer.name}' instalada em ${printer.ip_address}.`,
    },
  });
  assert.equal(printerDone.status, 200);
  assert.ok(String(printerDone.data.task?.output_summary || '').includes(printer.name));

  const reboot = await requestJson('POST', '/api/command', {
    headers: auth,
    body: { machine_id: machine.id, task_code: 'REBOOT_WORKSTATION', parameters: {} },
  });
  assert.equal(reboot.status, 202);
  assert.equal(reboot.data.task.status, 'DISPATCHED');
});

test('13. Ciclo #45 (CA-140 a CA-143): tamanho automatico do setor e planta sem vao entre salas', async () => {
  repository.resetMemoryStore();

  const adminLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'admin@ipojuca.pe.gov.br', password: 'Admin@Rmm2026' },
  });
  const auth = { Authorization: `Bearer ${adminLogin.data.token}` };

  const before = await requestJson('GET', '/api/units', { headers: auth });
  assert.equal(before.status, 200);
  const unit1 = before.data.units.find((u) => Number(u.id) === 1);
  assert.ok(unit1, 'unidade 1 nao encontrada');
  const existing = unit1.sectors;
  assert.equal(existing.length, 4);

  // CA-140: sem width_3d/depth_3d, o setor assume a medida predominante da unidade
  const autoRes = await requestJson('POST', '/api/units/1/sectors', {
    headers: auth,
    body: { name: 'Sala de Curativos', room_theme: 'CONS', auto_size: true },
  });
  assert.equal(autoRes.status, 201);
  assert.equal(Number(autoRes.data.sector.width_3d), 9);
  assert.equal(Number(autoRes.data.sector.depth_3d), 5);

  // CA-141: o novo setor encosta na malha existente, sem vao entre as salas
  const newSector = autoRes.data.sector;
  const nx = Number(newSector.bounds_x);
  const nz = Number(newSector.bounds_z);
  const nw = Number(newSector.width_3d);
  const nd = Number(newSector.depth_3d);
  const touches = existing.some((s) => {
    const sx = Number(s.bounds_x);
    const sz = Number(s.bounds_z);
    const sw = Number(s.width_3d);
    const sd = Number(s.depth_3d);
    const gapX = Math.abs(nx - sx) - (nw + sw) / 2;
    const gapZ = Math.abs(nz - sz) - (nd + sd) / 2;
    const overlapX = gapX < -0.01;
    const overlapZ = gapZ < -0.01;
    const touchX = Math.abs(gapX) <= 0.01;
    const touchZ = Math.abs(gapZ) <= 0.01;
    return (touchZ && overlapX) || (touchX && overlapZ);
  });
  assert.equal(touches, true, 'novo setor nao encosta na malha existente');

  // CA-142: nenhuma sobreposicao entre setores da mesma unidade
  const after = await requestJson('GET', '/api/units', { headers: auth });
  const unit1After = after.data.units.find((u) => Number(u.id) === 1);
  const sectors = unit1After.sectors;
  for (let i = 0; i < sectors.length; i += 1) {
    for (let j = i + 1; j < sectors.length; j += 1) {
      const a = sectors[i];
      const b = sectors[j];
      const overlapX =
        Math.abs(Number(a.bounds_x) - Number(b.bounds_x)) <
        (Number(a.width_3d) + Number(b.width_3d)) / 2 - 0.01;
      const overlapZ =
        Math.abs(Number(a.bounds_z) - Number(b.bounds_z)) <
        (Number(a.depth_3d) + Number(b.depth_3d)) / 2 - 0.01;
      assert.equal(overlapX && overlapZ, false, `setores ${a.code} e ${b.code} se sobrepoem`);
    }
  }

  // CA-143: medida explicita continua sendo respeitada
  const explicitRes = await requestJson('POST', '/api/units/1/sectors', {
    headers: auth,
    body: { name: 'Sala de Exames', room_theme: 'CONS', width_3d: 6, depth_3d: 4 },
  });
  assert.equal(explicitRes.status, 201);
  assert.equal(Number(explicitRes.data.sector.width_3d), 6);
  assert.equal(Number(explicitRes.data.sector.depth_3d), 4);
});

test('14. Ciclo #48: Autenticação de Agente, Bloqueio de Spoof, Assinatura Individual e TTL de Tarefas', async () => {
  repository.resetMemoryStore();
  const mA = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-sec-a',
    agentToken: 'tok-sec-a-secret',
    unitId: 1,
    sectorId: 1,
    inventory: { hostname: 'PC-SEC-A', ip_address: '10.14.1.21' },
  });
  const mB = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-sec-b',
    agentToken: 'tok-sec-b-secret',
    unitId: 1,
    sectorId: 2,
    inventory: { hostname: 'PC-SEC-B', ip_address: '10.14.1.22' },
  });

  // Endpoints de agente sem credencial ou com token incorreto devem retornar 401
  assert.equal((await requestJson('GET', '/api/agent/pending?agent_uuid=agt-sec-a')).status, 401);
  assert.equal(
    (
      await requestJson('GET', '/api/agent/pending', {
        headers: { 'X-Agent-Uuid': 'agt-sec-a', 'X-Agent-Token': 'token-errado' },
      })
    ).status,
    401
  );
  assert.equal(
    (
      await requestJson('POST', '/api/agent/task-result', {
        body: { task_id: 'tsk_fake', status: 'COMPLETED' },
      })
    ).status,
    401
  );
  assert.equal(
    (await requestJson('POST', '/api/agent/disconnect', { body: { agent_uuid: 'agt-sec-a' } })).status,
    401
  );
  assert.equal(
    (
      await requestJson('POST', '/api/agent/message', {
        body: { agent_uuid: 'agt-sec-a', message: 'spoof' },
      })
    ).status,
    401
  );

  // Agente revogado deve receber 403
  mB.is_revoked = true;
  const revokedPoll = await requestJson('GET', '/api/agent/pending', {
    headers: { 'X-Agent-Uuid': 'agt-sec-b', 'X-Agent-Token': 'tok-sec-b-secret' },
  });
  assert.equal(revokedPoll.status, 403);
  mB.is_revoked = false;

  const adminLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'admin@ipojuca.pe.gov.br', password: 'Admin@Rmm2026' },
  });
  const auth = { Authorization: `Bearer ${adminLogin.data.token}` };

  const cmdA = await requestJson('POST', '/api/command', {
    headers: auth,
    body: { machine_id: mA.id, task_code: 'RESTART_SPOOLER' },
  });
  assert.equal(cmdA.status, 202);
  assert.equal(cmdA.data.task.status, 'DISPATCHED');

  // Máquina B não pode confirmar tarefa da Máquina A (403 + auditoria)
  const spoofResult = await requestJson('POST', '/api/agent/task-result', {
    headers: { 'X-Agent-Uuid': 'agt-sec-b', 'X-Agent-Token': 'tok-sec-b-secret' },
    body: { task_id: cmdA.data.task.task_id, status: 'COMPLETED', exit_code: 0 },
  });
  assert.equal(spoofResult.status, 403);
  assert.ok(
    repository.auditLogs.some((l) => l.action_type === 'SECURITY_BLOCKED_TASK_RESULT_SPOOF')
  );

  // Tarefa inexistente retorna 404
  const missingTask = await requestJson('POST', '/api/agent/task-result', {
    headers: { 'X-Agent-Uuid': 'agt-sec-a', 'X-Agent-Token': 'tok-sec-a-secret' },
    body: { task_id: 'tsk_nao_existe', status: 'COMPLETED', exit_code: 0 },
  });
  assert.equal(missingTask.status, 404);

  // Assinatura individual valida apenas com a chave (agent_token_hash) da máquina A
  const pollA = await requestJson('GET', '/api/agent/pending', {
    headers: { 'X-Agent-Uuid': 'agt-sec-a', 'X-Agent-Token': 'tok-sec-a-secret' },
  });
  assert.equal(pollA.status, 200);
  assert.equal(pollA.data.tasks.length, 1);
  assert.equal(
    verifyTaskSignature(pollA.data.tasks[0], mA.agent_token_hash),
    true
  );
  assert.equal(
    verifyTaskSignature(pollA.data.tasks[0], mB.agent_token_hash),
    false
  );

  // Expiração automática por TTL de tarefa não confirmada
  const storedTask = await repository.findRemoteTaskById(cmdA.data.task.task_id);
  storedTask.expires_at = new Date(Date.now() - 5000).toISOString();
  const expiredTasks = await repository.expireStaleRemoteTasks();
  assert.equal(expiredTasks.length, 1);
  assert.equal(expiredTasks[0].task_id, cmdA.data.task.task_id);
  assert.equal(expiredTasks[0].status, 'EXPIRED');

  // Desconexão autenticada marca máquina OFFLINE e grava auditoria
  const disc = await requestJson('POST', '/api/agent/disconnect', {
    headers: { 'X-Agent-Uuid': 'agt-sec-a', 'X-Agent-Token': 'tok-sec-a-secret' },
    body: {},
  });
  assert.equal(disc.status, 200);
  assert.equal((await repository.findMachineById(mA.id)).health_status, 'OFFLINE');
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'AGENT_DISCONNECTED'));
});

test('15. Ciclo #48: Sessão /api/auth/me, Hash scrypt$ com Salt Aleatório, Upgrade Legado e Fail-Fast Produção', async () => {
  repository.resetMemoryStore();

  // Sem token -> 401
  assert.equal((await requestJson('GET', '/api/auth/me')).status, 401);

  // Hash com salt aleatório individual por senha
  const h1 = hashPassword('SenhaForte@2026');
  const h2 = hashPassword('SenhaForte@2026');
  assert.match(h1, /^scrypt\$[a-f0-9]{32}\$[a-f0-9]{128}$/);
  assert.notEqual(h1, h2);
  assert.equal(verifyPassword('SenhaForte@2026', h1), true);
  assert.equal(verifyPassword('SenhaForte@2026', h2), true);
  assert.equal(verifyPassword('SenhaErrada', h1), false);

  // Compatibilidade + upgrade transparente de hash legado (salt v1)
  const adminUser = await repository.findUserByEmail('admin@ipojuca.pe.gov.br');
  const legacyHash = crypto
    .scryptSync('Admin@Rmm2026', 'ipojuca_rmm_salt_v1', 64)
    .toString('hex');
  assert.equal(isLegacyPasswordHash(legacyHash), true);
  adminUser.password_hash = legacyHash;

  const loginRes = await requestJson('POST', '/api/auth/login', {
    body: { email: 'admin@ipojuca.pe.gov.br', password: 'Admin@Rmm2026' },
  });
  assert.equal(loginRes.status, 200);
  assert.equal(isLegacyPasswordHash(adminUser.password_hash), false);
  assert.match(adminUser.password_hash, /^scrypt\$/);

  // Sessão /api/auth/me com JWT válido
  const meRes = await requestJson('GET', '/api/auth/me', {
    headers: { Authorization: `Bearer ${loginRes.data.token}` },
  });
  assert.equal(meRes.status, 200);
  assert.equal(meRes.data.user.email, 'admin@ipojuca.pe.gov.br');
  assert.equal(meRes.data.user.role, 'ADMIN_N2');

  // Fail-fast em produção: deve bloquear segredos fracos/ausentes e CORS "*"
  const envModulePath = path.resolve(__dirname, '../src/config/env.js');
  assert.throws(
    () => {
      execFileSync(
        process.execPath,
        ['-e', `require(${JSON.stringify(envModulePath)}).validateProductionConfig()`],
        {
          env: {
            PATH: process.env.PATH,
            NODE_ENV: 'production',
            JWT_SECRET: 'change-in-prod',
            TASK_SIGNING_SECRET: 'short',
            N8N_WEBHOOK_SECRET: 'x',
            AGENT_ENROLLMENT_KEY: 'abc',
            CORS_ORIGIN: '*',
          },
          stdio: 'pipe',
        }
      );
    },
    /Boot bloqueado em producao/
  );

  // Com segredos fortes e CORS explícito, validação de produção deve aprovar
  execFileSync(
    process.execPath,
    ['-e', `require(${JSON.stringify(envModulePath)}).validateProductionConfig()`],
    {
      env: {
        PATH: process.env.PATH,
        NODE_ENV: 'production',
        JWT_SECRET: 'a'.repeat(48),
        TASK_SIGNING_SECRET: 'b'.repeat(48),
        N8N_WEBHOOK_SECRET: 'c'.repeat(32),
        AGENT_ENROLLMENT_KEY: 'enroll-strong-2026-key',
        CORS_ORIGIN: 'https://rmm.ipojuca.pe.gov.br',
      },
      stdio: 'pipe',
    }
  );
});

test('16. Ciclo #48: Chat Persistido (machine_messages), RBAC de Mensagens e Auditoria Administrativa', async () => {
  const m = await enrollTestMachine();

  const viewerLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'gestao@ipojuca.pe.gov.br', password: 'Gestao@Rmm2026' },
  });
  const techLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'suporte@ipojuca.pe.gov.br', password: 'Suporte@Rmm2026' },
  });
  const adminLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'admin@ipojuca.pe.gov.br', password: 'Admin@Rmm2026' },
  });

  // VIEWER não pode enviar mensagem para estação
  const viewerMsg = await requestJson('POST', `/api/machines/${m.id}/messages`, {
    headers: { Authorization: `Bearer ${viewerLogin.data.token}` },
    body: { message: 'Tentativa não autorizada' },
  });
  assert.equal(viewerMsg.status, 403);

  // TECH_N1 envia mensagem persistida e auditada
  const techMsg = await requestJson('POST', `/api/machines/${m.id}/messages`, {
    headers: { Authorization: `Bearer ${techLogin.data.token}` },
    body: { message: 'Reiniciando fila de impressão em 1 minuto.' },
  });
  assert.equal(techMsg.status, 200);
  assert.equal(techMsg.data.message.direction, 'SERVER_TO_CLIENT');
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'AGENT_MESSAGE_SENT'));

  // Agente autenticado recebe mensagem uma única vez
  const agentHeaders = {
    'X-Agent-Uuid': 'agt-usf-nso-rec01',
    'X-Agent-Token': 'tok-usf-nso-rec01-secret',
  };
  const firstPoll = await requestJson('GET', '/api/agent/pending', { headers: agentHeaders });
  assert.equal(firstPoll.status, 200);
  assert.equal(firstPoll.data.messages.length, 1);
  assert.match(firstPoll.data.messages[0].message, /fila de impressão/);

  const secondPoll = await requestJson('GET', '/api/agent/pending', { headers: agentHeaders });
  assert.equal(secondPoll.status, 200);
  assert.equal(secondPoll.data.messages.length, 0);

  // Resposta do agente fica persistida no histórico
  const reply = await requestJson('POST', '/api/agent/message', {
    headers: agentHeaders,
    body: { message: 'Ciente, aguardando liberação.', sender: 'Estação USF-NSO-REC01' },
  });
  assert.equal(reply.status, 200);

  const history = await requestJson('GET', `/api/machines/${m.id}/messages`, {
    headers: { Authorization: `Bearer ${viewerLogin.data.token}` },
  });
  assert.equal(history.status, 200);
  assert.equal(history.data.messages.length, 2);
  assert.equal(history.data.messages[1].direction, 'CLIENT_TO_SERVER');

  // Realocação e exclusão de máquina gravam auditoria e exclusão repetida retorna 404
  const moveRes = await requestJson('POST', `/api/machines/${m.id}/location`, {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
    body: { unit_id: 1, sector_id: 2 },
  });
  assert.equal(moveRes.status, 200);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'MACHINE_RELOCATED'));

  const delFirst = await requestJson('DELETE', `/api/machines/${m.id}?permanent=true`, {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
  });
  assert.equal(delFirst.status, 200);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'MACHINE_DELETED'));

  const delAgain = await requestJson('DELETE', `/api/machines/${m.id}?permanent=true`, {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
  });
  assert.equal(delAgain.status, 404);
});

test('17. Ciclo #48: Smoke Test HTTP Real com Express (Headers de Segurança, /api/health e /api/auth/me)', () => {
  const backendRoot = path.resolve(__dirname, '..');
  const script = `
    const http = require('http');
    const assert = require('assert');
    process.env.DB_MODE = 'memory';
    delete process.env.FORCE_NATIVE_ROUTER;
    const app = require('./src/app');
    const repository = require('./src/database/repository');
    (async () => {
      await repository.initialize();
      const server = http.createServer(app);
      await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
      const { port } = server.address();
      const base = 'http://127.0.0.1:' + port;

      const healthRes = await fetch(base + '/api/health');
      assert.strictEqual(healthRes.status, 200);
      assert.strictEqual(healthRes.headers.get('x-content-type-options'), 'nosniff');
      assert.strictEqual(healthRes.headers.get('x-frame-options'), 'DENY');
      assert.ok(healthRes.headers.get('permissions-policy'));
      const health = await healthRes.json();
      assert.ok(health.capabilities.includes('agent:authenticated-poll'));
      assert.ok(health.capabilities.includes('tasks:honest-queue'));

      const loginRes = await fetch(base + '/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'admin@ipojuca.pe.gov.br', password: 'Admin@Rmm2026' }),
      });
      assert.strictEqual(loginRes.status, 200);
      const loginData = await loginRes.json();
      assert.ok(loginData.token);

      const meRes = await fetch(base + '/api/auth/me', {
        headers: { Authorization: 'Bearer ' + loginData.token },
      });
      assert.strictEqual(meRes.status, 200);
      const meData = await meRes.json();
      assert.strictEqual(meData.user.role, 'ADMIN_N2');

      server.close();
      process.exit(0);
    })().catch((err) => {
      console.error(err);
      process.exit(1);
    });
  `;

  execFileSync(process.execPath, ['-e', script], {
    cwd: backendRoot,
    env: {
      PATH: process.env.PATH,
      DB_MODE: 'memory',
    },
    stdio: 'pipe',
  });
});

test('18. Ciclo #48: Alerta Automático de Inatividade > 24h (Online Ocioso e Offline) com Auto-Resolução', async () => {
  const m = await enrollTestMachine();
  const agentHeaders = {
    'X-Agent-Uuid': 'agt-usf-nso-rec01',
    'X-Agent-Token': 'tok-usf-nso-rec01-secret',
  };

  // 1. Heartbeat saudável mas com idle_seconds >= 24h (86400s) dispara INACTIVITY_24H sem duplicar
  const idleHb1 = await requestJson('POST', '/api/heartbeat', {
    headers: agentHeaders,
    body: {
      agent_version: '2.4.0-native-exe',
      inventory: { hostname: 'USF-NSO-REC01', ip_address: '10.14.1.11' },
      metrics: {
        cpu_usage_pct: 12,
        ram_usage_pct: 35,
        disk_usage_pct: 40,
        uptime_seconds: 120000,
        idle_seconds: 90000, // 25h sem interação
        spooler_running: true,
      },
    },
  });
  assert.equal(idleHb1.status, 200);
  assert.equal(idleHb1.data.health_status, 'NORMAL');
  assert.ok(idleHb1.data.inactivity_alert, 'deve disparar alerta INACTIVITY_24H');
  assert.equal(idleHb1.data.inactivity_alert.metric_name, 'INACTIVITY_24H');
  assert.equal(idleHb1.data.inactivity_alert.status, 'OPEN');

  // Reenvio mantém mesmo alerta (sem duplicar) mesmo com CPU/RAM/Disco NORMAL
  const idleHb2 = await requestJson('POST', '/api/heartbeat', {
    headers: agentHeaders,
    body: {
      agent_version: '2.4.0-native-exe',
      inventory: { hostname: 'USF-NSO-REC01', ip_address: '10.14.1.11' },
      metrics: {
        cpu_usage_pct: 10,
        ram_usage_pct: 30,
        disk_usage_pct: 40,
        uptime_seconds: 120500,
        idle_seconds: 90500,
        spooler_running: true,
      },
    },
  });
  assert.equal(idleHb2.data.inactivity_alert.id, idleHb1.data.inactivity_alert.id);

  // 2. Quando usuário volta a mexer (idle_seconds < 24h), alerta permanece OPEN até confirmação explícita do operador
  const activePoll = await requestJson('GET', '/api/agent/pending?idle_seconds=12', {
    headers: agentHeaders,
  });
  assert.equal(activePoll.status, 200);
  const afterActive = repository.alerts.find((a) => a.id === idleHb1.data.inactivity_alert.id);
  assert.equal(afterActive.status, 'OPEN', 'Alerta de inatividade não deve ser auto-resolvido silenciosamente');

  // Confirmação manual pelo operador resolve o alerta e impede reabertura nas próximas 24h
  const adminUser18 = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr18 = { Authorization: `Bearer ${createJwtToken(adminUser18)}` };
  const manualRes = await requestJson('POST', `/api/alerts/${idleHb1.data.inactivity_alert.id}/resolve`, {
    headers: adminHdr18,
  });
  assert.equal(manualRes.status, 200);
  assert.equal(manualRes.data.alert.status, 'RESOLVED');
  assert.equal(afterActive.status, 'RESOLVED');

  // 3. Como foi resolvido manualmente há <24h, não reabre imediatamente; após >24h da resolução, volta a disparar
  afterActive.resolved_at = new Date(Date.now() - 25 * 3600 * 1000).toISOString();
  const storedMachine = repository.machines.find((x) => x.id === m.id);
  storedMachine.health_status = 'OFFLINE';
  storedMachine.idle_seconds = 0;
  storedMachine.last_seen_at = new Date(Date.now() - 26 * 3600 * 1000).toISOString();

  const triggered = await repository.checkInactiveMachinesAndAlert(86400);
  assert.equal(triggered.length, 1);
  assert.equal(triggered[0].alert.metric_name, 'INACTIVITY_24H');
  assert.match(triggered[0].alert.message, /desligada\/sem comunicação/i);

  // Segunda checagem não duplica
  const triggeredAgain = await repository.checkInactiveMachinesAndAlert(86400);
  assert.equal(triggeredAgain.length, 0);
});

test('19. Ciclo #58 (@security): Zero vazamento de agent_token_hash, Download Autenticado, Revogação de Agente e Logout JWT', async () => {
  repository.resetMemoryStore();
  const m = await enrollTestMachine();

  const adminLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'admin@ipojuca.pe.gov.br', password: 'Admin@Rmm2026' },
  });
  const techLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'suporte@ipojuca.pe.gov.br', password: 'Suporte@Rmm2026' },
  });
  const viewerLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'gestao@ipojuca.pe.gov.br', password: 'Gestao@Rmm2026' },
  });
  assert.equal(adminLogin.status, 200);
  assert.equal(techLogin.status, 200);
  assert.equal(viewerLogin.status, 200);

  // 1. S-03: agent_token_hash NUNCA pode vazar em /refresh-telemetry, /location ou broadcast Socket.io
  let capturedBroadcast = null;
  const origIo = socketHub.io;
  socketHub.io = {
    of: () => ({
      emit(evt, data) {
        if (evt === 'machine:updated') capturedBroadcast = data;
      },
    }),
  };
  try {
    const refreshRes = await requestJson('POST', `/api/machines/${m.id}/refresh-telemetry`, {
      headers: { Authorization: `Bearer ${viewerLogin.data.token}` },
    });
    assert.equal(refreshRes.status, 200);
    assert.equal(refreshRes.data.machine?.agent_token_hash, undefined);

    const locRes = await requestJson('POST', `/api/machines/${m.id}/location`, {
      headers: { Authorization: `Bearer ${adminLogin.data.token}` },
      body: { unit_id: 1, sector_id: 2 },
    });
    assert.equal(locRes.status, 200);
    assert.equal(locRes.data.machine?.agent_token_hash, undefined);
    assert.ok(capturedBroadcast, 'broadcast machine:updated deve ser emitido');
    assert.equal(capturedBroadcast.agent_token_hash, undefined);
  } finally {
    socketHub.io = origIo;
  }

  // 2. S-04: GET /api/agent/download exige Operador JWT OU Agente autenticado (bloqueia acesso anônimo com 401)
  const anonDl = await requestJson('GET', '/api/agent/download');
  assert.equal(anonDl.status, 401);

  // 3. S-07: Revogação de agente restrita a ADMIN_N2 e bloqueia imediatamente o agente revogado
  const techRevoke = await requestJson('POST', `/api/machines/${m.id}/revoke`, {
    headers: { Authorization: `Bearer ${techLogin.data.token}` },
    body: { revoked: true },
  });
  assert.equal(techRevoke.status, 403);

  const adminRevoke = await requestJson('POST', `/api/machines/${m.id}/revoke`, {
    headers: { Authorization: `Bearer ${adminLogin.data.token}` },
    body: { revoked: true, reason: 'Estação extraviada' },
  });
  assert.equal(adminRevoke.status, 200);
  assert.equal(adminRevoke.data.status, 'revoked');
  assert.equal(adminRevoke.data.machine?.agent_token_hash, undefined);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'AGENT_REVOKED'));

  const revokedPoll = await requestJson('GET', '/api/agent/pending', {
    headers: {
      'X-Agent-Uuid': 'agt-usf-nso-rec01',
      'X-Agent-Token': 'tok-usf-nso-rec01-secret',
    },
  });
  assert.equal(revokedPoll.status, 403);

  // 4. S-07: Logout revoga o JWT no servidor imediatamente
  const logoutRes = await requestJson('POST', '/api/auth/logout', {
    headers: { Authorization: `Bearer ${viewerLogin.data.token}` },
  });
  assert.equal(logoutRes.status, 200);

  const afterLogoutMe = await requestJson('GET', '/api/auth/me', {
    headers: { Authorization: `Bearer ${viewerLogin.data.token}` },
  });
  assert.equal(afterLogoutMe.status, 401);
});

test('20. Ciclo #59: Troca de senha, CRUD de Usuários (anti-lockout ADMIN_N2) e Histórico Global de Hardware', async () => {
  repository.resetMemoryStore();

  const adminLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'admin@ipojuca.pe.gov.br', password: 'Admin@Rmm2026' },
  });
  const techLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'suporte@ipojuca.pe.gov.br', password: 'Suporte@Rmm2026' },
  });
  const adminHdr = { Authorization: `Bearer ${adminLogin.data.token}` };
  const techHdr = { Authorization: `Bearer ${techLogin.data.token}` };

  // 1. RBAC: TECH_N1 não pode acessar /api/users
  const techList = await requestJson('GET', '/api/users', { headers: techHdr });
  assert.equal(techList.status, 403);

  // 2. ADMIN_N2 lista usuários sem jamais expor password_hash
  const listRes = await requestJson('GET', '/api/users', { headers: adminHdr });
  assert.equal(listRes.status, 200);
  assert.equal(listRes.data.users.length, 3);
  for (const u of listRes.data.users) {
    assert.equal(u.password_hash, undefined);
  }

  // 3. Anti-lockout: não permite excluir nem desativar nem rebaixar o único ADMIN_N2 ativo
  const selfDel = await requestJson('DELETE', '/api/users/1', { headers: adminHdr });
  assert.equal(selfDel.status, 409);
  const selfDeactivate = await requestJson('PUT', '/api/users/1', {
    headers: adminHdr,
    body: { is_active: false },
  });
  assert.equal(selfDeactivate.status, 409);
  const selfDemote = await requestJson('PUT', '/api/users/1', {
    headers: adminHdr,
    body: { role: 'VIEWER' },
  });
  assert.equal(selfDemote.status, 409);

  // 4. Criar novo usuário, rejeitar duplicado, redefinir senha e excluir
  const createRes = await requestJson('POST', '/api/users', {
    headers: adminHdr,
    body: {
      name: 'Lucas Ferreira',
      email: 'lucas@empresa.com',
      password: 'NovaSenha#2026',
      role: 'TECH_N1',
    },
  });
  assert.equal(createRes.status, 201);
  assert.equal(createRes.data.user.password_hash, undefined);
  const createdId = createRes.data.user.id;

  const dupRes = await requestJson('POST', '/api/users', {
    headers: adminHdr,
    body: { name: 'Dup', email: 'lucas@empresa.com', password: 'NovaSenha#2026', role: 'VIEWER' },
  });
  assert.equal(dupRes.status, 409);

  // Login do usuário recém-criado e troca de própria senha
  const lucasLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'lucas@empresa.com', password: 'NovaSenha#2026' },
  });
  assert.equal(lucasLogin.status, 200);
  const lucasHdr = { Authorization: `Bearer ${lucasLogin.data.token}` };

  const wrongCur = await requestJson('POST', '/api/auth/change-password', {
    headers: lucasHdr,
    body: { current_password: 'Errada', new_password: 'OutraSenha#2026' },
  });
  assert.equal(wrongCur.status, 401);

  const okChange = await requestJson('POST', '/api/auth/change-password', {
    headers: lucasHdr,
    body: { current_password: 'NovaSenha#2026', new_password: 'OutraSenha#2026' },
  });
  assert.equal(okChange.status, 200);

  const loginNewPass = await requestJson('POST', '/api/auth/login', {
    body: { email: 'lucas@empresa.com', password: 'OutraSenha#2026' },
  });
  assert.equal(loginNewPass.status, 200);

  // Admin redefine senha e depois exclui conta de teste
  const resetRes = await requestJson('PUT', `/api/users/${createdId}`, {
    headers: adminHdr,
    body: { name: 'Lucas F.', role: 'VIEWER', password: 'ResetSenha#2026' },
  });
  assert.equal(resetRes.status, 200);
  assert.equal(resetRes.data.user.role, 'VIEWER');

  const delRes = await requestJson('DELETE', `/api/users/${createdId}`, { headers: adminHdr });
  assert.equal(delRes.status, 200);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'USER_CREATED'));
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'USER_DELETED'));
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'AUTH_PASSWORD_CHANGED'));

  // 5. Histórico global de mudanças de hardware
  const m = await enrollTestMachine();
  await repository.recordInventoryChanges(m.id, [
    { field_name: 'ram_total_mb', old_value: '8192', new_value: '16384' },
  ]);
  const chRes = await requestJson('GET', '/api/inventory/changes', { headers: adminHdr });
  assert.equal(chRes.status, 200);
  assert.equal(chRes.data.changes.length, 1);
  assert.equal(chRes.data.changes[0].field_name, 'ram_total_mb');
  assert.equal(chRes.data.changes[0].hostname, 'USF-NSO-REC01');
});

test('21. Ciclo #60: Trilha de auditoria empresarial (CLEAR_TEMP_CACHE + retorno vinculado + listener tempo real)', async () => {
  const machine = await enrollTestMachine();

  const receivedRealtime = [];
  repository.setAuditListener((ev) => receivedRealtime.push(ev));

  try {
    const adminLogin = await requestJson('POST', '/api/auth/login', {
      body: { email: 'admin@ipojuca.pe.gov.br', password: 'Admin@Rmm2026' },
    });
    const adminHdr = { Authorization: `Bearer ${adminLogin.data.token}` };

    const cmdRes = await requestJson('POST', '/api/command', {
      headers: adminHdr,
      body: { machine_id: machine.id, task_code: 'CLEAR_TEMP_CACHE' },
    });
    assert.equal(cmdRes.status, 202);
    const taskId = cmdRes.data.task.task_id;

    // Agente reporta resultado da limpeza profunda (arquivos + pastas)
    const reportRes = await requestJson('POST', '/api/agent/task-result', {
      headers: {
        'X-Agent-Uuid': 'agt-usf-nso-rec01',
        'X-Agent-Token': 'tok-usf-nso-rec01-secret',
      },
      body: {
        task_id: taskId,
        status: 'COMPLETED',
        exit_code: 0,
        output_summary: 'Estação: USF-NSO-REC01 | Arquivos removidos: 42 | Pastas removidas: 11 | Espaço liberado: 84.5 MB (%TEMP%)',
      },
    });
    assert.equal(reportRes.status, 200);

    const auditRes = await requestJson('GET', '/api/audit-logs', { headers: adminHdr });
    assert.equal(auditRes.status, 200);
    const logs = auditRes.data.logs;

    const dispatched = logs.find(
      (l) => l.action_type === 'REMOTE_TASK_DISPATCHED' && l.details_json?.task_id === taskId
    );
    const completed = logs.find(
      (l) => l.action_type === 'REMOTE_TASK_RESULT' && l.details_json?.task_id === taskId
    );
    assert.ok(dispatched, 'REMOTE_TASK_DISPATCHED não encontrado na trilha');
    assert.equal(dispatched.details_json.task_code, 'CLEAR_TEMP_CACHE');
    assert.equal(dispatched.details_json.task_title, 'Limpar Cache Temporário');
    assert.equal(dispatched.machine_hostname, 'USF-NSO-REC01');
    assert.equal(dispatched.user_email, 'admin@ipojuca.pe.gov.br');

    assert.ok(completed, 'REMOTE_TASK_RESULT não encontrado na trilha');
    assert.equal(completed.user_email, 'admin@ipojuca.pe.gov.br');
    assert.equal(completed.details_json.task_code, 'CLEAR_TEMP_CACHE');
    assert.ok(completed.details_json.output_summary.includes('Pastas removidas: 11'));

    assert.ok(
      receivedRealtime.some((e) => e.action_type === 'REMOTE_TASK_DISPATCHED'),
      'Listener tempo real deveria receber REMOTE_TASK_DISPATCHED'
    );
    assert.ok(
      receivedRealtime.some((e) => e.action_type === 'REMOTE_TASK_RESULT'),
      'Listener tempo real deveria receber REMOTE_TASK_RESULT'
    );
  } finally {
    repository.setAuditListener(null);
  }
});

test('22. Ciclo #62: Contagem real de mensagens pendentes por máquina em /api/machines sem vazar conteúdo', async () => {
  const machine = await enrollTestMachine();
  const adminLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'admin@ipojuca.pe.gov.br', password: 'Admin@Rmm2026' },
  });
  const adminHdr = { Authorization: `Bearer ${adminLogin.data.token}` };
  const agentHdr = {
    'X-Agent-Uuid': 'agt-usf-nso-rec01',
    'X-Agent-Token': 'tok-usf-nso-rec01-secret',
  };

  // Inicialmente 0 mensagens pendentes
  const beforeList = await requestJson('GET', '/api/machines', { headers: adminHdr });
  assert.equal(beforeList.status, 200);
  const m0 = beforeList.data.machines.find((x) => x.id === machine.id);
  assert.equal(m0.pending_messages_count, 0);

  // Usuário envia 2 mensagens pelo agente
  const msg1 = await requestJson('POST', '/api/agent/message', {
    headers: agentHdr,
    body: { sender: 'Maria Souza', message: 'Impressora parou na recepção.' },
  });
  const msg2 = await requestJson('POST', '/api/agent/message', {
    headers: agentHdr,
    body: { sender: 'Maria Souza', message: 'Fila travada com 4 documentos.' },
  });
  assert.equal(msg1.status, 200);
  assert.equal(msg2.status, 200);

  const pendingList = await requestJson('GET', '/api/machines', { headers: adminHdr });
  const mPending = pendingList.data.machines.find((x) => x.id === machine.id);
  assert.equal(mPending.pending_messages_count, 2);
  assert.ok(mPending.last_client_message_at);
  assert.equal(
    JSON.stringify(mPending).includes('Fila travada com 4 documentos'),
    false,
    'Listagem /api/machines não deve expor conteúdo da mensagem'
  );

  // TI responde: contador de pendentes zera automaticamente
  const reply = await requestJson('POST', `/api/machines/${machine.id}/messages`, {
    headers: adminHdr,
    body: { message: 'Reiniciando spooler agora.' },
  });
  assert.equal(reply.status, 200);

  const afterReply = await requestJson('GET', '/api/machines', { headers: adminHdr });
  const mCleared = afterReply.data.machines.find((x) => x.id === machine.id);
  assert.equal(mCleared.pending_messages_count, 0);

  // Nova mensagem do usuário volta para 1
  await requestJson('POST', '/api/agent/message', {
    headers: agentHdr,
    body: { sender: 'Maria Souza', message: 'Obrigado, voltou!' },
  });
  const afterNew = await requestJson('GET', '/api/machines', { headers: adminHdr });
  const mOne = afterNew.data.machines.find((x) => x.id === machine.id);
  assert.equal(mOne.pending_messages_count, 1);
});


test('23. Ciclo #64: Bairro/Distrito de unidades (CRUD, inferência automática, auditoria e resumo operacional)', async () => {
  repository.resetMemoryStore();
  const adminLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'admin@ipojuca.pe.gov.br', password: 'Admin@Rmm2026' },
  });
  const adminHdr = { Authorization: `Bearer ${adminLogin.data.token}` };

  // 1. Seed inicial já expõe neighborhood e resumo enriquecido
  const initUnits = await requestJson('GET', '/api/units', { headers: adminHdr });
  assert.equal(initUnits.status, 200);
  const nso = initUnits.data.units.find((u) => u.code === 'USF-NSO');
  assert.equal(nso.neighborhood, 'Nossa Senhora do Ó');
  assert.equal(typeof nso.summary.OFFLINE_24H, 'number');
  assert.equal(typeof nso.summary.pending_messages, 'number');

  // 2. Criar unidade com bairro explícito (sanitizado) e registrar em audit_logs
  const createExplicit = await requestJson('POST', '/api/units', {
    headers: adminHdr,
    body: {
      name: 'Policlínica Camela',
      code: 'POLI-CAM',
      unit_type: 'POLICLINICA',
      neighborhood: '  Camela  ',
      address: 'Av. Central, 45',
    },
  });
  assert.equal(createExplicit.status, 201);
  assert.equal(createExplicit.data.unit.neighborhood, 'Camela');
  assert.ok(
    repository.auditLogs.some(
      (l) => l.action_type === 'UNIT_CREATED' && l.details_json?.neighborhood === 'Camela'
    )
  );

  // 3. Criar unidade omitindo bairro -> inferência automática por endereço conhecido de Ipojuca
  const createInferred = await requestJson('POST', '/api/units', {
    headers: adminHdr,
    body: {
      name: 'USF Praia Nova',
      code: 'USF-SER',
      unit_type: 'USF',
      address: 'Distrito de Serrambi, Ipojuca - PE',
    },
  });
  assert.equal(createInferred.status, 201);
  assert.equal(createInferred.data.unit.neighborhood, 'Serrambi');

  // 4. Editar bairro da unidade e verificar persistência + auditoria
  const updateRes = await requestJson('PUT', `/api/units/${createInferred.data.unit.id}`, {
    headers: adminHdr,
    body: { neighborhood: 'Porto de Galinhas' },
  });
  assert.equal(updateRes.status, 200);
  assert.equal(updateRes.data.unit.neighborhood, 'Porto de Galinhas');
  assert.ok(
    repository.auditLogs.some(
      (l) => l.action_type === 'UNIT_UPDATED' && l.details_json?.neighborhood === 'Porto de Galinhas'
    )
  );
});

test('24. Ciclo #66: Central Unificada de Mensagens (Inbox multi-unidade, filtros, ack auditado, RBAC e entrega)', async () => {
  repository.resetMemoryStore();

  // Semeia 2 estações em unidades/bairros distintos
  const machine1 = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-inbox-nso-01',
    agentToken: 'tok-inbox-nso-01-secret',
    unitId: 1,
    sectorId: 1,
    inventory: {
      hostname: 'USF-REC-01',
      ip_address: '10.20.1.11',
      agent_version: '2.7.0-native-exe',
    },
  });
  const machine2 = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-inbox-cen-02',
    agentToken: 'tok-inbox-cen-02-secret',
    unitId: 2,
    sectorId: 5,
    inventory: {
      hostname: 'POLI-REC-02',
      ip_address: '10.20.2.21',
      agent_version: '2.7.0-native-exe',
    },
  });

  const adminLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'admin@ipojuca.pe.gov.br', password: 'Admin@Rmm2026' },
  });
  const techLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'suporte@ipojuca.pe.gov.br', password: 'Suporte@Rmm2026' },
  });
  const viewerLogin = await requestJson('POST', '/api/auth/login', {
    body: { email: 'gestao@ipojuca.pe.gov.br', password: 'Gestao@Rmm2026' },
  });
  const adminHdr = { Authorization: `Bearer ${adminLogin.data.token}` };
  const techHdr = { Authorization: `Bearer ${techLogin.data.token}` };
  const viewerHdr = { Authorization: `Bearer ${viewerLogin.data.token}` };

  const agent1Hdr = {
    'X-Agent-Uuid': 'agt-inbox-nso-01',
    'X-Agent-Token': 'tok-inbox-nso-01-secret',
  };
  const agent2Hdr = {
    'X-Agent-Uuid': 'agt-inbox-cen-02',
    'X-Agent-Token': 'tok-inbox-cen-02-secret',
  };

  // 1. Endpoint exige autenticação
  const unauthInbox = await requestJson('GET', '/api/messages/inbox');
  assert.equal(unauthInbox.status, 401);

  // 2. Mensagens chegam de duas unidades/bairros diferentes
  await requestJson('POST', '/api/agent/message', {
    headers: agent1Hdr,
    body: { sender: 'Maria Silva', message: 'Impressora de etiquetas travou na recepção.' },
  });
  await requestJson('POST', '/api/agent/message', {
    headers: agent1Hdr,
    body: { sender: 'Maria Silva', message: 'Temos pacientes aguardando ficha.' },
  });
  await requestJson('POST', '/api/agent/message', {
    headers: agent2Hdr,
    body: { sender: 'João Pedro', message: 'Sistema e-SUS ficou lento após atualização.' },
  });

  // 3. Listagem consolidada do Inbox + resumo global + zero vazamento de segredos
  const inboxAll = await requestJson('GET', '/api/messages/inbox', { headers: techHdr });
  assert.equal(inboxAll.status, 200);
  assert.equal(inboxAll.data.summary.total_conversations, 2);
  assert.equal(inboxAll.data.summary.pending_conversations, 2);
  assert.equal(inboxAll.data.summary.pending_messages, 3);
  assert.equal(inboxAll.data.summary.answered_conversations, 0);
  assert.equal(inboxAll.data.conversations.length, 2);
  assert.equal(
    JSON.stringify(inboxAll.data).includes('agent_token_hash'),
    false,
    'Inbox nunca deve vazar agent_token_hash'
  );

  // 4. Filtros por bairro, unidade e busca textual (sem acento)
  const byNeighborhood = await requestJson(
    'GET',
    `/api/messages/inbox?neighborhood=${encodeURIComponent('Ipojuca Centro')}`,
    { headers: techHdr }
  );
  assert.equal(byNeighborhood.status, 200);
  assert.equal(byNeighborhood.data.conversations.length, 1);
  assert.equal(byNeighborhood.data.conversations[0].hostname, 'POLI-REC-02');

  const byQuery = await requestJson(
    'GET',
    `/api/messages/inbox?q=${encodeURIComponent('etiquetas')}`,
    { headers: viewerHdr }
  );
  assert.equal(byQuery.status, 200);
  assert.equal(byQuery.data.conversations.length, 1);
  assert.equal(byQuery.data.conversations[0].machine_id, machine1.id);
  assert.equal(byQuery.data.conversations[0].last_client_sender, 'Maria Silva');

  // 5. RBAC: VIEWER é bloqueado (403) ao tentar marcar como atendida
  const viewerAck = await requestJson('POST', `/api/machines/${machine1.id}/messages/ack`, {
    headers: viewerHdr,
  });
  assert.equal(viewerAck.status, 403);

  // 6. TECH_N1 marca conversa 1 como atendida sem enviar nova resposta + gera auditoria
  const techAck = await requestJson('POST', `/api/machines/${machine1.id}/messages/ack`, {
    headers: techHdr,
  });
  assert.equal(techAck.status, 200);
  assert.equal(techAck.data.acknowledged_count, 2);
  assert.ok(
    repository.auditLogs.some(
      (l) =>
        l.action_type === 'AGENT_MESSAGES_ACKNOWLEDGED' &&
        Number(l.machine_id) === Number(machine1.id) &&
        Number(l.details_json?.acknowledged_count) === 2
    )
  );

  // Filtro PENDING agora retorna apenas machine2; ANSWERED retorna machine1
  const pendingOnly = await requestJson('GET', '/api/messages/inbox?filter=PENDING', {
    headers: adminHdr,
  });
  assert.equal(pendingOnly.data.summary.pending_conversations, 1);
  assert.equal(pendingOnly.data.summary.pending_messages, 1);
  assert.equal(pendingOnly.data.summary.answered_conversations, 1);
  assert.equal(pendingOnly.data.conversations.length, 1);
  assert.equal(pendingOnly.data.conversations[0].machine_id, machine2.id);

  const answeredOnly = await requestJson('GET', '/api/messages/inbox?filter=ANSWERED', {
    headers: adminHdr,
  });
  assert.equal(answeredOnly.data.conversations.length, 1);
  assert.equal(answeredOnly.data.conversations[0].machine_id, machine1.id);

  // 7. Nova mensagem do usuário reabre conversa 1 automaticamente como pendente
  await requestJson('POST', '/api/agent/message', {
    headers: agent1Hdr,
    body: { sender: 'Maria Silva', message: 'Voltou a dar erro na bandeja.' },
  });
  const afterReopen = await requestJson('GET', '/api/messages/inbox?filter=PENDING', {
    headers: adminHdr,
  });
  assert.equal(afterReopen.data.summary.pending_conversations, 2);
  assert.equal(afterReopen.data.summary.pending_messages, 2);

  // 8. Resposta da TI marca entregue somente após polling do agente (/api/agent/pending)
  const tiReply = await requestJson('POST', `/api/machines/${machine2.id}/messages`, {
    headers: techHdr,
    body: { message: 'Verificamos a rede, pode testar o e-SUS agora.' },
  });
  assert.equal(tiReply.status, 200);
  assert.equal(tiReply.data.message.delivered_to_agent, 0);

  const poll2 = await requestJson('GET', '/api/agent/pending?version=2.7.0-native-exe', {
    headers: agent2Hdr,
  });
  assert.equal(poll2.status, 200);
  assert.equal(poll2.data.messages.length, 1);

  const hist2 = await requestJson('GET', `/api/machines/${machine2.id}/messages`, {
    headers: techHdr,
  });
  const deliveredMsg = hist2.data.messages.find((m) => m.id === tiReply.data.message.id);
  assert.equal(Number(deliveredMsg.delivered_to_agent), 1);
});

test('25. Ciclo #67: Edifício Empresarial Multi-Pavimentos (floor_level, temas corporativos, template 2 andares e RBAC)', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };

  // 1. Criar unidade SEDE com planta empresarial de 2 andares (8 salas corporativas)
  const createSede = await requestJson('POST', '/api/units', {
    headers: adminHdr,
    body: {
      name: 'Secretaria Municipal de Saúde',
      code: 'SESAU-SEDE',
      unit_type: 'SEDE',
      neighborhood: 'Ipojuca Centro',
      address: 'Empresarial Saúde Ipojuca, Centro',
      corporate_template: true,
    },
  });
  assert.equal(createSede.status, 201);
  const sede = createSede.data.unit;
  assert.equal(sede.unit_type, 'SEDE');
  assert.equal(sede.sectors.length, 8);
  const floor1 = sede.sectors.filter((s) => Number(s.floor_level) === 1);
  const floor2 = sede.sectors.filter((s) => Number(s.floor_level) === 2);
  assert.equal(floor1.length, 4);
  assert.equal(floor2.length, 4);
  assert.ok(floor1.some((s) => s.room_theme === 'LOBBY'));
  assert.ok(floor1.some((s) => s.room_theme === 'TI'));
  assert.ok(floor2.some((s) => s.room_theme === 'EXEC'));
  assert.ok(floor2.some((s) => s.room_theme === 'MEET'));

  // 2. Criar sala adicional no 2º andar via CRUD e mover entre andares
  const addSec = await requestJson('POST', `/api/units/${sede.id}/sectors`, {
    headers: techHdr,
    body: {
      name: 'Assessoria Jurídica',
      code: 'JURID',
      room_theme: 'OPEN',
      floor_level: 2,
      auto_size: true,
    },
  });
  assert.equal(addSec.status, 201);
  assert.equal(Number(addSec.data.sector.floor_level), 2);
  assert.equal(addSec.data.sector.room_theme, 'OPEN');

  const editSec = await requestJson('PUT', `/api/sectors/${addSec.data.sector.id}`, {
    headers: techHdr,
    body: {
      floor_level: 1,
      room_theme: 'EXEC',
    },
  });
  assert.equal(editSec.status, 200);
  assert.equal(Number(editSec.data.sector.floor_level), 1);
  assert.equal(editSec.data.sector.room_theme, 'EXEC');

  // 3. Endpoint apply-corporate-template exige ADMIN_N2 (403 para TECH_N1)
  const techApply = await requestJson('POST', `/api/units/1/apply-corporate-template`, {
    headers: techHdr,
  });
  assert.equal(techApply.status, 403);

  // 4. Aplicar template empresarial em unidade existente vazia converte para SEDE 2 andares e audita
  const createEmpty = await requestJson('POST', '/api/units', {
    headers: adminHdr,
    body: {
      name: 'Anexo Administrativo Saúde',
      code: 'ANEXO-ADM',
      unit_type: 'USF',
      create_default_sectors: false,
    },
  });
  const applied = await requestJson(
    'POST',
    `/api/units/${createEmpty.data.unit.id}/apply-corporate-template`,
    { headers: adminHdr }
  );
  assert.equal(applied.status, 200);
  assert.equal(applied.data.unit.unit_type, 'SEDE');
  assert.equal(applied.data.unit.sectors.length, 8);
  assert.ok(
    repository.auditLogs.some((l) => l.action_type === 'UNIT_CORPORATE_TEMPLATE_APPLIED')
  );
});

test('26. Ciclo #68: Alocação Multi-Corredores Balanceada (10 salas) e Reorganização 1 Clique (RBAC + Preservação de PCs)', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };

  // 1. Cria unidade SEDE (4 salas no 1º andar) e adiciona +6 salas sucessivas no 1º andar (total 10)
  const createSede = await requestJson('POST', '/api/units', {
    headers: adminHdr,
    body: {
      name: 'Secretaria Saúde Multi-Corredor',
      code: 'SESAU-MC',
      unit_type: 'SEDE',
      corporate_template: true,
    },
  });
  assert.equal(createSede.status, 201);
  const unitId = createSede.data.unit.id;

  const extraNames = [
    'Compras & Contratos',
    'Assessoria Jurídica',
    'Auditoria SUS',
    'Transporte Sanitário',
    'Almoxarifado Central',
    'Atenção Básica',
  ];
  for (let i = 0; i < extraNames.length; i += 1) {
    const res = await requestJson('POST', `/api/units/${unitId}/sectors`, {
      headers: techHdr,
      body: {
        name: extraNames[i],
        room_theme: 'OPEN',
        floor_level: 1,
        auto_size: true,
      },
    });
    assert.equal(res.status, 201);
  }

  const unitsRes = await requestJson('GET', '/api/units', { headers: adminHdr });
  const sede = unitsRes.data.units.find((u) => u.id === unitId);
  const f1 = sede.sectors.filter((s) => Number(s.floor_level) === 1);
  assert.equal(f1.length, 10);

  // Zero sobreposição entre salas do 1º andar
  for (let i = 0; i < f1.length; i += 1) {
    for (let j = i + 1; j < f1.length; j += 1) {
      const a = f1[i];
      const b = f1[j];
      const overlapX = Math.abs(a.bounds_x - b.bounds_x) < (a.width_3d + b.width_3d) / 2 - 0.1;
      const overlapZ = Math.abs(a.bounds_z - b.bounds_z) < (a.depth_3d + b.depth_3d) / 2 - 0.1;
      assert.equal(overlapX && overlapZ, false, `Salas ${a.code} e ${b.code} colidiram`);
    }
  }

  // Deve ter exatamente 4 fileiras (2 corredores reais de >= 2.0m), 3+3 no Corredor 1 e 2+2 no Corredor 2
  const rowsZ = [...new Set(f1.map((s) => Number(s.bounds_z).toFixed(2)))]
    .map(Number)
    .sort((a, b) => a - b);
  assert.equal(rowsZ.length, 4, `Esperava 4 fileiras (2 corredores), veio: ${rowsZ.join(', ')}`);
  const countsByRow = rowsZ.map(
    (z) => f1.filter((s) => Math.abs(Number(s.bounds_z) - z) < 0.05).length
  );
  assert.deepEqual(countsByRow, [3, 3, 2, 2], `Lados devem estar balanceados: ${countsByRow}`);
  // Corredor 1 entre fila 0 e fila 1 >= 2.0m; Corredor 2 entre fila 2 e fila 3 >= 2.0m
  const gapCorridor1 = rowsZ[1] - rowsZ[0] - 5.2;
  const gapCorridor2 = rowsZ[3] - rowsZ[2] - 5.2;
  assert.ok(gapCorridor1 >= 2.0, `Corredor 1 estreito demais: ${gapCorridor1}`);
  assert.ok(gapCorridor2 >= 2.0, `Corredor 2 estreito demais: ${gapCorridor2}`);

  // 2. Simula planta legada empilhada (sem corredor) + máquina vinculada, e testa reorganize-layout
  const targetSector = f1[f1.length - 1];
  // Desorganiza manualmente duas salas empilhando sem corredor (simulando banco legado)
  await repository.updateSector(f1[4].id, { boundsX: -5.25, boundsZ: 8.9 });
  await repository.updateSector(f1[5].id, { boundsX: 5.25, boundsZ: 8.9 });
  await repository.updateSector(f1[6].id, { boundsX: -5.25, boundsZ: 14.1 });
  await repository.updateSector(f1[7].id, { boundsX: 5.25, boundsZ: 14.1 });

  const enrolled = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-sesau-mc-01',
    agentToken: 'tok-sesau-mc-01-secret',
    unitId,
    sectorId: targetSector.id,
    inventory: {
      hostname: 'SESAU-MC-01',
      ip_address: '10.68.0.10',
    },
  });

  // RBAC: TECH_N1 recebe 403
  const techReorg = await requestJson('POST', `/api/units/${unitId}/reorganize-layout`, {
    headers: techHdr,
  });
  assert.equal(techReorg.status, 403);

  // ADMIN_N2 reorganiza com sucesso, preserva máquina e gera trilha de auditoria
  const adminReorg = await requestJson('POST', `/api/units/${unitId}/reorganize-layout`, {
    headers: adminHdr,
  });
  assert.equal(adminReorg.status, 200);
  assert.equal(adminReorg.data.status, 'reorganized');
  assert.equal(adminReorg.data.reorganized_count, 14); // 10 do 1º andar + 4 do 2º andar

  const reorgF1 = adminReorg.data.unit.sectors.filter((s) => Number(s.floor_level) === 1);
  const reorgRows = [...new Set(reorgF1.map((s) => Number(s.bounds_z).toFixed(2)))]
    .map(Number)
    .sort((a, b) => a - b);
  assert.equal(reorgRows.length, 4);
  assert.ok(reorgRows[1] - reorgRows[0] - 5.2 >= 2.0);
  assert.ok(reorgRows[3] - reorgRows[2] - 5.2 >= 2.0);

  const preservedMachine = await repository.findMachineById(enrolled.id);
  assert.equal(Number(preservedMachine.sector_id), Number(targetSector.id));
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'UNIT_LAYOUT_REORGANIZED'));
});

test('27. Ciclo #70: Bloqueio Centralizado de Sites e Programas (Herança, Exceções, RBAC, Anti-Injeção e Sync do Agente)', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };
  const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };

  // Registra duas estações na Unidade 1 em setores diferentes (Setor 1 = Recepção, Setor 2 = Consultório 01)
  const machineA = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-pol-sec1-01',
    agentToken: 'tok-pol-sec1-secret',
    unitId: 1,
    sectorId: 1,
    inventory: { hostname: 'USF-REC-POL01', ip_address: '10.70.1.11', agent_version: '2.8.0-native-exe' },
  });
  const machineB = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-pol-sec2-02',
    agentToken: 'tok-pol-sec2-secret',
    unitId: 1,
    sectorId: 2,
    inventory: { hostname: 'USF-CONS-POL02', ip_address: '10.70.1.12', agent_version: '2.8.0-native-exe' },
  });
  const agentAHdr = { 'X-Agent-Uuid': 'agt-pol-sec1-01', 'X-Agent-Token': 'tok-pol-sec1-secret' };
  const agentBHdr = { 'X-Agent-Uuid': 'agt-pol-sec2-02', 'X-Agent-Token': 'tok-pol-sec2-secret' };

  // 1. Catálogo de categorias e proteções do sistema
  const catRes = await requestJson('GET', '/api/policies/catalog', { headers: techHdr });
  assert.equal(catRes.status, 200);
  assert.ok(catRes.data.categories.some((c) => c.key === 'STREAMING'));
  assert.ok(catRes.data.protected_system_apps.includes('explorer.exe'));
  assert.ok(catRes.data.protected_system_apps.includes('ipojucarmm-agent.exe'));

  // 2. RBAC: TECH_N1 e VIEWER recebem 403 ao tentar criar política
  const techCreate = await requestJson('POST', '/api/policies', {
    headers: techHdr,
    body: { name: 'Tentativa N1', scope_type: 'GLOBAL', blocked_domains: ['facebook.com'] },
  });
  assert.equal(techCreate.status, 403);
  const viewerCreate = await requestJson('POST', '/api/policies', {
    headers: viewerHdr,
    body: { name: 'Tentativa Viewer', scope_type: 'GLOBAL', blocked_domains: ['facebook.com'] },
  });
  assert.equal(viewerCreate.status, 403);

  // 3. Segurança (@security): rejeita injeção no hosts, localhost e processos críticos do Windows/RMM
  const injectRes = await requestJson('POST', '/api/policies', {
    headers: adminHdr,
    body: {
      name: 'Injeção Hosts',
      scope_type: 'GLOBAL',
      blocked_domains: ['evil.com\n127.0.0.1 banco.gov.br'],
    },
  });
  assert.equal(injectRes.status, 400);

  const localhostRes = await requestJson('POST', '/api/policies', {
    headers: adminHdr,
    body: { name: 'Bloqueio Localhost', scope_type: 'GLOBAL', blocked_domains: ['localhost'] },
  });
  assert.equal(localhostRes.status, 400);

  const critAppRes = await requestJson('POST', '/api/policies', {
    headers: adminHdr,
    body: { name: 'Bloqueio Explorer', scope_type: 'GLOBAL', blocked_apps: ['explorer.exe'] },
  });
  assert.equal(critAppRes.status, 400);

  const rmmAppRes = await requestJson('POST', '/api/policies', {
    headers: adminHdr,
    body: { name: 'Bloqueio Agente', scope_type: 'GLOBAL', blocked_apps: ['IpojucaRMM-Agent.exe'] },
  });
  assert.equal(rmmAppRes.status, 400);

  // 4. Criar Política Global (categoria STREAMING + domínio normalizado + apps steam/discord)
  const createGlobal = await requestJson('POST', '/api/policies', {
    headers: adminHdr,
    body: {
      name: 'Padrão Institucional — Streaming e Jogos',
      description: 'Bloqueia streaming, TikTok e clientes de jogos na rede.',
      scope_type: 'GLOBAL',
      block_categories: ['STREAMING'],
      blocked_domains: ['https://www.TikTok.com/trending', 'bet365.com'],
      blocked_apps: ['steam', 'Discord.EXE'],
    },
  });
  assert.equal(createGlobal.status, 201);
  const globalPol = createGlobal.data.policy;
  assert.deepEqual(globalPol.blocked_domains, ['bet365.com', 'tiktok.com']);
  assert.deepEqual(globalPol.blocked_apps, ['discord.exe', 'steam.exe']);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'ENDPOINT_POLICY_CREATED'));

  // 5. Criar Exceção no Setor 2 liberando youtube.com e discord.exe
  const createException = await requestJson('POST', '/api/policies', {
    headers: adminHdr,
    body: {
      name: 'Exceção Consultório 01 — Telemedicina',
      scope_type: 'SECTOR',
      scope_id: 2,
      allowed_domains: ['youtube.com'],
      allowed_apps: ['discord.exe'],
    },
  });
  assert.equal(createException.status, 201);

  // 6. Verificar cascata efetiva: Machine A bloqueia tudo; Machine B libera youtube.com e discord.exe
  const effA = await requestJson('GET', `/api/machines/${machineA.id}/effective-policy`, { headers: techHdr });
  assert.equal(effA.status, 200);
  assert.ok(effA.data.blocked_domains.includes('youtube.com'));
  assert.ok(effA.data.blocked_domains.includes('netflix.com'));
  assert.ok(effA.data.blocked_domains.includes('tiktok.com'));
  assert.ok(effA.data.blocked_apps.includes('steam.exe'));
  assert.ok(effA.data.blocked_apps.includes('discord.exe'));
  assert.equal(effA.data.sync.status, 'PENDING');

  const effB = await requestJson('GET', `/api/machines/${machineB.id}/effective-policy`, { headers: viewerHdr });
  assert.equal(effB.status, 200);
  assert.equal(effB.data.blocked_domains.includes('youtube.com'), false, 'Exceção do setor deve liberar youtube.com');
  assert.equal(effB.data.blocked_domains.includes('youtu.be'), false, 'Exceção de youtube.com também deve liberar youtu.be');
  assert.ok(effA.data.blocked_domains.includes('youtube-nocookie.com'), 'Bloquear youtube.com deve cobrir youtube-nocookie.com');
  assert.ok(effB.data.allowed_domains.includes('youtube.com'));
  assert.ok(effB.data.blocked_domains.includes('netflix.com'));
  assert.equal(effB.data.blocked_apps.includes('discord.exe'), false, 'Exceção do setor deve liberar discord.exe');
  assert.ok(effB.data.blocked_apps.includes('steam.exe'));
  assert.notEqual(effA.data.policy_hash, effB.data.policy_hash);

  // 7. Fluxo completo do Agente Windows: pending (policy_hash) -> GET /api/agent/policy -> POST /api/agent/policy-ack
  const pendingA = await requestJson('GET', '/api/agent/pending?agent_version=2.8.0-native-exe', {
    headers: agentAHdr,
  });
  assert.equal(pendingA.status, 200);
  assert.equal(pendingA.data.policy_hash, effA.data.policy_hash);

  const agentPolA = await requestJson('GET', '/api/agent/policy', { headers: agentAHdr });
  assert.equal(agentPolA.status, 200);
  assert.equal(agentPolA.data.policy_hash, effA.data.policy_hash);
  assert.ok(agentPolA.data.blocked_domains.includes('youtube.com'));
  assert.ok(agentPolA.data.blocked_apps.includes('steam.exe'));
  assert.equal(agentPolA.data.enforce_browser_policies, true);
  assert.equal(agentPolA.data.enforce_hosts_file, true);
  assert.equal(agentPolA.data.enforce_process_guard, true);

  const ackA = await requestJson('POST', '/api/agent/policy-ack', {
    headers: agentAHdr,
    body: {
      applied_policy_hash: effA.data.policy_hash,
      status: 'APPLIED',
      blocked_sites_count: agentPolA.data.blocked_domains.length,
      blocked_apps_count: agentPolA.data.blocked_apps.length,
      blocked_events: ['steam.exe encerrado às 09:15 pela política institucional'],
    },
  });
  assert.equal(ackA.status, 200);
  assert.equal(ackA.data.sync.status, 'APPLIED');
  assert.equal(ackA.data.sync.blocked_events_total, 1);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'ENDPOINT_POLICY_ENFORCED'));

  // Overview da frota reflete 1 sincronizada e 1 pendente
  const overviewRes = await requestJson('GET', '/api/policies', { headers: adminHdr });
  assert.equal(overviewRes.status, 200);
  assert.equal(overviewRes.data.summary.total_policies, 2);
  assert.equal(overviewRes.data.summary.active_policies, 2);
  assert.equal(overviewRes.data.summary.synced_machines, 1);
  assert.equal(overviewRes.data.summary.pending_machines, 1);
  assert.equal(overviewRes.data.summary.total_blocked_events, 1);

  // 8. Pausar e excluir política altera policy_hash (forçando limpeza limpa no agente) e gera auditoria
  const pauseGlobal = await requestJson('PUT', `/api/policies/${globalPol.id}`, {
    headers: adminHdr,
    body: { is_enabled: false },
  });
  assert.equal(pauseGlobal.status, 200);
  assert.equal(pauseGlobal.data.policy.is_enabled, 0);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'ENDPOINT_POLICY_UPDATED'));

  const agentPolAfterPause = await requestJson('GET', '/api/agent/policy', { headers: agentAHdr });
  assert.equal(agentPolAfterPause.data.blocked_domains.length, 0);
  assert.equal(agentPolAfterPause.data.blocked_apps.length, 0);
  assert.notEqual(agentPolAfterPause.data.policy_hash, effA.data.policy_hash);

  // Machine B (que tinha só exceção) continua sem bloqueios
  const agentPolB = await requestJson('GET', '/api/agent/policy', { headers: agentBHdr });
  assert.equal(agentPolB.data.blocked_domains.length, 0);
  assert.equal(agentPolB.data.blocked_apps.length, 0);

  const delGlobal = await requestJson('DELETE', `/api/policies/${globalPol.id}`, { headers: adminHdr });
  assert.equal(delGlobal.status, 200);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'ENDPOINT_POLICY_DELETED'));
});

test('28. Ciclo #70.2: Categorias Editáveis de Sites (CRUD, RBAC, Reset, Proteção em Uso e Recálculo Automático do Hash)', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };

  const machine = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-cat-test-01',
    agentToken: 'tok-cat-test-secret',
    unitId: 1,
    sectorId: 1,
    inventory: { hostname: 'USF-CAT-01', ip_address: '10.70.2.11', agent_version: '2.8.1-native-exe' },
  });
  const agentHdr = { 'X-Agent-Uuid': 'agt-cat-test-01', 'X-Agent-Token': 'tok-cat-test-secret' };

  // 1. RBAC: TECH_N1 não pode criar/editar/excluir categorias (403)
  const techCreate = await requestJson('POST', '/api/policies/categories', {
    headers: techHdr,
    body: { label: 'Compras', domains: ['shopee.com.br'] },
  });
  assert.equal(techCreate.status, 403);

  // 2. Validação anti-injeção e proteção do sistema (400)
  const badDom = await requestJson('POST', '/api/policies/categories', {
    headers: adminHdr,
    body: { label: 'Maliciosa', domains: ['localhost'] },
  });
  assert.equal(badDom.status, 400);

  // 3. Criar categoria personalizada "Compras Online"
  const createCat = await requestJson('POST', '/api/policies/categories', {
    headers: adminHdr,
    body: {
      label: 'Compras Online',
      description: 'Lojas virtuais e marketplaces',
      domains: ['https://www.MercadoLivre.com.br', 'shopee.com.br', 'shein.com'],
    },
  });
  assert.equal(createCat.status, 201);
  const customKey = createCat.data.category.key;
  assert.equal(customKey, 'COMPRAS_ONLINE');
  assert.deepEqual(createCat.data.category.domains, ['mercadolivre.com.br', 'shein.com', 'shopee.com.br']);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'ENDPOINT_CATEGORY_CREATED'));

  // 4. Criar política Global usando a nova categoria personalizada + STREAMING
  const createPol = await requestJson('POST', '/api/policies', {
    headers: adminHdr,
    body: {
      name: 'Bloqueio Compras + Streaming',
      scope_type: 'GLOBAL',
      block_categories: [customKey, 'STREAMING'],
    },
  });
  assert.equal(createPol.status, 201);

  const polBefore = await requestJson('GET', '/api/agent/policy', { headers: agentHdr });
  assert.equal(polBefore.status, 200);
  assert.ok(polBefore.data.blocked_domains.includes('shopee.com.br'));
  assert.ok(polBefore.data.blocked_domains.includes('youtube.com'));
  const hashBefore = polBefore.data.policy_hash;

  // 5. Editar categoria personalizada (adicionar amazon.com.br e remover shein.com) -> policy_hash muda automaticamente!
  const editCat = await requestJson('PUT', `/api/policies/categories/${customKey}`, {
    headers: adminHdr,
    body: {
      domains: ['mercadolivre.com.br', 'shopee.com.br', 'amazon.com.br'],
    },
  });
  assert.equal(editCat.status, 200);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'ENDPOINT_CATEGORY_UPDATED'));

  const polAfterEdit = await requestJson('GET', '/api/agent/policy', { headers: agentHdr });
  assert.notEqual(polAfterEdit.data.policy_hash, hashBefore, 'Editar categoria deve alterar policy_hash do agente');
  assert.ok(polAfterEdit.data.blocked_domains.includes('amazon.com.br'));
  assert.equal(polAfterEdit.data.blocked_domains.includes('shein.com'), false);

  // 6. Editar categoria de fábrica STREAMING e depois restaurar para padrão (reset)
  const editSys = await requestJson('PUT', '/api/policies/categories/STREAMING', {
    headers: adminHdr,
    body: { domains: ['netflix.com'] },
  });
  assert.equal(editSys.status, 200);
  assert.equal(editSys.data.category.is_customized, true);

  const polAfterSysEdit = await requestJson('GET', '/api/agent/policy', { headers: agentHdr });
  assert.equal(polAfterSysEdit.data.blocked_domains.includes('youtube.com'), false);

  const resetSys = await requestJson('POST', '/api/policies/categories/STREAMING/reset', {
    headers: adminHdr,
  });
  assert.equal(resetSys.status, 200);
  assert.equal(resetSys.data.category.is_customized, false);
  assert.ok(resetSys.data.category.domains.includes('youtube.com'));
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'ENDPOINT_CATEGORY_RESET'));

  // 7. Proteção 409 ao tentar excluir categoria de fábrica OU categoria em uso por política
  const delSystem = await requestJson('DELETE', '/api/policies/categories/STREAMING', { headers: adminHdr });
  assert.equal(delSystem.status, 409);

  const delInUse = await requestJson('DELETE', `/api/policies/categories/${customKey}`, { headers: adminHdr });
  assert.equal(delInUse.status, 409);

  // Após remover política, exclusão da categoria personalizada funciona (200)
  await requestJson('DELETE', `/api/policies/${createPol.data.policy.id}`, { headers: adminHdr });
  const delCustomOk = await requestJson('DELETE', `/api/policies/categories/${customKey}`, { headers: adminHdr });
  assert.equal(delCustomOk.status, 200);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'ENDPOINT_CATEGORY_DELETED'));
});

test('29. Ciclo #71: Acesso Remoto Desassistido RustDesk Self-Hosted (Cofre AES-256-GCM, RBAC, LGPD e Rotação)', async () => {
  const machine = await enrollTestMachine();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };
  const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };
  const agentHdr = {
    'X-Agent-Uuid': 'agt-usf-nso-rec01',
    'X-Agent-Token': 'tok-usf-nso-rec01-secret',
  };

  // 1. Estado inicial desativado + RBAC em PUT /api/remote/config
  const initCfg = await requestJson('GET', '/api/remote/config', { headers: viewerHdr });
  assert.equal(initCfg.status, 200);
  assert.equal(initCfg.data.config.is_enabled, 0);

  const techPut = await requestJson('PUT', '/api/remote/config', {
    headers: techHdr,
    body: { is_enabled: true, server_host: '31.97.86.253', public_key: 'A1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6=' },
  });
  assert.equal(techPut.status, 403);

  const viewerPut = await requestJson('PUT', '/api/remote/config', {
    headers: viewerHdr,
    body: { is_enabled: true, server_host: '31.97.86.253', public_key: 'A1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6=' },
  });
  assert.equal(viewerPut.status, 403);

  // 2. Validação 400 ao tentar habilitar sem server_host ou sem public_key
  const badNoHost = await requestJson('PUT', '/api/remote/config', {
    headers: adminHdr,
    body: { is_enabled: true, server_host: '', public_key: 'A1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6=' },
  });
  assert.equal(badNoHost.status, 400);

  const badNoKey = await requestJson('PUT', '/api/remote/config', {
    headers: adminHdr,
    body: { is_enabled: true, server_host: '31.97.86.253', public_key: '' },
  });
  assert.equal(badNoKey.status, 400);

  // 3. ADMIN_N2 ativa RustDesk Self-Hosted + auditoria REMOTE_CONFIG_UPDATED
  const pubKey = 'IpojucaKeyEd25519PubValueTest2026ABC123=';
  const okCfg = await requestJson('PUT', '/api/remote/config', {
    headers: adminHdr,
    body: {
      is_enabled: true,
      server_host: '31.97.86.253',
      relay_host: '31.97.86.253',
      public_key: pubKey,
      auto_install_client: true,
      client_download_url: 'https://rmm.ipojuca.pe.gov.br/downloads/rustdesk-setup.exe',
      rotate_password_after_session: true,
    },
  });
  assert.equal(okCfg.status, 200);
  assert.equal(okCfg.data.config.is_enabled, 1);
  assert.equal(okCfg.data.config.server_host, '31.97.86.253');
  assert.ok(okCfg.data.config.config_hash && okCfg.data.config.config_hash.length === 64);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'REMOTE_CONFIG_UPDATED'));

  // 4. Script configurador 1-clique do PC do técnico (RBAC: VIEWER=403, TECH_N1=200)
  const viewerScript = await requestJson('GET', '/api/remote/technician-setup-script', { headers: viewerHdr });
  assert.equal(viewerScript.status, 403);

  const techScript = await requestJson('GET', '/api/remote/technician-setup-script', { headers: techHdr });
  assert.equal(techScript.status, 200);
  assert.ok(techScript.text.includes('pulso-remote://'), 'Script deve registrar protocolo pulso-remote://');
  assert.ok(techScript.text.includes('31.97.86.253'), 'Script deve conter IP/host do servidor');
  assert.ok(techScript.text.includes(pubKey), 'Script deve conter a chave pública Ed25519');

  // 5. Agente descobre remote_config_hash via /api/agent/pending e baixa /api/agent/remote-config
  const pending1 = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(pending1.status, 200);
  assert.equal(pending1.data.remote_config_hash, okCfg.data.config.config_hash);
  assert.equal(pending1.data.remote_rotate_requested, false);
  assert.equal(pending1.data.remote_notice, null);

  const agentCfg = await requestJson('GET', '/api/agent/remote-config', { headers: agentHdr });
  assert.equal(agentCfg.status, 200);
  assert.equal(agentCfg.data.is_enabled, true);
  assert.equal(agentCfg.data.server_host, '31.97.86.253');
  assert.equal(agentCfg.data.public_key, pubKey);

  // 6. Agente envia status + senha individual -> cofre cifra em AES-256-GCM e NUNCA vaza em listagens
  const secretPass1 = 'PulsoVault#2026!Ab9x';
  const statusPost = await requestJson('POST', '/api/agent/remote-status', {
    headers: agentHdr,
    body: {
      rustdesk_id: '842 910 331',
      rustdesk_installed: true,
      rustdesk_version: '1.3.8',
      unattended_ready: true,
      password: secretPass1,
    },
  });
  assert.equal(statusPost.status, 200);
  assert.equal(statusPost.data.remote.rustdesk_id, '842910331');
  assert.equal(statusPost.data.remote.unattended_ready, 1);
  assert.equal(statusPost.data.remote.has_vault_password, true);

  // Verifica no repositório que foi gravado apenas ciphertext AES-256-GCM
  const rawRecord = await repository.getMachineRemoteAccessRaw(machine.id);
  assert.ok(rawRecord.password_ciphertext.startsWith('aes256gcm:'));
  assert.equal(rawRecord.password_ciphertext.includes(secretPass1), false);

  // Verifica ausência total da senha ou ciphertext em endpoints de leitura
  const machineRemoteView = await requestJson('GET', `/api/machines/${machine.id}/remote-status`, { headers: viewerHdr });
  assert.equal(machineRemoteView.status, 200);
  assert.equal(machineRemoteView.data.unattended_ready, 1);
  assert.equal(machineRemoteView.data.can_connect, true);
  assert.equal(JSON.stringify(machineRemoteView.data).includes(secretPass1), false);
  assert.equal(JSON.stringify(machineRemoteView.data).includes('aes256gcm:'), false);

  const machinesList = await requestJson('GET', '/api/machines', { headers: techHdr });
  assert.equal(machinesList.status, 200);
  assert.equal(JSON.stringify(machinesList.data).includes(secretPass1), false);
  assert.equal(JSON.stringify(machinesList.data).includes('aes256gcm:'), false);

  const cfgCheck = await requestJson('GET', '/api/remote/config', { headers: techHdr });
  assert.equal(cfgCheck.status, 200);
  assert.equal(cfgCheck.data.summary.ready_machines, 1);
  assert.equal(JSON.stringify(cfgCheck.data).includes(secretPass1), false);

  // 7. Início de sessão remota: VIEWER recebe 403; TECH_N1 recebe 201 com launch_uri e session_password
  const viewerStart = await requestJson('POST', `/api/machines/${machine.id}/remote-sessions`, {
    headers: viewerHdr,
    body: { reason: 'Tentativa não autorizada' },
  });
  assert.equal(viewerStart.status, 403);

  const techStart = await requestJson('POST', `/api/machines/${machine.id}/remote-sessions`, {
    headers: techHdr,
    body: { reason: 'Chamado #4412 — Impressora recepção' },
  });
  assert.equal(techStart.status, 201);
  const sessionUuid = techStart.data.session.session_uuid;
  assert.ok(sessionUuid);
  assert.equal(techStart.data.session.status, 'ACTIVE');
  assert.equal(techStart.data.connection.rustdesk_id, '842910331');
  assert.equal(techStart.data.connection.session_password, secretPass1);
  assert.ok(techStart.data.connection.launch_uri.startsWith('pulso-remote://connect?id=842910331&p='));
  assert.equal(techStart.data.connection.fallback_uri, 'rustdesk://842910331');
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'REMOTE_SESSION_STARTED'));

  // 8. Transparência LGPD: próximo /api/agent/pending entrega aviso único à bandeja e limpa depois
  const pendingNotice = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(pendingNotice.status, 200);
  assert.ok(pendingNotice.data.remote_notice, 'Agente deve receber aviso transparente LGPD');
  assert.ok(pendingNotice.data.remote_notice.message.includes('Chamado #4412'));

  const pendingAfterNotice = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(pendingAfterNotice.data.remote_notice, null, 'Aviso LGPD deve ser entregue uma única vez');

  // 9. Encerramento da sessão (VIEWER=403, TECH_N1=200) -> solicita rotação automática de senha
  const viewerEnd = await requestJson('POST', `/api/remote/sessions/${sessionUuid}/end`, { headers: viewerHdr });
  assert.equal(viewerEnd.status, 403);

  const techEnd = await requestJson('POST', `/api/remote/sessions/${sessionUuid}/end`, { headers: techHdr });
  assert.equal(techEnd.status, 200);
  assert.equal(techEnd.data.session.status, 'ENDED');
  assert.equal(techEnd.data.password_rotation_requested, true);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'REMOTE_SESSION_ENDED'));

  // Agente detecta remote_rotate_requested = true e reporta nova senha rotacionada
  const pendingRotate = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(pendingRotate.status, 200);
  assert.equal(pendingRotate.data.remote_rotate_requested, true);

  const secretPass2 = 'NovaSenhaRot#2026!Zy7k';
  const rotatedPost = await requestJson('POST', '/api/agent/remote-status', {
    headers: agentHdr,
    body: {
      rustdesk_id: '842910331',
      rustdesk_installed: true,
      rustdesk_version: '1.3.8',
      unattended_ready: true,
      password: secretPass2,
    },
  });
  assert.equal(rotatedPost.status, 200);
  assert.equal(rotatedPost.data.remote.rotate_requested, 0);

  const pendingAfterRotate = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(pendingAfterRotate.data.remote_rotate_requested, false);

  // Nova sessão usa a nova senha rotacionada + gera callback HMAC auto-end
  const techStart2 = await requestJson('POST', `/api/machines/${machine.id}/remote-sessions`, {
    headers: { ...techHdr, origin: 'http://31.97.86.253:8095' },
    body: { reason: 'Validação pós-rotação' },
  });
  assert.equal(techStart2.status, 201);
  assert.equal(techStart2.data.connection.session_password, secretPass2);
  const uri2 = new URL(techStart2.data.connection.launch_uri);
  assert.equal(uri2.searchParams.get('sid'), techStart2.data.session.session_uuid);
  assert.ok(uri2.searchParams.get('cb').endsWith(`/api/remote/sessions/${techStart2.data.session.session_uuid}/auto-end`));
  const validSig = uri2.searchParams.get('sig');
  assert.match(validSig, /^[a-f0-9]{64}$/);

  // Iniciar outra sessão na mesma máquina fecha automaticamente a anterior (zero acúmulo de sessões zumbis)
  const techStart3 = await requestJson('POST', `/api/machines/${machine.id}/remote-sessions`, {
    headers: { ...techHdr, origin: 'http://31.97.86.253:8095' },
    body: { reason: 'Reconexão rápida' },
  });
  assert.equal(techStart3.status, 201);
  const prev2 = await repository.findRemoteSessionByUuid(techStart2.data.session.session_uuid);
  assert.equal(prev2.status, 'ENDED', 'Nova sessão deve encerrar automaticamente a sessão ACTIVE anterior');

  // Auto-encerramento assinado (quando o técnico fecha o RustDesk): rejeita assinatura forjada (403) e aceita HMAC válido (200)
  const uri3 = new URL(techStart3.data.connection.launch_uri);
  const badAutoEnd = await requestJson('POST', `/api/remote/sessions/${techStart3.data.session.session_uuid}/auto-end`, {
    body: { sig: '0'.repeat(64) },
  });
  assert.equal(badAutoEnd.status, 403);

  const okAutoEnd = await requestJson('POST', `/api/remote/sessions/${techStart3.data.session.session_uuid}/auto-end`, {
    body: { sig: uri3.searchParams.get('sig'), reason: 'RUSTDESK_CLOSED' },
  });
  assert.equal(okAutoEnd.status, 200);
  assert.equal(okAutoEnd.data.session.status, 'ENDED');

  const statusAfterAutoEnd = await requestJson('GET', `/api/machines/${machine.id}/remote-status`, { headers: viewerHdr });
  assert.equal(statusAfterAutoEnd.data.active_session, null, 'Não deve restar nenhuma sessão ativa após auto-end');

  const pendingAfterAutoEnd = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(pendingAfterAutoEnd.data.remote_rotate_requested, true);

  // Histórico global lista as 3 sessões sem expor nenhuma senha
  const sessionsList = await requestJson('GET', '/api/remote/sessions', { headers: viewerHdr });
  assert.equal(sessionsList.status, 200);
  assert.equal(sessionsList.data.sessions.length, 3);
  assert.equal(JSON.stringify(sessionsList.data).includes(secretPass1), false);
  assert.equal(JSON.stringify(sessionsList.data).includes(secretPass2), false);
});

test('30. Hotfix v2.9.4: Detecção OFFLINE em 45s e atualização em tempo real do IPv4 no polling', async () => {
  const machine = await enrollTestMachine();
  assert.equal(env.offlineThresholdSeconds, 45, 'Threshold padrão de queda de rede deve ser 45s');

  const agentHdr = {
    'X-Agent-Uuid': 'agt-usf-nso-rec01',
    'X-Agent-Token': 'tok-usf-nso-rec01-secret',
  };

  // 1. Atualização imediata do IPv4 via polling (ex.: troca de DHCP)
  const pollNewIp = await requestJson(
    'GET',
    '/api/agent/pending?agent_version=2.9.4-native-exe&idle_seconds=5&ip_address=10.200.44.88',
    { headers: { ...agentHdr, 'X-Agent-IP': '10.200.44.88' } }
  );
  assert.equal(pollNewIp.status, 200);
  const updated = await repository.findMachineById(machine.id);
  assert.equal(updated.ip_address, '10.200.44.88');

  // 2. Ignora IPs inválidos, loopback (127.x) e APIPA (169.254.x) para nunca corromper o IP real
  for (const badIp of ['127.0.0.1', '169.254.12.34', '0.0.0.0', '999.1.1.1', 'not-an-ip']) {
    const r = await requestJson('GET', `/api/agent/pending?ip_address=${encodeURIComponent(badIp)}`, {
      headers: { ...agentHdr, 'X-Agent-IP': badIp },
    });
    assert.equal(r.status, 200);
  }
  const afterBad = await repository.findMachineById(machine.id);
  assert.equal(afterBad.ip_address, '10.200.44.88');

  // 3. Queda abrupta de internet/energia: após 50s sem polling, markStaleMachinesOffline(45) marca OFFLINE imediatamente
  const memRef = repository.machines.find((m) => m.id === machine.id);
  memRef.last_seen_at = new Date(Date.now() - 50 * 1000).toISOString();
  const wentOffline = await repository.markStaleMachinesOffline(env.offlineThresholdSeconds);
  assert.equal(wentOffline.length, 1);
  assert.equal(wentOffline[0].health_status, 'OFFLINE');

  // 4. Assim que o PC volta à rede e faz 1 polling com novo IP, volta a ONLINE já com o IP novo
  const pollRecovered = await requestJson(
    'GET',
    '/api/agent/pending?agent_version=2.9.4-native-exe&idle_seconds=0&ip_address=10.200.44.99',
    { headers: { ...agentHdr, 'X-Agent-IP': '10.200.44.99' } }
  );
  assert.equal(pollRecovered.status, 200);
  const recovered = await repository.findMachineById(machine.id);
  assert.equal(recovered.health_status, 'NORMAL');
  assert.equal(recovered.ip_address, '10.200.44.99');
});

test('31. Ciclo #72: Monitoramento de Ativos de Rede via Sonda Local (SNMP Vault, Anti-SSRF, Failover, Histerese e Discovery)', async () => {
  const probe1 = await enrollTestMachine();
  // Enrola 2ª estação na mesma unidade (failover) e 3ª em outra unidade (isolamento)
  const probe2 = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-usf-nso-adm02',
    agentToken: 'tok-usf-nso-adm02-secret',
    unitId: 1,
    sectorId: 4,
    inventory: { hostname: 'USF-NSO-ADM02', ip_address: '10.14.1.12', agent_version: '2.10.0-native-exe' },
  });
  const otherUnitProbe = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-poli-rec01',
    agentToken: 'tok-poli-rec01-secret',
    unitId: 2,
    sectorId: 5,
    inventory: { hostname: 'POLI-REC01', ip_address: '10.14.2.10', agent_version: '2.10.0-native-exe' },
  });
  // Atualiza versão da probe1 para 2.10.0 também
  repository.machines.find((m) => m.id === probe1.id).agent_version = '2.10.0-native-exe';

  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };
  const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };
  const probe1Hdr = { 'X-Agent-Uuid': 'agt-usf-nso-rec01', 'X-Agent-Token': 'tok-usf-nso-rec01-secret' };
  const probe2Hdr = { 'X-Agent-Uuid': 'agt-usf-nso-adm02', 'X-Agent-Token': 'tok-usf-nso-adm02-secret' };
  const otherUnitHdr = { 'X-Agent-Uuid': 'agt-poli-rec01', 'X-Agent-Token': 'tok-poli-rec01-secret' };

  // 1. Healthcheck expõe nova capability
  const health = await requestJson('GET', '/api/health');
  assert.ok(health.data.capabilities.includes('network:devices-probe'));

  // 2. RBAC: VIEWER não pode criar, descobrir nem alterar sonda; TECH_N1 não pode configurar sonda nem excluir
  const viewerCreate = await requestJson('POST', '/api/network/devices', {
    headers: viewerHdr,
    body: { unit_id: 1, name: 'Imp Rec', device_type: 'PRINTER', ip_address: '10.14.1.50' },
  });
  assert.equal(viewerCreate.status, 403);

  const techProbeCfg = await requestJson('PUT', '/api/network/units/1/probe', {
    headers: techHdr,
    body: { probe_mode: 'PINNED', preferred_machine_id: probe1.id },
  });
  assert.equal(techProbeCfg.status, 403);

  // 3. Anti-SSRF RFC 1918: rejeita IPs públicos, loopback, metadata cloud e broadcast
  for (const badIp of ['8.8.8.8', '127.0.0.1', '169.254.169.254', '10.14.1.255', '172.32.0.1']) {
    const badRes = await requestJson('POST', '/api/network/devices', {
      headers: techHdr,
      body: { unit_id: 1, name: 'Alvo Proibido', device_type: 'SWITCH', ip_address: badIp },
    });
    assert.equal(badRes.status, 400, `Deve bloquear IP fora RFC 1918: ${badIp}`);
  }

  // 4. Cadastro de Impressora, Switch e Nobreak (com community SNMP secreta cifrada em AES-256-GCM)
  const secretComm = 'ipojuca_snmp_ro_2026';
  const cPrinter = await requestJson('POST', '/api/network/devices', {
    headers: techHdr,
    body: {
      unit_id: 1,
      sector_id: 1,
      name: 'HP LaserJet Recepção',
      device_type: 'PRINTER',
      ip_address: '10.14.1.50',
      snmp_community: secretComm,
      sync_approved_printer: true,
    },
  });
  assert.equal(cPrinter.status, 201);
  const printerId = cPrinter.data.device.id;
  assert.equal(cPrinter.data.device.has_snmp_community, true);
  assert.equal(JSON.stringify(cPrinter.data).includes(secretComm), false, 'Community SNMP não pode vazar na resposta');
  assert.ok(repository.approvedPrinters.some((p) => p.ip_address === '10.14.1.50'));

  const cSwitch = await requestJson('POST', '/api/network/devices', {
    headers: techHdr,
    body: {
      unit_id: 1,
      sector_id: 4,
      name: 'Switch Core 24P USF',
      device_type: 'SWITCH',
      ip_address: '10.14.1.2',
      snmp_community: 'public',
    },
  });
  assert.equal(cSwitch.status, 201);
  const switchId = cSwitch.data.device.id;

  const cUps = await requestJson('POST', '/api/network/devices', {
    headers: adminHdr,
    body: {
      unit_id: 1,
      sector_id: 4,
      name: 'Nobreak Rack TI',
      device_type: 'UPS',
      ip_address: '10.14.1.3',
    },
  });
  assert.equal(cUps.status, 201);
  const upsId = cUps.data.device.id;

  // Confirma que community está cifrada no banco e não vaza no GET list nem detail
  const rawPrinter = await repository.findNetworkDeviceByIdRaw(printerId);
  assert.ok(rawPrinter.snmp_community_enc.startsWith('aes256gcm:'));
  assert.equal(rawPrinter.snmp_community_enc.includes(secretComm), false);

  const listAll = await requestJson('GET', '/api/network/devices?unitId=1', { headers: viewerHdr });
  assert.equal(listAll.status, 200);
  assert.equal(listAll.data.devices.length, 3);
  assert.equal(JSON.stringify(listAll.data).includes(secretComm), false);
  assert.equal(listAll.data.unit_probes[1].elected_machine.id, probe1.id);

  // 5. Sonda eleita (probe1) recebe os 3 jobs via /api/agent/pending; probe2 (standby) recebe []
  const p2Standby = await requestJson('GET', '/api/agent/pending', { headers: probe2Hdr });
  assert.equal(p2Standby.status, 200);
  assert.equal(p2Standby.data.network_probe_jobs.length, 0, 'Estação standby não deve duplicar sondagem');

  const p1Jobs = await requestJson('GET', '/api/agent/pending', { headers: probe1Hdr });
  assert.equal(p1Jobs.status, 200);
  assert.equal(p1Jobs.data.network_probe_jobs.length, 3);
  const printerJob = p1Jobs.data.network_probe_jobs.find((j) => j.device_id === printerId);
  assert.equal(printerJob.snmp_community, secretComm, 'Sonda autorizada recebe community para consulta SNMP');

  // 6. Sonda da Unidade 2 NÃO consegue alterar ativos da Unidade 1 (isolamento multi-unidade)
  const spoofReport = await requestJson('POST', '/api/agent/network-probe-report', {
    headers: otherUnitHdr,
    body: { reports: [{ device_id: printerId, reachable: false }] },
  });
  assert.equal(spoofReport.status, 200);
  assert.equal(spoofReport.data.processed, 0, 'Sonda de outra unidade não pode sobrescrever ativo alheio');

  // 7. Relatório real da Sonda 1: Impressora com toner baixo (12%) + Switch saudável 18/24 UP + Nobreak em bateria (40%)
  const rep1 = await requestJson('POST', '/api/agent/network-probe-report', {
    headers: probe1Hdr,
    body: {
      reports: [
        {
          device_id: printerId,
          reachable: true,
          latency_ms: 4,
          mac_address: '3c:d9:2b:11:22:33',
          vendor: 'HP',
          model: 'HP LaserJet Pro M404dn',
          metrics: {
            snmp_ok: true,
            open_ports: [9100, 631, 80],
            page_count: 14820,
            toners: [{ name: 'Toner Preto CF258A', color: 'black', level_pct: 12 }],
            printer_errors: [],
          },
        },
        {
          device_id: switchId,
          reachable: true,
          latency_ms: 2,
          uptime_seconds: 864000,
          sys_name: 'SW-USF-NSO-01',
          sys_descr: 'TP-Link TL-SG1024DE 24-Port Gigabit',
          metrics: {
            snmp_ok: true,
            open_ports: [80],
            ports_total: 24,
            ports_up: 18,
            ports: [
              { index: 1, name: 'GigabitEthernet1/0/1', status: 'UP', speed_mbps: 1000 },
              { index: 2, name: 'GigabitEthernet1/0/2', status: 'DOWN', speed_mbps: 0 },
            ],
          },
        },
        {
          device_id: upsId,
          reachable: true,
          latency_ms: 3,
          metrics: {
            snmp_ok: true,
            on_battery: true,
            seconds_on_battery: 45,
            battery_pct: 40,
            input_voltage: 0,
            output_load_pct: 52,
          },
        },
      ],
    },
  });
  assert.equal(rep1.status, 200);
  assert.equal(rep1.data.processed, 3);
  assert.equal(rep1.data.opened_alerts, 2, 'Deve abrir TONER_LOW na impressora e UPS_ON_BATTERY no nobreak');

  const detailPrinter = await requestJson('GET', `/api/network/devices/${printerId}`, { headers: viewerHdr });
  assert.equal(detailPrinter.data.device.health_status, 'WARNING');
  assert.equal(detailPrinter.data.device.metrics.min_toner_pct, 12);
  assert.equal(detailPrinter.data.device.metrics.page_count, 14820);
  assert.equal(detailPrinter.data.snapshots.length, 1);

  // 8. Histerese anti-falso-positivo no Switch: 1ª falha -> WARNING (0 alerta OFFLINE); 2ª falha -> OFFLINE (abre alerta); retorno -> resolve alerta!
  const fail1 = await requestJson('POST', '/api/agent/network-probe-report', {
    headers: probe1Hdr,
    body: { reports: [{ device_id: switchId, reachable: false }] },
  });
  assert.equal(fail1.data.opened_alerts, 0, '1ª falha não deve abrir alerta OFFLINE');
  const swAfter1 = await requestJson('GET', `/api/network/devices/${switchId}`, { headers: viewerHdr });
  assert.equal(swAfter1.data.device.health_status, 'WARNING');
  assert.equal(swAfter1.data.device.consecutive_failures, 1);

  const fail2 = await requestJson('POST', '/api/agent/network-probe-report', {
    headers: probe1Hdr,
    body: { reports: [{ device_id: switchId, reachable: false }] },
  });
  assert.equal(fail2.data.opened_alerts, 1, '2ª falha consecutiva deve abrir alerta OFFLINE');
  const swAfter2 = await requestJson('GET', `/api/network/devices/${switchId}`, { headers: viewerHdr });
  assert.equal(swAfter2.data.device.health_status, 'OFFLINE');

  // Recuperação não auto-resolve silenciosamente — operador deve confirmar resolução manualmente
  const recSw = await requestJson('POST', '/api/agent/network-probe-report', {
    headers: probe1Hdr,
    body: { reports: [{ device_id: switchId, reachable: true, latency_ms: 3 }] },
  });
  assert.equal(recSw.data.resolved_alerts, 0);
  const openSwAlerts = await requestJson('GET', `/api/network/alerts?deviceId=${switchId}&status=OPEN`, { headers: viewerHdr });
  assert.equal(openSwAlerts.data.alerts.length, 1);
  const manualSwRes = await requestJson('POST', `/api/network/alerts/${openSwAlerts.data.alerts[0].id}/resolve`, {
    headers: techHdr,
  });
  assert.equal(manualSwRes.status, 200);
  assert.equal(manualSwRes.data.alert.status, 'RESOLVED');

  // 9. Failover automático da Sonda: se probe1 cair OFFLINE, probe2 assume imediatamente!
  const probe1Mem = repository.machines.find((m) => m.id === probe1.id);
  probe1Mem.health_status = 'OFFLINE';
  const probeNow = await requestJson('POST', `/api/network/devices/${switchId}/probe-now`, { headers: techHdr });
  assert.equal(probeNow.status, 200);
  assert.equal(probeNow.data.probe_machine.id, probe2.id, 'Failover deve eleger probe2 automaticamente');

  const p2FailoverJobs = await requestJson('GET', '/api/agent/pending', { headers: probe2Hdr });
  assert.ok(p2FailoverJobs.data.network_probe_jobs.some((j) => j.device_id === switchId));

  // 10. Descoberta assistida na LAN + rate limit 429 + relatório da sonda + marcação already_monitored
  const disc1 = await requestJson('POST', '/api/network/units/1/discover', {
    headers: techHdr,
    body: { subnet_cidr: '10.14.1.0/24' },
  });
  assert.equal(disc1.status, 202);
  assert.equal(disc1.data.probe_machine.id, probe2.id);

  const discRateLimited = await requestJson('POST', '/api/network/units/1/discover', {
    headers: techHdr,
    body: { subnet_cidr: '10.14.1.0/24' },
  });
  assert.equal(discRateLimited.status, 429, 'Rate limit de 60s deve bloquear 2º discovery imediato');

  const p2DiscPoll = await requestJson('GET', '/api/agent/pending', { headers: probe2Hdr });
  assert.ok(p2DiscPoll.data.network_discovery_job);
  assert.equal(p2DiscPoll.data.network_discovery_job.subnet_cidr, '10.14.1.0/24');

  const discReport = await requestJson('POST', '/api/agent/network-discovery-report', {
    headers: probe2Hdr,
    body: {
      devices: [
        { ip_address: '10.14.1.50', suggested_type: 'PRINTER', vendor: 'HP', model: 'M404dn', open_ports: [9100], snmp_responsive: true },
        { ip_address: '10.14.1.99', suggested_type: 'SWITCH', vendor: 'Intelbras', model: 'SG 2404 MR', open_ports: [80, 443], snmp_responsive: true },
        { ip_address: '8.8.8.8', suggested_type: 'ROUTER', vendor: 'External', open_ports: [80] }, // deve ser descartado!
      ],
    },
  });
  assert.equal(discReport.status, 200);
  assert.equal(discReport.data.discovered_count, 2, 'IP público 8.8.8.8 deve ser filtrado');

  const discList = await requestJson('GET', '/api/network/units/1/discovered', { headers: viewerHdr });
  assert.equal(discList.status, 200);
  const d50 = discList.data.discovered.find((d) => d.ip_address === '10.14.1.50');
  const d99 = discList.data.discovered.find((d) => d.ip_address === '10.14.1.99');
  assert.equal(d50.already_monitored, true);
  assert.equal(d99.already_monitored, false);

  // 11. Modo manutenção silencia alertas + exclusão restrita a ADMIN_N2
  const maint = await requestJson('PATCH', `/api/network/devices/${upsId}`, {
    headers: techHdr,
    body: { maintenance_mode: true },
  });
  assert.equal(maint.status, 200);
  assert.equal(maint.data.device.maintenance_mode, 1);
  const openUpsAlerts = await requestJson('GET', `/api/network/alerts?deviceId=${upsId}&status=OPEN`, { headers: viewerHdr });
  assert.equal(openUpsAlerts.data.alerts.length, 0, 'Modo manutenção deve encerrar alertas abertos');

  const techDel = await requestJson('DELETE', `/api/network/devices/${upsId}`, { headers: techHdr });
  assert.equal(techDel.status, 403);
  const adminDel = await requestJson('DELETE', `/api/network/devices/${upsId}`, { headers: adminHdr });
  assert.equal(adminDel.status, 200);
});

test('32. Ciclo #72.1: Auditoria de Impressões por Usuário (LGPD), Deduplicação e Fila de Impressão ao Vivo', async () => {
  const m1 = await enrollTestMachine();
  const m2 = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-usf-nso-cons02',
    agentToken: 'tok-usf-nso-cons02-secret',
    unitId: 1,
    sectorId: 2,
    inventory: { hostname: 'USF-NSO-CONS02', ip_address: '10.14.1.15', agent_version: '2.10.1-native-exe' },
  });

  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };
  const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };
  const m1Hdr = { 'X-Agent-Uuid': 'agt-usf-nso-rec01', 'X-Agent-Token': 'tok-usf-nso-rec01-secret' };
  const m2Hdr = { 'X-Agent-Uuid': 'agt-usf-nso-cons02', 'X-Agent-Token': 'tok-usf-nso-cons02-secret' };

  // Cadastra impressora na unidade 1
  const cPrn = await requestJson('POST', '/api/network/devices', {
    headers: techHdr,
    body: {
      unit_id: 1,
      sector_id: 1,
      name: 'Epson EcoTank Recepção',
      device_type: 'PRINTER',
      ip_address: '10.14.1.60',
    },
  });
  assert.equal(cPrn.status, 201);
  const prnId = cPrn.data.device.id;

  // 1. Estação 1 envia 2 trabalhos concluídos (tentando enviar document_name que deve ser descartado por LGPD) + 1 job na fila
  const rep1 = await requestJson('POST', '/api/agent/print-audit-report', {
    headers: m1Hdr,
    body: {
      jobs: [
        {
          printer_ip: '10.14.1.60',
          printer_name: 'Epson Recepção',
          user_name: 'maria.recepcao',
          event_record_id: 9001,
          pages: 12,
          status: 'COMPLETED',
          document_name: 'PRONTUARIO_CONFIDENCIAL_PACIENTE.pdf',
        },
        {
          printer_ip: '10.14.1.60',
          user_name: 'maria.recepcao',
          event_record_id: 9002,
          pages: 5,
          status: 'COMPLETED',
        },
      ],
      queue: [
        {
          printer_ip: '10.14.1.60',
          spooler_job_id: 41,
          user_name: 'maria.recepcao',
          pages_total: 8,
          pages_printed: 3,
          job_status: 'Imprimindo',
          is_error: false,
        },
      ],
    },
  });
  assert.equal(rep1.status, 200);
  assert.equal(rep1.data.inserted_jobs, 2);
  assert.equal(rep1.data.queue_count, 1);

  // 2. Reenvio duplicado do mesmo event_record_id (9001) NÃO duplica páginas!
  const dupRep = await requestJson('POST', '/api/agent/print-audit-report', {
    headers: m1Hdr,
    body: {
      jobs: [{ printer_ip: '10.14.1.60', user_name: 'maria.recepcao', event_record_id: 9001, pages: 12 }],
      queue: [
        {
          printer_ip: '10.14.1.60',
          spooler_job_id: 41,
          user_name: 'maria.recepcao',
          pages_total: 8,
          pages_printed: 3,
          job_status: 'Imprimindo',
          is_error: false,
        },
      ],
    },
  });
  assert.equal(dupRep.data.inserted_jobs, 0, 'Deduplicação por (machine_id, event_record_id) deve evitar contagem dupla');

  // 3. Estação 2 envia 1 trabalho concluído + 1 erro + 1 item travado na fila
  const rep2 = await requestJson('POST', '/api/agent/print-audit-report', {
    headers: m2Hdr,
    body: {
      jobs: [
        { printer_ip: '10.14.1.60', user_name: 'dr.joao', event_record_id: 101, pages: 25, status: 'COMPLETED' },
        { printer_ip: '10.14.1.60', user_name: 'dr.joao', event_record_id: 102, pages: 3, status: 'ERROR', error_message: 'Sem papel na bandeja' },
      ],
      queue: [
        { printer_ip: '10.14.1.60', spooler_job_id: 77, user_name: 'dr.joao', pages_total: 4, pages_printed: 0, job_status: 'Erro - Sem papel', is_error: true },
      ],
    },
  });
  assert.equal(rep2.status, 200);
  assert.equal(rep2.data.inserted_jobs, 2);

  // 4. Consulta detalhe da impressora: valida ranking por usuário, totais, fila consolidada e LGPD (zero document_name)
  const det = await requestJson('GET', `/api/network/devices/${prnId}?days=30`, { headers: viewerHdr });
  assert.equal(det.status, 200);
  assert.equal(JSON.stringify(det.data).includes('PRONTUARIO_CONFIDENCIAL'), false, 'LGPD: nunca armazenar/expor nome do documento');

  const pa = det.data.print_audit;
  assert.equal(pa.totals.pages_period, 42, '25 (dr.joao) + 17 (maria.recepcao) = 42 páginas');
  assert.equal(pa.totals.jobs_period, 3);
  assert.equal(pa.totals.errors_period, 1);
  assert.equal(pa.totals.unique_users, 2);
  assert.equal(pa.by_user[0].user_name, 'dr.joao');
  assert.equal(pa.by_user[0].pages_total, 25);
  assert.equal(pa.by_user[1].user_name, 'maria.recepcao');
  assert.equal(pa.by_user[1].pages_total, 17);
  assert.equal(pa.live_queue.length, 2, 'Fila consolidada deve unir trabalhos das 2 estações');

  // Lista geral mostra queue_count=2 e pages_today=42 na tabela
  const listRes = await requestJson('GET', '/api/network/devices?unitId=1', { headers: viewerHdr });
  const prnRow = listRes.data.devices.find((d) => d.id === prnId);
  assert.equal(prnRow.queue_count, 2);
  assert.equal(prnRow.pages_today, 42);

  // 5. Quando estação 1 conclui sua fila (queue: []), fila consolidada cai de 2 para 1 imediatamente
  await requestJson('POST', '/api/agent/print-audit-report', {
    headers: m1Hdr,
    body: { jobs: [], queue: [] },
  });
  const afterClear = await requestJson('GET', `/api/network/devices/${prnId}/print-audit?days=7`, { headers: viewerHdr });
  assert.equal(afterClear.status, 200);
  assert.equal(afterClear.data.print_audit.live_queue.length, 1);
  assert.equal(afterClear.data.print_audit.live_queue[0].user_name, 'dr.joao');
});

test('33. Ciclo #72.2: Resiliência DHCP (Cadastro por Hostname/Hostport, Troca Automática de IP por DNS/MAC e Continuidade da Auditoria)', async () => {
  const probe = await enrollTestMachine();
  repository.machines.find((m) => m.id === probe.id).agent_version = '2.10.2-native-exe';

  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };
  const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };
  const agentHdr = { 'X-Agent-Uuid': 'agt-usf-nso-rec01', 'X-Agent-Token': 'tok-usf-nso-rec01-secret' };

  // 1. Rejeita cadastro sem IP e sem hostname (400) e rejeita localhost (400)
  const noAddr = await requestJson('POST', '/api/network/devices', {
    headers: techHdr,
    body: { unit_id: 1, name: 'Sem Endereço', device_type: 'PRINTER' },
  });
  assert.equal(noAddr.status, 400);

  const badLocal = await requestJson('POST', '/api/network/devices', {
    headers: techHdr,
    body: { unit_id: 1, name: 'Proibida', device_type: 'PRINTER', hostname: 'localhost' },
  });
  assert.equal(badLocal.status, 400);

  // 2. Cadastro SOMENTE por hostname/hostport (sem IP fixo!) -> 201 OK
  const cByHost = await requestJson('POST', '/api/network/devices', {
    headers: techHdr,
    body: {
      unit_id: 1,
      sector_id: 1,
      name: 'HP Recepção DHCP',
      device_type: 'PRINTER',
      hostname: 'NPI112250',
      sync_approved_printer: true,
    },
  });
  assert.equal(cByHost.status, 201);
  const devId = cByHost.data.device.id;
  assert.equal(cByHost.data.device.hostname, 'NPI112250');
  assert.equal(cByHost.data.device.ip_address, null);

  // 3. Sonda recebe job com hostname e resolve 1º IP DHCP (10.14.1.50) + MAC
  const p1 = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  const job1 = p1.data.network_probe_jobs.find((j) => j.device_id === devId);
  assert.ok(job1 && job1.hostname === 'NPI112250');

  const r1 = await requestJson('POST', '/api/agent/network-probe-report', {
    headers: agentHdr,
    body: {
      reports: [
        {
          device_id: devId,
          reachable: true,
          resolved_ip: '10.14.1.50',
          ip_relocated_via: 'HOSTNAME_DNS',
          latency_ms: 4,
          mac_address: '3C:D9:2B:AA:BB:50',
          vendor: 'HP',
          model: 'LaserJet Pro M404dn',
        },
      ],
    },
  });
  assert.equal(r1.status, 200);
  const afterR1 = await requestJson('GET', `/api/network/devices/${devId}`, { headers: viewerHdr });
  assert.equal(afterR1.data.device.ip_address, '10.14.1.50');
  assert.equal(afterR1.data.device.mac_address, '3C:D9:2B:AA:BB:50');
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'NETWORK_DEVICE_IP_CHANGED'));

  // 4. Estação imprime via hostport (só printer_hostname='NPI112250.ipojuca.local', sem IP!) -> vincula no device_id
  const pr1 = await requestJson('POST', '/api/agent/print-audit-report', {
    headers: agentHdr,
    body: {
      jobs: [
        {
          printer_hostname: 'NPI112250.ipojuca.local',
          user_name: 'ana.triagem',
          event_record_id: 7001,
          pages: 10,
          status: 'COMPLETED',
        },
      ],
      queue: [],
    },
  });
  assert.equal(pr1.data.inserted_jobs, 1);

  // 5. DHCP TROCA o IP da impressora de 10.14.1.50 para 10.14.1.88! Sonda localiza via MAC/DNS e atualiza sem OFFLINE
  const r2 = await requestJson('POST', '/api/agent/network-probe-report', {
    headers: agentHdr,
    body: {
      reports: [
        {
          device_id: devId,
          reachable: true,
          resolved_ip: '10.14.1.88',
          ip_relocated_via: 'MAC_ARP',
          latency_ms: 5,
          mac_address: '3C:D9:2B:AA:BB:50',
        },
      ],
    },
  });
  assert.equal(r2.status, 200);
  assert.equal(r2.data.opened_alerts, 0, 'Troca de IP DHCP rastreada por MAC/DNS não deve gerar falso alerta OFFLINE');

  // Nova impressão já no IP novo (10.14.1.88) soma com a impressão antiga (total = 25 páginas!)
  await requestJson('POST', '/api/agent/print-audit-report', {
    headers: agentHdr,
    body: {
      jobs: [
        {
          printer_ip: '10.14.1.88',
          printer_hostname: 'NPI112250',
          user_name: 'ana.triagem',
          event_record_id: 7002,
          pages: 15,
          status: 'COMPLETED',
        },
      ],
      queue: [],
    },
  });

  const afterDhcp = await requestJson('GET', `/api/network/devices/${devId}`, { headers: viewerHdr });
  assert.equal(afterDhcp.data.device.ip_address, '10.14.1.88');
  assert.equal(afterDhcp.data.device.health_status, 'ONLINE');
  assert.equal(afterDhcp.data.print_audit.totals.pages_period, 25, 'Histórico de páginas deve permanecer unificado após troca de IP DHCP');

  // 6. Discovery encontrando o mesmo MAC em 10.14.1.92 atualiza o ativo automaticamente e marca already_monitored=true
  await requestJson('POST', '/api/agent/network-discovery-report', {
    headers: agentHdr,
    body: {
      devices: [
        {
          ip_address: '10.14.1.92',
          mac_address: '3C:D9:2B:AA:BB:50',
          suggested_type: 'PRINTER',
          hostname_hint: 'NPI112250',
          vendor: 'HP',
          open_ports: [9100, 631],
        },
      ],
    },
  });
  const afterDisc = await requestJson('GET', `/api/network/devices/${devId}`, { headers: viewerHdr });
  assert.equal(afterDisc.data.device.ip_address, '10.14.1.92');
  const discList = await requestJson('GET', '/api/network/units/1/discovered', { headers: viewerHdr });
  assert.equal(discList.data.discovered[0].already_monitored, true);
});

test('34. Ciclo #73: Monitoramento e Gestão de Consumo de Energia Elétrica (Real Ligados + Projeção Frota Hora/Dia/Mês + Tarifa Ipojuca-PE + 24h + RBAC)', async () => {
  const { estimateMachinePower, estimateNetworkDevicePower } = require('../src/services/energyEstimator');

  // 1. Testa precisão do estimador físico (Desktop vs Mini PC vs Notebook sensor mW vs Offline)
  const estDesk = estimateMachinePower({
    health_status: 'NORMAL',
    cpu_model: 'Intel(R) Core(TM) i5-11500 CPU @ 2.70GHz',
    ram_total_mb: 16384,
    disk_type: 'NVMe SSD',
    chassis_type: 'DESKTOP',
    monitor_count: 1,
    power_plan: 'BALANCED',
    cpu_usage_pct: 35,
    idle_seconds: 10,
  });
  const estDeskHighPerf = estimateMachinePower({
    health_status: 'NORMAL',
    cpu_model: 'Intel(R) Core(TM) i5-11500 CPU @ 2.70GHz',
    ram_total_mb: 16384,
    disk_type: 'NVMe SSD',
    chassis_type: 'DESKTOP',
    monitor_count: 1,
    power_plan: 'HIGH_PERFORMANCE',
    cpu_usage_pct: 35,
    idle_seconds: 10,
  });
  assert.ok(estDesk.total_watts >= 45 && estDesk.total_watts <= 110, `Desktop watts razoável: ${estDesk.total_watts}`);
  assert.ok(estDeskHighPerf.total_watts > estDesk.total_watts, 'Alto Desempenho deve consumir mais em ociosidade/baixa carga');
  assert.ok(estDeskHighPerf.warnings.length > 0);

  const estLaptopSensor = estimateMachinePower({
    health_status: 'NORMAL',
    cpu_model: 'Intel Core i5-1235U',
    chassis_type: 'LAPTOP',
    battery_present: 1,
    battery_on_ac: 0,
    battery_discharge_mw: 18500,
  });
  assert.equal(estLaptopSensor.total_watts, 18.5);
  assert.equal(estLaptopSensor.estimation_source, 'SENSOR_BATTERY');

  const estOfflineReal = estimateMachinePower({
    health_status: 'OFFLINE',
    cpu_model: 'Intel Core i5-11500',
  });
  assert.equal(estOfflineReal.total_watts, 0);
  const estOfflineInstalled = estimateMachinePower(
    { health_status: 'OFFLINE', cpu_model: 'Intel Core i5-11500' },
    { assumeOnline: true }
  );
  assert.ok(estOfflineInstalled.total_watts > 40, 'Modo Projeção Frota deve estimar mesmo com PC desligado');

  // Nobreak (UPS) conta apenas perda interna (sem dupla contagem dos PCs)
  const estUps = estimateNetworkDevicePower({
    device_type: 'UPS',
    health_status: 'ONLINE',
    metrics: { output_load_pct: 80 },
  });
  assert.equal(estUps.total_watts, 12);

  // 2. Prepara 2 PCs (1 ONLINE, 1 OFFLINE) + 1 Switch ONLINE na Unidade 1
  const pcOn = await enrollTestMachine();
  const pcOff = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-usf-energia-off',
    agentToken: 'tok-usf-energia-off',
    unitId: 1,
    sectorId: 1,
    inventory: {
      hostname: 'USF-ENERGIA-OFF',
      ip_address: '10.14.1.12',
      cpu_model: 'Intel(R) Core(TM) i5-11500 CPU @ 2.70GHz',
    },
  });

  await requestJson('POST', '/api/heartbeat', {
    headers: { 'X-Agent-Uuid': 'agt-usf-nso-rec01', 'X-Agent-Token': 'tok-usf-nso-rec01-secret' },
    body: {
      agent_uuid: 'agt-usf-nso-rec01',
      agent_version: '2.11.0-native-exe',
      inventory: {
        hostname: 'USF-ENERGIA-ON',
        cpu_model: 'Intel(R) Core(TM) i7-11700 CPU',
        chassis_type: 'DESKTOP',
        gpu_model: 'Intel UHD Graphics 750',
        monitor_count: 2,
        power_plan: 'HIGH_PERFORMANCE',
        ram_total_mb: 16384,
        disk_type: 'NVMe SSD',
      },
      metrics: { cpu_usage_pct: 40, ram_usage_pct: 50, disk_usage_pct: 30, temperature_c: 48, idle_seconds: 5 },
    },
  });

  // Atualiza CPU ao vivo via header X-Agent-Cpu-Pct no polling
  const pollCpu = await requestJson('GET', '/api/agent/pending', {
    headers: {
      'X-Agent-Uuid': 'agt-usf-nso-rec01',
      'X-Agent-Token': 'tok-usf-nso-rec01-secret',
      'X-Agent-Cpu-Pct': '55',
    },
  });
  assert.equal(pollCpu.status, 200);
  const pcOnRefreshed = repository.machines.find((m) => m.id === pcOn.id);
  assert.equal(Number(pcOnRefreshed.cpu_usage_pct), 55);

  await repository.markMachineOfflineById(pcOff.id);

  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };
  const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };

  // Cria impressora e switch ONLINE na unidade 1
  const devSw = await requestJson('POST', '/api/network/devices', {
    headers: adminHdr,
    body: {
      unit_id: 1,
      sector_id: 1,
      name: 'Switch Core Energia 24P',
      device_type: 'SWITCH',
      ip_address: '10.14.9.2',
      model: 'TL-SG1024DE',
    },
  });
  assert.equal(devSw.status, 201);
  const swObj = repository.networkDevices.find((d) => d.id === devSw.data.device.id);
  swObj.health_status = 'ONLINE';

  // 3. Verifica tarifa padrão de Ipojuca-PE (Neoenergia Pernambuco)
  const cfg0 = await requestJson('GET', '/api/energy/settings', { headers: viewerHdr });
  assert.equal(cfg0.status, 200);
  assert.equal(cfg0.data.settings.city_name, 'Ipojuca - PE');
  assert.equal(cfg0.data.settings.utility_provider, 'Neoenergia Pernambuco');
  assert.equal(cfg0.data.settings.kwh_tariff_brl, 1.125);

  // 4. Simula 60 min no expediente (11:00 Recife = 14:00 UTC quarta) + 60 min fora do expediente (20:00 Recife = 23:00 UTC)
  repository.energyHourlyRollups.clear();
  await repository.sampleFleetEnergyTick(new Date('2026-12-09T14:00:00Z'), { deltaMinutes: 60 });
  await repository.sampleFleetEnergyTick(new Date('2026-12-09T23:00:00Z'), { deltaMinutes: 60 });

  const ovAll = await requestJson('GET', '/api/energy/overview?days=30&unit_id=1&asset_scope=ALL', { headers: viewerHdr });
  assert.equal(ovAll.status, 200);
  assert.ok(ovAll.data.real_consumption.live_watts > 0);
  assert.ok(ovAll.data.real_consumption.period_kwh > 0);
  assert.ok(ovAll.data.real_consumption.after_hours_kwh > 0, 'Deve contabilizar desperdício fora do expediente às 20h');
  assert.ok(ovAll.data.real_consumption.high_performance_count >= 1);

  // Modo Projeção por Frota Instalada inclui PC desligado (hora / dia / mês)!
  assert.ok(ovAll.data.installed_capacity.total_assets >= 3);
  assert.ok(ovAll.data.installed_capacity.per_hour.kwh > 0);
  assert.ok(ovAll.data.installed_capacity.per_day.cost_brl > ovAll.data.installed_capacity.per_hour.cost_brl);
  assert.ok(ovAll.data.installed_capacity.per_month.cost_brl > ovAll.data.installed_capacity.per_day.cost_brl);

  // PC desligado acumulou 0 kWh real, mas tem projeção instalada > 0!
  const pcOffRow = ovAll.data.top_consumers.find((c) => c.asset_type === 'MACHINE' && c.asset_id === pcOff.id);
  assert.ok(pcOffRow);
  assert.equal(pcOffRow.live_watts, 0);
  assert.equal(pcOffRow.period_kwh, 0);
  assert.ok(pcOffRow.installed_month_brl > 0, 'PC desligado deve constar na projeção instalada (hora/dia/mês)');

  // Filtro de escopo (Só PCs vs Só Rede)
  const ovNet = await requestJson('GET', '/api/energy/overview?days=30&unit_id=1&asset_scope=NETWORK', { headers: viewerHdr });
  assert.equal(ovNet.status, 200);
  assert.ok(ovNet.data.top_consumers.every((c) => c.asset_type === 'NETWORK_DEVICE'));

  // 5. RBAC + Alteração de tarifa (bandeira amarela) + Unidade 24h + Calibração manual
  assert.equal((await requestJson('PUT', '/api/energy/settings', { headers: viewerHdr, body: { kwh_tariff_brl: 1.0 } })).status, 403);
  assert.equal((await requestJson('PUT', '/api/energy/settings', { headers: techHdr, body: { kwh_tariff_brl: 1.0 } })).status, 403);

  const updSet = await requestJson('PUT', '/api/energy/settings', {
    headers: adminHdr,
    body: { kwh_tariff_brl: 0.95, tariff_flag: 'YELLOW' },
  });
  assert.equal(updSet.status, 200);
  assert.equal(updSet.data.settings.effective_tariff_brl, 0.96885);

  const upd24h = await requestJson('PUT', '/api/energy/units/1/settings', {
    headers: adminHdr,
    body: { is_24h: true },
  });
  assert.equal(upd24h.status, 200);
  assert.equal(upd24h.data.unit_setting.is_24h, true);

  // Novo tick às 20h na unidade marcada 24h NÃO conta como desperdício fora do expediente
  repository.energyHourlyRollups.clear();
  await repository.sampleFleetEnergyTick(new Date('2026-12-09T23:00:00Z'), { deltaMinutes: 60 });
  const ov24h = await requestJson('GET', '/api/energy/overview?days=30&unit_id=1', { headers: viewerHdr });
  assert.equal(ov24h.data.real_consumption.after_hours_kwh, 0, 'Unidade 24h não deve marcar plantão noturno como desperdício');

  // Calibração manual de Watts em máquina (ADMIN_N2) + Detalhe individual da estação
  const calRes = await requestJson('PUT', `/api/energy/machines/${pcOn.id}/calibration`, {
    headers: adminHdr,
    body: { custom_idle_watts: 40, custom_active_watts: 90 },
  });
  assert.equal(calRes.status, 200);
  assert.equal(calRes.data.detail.live_estimate.estimation_source, 'CALIBRATED');
  assert.ok(calRes.data.detail.live_estimate.total_watts >= 40 && calRes.data.detail.live_estimate.total_watts <= 90);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'ENERGY_SETTINGS_UPDATED'));
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'MACHINE_ENERGY_CALIBRATED'));

  // Restaura configuração padrão de Ipojuca-PE para não impactar testes futuros
  await requestJson('PUT', '/api/energy/units/1/settings', { headers: adminHdr, body: { is_24h: false } });
  await requestJson('PUT', '/api/energy/settings', {
    headers: adminHdr,
    body: { kwh_tariff_brl: 1.125, tariff_flag: 'GREEN' },
  });
});

test('35. Ciclo #74: Relatórios Executivos & Prestação de Contas (4 Seções, Excel .xlsx OOXML nativo, Anti-Formula Injection e Auditoria)', async () => {
  const { sanitizeFormulaString } = require('../src/services/xlsxBuilder');
  assert.equal(sanitizeFormulaString('=SUM(A1:A5)'), "'=SUM(A1:A5)");
  assert.equal(sanitizeFormulaString('+cmd|calc'), "'+cmd|calc");
  assert.equal(sanitizeFormulaString('USF Nossa Senhora do Ó'), 'USF Nossa Senhora do Ó');

  const pc = await enrollTestMachine();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };
  const agentHdr = { 'X-Agent-Uuid': 'agt-usf-nso-rec01', 'X-Agent-Token': 'tok-usf-nso-rec01-secret' };

  // Simula máquina com disco crítico (91%) + energia + impressão LGPD + mensagem chat
  await requestJson('POST', '/api/heartbeat', {
    headers: agentHdr,
    body: {
      agent_uuid: 'agt-usf-nso-rec01',
      agent_version: '2.12.0-native-exe',
      inventory: { hostname: 'USF-REL-01', cpu_model: 'Intel Core i5-11500', ram_total_mb: 4096, disk_type: 'SSD' },
      metrics: { cpu_usage_pct: 35, ram_usage_pct: 70, disk_usage_pct: 91, temperature_c: 52, idle_seconds: 15 },
    },
  });
  await repository.sampleFleetEnergyTick(new Date(), { deltaMinutes: 60 });

  const prn = await requestJson('POST', '/api/network/devices', {
    headers: adminHdr,
    body: { unit_id: 1, sector_id: 1, name: 'HP Relatório', device_type: 'PRINTER', ip_address: '10.14.8.50' },
  });
  assert.equal(prn.status, 201);
  await requestJson('POST', '/api/agent/print-audit-report', {
    headers: agentHdr,
    body: {
      jobs: [{ printer_ip: '10.14.8.50', user_name: 'enfermeira.ana', event_record_id: 9101, pages: 42, status: 'COMPLETED' }],
      queue: [],
    },
  });
  await requestJson('POST', `/api/machines/${pc.id}/messages`, {
    headers: adminHdr,
    body: { message: 'Verificação preventiva realizada.' },
  });

  // 1. Consulta relatório consolidado (VIEWER autorizado)
  const repRes = await requestJson('GET', '/api/reports/executive?preset=30D&unit_id=1', { headers: viewerHdr });
  assert.equal(repRes.status, 200);
  assert.equal(repRes.data.by_unit_consolidated.length, 1);
  assert.ok(repRes.data.sla.total_machines >= 1);
  assert.ok(repRes.data.energy.real_kwh > 0);
  assert.ok(repRes.data.energy.installed_month_brl > 0);
  assert.equal(repRes.data.printing.total_pages, 42);
  assert.equal(repRes.data.printing.by_user[0].user_name, 'enfermeira.ana');
  assert.ok(repRes.data.inventory_support.critical_hardware_count >= 1, 'Deve apontar disco 91% / RAM 4GB como crítico');
  assert.ok(repRes.data.inventory_support.chat_messages_count >= 1);

  // 2. Download real em Excel (.xlsx OOXML) + verificação da assinatura ZIP PK\x03\x04
  const xlsxReq = {
    method: 'GET',
    url: '/api/reports/executive/xlsx?preset=30D&unit_id=1&sections=SLA,ENERGY,PRINTING,INVENTORY',
    headers: { authorization: viewerHdr.Authorization },
    body: {},
    socket: { remoteAddress: '127.0.0.1' },
  };
  const xlsxRes = await new Promise((resolve, reject) => {
    const headers = {};
    const resObj = {
      statusCode: 200,
      headersSent: false,
      writableEnded: false,
      setHeader(k, v) { headers[k.toLowerCase()] = v; },
      end(body) {
        this.writableEnded = true;
        this.headersSent = true;
        resolve({ status: this.statusCode, headers, body });
      },
    };
    Promise.resolve(app(xlsxReq, resObj)).catch(reject);
  });
  assert.equal(xlsxRes.status, 200);
  assert.ok(String(xlsxRes.headers['content-type'] || '').includes('spreadsheetml.sheet'));
  assert.ok(Buffer.isBuffer(xlsxRes.body) && xlsxRes.body.length > 500);
  assert.equal(xlsxRes.body[0], 0x50); // 'P'
  assert.equal(xlsxRes.body[1], 0x4b); // 'K'
  assert.equal(xlsxRes.body[2], 0x03);
  assert.equal(xlsxRes.body[3], 0x04);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'EXECUTIVE_REPORT_EXPORTED'));

  // 3. Auditoria de exportação PDF + classificação Desktop/Notebook (PUT /api/machines/:id/chassis)
  const pdfAudit = await requestJson('POST', '/api/reports/executive/audit-export', {
    headers: viewerHdr,
    body: { format: 'PDF', preset: '30D', scope: 'USF Nossa Senhora do Ó', sections: ['SLA', 'ENERGY'] },
  });
  assert.equal(pdfAudit.status, 200);

  // RBAC: VIEWER bloqueado; ADMIN_N2 altera chassi para LAPTOP (Notebook) e relatório reflete imediatamente
  const chDeny = await requestJson('PUT', `/api/machines/${pc.id}/chassis`, {
    headers: viewerHdr,
    body: { chassis_type: 'LAPTOP' },
  });
  assert.equal(chDeny.status, 403);
  const chOk = await requestJson('PUT', `/api/machines/${pc.id}/chassis`, {
    headers: adminHdr,
    body: { chassis_type: 'LAPTOP' },
  });
  assert.equal(chOk.status, 200);
  assert.equal(chOk.data.machine.inferred_chassis, 'LAPTOP');
  const repNb = await requestJson('GET', '/api/reports/executive?preset=30D&unit_id=1', { headers: viewerHdr });
  assert.equal(repNb.status, 200);
  assert.equal(repNb.data.inventory_support.chassis_breakdown.laptops, 1);
  assert.equal(repNb.data.by_unit_consolidated[0].laptops_count, 1);
  assert.equal(repNb.data.inventory_support.machines_summary[0].chassis_label, 'Notebook');
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'MACHINE_CHASSIS_UPDATED'));
});

test('36. Ciclo #75: Desligamento Automático Fora do Expediente (Hierarquia, Proteção 24h/Servidor, Sync Agente, Adiamento e RBAC)', async () => {
  const pc = await enrollTestMachine();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };
  const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };
  const agentHdr = { 'X-Agent-Uuid': 'agt-usf-nso-rec01', 'X-Agent-Token': 'tok-usf-nso-rec01-secret' };

  // 1. RBAC: apenas ADMIN_N2 pode criar/editar/excluir agendas
  assert.equal(
    (await requestJson('POST', '/api/power/schedules', { headers: viewerHdr, body: { name: 'Teste', scope_type: 'GLOBAL', shutdown_time: '18:30' } })).status,
    403
  );
  assert.equal(
    (await requestJson('POST', '/api/power/schedules', { headers: techHdr, body: { name: 'Teste', scope_type: 'GLOBAL', shutdown_time: '18:30' } })).status,
    403
  );

  // 2. ADMIN_N2 cria agenda GLOBAL 18:30 (aviso 5 min, adiamento 60 min, respeitando unidades 24h)
  const cr = await requestJson('POST', '/api/power/schedules', {
    headers: adminHdr,
    body: {
      name: 'Economia Noturna USFs',
      scope_type: 'GLOBAL',
      shutdown_time: '18:30',
      days_of_week: '1,2,3,4,5',
      warning_minutes: 5,
      allow_user_defer: true,
      defer_minutes: 60,
      max_defers_per_day: 2,
      respect_unit_24h: true,
    },
  });
  assert.equal(cr.status, 201);
  const schedId = cr.data.schedule.id;
  assert.equal(cr.data.schedule.affected_machines_count, 1);

  // 3. Agente recebe a agenda no GET /api/agent/pending
  const p1 = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(p1.status, 200);
  assert.ok(p1.data.power_schedule && p1.data.power_schedule.shutdown_time === '18:30');
  assert.equal(p1.data.power_schedule.warning_minutes, 5);
  assert.equal(p1.data.power_schedule.allow_user_defer, true);

  // 4. Proteção 24h: marcando Unidade 1 como 24h, o agente deixa de receber desligamento automático!
  await requestJson('PUT', '/api/energy/units/1/settings', { headers: adminHdr, body: { is_24h: true } });
  const p24h = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(p24h.data.power_schedule, null, 'Unidade 24h deve ser protegida contra desligamento automático');
  await requestJson('PUT', '/api/energy/units/1/settings', { headers: adminHdr, body: { is_24h: false } });

  // 5. Proteção Servidor: máquina com chassis_type = SERVER não recebe regra GLOBAL
  repository.machines.find((m) => m.id === pc.id).chassis_type = 'SERVER';
  const pSrv = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(pSrv.data.power_schedule, null, 'Servidor deve ser protegido contra regra ampla');
  repository.machines.find((m) => m.id === pc.id).chassis_type = 'DESKTOP';

  // 6. Agente reporta adiamento do usuário (USER_DEFERRED) e desligamento executado (SCHEDULED_SHUTDOWN)
  const ev1 = await requestJson('POST', '/api/agent/power-event', {
    headers: agentHdr,
    body: { schedule_id: schedId, event_type: 'USER_DEFERRED', details: 'Adiado 60 min (atendimento em andamento)' },
  });
  assert.equal(ev1.status, 200);
  const ev2 = await requestJson('POST', '/api/agent/power-event', {
    headers: agentHdr,
    body: { schedule_id: schedId, event_type: 'SCHEDULED_SHUTDOWN', details: 'Desligamento programado iniciado' },
  });
  assert.equal(ev2.status, 200);

  const listAfter = await requestJson('GET', '/api/power/schedules', { headers: viewerHdr });
  assert.equal(listAfter.status, 200);
  assert.equal(listAfter.data.schedules.length, 1);
  assert.equal(listAfter.data.recent_events.length, 2);

  // 7. Pausar agenda e excluir com auditoria
  const paused = await requestJson('PUT', `/api/power/schedules/${schedId}`, {
    headers: adminHdr,
    body: { is_enabled: false, shutdown_time: '19:00' },
  });
  assert.equal(paused.status, 200);
  assert.equal(paused.data.schedule.is_enabled, false);
  const pPaused = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(pPaused.data.power_schedule, null);

  const del = await requestJson('DELETE', `/api/power/schedules/${schedId}`, { headers: adminHdr });
  assert.equal(del.status, 200);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'POWER_SCHEDULE_CREATED'));
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'POWER_SCHEDULE_DELETED'));
});

test('37. Ciclo #77: Auditoria Persistente (Filtro/Paginação no Servidor >300 logs, Anti-Flood Seletivo e IP Local LAN vs Origem WAN)', async () => {
  const pc = await enrollTestMachine();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };
  const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };

  // Define IP LAN real da estação monitorada
  const targetMachine = repository.machines.find((m) => m.id === pc.id);
  targetMachine.ip_address = '10.200.33.60';
  targetMachine.hostname = 'DESKTOP-32HK6KT';

  // RBAC: apenas ADMIN_N2 pode consultar trilha de auditoria
  assert.equal((await requestJson('GET', '/api/audit-logs?category=REMOTE', { headers: viewerHdr })).status, 403);
  assert.equal((await requestJson('GET', '/api/audit-logs?category=REMOTE', { headers: techHdr })).status, 403);

  // Grava 3 eventos de acesso remoto com IP WAN ::ffff:179.189.242.58
  await repository.recordAuditLog({
    userId: adminUser.id,
    machineId: pc.id,
    actionType: 'REMOTE_SESSION_STARTED',
    ipAddress: '::ffff:179.189.242.58',
    details: { hostname: 'DESKTOP-32HK6KT', rustdesk_id: '486311860', reason: 'Suporte TI' },
  });
  await repository.recordAuditLog({
    userId: adminUser.id,
    machineId: pc.id,
    actionType: 'REMOTE_SESSION_ENDED',
    ipAddress: '179.189.242.58',
    details: { hostname: 'DESKTOP-32HK6KT', duration_seconds: 42, ended_by: 'DASHBOARD_OPERATOR' },
  });
  await repository.recordAuditLog({
    userId: adminUser.id,
    machineId: pc.id,
    actionType: 'REMOTE_PASSWORD_ROTATED',
    ipAddress: '::ffff:179.189.242.58',
    details: { hostname: 'DESKTOP-32HK6KT', rustdesk_id: '486311860', rotation_reason: 'POST_SESSION' },
  });

  // Simula troca posterior de IP DHCP da máquina: snapshot histórico (10.200.33.60) deve permanecer congelado!
  targetMachine.ip_address = '10.200.33.99';

  // Injeta 310 eventos posteriores de outra categoria (muito além da antiga janela global de 250)
  for (let i = 0; i < 310; i += 1) {
    await repository.recordAuditLog({
      userId: null,
      machineId: pc.id,
      actionType: 'NETWORK_DEVICE_UPDATED',
      ipAddress: '179.189.242.58',
      details: { seq: i + 1 },
    });
  }

  // 1. Filtro REMOTE no servidor retorna TODOS os 3 registros históricos mesmo após 310 logs posteriores!
  const remoteRes = await requestJson('GET', '/api/audit-logs?category=REMOTE&limit=50', { headers: adminHdr });
  assert.equal(remoteRes.status, 200);
  assert.equal(remoteRes.data.total, 3);
  assert.equal(remoteRes.data.logs.length, 3);
  assert.equal(remoteRes.data.has_more, false);
  assert.ok(remoteRes.data.latest_global_id >= 313);
  assert.equal(remoteRes.data.category_counts.REMOTE, 3);
  assert.ok(remoteRes.data.category_counts.TASKS >= 3);
  assert.ok(remoteRes.data.category_counts.ALL >= 313);

  // Verifica IP LAN congelado (10.200.33.60) e IP WAN normalizado sem ::ffff:
  for (const row of remoteRes.data.logs) {
    assert.equal(row.machine_ip, '10.200.33.60', 'Snapshot histórico do IP LAN deve ser preservado mesmo após DHCP');
    assert.equal(row.ip_address, '179.189.242.58', 'IP WAN deve estar normalizado sem ::ffff:');
    assert.equal(row.machine_hostname, 'DESKTOP-32HK6KT');
  }

  // 2. Busca textual no servidor encontra pelo IP LAN histórico e por termo PT-BR ("acesso remoto")
  const lanSearch = await requestJson('GET', '/api/audit-logs?q=10.200.33.60&category=REMOTE', { headers: adminHdr });
  assert.equal(lanSearch.status, 200);
  assert.equal(lanSearch.data.logs.length, 3);

  const ptbrSearch = await requestJson('GET', '/api/audit-logs?q=acesso%20remoto', { headers: adminHdr });
  assert.equal(ptbrSearch.status, 200);
  assert.ok(ptbrSearch.data.logs.some((l) => l.action_type === 'REMOTE_SESSION_STARTED'));

  // 3. Paginação real no servidor (limit + offset + has_more)
  const page1 = await requestJson('GET', '/api/audit-logs?category=ALL&limit=100&offset=0', { headers: adminHdr });
  const page2 = await requestJson('GET', '/api/audit-logs?category=ALL&limit=100&offset=100', { headers: adminHdr });
  assert.equal(page1.status, 200);
  assert.equal(page2.status, 200);
  assert.equal(page1.data.logs.length, 100);
  assert.equal(page2.data.logs.length, 100);
  assert.equal(page1.data.has_more, true);
  assert.ok(page1.data.logs[0].id > page2.data.logs[0].id, 'Paginação deve manter ordem decrescente sem sobreposição');
  const p1Ids = new Set(page1.data.logs.map((x) => x.id));
  assert.ok(page2.data.logs.every((x) => !p1Ids.has(x.id)), 'Páginas distintas não devem duplicar registros');

  // 4. Anti-flood seletivo: suprime loops repetitivos de agentes, mas NUNCA suprime ações humanas/remotas
  const beforeAuthFails = repository.auditLogs.filter((l) => l.action_type === 'AGENT_AUTH_FAILED').length;
  for (let k = 0; k < 5; k += 1) {
    await repository.recordAuditLog({
      machineId: pc.id,
      actionType: 'AGENT_AUTH_FAILED',
      ipAddress: '179.189.242.58',
      details: { agentUuid: pc.agent_uuid, path: '/api/agent/pending' },
    });
  }
  const afterAuthFails = repository.auditLogs.filter((l) => l.action_type === 'AGENT_AUTH_FAILED').length;
  assert.equal(afterAuthFails - beforeAuthFails, 1, 'AGENT_AUTH_FAILED repetido em loop deve gerar apenas 1 log no cooldown');

  const beforePolicy = repository.auditLogs.filter((l) => l.action_type === 'ENDPOINT_POLICY_ENFORCED').length;
  await repository.recordAuditLog({
    machineId: pc.id,
    actionType: 'ENDPOINT_POLICY_ENFORCED',
    ipAddress: '179.189.242.58',
    details: { events: ['youtube.com'] },
  });
  await repository.recordAuditLog({
    machineId: pc.id,
    actionType: 'ENDPOINT_POLICY_ENFORCED',
    ipAddress: '179.189.242.58',
    details: { events: ['youtube.com'] },
  });
  await repository.recordAuditLog({
    machineId: pc.id,
    actionType: 'ENDPOINT_POLICY_ENFORCED',
    ipAddress: '179.189.242.58',
    details: { events: ['tiktok.com'] },
  });
  const afterPolicy = repository.auditLogs.filter((l) => l.action_type === 'ENDPOINT_POLICY_ENFORCED').length;
  assert.equal(afterPolicy - beforePolicy, 2, 'Mesmo bloqueio repetido sofre cooldown, mas alvo diferente grava imediatamente');

  // Ações humanas (userId != null) NUNCA são suprimidas pelo anti-flood
  const beforeHuman = repository.auditLogs.filter((l) => l.action_type === 'REMOTE_SESSION_STARTED').length;
  for (let h = 0; h < 3; h += 1) {
    await repository.recordAuditLog({
      userId: adminUser.id,
      machineId: pc.id,
      actionType: 'REMOTE_SESSION_STARTED',
      ipAddress: '179.189.242.58',
      details: { hostname: 'DESKTOP-32HK6KT', attempt: h + 1 },
    });
  }
  const afterHuman = repository.auditLogs.filter((l) => l.action_type === 'REMOTE_SESSION_STARTED').length;
  assert.equal(afterHuman - beforeHuman, 3, 'Ações humanas / acessos remotos nunca devem sofrer anti-flood');
});

test('38. Ciclo #78: Gravação Auditável de Sessões Remotas (AES-256-GCM, SHA-256 Anti-Adulteração, Timeline, Retenção 30d/5GB e RBAC)', async () => {
  const fs = require('fs');
  const os = require('os');
  const path = require('path');
  const recordingVault = require('../src/services/recordingVault');

  const tmpRecDir = path.join(os.tmpdir(), `pulso-rmm-c78-test-${Date.now()}`);
  process.env.RECORDINGS_DIR = tmpRecDir;

  try {
    repository.resetMemoryStore();
    const pc1 = await repository.enrollNewAgentMachine({
      agentUuid: 'agt-c78-pc1',
      agentToken: 'tok-c78-pc1-secret',
      unitId: 1,
      sectorId: 1,
      inventory: {
        hostname: 'DESKTOP-GRAV01',
        ip_address: '10.200.33.71',
      },
    });
    const pc2 = await repository.enrollNewAgentMachine({
      agentUuid: 'agt-c78-pc2',
      agentToken: 'tok-c78-pc2-secret',
      unitId: 1,
      sectorId: 1,
      inventory: {
        hostname: 'DESKTOP-OUTRO02',
        ip_address: '10.200.33.72',
      },
    });

    const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
    const techUser = repository.users.find((u) => u.role === 'TECH_N1');
    const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
    const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
    const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };
    const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };
    const ag1Hdr = { 'X-Agent-Uuid': 'agt-c78-pc1', 'X-Agent-Token': 'tok-c78-pc1-secret' };
    const ag2Hdr = { 'X-Agent-Uuid': 'agt-c78-pc2', 'X-Agent-Token': 'tok-c78-pc2-secret' };

    // 1. Verifica padrão 30 dias / 5 GB (5120 MB) e ativa acesso remoto
    const cfg0 = await requestJson('GET', '/api/remote/config', { headers: adminHdr });
    assert.equal(cfg0.status, 200);
    assert.equal(cfg0.data.config.recording_enabled, 1);
    assert.equal(cfg0.data.config.recording_retention_days, 30);
    assert.equal(cfg0.data.config.recording_max_storage_mb, 5120);

    const cfgUpd = await requestJson('PUT', '/api/remote/config', {
      headers: adminHdr,
      body: {
        is_enabled: true,
        server_host: '31.97.86.253',
        public_key: 'TestEd25519PubKeyC78==',
        recording_enabled: true,
        recording_fps: 1,
        recording_retention_days: 30,
        recording_max_storage_mb: 5120,
        recording_show_banner: true,
      },
    });
    assert.equal(cfgUpd.status, 200);

    // Provisiona pc1 pronto para acesso remoto
    const stRes = await requestJson('POST', '/api/agent/remote-status', {
      headers: ag1Hdr,
      body: { rustdesk_id: '789456123', password: 'StrongRemotePass2026!', unattended_ready: true, rustdesk_installed: true },
    });
    assert.equal(stRes.status, 200);

    // 2. Inicia sessão remota -> agente pc1 recebe active_remote_recording no polling
    const startRes = await requestJson('POST', `/api/machines/${pc1.id}/remote-sessions`, {
      headers: adminHdr,
      body: { reason: 'Auditoria de configuração de impressora' },
    });
    assert.equal(startRes.status, 201);
    const sessionUuid = startRes.data.session.session_uuid;

    const poll1 = await requestJson('GET', '/api/agent/pending', { headers: ag1Hdr });
    assert.equal(poll1.status, 200);
    assert.ok(poll1.data.active_remote_recording, 'Polling deve enviar active_remote_recording durante sessão ativa');
    assert.equal(poll1.data.active_remote_recording.session_uuid, sessionUuid);
    assert.equal(poll1.data.active_remote_recording.fps, 1);
    assert.equal(poll1.data.active_remote_recording.show_banner, true);

    // 3. Segurança anti-spoof: pc2 tentando gravar na sessão de pc1 recebe 403 + SECURITY_BLOCKED_RECORDING_SPOOF
    const fakeJpeg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(180, 0x42), Buffer.from([0xff, 0xd9])]);
    const spoofRes = await requestJson('POST', `/api/agent/remote-sessions/${sessionUuid}/recording-chunk`, {
      headers: ag2Hdr,
      body: { frames: [{ offset_ms: 0, width: 1280, height: 720, jpeg_base64: fakeJpeg.toString('base64') }] },
    });
    assert.equal(spoofRes.status, 403);
    assert.ok(repository.auditLogs.some((l) => l.action_type === 'SECURITY_BLOCKED_RECORDING_SPOOF'));

    // Payload não-JPEG é rejeitado com 400
    const badRes = await requestJson('POST', `/api/agent/remote-sessions/${sessionUuid}/recording-chunk`, {
      headers: ag1Hdr,
      body: { frames: [{ offset_ms: 0, width: 1280, height: 720, jpeg_base64: Buffer.from('<script>alert(1)</script>').toString('base64') }] },
    });
    assert.equal(badRes.status, 400);

    // 4. Agente pc1 envia 3 quadros JPEG válidos + timeline de 2 janelas ativas
    const jpeg1 = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(220, 0x11), Buffer.from([0xff, 0xd9])]);
    const jpeg2 = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(240, 0x22), Buffer.from([0xff, 0xd9])]);
    const jpeg3 = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(260, 0x33), Buffer.from([0xff, 0xd9])]);

    const upRes = await requestJson('POST', `/api/agent/remote-sessions/${sessionUuid}/recording-chunk`, {
      headers: ag1Hdr,
      body: {
        frames: [
          { offset_ms: 0, width: 1280, height: 720, jpeg_base64: jpeg1.toString('base64') },
          { offset_ms: 2000, width: 1280, height: 720, jpeg_base64: jpeg2.toString('base64') },
          { offset_ms: 5000, width: 1280, height: 720, jpeg_base64: jpeg3.toString('base64') },
        ],
        window_events: [
          { offset_ms: 0, process_name: 'control.exe', window_title: 'Dispositivos e Impressoras' },
          { offset_ms: 3000, process_name: 'spoolsv.exe', window_title: 'Fila de Impressão HP' },
        ],
      },
    });
    assert.equal(upRes.status, 200);
    assert.equal(upRes.data.recording.frame_count, 3);

    // 5. Encerra sessão -> finaliza gravação com SHA-256 (64 hex) e encerra active_remote_recording no polling
    const endRes = await requestJson('POST', `/api/remote/sessions/${sessionUuid}/end`, { headers: adminHdr });
    assert.equal(endRes.status, 200);
    const pollAfterEnd = await requestJson('GET', '/api/agent/pending', { headers: ag1Hdr });
    assert.equal(pollAfterEnd.data.active_remote_recording, null);

    // 6. RBAC: VIEWER e TECH_N1 bloqueados (403) em todos os endpoints de gravação
    assert.equal((await requestJson('GET', `/api/remote/sessions/${sessionUuid}/recording`, { headers: viewerHdr })).status, 403);
    assert.equal((await requestJson('GET', `/api/remote/sessions/${sessionUuid}/recording`, { headers: techHdr })).status, 403);
    assert.equal((await requestJson('POST', `/api/remote/sessions/${sessionUuid}/recording/verify`, { headers: techHdr })).status, 403);
    assert.equal((await requestJson('GET', '/api/remote/recordings/storage', { headers: techHdr })).status, 403);

    // 7. ADMIN_N2 visualiza gravação (gera REMOTE_RECORDING_VIEWED) e verifica quadro decifrado idêntico
    const viewRes = await requestJson('GET', `/api/remote/sessions/${sessionUuid}/recording`, { headers: adminHdr });
    assert.equal(viewRes.status, 200);
    assert.equal(viewRes.data.recording.status, 'READY');
    assert.match(viewRes.data.recording.sha256_hash, /^[a-f0-9]{64}$/);
    assert.equal(viewRes.data.frames.length, 3);
    assert.equal(viewRes.data.window_events.length, 2);
    assert.ok(repository.auditLogs.some((l) => l.action_type === 'REMOTE_RECORDING_VIEWED'));

    const decFrame1 = recordingVault.readDecryptedFrame(sessionUuid, 1);
    assert.ok(Buffer.compare(decFrame1.buffer, jpeg1) === 0, 'Quadro decifrado AES-256-GCM deve coincidir bit a bit com o JPEG original');

    // Audit trail e listRemoteSessions já retornam has_recording = true
    const auditRemote = await requestJson('GET', '/api/audit-logs?category=REMOTE', { headers: adminHdr });
    assert.ok(auditRemote.data.logs.some((l) => l.action_type === 'REMOTE_SESSION_ENDED' && l.has_recording === true));

    // 8. Verificação de integridade SHA-256 + detecção de adulteração de 1 único byte
    const verOk = await requestJson('POST', `/api/remote/sessions/${sessionUuid}/recording/verify`, { headers: adminHdr });
    assert.equal(verOk.status, 200);
    assert.equal(verOk.data.verification.valid, true);
    assert.equal(verOk.data.verification.verified_frames, 3);
    assert.ok(repository.auditLogs.some((l) => l.action_type === 'REMOTE_RECORDING_VERIFIED'));

    // Adultera 1 único byte no arquivo criptografado .prmm.enc -> deve acusar valid=false!
    const { packPath } = recordingVault.getSessionPaths(sessionUuid);
    const origPack = fs.readFileSync(packPath);
    const tampered = Buffer.from(origPack);
    tampered[0] = tampered[0] ^ 0xff;
    fs.writeFileSync(packPath, tampered);

    const verTampered = await requestJson('POST', `/api/remote/sessions/${sessionUuid}/recording/verify`, { headers: adminHdr });
    assert.equal(verTampered.status, 200);
    assert.equal(verTampered.data.verification.valid, false, 'Adulteração de 1 byte deve falhar na verificação SHA-256/GCM');
    fs.writeFileSync(packPath, origPack); // restaura

    // 9. Auditoria de exportação .webm
    const expRes = await requestJson('POST', `/api/remote/sessions/${sessionUuid}/recording/audit-export`, {
      headers: adminHdr,
      body: { format: 'webm' },
    });
    assert.equal(expRes.status, 200);
    assert.ok(repository.auditLogs.some((l) => l.action_type === 'REMOTE_RECORDING_EXPORTED'));

    // 10. Storage summary + Janitor de retenção (30 dias) expurga arquivo preservando selo SHA-256
    const stSummary = await requestJson('GET', '/api/remote/recordings/storage', { headers: adminHdr });
    assert.equal(stSummary.status, 200);
    assert.equal(stSummary.data.active_recordings_count, 1);
    assert.ok(stSummary.data.used_bytes > 0);
    assert.equal(stSummary.data.retention_days, 30);
    assert.equal(stSummary.data.quota_mb, 5120);

    const savedHash = viewRes.data.recording.sha256_hash;
    const future31d = new Date(Date.now() + 31 * 86400 * 1000);
    const janRes = await repository.runRecordingRetentionJanitor({ nowDate: future31d });
    assert.equal(janRes.purged_count, 1);
    assert.equal(fs.existsSync(packPath), false, 'Arquivo criptografado deve ser removido após vencimento de 30 dias');

    const afterPurge = await repository.getRemoteSessionRecordingByUuid(sessionUuid);
    assert.equal(afterPurge.status, 'EXPIRED_PURGED');
    assert.equal(afterPurge.sha256_hash, savedHash, 'Selo SHA-256 deve permanecer preservado no banco após expurgo');
    assert.ok(repository.auditLogs.some((l) => l.action_type === 'REMOTE_RECORDING_PURGED'));
  } finally {
    delete process.env.RECORDINGS_DIR;
    try { fs.rmSync(tmpRecDir, { recursive: true, force: true }); } catch {}
  }
});

test('39. Ciclo #79: Gravação Fluida MP4 H.264 (8 FPS padrão, AES-256-GCM, HTTP 200/206 Range, RBAC e Anti-Adulteração 1 Byte)', async () => {
  const fs = require('node:fs');
  const os = require('node:os');
  const path = require('node:path');
  const recordingVault = require('../src/services/recordingVault');

  const tmpRecDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pulso-rec-mp4-test-'));
  process.env.RECORDINGS_DIR = tmpRecDir;

  try {
    repository.resetMemoryStore();
    const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
    const techUser = repository.users.find((u) => u.role === 'TECH_N1');
    const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
    const adminToken = createJwtToken(adminUser);
    const techToken = createJwtToken(techUser);
    const viewerToken = createJwtToken(viewerUser);

    // 1. Default FPS deve ser 8 (ultra-fluido padrão)
    const initialCfgRes = await requestJson('GET', '/api/remote/config', {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(initialCfgRes.status, 200);
    assert.equal(Number(initialCfgRes.data.config.recording_fps), 8);

    // 2. Aceita 5 FPS e volta para 8 FPS via PUT /api/remote/config
    const cfg5Res = await requestJson('PUT', '/api/remote/config', {
      headers: { Authorization: `Bearer ${adminToken}` },
      body: {
        is_enabled: true,
        server_host: '31.97.86.253',
        relay_host: '31.97.86.253',
        public_key: '1234567890abcdef1234567890abcdef1234567890a=',
        recording_enabled: true,
        recording_fps: 5,
        recording_quality: 55,
        recording_max_width: 1280,
        recording_retention_days: 30,
        recording_max_storage_mb: 5120,
        recording_show_banner: true,
      },
    });
    assert.equal(cfg5Res.status, 200);
    assert.equal(Number(cfg5Res.data.config.recording_fps), 5);

    const cfg8Res = await requestJson('PUT', '/api/remote/config', {
      headers: { Authorization: `Bearer ${adminToken}` },
      body: {
        is_enabled: true,
        server_host: '31.97.86.253',
        relay_host: '31.97.86.253',
        public_key: '1234567890abcdef1234567890abcdef1234567890a=',
        recording_enabled: true,
        recording_fps: 8,
        recording_quality: 55,
        recording_max_width: 1280,
        recording_retention_days: 30,
        recording_max_storage_mb: 5120,
        recording_show_banner: true,
      },
    });
    assert.equal(cfg8Res.status, 200);
    assert.equal(Number(cfg8Res.data.config.recording_fps), 8);

    // 3. Matricula PC, sincroniza RustDesk e inicia sessão remota
    const pc = await repository.enrollNewAgentMachine({
      agentUuid: 'agt-mp4-c79-01',
      agentToken: 'tok-mp4-c79-secret',
      unitId: 1,
      sectorId: 1,
      inventory: {
        hostname: 'PC-FLUENCIA-79',
        ip_address: '10.200.40.79',
        agent_version: '2.14.0-native-exe',
      },
    });

    const syncRes = await requestJson('POST', '/api/agent/remote-status', {
      headers: {
        'X-Agent-Uuid': 'agt-mp4-c79-01',
        'X-Agent-Token': 'tok-mp4-c79-secret',
      },
      body: {
        rustdesk_installed: true,
        rustdesk_id: '791234567',
        rustdesk_version: '1.3.7',
        unattended_ready: true,
        password: 'Mp4FluidPassword2026!',
        sync_status: 'READY',
        applied_config_hash: cfg8Res.data.config.config_hash,
      },
    });
    assert.equal(syncRes.status, 200);

    const startRes = await requestJson('POST', `/api/machines/${pc.id}/remote-sessions`, {
      headers: { Authorization: `Bearer ${techToken}` },
      body: { reason: 'Suporte remoto com gravação MP4 8 FPS' },
    });
    assert.equal(startRes.status, 201);
    const sessionUuid = startRes.data.session.session_uuid;

    // 4. Polling devolve diretiva active_remote_recording com fps=8
    const pendingRes = await requestJson(
      'GET',
      '/api/agent/pending?agent_uuid=agt-mp4-c79-01&agent_version=2.14.0-native-exe',
      {
        headers: {
          'X-Agent-Uuid': 'agt-mp4-c79-01',
          'X-Agent-Token': 'tok-mp4-c79-secret',
        },
      }
    );
    assert.equal(pendingRes.status, 200);
    assert.equal(pendingRes.data.active_remote_recording.session_uuid, sessionUuid);
    assert.equal(Number(pendingRes.data.active_remote_recording.fps), 8);

    // 5. Envia lote com 6 quadros JPEG + eventos de janela
    const makeFakeJpeg = (seed) =>
      Buffer.concat([
        Buffer.from([0xff, 0xd8, 0xff, 0xe0]),
        Buffer.from(`JFIF_FRAME_${seed}_` + 'B'.repeat(240), 'utf8'),
        Buffer.from([0xff, 0xd9]),
      ]).toString('base64');

    const chunkRes = await requestJson(
      'POST',
      `/api/agent/remote-sessions/${sessionUuid}/recording-chunk`,
      {
        headers: {
          'X-Agent-Uuid': 'agt-mp4-c79-01',
          'X-Agent-Token': 'tok-mp4-c79-secret',
        },
        body: {
          frames: [0, 1, 2, 3, 4, 5].map((i) => ({
            offset_ms: i * 125,
            width: 1280,
            height: 720,
            jpeg_base64: makeFakeJpeg(i + 1),
          })),
          window_events: [
            { offset_ms: 0, process_name: 'explorer', window_title: 'Área de Trabalho' },
            { offset_ms: 375, process_name: 'chrome', window_title: 'Portal e-SUS Prefeitura' },
          ],
          is_final: false,
        },
      }
    );
    assert.equal(chunkRes.status, 200);
    assert.equal(chunkRes.data.recording.frame_count, 6);

    // 6. Finaliza gravação simulando FFmpeg (customTranscoder determinístico) -> gera .mp4.enc e remove .prmm.enc
    const fakeMp4Payload = Buffer.concat([
      Buffer.from([0x00, 0x00, 0x00, 0x18]),
      Buffer.from('ftypisom\x00\x00\x02\x00isommp41', 'latin1'),
      Buffer.from('moov_pulso_rmm_ciclo79_h264_' + 'M'.repeat(2000), 'latin1'),
    ]);

    let transcoderCalledWith = null;
    const finalizedRec = await repository.finalizeRemoteSessionRecording(sessionUuid, {
      customTranscoder: async ({ frames, outMp4Path, fps }) => {
        transcoderCalledWith = { count: frames.length, fps };
        fs.writeFileSync(outMp4Path, fakeMp4Payload);
      },
    });
    assert.equal(transcoderCalledWith.count, 6);
    assert.equal(transcoderCalledWith.fps, 8);
    assert.equal(finalizedRec.media_format, 'MP4');
    assert.equal(finalizedRec.status, 'READY');
    assert.match(String(finalizedRec.sha256_hash), /^[a-f0-9]{64}$/);

    // 7. Valida economia de espaço (pack .prmm.enc removido) e cifragem em disco (.mp4.enc)
    const { packPath, mp4Path } = recordingVault.getSessionPaths(sessionUuid);
    assert.equal(fs.existsSync(packPath), false, 'Pack bruto .prmm.enc deve ser removido após gerar .mp4.enc');
    assert.equal(fs.existsSync(mp4Path), true, 'Arquivo cifrado .mp4.enc deve existir');
    const rawEncDisk = fs.readFileSync(mp4Path);
    assert.equal(
      rawEncDisk.includes(Buffer.from('ftypisom')),
      false,
      'Conteúdo MP4 em disco jamais pode estar em texto claro'
    );

    // 8. Metadados do player indicam media_format=MP4 e listagem de sessões expõe recording_media_format=MP4
    const recMetaRes = await requestJson('GET', `/api/remote/sessions/${sessionUuid}/recording`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(recMetaRes.status, 200);
    assert.equal(recMetaRes.data.media_format, 'MP4');
    assert.equal(recMetaRes.data.recording.media_format, 'MP4');
    assert.equal(recMetaRes.data.window_events.length, 2);

    const overviewAfter = await requestJson('GET', '/api/remote/config', {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    const sessionInOverview = overviewAfter.data.recent_sessions.find(
      (s) => s.session_uuid === sessionUuid
    );
    assert.equal(sessionInOverview.recording_media_format, 'MP4');

    // 9. RBAC + Streaming HTTP 200 & HTTP 206 Partial Content Range
    const requestRaw = (method, urlPath, { headers = {} } = {}) =>
      new Promise((resolve, reject) => {
        const normHdrs = {};
        for (const [k, v] of Object.entries(headers)) normHdrs[k.toLowerCase()] = v;
        const req = {
          method,
          url: urlPath,
          headers: normHdrs,
          body: {},
          socket: { remoteAddress: '127.0.0.1' },
        };
        const resHeaders = {};
        const res = {
          statusCode: 200,
          headersSent: false,
          writableEnded: false,
          setHeader(k, v) {
            resHeaders[k.toLowerCase()] = v;
          },
          writeHead(code, hdrs = {}) {
            this.statusCode = code;
            for (const [k, v] of Object.entries(hdrs)) resHeaders[k.toLowerCase()] = v;
          },
          end(payload) {
            this.writableEnded = true;
            this.headersSent = true;
            const buf = Buffer.isBuffer(payload)
              ? payload
              : typeof payload === 'string'
                ? Buffer.from(payload, 'utf8')
                : Buffer.alloc(0);
            resolve({ status: this.statusCode, headers: resHeaders, buffer: buf });
          },
        };
        Promise.resolve(app(req, res)).catch(reject);
      });

    const videoViewer = await requestRaw('GET', `/api/remote/sessions/${sessionUuid}/recording/video`, {
      headers: { Authorization: `Bearer ${viewerToken}` },
    });
    assert.equal(videoViewer.status, 403);

    const videoTech = await requestRaw('GET', `/api/remote/sessions/${sessionUuid}/recording/video`, {
      headers: { Authorization: `Bearer ${techToken}` },
    });
    assert.equal(videoTech.status, 403);

    const videoFull = await requestRaw('GET', `/api/remote/sessions/${sessionUuid}/recording/video`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(videoFull.status, 200);
    assert.equal(videoFull.headers['content-type'], 'video/mp4');
    assert.equal(videoFull.headers['accept-ranges'], 'bytes');
    assert.equal(videoFull.buffer.equals(fakeMp4Payload), true, 'MP4 decifrado deve bater byte-a-byte');

    const videoRange = await requestRaw('GET', `/api/remote/sessions/${sessionUuid}/recording/video`, {
      headers: {
        Authorization: `Bearer ${adminToken}`,
        Range: 'bytes=0-31',
      },
    });
    assert.equal(videoRange.status, 206);
    assert.equal(
      videoRange.headers['content-range'],
      `bytes 0-31/${fakeMp4Payload.length}`
    );
    assert.equal(videoRange.buffer.length, 32);
    assert.equal(videoRange.buffer.equals(fakeMp4Payload.subarray(0, 32)), true);

    // 10. Verificação de integridade SHA-256 + detecção de adulteração de 1 byte no .mp4.enc
    const verifyOk = await requestJson('POST', `/api/remote/sessions/${sessionUuid}/recording/verify`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(verifyOk.status, 200);
    assert.equal(verifyOk.data.verification.valid, true);
    assert.equal(verifyOk.data.verification.media_format, 'MP4');

    const tampered = Buffer.from(rawEncDisk);
    tampered[tampered.length - 1] ^= 0xff;
    fs.writeFileSync(mp4Path, tampered);

    const verifyTampered = await requestJson(
      'POST',
      `/api/remote/sessions/${sessionUuid}/recording/verify`,
      {
        headers: { Authorization: `Bearer ${adminToken}` },
      }
    );
    assert.equal(verifyTampered.status, 200);
    assert.equal(verifyTampered.data.verification.valid, false);

    // Restaura arquivo original e audita download MP4
    fs.writeFileSync(mp4Path, rawEncDisk);
    const exportAuditRes = await requestJson(
      'POST',
      `/api/remote/sessions/${sessionUuid}/recording/audit-export`,
      {
        headers: { Authorization: `Bearer ${adminToken}` },
        body: { format: 'mp4' },
      }
    );
    assert.equal(exportAuditRes.status, 200);
    assert.ok(
      repository.auditLogs.some(
        (l) =>
          l.action_type === 'REMOTE_RECORDING_EXPORTED' &&
          JSON.stringify(l.details_json || {}).includes('mp4')
      )
    );
  } finally {
    delete process.env.RECORDINGS_DIR;
    try { fs.rmSync(tmpRecDir, { recursive: true, force: true }); } catch {}
  }
});

test('40. Ciclo #80: Filtro por Computador na Trilha de Auditoria (machine_id, category_counts por estação, paginação e RBAC)', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };
  const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };

  const pcA = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-c80-pcA',
    agentToken: 'tok-c80-pcA-secret',
    unitId: 1,
    sectorId: 1,
    inventory: { hostname: 'PC-RECEPCAO-80', ip_address: '10.200.80.10' },
  });
  const pcB = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-c80-pcB',
    agentToken: 'tok-c80-pcB-secret',
    unitId: 1,
    sectorId: 1,
    inventory: { hostname: 'PC-FARMACIA-80', ip_address: '10.200.80.20' },
  });

  // Registra eventos variados para pcA, pcB e evento global sem máquina
  await repository.recordAuditLog({
    userId: adminUser.id,
    machineId: pcA.id,
    actionType: 'REMOTE_SESSION_STARTED',
    ipAddress: '179.189.242.58',
    details: { hostname: pcA.hostname, machine_ip: pcA.ip_address, reason: 'Ajuste impressora' },
  });
  await repository.recordAuditLog({
    userId: adminUser.id,
    machineId: pcA.id,
    actionType: 'REMOTE_SESSION_ENDED',
    ipAddress: '179.189.242.58',
    details: { hostname: pcA.hostname, machine_ip: pcA.ip_address, duration_seconds: 42 },
  });
  await repository.recordAuditLog({
    userId: adminUser.id,
    machineId: pcA.id,
    actionType: 'REMOTE_TASK_DISPATCHED',
    ipAddress: '179.189.242.58',
    details: { hostname: pcA.hostname, task_code: 'CLEAR_TEMP_CACHE', task_title: 'Limpeza de temporários' },
  });
  await repository.recordAuditLog({
    userId: adminUser.id,
    machineId: pcA.id,
    actionType: 'SECURITY_BLOCKED_COMMAND',
    ipAddress: '179.189.242.58',
    details: { hostname: pcA.hostname, reason: 'Bloqueio teste' },
  });

  // Eventos exclusivamente no pcB
  await repository.recordAuditLog({
    userId: adminUser.id,
    machineId: pcB.id,
    actionType: 'REMOTE_TASK_DISPATCHED',
    ipAddress: '179.189.242.58',
    details: { hostname: pcB.hostname, task_code: 'RESTART_SPOOLER' },
  });
  await repository.recordAuditLog({
    userId: adminUser.id,
    machineId: pcB.id,
    actionType: 'MACHINE_RELOCATED',
    ipAddress: '179.189.242.58',
    details: { hostname: pcB.hostname },
  });

  // Evento global sem machine_id (ex.: login)
  await repository.recordAuditLog({
    userId: adminUser.id,
    machineId: null,
    actionType: 'USER_LOGIN_SUCCESS',
    ipAddress: '179.189.242.58',
    details: { email: adminUser.email },
  });

  // 1. RBAC estrito: TECH_N1 e VIEWER recebem 403 mesmo informando machine_id
  assert.equal((await requestJson('GET', `/api/audit-logs?machine_id=${pcA.id}`, { headers: techHdr })).status, 403);
  assert.equal((await requestJson('GET', `/api/audit-logs?machine_id=${pcA.id}`, { headers: viewerHdr })).status, 403);

  // 2. Consulta global (sem machine_id) traz todos os logs + contadores globais
  const allRes = await requestJson('GET', '/api/audit-logs?limit=100', { headers: adminHdr });
  assert.equal(allRes.status, 200);
  assert.ok(allRes.data.total >= 7);
  const globalLatestId = allRes.data.latest_global_id;

  // 3. Filtro por pcA traz APENAS logs do pcA e recalcula category_counts somente para o pcA
  const pcARes = await requestJson('GET', `/api/audit-logs?machine_id=${pcA.id}&limit=100`, {
    headers: adminHdr,
  });
  assert.equal(pcARes.status, 200);
  assert.equal(pcARes.data.total, 4);
  assert.equal(pcARes.data.logs.length, 4);
  assert.ok(pcARes.data.logs.every((l) => Number(l.machine_id) === Number(pcA.id)));
  assert.equal(pcARes.data.category_counts.ALL, 4);
  assert.equal(pcARes.data.category_counts.REMOTE, 2);
  assert.equal(pcARes.data.category_counts.TASKS, 3); // 2 REMOTE + 1 REMOTE_TASK_DISPATCHED
  assert.equal(pcARes.data.category_counts.SECURITY, 1);
  assert.equal(pcARes.data.category_counts.USERS, 0);
  assert.equal(pcARes.data.category_counts.INFRA, 0);
  assert.equal(pcARes.data.latest_global_id, globalLatestId, 'latest_global_id deve permanecer global para o badge');

  // 4. Filtro combinado: machine_id + category=REMOTE + busca textual
  const pcARemoteRes = await requestJson(
    'GET',
    `/api/audit-logs?machine_id=${pcA.id}&category=REMOTE&q=impressora`,
    { headers: adminHdr }
  );
  assert.equal(pcARemoteRes.status, 200);
  assert.equal(pcARemoteRes.data.total, 1);
  assert.equal(pcARemoteRes.data.logs[0].action_type, 'REMOTE_SESSION_STARTED');
  // category_counts continua refletindo o escopo completo da estação pcA
  assert.equal(pcARemoteRes.data.category_counts.ALL, 4);

  // 5. Paginação por estação (limit=2, offset=0 e offset=2)
  const page1 = await requestJson('GET', `/api/audit-logs?machine_id=${pcA.id}&limit=2&offset=0`, {
    headers: adminHdr,
  });
  assert.equal(page1.status, 200);
  assert.equal(page1.data.logs.length, 2);
  assert.equal(page1.data.has_more, true);

  const page2 = await requestJson('GET', `/api/audit-logs?machine_id=${pcA.id}&limit=2&offset=2`, {
    headers: adminHdr,
  });
  assert.equal(page2.status, 200);
  assert.equal(page2.data.logs.length, 2);
  assert.equal(page2.data.has_more, false);
  const ids = new Set([...page1.data.logs, ...page2.data.logs].map((l) => l.id));
  assert.equal(ids.size, 4);

  // 6. Filtro por pcB isola completamente de pcA
  const pcBRes = await requestJson('GET', `/api/audit-logs?machine_id=${pcB.id}`, { headers: adminHdr });
  assert.equal(pcBRes.status, 200);
  assert.equal(pcBRes.data.total, 2);
  assert.equal(pcBRes.data.category_counts.ALL, 2);
  assert.equal(pcBRes.data.category_counts.REMOTE, 0);
  assert.equal(pcBRes.data.category_counts.TASKS, 1);
  assert.equal(pcBRes.data.category_counts.INFRA, 1);
});

test('41. Ciclo #81: Auditoria Forense Blindada (Hash Chain HMAC, Congelamento Operador, Anti-Sabotagem, Filtros/CSV Auditado e Motivo Obrigatório)', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };
  const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };

  // 1. RBAC estrito (403) nos novos endpoints forenses para TECH_N1 e VIEWER
  for (const hdr of [techHdr, viewerHdr]) {
    assert.equal((await requestJson('GET', '/api/audit-logs/actors', { headers: hdr })).status, 403);
    assert.equal((await requestJson('POST', '/api/audit-logs/verify-chain', { headers: hdr })).status, 403);
    assert.equal((await requestJson('GET', '/api/audit-logs/export', { headers: hdr })).status, 403);
    assert.equal((await requestJson('POST', '/api/audit-logs/audit-report-print', { headers: hdr })).status, 403);
  }

  // 2. Congelamento do operador (CA-200): cria técnico, gera log e depois exclui a conta!
  const createUserRes = await requestJson('POST', '/api/users', {
    headers: adminHdr,
    body: {
      name: 'Ex-Técnico Forense',
      email: 'ex.tecnico.c81@ipojuca.pe.gov.br',
      password: 'TempPassword81!',
      role: 'TECH_N1',
    },
  });
  assert.equal(createUserRes.status, 201);
  const tempTech = createUserRes.data.user;

  const pc = await repository.enrollNewAgentMachine({
    agentUuid: 'agt-c81-pc1',
    agentToken: 'tok-c81-pc1-secret',
    unitId: 1,
    sectorId: 1,
    inventory: { hostname: 'PC-FORENSE-81', ip_address: '10.200.81.10' },
  });

  await repository.recordAuditLog({
    userId: tempTech.id,
    machineId: pc.id,
    actionType: 'REMOTE_TASK_DISPATCHED',
    ipAddress: '179.189.242.58',
    details: { task_code: 'CLEAR_TEMP_CACHE', task_title: '=SUM(1,2) formula test' },
  });

  // Exclui o usuário tempTech do cadastro
  const delUserRes = await requestJson('DELETE', `/api/users/${tempTech.id}`, { headers: adminHdr });
  assert.equal(delUserRes.status, 200);

  // Histórico do técnico excluído continua exibindo nome, e-mail e perfil congelados!
  const deletedActorLogs = await requestJson('GET', `/api/audit-logs?user_id=${tempTech.id}`, {
    headers: adminHdr,
  });
  assert.equal(deletedActorLogs.status, 200);
  assert.equal(deletedActorLogs.data.total, 1);
  assert.equal(deletedActorLogs.data.logs[0].user_name, 'Ex-Técnico Forense');
  assert.equal(deletedActorLogs.data.logs[0].user_email, 'ex.tecnico.c81@ipojuca.pe.gov.br');
  assert.equal(deletedActorLogs.data.logs[0].user_role, 'TECH_N1');

  const actorsRes = await requestJson('GET', '/api/audit-logs/actors', { headers: adminHdr });
  assert.equal(actorsRes.status, 200);
  const ghostActor = actorsRes.data.actors.find((a) => Number(a.user_id) === Number(tempTech.id));
  assert.ok(ghostActor, 'Ex-operador deve permanecer listável no filtro de operadores');
  assert.equal(ghostActor.is_deleted, true);
  assert.equal(ghostActor.name, 'Ex-Técnico Forense');

  // 3. Motivo obrigatório no Acesso Remoto (CA-204) + Alarme Anti-Sabotagem (CA-201)
  const cfgStrong = await requestJson('PUT', '/api/remote/config', {
    headers: adminHdr,
    body: {
      is_enabled: true,
      server_host: '31.97.86.253',
      relay_host: '31.97.86.253',
      public_key: '1234567890abcdef1234567890abcdef1234567890a=',
      rotate_password_after_session: true,
      recording_enabled: true,
      recording_fps: 8,
      recording_retention_days: 30,
      recording_max_storage_mb: 5120,
      recording_show_banner: true,
      require_session_reason: true,
    },
  });
  assert.equal(cfgStrong.status, 200);
  assert.equal(Number(cfgStrong.data.config.require_session_reason), 1);

  await requestJson('POST', '/api/agent/remote-status', {
    headers: { 'X-Agent-Uuid': 'agt-c81-pc1', 'X-Agent-Token': 'tok-c81-pc1-secret' },
    body: { rustdesk_installed: true, rustdesk_id: '811234567', unattended_ready: true, password: 'ForensicPass2026!' },
  });

  // Motivo vazio ou curto (<5 chars) bloqueado com HTTP 400!
  const blankReasonRes = await requestJson('POST', `/api/machines/${pc.id}/remote-sessions`, {
    headers: techHdr,
    body: { reason: '' },
  });
  assert.equal(blankReasonRes.status, 400);

  const shortReasonRes = await requestJson('POST', `/api/machines/${pc.id}/remote-sessions`, {
    headers: techHdr,
    body: { reason: 'oi' },
  });
  assert.equal(shortReasonRes.status, 400);

  // Motivo válido (>= 5 chars) abre normalmente!
  const okReasonRes = await requestJson('POST', `/api/machines/${pc.id}/remote-sessions`, {
    headers: techHdr,
    body: { reason: 'Chamado #8101 — Ajuste impressora' },
  });
  assert.equal(okReasonRes.status, 201);
  await requestJson('POST', `/api/remote/sessions/${okReasonRes.data.session.session_uuid}/end`, {
    headers: techHdr,
  });

  // Enfraquece política de gravação/auditoria -> dispara SECURITY_RECORDING_POLICY_WEAKENED!
  const cfgWeak = await requestJson('PUT', '/api/remote/config', {
    headers: adminHdr,
    body: {
      is_enabled: true,
      server_host: '31.97.86.253',
      relay_host: '31.97.86.253',
      public_key: '1234567890abcdef1234567890abcdef1234567890a=',
      rotate_password_after_session: true,
      recording_enabled: false,
      recording_fps: 8,
      recording_retention_days: 7,
      recording_max_storage_mb: 5120,
      recording_show_banner: true,
      require_session_reason: false,
    },
  });
  assert.equal(cfgWeak.status, 200);
  const weakEvents = repository.auditLogs.filter(
    (l) => l.action_type === 'SECURITY_RECORDING_POLICY_WEAKENED'
  );
  assert.equal(weakEvents.length, 1);
  assert.equal(weakEvents[0].details_json.changes.length, 3);

  // Com require_session_reason=0, motivo vazio agora é aceito
  const optionalReasonRes = await requestJson('POST', `/api/machines/${pc.id}/remote-sessions`, {
    headers: techHdr,
    body: { reason: '' },
  });
  assert.equal(optionalReasonRes.status, 201);

  // 4. Filtro por Período de Datas (CA-202)
  const now = new Date();
  const todayYmd = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const todayLogs = await requestJson(
    'GET',
    `/api/audit-logs?date_from=${todayYmd}&date_to=${todayYmd}`,
    { headers: adminHdr }
  );
  assert.equal(todayLogs.status, 200);
  assert.ok(todayLogs.data.total >= 5);

  const futureLogs = await requestJson(
    'GET',
    '/api/audit-logs?date_from=2099-01-01&date_to=2099-01-02',
    { headers: adminHdr }
  );
  assert.equal(futureLogs.status, 200);
  assert.equal(futureLogs.data.total, 0);
  assert.equal(futureLogs.data.category_counts.ALL, 0);

  // 5. Exportação CSV Forense Auditada com selo SHA-256 + Anti-Formula Injection (CA-203)
  const exportRes = await new Promise((resolve, reject) => {
    const req = {
      method: 'GET',
      url: `/api/audit-logs/export?machine_id=${pc.id}`,
      headers: { authorization: adminHdr.Authorization },
      body: {},
      socket: { remoteAddress: '127.0.0.1' },
    };
    const resHeaders = {};
    const res = {
      statusCode: 200,
      headersSent: false,
      writableEnded: false,
      setHeader(k, v) {
        resHeaders[k.toLowerCase()] = v;
      },
      end(payload) {
        this.writableEnded = true;
        this.headersSent = true;
        resolve({
          status: this.statusCode,
          headers: resHeaders,
          text: Buffer.isBuffer(payload) ? payload.toString('utf8') : String(payload || ''),
        });
      },
    };
    Promise.resolve(app(req, res)).catch(reject);
  });
  assert.equal(exportRes.status, 200);
  assert.match(String(exportRes.headers['x-export-sha256'] || ''), /^[a-f0-9]{64}$/);
  assert.ok(exportRes.text.includes('PULSO RMM AUDITORIA FORENSE'));
  assert.ok(exportRes.text.includes(`EXPORT_SHA256=${exportRes.headers['x-export-sha256']}`));
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'AUDIT_LOG_EXPORTED'));

  // 6. Cadeia Criptográfica HMAC-SHA-256: Íntegra + Detecção de Adulteração + Detecção de Exclusão (CA-199)
  const verifyOk = await requestJson('POST', '/api/audit-logs/verify-chain', { headers: adminHdr });
  assert.equal(verifyOk.status, 200);
  assert.equal(verifyOk.data.verification.valid, true);
  assert.ok(verifyOk.data.verification.total_checked >= 6);
  assert.match(String(verifyOk.data.verification.chain_head_hash || ''), /^[a-f0-9]{64}$/);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'AUDIT_CHAIN_VERIFIED'));

  // Adultera 1 único campo em details_json de um registro no meio -> cadeia acusa valid=false + ID exato!
  const targetIdx = Math.floor(repository.auditLogs.length / 2);
  const targetRow = repository.auditLogs[targetIdx];
  const origDetails = JSON.parse(JSON.stringify(targetRow.details_json));
  targetRow.details_json = { ...origDetails, tampered_flag: true };

  const verifyTampered = await requestJson('POST', '/api/audit-logs/verify-chain', { headers: adminHdr });
  assert.equal(verifyTampered.status, 200);
  assert.equal(verifyTampered.data.verification.valid, false);
  assert.equal(verifyTampered.data.verification.first_broken_id, targetRow.id);

  // Restaura conteúdo e simula EXCLUSÃO (DELETE) de uma linha no meio -> detecta lacuna chain_seq!
  targetRow.details_json = origDetails;
  const [removedRow] = repository.auditLogs.splice(targetIdx, 1);
  const verifyDeleted = await repository.verifyAuditChain();
  assert.equal(verifyDeleted.valid, false);
  assert.ok(verifyDeleted.broken_reason.includes('Lacuna'));

  // Reinsere e confirma cadeia 100% íntegra novamente
  repository.auditLogs.splice(targetIdx, 0, removedRow);
  const verifyRestored = await repository.verifyAuditChain();
  assert.equal(verifyRestored.valid, true);
});

test('42. Ciclo #83: Compactação MP4 H.264 VFR (FFmpeg 8.0.1), Lock por Sessão, Fila Assíncrona, Worker Retroativo e RBAC', async () => {
  const fs = require('fs');
  const os = require('os');
  const path = require('path');
  const recordingVault = require('../src/services/recordingVault');

  const tmpRecDir = path.join(os.tmpdir(), `pulso-c83-test-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`);
  const prevRecDir = process.env.RECORDINGS_DIR;
  process.env.RECORDINGS_DIR = tmpRecDir;
  repository.resetMemoryStore();

  try {
    // 1. CA-210: Argumentos FFmpeg 8.0.1 VFR (sem CFR duplicando quadros, sem estouro de stderr, scale+pad anti-crash)
    const argsV8 = recordingVault.buildFfmpegConcatArgs({
      concatFilePath: '/tmp/concat.txt',
      outputMp4Path: '/tmp/out.mp4',
      width: 1281,
      height: 721,
      supportsFpsMode: true,
    });
    assert.ok(argsV8.includes('-nostdin'));
    assert.ok(argsV8.includes('-hide_banner'));
    assert.ok(argsV8.includes('-loglevel') && argsV8[argsV8.indexOf('-loglevel') + 1] === 'error');
    assert.ok(argsV8.includes('-nostats'));
    assert.ok(argsV8.includes('-fps_mode') && argsV8[argsV8.indexOf('-fps_mode') + 1] === 'vfr');
    assert.ok(!argsV8.includes('-vsync'));
    assert.ok(argsV8.includes('-video_track_timescale') && argsV8[argsV8.indexOf('-video_track_timescale') + 1] === '1000');
    assert.ok(argsV8.includes('-preset') && argsV8[argsV8.indexOf('-preset') + 1] === 'superfast');
    assert.ok(argsV8.includes('-tune') && argsV8[argsV8.indexOf('-tune') + 1] === 'stillimage');
    assert.ok(argsV8.includes('-crf') && argsV8[argsV8.indexOf('-crf') + 1] === '30');
    assert.ok(argsV8.includes('-threads') && argsV8[argsV8.indexOf('-threads') + 1] === '2');
    const vfArg = argsV8[argsV8.indexOf('-vf') + 1];
    assert.ok(vfArg.includes('scale=1280:720:force_original_aspect_ratio=decrease'));
    assert.ok(vfArg.includes('pad=1280:720:'));
    assert.ok(!vfArg.includes('fps=8'), 'VFR não deve forçar duplicação CFR fps=8');

    const argsLegacy = recordingVault.buildFfmpegConcatArgs({
      concatFilePath: '/tmp/concat.txt',
      outputMp4Path: '/tmp/out.mp4',
      supportsFpsMode: false,
    });
    assert.ok(argsLegacy.includes('-vsync') && argsLegacy[argsLegacy.indexOf('-vsync') + 1] === 'vfr');

    // 2. CA-214: /api/health expõe diagnóstico FFmpeg e fila de compactação
    const healthRes = await requestJson('GET', '/api/health');
    assert.equal(healthRes.status, 200);
    assert.equal(typeof healthRes.data.ffmpeg_available, 'boolean');
    assert.equal(typeof healthRes.data.recording_transcode_queue, 'number');
    assert.ok(healthRes.data.capabilities.includes('recordings:mp4-vfr-queue'));

    const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
    const techUser = repository.users.find((u) => u.role === 'TECH_N1');
    const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
    const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
    const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };
    const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };

    // RBAC em POST /api/remote/recordings/recompress
    assert.equal((await requestJson('POST', '/api/remote/recordings/recompress', { headers: viewerHdr })).status, 403);
    assert.equal((await requestJson('POST', '/api/remote/recordings/recompress', { headers: techHdr })).status, 403);

    // Configura remoto + enroll agente
    await requestJson('PUT', '/api/remote/config', {
      headers: adminHdr,
      body: {
        is_enabled: true,
        server_host: '31.97.86.253',
        public_key: 'TestEd25519PubKeyC83==',
        recording_enabled: true,
        recording_fps: 8,
        require_session_reason: true,
      },
    });
    const agHdr = {
      'X-Agent-UUID': 'agent-c83-mp4',
      'X-Agent-Token': 'tok_c83_mp4_secret',
      'X-Enrollment-Key': 'rmm-ipojuca-enroll-2026',
    };
    await requestJson('POST', '/api/heartbeat', {
      headers: agHdr,
      body: {
        unit_id: 1,
        sector_id: 1,
        agent_version: '2.14.0-native-exe',
        inventory: { hostname: 'PC-MP4-C83', ip_address: '10.200.83.10', mac_address: 'AA:BB:83:00:00:10' },
        metrics: { cpu_usage_pct: 12, ram_usage_pct: 35, disk_usage_pct: 40, spooler_running: true },
      },
    });
    const machines = (await requestJson('GET', '/api/machines', { headers: adminHdr })).data.machines;
    const pc = machines.find((m) => m.hostname === 'PC-MP4-C83');
    await requestJson('POST', '/api/agent/remote-status', {
      headers: agHdr,
      body: { rustdesk_installed: true, rustdesk_id: '830001111', unattended_ready: true, password: 'VaultPassword83!' },
    });

    // Inicia sessão e envia quadros JPEG grandes (~40 KB cada) simulando gravação bruta em FRAMES
    const sRes = await requestJson('POST', `/api/machines/${pc.id}/remote-sessions`, {
      headers: adminHdr,
      body: { reason: 'Chamado #8301 — Teste compactação MP4 VFR' },
    });
    assert.equal(sRes.status, 201);
    const sessionUuid = sRes.data.session.session_uuid;

    const makeFakeJpeg = (seedByte, bodyLen = 32768) => {
      const b = Buffer.alloc(bodyLen + 4, seedByte);
      b[0] = 0xff; b[1] = 0xd8; b[2] = 0xff; b[3] = 0xe0;
      b[b.length - 2] = 0xff; b[b.length - 1] = 0xd9;
      return b.toString('base64');
    };

    const chunk1 = await requestJson('POST', `/api/agent/remote-sessions/${sessionUuid}/recording-chunk`, {
      headers: agHdr,
      body: {
        frames: [
          { offset_ms: 0, width: 1280, height: 720, jpeg_base64: makeFakeJpeg(0x41) },
          { offset_ms: 125, width: 1280, height: 720, jpeg_base64: makeFakeJpeg(0x42) },
          { offset_ms: 5125, width: 1280, height: 720, jpeg_base64: makeFakeJpeg(0x43) },
        ],
        window_events: [{ offset_ms: 0, process_name: 'explorer.exe', window_title: 'Área de Trabalho' }],
      },
    });
    assert.equal(chunk1.status, 200);

    // Encerra sessão -> sela imediatamente (<20ms) em READY (sem travar HTTP)
    const endRes = await requestJson('POST', `/api/remote/sessions/${sessionUuid}/end`, { headers: adminHdr });
    assert.equal(endRes.status, 200);

    // 3. CA-211: Falha simulada no transcoder preserva evidência FRAMES íntegra e registra erro diagnóstico
    const failedFin = await repository.finalizeRemoteSessionRecording(sessionUuid, {
      customTranscoder: async () => {
        throw new Error('Simulação erro FFmpeg 8');
      },
    });
    assert.equal(failedFin.status, 'READY');
    assert.equal(failedFin.media_format, 'FRAMES');
    assert.ok(recordingVault.getLastTranscodeError(sessionUuid)?.error.includes('Simulação erro FFmpeg 8'));
    const verifyBeforeRecompress = recordingVault.verifyRecordingIntegrity(sessionUuid, failedFin.sha256_hash);
    assert.equal(verifyBeforeRecompress.valid, true);

    const storageBefore = await repository.getRemoteRecordingStorageSummary();
    assert.equal(storageBefore.uncompacted_frames_count, 1);
    assert.ok(storageBefore.uncompacted_frames_bytes > 90000);

    // 4. CA-212 & CA-213: Worker retroativo recompressPendingFrameRecordings converte FRAMES -> MP4, reduz disco e dispara listener!
    let listenerHit = null;
    const prevListener = repository._recordingTranscodeListener;
    repository.setRecordingTranscodeListener((rec) => {
      listenerHit = rec;
    });
    const fakeCompactMp4 = Buffer.concat([Buffer.from('000000186674797069736f6d', 'hex'), Buffer.alloc(4096, 0x22)]);
    const recompRes = await repository.recompressPendingFrameRecordings({
      limit: 5,
      customTranscoder: async ({ outMp4Path, frames }) => {
        assert.equal(frames.length, 3);
        fs.writeFileSync(outMp4Path, fakeCompactMp4);
      },
    });
    repository.setRecordingTranscodeListener(prevListener);

    assert.equal(recompRes.checked, 1);
    assert.equal(recompRes.converted, 1);
    assert.equal(recompRes.failed, 0);
    assert.ok(recompRes.bytes_saved > 80000, 'Compactação deve liberar >80 KB na redução FRAMES -> MP4');
    assert.ok(listenerHit && listenerHit.media_format === 'MP4');

    const pathsAfter = recordingVault.getSessionPaths(sessionUuid);
    assert.equal(fs.existsSync(pathsAfter.packPath), false, '.prmm.enc bruto deve ser removido após compactação MP4');
    assert.equal(fs.existsSync(pathsAfter.mp4Path), true, '.mp4.enc deve existir após compactação');
    assert.equal(recordingVault.getLastTranscodeError(sessionUuid), null);

    const recAfter = await repository.getRemoteSessionRecordingByUuid(sessionUuid);
    assert.equal(recAfter.media_format, 'MP4');
    assert.ok(recAfter.file_size_bytes < 10000);
    const verifyAfter = recordingVault.verifyRecordingIntegrity(sessionUuid, recAfter.sha256_hash);
    assert.equal(verifyAfter.valid, true);
    assert.equal(verifyAfter.media_format, 'MP4');

    const storageAfter = await repository.getRemoteRecordingStorageSummary();
    assert.equal(storageAfter.uncompacted_frames_count, 0);
    assert.equal(storageAfter.uncompacted_frames_bytes, 0);

    // 5. Fila assíncrona enqueueRecordingMp4Transcode com debounce converte em background sem erro
    const s2Res = await requestJson('POST', `/api/machines/${pc.id}/remote-sessions`, {
      headers: adminHdr,
      body: { reason: 'Chamado #8302 — Teste fila assíncrona' },
    });
    const uuid2 = s2Res.data.session.session_uuid;
    await requestJson('POST', `/api/agent/remote-sessions/${uuid2}/recording-chunk`, {
      headers: agHdr,
      body: {
        frames: [{ offset_ms: 0, width: 1280, height: 720, jpeg_base64: makeFakeJpeg(0x55, 8192) }],
      },
    });
    await repository.sealRemoteSessionRecordingFrames(uuid2);
    repository.enqueueRecordingMp4Transcode(uuid2, {
      delayMs: 30,
      customTranscoder: async ({ outMp4Path }) => {
        fs.writeFileSync(outMp4Path, fakeCompactMp4);
      },
    });
    await new Promise((r) => setTimeout(r, 150));
    await repository._transcodeChain;
    const rec2After = await repository.getRemoteSessionRecordingByUuid(uuid2);
    assert.equal(rec2After.media_format, 'MP4');
  } finally {
    if (prevRecDir === undefined) delete process.env.RECORDINGS_DIR;
    else process.env.RECORDINGS_DIR = prevRecDir;
    try {
      fs.rmSync(tmpRecDir, { recursive: true, force: true });
    } catch {
      // ignore
    }
  }
});

test('43. Ciclo #85 (CA-221 a CA-224): Edição de Unidade persiste sem reversão por ensureMysqlSeedData (utf8mb4_0900_ai_ci) e GET /api/units usa Cache-Control no-store', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };

  // 1. Renomeia Unidade #1 (incluindo letras "a" e "Ã" maiúsculo: "UBS SÃO JOSÉ DE CAMELA")
  const updRes = await requestJson('PUT', '/api/units/1', {
    headers: adminHdr,
    body: {
      name: 'UBS SÃO JOSÉ DE CAMELA',
      code: 'UBS-SJC',
      unit_type: 'USF',
      neighborhood: 'Camela',
      address: 'Rua São José, Centro de Camela',
    },
  });
  assert.equal(updRes.status, 200);
  assert.equal(updRes.data.unit.name, 'UBS SÃO JOSÉ DE CAMELA');
  assert.equal(updRes.data.unit.code, 'UBS-SJC');
  assert.equal(updRes.data.unit.neighborhood, 'Camela');

  // 2. Verifica GET /api/units com header Cache-Control: no-store e nome persistido
  const listRaw = await new Promise((resolve, reject) => {
    const req = {
      method: 'GET',
      url: '/api/units',
      headers: { authorization: adminHdr.Authorization },
      body: {},
      socket: { remoteAddress: '127.0.0.1' },
    };
    const resHeaders = {};
    const res = {
      statusCode: 200,
      headersSent: false,
      writableEnded: false,
      setHeader(k, v) {
        resHeaders[k.toLowerCase()] = v;
      },
      json(payload) {
        this.writableEnded = true;
        this.headersSent = true;
        resolve({ status: this.statusCode, headers: resHeaders, data: payload });
      },
      end(payload) {
        this.writableEnded = true;
        this.headersSent = true;
        resolve({
          status: this.statusCode,
          headers: resHeaders,
          data: payload ? JSON.parse(String(payload)) : {},
        });
      },
    };
    Promise.resolve(app(req, res)).catch(reject);
  });
  assert.equal(listRaw.status, 200);
  assert.equal(listRaw.headers['cache-control'], 'no-store');
  const u1 = listRaw.data.units.find((u) => Number(u.id) === 1);
  assert.equal(u1.name, 'UBS SÃO JOSÉ DE CAMELA');

  // 3. Simula reboot do backend em modo MySQL com banco já povoado (COUNT(*) = 3)
  // Garante que NENHUM SQL "UPDATE health_units SET name" ou "UPDATE sectors SET name" seja disparado!
  const executedSqls = [];
  const prevMode = repository.mode;
  const prevPool = repository.pool;
  try {
    repository.mode = 'mysql';
    repository.pool = {
      async query(sql) {
        const s = String(sql);
        executedSqls.push(s);
        if (s.includes('SELECT COUNT(*) AS cnt FROM health_units')) {
          return [[{ cnt: 3 }]];
        }
        if (s.includes('FROM health_units WHERE TRIM')) {
          return [[]];
        }
        if (s.includes('SELECT * FROM machines')) {
          return [[]];
        }
        return [[]];
      },
      async execute(sql) {
        executedSqls.push(String(sql));
        return [{ affectedRows: 0 }];
      },
    };
    await repository.ensureMysqlSeedData();
  } finally {
    repository.mode = prevMode;
    repository.pool = prevPool;
  }

  const overwroteUnitName = executedSqls.some((s) =>
    /UPDATE\s+health_units\s+SET\s+name\s*=/i.test(s)
  );
  const overwroteSectorName = executedSqls.some((s) =>
    /UPDATE\s+sectors\s+SET\s+name\s*=/i.test(s)
  );
  assert.equal(overwroteUnitName, false, 'ensureMysqlSeedData jamais deve sobrescrever health_units.name no boot');
  assert.equal(overwroteSectorName, false, 'ensureMysqlSeedData jamais deve sobrescrever sectors.name no boot');
});

test('44. Ciclo #86: Inventário de softwares instalados por máquina, delta hash SHA-256 e catálogo consolidado da frota (CA-225 a CA-231)', async () => {
  const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };

  // 1. Provisiona 2 estações em unidades distintas via heartbeat v2.15.0 com lista de softwares
  const swHash1 = 'a'.repeat(64);
  const hb1 = await requestJson('POST', '/api/heartbeat', {
    headers: {
      'X-Agent-Uuid': 'agt-sw-c86-pc01',
      'X-Agent-Token': 'tok-sw-c86-pc01-secret',
      'X-Enrollment-Key': env.agentEnrollmentKey,
    },
    body: {
      agent_uuid: 'agt-sw-c86-pc01',
      agent_version: '2.15.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: {
        hostname: 'PC-RECEPCAO-SW01',
        ip_address: '10.86.1.11',
        os_version: 'Windows 11 Pro',
      },
      metrics: { cpu_usage_pct: 18, ram_usage_pct: 42, disk_usage_pct: 36, temperature_c: 44 },
      software_hash: swHash1,
      installed_software: [
        {
          software_name: 'Google Chrome',
          version: '131.0.6778.140',
          publisher: 'Google LLC',
          install_date: '20261115',
          size_kb: 312400,
          install_scope: 'MACHINE',
        },
        // Duplicata exata deve ser deduplicada
        {
          software_name: 'Google Chrome',
          version: '131.0.6778.140',
          publisher: 'Google LLC',
          install_date: '20261115',
          size_kb: 312400,
          install_scope: 'MACHINE',
        },
        {
          software_name: 'AnyDesk',
          version: '8.0.10',
          publisher: 'AnyDesk Software GmbH',
          install_date: '20261202',
          size_kb: 18400,
          install_scope: 'USER',
        },
        {
          software_name: 'LibreOffice 24.8',
          version: '24.8.3.2',
          publisher: 'The Document Foundation',
          install_date: '20261010',
          size_kb: 645000,
          install_scope: 'MACHINE',
        },
      ],
    },
  });
  assert.equal(hb1.status, 200);
  assert.equal(hb1.data.software_sync_requested, false);
  const pc1Id = hb1.data.machine_id;

  const swHash2 = 'b'.repeat(64);
  const hb2 = await requestJson('POST', '/api/heartbeat', {
    headers: {
      'X-Agent-Uuid': 'agt-sw-c86-pc02',
      'X-Agent-Token': 'tok-sw-c86-pc02-secret',
      'X-Enrollment-Key': env.agentEnrollmentKey,
    },
    body: {
      agent_uuid: 'agt-sw-c86-pc02',
      agent_version: '2.15.0-native-exe',
      unit_id: 2,
      sector_id: 4,
      inventory: {
        hostname: 'PC-FARMACIA-SW02',
        ip_address: '10.86.2.22',
        os_version: 'Windows 10 Pro',
      },
      metrics: { cpu_usage_pct: 12, ram_usage_pct: 38, disk_usage_pct: 51, temperature_c: 41 },
      software_hash: swHash2,
      installed_software: [
        {
          software_name: 'Google Chrome',
          version: '130.0.6723.92',
          publisher: 'Google LLC',
          install_date: '20260920',
          size_kb: 308000,
          install_scope: 'MACHINE',
        },
      ],
    },
  });
  assert.equal(hb2.status, 200);

  // 2. Consulta lista de softwares da Estação 1 (deduplicada = 3 itens, data YYYY-MM-DD)
  const m1Sw = await requestJson('GET', `/api/machines/${pc1Id}/software`, {
    headers: viewerHdr,
  });
  assert.equal(m1Sw.status, 200);
  assert.equal(m1Sw.data.software_count, 3);
  assert.equal(m1Sw.data.items.length, 3);
  const chromeItem = m1Sw.data.items.find((i) => i.software_name === 'Google Chrome');
  assert.ok(chromeItem);
  assert.equal(chromeItem.install_date, '2026-11-15');
  assert.equal(chromeItem.install_scope, 'MACHINE');
  const anydeskItem = m1Sw.data.items.find((i) => i.software_name === 'AnyDesk');
  assert.ok(anydeskItem);
  assert.equal(anydeskItem.install_scope, 'USER');

  // 3. Heartbeat delta (somente software_hash igual, sem installed_software) preserva os 3 itens intactos
  const hbDeltaSame = await requestJson('POST', '/api/heartbeat', {
    headers: {
      'X-Agent-Uuid': 'agt-sw-c86-pc01',
      'X-Agent-Token': 'tok-sw-c86-pc01-secret',
    },
    body: {
      agent_uuid: 'agt-sw-c86-pc01',
      agent_version: '2.15.0-native-exe',
      inventory: { hostname: 'PC-RECEPCAO-SW01', ip_address: '10.86.1.11' },
      metrics: { cpu_usage_pct: 15, ram_usage_pct: 40, disk_usage_pct: 36, temperature_c: 43 },
      software_hash: swHash1,
    },
  });
  assert.equal(hbDeltaSame.status, 200);
  assert.equal(hbDeltaSame.data.software_sync_requested, false);

  const m1SwAfterDelta = await requestJson('GET', `/api/machines/${pc1Id}/software`, {
    headers: viewerHdr,
  });
  assert.equal(m1SwAfterDelta.data.items.length, 3, 'Heartbeat delta com mesmo hash não deve apagar softwares');

  // 4. Auto-cura: se agente enviar apenas um hash desconhecido sem lista, servidor pede software_sync_requested: true
  const hbUnknownHash = await requestJson('POST', '/api/heartbeat', {
    headers: {
      'X-Agent-Uuid': 'agt-sw-c86-pc01',
      'X-Agent-Token': 'tok-sw-c86-pc01-secret',
    },
    body: {
      agent_uuid: 'agt-sw-c86-pc01',
      agent_version: '2.15.0-native-exe',
      inventory: { hostname: 'PC-RECEPCAO-SW01', ip_address: '10.86.1.11' },
      metrics: { cpu_usage_pct: 15, ram_usage_pct: 40, disk_usage_pct: 36, temperature_c: 43 },
      software_hash: 'c'.repeat(64),
    },
  });
  assert.equal(hbUnknownHash.status, 200);
  assert.equal(hbUnknownHash.data.software_sync_requested, true);

  const pendingSyncPoll = await requestJson(
    'GET',
    '/api/agent/pending?agent_uuid=agt-sw-c86-pc01&agent_version=2.15.0-native-exe',
    {
      headers: {
        'X-Agent-Uuid': 'agt-sw-c86-pc01',
        'X-Agent-Token': 'tok-sw-c86-pc01-secret',
      },
    }
  );
  assert.equal(pendingSyncPoll.status, 200);
  assert.equal(pendingSyncPoll.data.software_sync_requested, true);

  // 5. Catálogo consolidado da frota agrupa Google Chrome nas 2 estações com 2 versões distintas
  const fleetSw = await requestJson('GET', '/api/inventory/software', {
    headers: techHdr,
  });
  assert.equal(fleetSw.status, 200);
  assert.ok(fleetSw.data.summary.distinct_titles >= 3);
  const chromeGroup = fleetSw.data.catalog.find(
    (g) => g.software_name === 'Google Chrome' && g.publisher === 'Google LLC'
  );
  assert.ok(chromeGroup, 'Google Chrome deve aparecer agrupado no catálogo da frota');
  assert.equal(chromeGroup.machine_count, 2);
  assert.equal(chromeGroup.versions.length, 2);

  // Filtro por escopo USER retorna apenas AnyDesk
  const userScopeSw = await requestJson('GET', '/api/inventory/software?scope=USER&q=AnyDesk', {
    headers: viewerHdr,
  });
  assert.equal(userScopeSw.status, 200);
  assert.equal(userScopeSw.data.catalog.length, 1);
  assert.equal(userScopeSw.data.catalog[0].software_name, 'AnyDesk');
});

test('45. Ciclo #87: Remoção reversível para Revogados, reativação pelo ADMIN_N2 e exclusão definitiva restrita (CA-232 a CA-237)', async () => {
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };
  const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };

  // 1. Provisiona estação na Unidade 1
  const hb = await requestJson('POST', '/api/heartbeat', {
    headers: {
      'X-Agent-Uuid': 'agt-rev-c87-01',
      'X-Agent-Token': 'tok-rev-c87-01-secret',
      'X-Enrollment-Key': env.agentEnrollmentKey,
    },
    body: {
      agent_uuid: 'agt-rev-c87-01',
      agent_version: '2.15.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: {
        hostname: 'PC-REVOGAR-C87',
        ip_address: '10.87.1.50',
        os_version: 'Windows 11 Pro',
      },
      metrics: { cpu_usage_pct: 20, ram_usage_pct: 40, disk_usage_pct: 30, temperature_c: 42 },
    },
  });
  assert.equal(hb.status, 200);
  const machineId = hb.data.machine_id;

  const unitsBefore = await requestJson('GET', '/api/units', { headers: adminHdr });
  const unit1Before = unitsBefore.data.units.find((u) => Number(u.id) === 1);
  const totalBefore = Number(unit1Before.summary.total);

  // 2. TECH_N1 remove estação (sem ?permanent=true) -> move para Revogados (is_revoked=1, OFFLINE)
  const softDelRes = await requestJson('DELETE', `/api/machines/${machineId}`, {
    headers: techHdr,
  });
  assert.equal(softDelRes.status, 200);
  assert.equal(softDelRes.data.status, 'revoked');
  assert.equal(softDelRes.data.permanent, false);
  assert.equal(Number(softDelRes.data.machine.is_revoked), 1);
  assert.equal(softDelRes.data.machine.health_status, 'OFFLINE');

  // Máquina continua em GET /api/machines com is_revoked=1, mas sai do summary de unidades ativas
  const machinesRes = await requestJson('GET', '/api/machines', { headers: adminHdr });
  const revokedRow = machinesRes.data.machines.find((m) => Number(m.id) === Number(machineId));
  assert.ok(revokedRow, 'Estação removida deve permanecer listável no filtro Revogados');
  assert.equal(Number(revokedRow.is_revoked), 1);

  const unitsAfterRemove = await requestJson('GET', '/api/units', { headers: adminHdr });
  const unit1AfterRemove = unitsAfterRemove.data.units.find((u) => Number(u.id) === 1);
  assert.equal(Number(unit1AfterRemove.summary.total), totalBefore - 1);

  // Auditoria registra MACHINE_REMOVED_TO_REVOKED
  assert.ok(
    repository.auditLogs.some(
      (l) => l.action_type === 'MACHINE_REMOVED_TO_REVOKED' && Number(l.machine_id) === Number(machineId)
    )
  );

  // 3. TECH_N1 e VIEWER NÃO podem executar exclusão definitiva (?permanent=true -> 403)
  const techPerm = await requestJson('DELETE', `/api/machines/${machineId}?permanent=true`, {
    headers: techHdr,
  });
  assert.equal(techPerm.status, 403);

  const viewerPerm = await requestJson('DELETE', `/api/machines/${machineId}?permanent=true`, {
    headers: viewerHdr,
  });
  assert.equal(viewerPerm.status, 403);

  // 4. ADMIN_N2 reativa a estação -> is_revoked=0 e volta para summary da unidade
  const reactivateRes = await requestJson('POST', `/api/machines/${machineId}/revoke`, {
    headers: adminHdr,
    body: { revoked: false, reason: 'Restaurada pelo Admin N2' },
  });
  assert.equal(reactivateRes.status, 200);
  assert.equal(reactivateRes.data.status, 'active');
  assert.equal(Number(reactivateRes.data.machine.is_revoked), 0);

  const unitsAfterReactivate = await requestJson('GET', '/api/units', { headers: adminHdr });
  const unit1AfterReactivate = unitsAfterReactivate.data.units.find((u) => Number(u.id) === 1);
  assert.equal(Number(unit1AfterReactivate.summary.total), totalBefore);

  // 5. ADMIN_N2 exclui definitivamente (?permanent=true) -> 200 e próximo GET retorna 404
  const permDelRes = await requestJson('DELETE', `/api/machines/${machineId}?permanent=true`, {
    headers: adminHdr,
  });
  assert.equal(permDelRes.status, 200);
  assert.equal(permDelRes.data.status, 'deleted');
  assert.equal(permDelRes.data.permanent, true);

  const afterPermDiag = await requestJson('GET', `/api/machines/${machineId}/diagnostics`, {
    headers: adminHdr,
  });
  assert.equal(afterPermDiag.status, 404);
});

test('46. Ciclo #89: Limites configuráveis de criticidade (reavaliação imediata + RBAC), e lista de estações inventariadas em softwares (CA-242 a CA-249)', async () => {
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };

  // 1. Consulta padrões iniciais via GET /api/settings/health-thresholds
  const defRes = await requestJson('GET', '/api/settings/health-thresholds', { headers: techHdr });
  assert.equal(defRes.status, 200);
  assert.equal(defRes.data.thresholds.ram_critical_pct, 95);
  assert.equal(defRes.data.thresholds.ram_warning_pct, 85);

  // 2. Provisiona estação online com 88% de uso de RAM (no padrão 85/95 fica WARNING)
  const hb = await requestJson('POST', '/api/heartbeat', {
    headers: {
      'X-Agent-Uuid': 'agt-thresh-c89-01',
      'X-Agent-Token': 'tok-thresh-c89-01-secret',
      'X-Enrollment-Key': env.agentEnrollmentKey,
    },
    body: {
      agent_uuid: 'agt-thresh-c89-01',
      agent_version: '2.15.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: {
        hostname: 'PC-RAM-88-C89',
        ip_address: '10.89.1.15',
        ram_total_mb: 4096,
        disk_type: 'HDD',
        os_version: 'Windows 10 Pro',
      },
      metrics: { cpu_usage_pct: 25, ram_usage_pct: 88, disk_usage_pct: 40, temperature_c: 45 },
      installed_software: [
        { software_name: 'Zoom Workplace', version: '6.2.0', publisher: 'Zoom Video Communications', install_scope: 'MACHINE' },
      ],
    },
  });
  assert.equal(hb.status, 200);
  assert.equal(hb.data.health_status, 'WARNING');
  const mId = hb.data.machine_id;

  try {
    // 3. TECH_N1 NÃO pode alterar limites (403)
    const techPut = await requestJson('PUT', '/api/settings/health-thresholds', {
      headers: techHdr,
      body: { ...defRes.data.defaults, ram_warning_pct: 75, ram_critical_pct: 85 },
    });
    assert.equal(techPut.status, 403);

    // 4. ADMIN_N2 enviando warning >= critical recebe 400
    const badPut = await requestJson('PUT', '/api/settings/health-thresholds', {
      headers: adminHdr,
      body: { ...defRes.data.defaults, ram_warning_pct: 90, ram_critical_pct: 85 },
    });
    assert.equal(badPut.status, 400);

    // 5. ADMIN_N2 altera limite crítico de RAM para 85% -> reavalia PC-RAM-88-C89 imediatamente para CRITICAL
    const okPut = await requestJson('PUT', '/api/settings/health-thresholds', {
      headers: adminHdr,
      body: { ...defRes.data.defaults, ram_warning_pct: 75, ram_critical_pct: 85 },
    });
    assert.equal(okPut.status, 200);
    assert.equal(okPut.data.thresholds.ram_critical_pct, 85);
    assert.ok(okPut.data.reevaluated_count >= 1);

    const afterDiag = await requestJson('GET', `/api/machines/${mId}/diagnostics`, { headers: adminHdr });
    assert.equal(afterDiag.status, 200);
    assert.equal(afterDiag.data.machine.health_status, 'CRITICAL');
    assert.ok(repository.auditLogs.some((l) => l.action_type === 'HEALTH_THRESHOLDS_UPDATED'));

    // 6. Heartbeat subsequente já aplica o limite salvo (85%) automaticamente
    const hb2 = await requestJson('POST', '/api/heartbeat', {
      headers: {
        'X-Agent-Uuid': 'agt-thresh-c89-01',
        'X-Agent-Token': 'tok-thresh-c89-01-secret',
      },
      body: {
        agent_uuid: 'agt-thresh-c89-01',
        agent_version: '2.15.0-native-exe',
        inventory: { hostname: 'PC-RAM-88-C89', ip_address: '10.89.1.15' },
        metrics: { cpu_usage_pct: 25, ram_usage_pct: 86, disk_usage_pct: 40, temperature_c: 45 },
      },
    });
    assert.equal(hb2.status, 200);
    assert.equal(hb2.data.health_status, 'CRITICAL');

    // 7. GET /api/inventory/software expõe inventoried_machines_list com estações ativas sincronizadas
    const fleetSw = await requestJson('GET', '/api/inventory/software', { headers: techHdr });
    assert.equal(fleetSw.status, 200);
    assert.ok(Array.isArray(fleetSw.data.inventoried_machines_list));
    assert.ok(fleetSw.data.inventoried_machines_list.some((m) => m.hostname === 'PC-RAM-88-C89'));
  } finally {
    await requestJson('PUT', '/api/settings/health-thresholds', {
      headers: adminHdr,
      body: defRes.data.defaults,
    });
  }
});

test('47. Ciclo #91: usuário logado no Windows/AD (heartbeat, troca via polling, logoff e retrocompatibilidade)', async () => {
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };

  // 1. Auto-enroll e primeiro heartbeat já informando login + nome completo do AD
  const agentHdr = {
    'X-Agent-Uuid': 'agt-user-c91-01',
    'X-Agent-Token': 'tok-user-c91-secret',
  };
  const hb1 = await requestJson('POST', '/api/heartbeat', {
    headers: agentHdr,
    body: {
      agent_uuid: 'agt-user-c91-01',
      agent_token: 'tok-user-c91-secret',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.16.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      logged_user: 'IPOJUCA\\vitor.franca',
      logged_user_display: 'Vitor Manoel França',
      inventory: {
        hostname: 'PC-USER-C91',
        ip_address: '10.91.1.25',
      },
      metrics: { cpu_usage_pct: 12, ram_usage_pct: 40, disk_usage_pct: 30, temperature_c: 44 },
    },
  });
  assert.equal(hb1.status, 200);
  const mId = hb1.data.machine_id;

  const afterHb = await requestJson('GET', `/api/machines/${mId}/diagnostics`, { headers: adminHdr });
  assert.equal(afterHb.status, 200);
  assert.equal(afterHb.data.machine.logged_user, 'vitor.franca');
  assert.equal(afterHb.data.machine.logged_user_display, 'Vitor Manoel França');

  // 2. Agente legado (< v2.16) fazendo polling sem cabeçalho de usuário preserva o valor atual
  const pollLegacy = await requestJson('GET', '/api/agent/pending?agent_version=2.15.0-native-exe', {
    headers: agentHdr,
  });
  assert.equal(pollLegacy.status, 200);
  const afterLegacy = await requestJson('GET', `/api/machines/${mId}/diagnostics`, { headers: adminHdr });
  assert.equal(afterLegacy.data.machine.logged_user, 'vitor.franca');

  // 3. Troca de usuário via polling em tempo real (URL-encoded para suportar acentos)
  const pollSwitch = await requestJson('GET', '/api/agent/pending?agent_version=2.16.0-native-exe', {
    headers: {
      ...agentHdr,
      'X-Agent-Logged-User': 'maria.silva',
      'X-Agent-Logged-User-Display': encodeURIComponent('Maria Conceição Silva'),
    },
  });
  assert.equal(pollSwitch.status, 200);
  const afterSwitch = await requestJson('GET', `/api/machines/${mId}/diagnostics`, { headers: adminHdr });
  assert.equal(afterSwitch.data.machine.logged_user, 'maria.silva');
  assert.equal(afterSwitch.data.machine.logged_user_display, 'Maria Conceição Silva');

  // 4. Logoff (logged_user vazio) limpa os campos para null
  const pollLogoff = await requestJson('GET', '/api/agent/pending?agent_version=2.16.0-native-exe&logged_user=', {
    headers: agentHdr,
  });
  assert.equal(pollLogoff.status, 200);
  const afterLogoff = await requestJson('GET', `/api/machines/${mId}/diagnostics`, { headers: adminHdr });
  assert.equal(afterLogoff.data.machine.logged_user, null);
  assert.equal(afterLogoff.data.machine.logged_user_display, null);
});

test('48. Ciclo #92: Desligamento sob demanda (ADMIN_N2), lote seguro, agenda pontual one_time_date e Wake-on-LAN', async () => {
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };

  // Cria 1 estação normal online com usuário ativo, 1 normal online ociosa, 1 Servidor online e 1 PC offline com MAC
  const enroll = async (uuid, token, payload) => {
    const r = await requestJson('POST', '/api/heartbeat', {
      headers: { 'X-Agent-Uuid': uuid, 'X-Agent-Token': token },
      body: {
        agent_uuid: uuid,
        agent_token: token,
        enrollment_key: env.agentEnrollmentKey,
        agent_version: '2.17.0-native-exe',
        unit_id: 1,
        sector_id: 1,
        ...payload,
      },
    });
    assert.equal(r.status, 200);
    return r.data.machine_id;
  };

  const activeUserId = await enroll('agt-c92-active', 'tok-c92-a', {
    logged_user: 'vitor.franca',
    inventory: { hostname: 'PC-C92-ATIVO', ip_address: '10.92.1.10', mac_address: 'AA:BB:CC:92:00:01', chassis_type: 'DESKTOP' },
    metrics: { cpu_usage_pct: 15, ram_usage_pct: 40, disk_usage_pct: 30, idle_seconds: 10 },
  });
  const idlePcId = await enroll('agt-c92-idle', 'tok-c92-b', {
    inventory: { hostname: 'PC-C92-OCIOSO', ip_address: '10.92.1.11', mac_address: 'AA:BB:CC:92:00:02', chassis_type: 'DESKTOP' },
    metrics: { cpu_usage_pct: 5, ram_usage_pct: 30, disk_usage_pct: 30, idle_seconds: 900 },
  });
  const serverId = await enroll('agt-c92-srv', 'tok-c92-s', {
    inventory: { hostname: 'SRV-C92-CORE', ip_address: '10.92.1.12', mac_address: 'AA:BB:CC:92:00:03', chassis_type: 'SERVER' },
    metrics: { cpu_usage_pct: 20, ram_usage_pct: 50, disk_usage_pct: 40, idle_seconds: 900 },
  });
  const offlineTargetId = await enroll('agt-c92-off', 'tok-c92-o', {
    inventory: { hostname: 'PC-C92-OFFLINE', ip_address: '10.92.1.25', mac_address: 'AA:BB:CC:92:00:99', chassis_type: 'DESKTOP' },
    metrics: { cpu_usage_pct: 0, ram_usage_pct: 0, disk_usage_pct: 0 },
  });
  await repository.markMachineOfflineById(offlineTargetId);

  // 1. SHUTDOWN_WORKSTATION restrito a ADMIN_N2 (TECH_N1 recebe 403)
  const techShut = await requestJson('POST', '/api/command', {
    headers: techHdr,
    body: { machine_id: idlePcId, task_code: 'SHUTDOWN_WORKSTATION', parameters: { delay_seconds: 60 }, reason: 'Teste RBAC' },
  });
  assert.equal(techShut.status, 403);

  const adminShut = await requestJson('POST', '/api/command', {
    headers: adminHdr,
    body: { machine_id: idlePcId, task_code: 'SHUTDOWN_WORKSTATION', parameters: { delay_seconds: 60, reason: 'Fim de expediente' } },
  });
  assert.equal(adminShut.status, 202);

  // 2. Desligamento em lote (POST /api/power/bulk-shutdown): exige ADMIN_N2 e motivo; pula SRV e usuário ativo
  const techBulk = await requestJson('POST', '/api/power/bulk-shutdown', {
    headers: techHdr,
    body: { scope_type: 'UNIT', unit_id: 1, reason: 'Manutenção elétrica' },
  });
  assert.equal(techBulk.status, 403);

  const badBulk = await requestJson('POST', '/api/power/bulk-shutdown', {
    headers: adminHdr,
    body: { scope_type: 'UNIT', unit_id: 1, reason: '' },
  });
  assert.equal(badBulk.status, 400);

  const okBulk = await requestJson('POST', '/api/power/bulk-shutdown', {
    headers: adminHdr,
    body: {
      scope_type: 'UNIT',
      unit_id: 1,
      reason: 'Manutenção programada quadro elétrico',
      delay_seconds: 60,
      skip_active_users: true,
      respect_unit_24h: false,
    },
  });
  assert.equal(okBulk.status, 200);
  assert.ok(okBulk.data.dispatched_machines.some((m) => Number(m.id) === Number(idlePcId)));
  assert.equal(okBulk.data.dispatched_machines.some((m) => Number(m.id) === Number(serverId)), false);
  assert.equal(okBulk.data.dispatched_machines.some((m) => Number(m.id) === Number(activeUserId)), false);
  assert.ok(okBulk.data.skipped_reasons.server_protected >= 1);
  assert.ok(okBulk.data.skipped_reasons.active_user >= 1);
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'BULK_SHUTDOWN_DISPATCHED'));

  // 3. Agenda pontual com one_time_date (Migration #27)
  const todayStr = new Date().toISOString().slice(0, 10);
  const schedRes = await requestJson('POST', '/api/power/schedules', {
    headers: adminHdr,
    body: {
      name: 'Ponto Facultativo C92',
      scope_type: 'MACHINE',
      machine_id: idlePcId,
      shutdown_time: '17:00',
      one_time_date: todayStr,
      respect_unit_24h: false,
    },
  });
  assert.equal(schedRes.status, 201);
  assert.equal(schedRes.data.schedule.one_time_date, todayStr);
  const idleMachineObj = await repository.findMachineById(idlePcId);
  const effSched = await repository.getEffectivePowerScheduleForMachine(idleMachineObj);
  assert.equal(effSched.active, true);
  assert.equal(effSched.schedule.one_time_date, todayStr);

  // 4. Wake-on-LAN (POST /api/machines/:id/wake): escolhe sonda online na unidade e enfileira WAKE_ON_LAN
  const wakeRes = await requestJson('POST', `/api/machines/${offlineTargetId}/wake`, {
    headers: techHdr,
  });
  assert.equal(wakeRes.status, 200);
  assert.equal(wakeRes.data.target_mac, 'AA:BB:CC:92:00:99');
  assert.ok(wakeRes.data.probe_machine_id);
  assert.notEqual(Number(wakeRes.data.probe_machine_id), Number(offlineTargetId));
  assert.ok(repository.auditLogs.some((l) => l.action_type === 'WAKE_ON_LAN_DISPATCHED'));

  await requestJson('DELETE', `/api/power/schedules/${schedRes.data.schedule.id}`, { headers: adminHdr });
});

test('49. Ciclo #93: Classificação de alterações (RAM, SSD, IP), alerta patrimonial de redução para Admin e contadores reais', async () => {
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const agentHdr = {
    'X-Agent-Uuid': 'agt-hw-c93-01',
    'X-Agent-Token': 'tok-hw-c93-secret',
  };

  // 1. Auto-enroll com 8 GB RAM + SSD 240 GB + IP 10.93.1.10
  const hb1 = await requestJson('POST', '/api/heartbeat', {
    headers: agentHdr,
    body: {
      agent_uuid: 'agt-hw-c93-01',
      agent_token: 'tok-hw-c93-secret',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.18.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: {
        hostname: 'PC-HW-C93',
        ip_address: '10.93.1.10',
        ram_total_mb: 8192,
        disk_type: 'SSD',
        disk_total_gb: 240,
        serial_number: 'SN-C93-001',
      },
      metrics: { cpu_usage_pct: 12, ram_usage_pct: 30, disk_usage_pct: 25, temperature_c: 42 },
    },
  });
  assert.equal(hb1.status, 200);
  const mId = hb1.data.machine_id;

  // 2. Troca rotineira apenas de IP (DHCP via polling): deve aparecer em NETWORK, NÃO em HARDWARE, e NÃO gerar alerta HARDWARE_CHANGE
  const pollIp = await requestJson(
    'GET',
    '/api/agent/pending?agent_version=2.18.0-native-exe&ip_address=10.93.1.20',
    { headers: agentHdr },
  );
  assert.equal(pollIp.status, 200);
  assert.equal(
    repository.alerts.some((a) => a.machine_id === mId && a.metric_name === 'HARDWARE_CHANGE'),
    false,
  );

  // 3. Redução de Memória RAM (8 GB -> 4 GB): deve gerar alerta CRITICAL HARDWARE_CHANGE, auditoria HARDWARE_CHANGE_DETECTED e direção DOWNGRADE
  const hbRamDrop = await requestJson('POST', '/api/heartbeat', {
    headers: agentHdr,
    body: {
      agent_uuid: 'agt-hw-c93-01',
      agent_version: '2.18.0-native-exe',
      inventory: {
        hostname: 'PC-HW-C93',
        ip_address: '10.93.1.20',
        ram_total_mb: 4096,
        disk_type: 'SSD',
        disk_total_gb: 240,
        serial_number: 'SN-C93-001',
      },
      metrics: { cpu_usage_pct: 15, ram_usage_pct: 48, disk_usage_pct: 25, temperature_c: 43 },
    },
  });
  assert.equal(hbRamDrop.status, 200);

  const hwAlert = repository.alerts.find(
    (a) => a.machine_id === mId && a.metric_name === 'HARDWARE_CHANGE',
  );
  assert.ok(hwAlert, 'Alerta HARDWARE_CHANGE deve ser criado ao reduzir RAM');
  assert.equal(hwAlert.severity, 'CRITICAL');
  assert.ok(hwAlert.message.includes('8 GB'));
  assert.ok(hwAlert.message.includes('4 GB'));
  assert.ok(
    repository.auditLogs.some(
      (l) => l.machine_id === mId && l.action_type === 'HARDWARE_CHANGE_DETECTED',
    ),
  );

  // 4. Consulta segmentada por categoria em GET /api/inventory/changes
  const memChanges = await requestJson(
    'GET',
    `/api/inventory/changes?machine_id=${mId}&category=MEMORY`,
    { headers: adminHdr },
  );
  assert.equal(memChanges.status, 200);
  assert.equal(memChanges.data.changes.length, 1);
  assert.equal(memChanges.data.changes[0].change_category, 'MEMORY');
  assert.equal(memChanges.data.changes[0].direction, 'DOWNGRADE');
  assert.ok(memChanges.data.counts.NETWORK >= 1);
  assert.ok(memChanges.data.counts.MEMORY >= 1);
  assert.ok(memChanges.data.latest_hardware_change_id > 0);
});

test('50. Ciclo #94: Roteamento de sonda por sub-rede /24 e seleção manual do PC sonda na varredura LAN', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };

  // Cria duas estações na mesma unidade (id=1), porém em sub-redes diferentes (10.200.33.x vs 192.168.60.x)
  const hbA = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-sub-a-c94',
      agent_token: 'tok-sub-a-c94',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.19.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: { hostname: 'PC-REDE-A', ip_address: '10.200.33.10', serial_number: 'SN-C94-A' },
      metrics: { cpu_usage_pct: 10, ram_usage_pct: 25, disk_usage_pct: 30, temperature_c: 40 },
    },
  });
  const hbB = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-sub-b-c94',
      agent_token: 'tok-sub-b-c94',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.19.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: { hostname: 'PC-REDE-B', ip_address: '192.168.60.20', serial_number: 'SN-C94-B' },
      metrics: { cpu_usage_pct: 10, ram_usage_pct: 25, disk_usage_pct: 30, temperature_c: 40 },
    },
  });
  assert.equal(hbA.status, 200);
  assert.equal(hbB.status, 200);
  const pcAId = hbA.data.machine_id;
  const pcBId = hbB.data.machine_id;

  // Cadastra uma impressora na sub-rede 192.168.60.x (mesma rede do PC-B) e um switch na 10.200.33.x (mesma rede do PC-A)
  const prtCreate = await requestJson('POST', '/api/network/devices', {
    headers: adminHdr,
    body: {
      unit_id: 1,
      sector_id: 1,
      name: 'Impressora Subrede B',
      device_type: 'PRINTER',
      ip_address: '192.168.60.55',
    },
  });
  const swCreate = await requestJson('POST', '/api/network/devices', {
    headers: adminHdr,
    body: {
      unit_id: 1,
      sector_id: 1,
      name: 'Switch Subrede A',
      device_type: 'SWITCH',
      ip_address: '10.200.33.1',
    },
  });
  assert.equal(prtCreate.status, 201);
  assert.equal(swCreate.status, 201);

  // Varredura explícita direcionada para PC-REDE-B (mesmo PC-REDE-A sendo a sonda padrão pelo menor ID)
  const discRes = await requestJson('POST', '/api/network/units/1/discover', {
    headers: adminHdr,
    body: { probe_machine_id: pcBId },
  });
  assert.equal(discRes.status, 202);
  assert.equal(discRes.data.probe_machine.id, pcBId);

  // Polling de PC-A: recebe apenas o Switch 10.200.33.1 e NÃO rouba a varredura direcionada ao PC-B nem a impressora 192.168.60.55
  const pollA = await requestJson('GET', '/api/agent/pending', {
    headers: { 'X-Agent-Uuid': 'agt-sub-a-c94', 'X-Agent-Token': 'tok-sub-a-c94' },
  });
  assert.equal(pollA.status, 200);
  assert.equal(pollA.data.network_discovery_job, null);
  assert.deepEqual(
    pollA.data.network_probe_jobs.map((d) => d.ip_address),
    ['10.200.33.1'],
  );

  // Polling de PC-B: recebe a impressora 192.168.60.55 e o discovery_job direcionado a ele
  const pollB = await requestJson('GET', '/api/agent/pending', {
    headers: { 'X-Agent-Uuid': 'agt-sub-b-c94', 'X-Agent-Token': 'tok-sub-b-c94' },
  });
  assert.equal(pollB.status, 200);
  assert.equal(pollB.data.network_discovery_job?.target_probe_machine_id, pcBId);
  assert.deepEqual(
    pollB.data.network_probe_jobs.map((d) => d.ip_address),
    ['192.168.60.55'],
  );
  assert.ok(pcAId < pcBId);
});

test('51. Ciclo #96: Proteção anti-OFFLINE por troca de sub-rede do PC sonda e delta real SNMP no relatório', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };

  // Cria PC-MATRIZ na rede 10.200.33.x e PC-FILIAL na rede 192.168.60.x
  const hbMatriz = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-c96-matriz',
      agent_token: 'tok-c96-matriz',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.19.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: { hostname: 'PC-C96-MATRIZ', ip_address: '10.200.33.10', serial_number: 'SN-C96-1' },
      metrics: { cpu_usage_pct: 10, ram_usage_pct: 20, disk_usage_pct: 30, temperature_c: 40 },
    },
  });
  const hbFilial = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-c96-filial',
      agent_token: 'tok-c96-filial',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.19.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: { hostname: 'PC-C96-FILIAL', ip_address: '192.168.60.20', serial_number: 'SN-C96-2' },
      metrics: { cpu_usage_pct: 10, ram_usage_pct: 20, disk_usage_pct: 30, temperature_c: 40 },
    },
  });
  assert.equal(hbMatriz.status, 200);
  assert.equal(hbFilial.status, 200);

  // Cadastra impressora na rede 192.168.60.55
  const prtCreate = await requestJson('POST', '/api/network/devices', {
    headers: adminHdr,
    body: {
      unit_id: 1,
      sector_id: 1,
      name: 'Impressora Subrede 60',
      device_type: 'PRINTER',
      ip_address: '192.168.60.55',
    },
  });
  assert.equal(prtCreate.status, 201);
  const devId = prtCreate.data.device.id;

  // 1. Se o PC em OUTRA sub-rede (10.200.33.10) reportar reachable=false 3 vezes, NÃO pode marcar OFFLINE nem abrir alerta!
  const matrizHdr = { 'X-Agent-Uuid': 'agt-c96-matriz', 'X-Agent-Token': 'tok-c96-matriz' };
  for (let i = 0; i < 3; i += 1) {
    const repWrong = await requestJson('POST', '/api/agent/network-probe-report', {
      headers: matrizHdr,
      body: { reports: [{ device_id: devId, reachable: false, metrics: {} }] },
    });
    assert.equal(repWrong.status, 200);
    assert.equal(repWrong.data.processed, 1);
  }
  const devAfterWrong = repository.networkDevices.find((d) => Number(d.id) === Number(devId));
  assert.equal(devAfterWrong.health_status, 'UNKNOWN');
  assert.equal(devAfterWrong.consecutive_failures, 0);
  assert.ok(String(devAfterWrong.status_reason).includes('192.168.60.0/24'));
  assert.equal(
    repository.networkDeviceAlerts.some((a) => Number(a.device_id) === Number(devId) && a.alert_type === 'OFFLINE'),
    false,
  );

  // 2. Quando a sonda na sub-rede certa (192.168.60.20) reporta dois contadores SNMP (1000 -> 1145), delta real = 145 páginas no relatório!
  const filialHdr = { 'X-Agent-Uuid': 'agt-c96-filial', 'X-Agent-Token': 'tok-c96-filial' };
  await requestJson('POST', '/api/agent/network-probe-report', {
    headers: filialHdr,
    body: {
      reports: [
        {
          device_id: devId,
          reachable: true,
          latency_ms: 4,
          metrics: { snmp_ok: true, page_count: 1000, toners: [{ name: 'Black', level_pct: 80 }] },
        },
      ],
    },
  });
  await requestJson('POST', '/api/agent/network-probe-report', {
    headers: filialHdr,
    body: {
      reports: [
        {
          device_id: devId,
          reachable: true,
          latency_ms: 5,
          metrics: { snmp_ok: true, page_count: 1145, toners: [{ name: 'Black', level_pct: 79 }] },
        },
      ],
    },
  });

  const execRes = await requestJson('GET', '/api/reports/executive?preset=30D&unit_id=1', {
    headers: adminHdr,
  });
  assert.equal(execRes.status, 200);
  assert.equal(execRes.data.printing.total_snmp_pages, 145);
  const prtStat = execRes.data.printing.by_printer.find((p) => Number(p.device_id) === Number(devId));
  assert.ok(prtStat);
  assert.equal(prtStat.snmp_pages_period, 145);
  assert.equal(prtStat.lifetime_pages, 1145);
});

test('52. Ciclo #97: Vinculação automática de impressões via porta Canon/MAC e rota rápida /print-audit', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };

  const hb = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-c97-reg',
      agent_token: 'tok-c97-reg',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.20.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: { hostname: 'DESKTOP-C97', ip_address: '10.200.33.15', serial_number: 'SN-C97-1' },
      metrics: { cpu_usage_pct: 12, ram_usage_pct: 30, disk_usage_pct: 25, temperature_c: 42 },
    },
  });
  assert.equal(hb.status, 200);

  const prtCreate = await requestJson('POST', '/api/network/devices', {
    headers: adminHdr,
    body: {
      unit_id: 1,
      sector_id: 1,
      name: 'iR1643i II REG',
      device_type: 'PRINTER',
      ip_address: '10.200.33.52',
      mac_address: 'DC:C2:C9:5D:5F:DB',
      model: 'Canon iR1643i II',
    },
  });
  assert.equal(prtCreate.status, 201);
  const devId = prtCreate.data.device.id;

  // Envia trabalho vindo de porta Canon CNMFNP_DCC2C95D5FDB (sem IP direto no evento, apenas printer_mac + printer_name)
  const agentHdr = { 'X-Agent-Uuid': 'agt-c97-reg', 'X-Agent-Token': 'tok-c97-reg' };
  const auditPost = await requestJson('POST', '/api/agent/print-audit-report', {
    headers: agentHdr,
    body: {
      jobs: [
        {
          printer_ip: null,
          printer_hostname: null,
          printer_mac: 'DC:C2:C9:5D:5F:DB',
          printer_name: 'Canon iR1643i II',
          user_name: 'ana.regulacao',
          event_record_id: 9971,
          pages: 9,
          status: 'COMPLETED',
        },
      ],
      queue: [],
    },
  });
  assert.equal(auditPost.status, 200);
  assert.equal(auditPost.data.inserted_jobs, 1);

  const fastAudit = await requestJson('GET', `/api/network/devices/${devId}/print-audit?days=7`, {
    headers: adminHdr,
  });
  assert.equal(fastAudit.status, 200);
  assert.equal(fastAudit.data.print_audit.totals.pages_period, 9);
  assert.equal(fastAudit.data.print_audit.totals.jobs_period, 1);
  assert.equal(fastAudit.data.print_audit.by_user[0].user_name, 'ana.regulacao');
});

test('53. Ciclo #98: Perfil DEMO (Teste) — somente visualização, bloqueio de download do agente, telemetria sob demanda, escrita e troca de senha', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };

  // Cria uma máquina real para testar leitura e bloqueio de refresh/comandos
  const hb = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-c98-demo',
      agent_token: 'tok-c98-demo',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.20.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: { hostname: 'DESKTOP-C98', ip_address: '10.200.33.88', serial_number: 'SN-C98-1' },
      metrics: { cpu_usage_pct: 15, ram_usage_pct: 40, disk_usage_pct: 30, temperature_c: 44 },
    },
  });
  assert.equal(hb.status, 200);
  const machineId = hb.data.machine_id;

  // ADMIN_N2 cria conta DEMO
  const createDemo = await requestJson('POST', '/api/users', {
    headers: adminHdr,
    body: {
      name: 'Cliente Demonstração',
      email: 'demo.comercial@ipojuca.local',
      password: 'DemoPass@2026',
      role: 'DEMO',
    },
  });
  assert.equal(createDemo.status, 201);
  assert.equal(createDemo.data.user.role, 'DEMO');

  // Login real como DEMO
  const loginRes = await requestJson('POST', '/api/auth/login', {
    body: { email: 'demo.comercial@ipojuca.local', password: 'DemoPass@2026' },
  });
  assert.equal(loginRes.status, 200);
  assert.equal(loginRes.data.user.role, 'DEMO');
  const demoHdr = { Authorization: `Bearer ${loginRes.data.token}` };

  // Leitura permitida
  const unitsRes = await requestJson('GET', '/api/units', { headers: demoHdr });
  assert.equal(unitsRes.status, 200);
  const machinesRes = await requestJson('GET', '/api/machines', { headers: demoHdr });
  assert.equal(machinesRes.status, 200);

  // Relatórios executivos, exportações e config do servidor remoto BLOQUEADOS (403)
  const execRes = await requestJson('GET', '/api/reports/executive?preset=30D', { headers: demoHdr });
  assert.equal(execRes.status, 403);
  const xlsxRes = await requestJson('GET', '/api/reports/executive/xlsx?preset=30D', { headers: demoHdr });
  assert.equal(xlsxRes.status, 403);
  const auditExpRes = await requestJson('POST', '/api/reports/executive/audit-export', {
    headers: demoHdr,
    body: { format: 'PDF' },
  });
  assert.equal(auditExpRes.status, 403);
  const remoteCfgRes = await requestJson('GET', '/api/remote/config', { headers: demoHdr });
  assert.equal(remoteCfgRes.status, 403);

  // Download do agente BLOQUEADO (403)
  const dlRes = await requestJson('GET', '/api/agent/download', { headers: demoHdr });
  assert.equal(dlRes.status, 403);

  // Telemetria sob demanda, troca de senha e mutações BLOQUEADAS (403)
  const refreshRes = await requestJson('POST', `/api/machines/${machineId}/refresh-telemetry`, { headers: demoHdr });
  assert.equal(refreshRes.status, 403);

  const pwRes = await requestJson('POST', '/api/auth/change-password', {
    headers: demoHdr,
    body: { current_password: 'DemoPass@2026', new_password: 'NovaSenha@2026' },
  });
  assert.equal(pwRes.status, 403);

  const createUnitRes = await requestJson('POST', '/api/units', {
    headers: demoHdr,
    body: { name: 'Unidade Indevida', code: 'INDEV-01', unit_type: 'USF' },
  });
  assert.equal(createUnitRes.status, 403);

  const cmdRes = await requestJson('POST', '/api/command', {
    headers: demoHdr,
    body: { machine_id: machineId, task_code: 'SYNC_TELEMETRY_NOW', params: {} },
  });
  assert.equal(cmdRes.status, 403);

  const createUserRes = await requestJson('POST', '/api/users', {
    headers: demoHdr,
    body: { name: 'Outro User', email: 'outro@ipojuca.local', password: 'Password@123', role: 'ADMIN_N2' },
  });
  assert.equal(createUserRes.status, 403);
});

test('54. Ciclo #99: Isolamento de auditoria entre múltiplas impressoras do mesmo modelo na mesma unidade', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };

  const hb = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-c99-iso',
      agent_token: 'tok-c99-iso',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.20.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: { hostname: 'DESKTOP-HLUI484', ip_address: '10.200.33.10', serial_number: 'SN-C99-1' },
      metrics: { cpu_usage_pct: 10, ram_usage_pct: 25, disk_usage_pct: 20, temperature_c: 40 },
    },
  });
  assert.equal(hb.status, 200);

  // Cadastra 3 impressoras idênticas Canon GX4000 series na mesma unidade (IPs e MACs distintos, sys_name idêntico via SNMP)
  const makePrinter = async (ip, mac) => {
    const res = await requestJson('POST', '/api/network/devices', {
      headers: adminHdr,
      body: {
        unit_id: 1,
        sector_id: 1,
        name: 'GX4000 series',
        device_type: 'PRINTER',
        ip_address: ip,
        mac_address: mac,
        model: 'Canon GX4000 series',
      },
    });
    assert.equal(res.status, 201);
    return res.data.device.id;
  };

  const id82 = await makePrinter('10.200.33.82', 'AA:BB:CC:00:00:82');
  const id190 = await makePrinter('10.200.33.190', 'AA:BB:CC:00:00:90');
  const id242 = await makePrinter('10.200.33.242', 'AA:BB:CC:00:00:42');

  const agentHdr = { 'X-Agent-Uuid': 'agt-c99-iso', 'X-Agent-Token': 'tok-c99-iso' };
  // Sonda preenche o mesmo sys_name ("GX4000 series") nas 3 impressoras do mesmo modelo
  const probeRes = await requestJson('POST', '/api/agent/network-probe-report', {
    headers: agentHdr,
    body: {
      reports: [
        { device_id: id82, reachable: true, latency_ms: 4, metrics: { snmp_ok: true, sys_name: 'GX4000 series' } },
        { device_id: id190, reachable: true, latency_ms: 5, metrics: { snmp_ok: true, sys_name: 'GX4000 series' } },
        { device_id: id242, reachable: true, latency_ms: 6, metrics: { snmp_ok: true, sys_name: 'GX4000 series' } },
      ],
    },
  });
  assert.equal(probeRes.status, 200);

  const postRes = await requestJson('POST', '/api/agent/print-audit-report', {
    headers: agentHdr,
    body: {
      jobs: [
        {
          printer_ip: '10.200.33.82',
          printer_hostname: 'GX4000 series',
          printer_name: 'Canon GX4000 series',
          user_name: 'danilo.oliveira',
          event_record_id: 9901,
          pages: 13,
          status: 'COMPLETED',
        },
        {
          printer_ip: '10.200.33.190',
          printer_hostname: 'GX4000 series',
          printer_name: 'Canon GX4000 series',
          user_name: 'brenda.silva',
          event_record_id: 9902,
          pages: 4,
          status: 'COMPLETED',
        },
        {
          // Trabalho ambíguo sem IP e sem MAC quando há 3 impressoras iguais: não pode atribuir aleatoriamente
          printer_ip: null,
          printer_hostname: 'GX4000 series',
          printer_mac: null,
          printer_name: 'Canon GX4000 series',
          user_name: 'sem.ip.ambiguo',
          event_record_id: 9903,
          pages: 7,
          status: 'COMPLETED',
        },
      ],
      queue: [],
    },
  });
  assert.equal(postRes.status, 200);
  assert.equal(postRes.data.inserted_jobs, 3);

  const audit82 = await requestJson('GET', `/api/network/devices/${id82}/print-audit?days=1`, { headers: adminHdr });
  assert.equal(audit82.status, 200);
  assert.equal(audit82.data.print_audit.totals.pages_period, 13);
  assert.equal(audit82.data.print_audit.totals.jobs_period, 1);
  assert.equal(audit82.data.print_audit.by_user.length, 1);
  assert.equal(audit82.data.print_audit.by_user[0].user_name, 'danilo.oliveira');

  const audit190 = await requestJson('GET', `/api/network/devices/${id190}/print-audit?days=1`, { headers: adminHdr });
  assert.equal(audit190.status, 200);
  assert.equal(audit190.data.print_audit.totals.pages_period, 4);
  assert.equal(audit190.data.print_audit.totals.jobs_period, 1);
  assert.equal(audit190.data.print_audit.by_user.length, 1);
  assert.equal(audit190.data.print_audit.by_user[0].user_name, 'brenda.silva');

  const audit242 = await requestJson('GET', `/api/network/devices/${id242}/print-audit?days=1`, { headers: adminHdr });
  assert.equal(audit242.status, 200);
  assert.equal(audit242.data.print_audit.totals.pages_period, 0);
  assert.equal(audit242.data.print_audit.totals.jobs_period, 0);
  assert.equal(audit242.data.print_audit.by_user.length, 0);
});

test('55. Ciclo #101: Match exato de nome iR1643i II ADM sem colidir com iR1643i II e resolução WSD por IP/MAC', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };

  const hb = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-c101-adm',
      agent_token: 'tok-c101-adm',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.21.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: { hostname: 'DESKTOP-C101', ip_address: '10.200.33.210', serial_number: 'SN-C101-1' },
      metrics: { cpu_usage_pct: 10, ram_usage_pct: 30, disk_usage_pct: 25, temperature_c: 42 },
    },
  });
  assert.equal(hb.status, 200);

  const mk = async (name, ip, mac) => {
    const res = await requestJson('POST', '/api/network/devices', {
      headers: adminHdr,
      body: {
        unit_id: 1,
        sector_id: 1,
        name,
        device_type: 'PRINTER',
        ip_address: ip,
        mac_address: mac,
        model: 'Canon iR1643i II',
      },
    });
    assert.equal(res.status, 201);
    return res.data.device.id;
  };

  const idBase = await mk('iR1643i II', '10.200.33.185', 'DC:C2:C9:5D:5A:2E');
  const idAdm = await mk('iR1643i II ADM', '10.200.33.244', 'DC:C2:C9:5C:0B:08');

  const agentHdr = { 'X-Agent-Uuid': 'agt-c101-adm', 'X-Agent-Token': 'tok-c101-adm' };
  const postRes = await requestJson('POST', '/api/agent/print-audit-report', {
    headers: agentHdr,
    body: {
      jobs: [
        {
          // Sem IP/MAC — deve vencer por match exato de nome ("iR1643i II ADM") sem colidir com "iR1643i II"
          printer_ip: null,
          printer_hostname: null,
          printer_mac: null,
          printer_name: 'iR1643i II ADM',
          user_name: 'vitor.franca',
          event_record_id: 10101,
          pages: 2,
          status: 'COMPLETED',
        },
        {
          // Com IP e MAC reais extraídos de Location + Printer UUID v1 da porta WSD
          printer_ip: '10.200.33.244',
          printer_hostname: null,
          printer_mac: 'DC:C2:C9:5C:0B:08',
          printer_name: 'iR1643i II ADM',
          user_name: 'maria.adm',
          event_record_id: 10102,
          pages: 3,
          status: 'COMPLETED',
        },
      ],
      queue: [],
    },
  });
  assert.equal(postRes.status, 200);
  assert.equal(postRes.data.inserted_jobs, 2);

  const auditAdm = await requestJson('GET', `/api/network/devices/${idAdm}/print-audit?days=1`, { headers: adminHdr });
  assert.equal(auditAdm.status, 200);
  assert.equal(auditAdm.data.print_audit.totals.pages_period, 5);
  assert.equal(auditAdm.data.print_audit.totals.jobs_period, 2);

  const auditBase = await requestJson('GET', `/api/network/devices/${idBase}/print-audit?days=1`, { headers: adminHdr });
  assert.equal(auditBase.status, 200);
  assert.equal(auditBase.data.print_audit.totals.pages_period, 0);
  assert.equal(auditBase.data.print_audit.totals.jobs_period, 0);
});

test('56. Ciclo #102: Tarefa CLEAR_PRINT_QUEUE sem reiniciar Spooler e exclusão de erro da fila DELETE /api/network/print-queue/:id', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };

  // Cria usuário DEMO para validar bloqueio RBAC
  const demoCreate = await requestJson('POST', '/api/users', {
    headers: adminHdr,
    body: { name: 'Demo Fila', email: 'demo.fila@ipojuca.local', password: 'DemoPassword@2026', role: 'DEMO' },
  });
  assert.equal(demoCreate.status, 201);
  const demoHdr = { Authorization: `Bearer ${createJwtToken(demoCreate.data.user)}` };

  const hb = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-c102-q',
      agent_token: 'tok-c102-q',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.22.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: { hostname: 'SMSTIC-PE060D4H', ip_address: '10.200.33.77', serial_number: 'SN-C102-1' },
      metrics: { cpu_usage_pct: 12, ram_usage_pct: 32, disk_usage_pct: 25, temperature_c: 42 },
    },
  });
  assert.equal(hb.status, 200);
  const machineId = hb.data.machine_id;

  const prt = await requestJson('POST', '/api/network/devices', {
    headers: adminHdr,
    body: {
      unit_id: 1,
      sector_id: 1,
      name: 'iR1643i II ADM',
      device_type: 'PRINTER',
      ip_address: '10.200.33.244',
      mac_address: 'DC:C2:C9:5C:0B:08',
      model: 'Canon iR1643i II',
    },
  });
  assert.equal(prt.status, 201);
  const devId = prt.data.device.id;

  // Reporta trabalho em erro na fila
  const agentHdr = { 'X-Agent-Uuid': 'agt-c102-q', 'X-Agent-Token': 'tok-c102-q' };
  const qRes = await requestJson('POST', '/api/agent/print-audit-report', {
    headers: agentHdr,
    body: {
      jobs: [],
      queue: [
        {
          printer_ip: '10.200.33.244',
          printer_name: 'iR1643i II ADM',
          spooler_job_id: 42,
          user_name: 'marilia.martins',
          pages_total: 33,
          pages_printed: 0,
          job_status: 'Erro | Imprimindo',
          is_error: true,
        },
      ],
    },
  });
  assert.equal(qRes.status, 200);
  assert.equal(qRes.data.queue_count, 1);

  const beforeAudit = await requestJson('GET', `/api/network/devices/${devId}/print-audit?days=1`, { headers: adminHdr });
  assert.equal(beforeAudit.status, 200);
  assert.equal(beforeAudit.data.print_audit.live_queue.length, 1);
  const queueEntryId = beforeAudit.data.print_audit.live_queue[0].id;

  // Despacho válido de CLEAR_PRINT_QUEUE (sem reiniciar Spooler)
  const cmdOk = await requestJson('POST', '/api/command', {
    headers: adminHdr,
    body: {
      machine_id: machineId,
      task_code: 'CLEAR_PRINT_QUEUE',
      parameters: { job_id: 42, printer_name: 'iR1643i II ADM' },
    },
  });
  assert.ok([200, 202].includes(cmdOk.status));

  // Bloqueio contra injeção em printer_name e RBAC DEMO
  const cmdBad = await requestJson('POST', '/api/command', {
    headers: adminHdr,
    body: {
      machine_id: machineId,
      task_code: 'CLEAR_PRINT_QUEUE',
      parameters: { job_id: 42, printer_name: 'HP; whoami' },
    },
  });
  assert.equal(cmdBad.status, 400);

  const cmdDemo = await requestJson('POST', '/api/command', {
    headers: demoHdr,
    body: {
      machine_id: machineId,
      task_code: 'CLEAR_PRINT_QUEUE',
      parameters: { job_id: 42 },
    },
  });
  assert.equal(cmdDemo.status, 403);

  const delDemo = await requestJson('DELETE', `/api/network/print-queue/${queueEntryId}`, { headers: demoHdr });
  assert.equal(delDemo.status, 403);

  // Exclusão do erro da fila pelo ADMIN_N2
  const delOk = await requestJson('DELETE', `/api/network/print-queue/${queueEntryId}`, { headers: adminHdr });
  assert.equal(delOk.status, 200);
  assert.equal(delOk.data.deleted_id, queueEntryId);

  const afterAudit = await requestJson('GET', `/api/network/devices/${devId}/print-audit?days=1`, { headers: adminHdr });
  assert.equal(afterAudit.status, 200);
  assert.equal(afterAudit.data.print_audit.live_queue.length, 0);

  const auditLogsRes = await requestJson('GET', '/api/audit-logs?action_type=PRINT_QUEUE_ENTRY_DISMISSED', { headers: adminHdr });
  assert.equal(auditLogsRes.status, 200);
  assert.ok(auditLogsRes.data.logs.some((l) => l.action_type === 'PRINT_QUEUE_ENTRY_DISMISSED'));
});

test('57. Ciclo #104: Cache de hot-path em /api/agent/pending (invalidação imediata + throttle de presença)', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };

  const agentUuid = 'agt-c104-cache-01';
  const agentToken = 'tok-c104-cache-secret';
  const machine = await repository.enrollNewAgentMachine({
    agentUuid,
    agentToken,
    unitId: 1,
    sectorId: 1,
    inventory: { hostname: 'PC-CACHE-104', ip_address: '10.200.104.10' },
  });
  const agentHdr = {
    'x-agent-uuid': agentUuid,
    'x-agent-token': agentToken,
    'x-agent-version': '2.22.0-native-exe',
  };

  // 1. Baseline do pending
  const p1 = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(p1.status, 200);
  const initialPolicyHash = p1.data.policy_hash;
  const initialRemoteHash = p1.data.remote_config_hash;
  const initialPowerHash = p1.data.power_schedule_hash;
  assert.equal(p1.data.remote_rotate_requested, false);
  assert.equal(p1.data.active_remote_recording, null);
  assert.equal(p1.data.messages.length, 0);

  // 2. Criar política altera policy_hash imediatamente
  const polRes = await requestJson('POST', '/api/policies', {
    headers: adminHdr,
    body: {
      name: 'Bloqueio Cache Test',
      scope_type: 'GLOBAL',
      scope_id: null,
      is_enabled: true,
      blocked_domains: ['exemplo-bloqueio.com'],
    },
  });
  assert.ok([200, 201].includes(polRes.status));
  const p2 = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(p2.status, 200);
  assert.notEqual(p2.data.policy_hash, initialPolicyHash);

  // 3. Atualizar config remota altera remote_config_hash imediatamente
  const cfgRes = await requestJson('PUT', '/api/remote/config', {
    headers: adminHdr,
    body: {
      is_enabled: true,
      recording_enabled: true,
      recording_fps: 5,
      server_host: '31.97.86.253',
      relay_host: '31.97.86.253',
      public_key: 'TESTKEY1234567890ABCDEF',
    },
  });
  assert.equal(cfgRes.status, 200);
  const p3 = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(p3.status, 200);
  assert.notEqual(p3.data.remote_config_hash, initialRemoteHash);

  // 4. Registrar status remoto, criar sessão ativa e encerrar com rotação
  await repository.upsertMachineRemoteStatus(machine.id, {
    rustdesk_id: '123456789',
    rustdesk_installed: true,
    unattended_ready: true,
  });
  const sess = await repository.createRemoteSession({
    machineId: machine.id,
    userId: adminUser.id,
    userName: adminUser.name,
    reason: 'Teste cache sessao',
  });
  const p4 = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(p4.status, 200);
  assert.equal(p4.data.active_remote_recording?.session_uuid, sess.session_uuid);

  await repository.endRemoteSession(sess.session_uuid, { rotatePassword: true });
  const p5 = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(p5.status, 200);
  assert.equal(p5.data.active_remote_recording, null);
  assert.equal(p5.data.remote_rotate_requested, true);

  // 5. Agenda de desligamento altera power_schedule_hash imediatamente
  const schedRes = await requestJson('POST', '/api/power/schedules', {
    headers: adminHdr,
    body: {
      name: 'Desligamento Cache 104',
      scope_type: 'GLOBAL',
      shutdown_time: '20:30',
      days_of_week: '1,2,3,4,5',
      is_enabled: true,
    },
  });
  assert.ok([200, 201].includes(schedRes.status));
  const p6 = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(p6.status, 200);
  assert.notEqual(p6.data.power_schedule_hash, initialPowerHash);

  // 6. Mensagem do servidor chega imediatamente e não duplica
  const msgRes = await requestJson('POST', `/api/machines/${machine.id}/messages`, {
    headers: adminHdr,
    body: { message: 'Mensagem teste cache 104' },
  });
  assert.ok([200, 201].includes(msgRes.status));
  const p7 = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(p7.status, 200);
  assert.equal(p7.data.messages.length, 1);
  const p8 = await requestJson('GET', '/api/agent/pending', { headers: agentHdr });
  assert.equal(p8.status, 200);
  assert.equal(p8.data.messages.length, 0);

  // 7. Throttle de presença: incremento < 60s não gera broadcast; cruzar 180s ou trocar IP gera imediatamente
  const t1 = await repository.touchAgentPresence(agentUuid, '2.22.0-native-exe', 10, '10.200.104.10', 12, 'user.a', 'User A', machine);
  assert.ok(t1);
  const t2 = await repository.touchAgentPresence(agentUuid, '2.22.0-native-exe', 30, '10.200.104.10', 13, 'user.a', 'User A', t1);
  assert.equal(t2, null);
  const t3 = await repository.touchAgentPresence(agentUuid, '2.22.0-native-exe', 185, '10.200.104.10', 13, 'user.a', 'User A', t1);
  assert.ok(t3);
  const t4 = await repository.touchAgentPresence(agentUuid, '2.22.0-native-exe', 190, '10.200.104.99', 13, 'user.a', 'User A', t3);
  assert.ok(t4);
  assert.equal(t4.ip_address, '10.200.104.99');
});

test('58. Ciclo #105: Monitoramento autônomo de impressoras SNMP com 1 sonda (Págs hoje, histórico diário, série e bursts)', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };

  // Registra 1 único PC sonda na rede 10.200.33.x (sem agente nos PCs do setor financeiro)
  const hbProbe = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-c105-probe',
      agent_token: 'tok-c105-probe',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.22.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: { hostname: 'DESKTOP-PROBE-105', ip_address: '10.200.33.210', serial_number: 'SN-C105-1' },
      metrics: { cpu_usage_pct: 8, ram_usage_pct: 25, disk_usage_pct: 40, temperature_c: 38 },
    },
  });
  assert.equal(hbProbe.status, 200);
  const probeHdr = { 'X-Agent-Uuid': 'agt-c105-probe', 'X-Agent-Token': 'tok-c105-probe' };

  // Cadastra impressora SNMP do setor financeiro sem nenhum PC com agente imprimindo nela
  const prtCreate = await requestJson('POST', '/api/network/devices', {
    headers: adminHdr,
    body: {
      unit_id: 1,
      sector_id: 1,
      name: 'iR1643i II FIN C105',
      device_type: 'PRINTER',
      ip_address: '10.200.33.194',
      snmp_enabled: true,
    },
  });
  assert.equal(prtCreate.status, 201);
  const devId = prtCreate.data.device.id;

  // Envia 3 sondagens SNMP com evolução do contador: 10000 -> 10018 (+18) -> 10045 (+27)
  for (const pageCount of [10000, 10018, 10045]) {
    const rep = await requestJson('POST', '/api/agent/network-probe-report', {
      headers: probeHdr,
      body: {
        reports: [
          {
            device_id: devId,
            reachable: true,
            latency_ms: 2,
            metrics: { snmp_ok: true, page_count: pageCount, toners: [{ name: 'Black', level_pct: 70 }] },
          },
        ],
      },
    });
    assert.equal(rep.status, 200);
  }

  // 1. Listagem exibe pages_today=45 vindo do SNMP (audited=0)
  const listRes = await requestJson('GET', '/api/network/devices?unit_id=1', { headers: adminHdr });
  assert.equal(listRes.status, 200);
  const listedPrinter = (listRes.data.devices || []).find((d) => Number(d.id) === Number(devId));
  assert.ok(listedPrinter);
  assert.equal(listedPrinter.pages_today, 45);
  assert.equal(listedPrinter.snmp_pages_today, 45);
  assert.equal(listedPrinter.audited_pages_today, 0);

  // 2. Auditoria 1d (Hoje) traz KPIs, série horária somando 45 e 2 bursts (27 e 18)
  const audit1d = await requestJson('GET', `/api/network/devices/${devId}/print-audit?days=1`, {
    headers: adminHdr,
  });
  assert.equal(audit1d.status, 200);
  const pa1 = audit1d.data.print_audit;
  assert.equal(pa1.totals.pages_today, 45);
  assert.equal(pa1.totals.snmp_pages_today, 45);
  assert.equal(pa1.totals.snmp_pages_period, 45);
  assert.equal(pa1.totals.unattributed_pages_period, 45);
  assert.equal(pa1.totals.audited_pages_today, 0);
  assert.equal(pa1.snmp_bursts.length, 2);
  assert.equal(pa1.snmp_bursts[0].delta_pages, 27);
  assert.equal(pa1.snmp_bursts[0].from_count, 10018);
  assert.equal(pa1.snmp_bursts[0].to_count, 10045);
  assert.equal(pa1.snmp_bursts[1].delta_pages, 18);
  assert.equal(pa1.snmp_bursts[1].from_count, 10000);
  assert.equal(pa1.snmp_bursts[1].to_count, 10018);
  const seriesSum1d = pa1.snmp_series.reduce((acc, pt) => acc + Number(pt.pages || 0), 0);
  assert.equal(seriesSum1d, 45);

  // 3. Auditoria 30d mantém histórico diário persistido com a barra de hoje = 45
  const audit30d = await requestJson('GET', `/api/network/devices/${devId}/print-audit?days=30`, {
    headers: adminHdr,
  });
  assert.equal(audit30d.status, 200);
  const pa30 = audit30d.data.print_audit;
  assert.equal(pa30.totals.snmp_pages_period, 45);
  assert.ok(pa30.snmp_series.length === 30);
  assert.equal(pa30.snmp_series[pa30.snmp_series.length - 1].pages, 45);
});

test('59. Ciclo #106: Previsão de toner, troca prematura, custo/franquia em R$ e impressoras coloridas (P&B vs. Cor)', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };

  // 1. Registra sonda na LAN
  const hb = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-c106-probe',
      agent_token: 'tok-c106-probe',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.22.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: { hostname: 'DESKTOP-PROBE-106', ip_address: '10.200.33.210', serial_number: 'SN-C106-1' },
      metrics: { cpu_usage_pct: 5, ram_usage_pct: 20, disk_usage_pct: 30, temperature_c: 36 },
    },
  });
  assert.equal(hb.status, 200);
  const probeHdr = { 'X-Agent-Uuid': 'agt-c106-probe', 'X-Agent-Token': 'tok-c106-probe' };

  // 2. Impressora colorida com tarifas/franquia + Impressora P&B sem tarifas
  const colorCreate = await requestJson('POST', '/api/network/devices', {
    headers: adminHdr,
    body: {
      unit_id: 1,
      sector_id: 1,
      name: 'HP Color M479 C106',
      device_type: 'PRINTER',
      ip_address: '10.200.33.201',
      snmp_enabled: true,
      cost_per_page_mono: 0.10,
      cost_per_page_color: 0.50,
      monthly_franchise_pages: 100,
      monthly_fixed_cost: 120.0,
    },
  });
  assert.equal(colorCreate.status, 201);
  assert.equal(colorCreate.data.device.poll_interval_sec, 300);
  const colorId = colorCreate.data.device.id;

  const monoCreate = await requestJson('POST', '/api/network/devices', {
    headers: adminHdr,
    body: {
      unit_id: 1,
      sector_id: 1,
      name: 'Canon Mono C106',
      device_type: 'PRINTER',
      ip_address: '10.200.33.202',
      snmp_enabled: true,
    },
  });
  assert.equal(monoCreate.status, 201);
  const monoId = monoCreate.data.device.id;

  // 3. Sondagem colorida com CMYK + contadores separados: 5000->5150 (120 mono, 30 cor)
  const sendProbe = async (reports) =>
    requestJson('POST', '/api/agent/network-probe-report', {
      headers: probeHdr,
      body: { reports },
    });

  await sendProbe([
    {
      device_id: colorId,
      reachable: true,
      latency_ms: 3,
      metrics: {
        snmp_ok: true,
        page_count: 5000,
        page_count_mono: 4000,
        page_count_color: 1000,
        toners: [
          { name: 'Black', color: 'black', level_pct: 60 },
          { name: 'Cyan', color: 'cyan', level_pct: 80 },
          { name: 'Magenta', color: 'magenta', level_pct: 75 },
          { name: 'Yellow', color: 'yellow', level_pct: 70 },
        ],
      },
    },
    {
      device_id: monoId,
      reachable: true,
      latency_ms: 2,
      metrics: {
        snmp_ok: true,
        page_count: 9000,
        toners: [{ name: 'Black', color: 'black', level_pct: 8 }],
      },
    },
  ]);

  // Injeta histórico sintético de 10 dias no snapshot da impressora colorida (Black 80% -> 40% em 10d => ~10 dias restantes)
  const nowMs = Date.now();
  repository.networkDeviceSnapshots.push({
    id: repository.nextNetworkSnapshotId++,
    device_id: colorId,
    health_status: 'ONLINE',
    latency_ms: 3,
    min_toner_pct: 80,
    toners_json: [{ name: 'Black', color: 'black', level_pct: 80 }],
    recorded_at: new Date(nowMs - 10 * 86400 * 1000).toISOString(),
  });
  repository.networkPrinterDailyCounters.set(`${colorId}:hist10d`, {
    device_id: colorId,
    unit_id: 1,
    count_date: new Date(nowMs - 10 * 86400 * 1000).toISOString().slice(0, 10),
    first_page_count: 0,
    last_page_count: 0,
    pages_delta: 0,
    first_mono_count: null,
    last_mono_count: null,
    pages_mono_delta: 0,
    first_color_count: null,
    last_color_count: null,
    pages_color_delta: 0,
    last_min_toner_pct: 80,
    last_toners_json: [{ name: 'Black', color: 'black', level_pct: 80 }],
    samples_count: 1,
    updated_at: new Date(nowMs - 10 * 86400 * 1000).toISOString(),
  });

  // 4. Segunda sondagem:
  // - colorId: mono 4120 (+120), color 1030 (+30), Black cai 60->40 (sem troca prematura)
  // - monoId: troca normal 8% -> 100% (NÃO pode disparar TONER_PREMATURE_SWAP)
  await sendProbe([
    {
      device_id: colorId,
      reachable: true,
      latency_ms: 3,
      metrics: {
        snmp_ok: true,
        page_count: 5150,
        page_count_mono: 4120,
        page_count_color: 1030,
        toners: [
          { name: 'Black', color: 'black', level_pct: 40 },
          { name: 'Cyan', color: 'cyan', level_pct: 78 },
          { name: 'Magenta', color: 'magenta', level_pct: 74 },
          { name: 'Yellow', color: 'yellow', level_pct: 69 },
        ],
      },
    },
    {
      device_id: monoId,
      reachable: true,
      latency_ms: 2,
      metrics: {
        snmp_ok: true,
        page_count: 9020,
        toners: [{ name: 'Black', color: 'black', level_pct: 100 }],
      },
    },
  ]);

  assert.equal(
    repository.networkDeviceAlerts.some(
      (a) => Number(a.device_id) === Number(monoId) && a.alert_type === 'TONER_PREMATURE_SWAP' && a.status === 'OPEN'
    ),
    false,
    'Troca normal 8%->100% não deve gerar alerta de troca prematura'
  );

  // 5. Terceira sondagem: troca prematura em colorId (Black 40% -> 100%)
  await sendProbe([
    {
      device_id: colorId,
      reachable: true,
      latency_ms: 3,
      metrics: {
        snmp_ok: true,
        page_count: 5150,
        page_count_mono: 4120,
        page_count_color: 1030,
        toners: [
          { name: 'Black', color: 'black', level_pct: 100 },
          { name: 'Cyan', color: 'cyan', level_pct: 78 },
          { name: 'Magenta', color: 'magenta', level_pct: 74 },
          { name: 'Yellow', color: 'yellow', level_pct: 69 },
        ],
      },
    },
  ]);

  // 6. Quarta sondagem (100% -> 100%): alerta TONER_PREMATURE_SWAP deve PERMANECER OPEN
  await sendProbe([
    {
      device_id: colorId,
      reachable: true,
      latency_ms: 3,
      metrics: {
        snmp_ok: true,
        page_count: 5150,
        page_count_mono: 4120,
        page_count_color: 1030,
        toners: [
          { name: 'Black', color: 'black', level_pct: 100 },
          { name: 'Cyan', color: 'cyan', level_pct: 78 },
          { name: 'Magenta', color: 'magenta', level_pct: 74 },
          { name: 'Yellow', color: 'yellow', level_pct: 69 },
        ],
      },
    },
  ]);
  assert.equal(
    repository.networkDeviceAlerts.some(
      (a) => Number(a.device_id) === Number(colorId) && a.alert_type === 'TONER_PREMATURE_SWAP' && a.status === 'OPEN'
    ),
    true,
    'Troca prematura 40%->100% deve abrir e manter alerta OPEN até revisão do gestor'
  );

  // 7. Valida auditoria 30d: P&B=120, Cor=30, franquia=100 => excesso mono=20 (R$2,00) + cor=30 (R$15,00) + fixo R$120 = R$137,00
  const colorAudit = await requestJson('GET', `/api/network/devices/${colorId}/print-audit?days=30`, {
    headers: adminHdr,
  });
  assert.equal(colorAudit.status, 200);
  const paColor = colorAudit.data.print_audit;
  assert.equal(paColor.totals.snmp_pages_period, 150);
  assert.equal(paColor.totals.snmp_pages_mono_period, 120);
  assert.equal(paColor.totals.snmp_pages_color_period, 30);
  assert.equal(paColor.cost_estimate.configured, true);
  assert.equal(paColor.cost_estimate.excess_pages, 50);
  assert.equal(paColor.cost_estimate.fixed_cost_brl, 120);
  assert.equal(paColor.cost_estimate.variable_cost_brl, 17);
  assert.equal(paColor.cost_estimate.total_cost_brl, 137);

  // Impressora sem tarifa não deve exibir bloco de custo
  const monoAudit = await requestJson('GET', `/api/network/devices/${monoId}/print-audit?days=30`, {
    headers: adminHdr,
  });
  assert.equal(monoAudit.status, 200);
  assert.equal(monoAudit.data.print_audit.totals.snmp_pages_period, 20);
  assert.equal(monoAudit.data.print_audit.cost_estimate.configured, false);

  // 8. Valida detecção automática de impressora colorida + previsão de toner no helper e no relatório executivo
  const listRes = await requestJson('GET', '/api/network/devices?unit_id=1', { headers: adminHdr });
  assert.equal(listRes.status, 200);
  const listedColor = listRes.data.devices.find((d) => Number(d.id) === Number(colorId));
  const listedMono = listRes.data.devices.find((d) => Number(d.id) === Number(monoId));
  assert.equal(listedColor.is_color_printer, true);
  assert.equal(listedMono.is_color_printer, false);

  // Valida computeTonerForecast diretamente (80% -> 40% em 10d => ~10 dias)
  const { computeTonerForecast } = require('../src/services/networkMonitoring');
  const fc = computeTonerForecast(
    [
      { at: new Date(nowMs - 10 * 86400 * 1000).toISOString(), min_toner_pct: 80, toners: [{ name: 'Black', color: 'black', level_pct: 80 }] },
      { at: new Date(nowMs).toISOString(), min_toner_pct: 40, toners: [{ name: 'Black', color: 'black', level_pct: 40 }] },
    ],
    [{ name: 'Black', color: 'black', level_pct: 40 }]
  );
  assert.equal(fc.min_days_remaining, 10);

  const execRes = await requestJson('GET', '/api/reports/executive?preset=30D&unit_id=1', {
    headers: adminHdr,
  });
  assert.equal(execRes.status, 200);
  assert.equal(execRes.data.printing.has_cost_configured, true);
  assert.equal(execRes.data.printing.total_estimated_cost_brl, 137);
  assert.equal(execRes.data.printing.total_snmp_mono_pages, 120);
  assert.equal(execRes.data.printing.total_snmp_color_pages, 30);
});

test('60. Hotfix Ciclo #106.1: createUnit invalida cache units_map antes dos setores e findUnitById faz fallback em miss (MySQL)', async () => {
  repository.resetMemoryStore();
  const prevMode = repository.mode;
  const prevPool = repository.pool;

  const fakeUnits = [{ id: 1, code: 'UNI-1', name: 'Unidade Antiga', unit_type: 'USF', neighborhood: 'Centro', address: 'Ipojuca', is_active: 1 }];
  const fakeSectors = [];
  let nextUnitId = 2;
  let nextSectorId = 10;

  const fakePool = {
    async query(sql) {
      if (/FROM health_units/i.test(sql)) {
        return [fakeUnits.filter((u) => u.is_active === 1)];
      }
      if (/FROM sectors/i.test(sql)) {
        return [fakeSectors.slice()];
      }
      return [[]];
    },
    async execute(sql, params = []) {
      if (/INSERT INTO health_units/i.test(sql)) {
        const row = {
          id: nextUnitId++,
          code: params[0],
          name: params[1],
          unit_type: params[2],
          neighborhood: params[3],
          address: params[4],
          is_active: 1,
        };
        fakeUnits.push(row);
        return [{ insertId: row.id }];
      }
      if (/SELECT \* FROM health_units WHERE id = \?/i.test(sql)) {
        const found = fakeUnits.find((u) => u.id === Number(params[0]) && u.is_active === 1);
        return [found ? [found] : []];
      }
      if (/SELECT \* FROM sectors WHERE unit_id = \?/i.test(sql)) {
        return [fakeSectors.filter((s) => s.unit_id === Number(params[0]))];
      }
      if (/INSERT INTO sectors/i.test(sql)) {
        const row = {
          id: nextSectorId++,
          unit_id: Number(params[0]),
          code: params[1],
          name: params[2],
          room_theme: params[3],
          floor_level: params[4] ?? 1,
          bounds_x: params[5] ?? 0,
          bounds_z: params[6] ?? 0,
          width_3d: params[7] ?? 9,
          depth_3d: params[8] ?? 5,
        };
        fakeSectors.push(row);
        return [{ insertId: row.id }];
      }
      if (/SELECT \* FROM sectors WHERE id = \?/i.test(sql)) {
        const found = fakeSectors.find((s) => s.id === Number(params[0]));
        return [found ? [found] : []];
      }
      return [[]];
    },
  };

  try {
    repository.mode = 'mysql';
    repository.pool = fakePool;

    // 1. Aquece o cache units_map contendo apenas a unidade 1
    const u1 = await repository.findUnitById(1);
    assert.ok(u1);
    assert.equal(u1.id, 1);

    // 2. Cria nova unidade com o cache quente — não pode dar 404 nem deixar sem setores!
    const created = await repository.createUnit({
      name: 'USF Nova Teste 106',
      code: 'USF-T106',
      unitType: 'USF',
      createDefaultSectors: true,
    });
    assert.ok(created);
    assert.equal(created.id, 2);
    assert.ok(fakeSectors.filter((s) => s.unit_id === 2).length >= 4, 'Deve criar os 4 setores padrão da planta');

    // 3. Simula unidade 3 inserida externamente enquanto cache units_map ainda contém só 1 e 2
    fakeUnits.push({ id: 3, code: 'UNI-3', name: 'Unidade Externa', unit_type: 'USF', neighborhood: 'Centro', address: 'Ipojuca', is_active: 1 });
    const u3 = await repository.findUnitById(3);
    assert.ok(u3, 'findUnitById deve fazer fallback pontual no MySQL em cache-miss');
    assert.equal(u3.id, 3);
  } finally {
    repository.mode = prevMode;
    repository.pool = prevPool;
    repository.resetMemoryStore();
  }

  // 4. Valida que POST /api/machines/:id/location grava origem -> destino em MACHINE_RELOCATED
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const hbMove = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-c106-move',
      agent_token: 'tok-c106-move',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.22.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: { hostname: 'PC-MOVE-106', ip_address: '10.200.33.150', serial_number: 'SN-MOVE-106' },
      metrics: { cpu_usage_pct: 10, ram_usage_pct: 20, disk_usage_pct: 30, temperature_c: 35 },
    },
  });
  assert.equal(hbMove.status, 200);
  const mId = hbMove.data.machine_id || repository.machines.find((m) => m.hostname === 'PC-MOVE-106')?.id;
  const srcSector = repository.sectors.find((s) => Number(s.id) === 1);
  const dstSector = repository.sectors.find((s) => Number(s.unit_id) === 1 && Number(s.id) !== 1);
  assert.ok(mId && srcSector && dstSector);

  const moveRes = await requestJson('POST', `/api/machines/${mId}/location`, {
    headers: adminHdr,
    body: { unit_id: 1, sector_id: dstSector.id },
  });
  assert.equal(moveRes.status, 200);
  const relocLog = repository.auditLogs.find(
    (l) => l.action_type === 'MACHINE_RELOCATED' && Number(l.machine_id) === Number(mId)
  );
  assert.ok(relocLog);
  const detailsObj =
    typeof relocLog.details_json === 'string'
      ? JSON.parse(relocLog.details_json)
      : relocLog.details_json;
  assert.equal(detailsObj.from_sector_name, srcSector.name);
  assert.equal(detailsObj.sector_name, dstSector.name);
  assert.ok(detailsObj.from_unit_name && detailsObj.unit_name);
});

test('61. Ciclo #106.3: Bloqueia falsa atribuição por nome genérico "iR1643i II" ou IP/MAC divergente', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };

  const hb = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-c106-3',
      agent_token: 'tok-c106-3',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.22.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: { hostname: 'PC-C106-3', ip_address: '10.200.33.210', serial_number: 'SN-C106-3' },
      metrics: { cpu_usage_pct: 10, ram_usage_pct: 20, disk_usage_pct: 30, temperature_c: 35 },
    },
  });
  assert.equal(hb.status, 200);
  const agentHdr = { 'X-Agent-Uuid': 'agt-c106-3', 'X-Agent-Token': 'tok-c106-3' };

  const mkPrinter = async (name, ip, mac) => {
    const res = await requestJson('POST', '/api/network/devices', {
      headers: adminHdr,
      body: {
        unit_id: 1,
        sector_id: 1,
        name,
        device_type: 'PRINTER',
        ip_address: ip,
        mac_address: mac,
        model: 'Canon iR1643i II',
      },
    });
    assert.equal(res.status, 201);
    return res.data.device.id;
  };

  const idGabinete = await mkPrinter('iR1643i II', '10.200.33.185', 'DC:C2:C9:5D:5A:2E');
  await mkPrinter('iR1643i II ADM', '10.200.33.244', 'DC:C2:C9:5C:0B:08');
  await mkPrinter('iR1643i II FIN', '10.200.33.194', 'DC:C2:C9:5C:0B:09');

  // 1. Jobs ambíguos/divergentes NÃO podem cair na iR1643i II (10.200.33.185)
  const badRes = await requestJson('POST', '/api/agent/print-audit-report', {
    headers: agentHdr,
    body: {
      jobs: [
        {
          printer_ip: null,
          printer_hostname: null,
          printer_mac: null,
          printer_name: 'iR1643i II',
          user_name: 'usuario.errado1',
          event_record_id: 106301,
          pages: 7,
          status: 'COMPLETED',
        },
        {
          printer_ip: '10.200.33.99',
          printer_hostname: null,
          printer_mac: null,
          printer_name: 'iR1643i II',
          user_name: 'usuario.errado2',
          event_record_id: 106302,
          pages: 5,
          status: 'COMPLETED',
        },
      ],
      queue: [],
    },
  });
  assert.equal(badRes.status, 200);

  const auditBefore = await requestJson('GET', `/api/network/devices/${idGabinete}/print-audit?days=1`, {
    headers: adminHdr,
  });
  assert.equal(auditBefore.status, 200);
  assert.equal(auditBefore.data.print_audit.by_user.length, 0);
  assert.equal(auditBefore.data.print_audit.totals.pages_period, 0);

  // 2. Job com IP real 10.200.33.185 DEVE aparecer corretamente
  const okRes = await requestJson('POST', '/api/agent/print-audit-report', {
    headers: agentHdr,
    body: {
      jobs: [
        {
          printer_ip: '10.200.33.185',
          printer_hostname: null,
          printer_mac: 'DC:C2:C9:5D:5A:2E',
          printer_name: 'iR1643i II',
          user_name: 'secretario.ok',
          event_record_id: 106303,
          pages: 4,
          status: 'COMPLETED',
        },
      ],
      queue: [],
    },
  });
  assert.equal(okRes.status, 200);

  const auditAfter = await requestJson('GET', `/api/network/devices/${idGabinete}/print-audit?days=1`, {
    headers: adminHdr,
  });
  assert.equal(auditAfter.status, 200);
  assert.equal(auditAfter.data.print_audit.by_user.length, 1);
  assert.equal(auditAfter.data.print_audit.by_user[0].user_name, 'secretario.ok');
  assert.equal(auditAfter.data.print_audit.totals.pages_period, 4);
});

test('62. Filtro por Setor no Relatório de Impressões e Relatórios Executivos (unit_id+sector_id e sector_id isolado)', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };

  // Garante dois setores distintos na unidade 1
  const sec1 = repository.sectors.find((s) => Number(s.unit_id) === 1);
  assert.ok(sec1, 'Unidade 1 deve possuir ao menos um setor inicial');
  const sec2Res = await requestJson('POST', '/api/units/1/sectors', {
    headers: adminHdr,
    body: { name: 'Faturamento Teste', code: 'FAT-TST' },
  });
  assert.equal(sec2Res.status, 201);
  const sec2 = sec2Res.data.sector;
  assert.ok(sec2 && Number(sec2.id) !== Number(sec1.id));

  // Registra uma estação sonda na unidade 1
  const hb = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-c106-4-sec',
      agent_token: 'tok-c106-4-sec',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.22.0-native-exe',
      unit_id: 1,
      sector_id: sec1.id,
      inventory: { hostname: 'PC-SEC-FILTER', ip_address: '10.200.44.10', serial_number: 'SN-SEC-FILTER' },
      metrics: { cpu_usage_pct: 12, ram_usage_pct: 25, disk_usage_pct: 30, temperature_c: 36 },
    },
  });
  assert.equal(hb.status, 200);
  const agentHdr = { 'X-Agent-Uuid': 'agt-c106-4-sec', 'X-Agent-Token': 'tok-c106-4-sec' };

  const mkPrinter = async (name, sectorId, ip, mac) => {
    const res = await requestJson('POST', '/api/network/devices', {
      headers: adminHdr,
      body: {
        unit_id: 1,
        sector_id: sectorId,
        name,
        device_type: 'PRINTER',
        ip_address: ip,
        mac_address: mac,
      },
    });
    assert.equal(res.status, 201);
    return res.data.device.id;
  };

  const p1Id = await mkPrinter('Impressora Setor 1', sec1.id, '10.200.44.51', 'AA:BB:CC:DD:44:01');
  const p2Id = await mkPrinter('Impressora Setor 2', sec2.id, '10.200.44.52', 'AA:BB:CC:DD:44:02');
  await mkPrinter('Impressora Sem SNMP S1', sec1.id, '10.200.44.53', 'AA:BB:CC:DD:44:03');

  // Registra deltas SNMP distintos para cada impressora (Impressora Sem SNMP S1 fica sem coleta SNMP)
  const probe1 = await requestJson('POST', '/api/agent/network-probe-report', {
    headers: agentHdr,
    body: {
      reports: [
        { device_id: p1Id, reachable: true, latency_ms: 4, metrics: { page_count: 100 } },
        { device_id: p2Id, reachable: true, latency_ms: 4, metrics: { page_count: 200 } },
      ],
    },
  });
  assert.equal(probe1.status, 200);
  const probe2 = await requestJson('POST', '/api/agent/network-probe-report', {
    headers: agentHdr,
    body: {
      reports: [
        { device_id: p1Id, reachable: true, latency_ms: 4, metrics: { page_count: 112 } }, // +12 SNMP
        { device_id: p2Id, reachable: true, latency_ms: 4, metrics: { page_count: 235 } }, // +35 SNMP
      ],
    },
  });
  assert.equal(probe2.status, 200);

  // Registra jobs de impressão atribuídos a cada impressora
  const jobRes = await requestJson('POST', '/api/agent/print-audit-report', {
    headers: agentHdr,
    body: {
      jobs: [
        {
          printer_ip: '10.200.44.51',
          printer_name: 'Impressora Setor 1',
          user_name: 'user.setor1',
          event_record_id: 206201,
          pages: 9,
          status: 'COMPLETED',
        },
        {
          printer_ip: '10.200.44.53',
          printer_name: 'Impressora Sem SNMP S1',
          user_name: 'user.setor1',
          event_record_id: 206203,
          pages: 6,
          status: 'COMPLETED',
        },
        {
          printer_ip: '10.200.44.52',
          printer_name: 'Impressora Setor 2',
          user_name: 'user.setor2',
          event_record_id: 206202,
          pages: 21,
          status: 'COMPLETED',
        },
      ],
      queue: [],
    },
  });
  assert.equal(jobRes.status, 200);

  // 1. Filtra por unit_id + sector_id (Setor 1) — consolidado = max(12,9) + max(0,6) = 18 sem dupla contagem
  const r1 = await requestJson('GET', `/api/reports/executive?unit_id=1&sector_id=${sec1.id}`, {
    headers: adminHdr,
  });
  assert.equal(r1.status, 200);
  assert.equal(r1.data.filters.sector_id, Number(sec1.id));
  assert.ok(r1.data.filters.scope_label.includes(sec1.name));
  assert.equal(r1.data.printing.total_pages, 15);
  assert.equal(r1.data.printing.total_snmp_pages, 12);
  assert.equal(r1.data.printing.total_consolidated_pages, 18);
  assert.equal(r1.data.printing.unidentified_pages, 3);
  assert.equal(r1.data.printing.month_to_date.consolidated_pages, 18);
  assert.equal(r1.data.printing.by_printer.length, 2);
  assert.equal(r1.data.printing.by_printer[0].name, 'Impressora Setor 1');
  assert.equal(r1.data.printing.by_printer[0].consolidated_pages, 12);
  assert.equal(r1.data.printing.by_printer[0].source_mode, 'SNMP_AND_AGENT');
  assert.equal(r1.data.printing.by_printer[0].sector_name, sec1.name);
  assert.equal(r1.data.printing.by_printer[1].name, 'Impressora Sem SNMP S1');
  assert.equal(r1.data.printing.by_printer[1].consolidated_pages, 6);
  assert.equal(r1.data.printing.by_printer[1].source_mode, 'AGENT');
  assert.deepEqual(
    r1.data.printing.by_user.map((u) => u.user_name),
    ['user.setor1']
  );

  // 1b. Preset 7D e TODAY continuam trazendo month_to_date consolidado desde o dia 01
  const r7d = await requestJson('GET', `/api/reports/executive?preset=7D&unit_id=1&sector_id=${sec1.id}`, {
    headers: adminHdr,
  });
  assert.equal(r7d.status, 200);
  assert.equal(r7d.data.printing.total_consolidated_pages, 18);
  assert.equal(r7d.data.printing.month_to_date.consolidated_pages, 18);
  const rToday = await requestJson('GET', `/api/reports/executive?preset=TODAY&unit_id=1&sector_id=${sec1.id}`, {
    headers: adminHdr,
  });
  assert.equal(rToday.status, 200);
  assert.equal(rToday.data.printing.month_to_date.consolidated_pages, 18);

  // 2. Filtra apenas por sector_id (Setor 2, sem unit_id explícito)
  const r2 = await requestJson('GET', `/api/reports/executive?sector_id=${sec2.id}`, {
    headers: adminHdr,
  });
  assert.equal(r2.status, 200);
  assert.equal(r2.data.filters.unit_id, 1);
  assert.equal(r2.data.filters.sector_id, Number(sec2.id));
  assert.ok(r2.data.filters.scope_label.includes('Faturamento Teste'));
  assert.equal(r2.data.printing.total_pages, 21);
  assert.equal(r2.data.printing.total_snmp_pages, 35);
  assert.equal(r2.data.printing.total_consolidated_pages, 35);
  assert.equal(r2.data.printing.month_to_date.consolidated_pages, 35);
  assert.equal(r2.data.printing.by_printer.length, 1);
  assert.equal(r2.data.printing.by_printer[0].name, 'Impressora Setor 2');
  assert.equal(r2.data.printing.by_printer[0].sector_name, 'Faturamento Teste');
  assert.deepEqual(
    r2.data.printing.by_user.map((u) => u.user_name),
    ['user.setor2']
  );
});

test('63. Etapa 1 (@security Ciclo #107): Hardening Nginx, requireRole sem type confusion, bloqueio DEMO remoto (REST+Socket) e headers Express', async () => {
  repository.resetMemoryStore();
  const fsMod = require('fs');
  const pathMod = require('path');
  const httpMod = require('http');
  const appMod = require('../src/app');
  const socketHubMod = require('../src/realtime/socketHub');
  const { requireRole } = require('../src/middlewares/auth');

  // 1. SEC-02: requireRole("ADMIN_N2") não pode sofrer type confusion / substring match
  const guard = requireRole('ADMIN_N2');
  const runGuard = (role) => {
    let calledNext = false;
    let statusCode = 200;
    const req = { user: { id: 99, role } };
    const res = {
      status(c) {
        statusCode = c;
        return this;
      },
      json() {
        return this;
      },
    };
    guard(req, res, () => {
      calledNext = true;
    });
    return { calledNext, statusCode };
  };
  assert.deepEqual(runGuard(''), { calledNext: false, statusCode: 403 });
  assert.deepEqual(runGuard('ADMIN'), { calledNext: false, statusCode: 403 });
  assert.deepEqual(runGuard(null), { calledNext: false, statusCode: 403 });
  assert.deepEqual(runGuard('ADMIN_N2'), { calledNext: true, statusCode: 200 });

  // 2. SEC-03: DEMO recebe 403 em /remote/sessions e /machines/:id/remote-status; VIEWER continua 200
  const hb = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-sec63-demo',
      agent_token: 'tok-sec63-demo',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.22.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: { hostname: 'PC-SEC63', ip_address: '10.200.55.10', serial_number: 'SN-SEC63' },
      metrics: { cpu_usage_pct: 10, ram_usage_pct: 20, disk_usage_pct: 30, temperature_c: 35 },
    },
  });
  assert.equal(hb.status, 200);
  const machineId = hb.data.machine_id;

  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };

  const demoCreated = await requestJson('POST', '/api/users', {
    headers: adminHdr,
    body: {
      name: 'Demo Sec63',
      email: 'demo.sec63@ipojuca.local',
      password: 'DemoPass@2026',
      role: 'DEMO',
    },
  });
  assert.equal(demoCreated.status, 201);
  const demoHdr = { Authorization: `Bearer ${createJwtToken(demoCreated.data.user)}` };

  assert.equal(
    (await requestJson('GET', '/api/remote/sessions', { headers: demoHdr })).status,
    403
  );
  assert.equal(
    (await requestJson('GET', `/api/machines/${machineId}/remote-status`, { headers: demoHdr })).status,
    403
  );
  assert.equal(
    (await requestJson('GET', '/api/remote/sessions', { headers: viewerHdr })).status,
    200
  );
  assert.equal(
    (await requestJson('GET', `/api/machines/${machineId}/remote-status`, { headers: viewerHdr })).status,
    200
  );

  // 3. SEC-03: Socket.io restringe eventos remote:* para ADMIN_N2/TECH_N1/VIEWER (sem role:DEMO)
  const roomsTargeted = [];
  let emittedEvent = null;
  let globalEmitted = false;
  const origIo = socketHubMod.io;
  const chainTarget = {
    to(room) {
      roomsTargeted.push(room);
      return chainTarget;
    },
    emit(evt) {
      emittedEvent = evt;
    },
  };
  socketHubMod.io = {
    of() {
      return {
        to(room) {
          roomsTargeted.push(room);
          return chainTarget;
        },
        emit() {
          globalEmitted = true;
        },
      };
    },
  };
  try {
    socketHubMod.broadcastToDashboard('remote:config_updated', { enabled: true });
    assert.equal(globalEmitted, false);
    assert.equal(emittedEvent, 'remote:config_updated');
    assert.deepEqual(roomsTargeted, ['role:ADMIN_N2', 'role:TECH_N1', 'role:VIEWER']);
    assert.ok(!roomsTargeted.includes('role:DEMO'));
  } finally {
    socketHubMod.io = origIo;
  }

  // 4. SEC-04: Headers Express reais (sem x-powered-by e com x-permitted-cross-domain-policies: none)
  const srv = httpMod.createServer(appMod);
  await new Promise((resolve) => srv.listen(0, '127.0.0.1', resolve));
  try {
    const { port } = srv.address();
    const res = await fetch(`http://127.0.0.1:${port}/api/health`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('x-powered-by'), null);
    assert.equal(res.headers.get('x-permitted-cross-domain-policies'), 'none');
  } finally {
    await new Promise((resolve) => srv.close(resolve));
  }

  // 5. SEC-01: Validação estática do nginx.conf (server_tokens off + CSP em /index.html e /assets/)
  const nginxPath = pathMod.join(__dirname, '../../frontend/nginx.conf');
  const nginxConf = fsMod.readFileSync(nginxPath, 'utf8');
  assert.match(nginxConf, /server_tokens\s+off;/);
  const indexBlock = nginxConf.match(/location\s*=\s*\/index\.html\s*\{[\s\S]*?\}/);
  assert.ok(indexBlock, 'Bloco location = /index.html deve existir');
  assert.match(indexBlock[0], /Content-Security-Policy/);
  assert.match(indexBlock[0], /X-Frame-Options\s+"DENY"/);
  const assetsBlock = nginxConf.match(/location\s+\/assets\/\s*\{[\s\S]*?\}/);
  assert.ok(assetsBlock, 'Bloco location /assets/ deve existir');
  assert.match(assetsBlock[0], /Content-Security-Policy/);
});

test('64. Impressoras coloridas: eleição de sonda mais nova, códigos C/M/Y/K e preservação de níveis CMYK', async () => {
  const netMonMod = require('../src/services/networkMonitoring');

  // 1. resolveUnitProbeMachine deve eleger agente mais recente (2.22.0) mesmo com ID maior
  const probeRes = netMonMod.resolveUnitProbeMachine([
    { id: 10, hostname: 'PC-ANTIGO', ip_address: '10.200.1.10', agent_version: '2.15.0-native-exe', health_status: 'NORMAL', is_revoked: 0 },
    { id: 25, hostname: 'PC-NOVO', ip_address: '10.200.1.25', agent_version: '2.22.0-native-exe', health_status: 'NORMAL', is_revoked: 0 },
  ]);
  assert.equal(probeRes.machine?.id, 25, 'Deve priorizar agente mais atualizado (2.22.0 > 2.15.0)');

  // 2. Códigos HP/Epson (Toner C/M/Y/K) são reconhecidos como CMYK e detected_color_printer = true
  const baseDevice = {
    id: 901,
    name: 'HP Color Recepção',
    device_type: 'PRINTER',
    ip_address: '10.200.1.88',
    toner_warn_pct: 15,
    toner_crit_pct: 5,
    is_color_printer: null,
    consecutive_failures: 0,
    maintenance_mode: 0,
    metrics_json: '{}',
  };
  const firstEval = netMonMod.evaluateNetworkDeviceProbe(baseDevice, {
    reachable: true,
    latency_ms: 4,
    metrics: {
      snmp_ok: true,
      page_count: 1200,
      toners: [
        { name: 'Toner K', color: 'K', level_pct: 80 },
        { name: 'Toner C', color: 'C', level_pct: 65 },
        { name: 'Toner M', color: 'M', level_pct: 50 },
        { name: 'Toner Y', color: 'Y', level_pct: 40 },
      ],
    },
  });
  assert.equal(firstEval.metrics.detected_color_printer, true);
  assert.equal(firstEval.metrics.toners_stale, false);
  assert.deepEqual(
    firstEval.metrics.toners.map((t) => t.color),
    ['black', 'cyan', 'magenta', 'yellow']
  );

  // 3. Se sondagem seguinte vier offline ou sem toners, preserva os 4 níveis CMYK anteriores (toners_stale = true)
  const devWithCache = {
    ...baseDevice,
    last_online_at: '2026-12-29T12:00:00.000Z',
    metrics_json: JSON.stringify(firstEval.metrics),
  };
  const offlineEval = netMonMod.evaluateNetworkDeviceProbe(devWithCache, {
    reachable: false,
    metrics: { snmp_ok: false, toners: [] },
  });
  assert.equal(offlineEval.metrics.toners.length, 4, 'Não deve apagar os níveis CMYK ao ficar offline');
  assert.equal(offlineEval.metrics.toners_stale, true);
  assert.equal(offlineEval.metrics.min_toner_pct, 40);
  assert.equal(offlineEval.metrics.page_count, 1200);
  assert.equal(offlineEval.metrics.detected_color_printer, true);

  const emptyOnlineEval = netMonMod.evaluateNetworkDeviceProbe(devWithCache, {
    reachable: true,
    latency_ms: 6,
    metrics: { snmp_ok: true, toners: [{ name: 'Toner C', color: 'C', level_pct: null }] },
  });
  assert.equal(emptyOnlineEval.metrics.toners.length, 4, 'Não deve sobrescrever percentuais válidos com null');
  assert.equal(emptyOnlineEval.metrics.toners_stale, true);

  // 4. sanitizeNetworkDevice resolve is_color_printer=true em modo AUTO mesmo sem flag prévia
  const sanitized = netMonMod.sanitizeNetworkDevice({
    id: 902,
    unit_id: 1,
    device_type: 'PRINTER',
    is_color_printer: null,
    metrics_json: JSON.stringify({
      toners: [
        { name: 'Toner K', level_pct: 90 },
        { name: 'Toner C', level_pct: 70 },
      ],
    }),
  });
  assert.equal(sanitized.is_color_printer_mode, 'AUTO');
  assert.equal(sanitized.is_color_printer, true);

  // 5. Part-numbers Kyocera (TK-5232C/M/Y/K + Waste Toner Box) mesmo com color='black' legado no banco
  const kyocera = netMonMod.sanitizeNetworkDevice({
    id: 903,
    unit_id: 1,
    device_type: 'PRINTER',
    model: 'ECOSYS P5021cdn',
    is_color_printer: null,
    metrics_json: JSON.stringify({
      toners: [
        { name: 'TK-5232C', color: 'black', level_pct: 64 },
        { name: 'TK-5232M', color: 'black', level_pct: 58 },
        { name: 'TK-5232Y', color: 'black', level_pct: 56 },
        { name: 'TK-5232K', color: 'black', level_pct: 43 },
        { name: 'Waste Toner Box', color: 'black', level_pct: null, supply_status: 'OK' },
      ],
    }),
  });
  assert.equal(kyocera.is_color_printer, true);
  assert.deepEqual(
    kyocera.metrics.toners.map((t) => t.color),
    ['cyan', 'magenta', 'yellow', 'black', 'drum']
  );

  // 6. Garante que part-number HP mono CF280XC NÃO dá falso positivo como colorida
  const hpMono = netMonMod.sanitizeNetworkDevice({
    id: 904,
    unit_id: 1,
    device_type: 'PRINTER',
    model: 'HP LaserJet Pro M401',
    is_color_printer: null,
    metrics_json: JSON.stringify({
      toners: [{ name: 'Black Cartridge HP CF280XC', color: 'black', level_pct: 72 }],
    }),
  });
  assert.equal(hpMono.is_color_printer, false);
  assert.equal(hpMono.metrics.toners[0].color, 'black');
});

test('65. Supressão persistente de erros da fila de impressão (auto-limpeza e remoção em lote)', async () => {
  repository.resetMemoryStore();
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };

  const hb = await requestJson('POST', '/api/heartbeat', {
    body: {
      agent_uuid: 'agt-c108-q',
      agent_token: 'tok-c108-q',
      enrollment_key: env.agentEnrollmentKey,
      agent_version: '2.22.0-native-exe',
      unit_id: 1,
      sector_id: 1,
      inventory: { hostname: 'PC-COMPRAS-01', ip_address: '10.200.33.55', serial_number: 'SN-C108-1' },
      metrics: { cpu_usage_pct: 10, ram_usage_pct: 25, disk_usage_pct: 20, temperature_c: 40 },
    },
  });
  assert.equal(hb.status, 200);
  const agentHdr = { 'X-Agent-Uuid': 'agt-c108-q', 'X-Agent-Token': 'tok-c108-q' };

  const prt = await requestJson('POST', '/api/network/devices', {
    headers: adminHdr,
    body: {
      unit_id: 1,
      sector_id: 1,
      name: 'ECOSYS M3540idn',
      device_type: 'PRINTER',
      ip_address: '10.200.33.100',
    },
  });
  assert.equal(prt.status, 201);
  const prtId = prt.data.device.id;

  // 1. Agente envia 1 item travado (job 77)
  await requestJson('POST', '/api/agent/print-audit-report', {
    headers: agentHdr,
    body: {
      jobs: [],
      queue: [
        { printer_ip: '10.200.33.100', spooler_job_id: 77, user_name: 'wanessa.silva', pages_total: 2, job_status: 'Erro | Imprimindo', is_error: true },
      ],
    },
  });
  let det = await requestJson('GET', `/api/network/devices/${prtId}/print-audit?days=7`, { headers: adminHdr });
  assert.equal(det.data.print_audit.live_queue.length, 1);
  const qId = det.data.print_audit.live_queue[0].id;

  // 2. Usuário clica na lixeira -> exclui
  const del = await requestJson('DELETE', `/api/network/print-queue/${qId}`, { headers: adminHdr });
  assert.equal(del.status, 200);

  // 3. Agente reenvia o MESMO job travado (77) -> DEVE continuar suprimido
  const repSame = await requestJson('POST', '/api/agent/print-audit-report', {
    headers: agentHdr,
    body: {
      jobs: [],
      queue: [
        { printer_ip: '10.200.33.100', spooler_job_id: 77, user_name: 'wanessa.silva', pages_total: 2, job_status: 'Erro | Imprimindo', is_error: true },
      ],
    },
  });
  assert.equal(repSame.data.queue_count, 0, 'Job excluído não deve voltar enquanto continuar preso no Spooler');

  // 4. Agente envia fila vazia (saiu do Spooler) -> auto-limpa supressão; novo job 77 volta a aparecer
  await requestJson('POST', '/api/agent/print-audit-report', { headers: agentHdr, body: { jobs: [], queue: [] } });
  const repNew = await requestJson('POST', '/api/agent/print-audit-report', {
    headers: agentHdr,
    body: {
      jobs: [],
      queue: [
        { printer_ip: '10.200.33.100', spooler_job_id: 77, user_name: 'novo.usuario', pages_total: 1, job_status: 'Imprimindo', is_error: false },
        { printer_ip: '10.200.33.100', spooler_job_id: 88, user_name: 'outro.usuario', pages_total: 1, job_status: 'Erro', is_error: true },
      ],
    },
  });
  assert.equal(repNew.data.queue_count, 2);

  // 5. Limpeza em lote via DELETE /api/network/devices/:id/print-queue remove os 2 e suprime no reenvio
  const delAll = await requestJson('DELETE', `/api/network/devices/${prtId}/print-queue`, { headers: adminHdr });
  assert.equal(delAll.status, 200);
  assert.equal(delAll.data.removed_count, 2);
  const repAfterAll = await requestJson('POST', '/api/agent/print-audit-report', {
    headers: agentHdr,
    body: {
      jobs: [],
      queue: [
        { printer_ip: '10.200.33.100', spooler_job_id: 77, user_name: 'novo.usuario', pages_total: 1, job_status: 'Imprimindo', is_error: false },
        { printer_ip: '10.200.33.100', spooler_job_id: 88, user_name: 'outro.usuario', pages_total: 1, job_status: 'Erro', is_error: true },
      ],
    },
  });
  assert.equal(repAfterAll.data.queue_count, 0);

  // 6. Blindagem contra nome com prefixo do fabricante ("Canon iR1643i II") sem IP/MAC quando há 2+ impressoras iguais
  const prtIr1 = await requestJson('POST', '/api/network/devices', {
    headers: adminHdr,
    body: { unit_id: 1, sector_id: 1, name: 'iR1643i II', model: 'iR1643i II', device_type: 'PRINTER', ip_address: '10.200.33.185' },
  });
  await requestJson('POST', '/api/network/devices', {
    headers: adminHdr,
    body: { unit_id: 1, sector_id: 1, name: 'iR1643i II ADM', model: 'iR1643i II', device_type: 'PRINTER', ip_address: '10.200.33.186' },
  });
  const ir1Id = prtIr1.data.device.id;

  await requestJson('POST', '/api/agent/print-audit-report', {
    headers: agentHdr,
    body: {
      jobs: [
        { printer_name: 'Canon iR1643i II', user_name: 'claudia.barreto', event_record_id: 9901, pages: 10, status: 'COMPLETED' },
        { printer_ip: '10.200.33.185', printer_name: 'Canon iR1643i II', user_name: 'real.user', event_record_id: 9902, pages: 3, status: 'COMPLETED' },
      ],
      queue: [],
    },
  });
  const ir1Audit = await requestJson('GET', `/api/network/devices/${ir1Id}/print-audit?days=30`, { headers: adminHdr });
  assert.equal(ir1Audit.data.print_audit.totals.pages_period, 3, 'Somente impressão com IP confirmado deve entrar em 10.200.33.185');

  // 7. DELETE /api/network/devices/:id/print-jobs exige ADMIN_N2 e limpa apenas o histórico auditado
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };
  const forbidClear = await requestJson('DELETE', `/api/network/devices/${ir1Id}/print-jobs`, { headers: techHdr });
  assert.equal(forbidClear.status, 403);

  const okClear = await requestJson('DELETE', `/api/network/devices/${ir1Id}/print-jobs`, { headers: adminHdr });
  assert.equal(okClear.status, 200);
  assert.equal(okClear.data.removed_count, 1);

  const ir1AfterClear = await requestJson('GET', `/api/network/devices/${ir1Id}/print-audit?days=30`, { headers: adminHdr });
  assert.equal(ir1AfterClear.data.print_audit.totals.pages_period, 0);
});

test('66. Contadores SNMP diários: protege pages_delta contra sondagem sem page_count (min_toner_pct apenas)', async () => {
  const fsMod = require('fs');
  const pathMod = require('path');
  repository.resetMemoryStore();

  const fixedTs = new Date('2026-12-29T14:00:00-03:00');
  const dateKey = '2026-12-29';

  // Cenário 1: pageCount=561 + toner=100%, depois pageCount=null + toner=100% -> delta DEVE ficar 0
  await repository.upsertPrinterDailyCounter(701, 1, { pageCount: 561, minTonerPct: 100 }, fixedTs);
  await repository.upsertPrinterDailyCounter(701, 1, { pageCount: null, minTonerPct: 100 }, new Date(fixedTs.getTime() + 60000));
  const row1 = repository.networkPrinterDailyCounters.get(`701:${dateKey}`);
  assert.ok(row1);
  assert.equal(row1.first_page_count, 561);
  assert.equal(row1.last_page_count, 561);
  assert.equal(row1.pages_delta, 0, 'Sondagem sem page_count nunca deve inflar pages_delta para 561');

  // Cenário 2: pageCount=null + toner=100%, depois pageCount=561 + toner=100% -> first/last=561, delta=0
  await repository.upsertPrinterDailyCounter(702, 1, { pageCount: null, minTonerPct: 100 }, fixedTs);
  await repository.upsertPrinterDailyCounter(702, 1, { pageCount: 561, minTonerPct: 100 }, new Date(fixedTs.getTime() + 60000));
  const row2 = repository.networkPrinterDailyCounters.get(`702:${dateKey}`);
  assert.ok(row2);
  assert.equal(row2.first_page_count, 561);
  assert.equal(row2.last_page_count, 561);
  assert.equal(row2.pages_delta, 0, 'Primeira leitura real após sondagem só de toner não deve gerar delta falso');

  // Cenário 3: validação estática do SQL MySQL em repository.js garantindo guarda WHEN VALUES(last_page_count) > 0
  const repoSrc = fsMod.readFileSync(pathMod.join(__dirname, '../src/database/repository.js'), 'utf8');
  assert.match(
    repoSrc,
    /pages_delta\s*=\s*CASE[\s\S]{0,120}WHEN VALUES\(last_page_count\) > 0 AND first_page_count > 0/
  );
  assert.match(
    repoSrc,
    /UPDATE network_printer_daily_counters SET first_page_count = last_page_count, pages_delta = 0 WHERE first_page_count = 0 AND last_page_count > 0/
  );
});

test('67. Resolução manual de alertas (fim da auto-resolução), RBAC e supressão de inatividade por 24h', async () => {
  repository.resetMemoryStore();
  const m = await enrollTestMachine();
  const agentHdr = {
    'X-Agent-Uuid': 'agt-usf-nso-rec01',
    'X-Agent-Token': 'tok-usf-nso-rec01-secret',
  };
  const adminUser = repository.users.find((u) => u.role === 'ADMIN_N2');
  const techUser = repository.users.find((u) => u.role === 'TECH_N1');
  const viewerUser = repository.users.find((u) => u.role === 'VIEWER');
  const demoUser = repository.users.find((u) => u.role === 'DEMO');
  const adminHdr = { Authorization: `Bearer ${createJwtToken(adminUser)}` };
  const techHdr = { Authorization: `Bearer ${createJwtToken(techUser)}` };
  const viewerHdr = { Authorization: `Bearer ${createJwtToken(viewerUser)}` };
  const demoHdr = demoUser ? { Authorization: `Bearer ${createJwtToken(demoUser)}` } : null;

  // 1. Dispara alerta crítico de CPU
  const critHb = await requestJson('POST', '/api/heartbeat', {
    headers: agentHdr,
    body: {
      agent_version: '2.22.0-native-exe',
      inventory: { hostname: 'USF-NSO-REC01', ip_address: '10.14.1.11' },
      metrics: { cpu_usage_pct: 99, ram_usage_pct: 30, disk_usage_pct: 40, uptime_seconds: 600, spooler_running: true },
    },
  });
  assert.equal(critHb.status, 200);
  const createdAlert = repository.alerts.find((a) => Number(a.machine_id) === Number(m.id));
  assert.ok(createdAlert);
  assert.equal(createdAlert.status, 'OPEN');

  // 2. Volta ao NORMAL mas o alerta NÃO some sozinho
  const normHb = await requestJson('POST', '/api/heartbeat', {
    headers: agentHdr,
    body: {
      agent_version: '2.22.0-native-exe',
      inventory: { hostname: 'USF-NSO-REC01', ip_address: '10.14.1.11' },
      metrics: { cpu_usage_pct: 12, ram_usage_pct: 30, disk_usage_pct: 40, uptime_seconds: 660, spooler_running: true },
    },
  });
  assert.equal(normHb.status, 200);
  assert.equal(normHb.data.health_status, 'NORMAL');
  assert.equal(createdAlert.status, 'OPEN', 'Heartbeat NORMAL não deve auto-resolver alerta');

  // 3. RBAC: VIEWER/DEMO não podem confirmar resolução
  const forbidViewer = await requestJson('POST', `/api/alerts/${createdAlert.id}/resolve`, { headers: viewerHdr });
  assert.equal(forbidViewer.status, 403);
  if (demoHdr) {
    const forbidDemo = await requestJson('POST', `/api/alerts/${createdAlert.id}/resolve`, { headers: demoHdr });
    assert.equal(forbidDemo.status, 403);
  }
  const forbidGroup = await requestJson('POST', '/api/alerts/resolve-group', {
    headers: viewerHdr,
    body: { machine_id: m.id },
  });
  assert.equal(forbidGroup.status, 403);

  // 4. TECH_N1 confirma resolução individual
  const okSingle = await requestJson('POST', `/api/alerts/${createdAlert.id}/resolve`, { headers: techHdr });
  assert.equal(okSingle.status, 200);
  assert.equal(okSingle.data.alert.status, 'RESOLVED');

  // 5. resolve-group resolve múltiplos alertas abertos + ack de inatividade
  await repository.findOrCreateActiveAlert({ machineId: m.id, severity: 'WARNING', metricName: 'RAM_USAGE_PCT', message: 'RAM alta' });
  await repository.findOrCreateActiveAlert({ machineId: m.id, severity: 'CRITICAL', metricName: 'DISK_USAGE_PCT', message: 'Disco cheio' });
  const okGroup = await requestJson('POST', '/api/alerts/resolve-group', {
    headers: adminHdr,
    body: { machine_id: m.id, include_inactivity_ack: true },
  });
  assert.equal(okGroup.status, 200);
  assert.equal(okGroup.data.resolved_count, 3, '2 abertos + 1 ack de inatividade');
  assert.equal(repository.alerts.filter((a) => Number(a.machine_id) === Number(m.id) && a.status !== 'RESOLVED').length, 0);

  // 6. Resolução manual de alerta de rede via /api/network/alerts/:id/resolve
  const netDev = await requestJson('POST', '/api/network/devices', {
    headers: adminHdr,
    body: { unit_id: 1, sector_id: 4, name: 'Switch Core', device_type: 'SWITCH', ip_address: '10.14.1.250' },
  });
  assert.equal(netDev.status, 201, `createNetworkDevice falhou: ${JSON.stringify(netDev.data)}`);
  const devObj = await repository.findNetworkDeviceByIdRaw(netDev.data.device.id);
  assert.ok(devObj, 'Switch Core deve existir no repositório');
  const netAlert = await repository.upsertOpenNetworkAlert(devObj, {
    alert_type: 'OFFLINE',
    severity: 'CRITICAL',
    message: 'Switch fora do ar',
  });
  const forbidNet = await requestJson('POST', `/api/network/alerts/${netAlert.alert.id}/resolve`, { headers: viewerHdr });
  assert.equal(forbidNet.status, 403);
  const okNet = await requestJson('POST', `/api/network/alerts/${netAlert.alert.id}/resolve`, { headers: techHdr });
  assert.equal(okNet.status, 200);
  assert.equal(okNet.data.alert.status, 'RESOLVED');
});
