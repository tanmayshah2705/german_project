/**
 * The single place where experience points and badges are granted.
 *
 * Components never call `awardXpOnce` directly. They report a learning event
 * through `trackEvent`, which:
 *   1. derives a stable event key from the event id,
 *   2. grants the XP at most once for that key (a refresh, a replay or a
 *      double submission cannot duplicate the reward),
 *   3. re-evaluates the badge criteria against the updated record, and
 *   4. returns what was newly earned so the UI can celebrate it.
 */
import type { BadgeId, StudentProgress } from '../types';
import {
  awardBadge,
  awardXpOnce,
  loadProgress,
  hasXpAward,
} from './progressService';
import { evaluateBadges } from '../data/achievements';

/** XP values. Configurable in one place by design. */
export const XP_VALUES = {
  lesson: 10,
  vocabularyExercise: 5,
  quiz: 10,
  gameLevel: 15,
  culturalChallenge: 10,
  pronunciationExercise: 5,
  scenario: 10,
  exploration: 10,
} as const;

export type RewardEventKind = keyof typeof XP_VALUES;

export interface TrackEventInput {
  kind: RewardEventKind;
  /**
   * Stable id of the thing being completed — a lesson id, a game unit id, an
   * activity id. Combined with the kind it forms the duplicate-reward key.
   */
  id: string;
  /** Only complete, successful work earns XP. */
  completed?: boolean;
  /** Overrides the default amount for this kind (partial credit, etc.). */
  amount?: number;
}

export interface RewardOutcome {
  xpAwarded: number;
  newBadges: BadgeId[];
  totalXp: number;
}

/**
 * Reports a completed learning event and returns what it earned.
 *
 * Not completing (for example failing a level) awards nothing, so XP always
 * reflects real learning.
 */
export function trackEvent({ kind, id, completed = true, amount }: TrackEventInput): RewardOutcome {
  const progress = loadProgress();
  if (!completed) {
    return { xpAwarded: 0, newBadges: [], totalXp: progress.xp };
  }

  const eventId = `${kind}:${id}`;
  const award = amount ?? XP_VALUES[kind];
  const result = awardXpOnce(eventId, award);
  const newBadges = syncBadges();

  return {
    xpAwarded: result.awarded ? award : 0,
    newBadges,
    totalXp: result.xp,
  };
}

/** Grants every badge whose criterion is currently met. */
export function syncBadges(): BadgeId[] {
  const progress = loadProgress();
  const earned: BadgeId[] = [];
  for (const badgeId of evaluateBadges(progress)) {
    if (awardBadge(badgeId)) earned.push(badgeId);
  }
  return earned;
}

/** Whether an event's XP has already been granted (used for "replay" labels). */
export function isEventRewarded(kind: RewardEventKind, id: string): boolean {
  return hasXpAward(`${kind}:${id}`);
}

/** Total XP across all awarded events — a consistency check used by tests. */
export function sumAwardedXp(progress: StudentProgress): number {
  return progress.xpAwards.reduce((total, award) => total + award.amount, 0);
}
