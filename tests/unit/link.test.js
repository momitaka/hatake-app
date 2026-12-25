// @ts-check
// 栽培区画の連携で利用者の記録が消えないことのテスト
import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('../../hatake_files_v24/js/storage.js', () => ({ saveLS: vi.fn() }));

const { segData } = await import('../../hatake_files_v24/js/state.js');
const { linkSegs, unlinkOne, recordKey, getHarvestLogs, getTaskState, getSummaryMemo } = await import('../../hatake_files_v24/js/segments.js');

const harvest = (id) => ({ id, date: '2026-07-01', amount: 1, unit: '個' });
const ids = (sid) => getHarvestLogs(sid).map((h) => h.id).sort();
const task = (date) => ({ done: true, doneDates: [{ date, memo: '' }], photos: [] });

describe('代表でない区画から連携を足す', () => {
  beforeEach(() => {
    // AとBが連携中(代表A)。CとZは連携していない
    Object.assign(segData, {
      segs: {}, actionLogs: {}, archived: {}, linkGroups: { B: 'A' },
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

  it('その後に解除しても、足した区画の記録が残る', () => {
    linkSegs('B', ['C']);
    unlinkOne('B');
    for (const sid of ['A', 'B', 'C']) expect(ids(sid)).toEqual(['a', 'c']);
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
const memos = (sid, tid) => getTaskState(sid, tid).doneDates.map((d) => d.memo);
const withMemo = (date, memo, photos = []) => ({ done: true, doneDates: [{ date, memo }], photos });

describe('連携でメモが消えず、連携し直しても二重にならない', () => {
  beforeEach(() => {
    Object.assign(segData, { segs: {}, tasks: {}, actionLogs: {}, harvestLogs: {}, summaryMemo: {}, archived: {}, linkGroups: {} });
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
