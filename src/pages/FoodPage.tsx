import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { ChallengeCard } from '../components/ChallengeCard';
import type { ChallengeResult } from '../components/ChallengeCard';
import { foodItems, getFoodsByCulture } from '../data/foods';
import { getVocabularyByIds } from '../data/vocabulary';
import { completeExploration } from '../services/progressService';
import { trackEvent } from '../services/rewardService';
import type { FoodItem, GermanChallenge } from '../types';

/**
 * Builds the food tasks from the item's own German sentence:
 * a meaning task (vocabulary) and an ordering task (practical communication).
 */
function foodTasks(item: FoodItem, others: FoodItem[]): GermanChallenge[] {
  const vocabulary = getVocabularyByIds(item.vocabularyIds);
  const firstWord = vocabulary[0];
  const tasks: GermanChallenge[] = [];

  if (firstWord) {
    const wrong = others
      .flatMap((other) => getVocabularyByIds(other.vocabularyIds))
      .filter((entry) => entry.id !== firstWord.id)
      .slice(0, 2)
      .map((entry) => entry.englishMeaning);
    tasks.push({
      id: `food-${item.id}-word`,
      skill: 'vocabulary',
      difficulty: 'A1',
      prompt: `Was bedeutet „${firstWord.article ? `${firstWord.article} ` : ''}${firstWord.germanWord}“?`,
      promptEnglish: `What does “${firstWord.germanWord}” mean?`,
      options: [firstWord.englishMeaning, ...wrong],
      correctAnswer: 0,
      explanation: `${firstWord.germanWord} = ${firstWord.englishMeaning}. Beispiel: „${firstWord.exampleGerman}“`,
      hint: firstWord.exampleGerman,
      vocabularyIds: [firstWord.id],
    });
  }

  // Ordering task: arrange the item's own German sentence.
  const tokens = item.germanSentence.replace(/[.,!?]/g, '').split(/\s+/).filter(Boolean);
  tasks.push({
    id: `food-${item.id}-order`,
    skill: 'sentence',
    difficulty: 'A2',
    prompt: 'Ordne den Satz, mit dem man das bestellt.',
    promptEnglish: item.germanSentenceEnglish,
    tokens,
    correctAnswer: tokens.join(' '),
    explanation: `${item.germanSentence} — ${item.germanSentenceEnglish}. Bestellen auf Deutsch: Höflichkeit + Menge + „bitte“.`,
    hint: `Beginne mit „${tokens[0]}“.`,
    vocabularyIds: item.vocabularyIds,
  });

  return tasks;
}

export function FoodPage() {
  const { t, pick } = useLanguage();
  const { progress } = useProgress();
  const [culture, setCulture] = useState<'germany' | 'india'>('germany');
  const [openId, setOpenId] = useState<string | null>(null);
  const [done, setDone] = useState<Record<string, boolean>>({});

  const list = getFoodsByCulture(culture);
  const open = foodItems.find((item) => item.id === openId) ?? null;
  const tasks = useMemo(() => (open ? foodTasks(open, foodItems) : []), [open]);

  const finishTask = (itemId: string, result: ChallengeResult) => {
    if (!result.correct) return;
    setDone((previous) => ({ ...previous, [itemId]: true }));
    if (!progress.completedExplorations.includes(`food-${itemId}`)) {
      completeExploration(`food-${itemId}`);
      trackEvent({ kind: 'exploration', id: `food-${itemId}` });
    }
  };

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('nav.food')}</p>
      <h1 className="mt-2 text-4xl font-semibold">{pick({ de: 'Essen und Sprache', en: 'Food Explorer' })}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
        {pick({
          de: 'Gerichte aus Deutschland und Indien mit deutschem Satz, Wortschatz und einer Bestellübung. Herkunft wird nur behauptet, wo sie belegt ist — sonst steht „verbreitet in“.',
          en: 'Dishes from Germany and India with a German sentence, vocabulary and an ordering task. Origins are only stated where they are documented — otherwise the text says “common in”.',
        })}
      </p>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t('nav.food')}>
        {(['germany', 'india'] as const).map((code) => (
          <button
            key={code}
            type="button"
            aria-pressed={culture === code}
            onClick={() => {
              setCulture(code);
              setOpenId(null);
            }}
            className={`chip ${culture === code ? 'bg-forest text-ivory-50' : 'bg-ink/5 text-ink-soft'}`}
          >
            {code === 'germany' ? t('nav.germany') : t('nav.india')}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {list.map((item) => (
          <article key={item.id} className="card overflow-hidden">
            {item.image ? (
              <img
                src={item.image.src}
                alt={pick(item.image.alt)}
                loading="lazy"
                className="h-40 w-full object-cover"
              />
            ) : (
              <div className="flex h-40 w-full items-center justify-center bg-ivory-200 text-4xl" aria-hidden="true">
                🍽️
              </div>
            )}
            <div className="p-5">
              <h2 className="font-display text-xl font-semibold">{item.germanName ?? item.name}</h2>
              <p className="text-sm text-ink-muted">{item.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.description.de}</p>
              <p className="mt-3 font-display text-lg text-forest-dark">{item.germanSentence}</p>
              <p className="text-sm text-ink-muted">{item.germanSentenceEnglish}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setOpenId(item.id === openId ? null : item.id)}
                  className="btn-secondary"
                >
                  {item.id === openId ? pick({ de: 'Schließen', en: 'Close' }) : pick({ de: 'Details & Übung', en: 'Details & task' })}
                </button>
                {(done[item.id] || progress.completedExplorations.includes(`food-${item.id}`)) && (
                  <span className="chip bg-forest text-ivory-50">{pick({ de: 'geübt', en: 'practised' })}</span>
                )}
              </div>
              {item.image?.attribution && (
                <p className="mt-3 text-xs text-ink-muted">{item.image.attribution}</p>
              )}
            </div>
          </article>
        ))}
      </div>

      {open && (
        <section className="card mt-8 max-w-3xl p-6">
          <h2 className="font-display text-2xl font-semibold">{open.germanName ?? open.name}</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-soft">
            <div className="paper-panel">
              <p className="label-eyebrow">{pick({ de: 'Kultureller Kontext', en: 'Cultural context' })}</p>
              <p className="mt-2">{pick(open.context)}</p>
            </div>
            <div className="paper-panel">
              <p className="label-eyebrow">{pick({ de: 'Zutaten', en: 'Ingredients' })}</p>
              <p className="mt-2">{open.ingredients.join(' · ')}</p>
            </div>
            <div className="paper-panel">
              <p className="label-eyebrow">{pick({ de: 'Bestellen auf Deutsch', en: 'Ordering in German' })}</p>
              <p className="mt-2 font-display text-lg text-forest-dark">{open.germanSentence}</p>
              <p className="text-ink-muted">{open.germanSentenceEnglish}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {getVocabularyByIds(open.vocabularyIds).map((entry) => (
              <Link
                key={entry.id}
                to={`/vocabulary?q=${encodeURIComponent(entry.germanWord)}`}
                className="chip bg-forest/10 text-forest-dark"
              >
                {entry.article ? `${entry.article} ` : ''}
                {entry.germanWord} — {entry.englishMeaning}
              </Link>
            ))}
          </div>

          <h3 className="mt-6 font-display text-xl font-semibold">{pick({ de: 'Übung', en: 'Task' })}</h3>
          <div className="mt-3 space-y-4">
            {tasks.map((task) => (
              <ChallengeCard key={task.id} challenge={task} onResolved={(result) => finishTask(open.id, result)} />
            ))}
          </div>

          <Link to={`/games/escape-deutschland`} className="btn-secondary mt-5">
            {pick({ de: 'Im Spiel bestellen üben', en: 'Practise ordering in the game' })}
          </Link>
        </section>
      )}
    </div>
  );
}
