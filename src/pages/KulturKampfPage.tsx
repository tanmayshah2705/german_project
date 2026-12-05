import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RotateCcw, Swords } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { ChallengeCard } from '../components/ChallengeCard';
import type { ChallengeResult } from '../components/ChallengeCard';
import { Select } from '../components/Select';
import {
  ADJACENCY,
  BOARD_SIZE,
  CAPTURE_TARGET,
  GOAT_COUNT,
  TIGER_START_POINTS,
  applyMove,
  chooseTigerMove,
  createInitialBoard,
  goatsOnBoard,
  legalMoves,
  passTurn,
  suggestGoatMove,
} from '../games/kulturKampf/board';
import type { BoardState, Move } from '../games/kulturKampf/board';
import { challengesForDifficulty } from '../games/kulturKampf/challenges';
import { getVocabularyByIds } from '../data/vocabulary';
import { lessons } from '../data/lessons';
import { recordGameUnit } from '../services/progressService';
import { pickNext, remember } from '../services/contentSelection';
import { trackEvent } from '../services/rewardService';
import type { Difficulty } from '../types';

type Phase = 'intro' | 'rules' | 'play' | 'result';

interface LanguageLog {
  challengeId: string;
  correct: boolean;
  firstTry: boolean;
  hintsUsed: number;
}

const CELL = 64;
/** Board points grouped by line, for a readable rules screen. */
const LINE_SUMMARY = `${BOARD_SIZE} × ${BOARD_SIZE}`;

export function KulturKampfPage() {
  const { pick } = useLanguage();
  const { progress } = useProgress();

  const [phase, setPhase] = useState<Phase>('intro');
  const [difficulty, setDifficulty] = useState<Difficulty>('A1');
  const [board, setBoard] = useState<BoardState>(createInitialBoard);
  const [selected, setSelected] = useState<number | null>(null);
  const [log, setLog] = useState<LanguageLog[]>([]);
  const [pendingChallenge, setPendingChallenge] = useState<number | null>(null);
  /** A correctly answered Sprachzug: the tiger must skip its next move. */
  const [skipTiger, setSkipTiger] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [turnsPlayed, setTurnsPlayed] = useState(0);
  const [hintMove, setHintMove] = useState<Move | null>(null);
  const [saved, setSaved] = useState(false);

  const challengePool = useMemo(() => challengesForDifficulty(difficulty), [difficulty]);
  const moves = useMemo(() => legalMoves(board), [board]);
  const goatMoves = board.turn === 'goat' ? moves : [];

  /**
   * Challenge selection with memory.
   *
   * The old code indexed the pool by turn number, so a match asked every third
   * task and two matches in a row were identical. The seed changes once per
   * match and the recent list keeps the last three ids out of the running, so
   * replays differ — while the choice stays a pure function of state, which
   * means a re-render can never swap the question a learner is reading.
   */
  const [matchSeed, setMatchSeed] = useState(() => Math.floor(Math.random() * 1e9));
  const [recentChallenges, setRecentChallenges] = useState<string[]>([]);
  const activeChallenge =
    pendingChallenge !== null ? pickNext(challengePool, recentChallenges, matchSeed + pendingChallenge) : null;

  const record = progress.games.find((game) => game.gameId === 'kultur-kampf');
  const attempts = record?.units.find((unit) => unit.unitId === 'kampf-match')?.attempts ?? 0;

  /* ------------------------------------------------------------ game flow */

  /**
   * The tiger's pending move. One ref for the whole component, so a restart or
   * a finished match can cancel an AI move that is still "thinking" instead of
   * letting it overwrite the fresh board 550 ms later.
   */
  const tigerTimer = useRef<number | null>(null);

  const cancelTigerMove = useCallback(() => {
    if (tigerTimer.current !== null) {
      window.clearTimeout(tigerTimer.current);
      tigerTimer.current = null;
    }
  }, []);

  // Also runs on unmount: a route change must not leave a timer behind. The ref
  // is cleared together with the timer, because under StrictMode's double-invoke
  // the effect below must not believe a cleared timer is still live.
  useEffect(() => cancelTigerMove, [cancelTigerMove]);

  const finish = useCallback(
    (finalBoard: BoardState, finalLog: LanguageLog[], finalHints: number, turns: number) => {
      cancelTigerMove();
      setBoard(finalBoard);
      setLog(finalLog);
      setHintsUsed(finalHints);
      setTurnsPlayed(turns);
      setPhase('result');
    },
    [cancelTigerMove],
  );

  const startMatch = () => {
    cancelTigerMove();
    setBoard(createInitialBoard());
    setSelected(null);
    setLog([]);
    setPendingChallenge(null);
    setSkipTiger(false);
    setHintsUsed(0);
    setTurnsPlayed(0);
    setHintMove(null);
    setSaved(false);
    // New match, new draw from the exercise pool.
    setMatchSeed(Math.floor(Math.random() * 1e9));
    setRecentChallenges([]);
    setPhase('play');
  };

  /**
   * The tiger's turn — owned by exactly one place.
   *
   * The opening move, the reply to the learner's move and the response to a
   * language task are the same state transition: "it is the tiger's turn and
   * nothing else is pending". Deriving it from state, instead of calling it
   * from three different event handlers, is what removes the reported defect.
   * The tiger used to be moved only from the learner's move — so the opening
   * turn (the rules say the tigers move first) and the turn handed back after a
   * correctly answered Sprachzug never resolved, and the status stayed on
   * "Der Tiger überlegt …" forever while every board click was ignored.
   */
  useEffect(() => {
    if (phase !== 'play' || board.winner || board.turn !== 'tiger') return;
    if (pendingChallenge !== null) return; // the language task comes first

    if (skipTiger) {
      // Correct answer: the tiger loses its move — but the turn still passes.
      setSkipTiger(false);
      const passed = passTurn(board);
      if (passed.winner) finish(passed, log, hintsUsed, turnsPlayed);
      else setBoard(passed);
      return;
    }

    if (tigerTimer.current !== null) return; // a move is already on its way
    tigerTimer.current = window.setTimeout(() => {
      tigerTimer.current = null;
      const move = chooseTigerMove(board);
      if (!move) {
        finish(board, log, hintsUsed, turnsPlayed);
        return;
      }
      const next = applyMove(board, move);
      if (next.winner) finish(next, log, hintsUsed, turnsPlayed);
      else setBoard(next);
    }, 550);
  }, [phase, board, pendingChallenge, skipTiger, log, hintsUsed, turnsPlayed, finish]);

  const playMove = (move: Move) => {
    const next = applyMove(board, move);
    if (next === board) return; // rejected illegal move
    setBoard(next);
    setSelected(null);
    setHintMove(null);
    setTurnsPlayed((turns) => turns + 1);
    const turnNumber = turnsPlayed + 1;
    if (next.winner) {
      finish(next, log, hintsUsed, turnNumber);
      return;
    }
    // Every second goat turn asks a German question: comprehension affects the
    // board without interrupting every single move. The tiger then waits for
    // the answer — the effect above owns its move.
    if (turnNumber % 2 === 0 && challengePool.length > 0) {
      setPendingChallenge(turnNumber);
    }
  };

  const resolveChallenge = (result: ChallengeResult) => {
    const challenge = activeChallenge;
    const entry: LanguageLog = {
      challengeId: challenge?.id ?? 'unknown',
      correct: result.correct,
      firstTry: result.firstTry,
      hintsUsed: result.hintsUsed,
    };
    const nextLog = [...log, entry];
    const nextHints = hintsUsed + result.hintsUsed;
    setLog(nextLog);
    setHintsUsed(nextHints);
    setPendingChallenge(null);
    // Remember what was just asked so the next round prefers something else.
    setRecentChallenges((history) => remember(history, challenge, 3));
    // A correct answer buys a real tactical advantage: the tiger skips its
    // move. The effect above performs both the skip and the turn hand-over.
    setSkipTiger(result.correct);
  };

  /* --------------------------------------------------------------- saving */

  useEffect(() => {
    if (phase !== 'result' || saved) return;
    setSaved(true);
    const solved = log.filter((entry) => entry.correct).length;
    const score = log.length > 0 ? Math.round((solved / log.length) * 100) : 0;
    recordGameUnit('kultur-kampf', 'kampf-match', score, true);
    trackEvent({ kind: 'gameLevel', id: 'kultur-kampf-match' });
  }, [phase, saved, log]);

  /* --------------------------------------------------------------- helpers */

  const legalTargets = useMemo(() => {
    if (selected === null) return new Set<number>();
    return new Set(
      goatMoves.filter((move) => move.from === selected).map((move) => move.to),
    );
  }, [selected, goatMoves]);

  const placeCandidates = new Set(goatMoves.filter((move) => move.type === 'place').map((move) => move.to));

  const onPointClick = (index: number) => {
    if (board.turn !== 'goat' || board.winner || pendingChallenge !== null) return;
    const piece = board.points[index];
    if (piece === 'goat' && board.goatsPlaced >= GOAT_COUNT) {
      setSelected(index === selected ? null : index);
      return;
    }
    if (selected !== null && legalTargets.has(index)) {
      playMove({ type: 'step', from: selected, to: index });
      return;
    }
    const placing = board.goatsPlaced < GOAT_COUNT;
    if (placing && placeCandidates.has(index)) {
      playMove({ type: 'place', to: index });
      return;
    }
    if (piece === 'tiger') return;
  };

  /* ----------------------------------------------------------------- render */

  const boardLabel = (index: number): string => {
    const piece = board.points[index];
    const row = Math.floor(index / BOARD_SIZE) + 1;
    const col = (index % BOARD_SIZE) + 1;
    if (piece === 'tiger') return `Tiger, Reihe ${row}, Spalte ${col}`;
    if (piece === 'goat') return `Ziege, Reihe ${row}, Spalte ${col}`;
    return `Frei, Reihe ${row}, Spalte ${col}`;
  };

  const vocabularyPractised = useMemo(() => {
    const ids = [
      ...new Set(
        log
          .map((entry) => challengePool.find((challenge) => challenge.id === entry.challengeId))
          .flatMap((challenge) => challenge?.vocabularyIds ?? []),
      ),
    ];
    return getVocabularyByIds(ids);
  }, [log, challengePool]);

  const recommendedLessons = useMemo(() => {
    const ids = [
      ...new Set(
        log
          .filter((entry) => !entry.firstTry)
          .map((entry) => challengePool.find((challenge) => challenge.id === entry.challengeId)?.relatedLessonId)
          .filter((id): id is string => typeof id === 'string'),
      ),
    ];
    const resolved = lessons.filter((lesson) => ids.includes(lesson.id));
    return resolved.length > 0 ? resolved : lessons.filter((lesson) => lesson.id === 'lesson-work');
  }, [log, challengePool]);

  return (
    <div className="container-page animate-fade-up py-12">
      <Link to="/games" className="text-sm text-ink-muted hover:text-saffron-dark">
        <ArrowLeft className="mr-1 inline h-4 w-4" aria-hidden="true" />
        {pick({ de: 'Zurück zu den Spielen', en: 'Back to the games' })}
      </Link>

      <header className="mt-4">
        <p className="label-eyebrow">{pick({ de: 'Strategie trifft Sprache', en: 'Strategy meets language' })}</p>
        <h1 className="mt-2 text-4xl font-semibold">Kultur-Kampf</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          {pick({
            de: 'Die Brettidee kommt von Aadu Puli Aattam, dem Ziegen-und-Tiger-Spiel aus Tamil Nadu in Südindien. Es ist kein deutsches Spiel — hier wird es zum Anlass, Deutsch zu lesen und zu verstehen.',
            en: 'The board idea comes from Aadu Puli Aattam, the goat-and-tiger game from Tamil Nadu in southern India. It is not a German game — here it becomes a reason to read and understand German.',
          })}
        </p>
      </header>

      {phase === 'intro' && (
        <section className="card mt-8 max-w-3xl p-6">
          <h2 className="font-display text-2xl font-semibold">
            {pick({ de: 'Wie du spielst', en: 'How you play' })}
          </h2>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft">
            <li>• {pick({ de: 'Du spielst die Ziegen, der Computer spielt die drei Tiger.', en: 'You play the goats; the computer plays the three tigers.' })}</li>
            <li>• {pick({ de: `Du setzt ${GOAT_COUNT} Ziegen. Danach ziehen die Ziegen einen Schritt weiter.`, en: `You place ${GOAT_COUNT} goats. After that the goats step one point at a time.` })}</li>
            <li>• {pick({ de: `Die Tiger gewinnen nach ${CAPTURE_TARGET} Fängen. Du gewinnst, wenn die Tiger nicht mehr ziehen können.`, en: `The tigers win after ${CAPTURE_TARGET} captures. You win when the tigers have no legal move left.` })}</li>
            <li>• {pick({ de: 'Jeder zweite Zug stellt dir eine Deutsch-Aufgabe. Eine richtige Antwort nimmt dem Tiger einen Zug weg.', en: 'Every second move gives you a German task. A correct answer takes one move away from the tiger.' })}</li>
          </ul>

          <div className="mt-6 flex flex-wrap items-end gap-4">
            <Select
              controlId="kampf-difficulty"
              label={pick({ de: 'Schwierigkeit', en: 'Difficulty' })}
              value={difficulty}
              onChange={(next) => setDifficulty(next as Difficulty)}
              options={[
                { value: 'A1', label: pick({ de: 'Leicht — A1, englische Hinweise', en: 'Easy — A1, English hints' }) },
                { value: 'A2', label: pick({ de: 'Schwer — A2, mehr Lesetext, weniger Unterstützung', en: 'Hard — A2, more reading, less support' }) },
              ]}
            />
            <button type="button" onClick={() => setPhase('rules')} className="btn-secondary">
              {pick({ de: 'Regeln ansehen', en: 'Learn the rules' })}
            </button>
            <button type="button" onClick={startMatch} className="btn-primary">
              <Swords className="h-4 w-4" aria-hidden="true" />
              {attempts > 0 ? pick({ de: 'Neue Partie', en: 'New match' }) : pick({ de: 'Partie starten', en: 'Start match' })}
            </button>
          </div>
        </section>
      )}

      {phase === 'rules' && (
        <section className="card mt-8 max-w-3xl p-6">
          <h2 className="font-display text-2xl font-semibold">{pick({ de: 'Regeln dieser Variante', en: 'Rules of this variant' })}</h2>
          <p className="mt-2 text-sm text-ink-muted">
            {pick({
              de: 'Aadu Puli Aattam wird in mehreren Varianten gespielt. Diese App spielt genau eine davon, damit die Regeln nachvollziehbar bleiben:',
              en: 'Aadu Puli Aattam is played in several variants. This app plays exactly one of them so the rules stay verifiable:',
            })}
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft">
            <li>• {pick({ de: `Brett ${LINE_SUMMARY} = 25 Punkte. Waagerechte und senkrechte Linien überall, Diagonale in den vier Eckfeldern.`, en: `${LINE_SUMMARY} board = 25 points. Horizontal and vertical lines everywhere, diagonals in the four corner squares.` })}</li>
            <li>• {pick({ de: '3 Tiger auf den Punkten ' + TIGER_START_POINTS.join(', ') + '. Sie ziehen zuerst.', en: '3 tigers on points ' + TIGER_START_POINTS.join(', ') + '. They move first.' })}</li>
            <li>• {pick({ de: 'Ein Tiger fängt, indem er über eine Ziege auf den nächsten Punkt derselben Linie springt.', en: 'A tiger captures by jumping over a goat to the next point on the same line.' })}</li>
            <li>• {pick({ de: 'Ziegen werden gesetzt (eine pro Zug) und ziehen danach einen Schritt.', en: 'Goats are placed one per turn and afterwards step one point.' })}</li>
            <li>• {pick({ de: 'Achtung: Tiger dürfen auch zurückziehen. Blockieren heißt wirklich: alle Züge verbieten.', en: 'Note: tigers may also move backwards. Blocking really means removing every move.' })}</li>
          </ul>
          <div className="mt-6 flex gap-3">
            <button type="button" onClick={() => setPhase('intro')} className="btn-secondary">
              {pick({ de: 'Zurück', en: 'Back' })}
            </button>
            <button type="button" onClick={startMatch} className="btn-primary">
              {pick({ de: 'Verstanden — starten', en: 'Understood — start' })}
            </button>
          </div>
        </section>
      )}

      {phase === 'play' && (
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="card p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-semibold">
                {board.winner
                  ? pick({ de: 'Partie beendet', en: 'Match finished' })
                  : pendingChallenge !== null
                    ? pick({ de: 'Sprachzug: Deutsch-Aufgabe', en: 'Language move: German task' })
                    : board.turn === 'goat'
                      ? pick({ de: 'Du bist am Zug (Ziegen)', en: 'Your turn (goats)' })
                      : pick({ de: 'Der Tiger überlegt …', en: 'The tiger is thinking …' })}
              </p>
              <div className="flex flex-wrap gap-3 text-sm text-ink-soft">
                <span>
                  {pick({ de: 'Ziegen gesetzt', en: 'Goats placed' })}: {board.goatsPlaced}/{GOAT_COUNT}
                </span>
                <span>
                  {pick({ de: 'Gefangen', en: 'Captured' })}: {board.tigerCaptures}/{CAPTURE_TARGET}
                </span>
              </div>
            </div>

            {/* Board: SVG lines plus buttons, so every point is keyboard reachable. */}
            <div className="mt-4 overflow-x-auto">
              <div
                className="relative mx-auto"
                style={{ width: BOARD_SIZE * CELL, height: BOARD_SIZE * CELL }}
              >
                <svg
                  width={BOARD_SIZE * CELL}
                  height={BOARD_SIZE * CELL}
                  className="absolute inset-0"
                  aria-hidden="true"
                >
                  {ADJACENCY.map((targets, from) =>
                    targets
                      .filter((to) => to > from)
                      .map((to) => (
                        <line
                          key={`${from}-${to}`}
                          x1={(from % BOARD_SIZE) * CELL + CELL / 2}
                          y1={Math.floor(from / BOARD_SIZE) * CELL + CELL / 2}
                          x2={(to % BOARD_SIZE) * CELL + CELL / 2}
                          y2={Math.floor(to / BOARD_SIZE) * CELL + CELL / 2}
                          stroke="rgba(33,28,21,0.25)"
                          strokeWidth={2}
                        />
                      )),
                  )}
                </svg>

                {Array.from({ length: BOARD_SIZE * BOARD_SIZE }, (_, index) => {
                  const piece = board.points[index];
                  const isSelected = selected === index;
                  const isTarget = legalTargets.has(index);
                  const isPlace = board.turn === 'goat' && board.goatsPlaced < GOAT_COUNT && placeCandidates.has(index);
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => onPointClick(index)}
                      aria-label={boardLabel(index)}
                      aria-pressed={isSelected}
                      className={`absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-lg transition-colors ${
                        isSelected
                          ? 'border-saffron bg-saffron/20'
                          : isTarget
                            ? 'border-forest border-dashed bg-forest/10'
                            : isPlace
                              ? 'border-dashed border-ink/25 bg-white'
                              : 'border-ink/20 bg-ivory-50'
                      }`}
                      style={{
                        left: (index % BOARD_SIZE) * CELL + CELL / 2,
                        top: Math.floor(index / BOARD_SIZE) * CELL + CELL / 2,
                      }}
                    >
                      <span aria-hidden="true">
                        {piece === 'tiger' ? '🐅' : piece === 'goat' ? '🐐' : isTarget ? '◇' : isPlace ? '＋' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-4 text-sm text-ink-soft">
              {pick({
                de: 'Gestrichelter Kreis = möglicher Zug · „＋“ = Ziege hier setzen · ausgewählte Ziege ist orange umrandet.',
                en: 'Dashed circle = possible move · “＋” = place a goat here · the selected goat has an orange ring.',
              })}
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  const suggestion = suggestGoatMove(board);
                  setHintMove(suggestion);
                }}
                className="btn-secondary"
              >
                {pick({ de: 'Zug-Tipp', en: 'Move hint' })}
              </button>
              <button type="button" onClick={startMatch} className="btn-secondary">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {pick({ de: 'Neu starten', en: 'Restart' })}
              </button>
              <button
                type="button"
                onClick={() => finish(board, log, hintsUsed, turnsPlayed)}
                className="btn-secondary"
              >
                {pick({ de: 'Partie beenden', en: 'End match' })}
              </button>
            </div>

            {hintMove && (
              <p className="mt-3 rounded-xl border border-gold/40 bg-gold-light/20 px-4 py-3 text-sm text-ink-soft">
                {pick({ de: 'Vorschlag', en: 'Suggestion' })}:{' '}
                {hintMove.type === 'place'
                  ? pick({ de: 'Ziege auf Feld', en: 'Place a goat on' }) + ` ${hintMove.to + 1}`
                  : `${pick({ de: 'Ziehe von', en: 'Move from' })} ${(hintMove.from ?? 0) + 1} ${pick({ de: 'nach', en: 'to' })} ${hintMove.to + 1}`}
              </p>
            )}
          </section>

          <aside className="space-y-4">
            <section className="card p-5">
              <p className="label-eyebrow">{pick({ de: 'Sprachzug', en: 'Language move' })}</p>
              {activeChallenge ? (
                <div className="mt-3">
                  <ChallengeCard
                    challenge={activeChallenge}
                    progressLabel={pick({ de: 'Deutsch-Aufgabe für den Zug', en: 'German task for this move' })}
                    onResolved={resolveChallenge}
                    continueLabel={pick({ de: 'Weiter spielen', en: 'Continue playing' })}
                  />
                </div>
              ) : (
                <p className="mt-3 text-sm text-ink-soft">
                  {pick({
                    de: 'Jeder zweite Zug braucht eine richtige Deutsch-Antwort. Richtig = der Tiger muss einen Zug aussetzen.',
                    en: 'Every second move needs a correct German answer. Correct = the tiger must skip a move.',
                  })}
                </p>
              )}
            </section>

            <section className="card p-5">
              <p className="label-eyebrow">{pick({ de: 'Deine Statistik', en: 'Your stats' })}</p>
              <ul className="mt-3 space-y-1 text-sm text-ink-soft">
                <li>
                  {pick({ de: 'Züge', en: 'Moves' })}: {turnsPlayed}
                </li>
                <li>
                  {pick({ de: 'Deutsch-Aufgaben', en: 'German tasks' })}: {log.filter((entry) => entry.correct).length}/{log.length}
                </li>
                <li>
                  {pick({ de: 'Ziegen auf dem Brett', en: 'Goats on board' })}: {goatsOnBoard(board)}
                </li>
              </ul>
            </section>
          </aside>
        </div>
      )}

      {phase === 'result' && (
        <section className="card mt-8 max-w-3xl p-6">
          <h2 className="font-display text-2xl font-semibold">{pick({ de: 'Ergebnis', en: 'Results' })}</h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="paper-panel">
              <p className="label-eyebrow">{pick({ de: 'Spielergebnis', en: 'Board result' })}</p>
              <p className="mt-2 font-semibold">
                {board.winner === 'goat'
                  ? pick({ de: 'Sieg für die Ziegen — die Tiger sind blockiert.', en: 'Win for the goats — the tigers are blocked.' })
                  : board.winner === 'tiger'
                    ? pick({ de: 'Die Tiger haben genug Ziegen gefangen.', en: 'The tigers captured enough goats.' })
                    : board.winner === 'draw'
                      ? pick({ de: 'Unentschieden — Zuglimit erreicht.', en: 'Draw — the move limit was reached.' })
                      : pick({ de: 'Partie vorzeitig beendet.', en: 'Match ended early.' })}
              </p>
            </div>
            <div className="paper-panel">
              <p className="label-eyebrow">{pick({ de: 'Deutsch-Ergebnis', en: 'German result' })}</p>
              <p className="mt-2 font-semibold">
                {log.filter((entry) => entry.correct).length}/{log.length} {pick({ de: 'richtig', en: 'correct' })}
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                {pick({ de: 'Beim ersten Versuch', en: 'On the first try' })}: {log.filter((entry) => entry.firstTry).length}
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                {pick({ de: 'Hinweise benutzt', en: 'Hints used' })}: {hintsUsed}
              </p>
            </div>
          </div>

          <p className="mt-4 rounded-xl border border-forest/30 bg-forest/5 p-4 text-sm text-ink-soft">
            {pick({
              de: 'Ein Brettsieg heißt nicht, dass dein Deutsch sitzt — und eine Niederlage sagt nichts über deine Sprache aus. Beides wird hier getrennt gezählt.',
              en: 'Winning the board does not mean your German is secure — and losing says nothing about your language. The two are counted separately here.',
            })}
          </p>

          <div className="mt-5">
            <p className="label-eyebrow">{pick({ de: 'Geübter Wortschatz', en: 'Vocabulary practised' })}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {vocabularyPractised.length === 0 && (
                <span className="text-sm text-ink-muted">{pick({ de: 'Noch keine Wörter geübt.', en: 'No words practised yet.' })}</span>
              )}
              {vocabularyPractised.map((entry) => (
                <Link
                  key={entry.id}
                  to={`/vocabulary?q=${encodeURIComponent(entry.germanWord)}`}
                  className="chip bg-forest/10 text-forest-dark hover:bg-forest/20"
                >
                  {entry.article ? `${entry.article} ` : ''}
                  {entry.germanWord} — {entry.englishMeaning}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <p className="label-eyebrow">{pick({ de: 'Empfohlene Wiederholung', en: 'Recommended revision' })}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {recommendedLessons.map((lesson) => (
                <Link key={lesson.id} to={`/learn/${lesson.category}`} className="btn-secondary">
                  {pick(lesson.title)}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={startMatch} className="btn-primary">
              {pick({ de: 'Nochmal spielen', en: 'Play again' })}
            </button>
            <Link to="/games" className="btn-secondary">
              {pick({ de: 'Andere Spiele', en: 'Other games' })}
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
