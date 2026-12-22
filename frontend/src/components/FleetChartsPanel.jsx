import React, { useMemo } from 'react';
import styled from 'styled-components';

const ChartsGrid = styled.section`
  display: grid;
  grid-template-columns: minmax(290px, 0.92fr) minmax(0, 1.48fr);
  gap: 14px;

  @media (max-width: 940px) {
    grid-template-columns: 1fr;
  }
`;

const ChartCard = styled.div`
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 15px 18px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
`;

const ChartHead = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  .ch-titles {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  h3 {
    margin: 0;
    font-size: 0.84rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
    letter-spacing: -0.01em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ch-sub {
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const InlineLegend = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 0.68rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  .lg-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
  }

  .lg-dot {
    width: 7px;
    height: 7px;
    border-radius: 2px;
    flex-shrink: 0;
  }
`;

const DonutBody = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  flex: 1;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }
`;

const DonutSvgWrap = styled.div`
  position: relative;
  width: 132px;
  height: 132px;
  flex-shrink: 0;

  svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
    display: block;
  }

  .donut-seg {
    cursor: pointer;
    transition: opacity 150ms ease, stroke-width 150ms ease;

    &:hover {
      opacity: 0.86;
    }
  }

  .donut-center {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    line-height: 1.05;
  }

  .dc-pct {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 1.38rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .dc-lbl {
    font-size: 0.66rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-top: 2px;
  }
`;

const DonutLegendList = styled.div`
  flex: 1;
  min-width: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const DonutLegendRow = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 9px;
  border-radius: 7px;
  border: 1px solid
    ${({ $active, $color }) =>
      $active ? `${$color}66` : 'transparent'};
  background: ${({ $active, $color }) =>
    $active ? `${$color}14` : 'transparent'};
  cursor: pointer;
  text-align: left;
  transition: background 140ms ease, border-color 140ms ease;

  &:hover {
    background: ${({ $active, $color, theme }) =>
      $active ? `${$color}1c` : theme.colors.bgSurfaceSubtle};
  }

  .dl-left {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
    font-size: 0.75rem;
    font-weight: ${({ $active }) => ($active ? 700 : 500)};
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .dl-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ $color }) => $color};
    flex-shrink: 0;
  }

  .dl-right {
    display: inline-flex;
    align-items: baseline;
    gap: 6px;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    flex-shrink: 0;
  }

  .dl-val {
    font-size: 0.78rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  .dl-pct {
    font-size: 0.67rem;
    color: ${({ theme }) => theme.colors.textMuted};
    min-width: 28px;
    text-align: right;
  }
`;

const DonutFoot = styled.div`
  padding-top: 8px;
  border-top: 1px solid rgba(30, 36, 32, 0.06);
  font-size: 0.69rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-variant-numeric: tabular-nums;
  line-height: 1.35;

  strong {
    color: ${({ theme }) => theme.colors.textPrimary};
    font-weight: 600;
  }
`;

const ColumnsWrap = styled.div`
  flex: 1;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
  min-height: 150px;
  padding: 6px 4px 0;
  overflow-x: auto;
  scrollbar-width: thin;
`;

const ColumnBtn = styled.button`
  flex: 1;
  min-width: 52px;
  max-width: 96px;
  border: none;
  background: transparent;
  padding: 0 2px 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  border-radius: 7px;
  transition: background 140ms ease;

  &:hover {
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  }

  .col-val {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-variant-numeric: tabular-nums;
    font-size: 0.72rem;
    font-weight: 700;
    color: ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : theme.colors.textPrimary};
    line-height: 1;
  }

  .col-track {
    width: 100%;
    max-width: 34px;
    height: 112px;
    border-radius: 5px 5px 2px 2px;
    background: rgba(30, 36, 32, 0.045);
    display: flex;
    flex-direction: column-reverse;
    overflow: hidden;
    box-shadow: ${({ $active }) =>
      $active ? '0 0 0 2px rgba(45, 106, 79, 0.55)' : 'none'};
    transition: box-shadow 140ms ease;
  }

  .col-seg {
    width: 100%;
    transition: height 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .col-lbl {
    width: 100%;
    font-size: 0.67rem;
    font-weight: ${({ $active }) => ($active ? 700 : 500)};
    color: ${({ $active, theme }) =>
      $active ? theme.colors.brandPrimary : theme.colors.textSecondary};
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding-bottom: 2px;
    border-bottom: 2px solid
      ${({ $active, theme }) =>
        $active ? theme.colors.brandPrimary : 'transparent'};
  }
`;

const EmptyChart = styled.div`
  flex: 1;
  min-height: 132px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.textMuted};
  text-align: center;
  padding: 12px;
`;

const SEG_COLORS = {
  NORMAL: '#2D6A4F',
  WARNING: '#B45309',
  CRITICAL: '#C81E1E',
  OFFLINE: '#94A3B8',
};

function shortenBarLabel(name, max = 11) {
  const clean = String(name || '').trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, max - 1).trimEnd() + '…';
}

export function FleetChartsPanel({
  machines = [],
  unitCounts = [],
  sectorCounts = [],
  unitFilter = 'ALL',
  sectorFilter = 'ALL',
  statusFilter = 'ALL',
  selectedUnitName = null,
  unitBarSubtitle = 'Clique em uma coluna para filtrar a unidade',
  onSelectStatus,
  onSelectUnit,
  onSelectSector,
}) {
  const health = useMemo(() => {
    let normal = 0;
    let warning = 0;
    let critical = 0;
    let offline = 0;
    for (const m of machines) {
      if (m.health_status === 'CRITICAL') critical += 1;
      else if (m.health_status === 'WARNING') warning += 1;
      else if (m.health_status === 'OFFLINE') offline += 1;
      else normal += 1;
    }
    const total = machines.length;
    const online = normal + warning + critical;
    const onlinePct = total > 0 ? Math.round((online / total) * 100) : 0;
    return { total, online, onlinePct, normal, warning, critical, offline };
  }, [machines]);

  const segments = useMemo(() => {
    const items = [
      { key: 'NORMAL', label: 'Saudáveis', count: health.normal, color: SEG_COLORS.NORMAL },
      { key: 'WARNING', label: 'Atenção', count: health.warning, color: SEG_COLORS.WARNING },
      { key: 'CRITICAL', label: 'Críticos', count: health.critical, color: SEG_COLORS.CRITICAL },
      { key: 'OFFLINE', label: 'Offline', count: health.offline, color: SEG_COLORS.OFFLINE },
    ];
    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    let offsetAcc = 0;
    return items.map((item) => {
      const pct = health.total > 0 ? (item.count / health.total) * 100 : 0;
      const dashLen = health.total > 0 ? (item.count / health.total) * circumference : 0;
      const seg = {
        ...item,
        pct: Math.round(pct),
        dashLen,
        circumference,
        offset: -offsetAcc,
      };
      offsetAcc += dashLen;
      return seg;
    });
  }, [health]);

  const isSectorMode = unitFilter !== 'ALL' && Boolean(selectedUnitName);

  const barItems = useMemo(() => {
    const source = isSectorMode ? sectorCounts : unitCounts;
    const nonZero = source.filter((item) => Number(item.total || 0) > 0);
    const chosen = (nonZero.length > 0 ? nonZero : source)
      .slice()
      .sort((a, b) => Number(b.total || 0) - Number(a.total || 0))
      .slice(0, 8);
    return chosen;
  }, [isSectorMode, sectorCounts, unitCounts]);

  const maxBarTotal = useMemo(
    () => Math.max(1, ...barItems.map((i) => Number(i.total || 0))),
    [barItems]
  );

  const handleToggleStatus = (key) => {
    if (!onSelectStatus) return;
    onSelectStatus(statusFilter === key ? 'ALL' : key);
  };

  return (
    <ChartsGrid aria-label="Gráficos de saúde e distribuição da frota">
      <ChartCard>
        <ChartHead>
          <div className="ch-titles">
            <h3>Saúde da frota</h3>
            <span className="ch-sub">Online inclui saudáveis, atenção e críticos</span>
          </div>
        </ChartHead>

        <DonutBody>
          <DonutSvgWrap>
            <svg viewBox="0 0 140 140" role="img" aria-label={`Saúde da frota: ${health.onlinePct}% online`}>
              <circle
                cx="70"
                cy="70"
                r="52"
                fill="none"
                stroke="rgba(30, 36, 32, 0.08)"
                strokeWidth="16"
              />
              {health.total > 0 &&
                segments
                  .filter((s) => s.count > 0)
                  .map((s) => {
                    const dimmed =
                      statusFilter !== 'ALL' &&
                      statusFilter !== s.key &&
                      !(statusFilter === 'ONLINE' && s.key !== 'OFFLINE') &&
                      !(statusFilter === 'ATTENTION' && (s.key === 'WARNING' || s.key === 'CRITICAL'));
                    return (
                      <circle
                        key={s.key}
                        className="donut-seg"
                        cx="70"
                        cy="70"
                        r="52"
                        fill="none"
                        stroke={s.color}
                        strokeWidth={statusFilter === s.key ? '19' : '16'}
                        strokeDasharray={`${s.dashLen} ${s.circumference - s.dashLen}`}
                        strokeDashoffset={s.offset}
                        opacity={dimmed ? 0.28 : 1}
                        onClick={() => handleToggleStatus(s.key)}
                      >
                        <title>{`${s.label}: ${s.count} (${s.pct}%) — clique para filtrar`}</title>
                      </circle>
                    );
                  })}
            </svg>
            <div className="donut-center">
              <span className="dc-pct">{health.onlinePct}%</span>
              <span className="dc-lbl">online</span>
            </div>
          </DonutSvgWrap>

          <DonutLegendList>
            {segments.map((s) => {
              const isActive = statusFilter === s.key;
              return (
                <DonutLegendRow
                  key={s.key}
                  type="button"
                  $active={isActive}
                  $color={s.color}
                  onClick={() => handleToggleStatus(s.key)}
                  title={`Filtrar estações: ${s.label}`}
                >
                  <span className="dl-left">
                    <span className="dl-dot" />
                    <span>{s.label}</span>
                  </span>
                  <span className="dl-right">
                    <span className="dl-val">{s.count}</span>
                    <span className="dl-pct">{s.pct}%</span>
                  </span>
                </DonutLegendRow>
              );
            })}
          </DonutLegendList>
        </DonutBody>

        <DonutFoot>
          <strong>Online: {health.online}</strong> ({health.normal} saudáveis · {health.warning} atenção · {health.critical} críticos) · <strong>Offline: {health.offline}</strong>
        </DonutFoot>
      </ChartCard>

      <ChartCard>
        <ChartHead>
          <div className="ch-titles">
            <h3>
              {isSectorMode
                ? `Setores — ${selectedUnitName}`
                : 'Distribuição por unidade (Top 8)'}
            </h3>
            <span className="ch-sub">
              {isSectorMode
                ? 'Clique em uma coluna para filtrar o setor'
                : unitBarSubtitle}
            </span>
          </div>
          <InlineLegend>
            <span className="lg-item">
              <span className="lg-dot" style={{ background: SEG_COLORS.NORMAL }} />
              Saudável
            </span>
            <span className="lg-item">
              <span className="lg-dot" style={{ background: SEG_COLORS.WARNING }} />
              Atenção
            </span>
            <span className="lg-item">
              <span className="lg-dot" style={{ background: SEG_COLORS.CRITICAL }} />
              Crítico
            </span>
            <span className="lg-item">
              <span className="lg-dot" style={{ background: SEG_COLORS.OFFLINE }} />
              Offline
            </span>
          </InlineLegend>
        </ChartHead>

        {barItems.length === 0 ? (
          <EmptyChart>
            Nenhuma {isSectorMode ? 'estação em setor' : 'unidade'} encontrada para os filtros atuais.
          </EmptyChart>
        ) : (
          <ColumnsWrap>
            {barItems.map((item) => {
              const total = Number(item.total || 0);
              const online = Number(item.normal || 0) + Number(item.warning || 0) + Number(item.critical || 0);
              const alerts = Number(item.warning || 0) + Number(item.critical || 0);
              const isActive = isSectorMode
                ? String(item.id) === String(sectorFilter)
                : String(item.id) === String(unitFilter);
              const hNormal = (Number(item.normal || 0) / maxBarTotal) * 100;
              const hWarn = (Number(item.warning || 0) / maxBarTotal) * 100;
              const hCrit = (Number(item.critical || 0) / maxBarTotal) * 100;
              const hOff = (Number(item.offline || 0) / maxBarTotal) * 100;
              return (
                <ColumnBtn
                  key={item.id}
                  type="button"
                  $active={isActive}
                  title={`${item.name}: ${total} PC(s) · ${online} ligado(s) (${alerts} em alerta) · ${item.offline || 0} desligado(s)`}
                  onClick={() => {
                    if (isSectorMode) {
                      onSelectSector?.(item.id, item.unitId);
                    } else {
                      onSelectUnit?.(item.id);
                    }
                  }}
                >
                  <span className="col-val">{total}</span>
                  <div className="col-track">
                    {hNormal > 0 && (
                      <div className="col-seg" style={{ height: `${hNormal}%`, background: SEG_COLORS.NORMAL }} />
                    )}
                    {hWarn > 0 && (
                      <div className="col-seg" style={{ height: `${hWarn}%`, background: SEG_COLORS.WARNING }} />
                    )}
                    {hCrit > 0 && (
                      <div className="col-seg" style={{ height: `${hCrit}%`, background: SEG_COLORS.CRITICAL }} />
                    )}
                    {hOff > 0 && (
                      <div className="col-seg" style={{ height: `${hOff}%`, background: SEG_COLORS.OFFLINE }} />
                    )}
                  </div>
                  <span className="col-lbl">{shortenBarLabel(item.name, isSectorMode ? 10 : 11)}</span>
                </ColumnBtn>
              );
            })}
          </ColumnsWrap>
        )}
      </ChartCard>
    </ChartsGrid>
  );
}
