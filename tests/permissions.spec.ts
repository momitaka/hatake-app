import { test, expect } from '@playwright/test';
import { seedStorage, mockSupabase, dismissSplash, openManageScreen, clickGridCell } from './helpers';

test.describe('権限管理', () => {
  test.beforeEach(async ({ page }) => {
    await mockSupabase(page);
    await seedStorage(page);
    await page.goto('/hatake_v26.html');
    await dismissSplash(page);
  });

  test.describe('本人ログイン後は全操作できる', () => {
    test('野菜を追加ボタンが表示', async ({ page }) => {
      await page.locator('#btn-open-master').click();
      await expect(page.locator('#btn-add-veg')).toBeVisible();
    });

    test('空きセルクリックで区画登録ダイアログが開く', async ({ page }) => {
      await clickGridCell(page, 1, 0);
      await expect(page.locator('#dlg-register')).toBeVisible({ timeout: 3000 });
    });

    test('管理の完了ボタンが表示', async ({ page }) => {
      await openManageScreen(page);
      await expect(page.locator('#btn-complete-manage')).toBeVisible();
    });
  });
});
