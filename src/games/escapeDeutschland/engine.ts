import type { ChallengeResult } from '../../components/ChallengeCard';
import { escapeLevels } from './levels';
import type { EscapeLevel } from './levels';
import { scoreChallenge } from '../../services/answerUtils';

/**
 * Escape Deutschland run rules, separate from the UI.
 *
 * Scoring: full points for a correct first attempt, half points after a retry,
 * nothing for an unsolved task. Hints never reduce the score — they are part of
 * learning, not a penalty.
 */

/** Points available per task. */
export const POINTS_PER_TASK = 10;
/** A level is passed once this share of its tasks is solved. */
export const PASS_RATIO = 0.6;

export interface SolvedTask {
  taskId: string;
  firstTry: boolean;
  hintsUsed: number;
  points: number;
}

export interface LevelRun {
  levelId: string;
  solved: SolvedTask[];
  attempts: number;
}

export function createLevelRun(levelId: string): LevelRun {
  return { levelId, solved: [], attempts: 0 };
}

export function recordTask(run: LevelRun, taskId: string, result: ChallengeResult): LevelRun {
  const points = scoreChallenge(result.firstTry, result.correct, POINTS_PER_TASK);
  const already = run.solved.some((entry) => entry.taskId === taskId);
  return {
    ...run,
    solved: already
      ? run.solved.map((entry) =>
          entry.taskId === taskId && points > entry.points
            ? { taskId, firstTry: result.firstTry, hintsUsed: result.hintsUsed, points }
            : entry,
        )
      : [...run.solved, { taskId, firstTry: result.firstTry, hintsUsed: result.hintsUsed, points }],
  };
}

export interface LevelStats {
  total: number;
  solved: number;
  points: number;
  maxPoints: number;
  firstTryCorrect: number;
  hintsUsed: number;
  passed: boolean;
  vocabularyPractised: string[];
  /** Tasks that were solved only after a retry or not at all, by id. */
  needsRevision: string[];
}

export function levelStats(run: LevelRun, level: EscapeLevel): LevelStats {
  const total = level.tasks.length;
  const solved = run.solved.length;
  const points = run.solved.reduce((sum, entry) => sum + entry.points, 0);
  const maxPoints = total * POINTS_PER_TASK;
  const firstTryCorrect = run.solved.filter((entry) => entry.firstTry).length;
  const hintsUsed = run.solved.reduce((sum, entry) => sum + entry.hintsUsed, 0);
  const failed = level.tasks.filter(
    (task) => !run.solved.some((entry) => entry.taskId === task.id && entry.firstTry),
  );

  const vocabularyPractised = [
    ...new Set(
      level.tasks
        .filter((task) => run.solved.some((entry) => entry.taskId === task.id))
        .flatMap((task) => task.challenge.vocabularyIds),
    ),
  ];

  return {
    total,
    solved,
    points,
    maxPoints,
    firstTryCorrect,
    hintsUsed,
    passed: total > 0 && solved / total >= PASS_RATIO,
    vocabularyPractised,
    needsRevision: failed.map((task) => task.id),
  };
}

/** Skills practised in a level, for the result screen. */
export function practisedSkills(level: EscapeLevel): string[] {
  return [...new Set(level.tasks.map((task) => task.challenge.skill))];
}

/** Lessons recommended after a level, based on the tasks that were not clean. */
export function recommendedLessons(run: LevelRun, level: EscapeLevel): string[] {
  const stats = levelStats(run, level);
  const lessons = new Set<string>([level.relatedLessonId]);
  for (const task of level.tasks) {
    if (!stats.needsRevision.includes(task.id)) continue;
    if (task.challenge.relatedLessonId) lessons.add(task.challenge.relatedLessonId);
  }
  return [...lessons];
}

/** The next level to play, or null when the journey is finished. */
export function nextLevelId(completedLevelIds: string[]): string | null {
  const next = escapeLevels.find((level) => !completedLevelIds.includes(level.id));
  return next ? next.id : null;
}

/** True when the whole journey is complete. */
export function isJourneyComplete(completedLevelIds: string[]): boolean {
  return escapeLevels.every((level) => completedLevelIds.includes(level.id));
}

/** The level whose run is unfinished, for a "continue" button. */
export function resumeTarget(completedLevelIds: string[], resumableLevelIds: string[]): string | null {
  const resumable = escapeLevels.find((level) => resumableLevelIds.includes(level.id));
  if (resumable) return resumable.id;
  return nextLevelId(completedLevelIds);
}
