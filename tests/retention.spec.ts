/**
 * 記録が消えないことのテスト(削除・管理の完了・写真・畑のマップの設定)
 * 項目IDは tests/記録保全テスト項目.md に対応する。
 */
import { test, expect, Page } from '@playwright/test';
import { seedStorage, mockSupabase, dismissSplash, SEED_DATA, SEED_VEG_ID } from './helpers';

const OWN_A = 'app_data/main/sA/own-a.jpg';
const SHARED = 'app_data/main/sA/shared.jpg';
const TASK_A = 'app_data/main/sA/task-a.jpg';
const OWN_B = 'app_data/main/sB/own-b.jpg';
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');

/** 栽培区画A(1行目)とB(3行目)。それぞれ作業記録・収穫記録・メモ・写真を持つ */
function makeData(): any {
  const cell = (segId: string) => ({ segId, crop: SEED_VEG_ID, plantDate: '2026-04-01' });
  return structuredClone({
    ...SEED_DATA,
    cells: { '0,0': cell('sA'), '2,0': cell('sB') },
    segTasks: {
      sA: { t1: { done: true, skip: false, doneDates: [{ date: '04/02', memo: 'Aの作業メモ' }], photos: [TASK_A] } },
      sB: { t2: { done: true, skip: false, doneDates: [{ date: '04/05', memo: 'Bの作業メモ' }], photos: [] } },
    },
    harvestLogs: {
      sA: [
        { id: 'a1', date: '2026-06-01', amount: 3, unit: '個', memo: 'Aの収穫メモ', photoPath: OWN_A },
        { id: 'a2', date: '2026-06-02', amount: 4, unit: '個', photoPath: SHARED },
        { id: 'a3', date: '2026-06-03', amount: 5, unit: '個' },
      ],
      sB: [
        { id: 'b1', date: '2026-06-04', amount: 6, unit: '個', photoPath: OWN_B },
        { id: 'b2', date: '2026-06-05', amount: 7, unit: '個', photoPath: SHARED },
      ],
    },
    segSummaryMemo: { sA: 'Aの全体メモ', sB: 'Bの全体メモ' },
  });
}

/** アプリを開く。saved()は最後にクラウドへ保存した内容、deletedはStorageから消した写真のパス */
async function openApp(page: Page, data: any, folder: string[] = []) {
  const cloud: { data: any; patched: string[] } = { data, patched: [] };
  const deleted: string[] = [];
  await mockSupabase(page, cloud);
  await page.route('**/storage/v1/**', async route => {
    const request = route.request();
    const url = request.url();
    if (request.method() === 'DELETE') {
      const body = request.postData();
      deleted.push(...(body ? JSON.parse(body).prefixes : [url.split('/harvest-photos/')[1]]));
    }
    const body = url.includes('/object/list/') ? folder.map(name => ({ name })) : {};
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
  });
  await seedStorage(page);
  await page.goto('/hatake_v26.html');
  await dismissSplash(page);
  const saved = () => JSON.parse(cloud.patched[cloud.patched.length - 1]).data;
  return { cloud, deleted, saved };
}

const open = async (page: Page, index: number, tab: string) => {
  await page.locator('.seg-item').nth(index).click();
  await page.locator('.tab-btn').filter({ hasText: tab }).click();
};
const ok = (page: Page) => page.locator('#dlg-custom-confirm-ok').click();
const deleteSeg = async (page: Page) => {
  await page.getByRole('button', { name: 'この栽培区画の登録を削除' }).click();
  await ok(page);
};
const harvestRow = (page: Page, amount: number) => page.locator('.harvest-row').filter({ hasText: `${amount} 個` });

/** 区画ひとつ分の記録 */
const records = (d: any, sid: string) => ({
  tasks: d.segTasks[sid], harvest: d.harvestLogs[sid], memo: d.segSummaryMemo[sid],
});

test.describe('削除で対象外の記録が残る', () => {
  test('D-01 登録の削除は、その区画の記録だけを消す', async ({ page }) => {
    const app = await openApp(page, makeData());
    await open(page, 1, '栽培記録');
    await deleteSeg(page);
    await expect.poll(() => app.cloud.patched.length).toBeGreaterThan(0);
    const after = app.saved();
    expect(records(after, 'sB')).toEqual({ tasks: undefined, harvest: undefined, memo: undefined });
    expect(records(after, 'sA')).toEqual(records(makeData(), 'sA'));
    expect(Object.keys(after.cells)).toEqual(['0,0']);
  });

  test('D-02 同一連携の区画を削除しても、記録は連携先に残る', async ({ page }) => {
    const data = makeData();
    data.segLinkGroups = { sB: 'sA' };
    delete data.segTasks.sB; delete data.harvestLogs.sB; delete data.segSummaryMemo.sB;
    const app = await openApp(page, data);
    await open(page, 0, '栽培記録'); // 代表の区画を消す
    await deleteSeg(page);
    await expect.poll(() => app.cloud.patched.length).toBeGreaterThan(0);
    expect(records(app.saved(), 'sB')).toEqual(records(makeData(), 'sA'));
    expect(app.deleted).toEqual([]);
  });

  test('D-05 削除の確認でキャンセルすると、何も変わらない', async ({ page }) => {
    const app = await openApp(page, makeData());
    await open(page, 0, '収穫');
    await harvestRow(page, 3).locator('.harvest-del-btn').click();
    await page.locator('#dlg-custom-confirm-cancel').click();
    await expect(page.locator('.harvest-row')).toHaveCount(3);
    await page.locator('.tab-btn').filter({ hasText: '栽培記録' }).click();
    await page.getByRole('button', { name: 'この栽培区画の登録を削除' }).click();
    await page.locator('#dlg-custom-confirm-cancel').click();
    await expect(page.locator('#screen-manage')).toBeVisible();
    expect(app.cloud.patched).toEqual([]);
    expect(app.deleted).toEqual([]);
  });
});

test.describe('管理の完了後も記録が残る', () => {
  async function completeA(page: Page) {
    const app = await openApp(page, makeData());
    await open(page, 0, '栽培記録');
    await page.locator('.btn-complete-final').click();
    await page.locator('#btn-complete-execute').click();
    await expect(page.locator('#dlg-archive-done')).toBeVisible();
    await expect.poll(() => app.cloud.patched.length).toBeGreaterThan(0);
    await page.evaluate(() => { document.getElementById('dlg-archive-done')!.style.display = 'none'; });
    return app;
  }
  async function openArchiveDetail(page: Page) {
    await page.locator('#btn-open-archive').click();
    await page.locator('.archive-card').first().click();
    return page.locator('#screen-archive');
  }

  test('C-01・C-02 完了した区画の記録は過去データに出て、他の区画は変わらない', async ({ page }) => {
    const app = await completeA(page);
    const after = app.saved();
    expect(records(after, 'sA')).toEqual(records(makeData(), 'sA'));
    expect(records(after, 'sB')).toEqual(records(makeData(), 'sB'));
    expect(after.cells).toEqual({ '2,0': makeData().cells['2,0'] });
    const archive = await openArchiveDetail(page);
    for (const text of ['苗の選定と準備', 'Aの作業メモ', 'Aの収穫メモ', 'Aの全体メモ', '12個']) {
      await expect(archive).toContainText(text);
    }
    await expect(archive).not.toContainText('Bの作業メモ');
    expect(app.deleted).toEqual([]);
  });

  test('C-03 完了後に工程を削除・改名しても、過去データの工程記録は残る', async ({ page }) => {
    const app = await completeA(page);
    const changed = app.saved();
    const phase = changed.vegMaster[SEED_VEG_ID].phases[0];
    phase.tasks = phase.tasks.filter((t: any) => t.id !== 't1');
    app.cloud.data = changed;
    await page.reload();
    await dismissSplash(page);
    const archive = await openArchiveDetail(page);
    await expect(archive).toContainText('苗の選定と準備');
    await expect(archive).toContainText('Aの作業メモ');
  });
});

test.describe('写真が消えない', () => {
  test('P-01 他の記録も参照している写真は、ファイルを消さない', async ({ page }) => {
    const app = await openApp(page, makeData());
    await open(page, 0, '収穫');
    await harvestRow(page, 4).locator('.harvest-del-btn').click(); // 共有している写真
    await ok(page);
    await harvestRow(page, 3).locator('.harvest-del-btn').click(); // この記録だけの写真
    await ok(page);
    await expect.poll(() => app.deleted).toEqual([OWN_A]);
  });

  test('P-02 保存に失敗している時は、写真のファイルを消さない', async ({ page }) => {
    const app = await openApp(page, makeData());
    let failed = 0;
    await page.route('**/rest/v1/app_data*', route => {
      if (route.request().method() !== 'PATCH') return route.fallback();
      failed++;
      return route.abort();
    });
    await open(page, 0, '収穫');
    await harvestRow(page, 3).locator('.harvest-del-btn').click();
    await ok(page);
    await expect(page.locator('#owner-save-error')).toBeVisible();
    expect(failed).toBeGreaterThan(0);
    await page.waitForTimeout(500);
    expect(app.deleted).toEqual([]);
  });

  test('P-03 登録の削除では、参照の無くなった写真だけを消す', async ({ page }) => {
    const data = makeData();
    data.harvestLogs.sA[1].photoPath = 'app_data/main/sB/shared.jpg';
    data.harvestLogs.sB[1].photoPath = 'app_data/main/sB/shared.jpg';
    const app = await openApp(page, data, ['own-b.jpg', 'shared.jpg']);
    await open(page, 1, '栽培記録');
    await deleteSeg(page);
    await expect.poll(() => app.deleted).toEqual([OWN_B]);
  });

  test('P-04 アップロード中に別の区画へ移っても、元の区画に保存する', async ({ page }) => {
    const app = await openApp(page, makeData());
    let release = () => {};
    const gate = new Promise<void>(resolve => { release = resolve; });
    let uploaded = '';
    await page.route('**/storage/v1/object/harvest-photos/**', async route => {
      if (route.request().method() !== 'POST') return route.fallback();
      uploaded = route.request().url().split('/harvest-photos/')[1];
      await gate;
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
    });
    await open(page, 0, '収穫');
    await harvestRow(page, 5).locator('input[type=file]').setInputFiles({ name: 'p.png', mimeType: 'image/png', buffer: PNG });
    await expect.poll(() => uploaded).not.toBe('');
    await page.evaluate(() => (window as any).goBack());
    await open(page, 1, '収穫');
    release();
    await expect.poll(() => app.cloud.patched.length).toBeGreaterThan(0);
    const after = app.saved();
    expect(after.harvestLogs.sA.find((h: any) => h.id === 'a3').photoPath).toBe(uploaded);
    expect(after.harvestLogs.sB).toEqual(makeData().harvestLogs.sB);
  });
});

test.describe('畑のマップの設定で記録が消えない', () => {
  /** 栽培中(AはA1〜A3の3マス)・連携中(C)・連携解除後(Bは独立した記録を持つ)・完了済みを含む記録 */
  function makeMapData(): any {
    const data = makeData();
    data.cells['0,1'] = { ...data.cells['0,0'] };
    data.cells['0,2'] = { ...data.cells['0,0'] };
    data.cells['1,0'] = { ...data.cells['0,0'], segId: 'sC' };
    data.segLinkGroups = { sC: 'sA' };
    data.segHarvestGroups = {};
    data.archivedSegs = {
      old1: {
        segId: 'old1', vegId: SEED_VEG_ID, vegName: 'トマト', family: 'ナス科', row: 4, cols: [6, 7],
        completedDate: '2025-09-01', tasks: {}, harvestLogs: [{ id: 'o1', date: '2025-08-01', amount: 2, unit: '個', photoPath: 'app_data/main/old1/p.jpg' }], actionLogs: [],
      },
    };
    return data;
  }
  const KEYS = ['cells', 'segTasks', 'harvestLogs', 'segSummaryMemo', 'archivedSegs', 'segLinkGroups', 'segHarvestGroups'];
  const pick = (d: any) => Object.fromEntries(KEYS.map(k => [k, d[k]]));

  async function applySize(page: Page, cols: number, rows: number) {
    if (!await page.locator('#dlg-settings').isVisible()) await page.locator('#btn-settings').click();
    await page.locator('#s-cols').fill(String(cols));
    await page.locator('#s-rows').fill(String(rows));
    await page.locator('button[onclick="applyGrid()"]').click();
  }

  for (const [name, cols, rows] of [
    ['行を減らすと区画が範囲外になる', 8, 2],
    ['列を減らすと区画の一部がはみ出す', 2, 6],
  ] as const) {
    test(`D-09 ${name}場合は、変更を中止して何も消さない`, async ({ page }) => {
      const app = await openApp(page, makeMapData());
      await applySize(page, cols, rows);
      await expect(page.locator('#dlg-custom-alert-msg')).toContainText('変更できません');
      await page.locator('#dlg-custom-alert-ok').click(); // 設定画面より手前に出ている
      await expect(page.locator('#dlg-custom-alert')).toBeHidden();
      await expect(page.locator('#s-cols')).toHaveValue('8');
      await expect(page.locator('#s-rows')).toHaveValue('6');
      await expect(page.locator('#grid-table tr')).toHaveCount(7);
      await expect(page.locator('.seg-item')).toHaveCount(3);
      expect(app.cloud.patched).toEqual([]);
      // 画面が持っている記録も欠けていないことを、収まる大きさで適用して確かめる
      await applySize(page, 8, 5);
      await expect.poll(() => app.cloud.patched.length).toBeGreaterThan(0);
      expect(pick(app.saved())).toEqual(pick(makeMapData()));
    });
  }

  test('D-09 空きマスだけの縮小はできて、記録は変わらない', async ({ page }) => {
    const app = await openApp(page, makeMapData());
    await applySize(page, 3, 3);
    await expect.poll(() => app.cloud.patched.length).toBeGreaterThan(0);
    await expect(page.locator('#dlg-custom-alert')).toBeHidden();
    await expect(page.locator('#grid-table tr')).toHaveCount(4);
    const after = app.saved();
    expect([after.COLS, after.ROWS]).toEqual([3, 3]);
    expect(pick(after)).toEqual(pick(makeMapData()));
  });

  test('D-09 区画がちょうど収まる大きさまでは縮小できる', async ({ page }) => {
    const app = await openApp(page, makeMapData());
    await applySize(page, 3, 3);
    await applySize(page, 3, 2); // 3行目に区画があるので中止
    await expect(page.locator('#dlg-custom-alert-msg')).toContainText('列は3以上、行は3以上');
    await expect(page.locator('#s-rows')).toHaveValue('3');
  });

  test('D-10 通路を区画に重ねて指定しても、記録は消えない', async ({ page }) => {
    const app = await openApp(page, makeMapData());
    await page.locator('#btn-settings').click();
    await page.locator('#s-aisle-rows').fill('3');
    await page.locator('#s-aisle-cols').fill('1');
    await page.locator('button[onclick="applyAisles()"]').click();
    await expect.poll(() => app.cloud.patched.length).toBeGreaterThan(0);
    expect(pick(app.saved())).toEqual(pick(makeMapData()));
    await expect(page.locator('.seg-item')).toHaveCount(3);
    // 通路を外すと、マップの表示も戻る
    await page.locator('#s-aisle-rows').fill('');
    await page.locator('#s-aisle-cols').fill('');
    await page.locator('button[onclick="applyAisles()"]').click();
    await expect(page.locator('#grid-table .cell-label')).toHaveCount(3);
  });
});
