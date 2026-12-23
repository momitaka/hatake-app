import { Page } from '@playwright/test';

export const SEED_VEG_ID = 'veg_tomato_test';
export const SEED_SEG_ID = 's_0_0_test';
// supabase-jsがlocalStorageに持つセッションのキー
const AUTH_KEY = 'sb-rkubnugczjlsxskomknm-auth-token';

export const SEED_VEG = {
  id: SEED_VEG_ID,
  name: 'トマト',
  emoji: '🍅',
  family: 'ナス科',
  variety: '標準',
  growMethod: 'seedling',
  referenceUrl: '',
  phases: [
    {
      id: 'p1', majorStatus: 'ready', name: '定植準備期', period: '〜14日',
      tasks: [
        { id: 't1', name: '苗の選定と準備', desc: '良い苗を選ぶ', day: 0, memo: '', url: '', milestone: 'planting' },
        { id: 't2', name: '土づくり', desc: '堆肥を混ぜる', day: 3, memo: '', url: '', milestone: '' },
      ],
    },
    {
      id: 'p2', majorStatus: 'growing', name: '初期成長期', period: '15〜45日',
      tasks: [
        { id: 't3', name: '活着確認と灌水', desc: '根付き確認', day: 10, memo: '', url: '', milestone: '' },
        { id: 't4', name: '第一花確認', desc: '花の確認', day: 30, memo: '', url: '', milestone: 'germination' },
      ],
    },
    {
      id: 'p3', majorStatus: 'harvesting', name: '収穫期', period: '46〜90日',
      tasks: [
        { id: 't5', name: '初収穫', desc: '赤くなったら収穫', day: 60, memo: '', url: '', milestone: 'firstHarvest' },
      ],
    },
  ],
};

// K(r,c) = `${r},${c}` — matches app's const K=(r,c)=>`${r},${c}`
export const SEED_CELLS: Record<string, object> = {
  '0,0': { segId: SEED_SEG_ID, crop: SEED_VEG_ID, plantDate: '2026-06-01' },
  '0,1': { segId: SEED_SEG_ID, crop: SEED_VEG_ID, plantDate: '2026-06-01' },
};

export const SEED_DATA = {
  cells: SEED_CELLS,
  COLS: 8,
  ROWS: 6,
  segTasks: {},
  actionLogs: {},
  harvestLogs: {},
  segSummaryMemo: {},
  vegMaster: { [SEED_VEG_ID]: SEED_VEG },
  archivedSegs: {},
  farmName: 'テストファーム',
};

/** 本人がログイン済みの状態にして、端末のデータを用意する */
export async function seedStorage(page: Page) {
  await page.addInitScript(({ data, authKey }) => {
    localStorage.setItem('hatake_v21', JSON.stringify(data));
    localStorage.setItem('hatake_v21_icons', '{}');
    localStorage.setItem(authKey, JSON.stringify({
      access_token: 'test-token', refresh_token: 'test-refresh', token_type: 'bearer',
      expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600,
      user: { id: '00000000-0000-0000-0000-000000000000', email: 'owner@example.test' },
    }));
  }, { data: SEED_DATA, authKey: AUTH_KEY });
}

/**
 * Supabaseへの通信を差し替える。app_dataの行は cloud.data（省略時は端末と同じSEED_DATA）。
 * cloud.patchRows=0 で「0件更新」（RLSでの拒否や別端末の更新）を再現する。
 */
export async function mockSupabase(page: Page, cloud: { data?: object; patchRows?: number; getRows?: number; patched?: string[] } = {}) {
  // **/supabase.co/** doesn't match https://xxx.supabase.co/... (dot before supabase.co, not slash)
  await page.route('**/*', async route => {
    const request = route.request();
    const url = request.url();
    if (url.includes('/rest/v1/app_data')) {
      const row = { data: cloud.data ?? SEED_DATA, updated_at: '2026-01-01T00:00:00+00:00' };
      if (request.method() === 'PATCH') {
        cloud.patched?.push(request.postData() ?? '');
        return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify((cloud.patchRows ?? 1) ? [row] : []) });
      }
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify((cloud.getRows ?? 1) ? [row] : []) });
    }
    if (url.includes('supabase.co') || url.includes('functions/v1')) {
      return route.fulfill({ status: 200, body: '[]' });
    }
    return route.continue();
  });
}

export async function dismissSplash(page: Page) {
  const splash = page.locator('#splash-screen');
  if (await splash.isVisible()) {
    await splash.click();
    await splash.waitFor({ state: 'hidden', timeout: 2000 });
  }
}

/**
 * 区画リスト（.seg-item）の最初の項目をクリックして管理画面を開く。
 * グリッド画面（screen-register）がアクティブな状態で呼ぶこと。
 */
export async function openManageScreen(page: Page) {
  await page.locator('.seg-item').first().click();
  await page.locator('#screen-manage').waitFor({ state: 'visible' });
}

/**
 * グリッドのTDセルをmousedown→mouseupで操作する。
 * onDown/onUpが mousedown/mouseup ベースなので click() より信頼性が高い。
 */
export async function clickGridCell(page: Page, row: number, col: number) {
  const td = page.locator(`#grid-table td[data-r="${row}"][data-c="${col}"]`);
  const box = await td.boundingBox();
  if (!box) throw new Error(`TD[${row},${col}] not found`);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.up();
}
