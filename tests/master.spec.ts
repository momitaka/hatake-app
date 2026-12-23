import { test, expect } from '@playwright/test';
import { seedStorage, mockSupabase, dismissSplash, SEED_VEG } from './helpers';

test.describe('野菜マスタ', () => {
  test.beforeEach(async ({ page }) => {
    await mockSupabase(page);
    await seedStorage(page);
    await page.goto('/hatake_v26.html');
    await dismissSplash(page);
  });

  test('野菜を追加ボタンが表示', async ({ page }) => {
    await page.locator('#btn-open-master').click();
    await expect(page.locator('#btn-add-veg')).toBeVisible();
  });

  test('野菜リストにシードデータの野菜が表示される', async ({ page }) => {
    await page.locator('#btn-open-master').click();
    await expect(page.locator('#master-list-items')).toContainText(SEED_VEG.name);
  });

  test('野菜を選択するとフェーズ・タスクが表示される', async ({ page }) => {
    await page.locator('#btn-open-master').click();
    await page.locator('.master-list-item').first().click();
    await expect(page.locator('.master-phase-block').first()).toBeVisible();
    await expect(page.locator('.master-task-row').first()).toBeVisible();
  });

  test('野菜追加ダイアログを開ける', async ({ page }) => {
    await page.locator('#btn-open-master').click();
    await page.locator('#btn-add-veg').click();
    await expect(page.locator('#dlg-add-veg')).toBeVisible();
  });
});
