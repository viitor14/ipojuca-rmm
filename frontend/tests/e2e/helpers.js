import { expect } from '@playwright/test';

export const API_BASE = 'http://127.0.0.1:4010';
export const ADMIN_CREDS = {
  email: 'admin@ipojuca.pe.gov.br',
  password: 'Admin@Rmm2026',
};
export const DEMO_CREDS = {
  email: 'demo.e2e@ipojuca.local',
  password: 'DemoE2E@2026',
};

let seedPromise = null;

/**
 * Popula dados mínimos e idempotentes exclusivamente no backend local DB_MODE=memory (:4010).
 * Nunca aponta para a VPS de produção.
 */
export async function seedLocalFixtures(request) {
  if (seedPromise) return seedPromise;
  seedPromise = (async () => {
    const loginRes = await request.post(`${API_BASE}/api/auth/login`, {
      data: ADMIN_CREDS,
    });
    expect(loginRes.ok(), 'Login admin no seed local deve retornar 2xx').toBeTruthy();
    const { token } = await loginRes.json();
    const adminHdr = { Authorization: `Bearer ${token}` };

    // Usuário DEMO idempotente
    const userRes = await request.post(`${API_BASE}/api/users`, {
      headers: adminHdr,
      data: {
        name: 'Cliente Demo E2E',
        email: DEMO_CREDS.email,
        password: DEMO_CREDS.password,
        role: 'DEMO',
      },
    });
    if (!userRes.ok() && userRes.status() !== 409) {
      throw new Error(`Falha ao criar usuário DEMO E2E: HTTP ${userRes.status()}`);
    }

    // Duas estações de teste (1 saudável + 1 crítica)
    const stations = [
      {
        agent_uuid: 'agt-e2e-normal-01',
        agent_token: 'tok-e2e-normal-01',
        unit_id: 1,
        sector_id: 1,
        hostname: 'PC-E2E-REC01',
        ip_address: '10.200.99.10',
        serial_number: 'SN-E2E-REC01',
        ram_usage_pct: 42,
        cpu_usage_pct: 18,
        disk_usage_pct: 48,
      },
      {
        agent_uuid: 'agt-e2e-crit-02',
        agent_token: 'tok-e2e-crit-02',
        unit_id: 1,
        sector_id: 2,
        hostname: 'PC-E2E-CONS02',
        ip_address: '10.200.99.11',
        serial_number: 'SN-E2E-CONS02',
        ram_usage_pct: 92,
        cpu_usage_pct: 61,
        disk_usage_pct: 88,
      },
    ];

    for (const st of stations) {
      const hbRes = await request.post(`${API_BASE}/api/heartbeat`, {
        data: {
          agent_uuid: st.agent_uuid,
          agent_token: st.agent_token,
          enrollment_key: 'rmm-ipojuca-enroll-2026',
          agent_version: '2.22.0-native-exe',
          unit_id: st.unit_id,
          sector_id: st.sector_id,
          inventory: {
            hostname: st.hostname,
            ip_address: st.ip_address,
            serial_number: st.serial_number,
            cpu_model: 'Intel Core i5-11500',
            ram_total_mb: 8192,
            disk_type: 'SSD NVMe',
            os_name: 'Windows 11 Pro',
          },
          metrics: {
            cpu_usage_pct: st.cpu_usage_pct,
            ram_usage_pct: st.ram_usage_pct,
            disk_usage_pct: st.disk_usage_pct,
            temperature_c: 44,
          },
        },
      });
      expect(hbRes.ok(), `Heartbeat ${st.hostname} deve retornar 2xx`).toBeTruthy();
    }

    // Uma impressora com histórico SNMP na unidade 1
    const netListRes = await request.get(`${API_BASE}/api/network/devices`, {
      headers: adminHdr,
    });
    const netJson = await netListRes.json();
    let printer = (netJson.devices || []).find((d) => d.ip_address === '10.200.99.51');
    if (!printer) {
      const createRes = await request.post(`${API_BASE}/api/network/devices`, {
        headers: adminHdr,
        data: {
          unit_id: 1,
          sector_id: 1,
          name: 'Impressora E2E Recepção',
          device_type: 'PRINTER',
          ip_address: '10.200.99.51',
          mac_address: 'AA:BB:CC:DD:99:51',
          model: 'Canon iR1643i II',
        },
      });
      expect(createRes.ok(), 'Cadastro de impressora E2E deve retornar 2xx').toBeTruthy();
      printer = (await createRes.json()).device;

      const agentHdr = {
        'X-Agent-Uuid': 'agt-e2e-normal-01',
        'X-Agent-Token': 'tok-e2e-normal-01',
      };
      await request.post(`${API_BASE}/api/agent/network-probe-report`, {
        headers: agentHdr,
        data: {
          reports: [
            { device_id: printer.id, reachable: true, latency_ms: 3, metrics: { page_count: 100 } },
          ],
        },
      });
      await request.post(`${API_BASE}/api/agent/network-probe-report`, {
        headers: agentHdr,
        data: {
          reports: [
            { device_id: printer.id, reachable: true, latency_ms: 3, metrics: { page_count: 115 } },
          ],
        },
      });
    }
  })().catch((err) => {
    seedPromise = null;
    throw err;
  });

  return seedPromise;
}

export function attachErrorGuards(page, { allowConsoleErrorPatterns = [] } = {}) {
  const consoleErrors = [];
  const pageErrors = [];
  const http5xx = [];
  const http404 = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text();
      if (allowConsoleErrorPatterns.some((re) => re.test(text))) return;
      consoleErrors.push(text);
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message || String(err));
  });
  page.on('response', (res) => {
    if (res.status() >= 500) {
      http5xx.push(`${res.status()} ${res.url()}`);
    } else if (res.status() === 404) {
      http404.push(`${res.status()} ${res.url()}`);
    }
  });

  return {
    assertClean() {
      expect(pageErrors, `pageerror detectado: ${pageErrors.join(' | ')}`).toEqual([]);
      expect(http5xx, `HTTP 5xx detectado: ${http5xx.join(' | ')}`).toEqual([]);
      expect(http404, `HTTP 404 detectado: ${http404.join(' | ')}`).toEqual([]);
      expect(consoleErrors, `console.error detectado: ${consoleErrors.join(' | ')}`).toEqual([]);
    },
  };
}

export async function assertNoHorizontalOverflow(page) {
  const info = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(
    info.scrollWidth,
    `Overflow horizontal detectado: scrollWidth=${info.scrollWidth} > innerWidth=${info.innerWidth}`
  ).toBeLessThanOrEqual(info.innerWidth + 2);
}

export async function assertModalGeometry(page, modalSelector) {
  const modal = page.locator(modalSelector).first();
  await expect(modal).toBeVisible();

  const metrics = await modal.evaluate((el) => {
    const mRect = el.getBoundingClientRect();
    const foot = el.querySelector('.m-foot');
    const fRect = foot ? foot.getBoundingClientRect() : null;
    const body = el.querySelector('.m-body');
    const bStyle = body ? window.getComputedStyle(body) : null;
    return {
      innerHeight: window.innerHeight,
      modalBottom: mRect.bottom,
      modalTop: mRect.top,
      hasFoot: Boolean(foot),
      footBottom: fRect ? fRect.bottom : null,
      footTop: fRect ? fRect.top : null,
      bodyScrollable: body ? body.scrollHeight > body.clientHeight + 1 : false,
      bodyOverflowY: bStyle ? bStyle.overflowY : null,
    };
  });

  expect(
    metrics.modalTop,
    `Modal ${modalSelector} cortado no topo (${metrics.modalTop}px)`
  ).toBeGreaterThanOrEqual(-2);
  expect(
    metrics.modalBottom,
    `Modal ${modalSelector} ultrapassou a viewport (${metrics.modalBottom}px > ${metrics.innerHeight}px)`
  ).toBeLessThanOrEqual(metrics.innerHeight + 2);

  if (metrics.hasFoot) {
    expect(
      metrics.footBottom,
      `Rodapé .m-foot de ${modalSelector} cortado fora da tela (${metrics.footBottom}px > ${metrics.innerHeight}px)`
    ).toBeLessThanOrEqual(metrics.innerHeight + 2);
  }
  if (metrics.bodyScrollable) {
    expect(
      ['auto', 'scroll'],
      `Corpo .m-body de ${modalSelector} precisa ter scroll ativo (atual: ${metrics.bodyOverflowY})`
    ).toContain(metrics.bodyOverflowY);
  }
}

export async function loginViaUi(page, creds = ADMIN_CREDS) {
  await page.goto('/');
  await expect(page.locator('#rmm-login-email')).toBeVisible();
  await page.locator('#rmm-login-email').fill(creds.email);
  await page.locator('#rmm-login-password').fill(creds.password);
  await page.getByRole('button', { name: /Entrar no painel/i }).click();
  await expect(page.getByTestId('nav-analytics-tab')).toBeVisible({ timeout: 15_000 });
}
