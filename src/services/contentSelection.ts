/**
 * Content selection with a bounded memory of what was just used.
 *
 * The platform asks short German exercises in several places (Kultur-Kampf's
 * Sprachzug, review rounds, mini-games). Picking by index alone — as the games
 * used to do — means every new session asks exactly the same questions in
 * exactly the same order. This module fixes that without randomness during
 * render: the choice is a pure function of (pool, recent history, seed), so a
 * React re-render can never change the question a learner is already looking
 * at, while a new seed per round still gives real variation.
 *
 * The history is deliberately bounded: it is a "do not repeat the last few"
 * list, not a log of everything ever asked.
 */

/** Small, fast, deterministic PRNG (mulberry32). */
function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic shuffle: the same items and seed always give the same order. */
export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const random = mulberry32(seed);
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

/**
 * Prepends `used` to the history and cuts it back to `limit` entries.
 *
 * Bounded by construction: no caller can grow the history without limit, and
 * ids that reappear simply move to the front instead of duplicating.
 */
export function remember<T extends { id: string }>(
  history: readonly T['id'][],
  used: T | null,
  limit: number,
): T['id'][] {
  if (!used) return [...history];
  return [used.id, ...history.filter((id) => id !== used.id)].slice(0, limit);
}

/**
 * Picks the next item from `pool`.
 *
 * Preference order:
 *   1. an item that is not in `recent`, in seeded shuffle order;
 *   2. if every item was used recently, any item in seeded shuffle order.
 *
 * Returns `null` only for an empty pool, so callers must handle "no content"
 * explicitly instead of crashing on `undefined`.
 */
export function pickNext<T extends { id: string }>(
  pool: readonly T[],
  recent: readonly string[],
  seed: number,
): T | null {
  if (pool.length === 0) return null;
  const shuffled = seededShuffle(pool, seed);
  return shuffled.find((item) => !recent.includes(item.id)) ?? shuffled[0] ?? null;
}
