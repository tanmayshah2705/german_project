import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { ChallengeCard } from '../components/ChallengeCard';
import type { ChallengeResult } from '../components/ChallengeCard';
import { festivals, getFestivalsByCulture } from '../data/festivals';
import { getVocabularyByIds } from '../data/vocabulary';
import { completeExploration } from '../services/progressService';
import { trackEvent } from '../services/rewardService';
import type { Festival, GermanChallenge } from '../types';

/** Builds the German comprehension quiz for a festival from its own content. */
function festivalQuiz(festival: Festival, others: Festival[]): GermanChallenge[] {
  const vocabulary = getVocabularyByIds(festival.vocabularyIds);
  const firstWord = vocabulary[0];
  const wrongMeanings = others
    .flatMap((other) => getVocabularyByIds(other.vocabularyIds))
    .filter((entry) => entry.id !== firstWord?.id)
    .slice(0, 2)
    .map((entry) => entry.englishMeaning);

  const tasks: GermanChallenge[] = [];

  if (firstWord) {
    const options = [firstWord.englishMeaning, ...wrongMeanings];
    tasks.push({
      id: `festival-${festival.id}-word`,
      skill: 'vocabulary',
      difficulty: 'A1',
      prompt: `Was bedeutet „${firstWord.article ? `${firstWord.article} ` : ''}${firstWord.germanWord}“?`,
      promptEnglish: `What does “${firstWord.germanWord}” mean?`,
      options,
      correctAnswer: 0,
      explanation: `${firstWord.article ? `${firstWord.article} ` : ''}${firstWord.germanWord} = ${firstWord.englishMeaning}. Beispiel: „${firstWord.exampleGerman}“`,
      hint: firstWord.exampleGerman,
      vocabularyIds: [firstWord.id],
    });
  }

  const wrongPeriods = others
    .filter((other) => other.id !== festival.id)
    .map((other) => other.period.de)
    .slice(0, 2);
  const periodOptions = [festival.period.de, ...wrongPeriods];

  tasks.push({
    id: `festival-${festival.id}-reading`,
    skill: 'reading',
    difficulty: 'A2',
    prompt: `${festival.readingGerman}\n\nIn welchem Zeitraum liegt ${festival.nameGerman}?`,
    promptEnglish: festival.readingEnglish,
    options: periodOptions,
    correctAnswer: 0,
    explanation: `${festival.nameGerman}: ${festival.period.de}. Der Text nennt den Zeitraum — die anderen Angaben gehören zu anderen Festen.`,
    hint: 'Suche die Zeitangabe im Text.',
    vocabularyIds: festival.vocabularyIds,
  });

  tasks.push({
    id: `festival-${festival.id}-culture`,
    skill: 'culture',
    difficulty: 'A2',
    prompt: `Welche Aussage über ${festival.name} ist korrekt?`,
    promptEnglish: `Which statement about ${festival.name} is correct?`,
    options: [
      festival.comparisonNote.en,
      'Alle Menschen im Land feiern dieses Fest gleich.',
      'Dieses Fest ist mit dem anderen Land identisch.',
    ],
    correctAnswer: 0,
    explanation: festival.comparisonNote.de,
    hint: 'Achte auf „alle“ und „identisch“ — solche Aussagen sind fast nie richtig.',
    vocabularyIds: [],
  });

  return tasks;
}

export function FestivalsPage() {
  const { t, pick } = useLanguage();
  const { progress } = useProgress();
  const [culture, setCulture] = useState<'germany' | 'india'>('germany');
  const [openId, setOpenId] = useState<string | null>(null);
  const [answered, setAnswered] = useState<Record<string, boolean>>({});

  const list = getFestivalsByCulture(culture);
  const open = festivals.find((festival) => festival.id === openId) ?? null;
  const tasks = useMemo(() => (open ? festivalQuiz(open, festivals) : []), [open]);

  const finishTask = (festivalId: string, result: ChallengeResult) => {
    if (!result.correct) return;
    setAnswered((previous) => ({ ...previous, [festivalId]: true }));
    if (!progress.completedExplorations.includes(`festival-${festivalId}`)) {
      completeExploration(`festival-${festivalId}`);
      trackEvent({ kind: 'exploration', id: `festival-${festivalId}` });
    }
  };

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('nav.festivals')}</p>
      <h1 className="mt-2 text-4xl font-semibold">{pick({ de: 'Feste entdecken', en: 'Festival Explorer' })}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
        {pick({
          de: 'Feste aus Deutschland und Indien — mit deutschem Lesetext, Wortschatz und einer kurzen Aufgabe. Keine dieser Traditionen wird als „typisch für alle“ dargestellt.',
          en: 'Festivals from Germany and India — each with a German reading passage, vocabulary and a short task. None of these traditions is presented as “typical for everyone”.',
        })}
      </p>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t('nav.festivals')}>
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
        {list.map((festival) => (
          <article key={festival.id} className="card overflow-hidden">
            {festival.image ? (
              <img
                src={festival.image.src}
                alt={pick(festival.image.alt)}
                loading="lazy"
                className="h-40 w-full object-cover"
              />
            ) : (
              <div className="flex h-40 w-full items-center justify-center bg-ivory-200 text-4xl" aria-hidden="true">
                🎉
              </div>
            )}
            <div className="p-5">
              <h2 className="font-display text-xl font-semibold">{festival.nameGerman}</h2>
              <p className="text-sm text-ink-muted">{festival.period.de}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{festival.description.de}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setOpenId(festival.id === openId ? null : festival.id)}
                  className="btn-secondary"
                >
                  {festival.id === openId ? pick({ de: 'Schließen', en: 'Close' }) : pick({ de: 'Details & Aufgabe', en: 'Details & task' })}
                </button>
                {progress.completedExplorations.includes(`festival-${festival.id}`) && (
                  <span className="chip bg-forest text-ivory-50">{pick({ de: 'Aufgabe gelöst', en: 'task solved' })}</span>
                )}
              </div>
              {festival.image?.attribution && (
                <p className="mt-3 text-xs text-ink-muted">{festival.image.attribution}</p>
              )}
            </div>
          </article>
        ))}
      </div>

      {open && (
        <section className="card mt-8 max-w-3xl p-6">
          <h2 className="font-display text-2xl font-semibold">{open.nameGerman}</h2>
          <p className="mt-1 text-sm text-ink-muted">{open.period.de} · {open.name}</p>

          <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-soft">
            <p>{open.description.de}</p>
            <div className="paper-panel">
              <p className="label-eyebrow">{pick({ de: 'Bedeutung', en: 'Significance' })}</p>
              <p className="mt-2">{open.significance.de}</p>
            </div>
            <div className="paper-panel">
              <p className="label-eyebrow">{pick({ de: 'Traditionen', en: 'Traditions' })}</p>
              <ul className="mt-2 space-y-1">
                {open.traditions.map((tradition) => (
                  <li key={tradition.de}>• {tradition.de}</li>
                ))}
              </ul>
            </div>
            <div className="paper-panel">
              <p className="label-eyebrow">{pick({ de: 'Essen', en: 'Food' })}</p>
              <p className="mt-2">{open.food.de}</p>
            </div>
            <div className="paper-panel">
              <p className="label-eyebrow">{pick({ de: 'Lesetext auf Deutsch', en: 'German reading passage' })}</p>
              <p className="mt-2 font-display text-lg text-forest-dark">{open.readingGerman}</p>
              <details className="mt-2">
                <summary className="cursor-pointer text-sm text-saffron-dark">
                  {pick({ de: 'Englische Hilfe', en: 'English support' })}
                </summary>
                <p className="mt-2 text-ink-muted">{open.readingEnglish}</p>
              </details>
            </div>
            <div className="paper-panel">
              <p className="label-eyebrow">{pick({ de: 'Vergleich', en: 'Comparison' })}</p>
              <p className="mt-2">{pick(open.comparisonNote)}</p>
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

          <h3 className="mt-6 font-display text-xl font-semibold">{pick({ de: 'Aufgabe', en: 'Task' })}</h3>
          <div className="mt-3 space-y-4">
            {tasks.map((task) => (
              <ChallengeCard
                key={task.id}
                challenge={task}
                onResolved={(result) => finishTask(open.id, result)}
              />
            ))}
          </div>
          {answered[open.id] && (
            <p className="mt-4 text-sm font-semibold text-forest-dark" role="status">
              ✓ {pick({ de: 'Aufgabe abgeschlossen — im Erfolge-Bereich gezählt.', en: 'Task completed — counted in your achievements.' })}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
