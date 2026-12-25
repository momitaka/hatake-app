import { test, expect } from '@playwright/test';
import { seedStorage, mockSupabase, dismissSplash, openManageScreen } from './helpers';

test.describe('収穫記録 - 追加', () => {
  test.beforeEach(async ({ page }) => {
    await mockSupabase(page);
    await seedStorage(page);
    await page.goto('/hatake_v26.html');
    await dismissSplash(page);
    await openManageScreen(page);
    await page.locator('.tab-btn').filter({ hasText: '収穫' }).click();
  });

  test('収穫を追加できる', async ({ page }) => {
    await page.locator('.harvest-input-group:has(> label:text-is("量")) input').fill('3');
    await page.locator('.harvest-add-btn').click();
    await expect(page.locator('.harvest-row')).toHaveCount(1);
  });

  test('収穫記録が一覧に表示される', async ({ page }) => {
    await page.locator('.harvest-input-group:has(> label:text-is("量")) input').fill('5');
    await page.locator('.harvest-add-btn').click();
    await expect(page.locator('.harvest-row-amount').first()).toContainText('5');
  });

});

test.describe('収穫記録 - 削除', () => {
  test.beforeEach(async ({ page }) => {
    await mockSupabase(page);
    await seedStorage(page);
    await page.goto('/hatake_v26.html');
    await dismissSplash(page);
    await openManageScreen(page);
    await page.locator('.tab-btn').filter({ hasText: '収穫' }).click();
  });

  test('削除ボタンが表示される', async ({ page }) => {
    await page.locator('.harvest-input-group:has(> label:text-is("量")) input').fill('2');
    await page.locator('.harvest-add-btn').click();
    await expect(page.locator('.harvest-del-btn').first()).toBeVisible();
  });

  test('収穫記録を削除できる', async ({ page }) => {
    await page.locator('.harvest-input-group:has(> label:text-is("量")) input').fill('2');
    await page.locator('.harvest-add-btn').click();
    await page.locator('.harvest-del-btn').first().click();
    // v26で削除確認ダイアログが追加された
    await page.locator('#dlg-custom-confirm-ok').click();
    await expect(page.locator('.harvest-row')).toHaveCount(0);
  });
});
