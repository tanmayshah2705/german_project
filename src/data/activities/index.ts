import type { Activity } from '../../types';
import { foodActivities } from './food';
import { festivalsActivities } from './festivals';
import { familyActivities } from './family';
import { educationActivities } from './education';
import { workActivities } from './work';
import { etiquetteActivities } from './etiquette';
import { everydayActivities } from './everyday';

/** All interactive activities, ordered by category then id. */
export const activities: Activity[] = [
  ...foodActivities,
  ...festivalsActivities,
  ...familyActivities,
  ...educationActivities,
  ...workActivities,
  ...etiquetteActivities,
  ...everydayActivities,
];

const activitiesById = new Map(activities.map((activity) => [activity.id, activity]));

export function getActivityById(id: string): Activity | undefined {
  return activitiesById.get(id);
}

export function getActivitiesByCategory(category: Activity['category']): Activity[] {
  return activities.filter((activity) => activity.category === category);
}

/* ------------------------------------------------------------ checking */

function normalize(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[.!?]+$/g, '')
    .replace(/\s+/g, ' ');
}

/**
 * Checks whether a sentence-completion answer is acceptable.
 * Accepts any of the listed answers, case- and punctuation-insensitive.
 */
export function checkSentenceAnswer(activity: Activity, answer: string): boolean {
  if (activity.content.kind !== 'sentenceCompletion') return false;
  return activity.content.acceptedAnswers.some((candidate) => normalize(candidate) === normalize(answer));
}

/**
 * Verifies a matching submission: a map of german → english.
 * All pairs must be matched correctly.
 */
export function checkMatchingAnswer(
  activity: Activity,
  answer: Record<string, string>,
): boolean {
  if (activity.content.kind !== 'matching') return false;
  return activity.content.pairs.every(
    (pair) => normalize(answer[pair.german] ?? '') === normalize(pair.english),
  );
}

/** Whether a situation option is marked appropriate. */
export function isSituationOptionAppropriate(activity: Activity, optionIndex: number): boolean {
  if (activity.content.kind !== 'situation') return false;
  return activity.content.options[optionIndex]?.appropriate === true;
}
