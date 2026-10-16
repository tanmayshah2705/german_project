import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

/**
 * Reads and writes one value kept in the URL query string.
 *
 * The URL is the single source of truth: the value is derived at render time
 * instead of being copied into local state. That removes a whole class of
 * defects where a control showed a stale value because a second copy of the
 * same variable had drifted out of sync (browser back/forward, a link into the
 * same route with different parameters, an imperative navigation).
 *
 * `replace: true` keeps filter changes out of the history stack so the browser
 * back button returns to the previous page rather than walking back through
 * every intermediate filter value.
 */
export function useQueryState(
  key: string,
  fallback: string,
): [string, (next: string) => void] {
  const [searchParams, setSearchParams] = useSearchParams();
  const value = searchParams.get(key) ?? fallback;

  const setValue = useCallback(
    (next: string) => {
      setSearchParams(
        (previous) => {
          const params = new URLSearchParams(previous);
          if (next === '' || next === fallback) {
            params.delete(key);
          } else {
            params.set(key, next);
          }
          return params;
        },
        { replace: true },
      );
    },
    [key, fallback, setSearchParams],
  );

  return [value, setValue];
}
