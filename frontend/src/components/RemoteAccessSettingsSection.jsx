import React, { useCallback, useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { fixTextEncoding } from '../styles/theme';
import { rmmApi } from '../services/api';
import { copyTextToClipboard } from '../utils/clipboard';
import { RemoteRecordingPlayerModal } from './RemoteRecordingPlayerModal';
import {
  IconTv,
  IconShieldCheck,
  IconDownload,
  IconRefresh,
  IconCopy,
  IconCheck,
  IconClock,
  IconTerminal,
  IconPower,
  IconPlay,
} from './Icons';

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const KpiStrip = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const KpiCard = styled.div`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 13px 16px;
  display: flex;
  flex-direction: column;
  gap: 3px;

  .kpi-label {
    font-size: 0.72rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
  .kpi-val {
    font-size: 1.32rem;
    font-weight: 700;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
    color: ${({ $tone, theme }) => $tone || theme.colors.textPrimary};
  }
  .kpi-sub {
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const SurfaceCard = styled.section`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;
`;

const CardHead = styled.div`
  padding: 15px 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  h2 {
    margin: 0;
    font-size: 0.94rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  p {
    margin: 3px 0 0;
    font-size: 0.76rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const CardBody = styled.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  grid-column: ${({ $full }) => ($full ? '1 / -1' : 'auto')};

  label {
    font-size: 0.75rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  input,
  select {
    width: 100%;
    height: 36px;
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    border-radius: 7px;
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.8rem;
    padding: 0 11px;
    font-family: ${({ $mono, theme }) => ($mono ? theme.fonts.mono : 'inherit')};

    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors.brandPrimary};
      box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.12);
    }

    &:disabled {
      background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
      color: ${({ theme }) => theme.colors.textSecondary};
      cursor: not-allowed;
    }
  }

  .hint {
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textMuted};
    line-height: 1.4;
  }
`;

const ToggleRow = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 11px 13px;
  border-radius: 8px;
  border: 1px solid ${({ $checked, theme }) =>
    $checked ? 'rgba(45, 106, 79, 0.35)' : theme.colors.borderSubtle};
  background: ${({ $checked, theme }) =>
    $checked ? 'rgba(45, 106, 79, 0.05)' : theme.colors.bgSurfaceSubtle};
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ $disabled }) => ($disabled ? 0.72 : 1)};

  input {
    margin-top: 2px;
    width: 15px;
    height: 15px;
    accent-color: ${({ theme }) => theme.colors.brandPrimary};
    flex-shrink: 0;
  }

  .tg-copy {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .tg-title {
    font-size: 0.8rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .tg-desc {
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.4;
  }
`;

const ActionBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 6px;
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const PrimaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 15px;
  border-radius: 7px;
  border: none;
  background: ${({ theme }) => theme.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.brandPrimaryHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const SecondaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border-radius: 7px;
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.bgSurface};
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: 0.77rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const MiniBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 27px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid ${({ $danger, theme }) =>
    $danger ? 'rgba(200, 30, 30, 0.35)' : theme.colors.borderStrong};
  background: ${({ $danger, theme }) =>
    $danger ? 'rgba(200, 30, 30, 0.06)' : theme.colors.bgSurface};
  color: ${({ $danger, theme }) =>
    $danger ? '#B91C1C' : theme.colors.textPrimary};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({ $danger, theme }) =>
      $danger ? 'rgba(200, 30, 30, 0.12)' : theme.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Banner = styled.div`
  padding: 10px 12px;
  border-radius: 7px;
  font-size: 0.77rem;
  font-weight: 600;
  background: ${({ $type }) =>
    $type === 'error'
      ? '#FEF2F2'
      : $type === 'info'
        ? '#F8FAFC'
        : '#F0FDF4'};
  border: 1px solid ${({ $type }) =>
    $type === 'error'
      ? '#FECACA'
      : $type === 'info'
        ? '#CBD5E1'
        : '#BBF7D0'};
  color: ${({ $type }) =>
    $type === 'error'
      ? '#991B1B'
      : $type === 'info'
        ? '#334155'
        : '#166534'};
`;

const CodeSnippetBox = styled.div`
  background: #141916;
  color: #e6efe9;
  border-radius: 8px;
  padding: 12px 14px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.73rem;
  line-height: 1.55;
  display: flex;
  flex-direction: column;
  gap: 8px;

  .code-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    color: #9bb3a5;
    font-size: 0.69rem;
    font-family: ${({ theme }) => theme.fonts.sans};
  }

  pre {
    margin: 0;
    white-space: pre-wrap;
    word-break: break-all;
    font-family: inherit;
  }
`;

const StepsStrip = styled.ol`
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 0.77rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.45;

  strong {
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const TableScroller = styled.div`
  width: 100%;
  overflow-x: auto;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.77rem;

  th {
    text-align: left;
    font-size: 0.69rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: ${({ theme }) => theme.colors.textMuted};
    padding: 10px 14px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
    white-space: nowrap;
  }

  td {
    padding: 10px 14px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    color: ${({ theme }) => theme.colors.textPrimary};
    vertical-align: middle;
  }

  tr:last-child td {
    border-bottom: none;
  }

  .mono {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.73rem;
  }
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 700;
  background: ${({ $bg }) => $bg};
  color: ${({ $color }) => $color};
  white-space: nowrap;
`;

function formatDateTimePt(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDurationSeconds(sec) {
  if (sec === null || sec === undefined) return 'Em andamento';
  const s = Math.max(0, Number(sec));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  if (m < 60) return rem > 0 ? `${m}m ${rem}s` : `${m}m`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m`;
}

export function RemoteAccessSettingsSection({
  token,
  currentUser,
  remoteSyncNonce = 0,
}) {
  const isAdmin = currentUser?.role === 'ADMIN_N2';
  const isDemo = currentUser?.role === 'DEMO';
  const canOperate = currentUser?.role === 'ADMIN_N2' || currentUser?.role === 'TECH_N1';

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [downloadingScript, setDownloadingScript] = useState(false);
  const [endingUuid, setEndingUuid] = useState(null);
  const [showVpsGuide, setShowVpsGuide] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });
  const [recordingStorage, setRecordingStorage] = useState(null);
  const [recordingModalUuid, setRecordingModalUuid] = useState(null);

  const [summary, setSummary] = useState({
    total_machines: 0,
    ready_machines: 0,
    installed_machines: 0,
    pending_machines: 0,
    error_machines: 0,
    active_sessions: 0,
  });
  const [sessions, setSessions] = useState([]);
  const [recompressing, setRecompressing] = useState(false);

  const [form, setForm] = useState({
    is_enabled: false,
    server_host: '',
    relay_host: '',
    public_key: '',
    client_download_url: '',
    client_sha256: '',
    auto_install_client: false,
    rotate_password_after_session: true,
    recording_enabled: true,
    recording_fps: 8,
    recording_quality: 55,
    recording_max_width: 1280,
    recording_retention_days: 30,
    recording_max_storage_mb: 5120,
    recording_show_banner: true,
    require_session_reason: true,
  });
  const formDirtyRef = useRef(false);
  const requestSeqRef = useRef(0);

  const patchForm = useCallback((updater) => {
    formDirtyRef.current = true;
    setForm(updater);
  }, []);

  const hydrateFromOverview = useCallback((data, { forceForm = false } = {}) => {
    if (!data) return;
    if (forceForm || !formDirtyRef.current) {
      const cfg = data.config || {};
      const parsedFps = Number(cfg.recording_fps || 8);
      setForm({
        is_enabled: Boolean(Number(cfg.is_enabled)),
        server_host: cfg.server_host || '',
        relay_host: cfg.relay_host || cfg.server_host || '',
        public_key: cfg.public_key || '',
        client_download_url: cfg.client_download_url || '',
        client_sha256: cfg.client_sha256 || '',
        auto_install_client: Boolean(Number(cfg.auto_install_client)),
        rotate_password_after_session:
          cfg.rotate_password_after_session !== undefined
            ? Boolean(Number(cfg.rotate_password_after_session))
            : true,
        recording_enabled:
          cfg.recording_enabled !== undefined ? Boolean(Number(cfg.recording_enabled)) : true,
        recording_fps: [1, 2, 5, 8].includes(parsedFps) ? parsedFps : 8,
        recording_quality: Number(cfg.recording_quality || 55),
        recording_max_width: [960, 1280, 1920].includes(Number(cfg.recording_max_width))
          ? Number(cfg.recording_max_width)
          : 1280,
        recording_retention_days: Number(cfg.recording_retention_days || 30),
        recording_max_storage_mb: Number(cfg.recording_max_storage_mb || 5120),
        recording_show_banner:
          cfg.recording_show_banner !== undefined ? Boolean(Number(cfg.recording_show_banner)) : true,
        require_session_reason:
          cfg.require_session_reason !== undefined ? Boolean(Number(cfg.require_session_reason)) : true,
      });
      if (forceForm) formDirtyRef.current = false;
    }
    if (data.summary) setSummary(data.summary);
    if (Array.isArray(data.recent_sessions)) setSessions(data.recent_sessions);
  }, []);

  const loadOverview = useCallback(
    async ({ forceForm = false } = {}) => {
      if (!token || isDemo) {
        setLoading(false);
        return;
      }
      const seq = ++requestSeqRef.current;
      setLoading(true);
      try {
        const [data, storageData] = await Promise.all([
          rmmApi.getRemoteConfig(token),
          isAdmin ? rmmApi.getRemoteRecordingStorage(token).catch(() => null) : Promise.resolve(null),
        ]);
        if (seq !== requestSeqRef.current) return;
        hydrateFromOverview(data, { forceForm });
        if (storageData) setRecordingStorage(storageData);
      } catch (err) {
        if (seq === requestSeqRef.current) {
          setFeedback({ type: 'error', text: err.message });
        }
      } finally {
        if (seq === requestSeqRef.current) setLoading(false);
      }
    },
    [token, isAdmin, hydrateFromOverview]
  );

  useEffect(() => {
    loadOverview();
  }, [loadOverview, remoteSyncNonce]);

  async function handleSaveConfig(e) {
    e.preventDefault();
    if (!isAdmin) return;
    const seq = ++requestSeqRef.current;
    setSaving(true);
    setFeedback({ type: '', text: '' });
    try {
      const updated = await rmmApi.updateRemoteConfig(token, {
        is_enabled: form.is_enabled,
        server_host: form.server_host.trim(),
        relay_host: (form.relay_host || form.server_host).trim(),
        public_key: form.public_key.trim(),
        client_download_url: form.client_download_url.trim(),
        client_sha256: form.client_sha256.trim(),
        auto_install_client: form.auto_install_client,
        rotate_password_after_session: form.rotate_password_after_session,
        recording_enabled: form.recording_enabled,
        recording_fps: Number(form.recording_fps || 8),
        recording_quality: Number(form.recording_quality || 55),
        recording_max_width: Number(form.recording_max_width || 1280),
        recording_retention_days: Number(form.recording_retention_days || 30),
        recording_max_storage_mb: Number(form.recording_max_storage_mb || 5120),
        recording_show_banner: form.recording_show_banner,
        require_session_reason: form.require_session_reason,
        default_access_mode: 'UNATTENDED',
      });
      if (seq >= requestSeqRef.current) {
        hydrateFromOverview(updated, { forceForm: true });
        if (isAdmin) {
          rmmApi.getRemoteRecordingStorage(token).then(setRecordingStorage).catch(() => {});
        }
      }
      setFeedback({
        type: 'ok',
        text: form.is_enabled
          ? 'Servidor RustDesk Self-Hosted salvo e ativado. Os agentes Windows v2.9.0+ sincronizarão automaticamente em até 5 segundos.'
          : 'Configuração de Acesso Remoto salva (modo desativado).',
      });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleRecompressRecordings() {
    if (!isAdmin || recompressing) return;
    setRecompressing(true);
    setFeedback({ type: '', text: '' });
    try {
      const res = await rmmApi.recompressRemoteRecordings(token, { limit: 15 });
      setFeedback({
        type: 'ok',
        text: `Compactação MP4 H.264 iniciada em segundo plano para ${res?.pending_frames_count || 0} gravação(ões) (${Number(res?.pending_frames_mb || 0).toFixed(1)} MB em quadros brutos). O espaço será liberado automaticamente ao concluir.`,
      });
      setTimeout(() => {
        if (isAdmin) {
          rmmApi.getRemoteRecordingStorage(token).then(setRecordingStorage).catch(() => {});
        }
      }, 4000);
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setRecompressing(false);
    }
  }

  async function handleDownloadTechScript() {
    if (!canOperate) return;
    setDownloadingScript(true);
    setFeedback({ type: '', text: '' });
    try {
      await rmmApi.downloadTechnicianSetupScript(token);
      setFeedback({
        type: 'ok',
        text: 'Configurador pulso-remote-setup.cmd baixado. Dê 2 cliques no arquivo no PC do técnico para configurar o RustDesk e habilitar o botão 1 clique.',
      });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setDownloadingScript(false);
    }
  }

  async function handleEndSession(sessionUuid) {
    if (!canOperate || !sessionUuid) return;
    setEndingUuid(sessionUuid);
    try {
      await rmmApi.endRemoteSession(token, sessionUuid);
      await loadOverview();
      setFeedback({
        type: 'ok',
        text: 'Sessão encerrada na trilha de auditoria. Rotação automática de senha enviada ao agente da estação.',
      });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setEndingUuid(null);
    }
  }

  const hasServerCredentials = Boolean(form.server_host.trim() && form.public_key.trim());
  const vpsCmd = 'cd /opt/ipojuca-rmm && bash infrastructure/scripts/setup_rustdesk_vps.sh';

  if (isDemo) return null;

  return (
    <Stack data-remote-settings-section="true">
      <KpiStrip>
        <KpiCard $tone="#1F513B">
          <span className="kpi-label">Estações prontas (1 clique)</span>
          <span className="kpi-val" data-remote-kpi-ready="true">
            {summary.ready_machines} / {summary.total_machines}
          </span>
          <span className="kpi-sub">RustDesk + cofre AES-256-GCM</span>
        </KpiCard>
        <KpiCard>
          <span className="kpi-label">RustDesk instalado</span>
          <span className="kpi-val">{summary.installed_machines}</span>
          <span className="kpi-sub">Detectado pelo agente v2.9.0+</span>
        </KpiCard>
        <KpiCard $tone={summary.active_sessions > 0 ? '#1D4ED8' : undefined}>
          <span className="kpi-label">Sessões ativas agora</span>
          <span className="kpi-val">{summary.active_sessions}</span>
          <span className="kpi-sub">Auditadas em tempo real</span>
        </KpiCard>
        <KpiCard $tone={summary.error_machines > 0 ? '#B91C1C' : '#B45309'}>
          <span className="kpi-label">Aguardando / Erros</span>
          <span className="kpi-val">
            {summary.pending_machines} / {summary.error_machines}
          </span>
          <span className="kpi-sub">Pendentes de sync · Falhas</span>
        </KpiCard>
      </KpiStrip>

      {feedback.text && (
        <Banner $type={feedback.type} role="status" data-remote-feedback={feedback.type}>
          {feedback.text}
        </Banner>
      )}

      <SurfaceCard>
        <CardHead>
          <div>
            <h2>
              <IconTv size={16} />
              <span>Servidor RustDesk Self-Hosted (Prefeitura)</span>
            </h2>
            <p>
              Infraestrutura 100% privada na sua VPS (chave Ed25519 obrigatória) com senha individual cifrada por estação e aviso transparente LGPD.
            </p>
          </div>
          <div style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
            {isAdmin && (
              <SecondaryBtn
                type="button"
                onClick={() => setShowVpsGuide((v) => !v)}
              >
                <IconTerminal size={13} />
                <span>{showVpsGuide ? 'Ocultar guia da VPS' : 'Como subir na VPS'}</span>
              </SecondaryBtn>
            )}
            <SecondaryBtn type="button" onClick={() => loadOverview({ forceForm: true })} disabled={loading}>
              <IconRefresh size={13} />
              <span>Atualizar</span>
            </SecondaryBtn>
          </div>
        </CardHead>

        <CardBody>
          {!isAdmin && (
            <Banner $type="info">
              Modo somente leitura para configuração do servidor: apenas Administradores N2 podem alterar o servidor RustDesk e a chave pública Ed25519.
            </Banner>
          )}

          {isAdmin && showVpsGuide && (
            <CodeSnippetBox>
              <div className="code-top">
                <span>Execute na VPS (porta 21115–21117 TCP e 21116 UDP) para gerar a chave pública Ed25519 (-k _):</span>
                <MiniBtn
                  type="button"
                  style={{ background: '#232c27', color: '#e6efe9', borderColor: '#37473e' }}
                  onClick={async () => {
                    const ok = await copyTextToClipboard(vpsCmd);
                    if (!ok) return;
                    setCopiedCmd(true);
                    setTimeout(() => setCopiedCmd(false), 1600);
                  }}
                >
                  {copiedCmd ? <IconCheck size={12} /> : <IconCopy size={12} />}
                  <span>{copiedCmd ? 'Copiado' : 'Copiar'}</span>
                </MiniBtn>
              </div>
              <pre>{vpsCmd}</pre>
            </CodeSnippetBox>
          )}

          <form onSubmit={handleSaveConfig} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <ToggleRow $checked={form.is_enabled} $disabled={!isAdmin}>
              <input
                id="remote-enabled-toggle"
                type="checkbox"
                checked={form.is_enabled}
                disabled={!isAdmin}
                onChange={(e) => patchForm((p) => ({ ...p, is_enabled: e.target.checked }))}
              />
              <span className="tg-copy">
                <span className="tg-title">Ativar acesso remoto desassistido (1 clique)</span>
                <span className="tg-desc">
                  Quando ativo, cada agente Pulso RMM v2.9.0+ aponta o RustDesk para a VPS da Prefeitura, gera senha individual de 20 caracteres e envia ao cofre AES-256-GCM.
                </span>
              </span>
            </ToggleRow>

            <FormGrid>
              <FieldGroup $mono>
                <label htmlFor="remote-server-host">Servidor ID (hbbs — IP ou domínio da VPS)</label>
                <input
                  id="remote-server-host"
                  type="text"
                  placeholder="31.97.86.253"
                  disabled={!isAdmin}
                  value={form.server_host}
                  onChange={(e) => patchForm((p) => ({ ...p, server_host: e.target.value }))}
                />
                <span className="hint">Ex.: 31.97.86.253 ou remoto.ipojuca.pe.gov.br (sem http://).</span>
              </FieldGroup>

              <FieldGroup $mono>
                <label htmlFor="remote-relay-host">Servidor Relay (hbbr — opcional)</label>
                <input
                  id="remote-relay-host"
                  type="text"
                  placeholder="Mesmo IP do servidor ID"
                  disabled={!isAdmin}
                  value={form.relay_host}
                  onChange={(e) => patchForm((p) => ({ ...p, relay_host: e.target.value }))}
                />
                <span className="hint">Se vazio, usa automaticamente o mesmo endereço do Servidor ID.</span>
              </FieldGroup>

              <FieldGroup $full $mono>
                <label htmlFor="remote-public-key">Chave Pública Ed25519 (id_ed25519.pub)</label>
                <input
                  id="remote-public-key"
                  type="text"
                  placeholder="Cole aqui a chave pública exibida por setup_rustdesk_vps.sh"
                  disabled={!isAdmin}
                  value={form.public_key}
                  onChange={(e) => patchForm((p) => ({ ...p, public_key: e.target.value }))}
                />
                <span className="hint">
                  Bloqueio rígido (-k _): nenhuma máquina externa sem esta chave consegue usar seu servidor Relay.
                </span>
              </FieldGroup>

              <FieldGroup $mono>
                <label htmlFor="remote-client-url">URL do instalador RustDesk .exe (opcional)</label>
                <input
                  id="remote-client-url"
                  type="url"
                  placeholder="https://github.com/rustdesk/rustdesk/releases/download/..."
                  disabled={!isAdmin}
                  value={form.client_download_url}
                  onChange={(e) => patchForm((p) => ({ ...p, client_download_url: e.target.value }))}
                />
                <span className="hint">Necessário somente se desejar instalação automática nas estações.</span>
              </FieldGroup>

              <FieldGroup $mono>
                <label htmlFor="remote-client-sha">SHA-256 do instalador RustDesk (opcional)</label>
                <input
                  id="remote-client-sha"
                  type="text"
                  placeholder="64 caracteres hexadecimais (verificação de integridade)"
                  disabled={!isAdmin}
                  value={form.client_sha256}
                  onChange={(e) => patchForm((p) => ({ ...p, client_sha256: e.target.value }))}
                />
                <span className="hint">Se preenchido, o agente rejeita o instalador caso o hash divirja.</span>
              </FieldGroup>
            </FormGrid>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
              <ToggleRow $checked={form.rotate_password_after_session} $disabled={!isAdmin}>
                <input
                  id="remote-rotate-toggle"
                  type="checkbox"
                  checked={form.rotate_password_after_session}
                  disabled={!isAdmin}
                  onChange={(e) =>
                    patchForm((p) => ({ ...p, rotate_password_after_session: e.target.checked }))
                  }
                />
                <span className="tg-copy">
                  <span className="tg-title">Rotacionar senha após cada sessão</span>
                  <span className="tg-desc">
                    Recomendado (@security): ao encerrar o suporte, o agente gera uma nova senha de 20 caracteres.
                  </span>
                </span>
              </ToggleRow>

              <ToggleRow $checked={form.auto_install_client} $disabled={!isAdmin}>
                <input
                  id="remote-autoinstall-toggle"
                  type="checkbox"
                  checked={form.auto_install_client}
                  disabled={!isAdmin}
                  onChange={(e) =>
                    patchForm((p) => ({ ...p, auto_install_client: e.target.checked }))
                  }
                />
                <span className="tg-copy">
                  <span className="tg-title">Instalar RustDesk automaticamente</span>
                  <span className="tg-desc">
                    Se o RustDesk não estiver na estação, o PulsoRMMService baixa e executa --silent-install.
                  </span>
                </span>
              </ToggleRow>
            </div>

            <div
              data-remote-recording-config="true"
              style={{
                border: '1px solid rgba(15, 118, 110, 0.24)',
                background: 'rgba(15, 118, 110, 0.03)',
                borderRadius: 10,
                padding: '14px 16px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
                <div style={{ flex: '1 1 320px', minWidth: 0 }}>
                  <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#0F172A', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <IconShieldCheck size={15} />
                    <span>Gravação Auditável de Sessões (PAM / LGPD)</span>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#5B655F', marginTop: 2 }}>
                    Vídeo MP4 H.264 fluido com cursor real + linha do tempo de janelas (zero keylogger), cifrado em AES-256-GCM na VPS com selo SHA-256.
                  </div>
                </div>
                {isAdmin && recordingStorage && (
                  <div
                    data-remote-recording-storage="true"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-end',
                      gap: 4,
                      minWidth: 190,
                    }}
                  >
                    <div style={{ fontSize: '0.71rem', fontWeight: 700, color: '#0F766E', fontFamily: 'monospace' }}>
                      {recordingStorage.used_mb.toFixed(1)} MB / {(recordingStorage.quota_mb / 1024).toFixed(1)} GB ({recordingStorage.usage_pct}%)
                    </div>
                    <div style={{ width: 190, height: 6, borderRadius: 999, background: '#E2E8F0', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${Math.min(100, Math.max(0, Number(recordingStorage.usage_pct || 0)))}%`,
                          height: '100%',
                          background: recordingStorage.usage_pct > 85 ? '#DC2626' : '#0F766E',
                          transition: 'width 0.3s ease',
                        }}
                      />
                    </div>
                    <div style={{ fontSize: '0.66rem', color: '#64748B' }}>
                      {recordingStorage.active_recordings_count} gravação(ões) ativa(s) · retenção {recordingStorage.retention_days}d
                      {recordingStorage.ffmpeg_available
                        ? ` · FFmpeg${recordingStorage.ffmpeg_version ? ` v${recordingStorage.ffmpeg_version}` : ''} ativo`
                        : ' · FFmpeg ausente'}
                    </div>
                    {Number(recordingStorage.uncompacted_frames_count || 0) > 0 && recordingStorage.ffmpeg_available && (
                      <button
                        type="button"
                        data-remote-recompress-btn="true"
                        disabled={recompressing}
                        onClick={handleRecompressRecordings}
                        style={{
                          marginTop: 2,
                          height: 24,
                          padding: '0 9px',
                          borderRadius: 6,
                          border: '1px solid rgba(15, 118, 110, 0.35)',
                          background: '#FFFFFF',
                          color: '#0F766E',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          cursor: recompressing ? 'wait' : 'pointer',
                        }}
                      >
                        {recompressing
                          ? 'Iniciando compactação...'
                          : `Compactar ${recordingStorage.uncompacted_frames_count} para MP4 (${Number(recordingStorage.uncompacted_frames_mb || 0).toFixed(1)} MB)`}
                      </button>
                    )}
                    {Number(recordingStorage.transcode_queue_size || 0) > 0 && (
                      <div style={{ fontSize: '0.66rem', color: '#0F766E', fontWeight: 600 }}>
                        Compactando {recordingStorage.transcode_queue_size} vídeo(s) em MP4...
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
                <ToggleRow $checked={form.recording_enabled} $disabled={!isAdmin}>
                  <input
                    id="remote-recording-enabled-toggle"
                    type="checkbox"
                    checked={form.recording_enabled}
                    disabled={!isAdmin}
                    onChange={(e) => patchForm((p) => ({ ...p, recording_enabled: e.target.checked }))}
                  />
                  <span className="tg-copy">
                    <span className="tg-title">Gravar tela automaticamente ao acessar</span>
                    <span className="tg-desc">
                      Inicia gravação fluida criptografada assim que qualquer sessão remota abre (agentes v2.14.0+ em MP4 H.264).
                    </span>
                  </span>
                </ToggleRow>

                <ToggleRow $checked={form.recording_show_banner} $disabled={!isAdmin || !form.recording_enabled}>
                  <input
                    id="remote-recording-banner-toggle"
                    type="checkbox"
                    checked={form.recording_show_banner}
                    disabled={!isAdmin || !form.recording_enabled}
                    onChange={(e) => patchForm((p) => ({ ...p, recording_show_banner: e.target.checked }))}
                  />
                  <span className="tg-copy">
                    <span className="tg-title">Exibir banner de transparência LGPD na estação</span>
                    <span className="tg-desc">
                      Aviso discreto no topo da tela informando ao usuário que o suporte está gravado para auditoria.
                    </span>
                  </span>
                </ToggleRow>

                <ToggleRow $checked={form.require_session_reason} $disabled={!isAdmin}>
                  <input
                    id="remote-require-reason-toggle"
                    data-remote-require-reason-toggle="true"
                    type="checkbox"
                    checked={form.require_session_reason}
                    disabled={!isAdmin}
                    onChange={(e) => patchForm((p) => ({ ...p, require_session_reason: e.target.checked }))}
                  />
                  <span className="tg-copy">
                    <span className="tg-title">Exigir motivo / nº do chamado antes de conectar</span>
                    <span className="tg-desc">
                      Recomendado (@security): impede abrir acesso remoto sem justificativa mínima de 5 caracteres.
                    </span>
                  </span>
                </ToggleRow>
              </div>

              <FormGrid>
                <FieldGroup>
                  <label htmlFor="remote-recording-fps">Fluidez da gravação (MP4 H.264)</label>
                  <select
                    id="remote-recording-fps"
                    disabled={!isAdmin || !form.recording_enabled}
                    value={form.recording_fps}
                    onChange={(e) => patchForm((p) => ({ ...p, recording_fps: Number(e.target.value) }))}
                  >
                    <option value={8}>8 FPS (Ultra-fluido — padrão, ~5 MB / 10 min em MP4)</option>
                    <option value={5}>5 FPS (Fluido econômico — ~3 MB / 10 min em MP4)</option>
                    <option value={2}>2 FPS (Ultra-econômico — ~1,5 MB / 10 min em MP4)</option>
                    {Number(form.recording_fps) === 1 && (
                      <option value={1}>1 FPS (Legado econômico)</option>
                    )}
                  </select>
                </FieldGroup>

                <FieldGroup>
                  <label htmlFor="remote-recording-width">Resolução máxima</label>
                  <select
                    id="remote-recording-width"
                    disabled={!isAdmin || !form.recording_enabled}
                    value={form.recording_max_width}
                    onChange={(e) => patchForm((p) => ({ ...p, recording_max_width: Number(e.target.value) }))}
                  >
                    <option value={960}>960px (Ultra-econômico)</option>
                    <option value={1280}>1280px HD (Recomendado)</option>
                    <option value={1920}>1920px Full HD</option>
                  </select>
                </FieldGroup>

                <FieldGroup>
                  <label htmlFor="remote-recording-retention">Retenção automática na VPS</label>
                  <select
                    id="remote-recording-retention"
                    disabled={!isAdmin}
                    value={form.recording_retention_days}
                    onChange={(e) => patchForm((p) => ({ ...p, recording_retention_days: Number(e.target.value) }))}
                  >
                    <option value={7}>7 dias</option>
                    <option value={15}>15 dias</option>
                    <option value={30}>30 dias (Padrão econômico)</option>
                    <option value={60}>60 dias</option>
                    <option value={90}>90 dias</option>
                    <option value={180}>180 dias (Auditoria estendida)</option>
                    <option value={365}>365 dias</option>
                  </select>
                </FieldGroup>

                <FieldGroup>
                  <label htmlFor="remote-recording-quota">Limite máximo de disco (expurgo FIFO)</label>
                  <select
                    id="remote-recording-quota"
                    disabled={!isAdmin}
                    value={form.recording_max_storage_mb}
                    onChange={(e) => patchForm((p) => ({ ...p, recording_max_storage_mb: Number(e.target.value) }))}
                  >
                    <option value={1024}>1 GB</option>
                    <option value={2048}>2 GB</option>
                    <option value={5120}>5 GB (Padrão VPS)</option>
                    <option value={10240}>10 GB</option>
                    <option value={20480}>20 GB</option>
                    <option value={51200}>50 GB</option>
                  </select>
                </FieldGroup>
              </FormGrid>
            </div>

            {isAdmin && (
              <ActionBar>
                <span style={{ fontSize: '0.73rem', color: '#5B655F', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <IconShieldCheck size={14} />
                  <span>Todas as senhas individuais são cifradas com AES-256-GCM no backend.</span>
                </span>
                <PrimaryBtn type="submit" disabled={saving} data-remote-save-btn="true">
                  {saving ? 'Salvando...' : 'Salvar configuração'}
                </PrimaryBtn>
              </ActionBar>
            )}
          </form>
        </CardBody>
      </SurfaceCard>

      {canOperate && (
        <SurfaceCard data-remote-tech-setup-card="true">
          <CardHead>
            <div>
              <h2>Configurar PC do Técnico (1 clique)</h2>
              <p>
                Prepare seu computador uma única vez para abrir sessões remotas direto pelo navegador, sem digitar ID nem senha.
              </p>
            </div>
            <PrimaryBtn
              type="button"
              disabled={!hasServerCredentials || downloadingScript}
              onClick={handleDownloadTechScript}
              data-remote-download-script-btn="true"
              title={
                hasServerCredentials
                  ? 'Baixar configurador 2-cliques (.cmd) do protocolo pulso-remote://'
                  : 'Configure primeiro o Servidor ID e a Chave Pública acima'
              }
            >
              <IconDownload size={14} />
              <span>{downloadingScript ? 'Baixando...' : 'Baixar pulso-remote-setup.cmd'}</span>
            </PrimaryBtn>
          </CardHead>
          <CardBody>
            <StepsStrip>
              <li>
                Tenha o aplicativo <strong>RustDesk</strong> instalado no seu computador de suporte.
              </li>
              <li>
                Em PCs que já possuem o agente <strong>Pulso RMM v2.9.1+</strong>, o protocolo <code>pulso-remote://</code> é registrado automaticamente. Em PCs sem o agente, basta baixar e dar <strong>2 cliques</strong> em <strong>pulso-remote-setup.cmd</strong> (sem UAC).
              </li>
              <li>
                No mapa 3D ou inventário, abra qualquer estação pronta e clique em <strong>Acesso Remoto</strong> na aba <strong>Ações</strong> para conectar imediatamente.
              </li>
            </StepsStrip>
          </CardBody>
        </SurfaceCard>
      )}

      <SurfaceCard data-remote-sessions-card="true">
        <CardHead>
          <div>
            <h2>
              <IconClock size={15} />
              <span>Histórico de sessões remotas (Auditoria)</span>
            </h2>
            <p>
              Registro imutável de quem acessou cada estação, motivo/chamado, horário e duração — conforme diretrizes LGPD.
            </p>
          </div>
          <span style={{ fontSize: '0.73rem', fontWeight: 600, color: '#5B655F' }}>
            {sessions.length} registro(s) recente(s)
          </span>
        </CardHead>
        <TableScroller>
          <StyledTable>
            <thead>
              <tr>
                <th>Estação</th>
                <th>Operador TI</th>
                <th>Motivo / Chamado</th>
                <th>Início</th>
                <th>Duração</th>
                <th>Status</th>
                {isAdmin && <th>Gravação</th>}
                {canOperate && <th>Ação</th>}
              </tr>
            </thead>
            <tbody>
              {sessions.length === 0 ? (
                <tr>
                  <td colSpan={6 + (isAdmin ? 1 : 0) + (canOperate ? 1 : 0)} style={{ textAlign: 'center', padding: '24px', color: '#5B655F' }}>
                    Nenhuma sessão remota registrada ainda.
                  </td>
                </tr>
              ) : (
                sessions.map((s) => {
                  const isActive = s.status === 'ACTIVE';
                  return (
                    <tr key={s.session_uuid || s.id}>
                      <td>
                        <div style={{ fontWeight: 700 }}>{fixTextEncoding(s.hostname || 'Estação')}</div>
                        <div style={{ fontSize: '0.7rem', color: '#64748B' }}>
                          {fixTextEncoding(s.unit_name || '')}
                          {s.sector_name ? ` · ${fixTextEncoding(s.sector_name)}` : ''}
                        </div>
                      </td>
                      <td>{fixTextEncoding(s.user_name || 'Operador')}</td>
                      <td>{s.reason ? fixTextEncoding(s.reason) : '—'}</td>
                      <td className="mono">{formatDateTimePt(s.started_at)}</td>
                      <td className="mono">{formatDurationSeconds(s.duration_seconds)}</td>
                      <td>
                        <Badge
                          $bg={isActive ? 'rgba(37, 99, 235, 0.12)' : 'rgba(45, 106, 79, 0.10)'}
                          $color={isActive ? '#1D4ED8' : '#1F513B'}
                        >
                          {isActive ? 'Ativa' : 'Encerrada'}
                        </Badge>
                      </td>
                      {isAdmin && (
                        <td>
                          {s.has_recording ? (
                            <MiniBtn
                              type="button"
                              data-settings-watch-recording={s.session_uuid}
                              onClick={() => setRecordingModalUuid(s.session_uuid)}
                              title={
                                s.recording_media_format === 'MP4'
                                  ? 'Assistir vídeo MP4 H.264 criptografado (AES-256-GCM)'
                                  : `Assistir gravação criptografada (${s.recording_frame_count || 0} quadros)`
                              }
                            >
                              <IconPlay size={11} />
                              <span>
                                {s.recording_media_format === 'MP4'
                                  ? 'Assistir (MP4)'
                                  : `Assistir (${s.recording_frame_count || 0}q)`}
                              </span>
                            </MiniBtn>
                          ) : s.recording_status === 'RECORDING' ? (
                            <Badge $bg="rgba(220, 38, 38, 0.10)" $color="#B91C1C">
                              ● Gravando
                            </Badge>
                          ) : s.recording_status === 'EXPIRED_PURGED' ? (
                            <Badge $bg="rgba(100, 116, 139, 0.12)" $color="#475569">
                              Expurgada
                            </Badge>
                          ) : (
                            <span style={{ fontSize: '0.72rem', color: '#94A3B8' }}>—</span>
                          )}
                        </td>
                      )}
                      {canOperate && (
                        <td>
                          {isActive ? (
                            <MiniBtn
                              type="button"
                              $danger
                              disabled={endingUuid === s.session_uuid}
                              onClick={() => handleEndSession(s.session_uuid)}
                            >
                              <IconPower size={12} />
                              <span>{endingUuid === s.session_uuid ? 'Encerrando...' : 'Encerrar'}</span>
                            </MiniBtn>
                          ) : (
                            <span style={{ fontSize: '0.72rem', color: '#94A3B8' }}>—</span>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </StyledTable>
        </TableScroller>
      </SurfaceCard>

      {isAdmin && recordingModalUuid && (
        <RemoteRecordingPlayerModal
          token={token}
          sessionUuid={recordingModalUuid}
          onClose={() => setRecordingModalUuid(null)}
        />
      )}
    </Stack>
  );
}
