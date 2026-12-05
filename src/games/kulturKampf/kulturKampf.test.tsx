// @vitest-environment jsdom
/**
 * Kultur-Kampf regression tests.
 *
 * Defect reproduced in the browser before these were written:
 *
 *   Starting a match left the status stuck on "Der Tiger überlegt …" forever.
 *   `createInitialBoard()` gives the turn to the tiger (the documented rules
 *   say the tigers move first), but nothing ever triggered the tiger's opening
 *   move — the only code path that moved the tiger was reached from the
 *   learner's move, and the learner could not move because it was not their
 *   turn. A second, identical deadlock happened after a *correct* German
 *   answer: the Sprachzug bonus cancelled the tiger's move by simply returning
 *   without passing the turn.
 *
 * These tests drive the real page with fake timers, so they fail on the old
 * implementation and pass once the tiger's turn is owned by one code path.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '../../contexts/LanguageContext';
import { ProgressProvider } from '../../contexts/ProgressContext';
import { resetServiceCache } from '../../services/progressService';
import { KulturKampfPage } from '../../pages/KulturKampfPage';
import { challengesForDifficulty } from './challenges';
import {
  CAPTURE_TARGET,
  MAX_PLIES,
  applyMove,
  chooseTigerMove,
  createInitialBoard,
  legalMoves,
  passTurn,
  suggestGoatMove,
} from './board';
import type { BoardState } from './board';

/* ------------------------------------------------------------------ helpers */

const statusText = (): string =>
  Array.from(document.querySelectorAll('main p'))
    .map((node) => node.textContent?.trim() ?? '')
    .find((text) => /Du bist am Zug|Der Tiger überlegt|Partie beendet/.test(text)) ?? '';

const goatsPlaced = (): number => {
  const match = document.querySelector('main')?.textContent?.match(/Ziegen gesetzt:\s*(\d+)\/15/);
  return match ? Number(match[1]) : -1;
};

/** Fire the 550 ms "tiger is thinking" delay. */
const tick = async () => {
  await act(async () => {
    vi.advanceTimersByTime(800);
  });
};

const freePoints = (): HTMLButtonElement[] =>
  Array.from(document.querySelectorAll('main button[aria-label^="Frei"]'));

/**
 * The exercise currently on screen, resolved against the real challenge data.
 * The selection is seeded, so tests must not assume a fixed pool index.
 */
const currentChallenge = () => {
  const prompt = document.querySelector('main aside p[class*="font-display"]')?.textContent ?? '';
  return challengesForDifficulty('A1').find((challenge) => challenge.prompt === prompt) ?? null;
};

/**
 * Answers the visible exercise — correctly or deliberately not — for whichever
 * shape it uses (multiple choice or arranged tokens), then presses the button
 * that follows the check.
 */
const answerCurrentChallenge = async (correct: boolean) => {
  const challenge = currentChallenge();
  expect(challenge, 'an exercise should be on screen').toBeTruthy();
  const options = challenge!.options;
  if (options) {
    const answerIndex = challenge!.correctAnswer as number;
    const index = correct ? answerIndex : options.findIndex((_, i) => i !== answerIndex);
    await click(screen.getByRole('button', { name: options[index] }));
  } else if (challenge!.tokens) {
    const target = String(challenge!.correctAnswer).split(' ');
    if (!correct) target.reverse(); // a deliberately wrong order
    for (const word of target) {
      const token = Array.from(
        document.querySelectorAll<HTMLButtonElement>('main aside button'),
      ).find((button) => button.textContent?.trim() === word && !button.disabled);
      expect(token, `token ${word} should be available`).toBeTruthy();
      await click(token!);
    }
  }
  await click(screen.getByRole('button', { name: 'Prüfen' }));
  await click(
    screen.getByRole('button', { name: correct ? 'Weiter spielen' : 'Nochmal versuchen' }),
  );
};

/**
 * Clicks synchronously: the page's only timers are fake-controlled here, and
 * userEvent's own waits deadlock against them.
 */
const click = async (element: HTMLElement | null) => {
  expect(element, 'control to click should exist').toBeTruthy();
  await act(async () => {
    fireEvent.click(element!);
  });
};

function renderGame() {
  // <main> is normally supplied by App; the selectors address it.
  render(
    <MemoryRouter initialEntries={['/games/kultur-kampf']}>
      <LanguageProvider>
        <ProgressProvider>
          <main>
            <KulturKampfPage />
          </main>
        </ProgressProvider>
      </LanguageProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  vi.useFakeTimers();
  resetServiceCache();
  window.localStorage.clear();
  renderGame();
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

/* ------------------------------------------------- the reported deadlock */

describe('Kultur-Kampf game flow (regression: the tiger never stops thinking)', () => {
  it('gives the learner a turn after the tiger opens the match', async () => {
    await click(screen.getByRole('button', { name: /Partie starten|Neue Partie/ }));

    // The documented rules: tigers move first, so the AI must act on its own.
    expect(statusText()).toContain('Der Tiger überlegt');

    await tick();

    // The deadlock: without a first tiger move the board is unplayable.
    expect(statusText()).toContain('Du bist am Zug');
    expect(freePoints().length).toBeGreaterThan(0);
  });

  it('lets the learner place a goat and hands the turn back and forth', async () => {
    await click(screen.getByRole('button', { name: /Partie starten|Neue Partie/ }));
    await tick();
    expect(statusText()).toContain('Du bist am Zug');

    await click(freePoints()[0]);
    expect(goatsPlaced()).toBe(1);
    // The AI answers the learner's move.
    expect(statusText()).toContain('Der Tiger überlegt');
    await tick();
    expect(statusText()).toContain('Du bist am Zug');
  });

  it('returns control to the learner after a correct German answer (Sprachzug)', async () => {
    await click(screen.getByRole('button', { name: /Partie starten|Neue Partie/ }));
    await tick();

    // Turn 1: an odd turn — no language task, the tiger simply replies.
    await click(freePoints()[0]);
    await tick();
    expect(statusText()).toContain('Du bist am Zug');

    // Turn 2: an even turn — the German task appears instead of the tiger move.
    await click(freePoints()[0]);
    expect(currentChallenge(), 'the language task should be open').toBeTruthy();

    await answerCurrentChallenge(true);

    // The bonus skips the tiger's move — but it must still hand the turn over.
    expect(statusText()).toContain('Du bist am Zug');

    // And the game keeps running: turn 3 is playable.
    await click(freePoints()[0]);
    expect(goatsPlaced()).toBe(3);
  });

  it('does not ask the same German task twice in a row', async () => {
    await click(screen.getByRole('button', { name: /Partie starten|Neue Partie/ }));
    await tick();

    // Walk to the first language task (turn 2), then to the next one (turn 4).
    await click(freePoints()[0]);
    await tick();
    await click(freePoints()[0]);
    const firstPrompt = document.querySelector('main aside p[class*="font-display"]')?.textContent ?? '';
    expect(firstPrompt.length).toBeGreaterThan(0);

    await answerCurrentChallenge(true);

    // Turn 3 (odd): the tiger replies after the Sprachzug.
    await click(freePoints()[0]);
    await tick();
    // Turn 4: the next language task — a different exercise this time.
    await click(freePoints()[0]);
    const secondPrompt = document.querySelector('main aside p[class*="font-display"]')?.textContent ?? '';
    expect(secondPrompt.length).toBeGreaterThan(0);
    expect(secondPrompt).not.toBe(firstPrompt);
  });

  it('still plays normally after a wrong German answer', async () => {
    await click(screen.getByRole('button', { name: /Partie starten|Neue Partie/ }));
    await tick();
    await click(freePoints()[0]);
    await tick();
    await click(freePoints()[0]);
    expect(currentChallenge(), 'the language task should be open').toBeTruthy();

    // Wrong first, retry, then correct — the game must survive both paths.
    await answerCurrentChallenge(false);
    await answerCurrentChallenge(true);

    expect(statusText()).toContain('Du bist am Zug');
    await click(freePoints()[0]);
    expect(goatsPlaced()).toBe(3);
  });

  it('restart cancels a pending tiger move instead of applying it later', async () => {
    await click(screen.getByRole('button', { name: /Partie starten|Neue Partie/ }));
    await tick();
    await click(freePoints()[0]);
    expect(goatsPlaced()).toBe(1);

    // Restart while the AI is still "thinking".
    await click(screen.getByRole('button', { name: 'Neu starten' }));
    expect(goatsPlaced()).toBe(0);

    await tick();
    // The stale move from the previous match must not be applied.
    expect(goatsPlaced()).toBe(0);
    expect(statusText()).toContain('Du bist am Zug');
  });
});

/* ------------------------------------------------------------ rules engine */

describe('board rules: turn ownership', () => {
  const playToGoatTurn = (): BoardState => {
    // Tigers move first, so one tiger step hands over to the learner.
    const initial = createInitialBoard();
    const move = chooseTigerMove(initial);
    expect(move).not.toBeNull();
    const next = applyMove(initial, move!);
    expect(next.turn).toBe('goat');
    return next;
  };

  it('passes the move without moving a piece and counts the ply', () => {
    const goatTurn = playToGoatTurn();
    const passed = passTurn({ ...goatTurn, turn: 'tiger' });
    expect(passed.turn).toBe('goat');
    expect(passed.points).toEqual(goatTurn.points);
    expect(passed.plies).toBe(goatTurn.plies + 1);
  });

  it('resolves the win for the side that then has to move', () => {
    // Synthetic end state: all 15 goats were placed, none stand on the board —
    // so whoever must move next has no move at all.
    const locked: BoardState = {
      points: Array.from({ length: 25 }, () => null),
      turn: 'tiger',
      goatsPlaced: 15,
      tigerCaptures: 0,
      plies: 10,
      winner: null,
    };
    const passed = passTurn(locked);
    expect(passed.turn).toBe('goat');
    // The goats cannot move (none on the board, none left to place): they lose.
    expect(passed.winner).toBe('tiger');
    // A decided game stays decided.
    expect(passTurn(passed)).toBe(passed);
  });

  it('never lets the AI move for the wrong side', () => {
    const goatTurn = playToGoatTurn();
    expect(chooseTigerMove(goatTurn)).toBeNull();
    expect(suggestGoatMove(createInitialBoard())).toBeNull();
  });

  it('always answers with a legal move while the game is running', () => {
    let state = createInitialBoard();
    for (let ply = 0; ply <= MAX_PLIES && !state.winner; ply += 1) {
      const move = state.turn === 'tiger' ? chooseTigerMove(state) : suggestGoatMove(state);
      expect(move, `no move at ply ${ply} (turn ${state.turn})`).not.toBeNull();
      const next = applyMove(state, move!);
      expect(next).not.toBe(state);
      expect(legalMoves(next).length).toBeGreaterThanOrEqual(0);
      state = next;
    }
    // The draw guard guarantees a decision by MAX_PLIES: play can never stall.
    expect(state.winner).not.toBeNull();
  });

  it('detects a won game after the capture target', () => {
    const points = createInitialBoard().points;
    // A goat next to a tiger with an empty landing point behind it.
    points[1] = 'goat';
    const state: BoardState = {
      ...createInitialBoard(),
      points,
      turn: 'tiger',
      tigerCaptures: CAPTURE_TARGET - 1,
      goatsPlaced: 15,
    };
    const capturing = legalMoves(state).find((move) => move.captured !== undefined);
    expect(capturing, 'fixture needs a capture').toBeDefined();
    expect(applyMove(state, capturing!).winner).toBe('tiger');
  });
});
