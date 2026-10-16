import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { CheckCircle2, XCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { Select } from '../components/Select';
import {
  getActivityById,
  getActivitiesByCategory,
  checkSentenceAnswer,
  checkMatchingRows,
  isMatchingComplete,
} from '../data/activities';
import { categoryById } from '../data/categories';
import { NotFoundPage } from './NotFoundPage';
import type { Activity, CategoryId } from '../types';

function isCategoryId(value: string | undefined): value is CategoryId {
  return ['food', 'festivals', 'family', 'education', 'work', 'etiquette', 'everyday'].includes(
    value ?? '',
  );
}

export function ActivityPage() {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const { t, pick } = useLanguage();
  const { progress } = useProgress();

  const byId = searchParams.get('id');
  const activity: Activity | undefined = byId
    ? getActivityById(byId)
    : isCategoryId(category)
      ? getActivitiesByCategory(category)[0]
      : undefined;

  if (!activity) return <NotFoundPage />;

  const meta = categoryById(activity.category);
  const done = progress.completedActivities.includes(activity.id);

  return (
    <div className="container-page animate-fade-up py-12">
      <nav className="text-sm text-ink-muted" aria-label="Breadcrumb">
        <Link to="/activities" className="hover:text-saffron-dark">
          {t('activity.title')}
        </Link>
        {' / '}
        <span className="text-ink-soft">{pick(meta.name)}</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-semibold">{pick(activity.title)}</h1>
        {done && (
          <span className="chip bg-forest text-ivory-50">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            {t('activity.completed')}
          </span>
        )}
      </div>

      {/* Keyed by activity id: every activity gets its own runner and its own
          answer state. */}
      <ActivityRunner key={activity.id} activity={activity} done={done} />

      {/* Other activities in this category */}
      <div className="mt-8 flex flex-wrap gap-3">
        {getActivitiesByCategory(activity.category)
          .filter((item) => item.id !== activity.id)
          .map((item) => (
            <Link
              key={item.id}
              to={`/activities/${activity.category}?id=${item.id}`}
              className="btn-secondary"
            >
              {pick(item.title)}
            </Link>
          ))}
      </div>
    </div>
  );
}

function Feedback({ correct, message }: { correct: boolean; message: string }) {
  return (
    <p
      className={`mt-4 flex items-start gap-2 text-sm font-semibold ${
        correct ? 'text-forest-dark' : 'text-clay'
      }`}
      role="status"
    >
      {correct ? (
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      ) : (
        <XCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      )}
      {message}
    </p>
  );
}

function Explanation({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 border-t border-ink/10 pt-4 text-sm leading-relaxed text-ink-soft">
      {children}
    </p>
  );
}

/** Holds the answer state for exactly one activity. Mounted with key={activity.id}. */
function ActivityRunner({ activity, done }: { activity: Activity; done: boolean }) {
  const { t, pick } = useLanguage();
  const { completeActivity } = useProgress();

  // A local const keeps TypeScript's discriminated-union narrowing intact
  // inside the callbacks below.
  const content = activity.content;

  const [situationPicks, setSituationPicks] = useState<number[]>([]);
  const [sentenceAnswer, setSentenceAnswer] = useState('');
  // One entry per row, each holding the picked option index (or null).
  const [matchingChoices, setMatchingChoices] = useState<(number | null)[]>(() =>
    content.kind === 'matching' ? content.pairs.map(() => null) : [],
  );
  const [checked, setChecked] = useState(false);

  const completeButton = (
    <button
      type="button"
      onClick={() => completeActivity(activity.id)}
      disabled={done}
      className="btn-saffron mt-4"
    >
      {done ? t('activity.completed') : t('activity.complete')}
    </button>
  );

  const explanationText = (
    <Explanation>
      <span className="font-semibold">{t('activity.whyCorrect')}:</span> {pick(activity.explanation)}
    </Explanation>
  );

  return (
    <section className="paper-panel mt-6 max-w-3xl">
      <p className="label-eyebrow">{t('activity.instructions')}</p>
      <p className="mt-2 leading-relaxed text-ink-soft">{pick(activity.instructions)}</p>

      {/* --- Situation --- */}
      {content.kind === 'situation' && (
        <div className="mt-6">
          <p className="font-display text-lg font-semibold">{pick(content.scenario)}</p>
          <p className="mt-3 font-semibold">{content.prompt}</p>
          <div className="mt-4 space-y-3">
            {content.options.map((option, index) => {
              const picked = situationPicks.includes(index);
              return (
                <button
                  key={option.text}
                  type="button"
                  disabled={checked}
                  onClick={() =>
                    setSituationPicks((prev) =>
                      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index],
                    )
                  }
                  className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                    picked
                      ? 'border-forest bg-forest/10'
                      : 'border-ink/12 bg-white hover:border-saffron'
                  } ${checked ? 'opacity-90' : ''}`}
                  aria-pressed={picked}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 ${
                      picked ? 'border-forest bg-forest' : 'border-ink/25'
                    }`}
                    aria-hidden="true"
                  >
                    {picked && <span className="h-2 w-2 rounded-sm bg-white" />}
                  </span>
                  <span>{option.text}</span>
                </button>
              );
            })}
          </div>
          {!checked ? (
            <button
              type="button"
              onClick={() => setChecked(true)}
              disabled={situationPicks.length === 0}
              className="btn-primary mt-6"
            >
              {t('activity.check')}
            </button>
          ) : (
            <>
              {content.options
                .map((option, index) => ({ option, index }))
                .filter(({ index }) => situationPicks.includes(index))
                .map(({ option }) => (
                  <Feedback
                    key={option.text}
                    correct={option.appropriate}
                    message={`${option.appropriate ? '✓' : '✕'} ${option.feedback}`}
                  />
                ))}
              {explanationText}
              {completeButton}
            </>
          )}
        </div>
      )}

      {/* --- Matching --- */}
      {content.kind === 'matching' && (
        <div className="mt-6 space-y-3">
          {content.pairs.map((pair, rowIndex) => (
            <div
              key={`${activity.id}-row-${rowIndex}`}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="min-w-40 font-semibold text-forest-dark">{pair.german}</span>
              <Select
                controlId={`${activity.id}-match-row-${rowIndex}`}
                label={`${pair.german} — ${t('quiz.matching')}`}
                hideLabel
                className="flex-1"
                disabled={checked}
                value={matchingChoices[rowIndex] === null ? '' : String(matchingChoices[rowIndex])}
                onChange={(next) =>
                  setMatchingChoices((prev) => {
                    const copy = [...prev];
                    copy[rowIndex] = next === '' ? null : Number(next);
                    return copy;
                  })
                }
                options={[
                  { value: '', label: '—' },
                  ...content.pairs.map((option, optionIndex) => ({
                    value: String(optionIndex),
                    label: option.english,
                  })),
                ]}
              />
            </div>
          ))}
          {!checked ? (
            <button
              type="button"
              onClick={() => setChecked(true)}
              disabled={!isMatchingComplete(activity, matchingChoices)}
              className="btn-primary mt-4"
            >
              {t('activity.check')}
            </button>
          ) : (
            <>
              <Feedback
                correct={checkMatchingRows(activity, matchingChoices)}
                message={
                  checkMatchingRows(activity, matchingChoices)
                    ? t('activity.correct')
                    : t('activity.tryAgain')
                }
              />
              {explanationText}
              <button
                type="button"
                onClick={() => completeActivity(activity.id)}
                disabled={done || !checkMatchingRows(activity, matchingChoices)}
                className="btn-saffron mt-4"
              >
                {done ? t('activity.completed') : t('activity.complete')}
              </button>
            </>
          )}
        </div>
      )}

      {/* --- Sentence completion --- */}
      {content.kind === 'sentenceCompletion' && (
        <div className="mt-6">
          <p className="font-display text-xl font-semibold text-forest-dark">
            {content.sentence}
          </p>
          <label className="mt-4 block max-w-md">
            <span className="sr-only">{t('quiz.fillBlank')}</span>
            <input
              type="text"
              value={sentenceAnswer}
              disabled={checked}
              onChange={(event) => setSentenceAnswer(event.target.value)}
              placeholder="…"
              className="w-full rounded-xl border border-ink/12 bg-white px-4 py-3 text-sm focus:border-saffron focus:outline-none"
              autoComplete="off"
            />
          </label>
          {!checked ? (
            <div>
              <button
                type="button"
                onClick={() => setChecked(true)}
                disabled={sentenceAnswer.trim() === ''}
                className="btn-primary mt-4"
              >
                {t('activity.check')}
              </button>
            </div>
          ) : (
            <>
              <Feedback
                correct={checkSentenceAnswer(activity, sentenceAnswer)}
                message={
                  checkSentenceAnswer(activity, sentenceAnswer)
                    ? t('activity.correct')
                    : `${t('activity.tryAgain')} — ${t('quiz.correctAnswer')}: ${
                        content.acceptedAnswers[0]
                      }`
                }
              />
              {explanationText}
              <button
                type="button"
                onClick={() => completeActivity(activity.id)}
                disabled={done || !checkSentenceAnswer(activity, sentenceAnswer)}
                className="btn-saffron mt-4"
              >
                {done ? t('activity.completed') : t('activity.complete')}
              </button>
            </>
          )}
        </div>
      )}
    </section>
  );
}
