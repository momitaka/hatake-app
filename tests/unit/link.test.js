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
