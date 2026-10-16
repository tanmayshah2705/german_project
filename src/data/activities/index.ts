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
 * Verifies a matching submission.
 *
 * `choices[rowIndex]` is the index of the option the learner picked for that
 * row, or null when the row is untouched. Rows are addressed by position, not
 * by their German headword: two rows that happen to show the same word must
 * still be answerable independently.
 */
export function checkMatchingRows(
  activity: Activity,
  choices: readonly (number | null)[],
): boolean {
  if (activity.content.kind !== 'matching') return false;
  const pairs = activity.content.pairs;
  if (choices.length !== pairs.length) return false;
  return pairs.every((pair, rowIndex) => {
    const picked = choices[rowIndex];
    if (picked === null || picked === undefined) return false;
    const option = pairs[picked];
    if (!option) return false;
    return normalize(option.english) === normalize(pair.english);
  });
}

/** Whether every row of a matching activity has been answered. */
export function isMatchingComplete(
  activity: Activity,
  choices: readonly (number | null)[],
): boolean {
  if (activity.content.kind !== 'matching') return false;
  return (
    choices.length === activity.content.pairs.length &&
    choices.every((choice) => choice !== null && choice !== undefined)
  );
}

/** Whether a situation option is marked appropriate. */
export function isSituationOptionAppropriate(activity: Activity, optionIndex: number): boolean {
  if (activity.content.kind !== 'situation') return false;
  return activity.content.options[optionIndex]?.appropriate === true;
}
