import { fixTextEncoding } from '../styles/theme';
import {
  NO_NEIGHBORHOOD_KEY,
  formatNeighborhoodLabel,
  getUnitNeighborhoodKey,
} from '../components/UnitNeighborhoodPicker';

export function formatDateKeyInTz(date, tz = 'America/Recife') {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

export function formatBrl(val, digits = 2) {
  const num = Number(val || 0);
  const safe = Number.isFinite(num) ? num : 0;
  return `R$ ${safe.toLocaleString('pt-BR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

export function formatWattsShort(watts) {
  const w = Number(watts || 0);
  if (!Number.isFinite(w) || w <= 0) return '0 W';
  if (w >= 1000) {
    return `${(w / 1000).toFixed(2).replace('.', ',')} kW`;
  }
  return `${Math.round(w)} W`;
}

function emptyBucketSummary() {
  return {
    totalBrl: 0,
    workBrl: 0,
    afterHoursBrl: 0,
    totalKwh: 0,
    workKwh: 0,
    afterHoursKwh: 0,
    hasData: false,
  };
}

function shiftDateKey(dateKey, deltaDays) {
  const [y, m, d] = String(dateKey).split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  dt.setUTCDate(dt.getUTCDate() + deltaDays);
  return dt.toISOString().slice(0, 10);
}

/**
 * Consolida leitura imediata de energia (online agora, ontem dentro/fora do expediente,
 * últimos 7 dias vs semana passada, custo dos equipamentos desligados e ranking por localidade).
 * 100% derivado dos dados reais retornados por GET /api/energy/overview.
 */
export function computeEnergyInsights(
  overview30d,
  activeOverview,
  { neighborhoodFilter = 'ALL', unitFilter = 'ALL' } = {}
) {
  const base = activeOverview || overview30d;
  const hist = overview30d || activeOverview;
  if (!base) return null;

  const settings = base.settings || {};
  const tz = hist?.settings?.timezone || settings.timezone || 'America/Recife';
  const effectiveTariff = Number(settings.effective_tariff_brl || 1.125);
  const allByUnit = Array.isArray(base.by_unit) ? base.by_unit : [];

  const scopedUnits = allByUnit.filter((u) => {
    if (unitFilter !== 'ALL' && String(u.unit_id) !== String(unitFilter)) return false;
    if (neighborhoodFilter !== 'ALL') {
      const nk = getUnitNeighborhoodKey({ neighborhood: u.neighborhood });
      if (nk !== neighborhoodFilter) return false;
    }
    return true;
  });

  const scopedUnitIds = new Set(scopedUnits.map((u) => Number(u.unit_id)));

  let liveWatts = 0;
  let onlineMachines = 0;
  let totalMachines = 0;
  let onlineNet = 0;
  let totalNet = 0;
  let installedWatts = 0;
  let installedMonthBrl = 0;
  let installedDayBrl = 0;
  let installedHourBrl = 0;
  let periodKwh = 0;
  let periodCostBrl = 0;
  let afterHoursKwh = 0;
  let afterHoursCostBrl = 0;

  const localityMap = new Map();

  for (const u of scopedUnits) {
    const uLiveW = Number(u.live_watts || 0);
    const uInstW = Number(u.installed_watts || 0);
    const uOnlineM = Number(u.online_machines || 0);
    const uTotalM = Number(u.total_machines || 0);
    const uOnlineN = Number(u.online_network_devices || 0);
    const uTotalN = Number(u.total_network_devices || 0);
    const uPeriodKwh = Number(u.period_kwh || 0);
    const uPeriodBrl = Number(u.period_cost_brl || 0);
    const uAfterKwh = Number(u.after_hours_kwh || 0);
    const uAfterBrl = Number(u.after_hours_cost_brl || 0);
    const uEffTariff = Number(u.effective_tariff_brl || effectiveTariff);

    liveWatts += uLiveW;
    installedWatts += uInstW;
    onlineMachines += uOnlineM;
    totalMachines += uTotalM;
    onlineNet += uOnlineN;
    totalNet += uTotalN;
    periodKwh += uPeriodKwh;
    periodCostBrl += uPeriodBrl;
    afterHoursKwh += uAfterKwh;
    afterHoursCostBrl += uAfterBrl;
    installedMonthBrl += Number(u.installed_month_brl || 0);
    installedDayBrl += Number(u.installed_day_brl || 0);
    installedHourBrl += Number(u.installed_hour_brl || 0);

    const nk = getUnitNeighborhoodKey({ neighborhood: u.neighborhood });
    if (!localityMap.has(nk)) {
      localityMap.set(nk, {
        key: nk,
        label: formatNeighborhoodLabel(nk),
        unitsCount: 0,
        onlineAssets: 0,
        totalAssets: 0,
        offlineAssets: 0,
        liveWatts: 0,
        liveCostPerHourBrl: 0,
        periodKwh: 0,
        periodCostBrl: 0,
        afterHoursKwh: 0,
        afterHoursCostBrl: 0,
        workCostBrl: 0,
        installedWatts: 0,
        installedMonthBrl: 0,
      });
    }
    const loc = localityMap.get(nk);
    loc.unitsCount += 1;
    loc.onlineAssets += uOnlineM + uOnlineN;
    loc.totalAssets += uTotalM + uTotalN;
    loc.offlineAssets = Math.max(0, loc.totalAssets - loc.onlineAssets);
    loc.liveWatts += uLiveW;
    loc.liveCostPerHourBrl += (uLiveW / 1000) * uEffTariff;
    loc.periodKwh += uPeriodKwh;
    loc.periodCostBrl += uPeriodBrl;
    loc.afterHoursKwh += uAfterKwh;
    loc.afterHoursCostBrl += uAfterBrl;
    loc.workCostBrl = Math.max(0, loc.periodCostBrl - loc.afterHoursCostBrl);
    loc.installedWatts += uInstW;
    loc.installedMonthBrl += Number(u.installed_month_brl || 0);
  }

  const onlineAssets = onlineMachines + onlineNet;
  const totalAssets = totalMachines + totalNet;
  const offlineAssets = Math.max(0, totalAssets - onlineAssets);
  const offlineMachines = Math.max(0, totalMachines - onlineMachines);
  const liveCostPerHourBrl = (liveWatts / 1000) * effectiveTariff;
  const offlineSavedWatts = Math.max(0, installedWatts - liveWatts);
  const offlineSavedPerHourBrl = (offlineSavedWatts / 1000) * effectiveTariff;
  const workKwh = Math.max(0, periodKwh - afterHoursKwh);
  const workCostBrl = Math.max(0, periodCostBrl - afterHoursCostBrl);
  const afterHoursPct = periodKwh > 0 ? Math.round((afterHoursKwh / periodKwh) * 1000) / 10 : 0;

  // Custo histórico acumulado no período pelos equipamentos atualmente OFF
  let offlineHistoricalCostBrl = 0;
  let offlineHistoricalKwh = 0;
  let offlineWithCostCount = 0;
  for (const c of base.top_consumers || []) {
    if (!scopedUnitIds.has(Number(c.unit_id))) continue;
    if (c.is_online) continue;
    const cost = Number(c.period_cost_brl || 0);
    const kwh = Number(c.period_kwh || 0);
    if (cost > 0 || kwh > 0) offlineWithCostCount += 1;
    offlineHistoricalCostBrl += cost;
    offlineHistoricalKwh += kwh;
  }

  // Proporção para série diária quando filtrado por localidade (pois time_series vem agregada por unidade ou global)
  let seriesRatio = 1;
  let isScaledEstimate = false;
  if (neighborhoodFilter !== 'ALL' && unitFilter === 'ALL' && hist?.by_unit?.length) {
    const totalHistCost = hist.by_unit.reduce((acc, u) => acc + Number(u.period_cost_brl || 0), 0);
    const scopedHistCost = hist.by_unit
      .filter((u) => getUnitNeighborhoodKey({ neighborhood: u.neighborhood }) === neighborhoodFilter)
      .reduce((acc, u) => acc + Number(u.period_cost_brl || 0), 0);
    if (totalHistCost > 0) {
      seriesRatio = Math.min(1, Math.max(0, scopedHistCost / totalHistCost));
      isScaledEstimate = true;
    } else {
      const totalInstW = hist.by_unit.reduce((acc, u) => acc + Number(u.installed_watts || 0), 0);
      const scopedInstW = hist.by_unit
        .filter((u) => getUnitNeighborhoodKey({ neighborhood: u.neighborhood }) === neighborhoodFilter)
        .reduce((acc, u) => acc + Number(u.installed_watts || 0), 0);
      if (totalInstW > 0) {
        seriesRatio = Math.min(1, Math.max(0, scopedInstW / totalInstW));
        isScaledEstimate = true;
      }
    }
  }

  // Série diária (hoje, ontem, últimos 7 dias vs semana anterior)
  const todayKey = formatDateKeyInTz(new Date(), tz);
  const yesterdayKey = shiftDateKey(todayKey, -1);
  const week1Start = shiftDateKey(todayKey, -7);
  const week2Start = shiftDateKey(todayKey, -14);
  const week2End = shiftDateKey(todayKey, -8);

  const today = emptyBucketSummary();
  const yesterday = emptyBucketSummary();
  const thisWeek7d = emptyBucketSummary();
  const lastWeek7d = emptyBucketSummary();

  const applyBucketTo = (target, b) => {
    const totalKwh = Number(b.total_kwh || 0) * seriesRatio;
    const afterKwh = Number(b.after_hours_kwh || 0) * seriesRatio;
    const workKwhVal = Math.max(0, Number(b.work_kwh ?? totalKwh - afterKwh) * seriesRatio);
    const totalBrl = Number(b.cost_brl || 0) * seriesRatio;
    const afterRatio = totalKwh > 0 ? Math.min(1, Math.max(0, afterKwh / totalKwh)) : 0;
    const afterBrl = totalBrl * afterRatio;
    const workBrl = Math.max(0, totalBrl - afterBrl);

    target.totalBrl += totalBrl;
    target.workBrl += workBrl;
    target.afterHoursBrl += afterBrl;
    target.totalKwh += totalKwh;
    target.workKwh += workKwhVal;
    target.afterHoursKwh += afterKwh;
    if (totalKwh > 0 || totalBrl > 0) target.hasData = true;
  };

  const histSeries = hist && Number(hist.days || 0) >= 7 && Array.isArray(hist.time_series)
    ? hist.time_series
    : [];

  for (const b of histSeries) {
    const key = String(b.key || '');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) continue;
    if (key === todayKey) {
      applyBucketTo(today, b);
    } else if (key === yesterdayKey) {
      applyBucketTo(yesterday, b);
    }
    if (key >= week1Start && key <= yesterdayKey) {
      applyBucketTo(thisWeek7d, b);
    } else if (key >= week2Start && key <= week2End) {
      applyBucketTo(lastWeek7d, b);
    }
  }

  // Fallback se ainda não há dados fechados em ontem mas há hoje: não inventa valor em ontem, apenas mantém hasData=false
  const weekDeltaPct =
    lastWeek7d.totalBrl > 0.05
      ? Math.round(((thisWeek7d.totalBrl - lastWeek7d.totalBrl) / lastWeek7d.totalBrl) * 100)
      : null;

  const byLocality = [...localityMap.values()]
    .map((loc) => ({
      ...loc,
      label: fixTextEncoding(loc.label),
      afterHoursPct: loc.periodKwh > 0 ? Math.round((loc.afterHoursKwh / loc.periodKwh) * 1000) / 10 : 0,
    }))
    .sort((a, b) => {
      if (b.periodCostBrl !== a.periodCostBrl) return b.periodCostBrl - a.periodCostBrl;
      if (b.liveWatts !== a.liveWatts) return b.liveWatts - a.liveWatts;
      if (a.key === NO_NEIGHBORHOOD_KEY) return 1;
      if (b.key === NO_NEIGHBORHOOD_KEY) return -1;
      return a.label.localeCompare(b.label, 'pt-BR');
    });

  const periodDays = Number(base.days || 30);
  const monthlyFactor = periodDays === 30 ? 1 : 30 / Math.max(1, periodDays);
  const projectedMonthCostBrl =
    periodCostBrl > 0 ? periodCostBrl * monthlyFactor : installedMonthBrl;

  return {
    effectiveTariff,
    timezone: tz,
    cityName: settings.city_name || 'Ipojuca - PE',
    utilityProvider: settings.utility_provider || 'Neoenergia PE',
    workStartHour: settings.work_start_hour ?? 7,
    workEndHour: settings.work_end_hour ?? 17,
    scopedUnits,
    byLocality,
    liveWatts,
    liveCostPerHourBrl,
    onlineMachines,
    totalMachines,
    offlineMachines,
    onlineNet,
    totalNet,
    onlineAssets,
    totalAssets,
    offlineAssets,
    installedWatts,
    installedHourBrl,
    installedDayBrl,
    installedMonthBrl,
    offlineSavedWatts,
    offlineSavedPerHourBrl,
    offlineHistoricalCostBrl,
    offlineHistoricalKwh,
    offlineWithCostCount,
    periodDays,
    periodKwh,
    periodCostBrl,
    workKwh,
    workCostBrl,
    afterHoursKwh,
    afterHoursCostBrl,
    afterHoursPct,
    projectedMonthCostBrl,
    estimatedMonthlySavingsBrl: afterHoursCostBrl * monthlyFactor,
    today,
    yesterday,
    thisWeek7d,
    lastWeek7d,
    weekDeltaPct,
    isScaledEstimate,
    hasMeasuredHistory: histSeries.length > 0 || Boolean(base.real_consumption?.has_measured_history),
  };
}
