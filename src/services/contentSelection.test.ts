/**
 * Content selection — variation and repetition control.
 *
 * The contract the games rely on: no repeated question while an unseen one is
 * available, identical output for an identical seed (so a re-render never
 * changes the question on screen), and a history that cannot grow forever.
 */
import { describe, expect, it } from 'vitest';
import { pickNext, remember, seededShuffle } from './contentSelection';

interface Item {
  id: string;
}

const pool: Item[] = ['a', 'b', 'c', 'd', 'e'].map((id) => ({ id }));

describe('seededShuffle', () => {
  it('is deterministic for one seed', () => {
    const first = seededShuffle(pool, 42).map((item) => item.id);
    const second = seededShuffle(pool, 42).map((item) => item.id);
    expect(first).toEqual(second);
  });

  it('keeps every item exactly once', () => {
    const shuffled = seededShuffle(pool, 7).map((item) => item.id);
    expect([...shuffled].sort()).toEqual(['a', 'b', 'c', 'd', 'e']);
  });

  it('produces a different order for a different seed', () => {
    const asString = (seed: number) => seededShuffle(pool, seed).map((item) => item.id).join('');
    // Five items have many possible orders; seeds 1 and 2 must not collide.
    expect(asString(1)).not.toBe(asString(2));
  });
});

describe('pickNext', () => {
  it('returns null for an empty pool instead of throwing', () => {
    expect(pickNext([], [], 1)).toBeNull();
  });

  it('never returns an item that is not in the pool', () => {
    const picked = pickNext(pool, ['x', 'y'], 3);
    expect(picked).toBeTruthy();
    expect(pool.map((item) => item.id)).toContain(picked!.id);
  });

  it('skips everything in the recent history when a fresh item exists', () => {
    const recent = ['a', 'b', 'c', 'd'];
    for (let seed = 0; seed < 25; seed += 1) {
      expect(pickNext(pool, recent, seed)!.id).toBe('e');
    }
  });

  it('does not repeat the previous choice across consecutive rounds', () => {
    // Simulates a match: history of the last 3, a new seed every round.
    let recent: string[] = [];
    const asked: string[] = [];
    for (let round = 0; round < 12; round += 1) {
      const picked = pickNext(pool, recent, round * 31 + 5)!;
      expect(recent).not.toContain(picked.id);
      asked.push(picked.id);
      recent = remember(recent, picked, 3);
    }
    // With a 5-item pool and a 3-item window, consecutive asks must differ.
    for (let index = 1; index < asked.length; index += 1) {
      expect(asked[index]).not.toBe(asked[index - 1]);
    }
    expect(new Set(asked).size).toBeGreaterThan(3);
  });

  it('falls back to the whole pool once every item was used', () => {
    const all = pool.map((item) => item.id);
    for (let seed = 0; seed < 10; seed += 1) {
      const picked = pickNext(pool, all, seed);
      expect(picked).toBeTruthy();
      expect(all).toContain(picked!.id);
    }
  });
});

describe('remember', () => {
  it('bounds the history', () => {
    let history: string[] = [];
    for (const id of ['a', 'b', 'c', 'd', 'e']) {
      history = remember(history, { id }, 3);
    }
    expect(history).toEqual(['e', 'd', 'c']);
  });

  it('moves a repeated id to the front instead of duplicating it', () => {
    let history: string[] = [];
    for (const id of ['a', 'b', 'a']) history = remember(history, { id }, 3);
    expect(history).toEqual(['a', 'b']);
  });

  it('leaves the history untouched when nothing was used', () => {
    expect(remember(['a'], null, 3)).toEqual(['a']);
  });
});
