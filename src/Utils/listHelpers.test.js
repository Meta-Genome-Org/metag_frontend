import { describe, expect, it } from 'vitest';
import getListEntryByID from './getListEntryByID';
import removeNullsFromCombinedList from './removeNullsFromCombinedList';
import searchListforMFID from './searchListForID';

describe('getListEntryByID', () => {
  const list = [{ mf_id: 1, name: 'a' }, { mf_id: 2, name: 'b' }];

  it('returns the entry with the matching mf_id', () => {
    expect(getListEntryByID(list, 2)).toEqual({ mf_id: 2, name: 'b' });
  });

  it('returns false when no entry matches', () => {
    expect(getListEntryByID(list, 3)).toBe(false);
  });
});

describe('searchListforMFID', () => {
  const list = [{ mf_id: 1 }, { mf_id: 2 }];

  it('reports whether the id is present', () => {
    expect(searchListforMFID(list, 1)).toBe(true);
    expect(searchListforMFID(list, 9)).toBe(false);
  });
});

describe('removeNullsFromCombinedList', () => {
  it('drops pairs where either axis has a null mean value', () => {
    const combined = [
      { xAxis: { mean_value: 1 }, yAxis: { mean_value: 2 } },
      { xAxis: { mean_value: null }, yAxis: { mean_value: 2 } },
      { xAxis: { mean_value: 1 }, yAxis: { mean_value: null } },
    ];

    expect(removeNullsFromCombinedList(combined)).toEqual([combined[0]]);
  });
});
