import type { Achievement, BadgeId, StudentProgress } from '../types';
import { MASTERY_STREAK } from '../services/progressService';

/**
 * Every badge has a criterion that is a pure function of stored progress, so
 * "is this badge earned?" is testable and cannot disagree with what the
 * achievements page shows.
 */
export interface BadgeDefinition extends Achievement {
  /** Progress toward the badge, 0..1, plus a readable count. */
  progress: (progress: StudentProgress) => { value: number; target: number };
}

const completedCount = (progress: StudentProgress): number =>
  progress.completedLessons.length +
  progress.completedActivities.length +
  progress.quizAttempts.length +
  progress.games.reduce((total, game) => total + game.units.filter((unit) => unit.completed).length, 0) +
  progress.scenarios.filter((scenario) => scenario.completed).length +
  progress.completedExplorations.length +
  progress.challengeResults.length;

/** Words with enough consecutive correct retrievals to count as mastered. */
export const masteredVocabularyIds = (progress: StudentProgress): string[] =>
  progress.vocabularyPractice
    .filter((practice) => practice.streak >= MASTERY_STREAK)
    .map((practice) => practice.vocabId);

export const badgeDefinitions: BadgeDefinition[] = [
  {
    id: 'german-explorer',
    title: { de: 'Deutsch-Entdecker', en: 'German Explorer' },
    description: {
      de: 'Fünf Lernaktivitäten abgeschlossen.',
      en: 'Completed five German-learning activities.',
    },
    criterion: { de: '5 Aktivitäten abschließen', en: 'Complete 5 activities' },
    icon: 'Compass',
    progress: (progress) => ({ value: completedCount(progress), target: 5 }),
  },
  {
    id: 'wortschatz-profi',
    title: { de: 'Wortschatz-Profi', en: 'Vocabulary Pro' },
    description: {
      de: 'Zwanzig Wörter durch richtige Antworten gefestigt.',
      en: 'Twenty words secured through correct answers.',
    },
    criterion: {
      de: '20 Wörter je 2× richtig (Serie)',
      en: 'Retrieve 20 words correctly twice in a row',
    },
    icon: 'BookMarked',
    progress: (progress) => ({ value: masteredVocabularyIds(progress).length, target: 20 }),
  },
  {
    id: 'kulturbruecke',
    title: { de: 'Kulturbrücke', en: 'Culture Bridge' },
    description: {
      de: 'Mehrere deutsch-indische Vergleiche bearbeitet.',
      en: 'Worked through several German–Indian comparisons.',
    },
    criterion: {
      de: '3 Vergleiche plus 1 Kultur-Aktivität',
      en: '3 comparisons explored plus 1 cultural activity',
    },
    icon: 'Handshake',
    progress: (progress) => ({
      value: progress.completedExplorations.length + progress.completedActivities.length,
      target: 4,
    }),
  },
  {
    id: 'sprachdetektiv',
    title: { de: 'Sprachdetektiv', en: 'Language Detective' },
    description: { de: 'Einen Kulturfall gelöst.', en: 'Solved a cultural mystery case.' },
    criterion: { de: '1 Fall im Kulturdetektiv lösen', en: 'Solve 1 Kulturdetektiv case' },
    icon: 'Search',
    progress: (progress) => ({
      value: (progress.games.find((game) => game.gameId === 'kulturdetektiv')?.units ?? []).filter(
        (unit) => unit.completed,
      ).length,
      target: 1,
    }),
  },
  {
    id: 'deutschland-entdecker',
    title: { de: 'Deutschland-Entdecker', en: 'Germany Explorer' },
    description: {
      de: 'Die Reise durch Deutschland abgeschlossen.',
      en: 'Completed the journey through Germany.',
    },
    criterion: { de: 'Alle 5 Etappen von Escape Deutschland', en: 'All 5 Escape Deutschland levels' },
    icon: 'MapPin',
    progress: (progress) => ({
      value: (
        progress.games.find((game) => game.gameId === 'escape-deutschland')?.units ?? []
      ).filter((unit) => unit.completed).length,
      target: 5,
    }),
  },
  {
    id: 'aussprache-entdecker',
    title: { de: 'Aussprache-Entdecker', en: 'Pronunciation Explorer' },
    description: {
      de: 'Die ersten Aussprache-Übungen abgeschlossen.',
      en: 'Completed the first pronunciation exercises.',
    },
    criterion: { de: '5 Laute üben', en: 'Practice 5 sounds' },
    icon: 'Mic',
    progress: (progress) => ({ value: progress.pronunciation.length, target: 5 }),
  },
  {
    id: 'feste-kenner',
    title: { de: 'Feste-Kenner', en: 'Festival Expert' },
    description: {
      de: 'Feste aus beiden Kulturen erkundet.',
      en: 'Explored festivals from both cultures.',
    },
    criterion: { de: '6 Feste- oder Essens-Aufgaben', en: '6 festival or food activities' },
    icon: 'PartyPopper',
    progress: (progress) => ({ value: progress.completedExplorations.length, target: 6 }),
  },
  {
    id: 'karten-entdecker',
    title: { de: 'Karten-Entdecker', en: 'Map Explorer' },
    description: { de: 'Regionen in Deutschland und Indien besucht.', en: 'Visited regions in Germany and India.' },
    criterion: { de: '6 Regionen ansehen', en: 'Visit 6 regions' },
    icon: 'Globe',
    progress: (progress) => ({ value: progress.visitedRegions.length, target: 6 }),
  },
  {
    id: 'myth-buster',
    title: { de: 'Klischee-Kritiker', en: 'Myth Buster' },
    description: {
      de: 'Zehn Aussagen über beide Kulturen eingeordnet.',
      en: 'Worked through ten statements about both cultures.',
    },
    criterion: { de: '10 Aussagen beantworten', en: 'Answer 10 statements' },
    icon: 'Scale',
    progress: (progress) => ({ value: progress.answeredMyths.length, target: 10 }),
  },
  {
    id: 'strategie-profi',
    title: { de: 'Strategie-Profi', en: 'Strategy Pro' },
    description: {
      de: 'Eine Partie Kultur-Kampf gespielt und dabei Deutsch geübt.',
      en: 'Played a Kultur-Kampf match and practised German while doing it.',
    },
    criterion: { de: '1 Kultur-Kampf-Partie beenden', en: 'Finish 1 Kultur-Kampf match' },
    icon: 'Swords',
    progress: (progress) => ({
      value: (progress.games.find((game) => game.gameId === 'kultur-kampf')?.units ?? []).filter(
        (unit) => unit.completed,
      ).length,
      target: 1,
    }),
  },
  {
    id: 'kulturkenner',
    title: { de: 'Kulturkenner', en: 'Culture Connoisseur' },
    description: {
      de: 'Die Abschluss-Challenge bestanden.',
      en: 'Passed the Final Cultural Challenge.',
    },
    criterion: { de: 'Finale Challenge abschließen', en: 'Complete the final challenge' },
    icon: 'Trophy',
    progress: (progress) => ({ value: progress.challengeResults.length, target: 1 }),
  },
];

const badgesById = new Map<BadgeId, BadgeDefinition>(
  badgeDefinitions.map((badge) => [badge.id, badge]),
);

export function getBadge(id: BadgeId): BadgeDefinition | undefined {
  return badgesById.get(id);
}

/** Badges whose criterion is met right now. */
export function evaluateBadges(progress: StudentProgress): BadgeId[] {
  return badgeDefinitions
    .filter((badge) => {
      const { value, target } = badge.progress(progress);
      return target > 0 && value >= target;
    })
    .map((badge) => badge.id);
}
