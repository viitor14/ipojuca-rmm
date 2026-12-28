import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import { rmmApi } from '../services/api';
import { copyTextToClipboard } from '../utils/clipboard';
import { fixTextEncoding } from '../styles/theme';
import {
  IconPlay,
  IconPause,
  IconShieldCheck,
  IconDownload,
  IconCopy,
  IconCheck,
  IconClock,
  IconClose,
  IconChevronLeft,
  IconChevronRight,
} from './Icons';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1200;
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;

  @media (max-width: 767px) {
    padding: 0;
  }
`;

const ModalCard = styled.div`
  width: 100%;
  max-width: 1180px;
  max-height: 92vh;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.35);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  @media (max-width: 767px) {
    max-height: 100vh;
    height: 100vh;
    border-radius: 0;
  }
`;

const ModalHeader = styled.div`
  padding: 12px 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: nowrap;

  @media (max-width: 900px) {
    flex-wrap: wrap;
  }

  .hdr-left {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    flex: 1;
  }

  .hdr-title {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.94rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    flex-wrap: wrap;
  }

  .hdr-meta {
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .mono {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
  }

  .hdr-actions {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
`;

const Pill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  white-space: nowrap;
  background: ${({ $bg }) => $bg || 'rgba(15, 118, 110, 0.12)'};
  color: ${({ $color }) => $color || '#0F766E'};
`;

const Btn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 33px;
  padding: 0 11px;
  border-radius: 7px;
  border: 1px solid
    ${({ $primary, theme }) => ($primary ? theme.colors.brandPrimary : theme.colors.borderStrong)};
  background: ${({ $primary, theme }) =>
    $primary ? theme.colors.brandPrimary : theme.colors.bgSurface};
  color: ${({ $primary, theme }) => ($primary ? '#ffffff' : theme.colors.textPrimary)};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({ $primary, theme }) =>
      $primary ? theme.colors.brandPrimaryHover : theme.colors.bgSurfaceHover};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const BodyGrid = styled.div`
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 310px;
  overflow: hidden;

  @media (max-width: 960px) {
    grid-template-columns: minmax(0, 1fr);
    overflow-y: auto;
  }
`;

const PlayerStage = styled.div`
  display: flex;
  flex-direction: column;
  background: #0b1120;
  min-height: 320px;
  overflow: hidden;
`;

const CanvasWrap = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  overflow: hidden;

  canvas,
  video {
    max-width: 100%;
    max-height: 100%;
    width: auto;
    height: auto;
    object-fit: contain;
    border-radius: 6px;
    background: #020617;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
  }
`;

const StageOverlay = styled.div`
  position: absolute;
  top: 18px;
  left: 18px;
  padding: 5px 10px;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.82);
  color: #e2e8f0;
  font-size: 0.72rem;
  font-weight: 600;
  font-family: ${({ theme }) => theme.fonts.mono};
  pointer-events: none;
`;

const ControlsBar = styled.div`
  padding: 10px 14px 12px;
  background: #111827;
  border-top: 1px solid rgba(148, 163, 184, 0.16);
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: #f1f5f9;
`;

const ScrubberWrap = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  height: 22px;

  input[type='range'] {
    width: 100%;
    accent-color: #10b981;
    cursor: pointer;
    position: relative;
    z-index: 2;
  }

  .win-marker {
    position: absolute;
    top: 50%;
    width: 6px;
    height: 6px;
    border-radius: 999px;
    background: #f59e0b;
    transform: translate(-50%, -50%);
    pointer-events: none;
    z-index: 1;
  }
`;

const ControlRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  .ctrl-group {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .time-readout {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.74rem;
    font-variant-numeric: tabular-nums;
    color: #cbd5e1;
    margin-left: 4px;
  }
`;

const DarkBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 30px;
  padding: 0 10px;
  border-radius: 6px;
  border: 1px solid ${({ $active }) => ($active ? '#10B981' : 'rgba(148, 163, 184, 0.25)')};
  background: ${({ $active }) => ($active ? 'rgba(16, 185, 129, 0.2)' : 'rgba(30, 41, 59, 0.85)')};
  color: ${({ $active }) => ($active ? '#6EE7B7' : '#E2E8F0')};
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: rgba(51, 65, 85, 0.95);
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

const Sidebar = styled.aside`
  border-left: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurface};
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;

  @media (max-width: 960px) {
    border-left: none;
    border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  }
`;

const SideSectionHead = styled.div`
  padding: 11px 14px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  font-size: 0.76rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
`;

const TimelineList = styled.div`
  flex: 1;
  min-height: 120px;
  overflow-y: auto;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const TimelineItem = styled.button`
  text-align: left;
  width: 100%;
  padding: 8px 10px;
  border-radius: 7px;
  border: 1px solid
    ${({ $active, theme }) => ($active ? 'rgba(15, 118, 110, 0.4)' : theme.colors.borderSubtle)};
  background: ${({ $active, theme }) =>
    $active ? 'rgba(15, 118, 110, 0.08)' : theme.colors.bgSurface};
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  }

  .tl-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    font-size: 0.7rem;
  }

  .tl-time {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-weight: 700;
    color: #0f766e;
  }

  .tl-proc {
    font-family: ${({ theme }) => theme.fonts.mono};
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.67rem;
  }

  .tl-title {
    font-size: 0.73rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textPrimary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const CustodyBox = styled.div`
  padding: 11px 14px;
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.71rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  .hash-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    background: ${({ theme }) => theme.colors.bgSurface};
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    border-radius: 6px;
    padding: 5px 8px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.66rem;
    color: ${({ theme }) => theme.colors.textPrimary};
    word-break: break-all;
  }
`;

const VerifyBanner = styled.div`
  padding: 9px 14px;
  font-size: 0.75rem;
  font-weight: 600;
  border-bottom: 1px solid ${({ $valid }) => ($valid ? '#BBF7D0' : '#FECACA')};
  background: ${({ $valid }) => ($valid ? '#F0FDF4' : '#FEF2F2')};
  color: ${({ $valid }) => ($valid ? '#166534' : '#991B1B')};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`;

function formatMsClock(ms) {
  const sec = Math.max(0, Math.floor(Number(ms || 0) / 1000));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatBytes(bytes) {
  const b = Math.max(0, Number(bytes || 0));
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDatePt(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function RemoteRecordingPlayerModal({ token, sessionUuid, onClose }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [recording, setRecording] = useState(null);
  const [mediaFormat, setMediaFormat] = useState('FRAMES');
  const [mp4Meta, setMp4Meta] = useState(null);
  const [frames, setFrames] = useState([]);
  const [windowEvents, setWindowEvents] = useState([]);

  // Estado para modo MP4 H.264 fluido (Ciclo #79)
  const [videoUrl, setVideoUrl] = useState('');
  const [videoLoading, setVideoLoading] = useState(false);
  const [videoTimeSec, setVideoTimeSec] = useState(0);
  const [videoDurationSec, setVideoDurationSec] = useState(0);
  const [downloadingMp4, setDownloadingMp4] = useState(false);

  // Estado para modo FRAMES legado / ao vivo (Ciclo #78)
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [frameLoading, setFrameLoading] = useState(false);

  const [verifying, setVerifying] = useState(false);
  const [verifyResult, setVerifyResult] = useState(null);
  const [copiedHash, setCopiedHash] = useState(false);
  const [exportingPct, setExportingPct] = useState(null);

  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const videoUrlRef = useRef('');
  const videoBlobRef = useRef(null);
  const blobUrlCacheRef = useRef(new Map());
  const inFlightCacheRef = useRef(new Map());

  const isMp4 = mediaFormat === 'MP4';

  const clearMediaCache = useCallback(() => {
    for (const url of blobUrlCacheRef.current.values()) {
      try {
        window.URL.revokeObjectURL(url);
      } catch {
        // ignore
      }
    }
    blobUrlCacheRef.current.clear();
    inFlightCacheRef.current.clear();
    if (videoUrlRef.current) {
      try {
        window.URL.revokeObjectURL(videoUrlRef.current);
      } catch {
        // ignore
      }
      videoUrlRef.current = '';
    }
    videoBlobRef.current = null;
    setVideoUrl('');
  }, []);

  useEffect(() => {
    if (!token || !sessionUuid) return undefined;
    let cancelled = false;
    setLoading(true);
    setError('');
    setVerifyResult(null);
    setIsPlaying(false);
    setSpeed(1);
    setCurrentIdx(0);
    setVideoTimeSec(0);
    setVideoDurationSec(0);
    setMediaFormat('FRAMES');
    setMp4Meta(null);
    clearMediaCache();

    rmmApi
      .getRemoteSessionRecording(token, sessionUuid)
      .then((res) => {
        if (cancelled) return;
        const rec = res?.recording || null;
        const fmt = String(res?.media_format || rec?.media_format || 'FRAMES').toUpperCase() === 'MP4' ? 'MP4' : 'FRAMES';
        setRecording(rec);
        setMediaFormat(fmt);
        setMp4Meta(res?.mp4_meta || null);
        setFrames(Array.isArray(res?.frames) ? res.frames : []);
        setWindowEvents(Array.isArray(res?.window_events) ? res.window_events : []);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err?.message || 'Não foi possível abrir a gravação desta sessão.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      clearMediaCache();
    };
  }, [token, sessionUuid, clearMediaCache]);

  // Carrega vídeo MP4 H.264 decifrado (AES-256-GCM) quando mediaFormat === 'MP4'
  useEffect(() => {
    if (!token || !sessionUuid || !isMp4 || !recording || recording.status === 'EXPIRED_PURGED') {
      return undefined;
    }
    let cancelled = false;
    setVideoLoading(true);

    rmmApi
      .fetchRemoteRecordingVideoBlob(token, sessionUuid)
      .then((blob) => {
        if (cancelled) return;
        if (videoUrlRef.current) {
          try {
            window.URL.revokeObjectURL(videoUrlRef.current);
          } catch {
            // ignore
          }
        }
        const url = window.URL.createObjectURL(blob);
        videoBlobRef.current = blob;
        videoUrlRef.current = url;
        setVideoUrl(url);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err?.message || 'Falha ao decifrar o vídeo MP4 desta sessão.');
        }
      })
      .finally(() => {
        if (!cancelled) setVideoLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token, sessionUuid, isMp4, recording]);

  // Sincroniza velocidade de reprodução no elemento <video> nativo
  useEffect(() => {
    if (isMp4 && videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  }, [isMp4, speed, videoUrl]);

  const loadFrameUrl = useCallback(
    async (seq) => {
      if (blobUrlCacheRef.current.has(seq)) {
        return blobUrlCacheRef.current.get(seq);
      }
      if (inFlightCacheRef.current.has(seq)) {
        return inFlightCacheRef.current.get(seq);
      }
      const p = rmmApi
        .fetchRemoteRecordingFrameBlob(token, sessionUuid, seq)
        .then((blob) => {
          const url = window.URL.createObjectURL(blob);
          blobUrlCacheRef.current.set(seq, url);
          return url;
        })
        .finally(() => {
          inFlightCacheRef.current.delete(seq);
        });
      inFlightCacheRef.current.set(seq, p);
      return p;
    },
    [token, sessionUuid]
  );

  // Modo legado/ao vivo: desenha quadro atual no canvas + pré-carrega os próximos 4 quadros
  useEffect(() => {
    if (isMp4 || !frames.length || currentIdx < 0 || currentIdx >= frames.length) return undefined;
    let cancelled = false;
    const targetFrame = frames[currentIdx];
    setFrameLoading(true);

    loadFrameUrl(targetFrame.seq)
      .then((url) => {
        if (cancelled) return;
        const img = new Image();
        img.onload = () => {
          if (cancelled) return;
          const canvas = canvasRef.current;
          if (canvas) {
            const w = img.naturalWidth || targetFrame.width || 1280;
            const h = img.naturalHeight || targetFrame.height || 720;
            if (canvas.width !== w || canvas.height !== h) {
              canvas.width = w;
              canvas.height = h;
            }
            const ctx = canvas.getContext('2d');
            if (ctx) {
              ctx.drawImage(img, 0, 0, w, h);
            }
          }
          setFrameLoading(false);
        };
        img.onerror = () => {
          if (!cancelled) setFrameLoading(false);
        };
        img.src = url;
      })
      .catch(() => {
        if (!cancelled) setFrameLoading(false);
      });

    for (let look = 1; look <= 4; look += 1) {
      const nextF = frames[currentIdx + look];
      if (nextF) {
        loadFrameUrl(nextF.seq).catch(() => {});
      }
    }

    return () => {
      cancelled = true;
    };
  }, [isMp4, frames, currentIdx, loadFrameUrl]);

  // Modo legado: loop de reprodução respeitando intervalo real (offset_ms) e velocidade
  useEffect(() => {
    if (isMp4 || !isPlaying || frames.length <= 1) return undefined;
    if (currentIdx >= frames.length - 1) {
      setIsPlaying(false);
      return undefined;
    }
    const currMs = Number(frames[currentIdx]?.offset_ms || 0);
    const nextMs = Number(frames[currentIdx + 1]?.offset_ms || currMs + 1000);
    const realDelta = Math.max(250, Math.min(4000, nextMs - currMs || 1000));
    const delayMs = Math.max(110, Math.round(realDelta / speed));

    const timer = setTimeout(() => {
      setCurrentIdx((idx) => (idx + 1 < frames.length ? idx + 1 : idx));
    }, delayMs);
    return () => clearTimeout(timer);
  }, [isMp4, isPlaying, currentIdx, frames, speed]);

  const togglePlayPause = useCallback(() => {
    if (isMp4) {
      const v = videoRef.current;
      if (!v) return;
      if (v.paused || v.ended) {
        if (v.ended) v.currentTime = 0;
        v.playbackRate = speed;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
      return;
    }
    if (!frames.length) return;
    setIsPlaying((p) => {
      if (!p && currentIdx >= frames.length - 1) setCurrentIdx(0);
      return !p;
    });
  }, [isMp4, speed, frames.length, currentIdx]);

  const stepRelative = useCallback(
    (direction) => {
      if (isMp4) {
        const v = videoRef.current;
        if (!v) return;
        const maxSec = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : videoDurationSec;
        const nextSec = Math.max(0, Math.min(maxSec || 0, (v.currentTime || 0) + direction * 5));
        v.currentTime = nextSec;
        setVideoTimeSec(nextSec);
        return;
      }
      if (!frames.length) return;
      setIsPlaying(false);
      setCurrentIdx((i) => Math.max(0, Math.min(frames.length - 1, i + direction)));
    },
    [isMp4, videoDurationSec, frames.length]
  );

  // Atalhos de teclado (Esc, Space, Left, Right)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      } else if (e.key === ' ' && (isMp4 ? Boolean(videoUrl) : frames.length > 0)) {
        e.preventDefault();
        togglePlayPause();
      } else if (e.key === 'ArrowRight' && (isMp4 ? Boolean(videoUrl) : frames.length > 0)) {
        stepRelative(1);
      } else if (e.key === 'ArrowLeft' && (isMp4 ? Boolean(videoUrl) : frames.length > 0)) {
        stepRelative(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, isMp4, videoUrl, frames.length, togglePlayPause, stepRelative]);

  const totalDurationMs = useMemo(() => {
    if (isMp4) {
      return Math.max(
        Math.round(Number(videoDurationSec || 0) * 1000),
        Number(mp4Meta?.duration_ms || 0),
        Number(recording?.duration_seconds || 0) * 1000
      );
    }
    if (!frames.length) return Number(recording?.duration_seconds || 0) * 1000;
    return Math.max(
      Number(frames[frames.length - 1]?.offset_ms || 0),
      Number(recording?.duration_seconds || 0) * 1000
    );
  }, [isMp4, videoDurationSec, mp4Meta, frames, recording]);

  const currentOffsetMs = isMp4
    ? Math.round(Number(videoTimeSec || 0) * 1000)
    : Number(frames[currentIdx]?.offset_ms || 0);

  const activeWindowIdx = useMemo(() => {
    if (!windowEvents.length) return -1;
    let found = 0;
    for (let i = 0; i < windowEvents.length; i += 1) {
      if (Number(windowEvents[i].offset_ms || 0) <= currentOffsetMs + 500) {
        found = i;
      }
    }
    return found;
  }, [windowEvents, currentOffsetMs]);

  function seekToOffsetMs(targetMs) {
    const safeMs = Math.max(0, Number(targetMs || 0));
    if (isMp4) {
      const v = videoRef.current;
      if (v) {
        const targetSec = safeMs / 1000;
        const maxSec = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : totalDurationMs / 1000;
        const clamped = maxSec > 0 ? Math.min(maxSec, targetSec) : targetSec;
        v.currentTime = clamped;
        setVideoTimeSec(clamped);
      }
      return;
    }
    if (!frames.length) return;
    setIsPlaying(false);
    let bestIdx = 0;
    let bestDiff = Number.POSITIVE_INFINITY;
    for (let i = 0; i < frames.length; i += 1) {
      const diff = Math.abs(Number(frames[i].offset_ms || 0) - safeMs);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestIdx = i;
      }
    }
    setCurrentIdx(bestIdx);
  }

  async function handleVerifyIntegrity() {
    if (!token || !sessionUuid || verifying) return;
    setVerifying(true);
    try {
      const res = await rmmApi.verifyRemoteSessionRecording(token, sessionUuid);
      setVerifyResult(res?.verification || null);
    } catch (err) {
      setVerifyResult({
        valid: false,
        reason: err?.message || 'Erro ao verificar integridade criptográfica.',
      });
    } finally {
      setVerifying(false);
    }
  }

  async function handleDownloadMp4() {
    if (!token || !sessionUuid || downloadingMp4) return;
    setDownloadingMp4(true);
    setError('');
    try {
      let blob = videoBlobRef.current;
      if (!blob) {
        blob = await rmmApi.fetchRemoteRecordingVideoBlob(token, sessionUuid);
        videoBlobRef.current = blob;
      }
      const dlUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = dlUrl;
      const hostSlug = String(recording?.hostname || 'estacao').replace(/[^a-zA-Z0-9_-]/g, '');
      a.download = `pulso-rmm-auditoria-${hostSlug}-${String(sessionUuid).slice(0, 8)}.mp4`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => window.URL.revokeObjectURL(dlUrl), 5000);
      await rmmApi.auditRemoteRecordingExport(token, sessionUuid, 'mp4').catch(() => {});
    } catch (err) {
      setError(err?.message || 'Falha ao baixar o vídeo MP4.');
    } finally {
      setDownloadingMp4(false);
    }
  }

  async function handleExportWebm() {
    if (!frames.length || exportingPct !== null) return;
    const canvas = canvasRef.current;
    if (!canvas || typeof canvas.captureStream !== 'function' || typeof window.MediaRecorder === 'undefined') {
      setError('Seu navegador não suporta exportação nativa de vídeo .webm (Canvas MediaRecorder).');
      return;
    }

    setIsPlaying(false);
    setExportingPct(1);
    try {
      const mimeType = window.MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm';
      const stream = canvas.captureStream(10);
      const recorder = new window.MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: 1200000,
      });
      const chunks = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      const stoppedPromise = new Promise((resolve) => {
        recorder.onstop = resolve;
      });
      recorder.start();

      const ctx = canvas.getContext('2d');
      for (let i = 0; i < frames.length; i += 1) {
        const f = frames[i];
        const url = await loadFrameUrl(f.seq);
        await new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            const w = img.naturalWidth || f.width || 1280;
            const h = img.naturalHeight || f.height || 720;
            if (canvas.width !== w || canvas.height !== h) {
              canvas.width = w;
              canvas.height = h;
            }
            ctx?.drawImage(img, 0, 0, w, h);
            resolve();
          };
          img.onerror = resolve;
          img.src = url;
        });
        setExportingPct(Math.max(2, Math.round(((i + 1) / frames.length) * 100)));
        const nextF = frames[i + 1];
        const holdMs = nextF
          ? Math.max(180, Math.min(1800, Math.round((Number(nextF.offset_ms || 0) - Number(f.offset_ms || 0)) / 2)))
          : 500;
        await new Promise((r) => setTimeout(r, holdMs));
      }

      recorder.stop();
      await stoppedPromise;
      const blob = new Blob(chunks, { type: mimeType });
      const dlUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = dlUrl;
      const hostSlug = String(recording?.hostname || 'estacao').replace(/[^a-zA-Z0-9_-]/g, '');
      a.download = `pulso-rmm-auditoria-${hostSlug}-${String(sessionUuid).slice(0, 8)}.webm`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => window.URL.revokeObjectURL(dlUrl), 5000);

      await rmmApi.auditRemoteRecordingExport(token, sessionUuid, 'webm').catch(() => {});
    } catch (err) {
      setError(err?.message || 'Falha ao exportar vídeo .webm.');
    } finally {
      setExportingPct(null);
    }
  }

  if (!sessionUuid) return null;

  const isExpiredPurged = recording?.status === 'EXPIRED_PURGED';
  const hasPlayableMedia = !isExpiredPurged && (isMp4 ? Boolean(videoUrl || videoLoading) : frames.length > 0);
  const speedChoices = isMp4 ? [0.5, 1, 2, 4] : [1, 2, 4, 8];

  return (
    <Overlay
      role="dialog"
      aria-modal="true"
      aria-label="Player de gravação auditável de sessão remota"
      data-recording-player-modal="true"
      data-recording-media-format={mediaFormat}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <ModalCard>
        <ModalHeader>
          <div className="hdr-left">
            <div className="hdr-title">
              <span>Gravação Auditável de Sessão Remota</span>
              <Pill $bg="rgba(15, 118, 110, 0.12)" $color="#0F766E" data-recording-format-pill="true">
                <IconShieldCheck size={12} />
                <span>
                  {isMp4
                    ? `MP4 H.264 · ${recording?.encryption_algo || 'AES-256-GCM'}`
                    : recording?.encryption_algo || 'AES-256-GCM'}
                </span>
              </Pill>
              {recording?.status === 'RECORDING' && (
                <Pill $bg="rgba(220, 38, 38, 0.12)" $color="#B91C1C">
                  ● Gravando ao vivo
                </Pill>
              )}
            </div>
            <div className="hdr-meta">
              <span>
                <strong>{fixTextEncoding(recording?.hostname || 'Estação')}</strong>
                {recording?.machine_ip ? <span className="mono"> · LAN {recording.machine_ip}</span> : ''}
              </span>
              <span>·</span>
              <span>Operador: <strong>{fixTextEncoding(recording?.operator_name || '—')}</strong></span>
              <span>·</span>
              <span className="mono">{formatDatePt(recording?.session_started_at || recording?.started_at)}</span>
              <span>·</span>
              <span className="mono">
                {isMp4
                  ? `MP4 ${mp4Meta?.fps || recording?.fps || 8} FPS · ${formatBytes(recording?.file_size_bytes)}`
                  : `${frames.length} quadro(s) · ${formatBytes(recording?.file_size_bytes)}`}
              </span>
            </div>
          </div>

          <div className="hdr-actions">
            <Btn
              type="button"
              data-recording-verify-btn="true"
              disabled={loading || verifying || !recording}
              onClick={handleVerifyIntegrity}
              title="Recalcular SHA-256 e validar integridade criptográfica AES-256-GCM"
            >
              <IconShieldCheck size={14} />
              <span>{verifying ? 'Verificando...' : 'Verificar integridade'}</span>
            </Btn>
            {isMp4 ? (
              <Btn
                type="button"
                $primary
                data-recording-export-btn="true"
                disabled={loading || videoLoading || isExpiredPurged || downloadingMp4}
                onClick={handleDownloadMp4}
                title="Baixar vídeo MP4 H.264 fluido pronto para Windows Media Player, VLC ou WhatsApp e registrar na auditoria"
              >
                <IconDownload size={14} />
                <span>{downloadingMp4 ? 'Baixando MP4...' : 'Baixar vídeo (.mp4)'}</span>
              </Btn>
            ) : (
              <Btn
                type="button"
                $primary
                data-recording-export-btn="true"
                disabled={loading || frames.length === 0 || exportingPct !== null}
                onClick={handleExportWebm}
                title="Renderizar vídeo .webm com carimbo forense e registrar exportação na auditoria"
              >
                <IconDownload size={14} />
                <span>
                  {exportingPct !== null ? `Exportando ${exportingPct}%...` : 'Exportar vídeo (.webm)'}
                </span>
              </Btn>
            )}
            <Btn type="button" onClick={onClose} aria-label="Fechar player" data-recording-close-btn="true">
              <IconClose size={14} />
            </Btn>
          </div>
        </ModalHeader>

        {verifyResult && (
          <VerifyBanner $valid={Boolean(verifyResult.valid)} data-recording-verify-result={String(Boolean(verifyResult.valid))}>
            <span>
              {verifyResult.valid ? '✓ Selo íntegro: ' : '✕ Alerta de integridade: '}
              {verifyResult.reason}
              {verifyResult.media_format === 'MP4'
                ? ' (MP4 H.264 íntegro)'
                : verifyResult.total_frames > 0
                  ? ` (${verifyResult.verified_frames}/${verifyResult.total_frames} quadros validados)`
                  : ''}
            </span>
            {verifyResult.computed_sha256 && (
              <span style={{ fontFamily: 'monospace', fontSize: '0.7rem' }}>
                SHA-256: {String(verifyResult.computed_sha256).slice(0, 16)}…
              </span>
            )}
          </VerifyBanner>
        )}

        {error && (
          <VerifyBanner $valid={false}>
            <span>{error}</span>
          </VerifyBanner>
        )}

        <BodyGrid>
          <PlayerStage>
            <CanvasWrap>
              {loading ? (
                <div style={{ color: '#94A3B8', fontSize: '0.84rem' }}>
                  Decifrando gravação criptografada (AES-256-GCM)...
                </div>
              ) : !hasPlayableMedia ? (
                <div style={{ color: '#94A3B8', fontSize: '0.84rem', textAlign: 'center', maxWidth: 380 }}>
                  {isExpiredPurged
                    ? 'O arquivo visual desta gravação já foi expurgado automaticamente pela política de retenção, mas o selo SHA-256 e os metadados de auditoria seguem preservados.'
                    : 'Nenhum quadro capturado para esta sessão (estação com agente anterior à v2.13.0 ou sessão encerrada antes do primeiro quadro).'}
                </div>
              ) : isMp4 ? (
                <>
                  {videoUrl && (
                    <video
                      ref={videoRef}
                      src={videoUrl}
                      playsInline
                      preload="auto"
                      data-recording-video="true"
                      onClick={togglePlayPause}
                      onLoadedMetadata={(e) => {
                        const dur = e.currentTarget.duration;
                        if (Number.isFinite(dur) && dur > 0) setVideoDurationSec(dur);
                        e.currentTarget.playbackRate = speed;
                      }}
                      onTimeUpdate={(e) => {
                        setVideoTimeSec(e.currentTarget.currentTime || 0);
                      }}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onEnded={() => setIsPlaying(false)}
                    />
                  )}
                  {videoLoading && (
                    <StageOverlay>Decifrando vídeo MP4 H.264 (AES-256-GCM)...</StageOverlay>
                  )}
                </>
              ) : (
                <>
                  <canvas ref={canvasRef} data-recording-canvas="true" />
                  {(frameLoading || exportingPct !== null) && (
                    <StageOverlay>
                      {exportingPct !== null
                        ? `Gerando vídeo .webm (${exportingPct}%)...`
                        : `Decifrando quadro #${frames[currentIdx]?.seq || 1}...`}
                    </StageOverlay>
                  )}
                </>
              )}
            </CanvasWrap>

            <ControlsBar>
              <ScrubberWrap>
                {totalDurationMs > 0 &&
                  windowEvents.map((ev, i) => {
                    const pct = Math.min(100, Math.max(0, (Number(ev.offset_ms || 0) / totalDurationMs) * 100));
                    return (
                      <span
                        key={`${ev.offset_ms}-${i}`}
                        className="win-marker"
                        style={{ left: `${pct}%` }}
                        title={`${formatMsClock(ev.offset_ms)} · ${ev.process_name}: ${ev.window_title}`}
                      />
                    );
                  })}
                {isMp4 ? (
                  <input
                    type="range"
                    aria-label="Linha do tempo da gravação MP4"
                    min={0}
                    max={Math.max(100, totalDurationMs)}
                    step={50}
                    value={Math.min(currentOffsetMs, Math.max(100, totalDurationMs))}
                    disabled={!videoUrl}
                    onChange={(e) => seekToOffsetMs(Number(e.target.value))}
                  />
                ) : (
                  <input
                    type="range"
                    aria-label="Linha do tempo da gravação"
                    min={0}
                    max={Math.max(0, frames.length - 1)}
                    value={Math.min(currentIdx, Math.max(0, frames.length - 1))}
                    disabled={frames.length === 0}
                    onChange={(e) => {
                      setIsPlaying(false);
                      setCurrentIdx(Number(e.target.value));
                    }}
                  />
                )}
              </ScrubberWrap>

              <ControlRow>
                <div className="ctrl-group">
                  <DarkBtn
                    type="button"
                    data-recording-play-btn="true"
                    disabled={isMp4 ? !videoUrl : frames.length === 0}
                    onClick={togglePlayPause}
                  >
                    {isPlaying ? <IconPause size={13} /> : <IconPlay size={13} />}
                    <span>{isPlaying ? 'Pausar' : 'Reproduzir'}</span>
                  </DarkBtn>
                  <DarkBtn
                    type="button"
                    disabled={isMp4 ? !videoUrl : frames.length === 0 || currentIdx <= 0}
                    onClick={() => stepRelative(-1)}
                    title={isMp4 ? 'Voltar 5 segundos (←)' : 'Quadro anterior (←)'}
                  >
                    <IconChevronLeft size={13} />
                  </DarkBtn>
                  <DarkBtn
                    type="button"
                    disabled={isMp4 ? !videoUrl : frames.length === 0 || currentIdx >= frames.length - 1}
                    onClick={() => stepRelative(1)}
                    title={isMp4 ? 'Avançar 5 segundos (→)' : 'Próximo quadro (→)'}
                  >
                    <IconChevronRight size={13} />
                  </DarkBtn>
                  <span className="time-readout" data-recording-time-readout="true">
                    {isMp4
                      ? `${formatMsClock(currentOffsetMs)} / ${formatMsClock(totalDurationMs)} · MP4 Fluido`
                      : `${formatMsClock(currentOffsetMs)} / ${formatMsClock(totalDurationMs)} · Quadro ${frames.length > 0 ? currentIdx + 1 : 0}/${frames.length}`}
                  </span>
                </div>

                <div className="ctrl-group">
                  {speedChoices.map((sp) => (
                    <DarkBtn
                      key={sp}
                      type="button"
                      $active={speed === sp}
                      data-recording-speed={sp}
                      onClick={() => setSpeed(sp)}
                    >
                      {sp}×
                    </DarkBtn>
                  ))}
                </div>
              </ControlRow>
            </ControlsBar>
          </PlayerStage>

          <Sidebar>
            <SideSectionHead>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <IconClock size={14} />
                <span>Janelas ativas na sessão</span>
              </span>
              <span style={{ fontSize: '0.68rem', color: '#64748B' }}>{windowEvents.length}</span>
            </SideSectionHead>

            <TimelineList data-recording-window-timeline="true">
              {windowEvents.length === 0 ? (
                <div style={{ padding: '18px 10px', fontSize: '0.75rem', color: '#64748B', textAlign: 'center' }}>
                  Nenhuma troca de janela registrada nesta sessão.
                </div>
              ) : (
                windowEvents.map((ev, idx) => (
                  <TimelineItem
                    key={`${ev.offset_ms}-${idx}`}
                    type="button"
                    $active={idx === activeWindowIdx}
                    data-recording-window-item={idx}
                    onClick={() => seekToOffsetMs(ev.offset_ms)}
                  >
                    <div className="tl-top">
                      <span className="tl-time">{formatMsClock(ev.offset_ms)}</span>
                      <span className="tl-proc">{ev.process_name || 'sistema'}</span>
                    </div>
                    <div className="tl-title" title={ev.window_title}>
                      {fixTextEncoding(ev.window_title || ev.process_name || 'Janela')}
                    </div>
                  </TimelineItem>
                ))
              )}
            </TimelineList>

            <CustodyBox>
              <div style={{ fontWeight: 700, color: '#1E2420' }}>Cadeia de Custódia (LGPD)</div>
              <div>
                Sessão: <strong style={{ fontFamily: 'monospace' }}>{String(sessionUuid).slice(0, 8)}</strong> · Retenção até{' '}
                <strong>{formatDatePt(recording?.retention_until)}</strong>
              </div>
              {recording?.sha256_hash && (
                <div className="hash-row">
                  <span title={recording.sha256_hash}>
                    SHA-256: {String(recording.sha256_hash).slice(0, 22)}…
                  </span>
                  <button
                    type="button"
                    style={{
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                      color: '#0F766E',
                      display: 'inline-flex',
                      alignItems: 'center',
                    }}
                    title="Copiar hash SHA-256 completo"
                    onClick={async () => {
                      const ok = await copyTextToClipboard(recording.sha256_hash);
                      if (!ok) return;
                      setCopiedHash(true);
                      setTimeout(() => setCopiedHash(false), 1600);
                    }}
                  >
                    {copiedHash ? <IconCheck size={12} /> : <IconCopy size={12} />}
                  </button>
                </div>
              )}
              <div style={{ fontSize: '0.67rem', color: '#64748B', lineHeight: 1.4 }}>
                Zero keylogger · Apenas telas da sessão autorizada · Este acesso ao player foi registrado na trilha de auditoria.
              </div>
            </CustodyBox>
          </Sidebar>
        </BodyGrid>
      </ModalCard>
    </Overlay>
  );
}
