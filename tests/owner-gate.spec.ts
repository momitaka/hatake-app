import { test, expect } from '@playwright/test';
import { seedStorage, mockSupabase, dismissSplash, openManageScreen, SEED_DATA } from './helpers';

// TSK-115: 個人版のログインと、クラウド保存の失敗を見落とさないことの確認
test.describe('本人ログインと保存の保護', () => {
  test('未ログインではログイン画面が出て、何も送らない', async ({ page }) => {
    const patched: string[] = [];
    await mockSupabase(page, { patched });
    await page.goto('/hatake_v26.html');
    await expect(page.locator('#owner-login-form')).toBeVisible();
    await expect(page.locator('#owner-password')).toHaveAttribute('autocomplete', 'current-password');
    expect(patched).toHaveLength(0);
  });

  test('権限の無いアカウント(0件)は使えない', async ({ page }) => {
    await mockSupabase(page, { getRows: 0 });
    await seedStorage(page);
    await page.goto('/hatake_v26.html');
    await expect(page.locator('#owner-msg')).toContainText('権限がありません');
    await expect(page.locator('#owner-gate-logout')).toBeVisible();
  });

  test('クラウドの区画が0件なら、端末の古いデータは表示しない', async ({ page }) => {
    await mockSupabase(page, { data: { ...SEED_DATA, cells: {} } });
    await seedStorage(page);
    await page.goto('/hatake_v26.html');
    await dismissSplash(page);
    await expect(page.locator('#dlg-owner')).toBeHidden();
    await expect(page.locator('.seg-item')).toHaveCount(0);
  });

  test('保存が0件更新なら警告して止まる', async ({ page }) => {
    const patched: string[] = [];
    await mockSupabase(page, { patchRows: 0, patched });
    await seedStorage(page);
    await page.goto('/hatake_v26.html');
    await dismissSplash(page);
    await openManageScreen(page);
    await page.locator('.tab-btn').filter({ hasText: '収穫' }).click();
    await page.locator('.harvest-input-group input[type=number]').first().fill('3');
    await page.locator('.harvest-add-btn').first().click();
    await expect(page.locator('#owner-msg')).toContainText('保存できませんでした');
    expect(patched).toHaveLength(1);
  });

  test('通信できず保存できない時は、再試行の帯が出る', async ({ page }) => {
    await mockSupabase(page);
    await seedStorage(page);
    await page.goto('/hatake_v26.html');
    await dismissSplash(page);
    await openManageScreen(page);
    await page.route('**/rest/v1/app_data*', route => route.request().method() === 'PATCH' ? route.abort() : route.fallback());
    await page.locator('.tab-btn').filter({ hasText: '収穫' }).click();
    await page.locator('.harvest-input-group input[type=number]').first().fill('3');
    await page.locator('.harvest-add-btn').first().click();
    await expect(page.locator('#owner-save-error')).toBeVisible();
    await page.unroute('**/rest/v1/app_data*');
    await page.locator('#owner-retry').click();
    await expect(page.locator('#owner-save-error')).toBeHidden();
  });
});
