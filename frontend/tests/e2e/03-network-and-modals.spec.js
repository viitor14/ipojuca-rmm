import { test, expect } from '@playwright/test';
import {
  ADMIN_CREDS,
  seedLocalFixtures,
  attachErrorGuards,
  assertNoHorizontalOverflow,
  assertModalGeometry,
  loginViaUi,
} from './helpers.js';

test.describe('Impressoras, Ativos de Rede e Geometria de Modais', () => {
  test.beforeAll(async ({ request }) => {
    await seedLocalFixtures(request);
  });

  test('valida scroll e rodapé visível em Cadastro, Descoberta LAN e Sondas', async ({ page }) => {
    const guards = attachErrorGuards(page);
    await loginViaUi(page, ADMIN_CREDS);

    await page.getByRole('button', { name: /^Inventário/i }).first().click();
    await page.locator('[data-inventory-tab="PRINTERS"]').click();
    await expect(page.getByText('Impressora E2E Recepção')).toBeVisible({ timeout: 10_000 });
    await assertNoHorizontalOverflow(page);

    // 1. Modal Cadastrar Impressora (garante botão Cadastrar e sondar visível + scroll ativo em .m-body)
    await page.locator('[data-netdev-action="create"]').click();
    await assertModalGeometry(page, '[data-netdev-modal="editor"]');
    await expect(page.getByRole('button', { name: /Cadastrar e sondar/i })).toBeVisible();
    await page.locator('[data-netdev-modal="editor"]').getByRole('button', { name: /^Cancelar$/i }).click();
    await expect(page.locator('[data-netdev-modal="editor"]')).toHaveCount(0);

    // 2. Modal Descobrir equipamentos na LAN (banner sem sufixo -native-exe)
    await page.locator('[data-netdev-action="discover"]').click();
    await assertModalGeometry(page, '[data-netdev-modal="discovery"]');
    await expect(page.locator('[data-netdev-modal="discovery"]')).not.toContainText('-native-exe');
    await page.locator('[data-netdev-modal="discovery"]').getByRole('button', { name: /^Fechar$/i }).click();

    // 3. Modal Configurar Sonda Local
    await page.locator('[data-netdev-action="probes"]').click();
    await assertModalGeometry(page, '[data-netdev-modal="probe-config"]');
    await expect(page.getByRole('button', { name: /Salvar configuração/i })).toBeVisible();
    await page.locator('[data-netdev-modal="probe-config"]').getByRole('button', { name: /^Fechar$/i }).click();

    // 4. Sub-aba Ativos de Rede (sem impressoras)
    await page.locator('[data-inventory-tab="NETWORK_DEVICES"]').click();
    await page.waitForTimeout(300);
    await assertNoHorizontalOverflow(page);

    guards.assertClean();
  });
});
