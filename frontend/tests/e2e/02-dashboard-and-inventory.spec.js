import { test, expect } from '@playwright/test';
import {
  ADMIN_CREDS,
  seedLocalFixtures,
  attachErrorGuards,
  assertNoHorizontalOverflow,
  assertModalGeometry,
  loginViaUi,
} from './helpers.js';

test.describe('Dashboard, Inventário e Modal de Relatório de Impressões', () => {
  test.beforeAll(async ({ request }) => {
    await seedLocalFixtures(request);
  });

  test('Dashboard -> Inventário -> Drawer -> Modal PDF (Unidade + Setor)', async ({ page }) => {
    const guards = attachErrorGuards(page);
    await loginViaUi(page, ADMIN_CREDS);

    // Dashboard inicial renderizado
    await page.waitForTimeout(500);
    await assertNoHorizontalOverflow(page);

    // Navega para Inventário
    await page.getByRole('button', { name: /^Inventário/i }).first().click();
    await expect(page.locator('[data-inventory-tab="EQUIPMENT"]')).toBeVisible();
    await expect(page.getByText('PC-E2E-REC01')).toBeVisible({ timeout: 10_000 });
    await assertNoHorizontalOverflow(page);

    // Abre painel lateral clicando na máquina sem sair da aba Inventário
    await page.getByText('PC-E2E-REC01').first().click();
    const closeInspectorBtn = page.getByRole('button', { name: 'Fechar painel inspetor' });
    await expect(closeInspectorBtn).toBeVisible({ timeout: 10_000 });
    await expect(page.locator('[data-inventory-tab="EQUIPMENT"]')).toBeVisible();
    await closeInspectorBtn.click();
    await expect(closeInspectorBtn).toHaveCount(0);

    // Abre modal Relatório de Impressões (PDF) e valida padrão Mês atual + Setor + geometria
    await page.locator('[data-inventory-printing-pdf="true"]').click();
    await expect(page.locator('#inv-print-preset')).toHaveValue('CURRENT_MONTH');
    await expect(page.locator('#inv-print-unit')).toBeVisible();
    await expect(page.locator('#inv-print-sector')).toBeVisible();
    await assertModalGeometry(page, '[role="dialog"]');

    await page.getByRole('button', { name: /^Cancelar$/i }).click();
    await expect(page.locator('#inv-print-preset')).toHaveCount(0);

    guards.assertClean();
  });
});
