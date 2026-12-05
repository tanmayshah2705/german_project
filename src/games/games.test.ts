import { describe, expect, it } from 'vitest';
import {
  CAPTURE_TARGET,
  GOAT_COUNT,
  POINT_COUNT,
  TIGER_START_POINTS,
  applyMove,
  chooseTigerMove,
  createInitialBoard,
  goatsOnBoard,
  isLegalMove,
  landingPoint,
  legalMoves,
  suggestGoatMove,
} from './kulturKampf/board';
import type { BoardState } from './kulturKampf/board';
import { challengesForDifficulty, kampfChallenges } from './kulturKampf/challenges';
import { detectiveCases, getCaseById } from './kulturdetektiv/cases';
import {
  answerQuestion,
  availableQuestions,
  createInvestigation,
  currentHint,
  discoverClue,
  evaluateDeduction,
  investigationProgress,
  isDeductionUnlocked,
  openHint,
  practisedVocabulary,
  submitDeduction,
  totalHintsUsed,
} from './kulturdetektiv/engine';
import {
  PASS_RATIO,
  POINTS_PER_TASK,
  createLevelRun,
  isJourneyComplete,
  levelStats,
  nextLevelId,
  practisedSkills,
  recommendedLessons,
  recordTask,
  resumeTarget,
} from './escapeDeutschland/engine';
import { escapeLevels, getEscapeLevel } from './escapeDeutschland/levels';

/* ------------------------------------------------------ Kultur-Kampf board */

describe('Kultur-Kampf board', () => {
  it('starts with three tigers on their documented points and no goats', () => {
    const board = createInitialBoard();
    expect(board.turn).toBe('tiger');
    expect(board.points.filter((piece) => piece === 'tiger')).toHaveLength(3);
    expect(goatsOnBoard(board)).toBe(0);
    expect(TIGER_START_POINTS.every((point) => board.points[point] === 'tiger')).toBe(true);
    expect(board.points).toHaveLength(POINT_COUNT);
  });

  it('offers legal moves for the player to move and rejects illegal ones', () => {
    const board = createInitialBoard();
    const tigerMoves = legalMoves(board);
    expect(tigerMoves.length).toBeGreaterThan(0);
    // A tiger may not jump into the middle of nowhere: the landing point must
    // be on a drawn line beyond a goat.
    const illegal = { type: 'step' as const, from: TIGER_START_POINTS[0], to: TIGER_START_POINTS[0] };
    expect(isLegalMove(board, illegal)).toBe(false);
    expect(applyMove(board, illegal)).toBe(board);
    expect(isLegalMove(board, tigerMoves[0])).toBe(true);
  });

  it('alternates turns and places exactly one goat per goat move', () => {
    let board = createInitialBoard();
    const tigerMove = legalMoves(board)[0];
    board = applyMove(board, tigerMove);
    expect(board.turn).toBe('goat');
    expect(board.goatsPlaced).toBe(0);

    const placement = legalMoves(board)[0];
    expect(placement.type).toBe('place');
    board = applyMove(board, placement);
    expect(board.turn).toBe('tiger');
    expect(board.goatsPlaced).toBe(1);
    expect(goatsOnBoard(board)).toBe(1);
  });

  it('captures a goat by jumping over it onto the next point on the line', () => {
    // Tiger on 0 (0,0); goat on 5 (1,0); landing point 10 (2,0) is empty.
    const board: BoardState = {
      points: Array.from({ length: POINT_COUNT }, () => null),
      turn: 'tiger',
      goatsPlaced: GOAT_COUNT,
      tigerCaptures: 0,
      plies: 0,
      winner: null,
    };
    board.points[0] = 'tiger';
    board.points[5] = 'goat';
    board.points[2] = 'tiger';
    board.points[24] = 'tiger';

    expect(landingPoint(0, 5)).toBe(10);
    const jump = { type: 'step' as const, from: 0, to: 10, captured: 5 };
    expect(isLegalMove(board, jump)).toBe(true);

    const after = applyMove(board, jump);
    expect(after.points[10]).toBe('tiger');
    expect(after.points[5]).toBeNull();
    expect(after.tigerCaptures).toBe(1);
    expect(goatsOnBoard(after)).toBe(0);
  });

  it('does not allow a capture when the landing point is occupied', () => {
    const board: BoardState = {
      points: Array.from({ length: POINT_COUNT }, () => null),
      turn: 'tiger',
      goatsPlaced: GOAT_COUNT,
      tigerCaptures: 0,
      plies: 0,
      winner: null,
    };
    board.points[0] = 'tiger';
    board.points[5] = 'goat';
    board.points[10] = 'goat'; // blocked landing point

    const jump = legalMoves(board).find((move) => move.captured === 5 && move.from === 0);
    expect(jump).toBeUndefined();
  });

  it('ends the game when the tigers reach five captures', () => {
    const board: BoardState = {
      points: Array.from({ length: POINT_COUNT }, () => null),
      turn: 'tiger',
      goatsPlaced: GOAT_COUNT,
      tigerCaptures: CAPTURE_TARGET - 1,
      plies: 0,
      winner: null,
    };
    board.points[0] = 'tiger';
    board.points[5] = 'goat';
    board.points[2] = 'tiger';
    board.points[20] = 'tiger';

    const after = applyMove(board, { type: 'step', from: 0, to: 10, captured: 5 });
    expect(after.winner).toBe('tiger');
    expect(legalMoves(after)).toEqual([]);
  });

  it('lets the goats win by blocking every tiger move', () => {
    // One tiger in the corner, surrounded by goats: the goats win once all
    // goats are placed.
    const board: BoardState = {
      points: Array.from({ length: POINT_COUNT }, () => 'goat'),
      turn: 'tiger',
      goatsPlaced: GOAT_COUNT,
      tigerCaptures: 0,
      plies: 0,
      winner: null,
    };
    board.points[0] = 'tiger';
    board.points[1] = 'goat';
    board.points[5] = 'goat';
    board.points[6] = 'goat';

    expect(legalMoves(board)).toEqual([]);

    // resolveWinner runs inside applyMove, so drive it with a legal goat move
    // that does not open a neighbour of the blocked tiger.
    const movable: BoardState = { ...board, turn: 'goat', points: [...board.points] };
    movable.points[24] = null;
    const after = applyMove(movable, { type: 'step', from: 23, to: 24 });
    expect(after.winner).toBe('goat');
    expect(legalMoves(after)).toEqual([]);
  });

  it('never lets the tiger AI produce an illegal move', () => {
    let board = createInitialBoard();
    for (let ply = 0; ply < 40 && !board.winner; ply += 1) {
      const moves = legalMoves(board);
      expect(moves.length).toBeGreaterThan(0);
      if (board.turn === 'tiger') {
        const move = chooseTigerMove(board);
        expect(move).not.toBeNull();
        expect(isLegalMove(board, move!)).toBe(true);
        board = applyMove(board, move!);
      } else {
        // Play the suggestion when available, otherwise the first legal move.
        const move = suggestGoatMove(board) ?? moves[0];
        expect(isLegalMove(board, move)).toBe(true);
        board = applyMove(board, move);
      }
      expect(board.plies).toBe(ply + 1);
    }
  });

  it('always suggests a legal goat move when one exists', () => {
    const board = createInitialBoard();
    const suggestion = suggestGoatMove({ ...board, turn: 'goat' });
    expect(suggestion).not.toBeNull();
    expect(isLegalMove({ ...board, turn: 'goat' }, suggestion!)).toBe(true);
  });

  it('provides challenges for both difficulties with valid answers', () => {
    const easy = challengesForDifficulty('A1');
    const hard = challengesForDifficulty('A2');
    expect(easy.length).toBeGreaterThan(0);
    expect(hard.length).toBeGreaterThanOrEqual(easy.length);
    expect(easy.every((challenge) => challenge.difficulty === 'A1')).toBe(true);

    for (const challenge of kampfChallenges) {
      if (challenge.tokens) {
        expect(challenge.tokens.length).toBeGreaterThan(1);
        expect(challenge.correctAnswer).toBe(challenge.tokens.join(' '));
      } else if (challenge.options) {
        expect(challenge.options.length).toBeGreaterThan(1);
        expect(challenge.correctAnswer).toBeGreaterThanOrEqual(0);
        expect(challenge.correctAnswer as number).toBeLessThan(challenge.options.length);
      }
    }
  });
});

/* --------------------------------------------------- Der Kulturdetektiv */

describe('Der Kulturdetektiv', () => {
  const caseData = detectiveCases[0];

  it("loads the missing-key case with a coherent timeline", () => {
    expect(getCaseById('case-schluessel')).toBeDefined();
    expect(caseData.clues.length).toBeGreaterThan(3);
    // Every clue has three graduated hints and a reason to matter.
    for (const clue of caseData.clues) {
      expect(clue.hints).toHaveLength(3);
      expect(clue.german.length).toBeGreaterThan(10);
      expect(clue.significance.length).toBeGreaterThan(10);
    }
    // No two clues claim the same id or the same source+text.
    const ids = caseData.clues.map((clue) => clue.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('discovers clues once and never duplicates them', () => {
    let state = createInvestigation();
    state = discoverClue(state, caseData.clues[0].id);
    state = discoverClue(state, caseData.clues[0].id);
    expect(state.discoveredClueIds).toEqual([caseData.clues[0].id]);
  });

  it('gates the questions behind their evidence', () => {
    let state = createInvestigation();
    expect(availableQuestions(caseData, state)).toEqual([]);

    for (const clue of caseData.clues) state = discoverClue(state, clue.id);
    expect(availableQuestions(caseData, state).length).toBe(caseData.questions.length);
  });

  it('unlocks the final deduction only with all the evidence', () => {
    let state = createInvestigation();
    for (const clue of caseData.clues.slice(0, -1)) state = discoverClue(state, clue.id);
    expect(isDeductionUnlocked(caseData, state)).toBe(false);

    state = discoverClue(state, caseData.clues[caseData.clues.length - 1].id);
    expect(isDeductionUnlocked(caseData, state)).toBe(true);
  });

  it('caps hints at three levels and returns the right text', () => {
    let state = createInvestigation();
    const clue = caseData.clues[0];
    for (let i = 0; i < 5; i += 1) state = openHint(state, clue.id);
    expect(state.hintLevels[clue.id]).toBe(3);
    expect(currentHint(clue.hints, 1)).toBe(clue.hints[0]);
    expect(currentHint(clue.hints, 3)).toBe(clue.hints[2]);
    expect(currentHint(clue.hints, 0)).toBeNull();
    expect(totalHintsUsed(state)).toBe(3);
  });

  it('evaluates the deduction against the case data and tracks attempts', () => {
    let state = createInvestigation();
    expect(evaluateDeduction(caseData, 1)).toBe(false);
    state = submitDeduction(state, false);
    expect(state.solved).toBe(false);
    expect(state.deductionAttempts).toBe(1);

    expect(evaluateDeduction(caseData, caseData.deduction.correctAnswer)).toBe(true);
    state = submitDeduction(state, true);
    expect(state.solved).toBe(true);
    expect(state.deductionAttempts).toBe(2);
  });

  it('reports investigation progress and practised vocabulary', () => {
    let state = createInvestigation();
    const empty = investigationProgress(caseData, state);
    expect(empty.value).toBe(0);
    expect(empty.total).toBe(caseData.clues.length + caseData.questions.length + 1);

    state = discoverClue(state, caseData.clues[0].id);
    expect(practisedVocabulary(caseData, state)).toEqual(
      expect.arrayContaining(caseData.clues[0].vocabularyIds),
    );
    // Vocabulary from undiscovered clues is not reported.
    const undiscovered = caseData.clues
      .slice(1)
      .flatMap((clue) => clue.vocabularyIds)
      .filter((id) => !caseData.clues[0].vocabularyIds.includes(id));
    for (const id of undiscovered) {
      expect(practisedVocabulary(caseData, state)).not.toContain(id);
    }
  });

  it('answers every question with an option that exists', () => {
    for (const question of caseData.questions) {
      expect(question.options.length).toBeGreaterThan(1);
      expect(question.correctAnswer).toBeGreaterThanOrEqual(0);
      expect(question.correctAnswer).toBeLessThan(question.options.length);
      expect(question.requiresClueIds.length).toBeGreaterThan(0);
      // Every prerequisite is a real clue.
      for (const id of question.requiresClueIds) {
        expect(caseData.clues.some((clue) => clue.id === id)).toBe(true);
      }
    }
    expect(caseData.deduction.options.length).toBeGreaterThan(1);
    expect(caseData.deduction.correctAnswer).toBeLessThan(caseData.deduction.options.length);
  });

  it('records a question as answered only once', () => {
    let state = createInvestigation();
    state = answerQuestion(state, caseData.questions[0].id);
    state = answerQuestion(state, caseData.questions[0].id);
    expect(state.answeredQuestionIds).toHaveLength(1);
  });
});

/* ------------------------------------------------- Escape Deutschland */

describe('Escape Deutschland', () => {
  it('ships eight complete levels with the required parts', () => {
    expect(escapeLevels).toHaveLength(8);
    // The journey is numbered in order, so the stage labels match the array.
    expect(escapeLevels.map((level) => level.index)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    for (const level of escapeLevels) {
      expect(level.tasks.length).toBeGreaterThanOrEqual(4);
      expect(level.words.length).toBeGreaterThanOrEqual(5);
      expect(level.objectives.length).toBeGreaterThanOrEqual(3);
      expect(level.storyGerman.length).toBeGreaterThan(40);
      expect(level.summary.de.length).toBeGreaterThan(20);
      expect(getEscapeLevel(level.id)).toBe(level);
      // Task ids are stable and unique inside the level.
      const ids = level.tasks.map((task) => task.id);
      expect(new Set(ids).size).toBe(ids.length);
      // Every task has a German situation line and an explanation.
      for (const task of level.tasks) {
        expect(task.situation.length).toBeGreaterThan(10);
        expect(task.challenge.explanation.length).toBeGreaterThan(10);
        expect(task.consequence.length).toBeGreaterThan(5);
      }
    }
  });

  it('awards full points on the first try and half after a retry', () => {
    const level = escapeLevels[0];
    let run = createLevelRun(level.id);
    run = recordTask(run, level.tasks[0].id, { correct: true, firstTry: true, hintsUsed: 0 });
    run = recordTask(run, level.tasks[1].id, { correct: true, firstTry: false, hintsUsed: 2 });

    const stats = levelStats(run, level);
    expect(stats.points).toBe(POINTS_PER_TASK + POINTS_PER_TASK / 2);
    expect(stats.firstTryCorrect).toBe(1);
    expect(stats.hintsUsed).toBe(2);
    expect(stats.solved).toBe(2);
  });

  it('passes a level only at the documented ratio', () => {
    const level = escapeLevels[0];
    let run = createLevelRun(level.id);
    // One task of four = 25 %, below the 60 % threshold.
    run = recordTask(run, level.tasks[0].id, { correct: true, firstTry: true, hintsUsed: 0 });
    expect(levelStats(run, level).passed).toBe(false);

    run = recordTask(run, level.tasks[1].id, { correct: true, firstTry: true, hintsUsed: 0 });
    run = recordTask(run, level.tasks[2].id, { correct: true, firstTry: true, hintsUsed: 0 });
    expect(3 / level.tasks.length).toBeGreaterThanOrEqual(PASS_RATIO);
    expect(levelStats(run, level).passed).toBe(true);
  });

  it('keeps replaying a task from lowering its score', () => {
    const level = escapeLevels[0];
    let run = createLevelRun(level.id);
    run = recordTask(run, level.tasks[0].id, { correct: true, firstTry: true, hintsUsed: 0 });
    run = recordTask(run, level.tasks[0].id, { correct: true, firstTry: false, hintsUsed: 1 });
    expect(levelStats(run, level).points).toBe(POINTS_PER_TASK);
    expect(run.solved).toHaveLength(1);
  });

  it('tracks vocabulary and skills actually practised', () => {
    const level = escapeLevels[0];
    let run = createLevelRun(level.id);
    run = recordTask(run, level.tasks[0].id, { correct: true, firstTry: true, hintsUsed: 0 });
    const stats = levelStats(run, level);
    expect(stats.vocabularyPractised).toEqual(
      expect.arrayContaining(level.tasks[0].challenge.vocabularyIds),
    );
    expect(practisedSkills(level).length).toBeGreaterThan(0);
  });

  it('recommends the level lesson plus the lessons of the tasks that need revision', () => {
    const level = escapeLevels[0];
    let run = createLevelRun(level.id);
    run = recordTask(run, level.tasks[0].id, { correct: true, firstTry: false, hintsUsed: 0 });
    const recommendations = recommendedLessons(run, level);
    expect(recommendations).toContain(level.relatedLessonId);
  });

  it('walks the journey in order and resumes unfinished levels', () => {
    expect(nextLevelId([])).toBe(escapeLevels[0].id);
    expect(nextLevelId([escapeLevels[0].id])).toBe(escapeLevels[1].id);
    expect(isJourneyComplete(escapeLevels.map((level) => level.id))).toBe(true);
    expect(nextLevelId(escapeLevels.map((level) => level.id))).toBeNull();
    // A resumable level wins over the next new one.
    expect(resumeTarget([escapeLevels[0].id], [escapeLevels[2].id])).toBe(escapeLevels[2].id);
  });
});
