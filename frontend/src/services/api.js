import { io } from 'socket.io-client';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

async function request(path, { method = 'GET', token, body, headers = {} } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Falha na requisição (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const rmmApi = {
  login(email, password) {
    return request('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    });
  },
  getMe(token) {
    return request('/api/auth/me', { token });
  },
  logout(token) {
    if (!token) return Promise.resolve();
    return request('/api/auth/logout', { method: 'POST', token }).catch(() => {});
  },
  changePassword(token, { currentPassword, newPassword }) {
    return request('/api/auth/change-password', {
      method: 'POST',
      token,
      body: {
        current_password: currentPassword,
        new_password: newPassword,
      },
    });
  },
  getUsers(token) {
    return request('/api/users', { token });
  },
  createUser(token, { name, email, password, role }) {
    return request('/api/users', {
      method: 'POST',
      token,
      body: { name, email, password, role },
    });
  },
  updateUser(token, userId, payload) {
    return request(`/api/users/${userId}`, {
      method: 'PUT',
      token,
      body: payload,
    });
  },
  deleteUser(token, userId) {
    return request(`/api/users/${userId}`, {
      method: 'DELETE',
      token,
    });
  },
  getAuditLogs(
    token,
    {
      category = 'ALL',
      q = '',
      machineId = null,
      userId = null,
      actorEmail = '',
      dateFrom = '',
      dateTo = '',
      limit = 100,
      offset = 0,
    } = {}
  ) {
    const params = new URLSearchParams();
    if (category && category !== 'ALL') params.set('category', String(category));
    if (q && String(q).trim()) params.set('q', String(q).trim());
    if (machineId) params.set('machine_id', String(machineId));
    if (userId) params.set('user_id', String(userId));
    if (actorEmail && String(actorEmail).trim()) params.set('actor_email', String(actorEmail).trim());
    if (dateFrom && String(dateFrom).trim()) params.set('date_from', String(dateFrom).trim());
    if (dateTo && String(dateTo).trim()) params.set('date_to', String(dateTo).trim());
    if (limit) params.set('limit', String(limit));
    if (offset > 0) params.set('offset', String(offset));
    const qs = params.toString();
    return request(`/api/audit-logs${qs ? `?${qs}` : ''}`, { token });
  },
  getAuditActors(token) {
    return request('/api/audit-logs/actors', { token });
  },
  verifyAuditChain(token) {
    return request('/api/audit-logs/verify-chain', { method: 'POST', token });
  },
  async exportAuditLogsCsv(
    token,
    { category = 'ALL', q = '', machineId = null, userId = null, actorEmail = '', dateFrom = '', dateTo = '' } = {}
  ) {
    const params = new URLSearchParams();
    if (category && category !== 'ALL') params.set('category', String(category));
    if (q && String(q).trim()) params.set('q', String(q).trim());
    if (machineId) params.set('machine_id', String(machineId));
    if (userId) params.set('user_id', String(userId));
    if (actorEmail && String(actorEmail).trim()) params.set('actor_email', String(actorEmail).trim());
    if (dateFrom && String(dateFrom).trim()) params.set('date_from', String(dateFrom).trim());
    if (dateTo && String(dateTo).trim()) params.set('date_to', String(dateTo).trim());
    const qs = params.toString();
    const res = await fetch(`${API_BASE}/api/audit-logs/export${qs ? `?${qs}` : ''}`, {
      method: 'GET',
      cache: 'no-store',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const err = new Error(data.error || `Falha ao exportar trilha (${res.status})`);
      err.status = res.status;
      throw err;
    }
    const blob = await res.blob();
    const disp = res.headers.get('Content-Disposition') || '';
    const match = /filename="?([^"]+)"?/i.exec(disp);
    const filename = match ? match[1] : `pulso-rmm-auditoria-forense-${new Date().toISOString().slice(0, 10)}.csv`;
    const sha256 = res.headers.get('X-Export-SHA256') || '';
    return { blob, filename, sha256 };
  },
  auditReportPrint(token, payload) {
    return request('/api/audit-logs/audit-report-print', { method: 'POST', token, body: payload });
  },
  getInventoryChanges(token, { machineId, category, limit = 200 } = {}) {
    const params = new URLSearchParams();
    if (machineId) params.set('machine_id', machineId);
    if (category && category !== 'ALL') params.set('category', category);
    if (limit) params.set('limit', limit);
    const qs = params.toString();
    return request(`/api/inventory/changes${qs ? `?${qs}` : ''}`, { token });
  },
  getMachineSoftware(token, machineId) {
    return request(`/api/machines/${machineId}/software`, { token });
  },
  getFleetSoftware(token, { unitId = null, sectorId = null, scope = null, q = '' } = {}) {
    const params = new URLSearchParams();
    if (unitId && unitId !== 'ALL') params.set('unit_id', String(unitId));
    if (sectorId && sectorId !== 'ALL') params.set('sector_id', String(sectorId));
    if (scope && scope !== 'ALL') params.set('scope', String(scope));
    if (q && String(q).trim()) params.set('q', String(q).trim());
    const qs = params.toString();
    return request(`/api/inventory/software${qs ? `?${qs}` : ''}`, { token });
  },
  async downloadAgentInstaller(token) {
    const res = await fetch(`${API_BASE}/api/agent/download`, {
      method: 'GET',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const err = new Error(data.error || `Falha ao baixar instalador (${res.status})`);
      err.status = res.status;
      throw err;
    }
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'IpojucaRMM-Setup.exe';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => window.URL.revokeObjectURL(url), 4000);
  },
  revokeMachine(token, machineId, revoked = true, reason = '') {
    return request(`/api/machines/${machineId}/revoke`, {
      method: 'POST',
      token,
      body: { revoked, reason },
    });
  },
  getUnits(token) {
    return request('/api/units', { token });
  },
  createUnit(token, payload) {
    return request('/api/units', {
      method: 'POST',
      token,
      body: payload,
    });
  },
  updateUnit(token, unitId, payload) {
    return request(`/api/units/${unitId}`, {
      method: 'PUT',
      token,
      body: payload,
    });
  },
  applyCorporateTemplate(token, unitId) {
    return request(`/api/units/${unitId}/apply-corporate-template`, {
      method: 'POST',
      token,
    });
  },
  reorganizeUnitLayout(token, unitId, { floorLevel = null } = {}) {
    return request(`/api/units/${unitId}/reorganize-layout`, {
      method: 'POST',
      token,
      body: floorLevel ? { floor_level: Number(floorLevel) } : {},
    });
  },
  deleteUnit(token, unitId, payload = {}) {
    const params = new URLSearchParams();
    if (payload.target_unit_id) params.set('target_unit_id', payload.target_unit_id);
    if (payload.target_sector_id) params.set('target_sector_id', payload.target_sector_id);
    const qs = params.toString();
    return request(`/api/units/${unitId}${qs ? `?${qs}` : ''}`, {
      method: 'DELETE',
      token,
      body: payload,
    });
  },
  createSector(token, unitId, payload) {
    return request(`/api/units/${unitId}/sectors`, {
      method: 'POST',
      token,
      body: payload,
    });
  },
  updateSector(token, sectorId, payload) {
    return request(`/api/sectors/${sectorId}`, {
      method: 'PUT',
      token,
      body: payload,
    });
  },
  deleteSector(token, sectorId, payload = {}) {
    const params = new URLSearchParams();
    if (payload.target_sector_id) params.set('target_sector_id', payload.target_sector_id);
    const qs = params.toString();
    return request(`/api/sectors/${sectorId}${qs ? `?${qs}` : ''}`, {
      method: 'DELETE',
      token,
      body: payload,
    });
  },
  getMachines(token, { unitId, status } = {}) {
    const params = new URLSearchParams();
    if (unitId) params.set('unit_id', unitId);
    if (status) params.set('status', status);
    const qs = params.toString();
    return request(`/api/machines${qs ? `?${qs}` : ''}`, { token });
  },
  getMachineDiagnostics(token, machineId) {
    return request(`/api/machines/${machineId}/diagnostics`, { token });
  },
  refreshMachineTelemetryNow(token, machineId) {
    return request(`/api/machines/${machineId}/refresh-telemetry`, {
      method: 'POST',
      token,
    });
  },
  deleteMachine(token, machineId, { permanent = false } = {}) {
    return request(`/api/machines/${machineId}${permanent ? '?permanent=true' : ''}`, {
      method: 'DELETE',
      token,
    });
  },
  getAgentVersionInfo() {
    return request('/api/agent/version');
  },
  updateMachineAgent(token, machineId) {
    return request(`/api/machines/${machineId}/update-agent`, {
      method: 'POST',
      token,
    });
  },
  updateAllAgents(token) {
    return request('/api/agent/update-all', {
      method: 'POST',
      token,
    });
  },
  getMessagesInbox(token, { filter, unitId, neighborhood, q, sort, limit } = {}) {
    const params = new URLSearchParams();
    if (filter && filter !== 'ALL') params.set('filter', filter);
    if (unitId) params.set('unit_id', String(unitId));
    if (neighborhood) params.set('neighborhood', neighborhood);
    if (q) params.set('q', q);
    if (sort) params.set('sort', sort);
    if (limit) params.set('limit', String(limit));
    const qs = params.toString();
    return request(`/api/messages/inbox${qs ? `?${qs}` : ''}`, { token });
  },
  getMachineMessages(token, machineId) {
    return request(`/api/machines/${machineId}/messages`, { token });
  },
  sendMachineMessage(token, machineId, message) {
    return request(`/api/machines/${machineId}/messages`, {
      method: 'POST',
      token,
      body: { message },
    });
  },
  ackMachineMessages(token, machineId) {
    return request(`/api/machines/${machineId}/messages/ack`, {
      method: 'POST',
      token,
    });
  },
  updateMachineLocation(token, machineId, { unitId, sectorId }) {
    return request(`/api/machines/${machineId}/location`, {
      method: 'POST',
      token,
      body: { unit_id: unitId, sector_id: sectorId },
    });
  },
  getTaskCatalog(token) {
    return request('/api/catalog/tasks', { token });
  },
  getApprovedPrinters(token, unitId, machineId) {
    const params = new URLSearchParams();
    if (unitId) params.set('unit_id', unitId);
    if (machineId) params.set('machine_id', machineId);
    const query = params.toString() ? `?${params.toString()}` : '';
    return request(`/api/printers${query}`, { token });
  },
  dispatchAuthorizedTask(token, { machineId, taskCode, parameters, reason }) {
    return request('/api/command', {
      method: 'POST',
      token,
      body: {
        machine_id: machineId,
        task_code: taskCode,
        parameters,
        reason,
      },
    });
  },
  getAlerts(token) {
    return request('/api/alerts', { token });
  },
  resolveAlert(token, alertId) {
    return request(`/api/alerts/${encodeURIComponent(alertId)}/resolve`, {
      method: 'POST',
      token,
    });
  },
  resolveAlertGroup(token, payload) {
    return request('/api/alerts/resolve-group', {
      method: 'POST',
      token,
      body: payload,
    });
  },
  getPolicyCatalog(token) {
    return request('/api/policies/catalog', { token });
  },
  createPolicyCategory(token, payload) {
    return request('/api/policies/categories', {
      method: 'POST',
      token,
      body: payload,
    });
  },
  updatePolicyCategory(token, categoryKey, payload) {
    return request(`/api/policies/categories/${encodeURIComponent(categoryKey)}`, {
      method: 'PUT',
      token,
      body: payload,
    });
  },
  resetPolicyCategory(token, categoryKey) {
    return request(`/api/policies/categories/${encodeURIComponent(categoryKey)}/reset`, {
      method: 'POST',
      token,
    });
  },
  deletePolicyCategory(token, categoryKey) {
    return request(`/api/policies/categories/${encodeURIComponent(categoryKey)}`, {
      method: 'DELETE',
      token,
    });
  },
  getPolicies(token) {
    return request('/api/policies', { token });
  },
  createPolicy(token, payload) {
    return request('/api/policies', {
      method: 'POST',
      token,
      body: payload,
    });
  },
  updatePolicy(token, policyId, payload) {
    return request(`/api/policies/${policyId}`, {
      method: 'PUT',
      token,
      body: payload,
    });
  },
  deletePolicy(token, policyId) {
    return request(`/api/policies/${policyId}`, {
      method: 'DELETE',
      token,
    });
  },
  getMachineEffectivePolicy(token, machineId) {
    return request(`/api/machines/${machineId}/effective-policy`, { token });
  },
  getRemoteConfig(token) {
    return request('/api/remote/config', { token });
  },
  updateRemoteConfig(token, payload) {
    return request('/api/remote/config', {
      method: 'PUT',
      token,
      body: payload,
    });
  },
  async downloadTechnicianSetupScript(token) {
    const res = await fetch(`${API_BASE}/api/remote/technician-setup-script`, {
      method: 'GET',
      cache: 'no-store',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const err = new Error(data.error || `Falha ao baixar script (${res.status})`);
      err.status = res.status;
      throw err;
    }
    const text = await res.text();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pulso-remote-setup.cmd';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
    return { filename: 'pulso-remote-setup.cmd', size: text.length };
  },
  getRemoteSessions(token, { machineId, limit = 40 } = {}) {
    const params = new URLSearchParams();
    if (machineId) params.set('machine_id', String(machineId));
    if (limit) params.set('limit', String(limit));
    const qs = params.toString();
    return request(`/api/remote/sessions${qs ? `?${qs}` : ''}`, { token });
  },
  getMachineRemoteStatus(token, machineId) {
    return request(`/api/machines/${machineId}/remote-status`, { token });
  },
  startRemoteSession(token, machineId, { reason = '' } = {}) {
    return request(`/api/machines/${machineId}/remote-sessions`, {
      method: 'POST',
      token,
      body: { reason },
    });
  },
  endRemoteSession(token, sessionUuid) {
    return request(`/api/remote/sessions/${encodeURIComponent(sessionUuid)}/end`, {
      method: 'POST',
      token,
    });
  },
  // Ciclo #78 / #83: Gravação Auditável de Sessões Remotas (PAM / LGPD + Compactação MP4 VFR)
  getRemoteRecordingStorage(token) {
    return request('/api/remote/recordings/storage', { token });
  },
  recompressRemoteRecordings(token, { limit = 10 } = {}) {
    return request('/api/remote/recordings/recompress', {
      method: 'POST',
      token,
      body: { limit },
    });
  },
  getRemoteSessionRecording(token, sessionUuid) {
    return request(`/api/remote/sessions/${encodeURIComponent(sessionUuid)}/recording`, { token });
  },
  async fetchRemoteRecordingFrameBlob(token, sessionUuid, seq) {
    const res = await fetch(
      `${API_BASE}/api/remote/sessions/${encodeURIComponent(sessionUuid)}/recording/frames/${Number(seq)}`,
      {
        method: 'GET',
        cache: 'no-store',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      }
    );
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const err = new Error(data.error || `Falha ao carregar quadro #${seq} (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return res.blob();
  },
  async fetchRemoteRecordingVideoBlob(token, sessionUuid) {
    const res = await fetch(
      `${API_BASE}/api/remote/sessions/${encodeURIComponent(sessionUuid)}/recording/video`,
      {
        method: 'GET',
        cache: 'no-store',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      }
    );
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const err = new Error(data.error || `Falha ao carregar vídeo MP4 (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return res.blob();
  },
  verifyRemoteSessionRecording(token, sessionUuid) {
    return request(`/api/remote/sessions/${encodeURIComponent(sessionUuid)}/recording/verify`, {
      method: 'POST',
      token,
    });
  },
  auditRemoteRecordingExport(token, sessionUuid, format = 'webm') {
    return request(`/api/remote/sessions/${encodeURIComponent(sessionUuid)}/recording/audit-export`, {
      method: 'POST',
      token,
      body: { format },
    });
  },
  // Ciclo #72: Monitoramento e Controle de Ativos de Rede via Sonda Local
  getNetworkDevices(token, { unitId, type, status, search } = {}) {
    const qs = new URLSearchParams();
    if (unitId) qs.set('unitId', String(unitId));
    if (type && type !== 'ALL') qs.set('type', type);
    if (status && status !== 'ALL') qs.set('status', status);
    if (search) qs.set('search', search);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return request(`/api/network/devices${suffix}`, { token });
  },
  getNetworkDeviceDetail(token, id, days = 30) {
    const qs = days ? `?days=${encodeURIComponent(String(days))}` : '';
    return request(`/api/network/devices/${id}${qs}`, { token });
  },
  getNetworkDevicePrintAudit(token, id, days = 30) {
    return request(`/api/network/devices/${id}/print-audit?days=${encodeURIComponent(String(days))}`, {
      token,
    });
  },
  dismissPrintQueueEntry(token, entryId) {
    return request(`/api/network/print-queue/${encodeURIComponent(String(entryId))}`, {
      method: 'DELETE',
      token,
    });
  },
  dismissAllPrintQueueForDevice(token, deviceId) {
    return request(`/api/network/devices/${encodeURIComponent(String(deviceId))}/print-queue`, {
      method: 'DELETE',
      token,
    });
  },
  clearPrintJobsForDevice(token, deviceId) {
    return request(`/api/network/devices/${encodeURIComponent(String(deviceId))}/print-jobs`, {
      method: 'DELETE',
      token,
    });
  },
  createNetworkDevice(token, payload) {
    return request('/api/network/devices', { method: 'POST', token, body: payload });
  },
  updateNetworkDevice(token, id, payload) {
    return request(`/api/network/devices/${id}`, { method: 'PATCH', token, body: payload });
  },
  deleteNetworkDevice(token, id) {
    return request(`/api/network/devices/${id}`, { method: 'DELETE', token });
  },
  probeNetworkDeviceNow(token, id) {
    return request(`/api/network/devices/${id}/probe-now`, { method: 'POST', token });
  },
  getUnitProbeSettings(token, unitId) {
    return request(`/api/network/units/${unitId}/probe`, { token });
  },
  updateUnitProbeSettings(token, unitId, payload) {
    return request(`/api/network/units/${unitId}/probe`, { method: 'PUT', token, body: payload });
  },
  getDiscoveredNetworkDevices(token, unitId) {
    return request(`/api/network/units/${unitId}/discovered`, { token });
  },
  triggerUnitNetworkDiscovery(token, unitId, payload = {}) {
    return request(`/api/network/units/${unitId}/discover`, { method: 'POST', token, body: payload });
  },
  getNetworkAlerts(token, { unitId, deviceId, status, limit } = {}) {
    const qs = new URLSearchParams();
    if (unitId) qs.set('unitId', String(unitId));
    if (deviceId) qs.set('deviceId', String(deviceId));
    if (status) qs.set('status', status);
    if (limit) qs.set('limit', String(limit));
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return request(`/api/network/alerts${suffix}`, { token });
  },
  acknowledgeNetworkAlert(token, alertId) {
    return request(`/api/network/alerts/${alertId}/ack`, { method: 'POST', token });
  },
  resolveNetworkAlert(token, alertId) {
    return request(`/api/network/alerts/${encodeURIComponent(alertId)}/resolve`, {
      method: 'POST',
      token,
    });
  },
  getHealthThresholds(token) {
    return request('/api/settings/health-thresholds', { token });
  },
  updateHealthThresholds(token, payload) {
    return request('/api/settings/health-thresholds', {
      method: 'PUT',
      token,
      body: payload,
    });
  },
  // Ciclo #73: Monitoramento e Gestão de Consumo de Energia Elétrica
  getEnergyOverview(token, { days = 30, unitId = null, assetScope = 'ALL' } = {}) {
    const qs = new URLSearchParams();
    qs.set('days', String(days));
    if (unitId && unitId !== 'ALL') qs.set('unit_id', String(unitId));
    if (assetScope) qs.set('asset_scope', String(assetScope));
    return request(`/api/energy/overview?${qs.toString()}`, { token });
  },
  getMachineEnergyDetail(token, machineId, days = 30) {
    return request(`/api/energy/machines/${machineId}?days=${Number(days) || 30}`, { token });
  },
  getEnergySettings(token) {
    return request('/api/energy/settings', { token });
  },
  updateEnergySettings(token, payload) {
    return request('/api/energy/settings', { method: 'PUT', token, body: payload });
  },
  updateUnitEnergySettings(token, unitId, payload) {
    return request(`/api/energy/units/${unitId}/settings`, { method: 'PUT', token, body: payload });
  },
  updateMachineEnergyCalibration(token, machineId, payload) {
    return request(`/api/energy/machines/${machineId}/calibration`, { method: 'PUT', token, body: payload });
  },
  updateMachineChassisType(token, machineId, chassisType) {
    return request(`/api/machines/${machineId}/chassis`, {
      method: 'PUT',
      token,
      body: { chassis_type: chassisType },
    });
  },
  updateNetworkDeviceEnergyCalibration(token, deviceId, payload) {
    return request(`/api/energy/network-devices/${deviceId}/calibration`, { method: 'PUT', token, body: payload });
  },
  // Ciclo #74 — Relatórios Executivos & Prestação de Contas
  getExecutiveReport(token, { preset = '30D', startDate = null, endDate = null, unitId = null, sectorId = null, neighborhood = null } = {}) {
    const qs = new URLSearchParams();
    if (preset) qs.set('preset', preset);
    if (startDate) qs.set('start_date', startDate);
    if (endDate) qs.set('end_date', endDate);
    if (unitId && unitId !== 'ALL') qs.set('unit_id', String(unitId));
    if (sectorId && sectorId !== 'ALL') qs.set('sector_id', String(sectorId));
    if (neighborhood && neighborhood !== 'ALL') qs.set('neighborhood', String(neighborhood));
    return request(`/api/reports/executive?${qs.toString()}`, { token });
  },
  async downloadExecutiveReportXlsx(
    token,
    { preset = '30D', startDate = null, endDate = null, unitId = null, sectorId = null, neighborhood = null, sections = ['SLA', 'ENERGY', 'PRINTING', 'INVENTORY'] } = {}
  ) {
    const qs = new URLSearchParams();
    if (preset) qs.set('preset', preset);
    if (startDate) qs.set('start_date', startDate);
    if (endDate) qs.set('end_date', endDate);
    if (unitId && unitId !== 'ALL') qs.set('unit_id', String(unitId));
    if (sectorId && sectorId !== 'ALL') qs.set('sector_id', String(sectorId));
    if (neighborhood && neighborhood !== 'ALL') qs.set('neighborhood', String(neighborhood));
    if (Array.isArray(sections) && sections.length > 0) qs.set('sections', sections.join(','));

    const res = await fetch(`${API_BASE}/api/reports/executive/xlsx?${qs.toString()}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) {
      let msg = `Falha ao gerar planilha Excel (${res.status})`;
      try {
        const j = await res.json();
        if (j?.error) msg = j.error;
      } catch {
        // ignore
      }
      throw new Error(msg);
    }
    const blob = await res.blob();
    const disp = res.headers.get('Content-Disposition') || '';
    const match = /filename="?([^"]+)"?/i.exec(disp);
    const filename = match ? match[1] : `pulso-rmm-relatorio-executivo-${new Date().toISOString().slice(0, 10)}.xlsx`;
    return { blob, filename };
  },
  auditExecutiveReportExport(token, payload) {
    return request('/api/reports/executive/audit-export', { method: 'POST', token, body: payload });
  },
  // Ciclo #75 — Desligamento Automático Fora do Expediente
  getPowerSchedules(token) {
    return request('/api/power/schedules', { token });
  },
  createPowerShutdownSchedule(token, payload) {
    return request('/api/power/schedules', { method: 'POST', token, body: payload });
  },
  updatePowerShutdownSchedule(token, scheduleId, payload) {
    return request(`/api/power/schedules/${scheduleId}`, { method: 'PUT', token, body: payload });
  },
  deletePowerShutdownSchedule(token, scheduleId) {
    return request(`/api/power/schedules/${scheduleId}`, { method: 'DELETE', token });
  },
  // Ciclo #92 — Desligamento imediato em lote e Wake-on-LAN
  bulkShutdownPower(token, payload) {
    return request('/api/power/bulk-shutdown', { method: 'POST', token, body: payload });
  },
  wakeMachine(token, machineId) {
    return request(`/api/machines/${machineId}/wake`, { method: 'POST', token });
  },
  simulateAgentHeartbeat({ agentUuid, agentToken, inventory, metrics }) {
    return request('/api/heartbeat', {
      method: 'POST',
      headers: {
        'X-Agent-Uuid': agentUuid,
        'X-Agent-Token': agentToken,
      },
      body: {
        agent_version: '1.0.0',
        inventory,
        metrics,
      },
    });
  },
};

export function connectDashboardSocket(token, handlers = {}) {
  const socketUrl = API_BASE ? `${API_BASE}/dashboard` : '/dashboard';
  const socket = io(socketUrl, {
    auth: { token },
    reconnection: true,
  });

  if (handlers.onMachineUpdated) {
    socket.on('machine:updated', handlers.onMachineUpdated);
  }
  if (handlers.onMachineDeleted) {
    socket.on('machine:deleted', handlers.onMachineDeleted);
  }
  if (handlers.onAlertTriggered) {
    socket.on('alert:triggered', handlers.onAlertTriggered);
  }
  if (handlers.onAlertResolved) {
    socket.on('alert:resolved', handlers.onAlertResolved);
  }
  if (handlers.onTaskUpdated) {
    socket.on('task:updated', handlers.onTaskUpdated);
  }
  if (handlers.onAgentMessage) {
    socket.on('agent:message', handlers.onAgentMessage);
  }
  if (handlers.onAgentMessagesAck) {
    socket.on('agent:messages_ack', handlers.onAgentMessagesAck);
  }
  if (handlers.onAgentMessagesDelivered) {
    socket.on('agent:messages_delivered', handlers.onAgentMessagesDelivered);
  }
  if (handlers.onUnitsUpdated) {
    socket.on('units:updated', handlers.onUnitsUpdated);
  }
  if (handlers.onAuditCreated) {
    socket.on('audit:created', handlers.onAuditCreated);
  }
  if (handlers.onPoliciesUpdated) {
    socket.on('policies:updated', handlers.onPoliciesUpdated);
  }
  if (handlers.onPolicyMachineSynced) {
    socket.on('policy:machine_synced', handlers.onPolicyMachineSynced);
  }
  if (handlers.onRemoteConfigUpdated) {
    socket.on('remote:config_updated', handlers.onRemoteConfigUpdated);
  }
  if (handlers.onRemoteSessionUpdated) {
    socket.on('remote:session_updated', handlers.onRemoteSessionUpdated);
  }
  if (handlers.onRemoteMachineUpdated) {
    socket.on('remote:machine_updated', handlers.onRemoteMachineUpdated);
  }
  if (handlers.onNetworkDeviceUpdated) {
    socket.on('network:device_updated', handlers.onNetworkDeviceUpdated);
  }
  if (handlers.onNetworkDiscoveryCompleted) {
    socket.on('network:discovery_completed', handlers.onNetworkDiscoveryCompleted);
  }
  if (handlers.onNetworkAlert) {
    socket.on('network:alert', handlers.onNetworkAlert);
  }
  if (handlers.onNetworkProbeUpdated) {
    socket.on('network:probe_updated', handlers.onNetworkProbeUpdated);
  }
  if (handlers.onNetworkPrintUpdated) {
    socket.on('network:print_updated', handlers.onNetworkPrintUpdated);
  }
  if (handlers.onEnergyUpdated) {
    socket.on('energy:updated', handlers.onEnergyUpdated);
  }
  if (handlers.onPowerSchedulesUpdated) {
    socket.on('power:schedules_updated', handlers.onPowerSchedulesUpdated);
  }
  if (handlers.onMachineSoftwareUpdated) {
    socket.on('machine:software_updated', handlers.onMachineSoftwareUpdated);
  }
  if (handlers.onHealthThresholdsUpdated) {
    socket.on('settings:health_thresholds_updated', handlers.onHealthThresholdsUpdated);
  }
  if (handlers.onHardwareChanged) {
    socket.on('inventory:hardware_changed', handlers.onHardwareChanged);
  }
  if (handlers.onConnect) {
    socket.on('connect', handlers.onConnect);
  }
  if (handlers.onDisconnect) {
    socket.on('disconnect', handlers.onDisconnect);
  }

  return socket;
}

