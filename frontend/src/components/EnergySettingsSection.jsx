import React, { useCallback, useEffect, useState } from 'react';
import styled from 'styled-components';
import { fixTextEncoding } from '../styles/theme';
import { rmmApi } from '../services/api';
import { IconPower, IconCheck, IconMoon } from './Icons';
import { PowerSchedulesSection } from './PowerSchedulesSection';

const SubTabBar = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px;
  border-radius: 9px;
  background: ${({ theme }) => theme.colors.bgSurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  align-self: flex-start;
  max-width: 100%;
  overflow-x: auto;
  white-space: nowrap;
`;

const SubTabBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 14px;
  border-radius: 6px;
  border: none;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.brandPrimary : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? '#FFFFFF' : theme.colors.textSecondary};
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;

  &:hover:not(:disabled) {
    color: ${({ $active, theme }) => ($active ? '#FFFFFF' : theme.colors.textPrimary)};
  }
`;

const Card = styled.section`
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
    font-size: 0.96rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  p {
    margin: 3px 0 0;
    font-size: 0.78rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const CardBody = styled.div`
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 14px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }

  .full {
    grid-column: 1 / -1;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-size: 0.74rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  input,
  select {
    height: 36px;
    padding: 0 10px;
    border-radius: 6px;
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-size: 0.81rem;
  }

  .check-row {
    flex-direction: row;
    align-items: center;
    gap: 8px;
    cursor: pointer;

    input {
      width: 16px;
      height: 16px;
    }
  }
`;

const PresetBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 10px 12px;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  font-size: 0.74rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  button {
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textPrimary};
    border-radius: 6px;
    padding: 5px 9px;
    font-size: 0.72rem;
    font-weight: 600;
    cursor: pointer;

    &:hover:not(:disabled) {
      border-color: ${({ theme }) => theme.colors.brandPrimary};
      color: ${({ theme }) => theme.colors.brandPrimary};
    }
  }
`;

const DaysRow = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;

  button {
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    background: ${({ theme }) => theme.colors.bgSurface};
    color: ${({ theme }) => theme.colors.textSecondary};
    border-radius: 6px;
    padding: 5px 10px;
    font-size: 0.73rem;
    font-weight: 600;
    cursor: pointer;

    &.active {
      background: ${({ theme }) => theme.colors.brandPrimary};
      border-color: ${({ theme }) => theme.colors.brandPrimary};
      color: #ffffff;
    }
  }
`;

const PrimaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 15px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.brandPrimary};
  background: ${({ theme }) => theme.colors.brandPrimary};
  color: #ffffff;
  font-size: 0.79rem;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

const Notice = styled.div`
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.76rem;
  background: ${({ $err }) => ($err ? 'rgba(200,30,30,0.09)' : 'rgba(31,122,84,0.1)')};
  color: ${({ $err }) => ($err ? '#991B1B' : '#166534')};
  border: 1px solid ${({ $err }) => ($err ? 'rgba(200,30,30,0.25)' : 'rgba(31,122,84,0.25)')};
`;

const UnitTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.78rem;

  th {
    text-align: left;
    padding: 9px 12px;
    font-size: 0.69rem;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.textMuted};
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    background: ${({ theme }) => theme.colors.bgSurfaceSubtle};
  }

  td {
    padding: 9px 12px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
    vertical-align: middle;
  }

  tr:last-child td {
    border-bottom: none;
  }

  input[type='number'] {
    width: 68px;
    height: 30px;
    padding: 0 6px;
    border-radius: 5px;
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    font-size: 0.76rem;
  }
`;

const FLAG_SURCHARGES = {
  GREEN: 0,
  YELLOW: 0.01885,
  RED_1: 0.04463,
  RED_2: 0.07877,
};

const WEEKDAYS = [
  { id: 1, label: 'Seg' },
  { id: 2, label: 'Ter' },
  { id: 3, label: 'Qua' },
  { id: 4, label: 'Qui' },
  { id: 5, label: 'Sex' },
  { id: 6, label: 'Sáb' },
  { id: 7, label: 'Dom' },
];

export function EnergySettingsSection({
  token,
  currentUser,
  units = [],
  allMachines = [],
  initialSubTab = 'TARIFF',
  powerSyncNonce = 0,
}) {
  const isAdmin = currentUser?.role === 'ADMIN_N2';
  const [subTab, setSubTab] = useState(initialSubTab || 'TARIFF');

  useEffect(() => {
    if (initialSubTab) {
      setSubTab(initialSubTab);
    }
  }, [initialSubTab]);
  const [form, setForm] = useState({
    city_name: 'Ipojuca - PE',
    utility_provider: 'Neoenergia Pernambuco',
    kwh_tariff_brl: '1.12500',
    tariff_flag: 'GREEN',
    flag_surcharge_brl: '0.00000',
    work_start_hour: 7,
    work_end_hour: 17,
    work_days: [1, 2, 3, 4, 5],
    include_network_devices: true,
    co2_kg_per_kwh: '0.0385',
  });
  const [unitOverrides, setUnitOverrides] = useState({});
  const [saving, setSaving] = useState(false);
  const [savingUnitId, setSavingUnitId] = useState(null);
  const [notice, setNotice] = useState(null);

  const loadSettings = useCallback(async () => {
    if (!token) return;
    try {
      const res = await rmmApi.getEnergySettings(token);
      const s = res.settings || {};
      setForm({
        city_name: s.city_name || 'Ipojuca - PE',
        utility_provider: s.utility_provider || 'Neoenergia Pernambuco',
        kwh_tariff_brl: Number(s.kwh_tariff_brl ?? 1.125).toFixed(5),
        tariff_flag: s.tariff_flag || 'GREEN',
        flag_surcharge_brl: Number(s.flag_surcharge_brl ?? 0).toFixed(5),
        work_start_hour: Number(s.work_start_hour ?? 7),
        work_end_hour: Number(s.work_end_hour ?? 17),
        work_days: String(s.work_days || '1,2,3,4,5')
          .split(',')
          .map((n) => Number(n.trim()))
          .filter((n) => n >= 1 && n <= 7),
        include_network_devices: s.include_network_devices !== false,
        co2_kg_per_kwh: Number(s.co2_kg_per_kwh ?? 0.0385).toFixed(4),
      });
      setUnitOverrides(res.unit_overrides || {});
    } catch (err) {
      setNotice({ err: true, text: err.message });
    }
  }, [token]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const effectiveTariff =
    Number(form.kwh_tariff_brl || 0) +
    (form.tariff_flag === 'CUSTOM'
      ? Number(form.flag_surcharge_brl || 0)
      : FLAG_SURCHARGES[form.tariff_flag] || 0);

  const toggleDay = (d) => {
    if (!isAdmin) return;
    setForm((prev) => {
      const has = prev.work_days.includes(d);
      const next = has ? prev.work_days.filter((x) => x !== d) : [...prev.work_days, d].sort((a, b) => a - b);
      return { ...prev, work_days: next.length > 0 ? next : [1] };
    });
  };

  const handleSaveGlobal = async (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    setSaving(true);
    setNotice(null);
    try {
      await rmmApi.updateEnergySettings(token, {
        city_name: form.city_name,
        utility_provider: form.utility_provider,
        kwh_tariff_brl: Number(form.kwh_tariff_brl),
        tariff_flag: form.tariff_flag,
        flag_surcharge_brl:
          form.tariff_flag === 'CUSTOM'
            ? Number(form.flag_surcharge_brl)
            : FLAG_SURCHARGES[form.tariff_flag] || 0,
        work_start_hour: Number(form.work_start_hour),
        work_end_hour: Number(form.work_end_hour),
        work_days: form.work_days.join(','),
        include_network_devices: form.include_network_devices,
        co2_kg_per_kwh: Number(form.co2_kg_per_kwh),
      });
      setNotice({ err: false, text: 'Tarifa municipal e expediente salvos. Os custos do painel foram recalculados.' });
      await loadSettings();
    } catch (err) {
      setNotice({ err: true, text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleUnit24h = async (unitId, next24h) => {
    if (!isAdmin) return;
    setSavingUnitId(unitId);
    setNotice(null);
    try {
      const cur = unitOverrides[unitId] || {};
      await rmmApi.updateUnitEnergySettings(token, unitId, {
        ...cur,
        is_24h: next24h,
      });
      setNotice({ err: false, text: `Regime de expediente da unidade atualizado (${next24h ? '24 horas' : 'horário comercial'}).` });
      await loadSettings();
    } catch (err) {
      setNotice({ err: true, text: err.message });
    } finally {
      setSavingUnitId(null);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }} data-energy-settings="true">
      <SubTabBar>
        <SubTabBtn
          type="button"
          data-energy-settings-tab="TARIFF"
          $active={subTab === 'TARIFF'}
          onClick={() => setSubTab('TARIFF')}
        >
          <IconPower size={13} />
          <span>Tarifa &amp; Expediente</span>
        </SubTabBtn>
        <SubTabBtn
          type="button"
          data-energy-settings-tab="SHUTDOWN"
          $active={subTab === 'SHUTDOWN'}
          onClick={() => setSubTab('SHUTDOWN')}
        >
          <IconMoon size={13} />
          <span>Desligamento Automático</span>
        </SubTabBtn>
      </SubTabBar>

      {subTab === 'SHUTDOWN' ? (
        <PowerSchedulesSection
          token={token}
          currentUser={currentUser}
          units={units}
          allMachines={allMachines}
          powerSyncNonce={powerSyncNonce}
        />
      ) : (
        <>
          <Card>
        <CardHead>
          <div>
            <h2>
              <IconPower size={16} /> Tarifa Elétrica & Expediente Padrão
            </h2>
            <p>
              Defina o valor do kWh da concessionária local e o horário de funcionamento para calcular custo em R$ e desperdício fora do expediente.
            </p>
          </div>
          <div
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              background: 'rgba(45,106,79,0.1)',
              color: '#166534',
              fontFamily: 'monospace',
              fontWeight: 700,
              fontSize: '0.84rem',
            }}
          >
            Tarifa efetiva: R$ {effectiveTariff.toFixed(5)} / kWh
          </div>
        </CardHead>
        <CardBody>
          {notice && <Notice $err={notice.err}>{notice.text}</Notice>}

          <PresetBar>
            <strong>Referências Ipojuca-PE (Neoenergia Pernambuco · Grupo B3):</strong>
            <button
              type="button"
              disabled={!isAdmin}
              onClick={() =>
                setForm((p) => ({
                  ...p,
                  city_name: 'Ipojuca - PE',
                  utility_provider: 'Neoenergia Pernambuco',
                  kwh_tariff_brl: '1.12500',
                }))
              }
            >
              Com impostos (~R$ 1,125/kWh)
            </button>
            <button
              type="button"
              disabled={!isAdmin}
              onClick={() =>
                setForm((p) => ({
                  ...p,
                  city_name: 'Ipojuca - PE',
                  utility_provider: 'Neoenergia Pernambuco',
                  kwh_tariff_brl: '0.84400',
                }))
              }
            >
              Base ANEEL s/ tributos (R$ 0,844/kWh)
            </button>
          </PresetBar>

          <form onSubmit={handleSaveGlobal}>
            <Grid>
              <label>
                Cidade / Município
                <input
                  disabled={!isAdmin}
                  value={form.city_name}
                  onChange={(e) => setForm({ ...form, city_name: e.target.value })}
                />
              </label>

              <label>
                Concessionária
                <input
                  disabled={!isAdmin}
                  value={form.utility_provider}
                  onChange={(e) => setForm({ ...form, utility_provider: e.target.value })}
                />
              </label>

              <label>
                Tarifa base (R$ / kWh)
                <input
                  data-energy-input="tariff"
                  type="number"
                  step="0.00001"
                  min="0.05"
                  max="10"
                  disabled={!isAdmin}
                  value={form.kwh_tariff_brl}
                  onChange={(e) => setForm({ ...form, kwh_tariff_brl: e.target.value })}
                />
              </label>

              <label>
                Bandeira tarifária ANEEL
                <select
                  data-energy-input="flag"
                  disabled={!isAdmin}
                  value={form.tariff_flag}
                  onChange={(e) => {
                    const f = e.target.value;
                    setForm({
                      ...form,
                      tariff_flag: f,
                      flag_surcharge_brl:
                        f === 'CUSTOM'
                          ? form.flag_surcharge_brl
                          : Number(FLAG_SURCHARGES[f] || 0).toFixed(5),
                    });
                  }}
                >
                  <option value="GREEN">Verde (+R$ 0,00000 / kWh)</option>
                  <option value="YELLOW">Amarela (+R$ 0,01885 / kWh)</option>
                  <option value="RED_1">Vermelha Patamar 1 (+R$ 0,04463 / kWh)</option>
                  <option value="RED_2">Vermelha Patamar 2 (+R$ 0,07877 / kWh)</option>
                  <option value="CUSTOM">Adicional personalizado</option>
                </select>
              </label>

              {form.tariff_flag === 'CUSTOM' && (
                <label>
                  Adicional de bandeira (R$ / kWh)
                  <input
                    type="number"
                    step="0.00001"
                    min="0"
                    max="2"
                    disabled={!isAdmin}
                    value={form.flag_surcharge_brl}
                    onChange={(e) => setForm({ ...form, flag_surcharge_brl: e.target.value })}
                  />
                </label>
              )}

              <label>
                Início do expediente padrão (hora)
                <input
                  type="number"
                  min={0}
                  max={23}
                  disabled={!isAdmin}
                  value={form.work_start_hour}
                  onChange={(e) => setForm({ ...form, work_start_hour: Number(e.target.value) })}
                />
              </label>

              <label>
                Fim do expediente padrão (hora)
                <input
                  type="number"
                  min={1}
                  max={24}
                  disabled={!isAdmin}
                  value={form.work_end_hour}
                  onChange={(e) => setForm({ ...form, work_end_hour: Number(e.target.value) })}
                />
              </label>

              <label className="full">
                Dias úteis padrão
                <DaysRow>
                  {WEEKDAYS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      disabled={!isAdmin}
                      className={form.work_days.includes(d.id) ? 'active' : ''}
                      onClick={() => toggleDay(d.id)}
                    >
                      {d.label}
                    </button>
                  ))}
                </DaysRow>
              </label>

              <label>
                Fator de emissão CO₂ (kg / kWh · Brasil SIN)
                <input
                  type="number"
                  step="0.0001"
                  min="0"
                  max="2"
                  disabled={!isAdmin}
                  value={form.co2_kg_per_kwh}
                  onChange={(e) => setForm({ ...form, co2_kg_per_kwh: e.target.value })}
                />
              </label>

              <label className="check-row" style={{ alignSelf: 'end', paddingBottom: 8 }}>
                <input
                  type="checkbox"
                  disabled={!isAdmin}
                  checked={form.include_network_devices}
                  onChange={(e) => setForm({ ...form, include_network_devices: e.target.checked })}
                />
                Incluir impressoras, switches, roteadores e nobreaks no cálculo das unidades
              </label>
            </Grid>

            {isAdmin && (
              <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
                <PrimaryBtn type="submit" disabled={saving} data-energy-save-btn="true">
                  <IconCheck size={14} /> {saving ? 'Salvando...' : 'Salvar tarifa e expediente'}
                </PrimaryBtn>
              </div>
            )}
          </form>
        </CardBody>
      </Card>

      <Card>
        <CardHead>
          <div>
            <h2>Regime de Funcionamento por Unidade (24h × Comercial)</h2>
            <p>
              Marque UPAs, maternidades ou unidades de plantão como <strong>24 horas</strong> para que o turno noturno não seja classificado como desperdício fora do expediente.
            </p>
          </div>
        </CardHead>
        <div style={{ overflowX: 'auto' }}>
          <UnitTable>
            <thead>
              <tr>
                <th>Unidade de saúde</th>
                <th>Bairro</th>
                <th>Regime atual</th>
                <th style={{ textAlign: 'right' }}>Operação 24h</th>
              </tr>
            </thead>
            <tbody>
              {units.map((u) => {
                const ov = unitOverrides[u.id] || {};
                const is24 = Boolean(ov.is_24h);
                return (
                  <tr key={u.id}>
                    <td style={{ fontWeight: 700 }}>{fixTextEncoding(u.name)}</td>
                    <td style={{ color: '#64748B' }}>{fixTextEncoding(u.neighborhood || 'Ipojuca')}</td>
                    <td>
                      {is24
                        ? 'Plantão 24 horas (7 dias/semana)'
                        : `Padrão (${form.work_start_hour}h–${form.work_end_hour}h)`}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, cursor: isAdmin ? 'pointer' : 'default' }}>
                        <input
                          type="checkbox"
                          data-unit-24h-toggle={u.id}
                          disabled={!isAdmin || savingUnitId === u.id}
                          checked={is24}
                          onChange={(e) => handleToggleUnit24h(u.id, e.target.checked)}
                        />
                        <span style={{ fontSize: '0.74rem', fontWeight: 600 }}>24h</span>
                      </label>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </UnitTable>
        </div>
      </Card>
        </>
      )}
    </div>
  );
}
