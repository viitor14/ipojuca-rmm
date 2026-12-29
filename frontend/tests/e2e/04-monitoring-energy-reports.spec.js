import { test, expect } from '@playwright/test';
import {
  ADMIN_CREDS,
  seedLocalFixtures,
  attachErrorGuards,
  assertNoHorizontalOverflow,
  loginViaUi,
} from './helpers.js';

test.describe('Monitoramento, Energia, Relatórios Executivos e Configurações', () => {
  test.beforeAll(async ({ request }) => {
    await seedLocalFixtures(request);
  });

  test('alterna sub-abas e valida filtro de setor em Relatórios sem erros', async ({ page }) => {
    const guards = attachErrorGuards(page);
    await loginViaUi(page, ADMIN_CREDS);

    // Monitoramento -> Alertas
    await page.getByTestId('nav-monitoring-tab').click();
    await expect(page.getByRole('button', { name: /Alertas da frota/i })).toBeVisible();
    await page.waitForTimeout(300);
    await assertNoHorizontalOverflow(page);

    // Consumo de Energia
    await page.getByRole('button', { name: /Consumo de Energia/i }).click();
    await page.waitForTimeout(400);
    await assertNoHorizontalOverflow(page);

    // Relatórios Executivos + filtro de Setor
    await page.getByRole('button', { name: /^Relatórios$/i }).click();
    const sectorSelect = page.locator('[data-report-filter="sector"]');
    await expect(sectorSelect).toBeVisible({ timeout: 10_000 });
    const optCount = await sectorSelect.locator('option').count();
    expect(optCount).toBeGreaterThan(1);
    await sectorSelect.selectOption({ index: 1 });
    await page.waitForTimeout(400);
    await assertNoHorizontalOverflow(page);

    // Trilha de Auditoria
    await page.getByRole('button', { name: /Trilha de auditoria/i }).click();
    await page.waitForTimeout(400);
    await assertNoHorizontalOverflow(page);

    // Configurações
    await page.getByRole('button', { name: /^Configurações$/i }).first().click();
    await page.waitForTimeout(400);
    await assertNoHorizontalOverflow(page);

    guards.assertClean();
  });
});
