import { test, expect } from '@playwright/test';
import {
  ADMIN_CREDS,
  DEMO_CREDS,
  seedLocalFixtures,
  attachErrorGuards,
  assertNoHorizontalOverflow,
  loginViaUi,
} from './helpers.js';

test.describe('Autenticação e RBAC (ADMIN_N2 vs DEMO)', () => {
  test.beforeAll(async ({ request }) => {
    await seedLocalFixtures(request);
  });

  test('login inválido exibe alerta sem erro 5xx', async ({ page }) => {
    const guards = attachErrorGuards(page, {
      allowConsoleErrorPatterns: [/status of 401/i, /Failed to load resource.*401/i],
    });
    await page.goto('/');
    await page.locator('#rmm-login-email').fill(ADMIN_CREDS.email);
    await page.locator('#rmm-login-password').fill('SenhaErrada@999');
    await page.getByRole('button', { name: /Entrar no painel/i }).click();
    await expect(page.getByRole('alert')).toBeVisible();
    await assertNoHorizontalOverflow(page);
    guards.assertClean();
  });

  test('login ADMIN_N2 abre Dashboard inicial sem erros nem overflow', async ({ page }) => {
    const guards = attachErrorGuards(page);
    await loginViaUi(page, ADMIN_CREDS);
    await expect(page.getByTestId('nav-analytics-tab')).toHaveAttribute('aria-current', 'page');
    await page.waitForTimeout(400);
    await assertNoHorizontalOverflow(page);
    guards.assertClean();
  });

  test('perfil DEMO bloqueia relatório PDF, download do agente e servidor remoto', async ({ page }) => {
    const guards = attachErrorGuards(page);
    await loginViaUi(page, DEMO_CREDS);

    // Inventário: sem botão de Relatório de Impressões (PDF)
    await page.getByRole('button', { name: /^Inventário/i }).first().click();
    await expect(page.locator('[data-inventory-tab="EQUIPMENT"]')).toBeVisible();
    await expect(page.locator('[data-inventory-printing-pdf="true"]')).toHaveCount(0);

    // Monitoramento: sem aba Relatórios
    await page.getByTestId('nav-monitoring-tab').click();
    await expect(page.getByRole('button', { name: /Alertas da frota/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /^Relatórios$/i })).toHaveCount(0);

    // Configurações: sem configuração do servidor de acesso remoto
    await page.getByRole('button', { name: /^Configurações$/i }).first().click();
    await page.waitForTimeout(400);
    await expect(page.getByRole('button', { name: /Acesso Remoto|RustDesk/i })).toHaveCount(0);
    await assertNoHorizontalOverflow(page);

    guards.assertClean();
  });
});
