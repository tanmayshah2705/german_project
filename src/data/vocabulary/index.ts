import type { VocabularyEntry } from '../../types';
import { foodVocabulary } from './food';
import { festivalsVocabulary } from './festivals';
import { familyVocabulary } from './family';
import { educationVocabulary } from './education';
import { workVocabulary } from './work';
import { etiquetteVocabulary } from './etiquette';
import { everydayVocabulary } from './everyday';

/** All 70 vocabulary entries, ordered by category then id. */
export const vocabulary: VocabularyEntry[] = [
  ...foodVocabulary,
  ...festivalsVocabulary,
  ...familyVocabulary,
  ...educationVocabulary,
  ...workVocabulary,
  ...etiquetteVocabulary,
  ...everydayVocabulary,
];

/** Fast id → entry lookup. */
const vocabularyById = new Map(vocabulary.map((entry) => [entry.id, entry]));

export function getVocabularyById(id: string): VocabularyEntry | undefined {
  return vocabularyById.get(id);
}

/** Resolve a list of ids, silently dropping unknown ids. */
export function getVocabularyByIds(ids: string[]): VocabularyEntry[] {
  return ids
    .map((id) => vocabularyById.get(id))
    .filter((entry): entry is VocabularyEntry => entry !== undefined);
}

/** Entries of one category. */
export function getVocabularyByCategory(category: VocabularyEntry['category']): VocabularyEntry[] {
  return vocabulary.filter((entry) => entry.category === category);
}
