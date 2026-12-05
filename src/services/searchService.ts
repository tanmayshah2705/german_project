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
import { festivals } from '../data/festivals';
import { foodItems } from '../data/foods';
import { mapRegions } from '../data/regions';
import { germanExpressions } from '../data/expressions';
import { pronunciationSounds } from '../data/pronunciation';
import { scenarios } from '../data/scenarios';
import { miniGames } from '../data/miniGames';
import { escapeLevels } from '../games/escapeDeutschland/levels';
import { detectiveCases } from '../games/kulturdetektiv/cases';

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
  // The result links to the vocabulary browser for that category (it used to
  // point at the lesson route, which sent learners to the wrong page).
  for (const entry of vocabulary) {
    push(
      'vocabulary',
      entry.id,
      `${entry.article ? `${entry.article} ` : ''}${entry.germanWord}`,
      `${entry.englishMeaning} — ${entry.exampleGerman}`,
      `/vocabulary?category=${entry.category}&q=${encodeURIComponent(entry.germanWord)}`,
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

  // Games and mini activities.
  push('game', 'kultur-kampf', 'Kultur-Kampf', 'Strategie trifft Sprache — Brettspiel mit Deutsch-Aufgaben.', '/games/kultur-kampf', 8);
  push('game', 'kulturdetektiv', 'Der Kulturdetektiv', 'Lies deutsche Hinweise und löse einen Fall.', '/games/kulturdetektiv', 8);
  push(
    'game',
    'escape-deutschland',
    'Escape Deutschland',
    'Acht Etappen: Willkommen, Bahnhof, Bäckerei, Café, Universität, Supermarkt, Wegbeschreibung, Weihnachtsmarkt.',
    '/games/escape-deutschland',
    8,
  );
  // Each stage is searchable by its own location, so “Bahnhof” finds the stage.
  for (const level of escapeLevels) {
    push(
      'game',
      level.id,
      `${level.titleGerman} — Escape Deutschland`,
      `${level.locationGerman}. ${level.storyGerman}`,
      '/games/escape-deutschland',
      4,
    );
  }
  // Detective cases are searchable by case name.
  for (const caseData of detectiveCases) {
    push(
      'game',
      caseData.id,
      caseData.titleGerman,
      `${caseData.setting}. ${caseData.intro}`,
      '/games/kulturdetektiv',
      4,
    );
  }
  for (const game of miniGames) {
    push('game', game.id, game.title.de, game.description.de, `/mini-games/${game.id}`, 5);
  }
  push('scenario', 'scenarios', 'Alltagssituationen', 'Kurze deutsche Gespräche mit Entscheidungen.', '/scenarios', 5);
  push(
    'lesson',
    'wiederholungsreise',
    'Wiederholungsreise',
    'Wiederholung: Wörter, die du oft falsch hattest, kommen zuerst dran.',
    '/review',
    7,
  );

  // Festivals.
  for (const festival of festivals) {
    push(
      'festival',
      festival.id,
      festival.nameGerman,
      `${festival.period.de} — ${festival.description.de}`,
      '/festivals',
      6,
    );
  }

  // Food.
  for (const item of foodItems) {
    push(
      'food',
      item.id,
      item.germanName ?? item.name,
      `${item.description.de} — ${item.germanSentence}`,
      '/food',
      6,
    );
  }

  // Map regions.
  for (const region of mapRegions) {
    push(
      'region',
      region.id,
      region.name.de,
      `${region.context.de} ${region.languageNotes.de}`,
      '/maps',
      5,
    );
  }

  // Expressions — search the German expression and its meaning.
  for (const expression of germanExpressions) {
    push(
      'expression',
      expression.id,
      expression.expression,
      `${expression.meaning.de} ${expression.situation.de}`,
      '/expressions',
      6,
    );
  }

  // Pronunciation — indexed under the symbol *and* its descriptive name, so
  // “Umlaut”, “ch” and “Aussprache” all find the right entry.
  for (const sound of pronunciationSounds) {
    push(
      'pronunciation',
      sound.id,
      `${sound.symbol} — ${sound.title.de}`,
      `${sound.explanation.de} ${sound.examples.map((example) => example.word).join(', ')}`,
      '/pronunciation',
      5,
    );
  }

  // Scenario titles (the runner lives on /scenarios).
  for (const scenario of scenarios) {
    push('scenario', scenario.id, scenario.title.de, scenario.context.de, '/scenarios', 5);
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
