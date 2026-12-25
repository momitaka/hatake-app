// @ts-check
// 栽培区画の連携で利用者の記録が消えないことのテスト
import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('../../hatake_files_v24/js/storage.js', () => ({ saveLS: vi.fn() }));

const { segData } = await import('../../hatake_files_v24/js/state.js');
const { linkSegs, recordKey, getHarvestLogs, getTaskState, getSummaryMemo } = await import('../../hatake_files_v24/js/segments.js');

const harvest = (id) => ({ id, date: '2026-07-01', amount: 1, unit: '個' });
const ids = (sid) => getHarvestLogs(sid).map((h) => h.id).sort();
const task = (date) => ({ done: true, doneDates: [{ date, memo: '' }], photos: [] });

describe('代表でない区画から連携を足す', () => {
  beforeEach(() => {
    // AとBが連携中(代表A)。CとZは連携していない
    Object.assign(segData, {
      segs: {}, actionLogs: {}, archived: {}, linkGroups: { B: 'A' }, harvestGroups: {}, linkMeta: {},
      tasks: { A: { t1: task('05/01') }, C: { t2: task('05/02') }, Z: { t3: task('05/03') } },
      harvestLogs: { A: [harvest('a')], C: [harvest('c')], Z: [harvest('z')] },
      summaryMemo: { A: 'Aのメモ', C: 'Cのメモ', Z: 'Zのメモ' },
    });
  });

  it('3区画すべてで同じ記録が見える', () => {
    linkSegs('B', ['C']);
    for (const sid of ['A', 'B', 'C']) {
      expect(recordKey(sid)).toBe('A');
      expect(ids(sid)).toEqual(['a', 'c']);
      expect(getTaskState(sid, 't1').done).toBe(true);
      expect(getTaskState(sid, 't2').done).toBe(true);
    }
    expect(getSummaryMemo('A')).toContain('Aのメモ');
    expect(getSummaryMemo('A')).toContain('Cのメモ');
  });

  it('同じグループの区画を選んでも何も変わらない', () => {
    linkSegs('B', ['A']);
    expect(segData.linkGroups).toEqual({ B: 'A' });
    expect(ids('A')).toEqual(['a']);
  });

  it('連携していない区画の記録は変わらない', () => {
    linkSegs('B', ['C']);
    expect(ids('Z')).toEqual(['z']);
    expect(getSummaryMemo('Z')).toBe('Zのメモ');
    expect(getTaskState('Z', 't3').done).toBe(true);
  });
});

const { linkSegs: link, setHarvestLogMemo, setSummaryMemo, getActionLogs } = await import('../../hatake_files_v24/js/segments.js');
const unlinkOne = (sid) => {
  const rep = recordKey(sid);
  for (const k of ['tasks', 'harvestLogs', 'actionLogs', 'summaryMemo']) if (segData[k][rep] !== undefined) segData[k][sid] = structuredClone(segData[k][rep]);
  delete segData.linkGroups[sid];
};
const memos = (sid, tid) => getTaskState(sid, tid).doneDates.map((d) => d.memo);
const withMemo = (date, memo, photos = []) => ({ done: true, doneDates: [{ date, memo }], photos });

describe('連携でメモが消えず、連携し直しても二重にならない', () => {
  beforeEach(() => {
    Object.assign(segData, { segs: {}, tasks: {}, actionLogs: {}, harvestLogs: {}, summaryMemo: {}, archived: {}, linkGroups: {}, harvestGroups: {}, linkMeta: {} });
  });

  it('同じ工程・同じ日のメモは両方残る', () => {
    segData.tasks = { A: { t: withMemo('07/01', 'Aのメモ') }, B: { t: withMemo('07/01', 'Bのメモ') } };
    link('A', ['B']);
    expect(memos('A', 't')).toEqual(['Aのメモ\n---\nBのメモ']);
  });

  it('解除して連携し直しても収穫記録・メモは増えない', () => {
    segData.linkGroups = { B: 'A' };
    segData.harvestLogs = { A: [harvest('h1'), harvest('h2')] };
    segData.summaryMemo = { A: 'メモ' };
    segData.tasks = { A: { t: withMemo('07/01', 'x') } };
    segData.actionLogs = { A: [{ date: '2026-07-01', task: 'x' }] };
    for (let i = 0; i < 2; i++) {
      unlinkOne('B');
      link('A', ['B']);
    }
    expect(ids('A')).toEqual(['h1', 'h2']);
    expect(getSummaryMemo('A')).toBe('メモ');
    expect(memos('A', 't')).toEqual(['x']);
    expect(getActionLogs('A')).toHaveLength(1);
  });

  it('解除後に片方で足したメモ・収穫は、連携し直すと両方残る', () => {
    segData.linkGroups = { B: 'A' };
    segData.harvestLogs = { A: [harvest('h1')] };
    segData.summaryMemo = { A: 'メモ' };
    unlinkOne('B');
    setHarvestLogMemo('A', 'h1', 'Aで追記');
    setHarvestLogMemo('B', 'h1', 'Bで追記');
    segData.harvestLogs.B.push(harvest('h9'));
    setSummaryMemo('B', 'メモ\n---\nBの追記');
    link('A', ['B']);
    expect(ids('A')).toEqual(['h1', 'h9']);
    expect(getHarvestLogs('A').find((h) => h.id === 'h1').memo).toBe('Aで追記\n---\nBで追記');
    expect(getSummaryMemo('A')).toBe('メモ\n---\nBの追記');
  });

  it('同じ収穫記録でも写真が別々なら両方残す', () => {
    segData.harvestLogs = { A: [{ ...harvest('h1'), photoPath: 'p1' }], B: [{ ...harvest('h1'), photoPath: 'p2' }] };
    link('A', ['B']);
    const logs = getHarvestLogs('A');
    expect(logs.map((h) => h.photoPath).sort()).toEqual(['p1', 'p2']);
    expect(new Set(logs.map((h) => h.id)).size).toBe(2);
  });

  it('写真の空き枠があっても、2枚までなら落ちない', () => {
    segData.tasks = { A: { t: { photos: [null, 'a2'] } }, B: { t: { photos: ['b1'] } } };
    link('A', ['B']);
    expect(getTaskState('A', 't').photos).toEqual(['a2', 'b1']);
  });
});

const { linkHarvest, linkKind, getLinkedSids, linkBlockReason, canUndoLink, undoLink, detachSegFromGroup, addHarvestLog, removeHarvestLog, setTaskState } =
  await import('../../hatake_files_v24/js/segments.js');
const seg = (id, crop = 'onion') => ({ id, crop, row: 0, cols: [0], plantDate: '2026-04-01' });
const snapshot = () => structuredClone({ tasks: segData.tasks, harvestLogs: segData.harvestLogs, summaryMemo: segData.summaryMemo });
const reset = () => Object.assign(segData, {
  segs: { A: seg('A'), B: seg('B'), C: seg('C'), X: seg('X', 'carrot') },
  tasks: {}, actionLogs: {}, harvestLogs: {}, summaryMemo: {}, archived: {}, linkGroups: {}, harvestGroups: {}, linkMeta: {},
});

describe('収穫のみ連携', () => {
  beforeEach(() => {
    reset();
    segData.tasks = { A: { t: task('04/01') }, B: { u: task('04/15') } };
    segData.summaryMemo = { A: 'Aメモ', B: 'Bメモ' };
    segData.harvestLogs = { A: [harvest('a')], B: [harvest('b')] };
  });

  it('記録は動かさず、収穫だけをまとめて見せる', () => {
    const before = snapshot();
    linkHarvest('B', ['A']);
    expect(snapshot()).toEqual(before);
    expect(linkKind('A')).toBe('harvest');
    for (const sid of ['A', 'B']) expect(ids(sid)).toEqual(['a', 'b']);
    expect(getTaskState('A', 'u').done).toBe(false);
    expect(getSummaryMemo('A')).toBe('Aメモ');
  });

  it('どちらの区画から足しても消しても、両方に反映される', () => {
    linkHarvest('A', ['B']);
    addHarvestLog('B', harvest('n'));
    expect(ids('A')).toEqual(['a', 'b', 'n']);
    removeHarvestLog('A', 'n');
    removeHarvestLog('B', 'a');
    expect(ids('A')).toEqual(['b']);
    expect(segData.harvestLogs.A).toEqual([]);
  });

  it('解除済みで複製された収穫は1回だけ数え、消すと両方から消える', () => {
    segData.harvestLogs = { A: [harvest('h')], B: [harvest('h')] };
    linkHarvest('A', ['B']);
    expect(ids('A')).toEqual(['h']);
    removeHarvestLog('A', 'h');
    expect(ids('B')).toEqual([]);
  });

  it('同じidでも写真が違えば別々に扱う', () => {
    segData.harvestLogs = { A: [{ ...harvest('h'), photoPath: 'p1' }], B: [{ ...harvest('h'), photoPath: 'p2' }] };
    linkHarvest('A', ['B']);
    expect(ids('A')).toEqual(['h', 'h@B']);
    removeHarvestLog('A', 'h@B');
    expect(getHarvestLogs('A').map((h) => h.photoPath)).toEqual(['p1']);
  });

  it('収穫を記録するまでは取り消せる(工程を記録した後でも)', () => {
    linkHarvest('A', ['B']);
    setTaskState('A', 't2', { done: true });
    expect(canUndoLink('B')).toBe(true);
    undoLink('B');
    expect(linkKind('A')).toBe(null);
    expect(ids('A')).toEqual(['a']);
    linkHarvest('A', ['B']);
    addHarvestLog('A', harvest('n'));
    expect(canUndoLink('A')).toBe(false);
  });

  it('区画の登録を削除しても、収穫は残る区画に残る', () => {
    linkHarvest('A', ['B']);
    detachSegFromGroup('A');
    delete segData.harvestLogs.A;
    expect(ids('B')).toEqual(['a', 'b']);
    expect(linkKind('B')).toBe(null);
  });
});

describe('同一連携の取り消しと、連携できない条件', () => {
  beforeEach(reset);

  it('記録が片方だけなら取り消せて、元の区画に戻る', () => {
    segData.tasks = { B: { t: task('04/01') } };
    segData.harvestLogs = { B: [harvest('b')] };
    const before = snapshot();
    linkSegs('A', ['B']);
    expect(canUndoLink('A')).toBe(true);
    undoLink('A');
    expect(linkKind('A')).toBe(null);
    expect(snapshot()).toEqual(before);
  });

  it('連携後に記録すると取り消せない', () => {
    linkSegs('A', ['B']);
    addHarvestLog('B', harvest('n'));
    expect(canUndoLink('A')).toBe(false);
    undoLink('A');
    expect(getLinkedSids('A')).toEqual(['A', 'B']);
  });

  it('両方に記録があると取り消せない', () => {
    segData.harvestLogs = { A: [harvest('a')], B: [harvest('b')] };
    linkSegs('A', ['B']);
    expect(canUndoLink('A')).toBe(false);
  });

  it('区画を足した操作だけを取り消す', () => {
    linkSegs('A', ['B']);
    linkSegs('A', ['C']);
    undoLink('A');
    expect(getLinkedSids('A')).toEqual(['A', 'B']);
  });

  it('何も記録していない区画に空の工程があっても、skipは残る', () => {
    segData.tasks = { A: { t: { done: false, doneDates: [] } }, B: { t: { done: false, skip: true, doneDates: [] } } };
    linkSegs('A', ['B']);
    expect(getTaskState('A', 't').skip).toBe(true);
  });

  it('違うレシピ・別の種類の連携・写真3枚以上は止める', () => {
    expect(linkBlockReason('same', ['A', 'X'])).toContain('同じ栽培レシピ');
    linkHarvest('A', ['B']);
    expect(linkBlockReason('same', ['C', 'A'])).toContain('別の種類');
    reset();
    segData.tasks = { A: { t: { photos: ['1', '2'] } }, B: { t: { photos: [null, '3'] } } };
    expect(linkBlockReason('same', ['A', 'B'])).toContain('3枚以上');
    expect(linkBlockReason('harvest', ['A', 'B'])).toBe(null);
  });
});

const { getArchiveEntry, getArchiveEntries, harvestTotalStr } = await import('../../hatake_files_v24/js/segments.js');
const { gridState } = await import('../../hatake_files_v24/js/state.js');

describe('過去データは作の区画が全部終わってから1件', () => {
  const arch = (id, completedDate, plantDate = '2026-04-01') => ({ segId: id, cropId: 'onion', cropName: '玉ねぎ', row: 0, cols: [0], plantDate, completedDate, harvestTotal: null });
  const before = () => structuredClone(segData.archived);
  beforeEach(() => {
    reset();
    segData.harvestLogs = { A: [{ ...harvest('a'), amount: 3 }], B: [{ ...harvest('b'), amount: 2 }] };
    linkHarvest('A', ['B']);
    gridState.cells = { '0,1': { segId: 'B', crop: 'onion' } };
    segData.archived = { A: arch('A', '2026-06-01'), C: arch('C', '2026-05-01') };
  });

  it('栽培中の区画が残る間は出さない', () => {
    expect(getArchiveEntry('A')).toBe(null);
    expect(getArchiveEntries().map((e) => e.segId)).toEqual(['C']);
  });

  it('全部終了したら1件で、収穫は1回だけ数える。保存された記録は変えない', () => {
    gridState.cells = {};
    segData.archived.B = arch('B', '2026-06-20', '2026-04-15');
    const stored = before();
    const entries = getArchiveEntries();
    expect(entries).toHaveLength(2);
    const linked = entries.find((e) => e.members.length === 2);
    expect(linked.harvestTotal).toBe('5個');
    expect([linked.plantDate, linked.completedDate]).toEqual(['2026-04-01', '2026-06-20']);
    expect(linked.members.map((m) => m.completedDate)).toEqual(['2026-06-01', '2026-06-20']);
    expect(segData.archived).toEqual(stored);
    expect(harvestTotalStr('B')).toBe('5個');
  });
});
