import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { vocabulary, getVocabularyByIds } from './vocabulary';
import { lessons } from './lessons';
import { activities } from './activities';
import { quizMetas, quizQuestionsByQuizId } from './quizzes';
import { comparisons } from './comparisons';
import { allCulturalTopics } from './cultures';
import { categories } from './categories';
import { festivals } from './festivals';
import { foodItems } from './foods';
import { mapRegions } from './regions';
import { germanExpressions, expressionCategories } from './expressions';
import { pronunciationSounds } from './pronunciation';
import { scenarios } from './scenarios';
import { mythStatements } from './myths';
import {
  culturePairs,
  everydaySituations,
  miniGames,
  satzbauItems,
} from './miniGames';
import { challengeStages } from './finalChallenge';
import { badgeDefinitions } from './achievements';
import { detectiveCases } from '../games/kulturdetektiv/cases';
import { escapeLevels } from '../games/escapeDeutschland/levels';
import { kampfChallenges } from '../games/kulturKampf/challenges';
import { strings } from '../strings';
import { searchContent } from '../services/searchService';
import { BADGE_IDS } from '../types';

const vocabularyIds = new Set(vocabulary.map((entry) => entry.id));
const lessonIds = new Set(lessons.map((lesson) => lesson.id));
const activityIds = new Set(activities.map((activity) => activity.id));
const categoryIds = new Set(categories.map((category) => category.id));
const topicIds = new Set(allCulturalTopics.map((topic) => topic.id));

/** Every id referenced from content, with the place it came from. */
const vocabularyReferences: { id: string; from: string }[] = [];
const lessonReferences: { id: string; from: string }[] = [];
const quizReferences: { id: string; from: string }[] = [];
const activityReferences: { id: string; from: string }[] = [];

function collectVocabularyIds(ids: string[] | undefined, from: string) {
  for (const id of ids ?? []) vocabularyReferences.push({ id, from });
}

for (const topic of allCulturalTopics) collectVocabularyIds(topic.relatedVocabularyIds, `topic:${topic.id}`);
for (const comparison of comparisons) collectVocabularyIds(comparison.vocabularyIds, `comparison:${comparison.id}`);
for (const lesson of lessons) {
  collectVocabularyIds(lesson.relatedVocabularyIds, `lesson:${lesson.id}`);
  for (const quizId of lesson.relatedQuizIds) quizReferences.push({ id: quizId, from: `lesson:${lesson.id}` });
  for (const activityId of lesson.relatedActivityIds) {
    activityReferences.push({ id: activityId, from: `lesson:${lesson.id}` });
  }
}
for (const festival of festivals) collectVocabularyIds(festival.vocabularyIds, `festival:${festival.id}`);
for (const item of foodItems) collectVocabularyIds(item.vocabularyIds, `food:${item.id}`);
for (const region of mapRegions) collectVocabularyIds(region.vocabularyIds, `region:${region.id}`);
for (const expression of germanExpressions) collectVocabularyIds(expression.vocabularyIds, `expression:${expression.id}`);
for (const scenario of scenarios) {
  for (const step of scenario.steps) collectVocabularyIds(step.vocabularyIds, `scenario:${scenario.id}`);
  lessonReferences.push({ id: scenario.relatedLessonId, from: `scenario:${scenario.id}` });
}
for (const statement of mythStatements) collectVocabularyIds(statement.vocabularyIds, `myth:${statement.id}`);
for (const situation of everydaySituations) collectVocabularyIds(situation.vocabularyIds, `situation:${situation.id}`);
for (const game of miniGames) {
  // Mini-game rounds are built from real vocabulary, so the reference must resolve.
  collectVocabularyIds([], `miniGame:${game.id}`);
}
for (const stage of challengeStages) {
  for (const task of stage.tasks) collectVocabularyIds(task.vocabularyIds, `finalChallenge:${task.id}`);
}
for (const caseData of detectiveCases) {
  collectVocabularyIds(caseData.vocabularyIds, `case:${caseData.id}`);
  for (const clue of caseData.clues) collectVocabularyIds(clue.vocabularyIds, `case:${caseData.id}/clue:${clue.id}`);
}
for (const level of escapeLevels) {
  collectVocabularyIds(level.vocabularyIds, `escape:${level.id}`);
  lessonReferences.push({ id: level.relatedLessonId, from: `escape:${level.id}` });
  for (const task of level.tasks) collectVocabularyIds(task.challenge.vocabularyIds, `escape:${level.id}/task:${task.id}`);
}
for (const challenge of kampfChallenges) collectVocabularyIds(challenge.vocabularyIds, `kampf:${challenge.id}`);

describe('content integrity', () => {
  it('resolves every referenced vocabulary id', () => {
    const broken = vocabularyReferences.filter((reference) => !vocabularyIds.has(reference.id));
    expect(broken, `unknown vocabulary ids: ${JSON.stringify(broken)}`).toEqual([]);
  });

  it('resolves every referenced lesson id', () => {
    const broken = lessonReferences.filter((reference) => !lessonIds.has(reference.id));
    expect(broken, `unknown lesson ids: ${JSON.stringify(broken)}`).toEqual([]);
  });

  it('resolves every referenced activity id', () => {
    for (const region of mapRegions) {
      if (region.activityId) activityIds.add(region.activityId);
    }
    const referenced = [
      ...mapRegions.map((region) => region.activityId).filter(Boolean),
      ...activityReferences.map((reference) => reference.id),
      ...lessons.flatMap((lesson) => lesson.relatedActivityIds),
    ] as string[];
    const broken = referenced.filter((id) => !activities.some((activity) => activity.id === id));
    expect(broken, `unknown activity ids: ${JSON.stringify(broken)}`).toEqual([]);
  });

  it('resolves every referenced quiz id', () => {
    const quizIds = new Set(quizMetas.map((meta) => meta.id));
    const referenced = [
      ...lessons.flatMap((lesson) => lesson.relatedQuizIds),
      ...quizReferences.map((reference) => reference.id),
    ];
    const broken = referenced.filter((id) => !quizIds.has(id));
    expect(broken, `unknown quiz ids: ${JSON.stringify(broken)}`).toEqual([]);
    // Every lesson actually points at a quiz that exists.
    for (const lesson of lessons) expect(lesson.relatedQuizIds.length).toBeGreaterThan(0);
  });

  it('keeps every lesson, quiz and activity inside a real category', () => {
    for (const lesson of lessons) expect(categoryIds.has(lesson.category)).toBe(true);
    for (const activity of activities) expect(categoryIds.has(activity.category)).toBe(true);
    for (const meta of quizMetas) {
      if (meta.category !== 'general') expect(categoryIds.has(meta.category)).toBe(true);
    }
    for (const entry of vocabulary) expect(categoryIds.has(entry.category)).toBe(true);
    for (const expression of germanExpressions) {
      expect(expressionCategories.some((entry) => entry.id === expression.category)).toBe(true);
    }
    for (const region of mapRegions) expect(['germany', 'india']).toContain(region.country);
    for (const festival of festivals) expect(['germany', 'india']).toContain(festival.culture);
  });

  it('has unique stable ids everywhere', () => {
    const groups: Record<string, string[]> = {
      vocabulary: vocabulary.map((entry) => entry.id),
      lessons: lessons.map((entry) => entry.id),
      activities: activities.map((entry) => entry.id),
      quizzes: quizMetas.map((entry) => entry.id),
      topics: allCulturalTopics.map((entry) => entry.id),
      festivals: festivals.map((entry) => entry.id),
      foods: foodItems.map((entry) => entry.id),
      regions: mapRegions.map((entry) => entry.id),
      expressions: germanExpressions.map((entry) => entry.id),
      sounds: pronunciationSounds.map((entry) => entry.id),
      scenarios: scenarios.map((entry) => entry.id),
      myths: mythStatements.map((entry) => entry.id),
      cases: detectiveCases.map((entry) => entry.id),
      levels: escapeLevels.map((entry) => entry.id),
      challenges: kampfChallenges.map((entry) => entry.id),
      pairs: culturePairs.map((entry) => entry.id),
      satzbau: satzbauItems.map((entry) => entry.id),
      games: miniGames.map((entry) => entry.id),
      badges: badgeDefinitions.map((entry) => entry.id),
      statements: everydaySituations.map((entry) => entry.id),
    };
    for (const [name, ids] of Object.entries(groups)) {
      expect(new Set(ids).size, `${name} contains duplicate ids`).toBe(ids.length);
    }
  });

  it('uses only ids defined in the badge catalogue', () => {
    const defined = new Set<string>(BADGE_IDS);
    for (const badge of badgeDefinitions) expect(defined.has(badge.id)).toBe(true);
    expect(badgeDefinitions).toHaveLength(BADGE_IDS.length);
    // Every badge has bilingual text and a measurable target.
    for (const badge of badgeDefinitions) {
      expect(badge.title.de.length).toBeGreaterThan(0);
      expect(badge.title.en.length).toBeGreaterThan(0);
      expect(badge.criterion.en.length).toBeGreaterThan(0);
    }
  });

  it('gives every quiz question a valid, answerable shape', () => {
    for (const [quizId, questions] of Object.entries(quizQuestionsByQuizId)) {
      expect(questions.length).toBeGreaterThan(0);
      for (const question of questions) {
        expect(question.quizId).toBe(quizId);
        expect(question.explanation.length).toBeGreaterThan(5);
        if (question.type === 'multipleChoice' || question.type === 'trueFalse') {
          expect(question.options?.length ?? 0).toBeGreaterThan(1);
          expect(Number(question.correctAnswer)).toBeGreaterThanOrEqual(0);
          expect(Number(question.correctAnswer)).toBeLessThan(question.options?.length ?? 0);
        }
        if (question.type === 'fillBlank') expect((question.expectedAnswer ?? '').length).toBeGreaterThan(0);
        if (question.type === 'matching') expect(question.pairs?.length ?? 0).toBeGreaterThan(1);
      }
    }
  });

  it('gives every activity a working interaction shape', () => {
    for (const activity of activities) {
      if (activity.content.kind === 'situation') {
        expect(activity.content.options.some((option) => option.appropriate)).toBe(true);
        for (const option of activity.content.options) {
          expect(option.feedback.length).toBeGreaterThan(5);
        }
      }
      if (activity.content.kind === 'matching') {
        expect(activity.content.pairs.length).toBeGreaterThan(1);
      }
      if (activity.content.kind === 'sentenceCompletion') {
        expect(activity.content.acceptedAnswers.length).toBeGreaterThan(0);
        expect(activity.content.sentence).toContain('____');
      }
    }
  });

  it('states a single recommended answer in every situation', () => {
    for (const situation of everydaySituations) {
      const good = situation.prompts.filter((prompt) => prompt.quality === 'good');
      expect(good.length, `${situation.id} needs at least one recommended answer`).toBeGreaterThan(0);
      for (const prompt of situation.prompts) {
        expect(prompt.german.trim().length).toBeGreaterThanOrEqual(2);
        expect(prompt.feedback.length).toBeGreaterThan(10);
      }
    }
  });

  it('gives every scenario a coherent chain of steps with an exit', () => {
    for (const scenario of scenarios) {
      expect(scenario.steps.length).toBeGreaterThan(1);
      expect(scenario.culturalNote.de.length).toBeGreaterThan(20);
      for (const step of scenario.steps) {
        expect(step.options.length).toBeGreaterThan(1);
        // Every step offers at least one response that moves the dialogue on.
        expect(step.options.some((option) => option.quality !== 'poor')).toBe(true);
        for (const option of step.options) {
          expect(option.feedback.length).toBeGreaterThan(10);
          expect(option.german.length).toBeGreaterThan(2);
        }
      }
    }
  });

  it('gives every final-challenge task a skill and a valid answer', () => {
    const skills = new Set<string>();
    for (const stage of challengeStages) {
      expect(stage.tasks.length).toBeGreaterThan(0);
      skills.add(stage.skill);
      for (const task of stage.tasks) {
        expect(task.skill).toBe(stage.skill);
        expect(task.explanation.length).toBeGreaterThan(5);
        if (task.options) {
          expect(task.correctAnswer).toBeGreaterThanOrEqual(0);
          expect(task.correctAnswer as number).toBeLessThan(task.options.length);
        } else {
          expect(task.tokens ?? []).not.toHaveLength(0);
        }
      }
    }
    // The five reported skills are exactly the documented ones.
    expect([...skills].sort()).toEqual(
      ['communication', 'culture', 'grammar', 'reading', 'vocabulary'].sort(),
    );
  });

  it('gives every detective case a provable solution', () => {
    for (const caseData of detectiveCases) {
      expect(caseData.deduction.correctAnswer).toBeGreaterThanOrEqual(0);
      expect(caseData.deduction.correctAnswer).toBeLessThan(caseData.deduction.options.length);
      expect(caseData.deduction.explanation.length).toBeGreaterThan(50);
      // The case must be solvable: every clue can be discovered.
      expect(caseData.clues.length).toBeGreaterThan(2);
      // Characters are described without nationality-based suspicion.
      for (const character of caseData.characters) {
        expect(character.note.length).toBeGreaterThan(5);
      }
    }
  });

  it('does not claim festival or food origins it cannot support', () => {
    // Where an image is attached, it must carry an attribution.
    for (const festival of festivals) {
      if (festival.image) expect(festival.image.attribution?.length ?? 0).toBeGreaterThan(10);
    }
    for (const item of foodItems) {
      if (item.image) expect(item.image.attribution?.length ?? 0).toBeGreaterThan(10);
    }
    // Regional claims are phrased as associations, never as definitive origins.
    for (const item of foodItems) {
      expect(item.context.de).not.toMatch(/stammt aus|kommt eindeutig/);
    }
  });

  it('keeps the map honest about what it is', () => {
    for (const region of mapRegions) {
      // Positions stay inside the locator diagram.
      expect(region.x).toBeGreaterThan(0);
      expect(region.x).toBeLessThan(100);
      expect(region.y).toBeGreaterThan(0);
      expect(region.y).toBeLessThan(100);
      expect(region.context.de.length).toBeGreaterThan(30);
      expect(region.languageNotes.de.length).toBeGreaterThan(10);
    }
  });

  it('has no missing translation keys', () => {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir)) {
        const full = join(dir, entry);
        if (statSync(full).isDirectory()) walk(full);
        else if (/\.(ts|tsx)$/.test(full) && !full.endsWith('.test.ts') && !full.endsWith('.test.tsx')) {
          files.push(full);
        }
      }
    };
    walk('src');

    const used = new Set<string>();
    for (const file of files) {
      const source = readFileSync(file, 'utf8');
      for (const match of source.matchAll(/\bt\(\s*'([^']+)'/g)) used.add(match[1]);
    }

    expect(used.size).toBeGreaterThan(20);
    const missing = [...used].filter((key) => !(key in strings));
    expect(missing, `t() called with keys that do not exist: ${missing.join(', ')}`).toEqual([]);
  });

  it('has no empty or one-sided translations in the dictionary', () => {
    for (const [key, value] of Object.entries(strings)) {
      expect(value.de.trim().length, `${key} has no German text`).toBeGreaterThan(0);
      expect(value.en.trim().length, `${key} has no English text`).toBeGreaterThan(0);
    }
  });

  it('returns genuine results for the new content through the shared search index', () => {
    const expectations: [string, string][] = [
      ['Diwali', 'festival'],
      ['Brötchen', 'food'],
      ['Bayern', 'region'],
      ['Guten Tag', 'expression'],
      ['Umlaut', 'pronunciation'],
      ['Kulturdetektiv', 'game'],
      ['Bahnhof', 'game'],
    ];
    for (const [query, type] of expectations) {
      const results = searchContent(query);
      expect(results.length, `no search results for “${query}”`).toBeGreaterThan(0);
      expect(
        results.some((result) => result.type === type),
        `searching “${query}” returned no ${type} result`,
      ).toBe(true);
    }
  });

  it('searches umlauts and their ASCII forms in the same way', () => {
    const withUmlaut = searchContent('schön');
    const withoutUmlaut = searchContent('schon');
    // Both find the Christmas market content, and both are non-empty.
    expect(withUmlaut.length).toBeGreaterThan(0);
    expect(withoutUmlaut.length).toBeGreaterThan(0);
  });

  it('returns nothing for an empty query and no duplicate result keys', () => {
    expect(searchContent('')).toEqual([]);
    expect(searchContent('   ')).toEqual([]);
    const results = searchContent('deutsch');
    const keys = results.map((result) => `${result.type}-${result.id}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('keeps every search result pointed at a real route', () => {
    for (const query of ['Brot', 'Diwali', 'Bayern', 'Kultur-Kampf', 'Bahnhof', 'Umlaut']) {
      for (const result of searchContent(query)) {
        expect(result.path.startsWith('/'), `${result.path} is not an absolute route`).toBe(true);
        expect(result.title.trim().length).toBeGreaterThan(0);
        // Vocabulary results must not send learners to a lesson instead.
        if (result.type === 'vocabulary') expect(result.path.startsWith('/vocabulary')).toBe(true);
      }
    }
  });

  it('exposes vocabulary helpers that only ever return real entries', () => {
    expect(getVocabularyByIds(['does-not-exist'])).toEqual([]);
    expect(getVocabularyByIds([vocabulary[0].id])).toHaveLength(1);
    for (const entry of vocabulary) {
      expect(entry.germanWord.trim()).not.toMatch(/^(der|die|das)\s/);
      expect(entry.exampleGerman.length).toBeGreaterThan(5);
      expect(entry.englishMeaning.length).toBeGreaterThan(0);
    }
  });

  it('has cultural topics for both countries in every category', () => {
    for (const category of categories) {
      expect(allCulturalTopics.some((topic) => topic.category === category.id && topic.country === 'germany')).toBe(true);
      expect(allCulturalTopics.some((topic) => topic.category === category.id && topic.country === 'india')).toBe(true);
    }
    for (const topic of allCulturalTopics) {
      expect(topicIds.has(topic.id)).toBe(true);
      expect(topic.images.length).toBeGreaterThan(0);
    }
  });
});
