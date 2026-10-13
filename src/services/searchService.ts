/**
 * Search service — full-text search across all educational content.
 *
 * Searches vocabulary, cultural topics, lessons, comparisons, activities,
 * quizzes and categories. Case-insensitive, accent-insensitive, with
 * relevance ranking (title matches rank above body matches).
 *
 * This is intentionally simple: no external search library, just an
 * in-memory index built once at module load. Fine for the content size
 * of Phase 1; can be swapped for a backend later.
 */

import type { Lang, SearchResult, SearchResultType } from '../types';
import { vocabulary } from '../data/vocabulary';
import { lessons } from '../data/lessons';
import { comparisons } from '../data/comparisons';
import { activities } from '../data/activities';
import { quizMetas } from '../data/quizzes';
import { categories } from '../data/categories';
import { allCulturalTopics } from '../data/cultures';

interface IndexedResult {
  result: SearchResult;
  /** Lowercased haystack for matching. */
  haystack: string;
  /** Lowercased title for title-match boosting. */
  title: string;
  /** Weight of this content type for ranking ties. */
  weight: number;
}

/** Folds accents so "fest" matches "Fest" and "Brücke" matches "Bruecke"-style queries. */
function fold(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function buildIndex(): IndexedResult[] {
  const entries: IndexedResult[] = [];

  const push = (
    type: SearchResultType,
    id: string,
    title: string,
    description: string,
    path: string,
    weight: number,
  ) => {
    entries.push({
      result: { type, id, title, description, path },
      haystack: fold(`${title} ${description}`),
      title: fold(title),
      weight,
    });
  };

  // Cultural topics (Germany + India).
  for (const topic of allCulturalTopics) {
    push(
      'culturalTopic',
      topic.id,
      topic.title.de,
      topic.description.de,
      `/explore/${topic.country}/${topic.slug}`,
      5,
    );
  }

  // Lessons.
  for (const lesson of lessons) {
    push('lesson', lesson.id, lesson.title.de, lesson.summary.de, `/learn/${lesson.category}`, 6);
  }

  // Comparisons.
  for (const comparison of comparisons) {
    push(
      'comparison',
      comparison.id,
      categories.find((category) => category.id === comparison.category)?.name.de ?? comparison.category,
      'Vergleich Deutschland und Indien',
      `/compare?category=${comparison.category}`,
      7,
    );
  }

  // Vocabulary — search German word AND English meaning.
  for (const entry of vocabulary) {
    push(
      'vocabulary',
      entry.id,
      `${entry.article ? `${entry.article} ` : ''}${entry.germanWord}`,
      `${entry.englishMeaning} — ${entry.exampleGerman}`,
      `/learn/${entry.category}`,
      4,
    );
  }

  // Activities.
  for (const activity of activities) {
    push('activity', activity.id, activity.title.de, activity.instructions.de, `/activities/${activity.category}`, 3);
  }

  // Quizzes.
  for (const meta of quizMetas) {
    push('quiz', meta.id, meta.title.de, meta.description.de, `/quizzes/${meta.category}`, 3);
  }

  // Categories.
  for (const category of categories) {
    push('category', category.id, category.name.de, category.tagline.de, `/explore?category=${category.id}`, 2);
  }

  return entries;
}

/** Built once at module load — content is static for Phase 1. */
const index = buildIndex();

/** Number of results returned per search. */
const MAX_RESULTS = 20;

/**
 * Searches all content for a query.
 *
 * - Empty/whitespace queries return an empty list.
 * - Matches are case- and accent-insensitive substring matches.
 * - Title matches rank above description matches; content type weight breaks ties.
 */
export function searchContent(query: string, _lang: Lang = 'de'): SearchResult[] {
  const needle = fold(query.trim());
  if (!needle) return [];

  const scored: { entry: IndexedResult; score: number }[] = [];

  for (const entry of index) {
    const inTitle = entry.title.includes(needle);
    const inBody = entry.haystack.includes(needle);
    if (!inTitle && !inBody) continue;
    const score = (inTitle ? 100 : 0) + (inBody ? 10 : 0) + entry.weight;
    scored.push({ entry, score });
  }

  scored.sort((a, b) => b.score - a.score || a.entry.result.title.localeCompare(b.entry.result.title));

  return scored.slice(0, MAX_RESULTS).map((item) => item.entry.result);
}
