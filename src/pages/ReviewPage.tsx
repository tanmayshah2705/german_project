import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpenCheck, RotateCcw } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { ChallengeCard } from '../components/ChallengeCard';
import type { ChallengeResult } from '../components/ChallengeCard';
import { recordVocabularyPractice } from '../services/progressService';
import { trackEvent } from '../services/rewardService';
import {
  buildReviewChallenge,
  reasonOf,
  reviewAwardId,
  reviewSummary,
  selectForReview,
} from '../services/reviewService';
import type { ReviewCandidate } from '../services/reviewService';

/** One round: a fixed selection and a fixed seed, so nothing shifts mid-round. */
interface Round {
  candidates: ReviewCandidate[];
  seed: number;
}

const ROUND_SIZE = 6;

/**
 * Wiederholungsreise — the shared revision journey.
 *
 * The round is chosen by the review service from recorded answers, every
 * exercise is generated from stored vocabulary data, and each answer is written
 * back with `recordVocabularyPractice`, which is what makes the next selection
 * smarter. Nothing here is decorative: the page reads and writes the same
 * progress the rest of the site uses.
 */
export function ReviewPage() {
  const { t, pick } = useLanguage();
  const [round, setRound] = useState<Round | null>(null);
  const [index, setIndex] = useState(0);
  const [reviewedIds, setReviewedIds] = useState<string[]>([]);
  const [earnedXp, setEarnedXp] = useState(0);

  // Recomputed whenever the round advances: the counters must reflect the
  // answers just recorded, not the state from when the page mounted.
  const summary = useMemo(() => reviewSummary(), [round, index]);

  const startRound = useCallback(() => {
    const seed = Date.now() % 100000;
    setRound({ candidates: selectForReview(ROUND_SIZE, Date.now(), seed), seed });
    setIndex(0);
    setReviewedIds([]);
    setEarnedXp(0);
  }, []);

  const current = round ? round.candidates[index] : undefined;
  const challenge = useMemo(
    () => (round && current ? buildReviewChallenge(current, round.seed + index) : null),
    [round, current, index],
  );
  const finished = round !== null && index >= round.candidates.length;

  const handleAttempt = (candidate: ReviewCandidate, correct: boolean) => {
    recordVocabularyPractice(candidate.entry.id, correct);
  };

  const handleResolved = (candidate: ReviewCandidate, result: ChallengeResult) => {
    setReviewedIds((ids) => (ids.includes(candidate.entry.id) ? ids : [...ids, candidate.entry.id]));
    if (result.correct) {
      // One review award per day: repeatable, but never farmable.
      const outcome = trackEvent({ kind: 'vocabularyExercise', id: reviewAwardId() });
      setEarnedXp((xp) => xp + outcome.xpAwarded);
    }
    setIndex((position) => position + 1);
  };

  const wordLabel = (candidate: ReviewCandidate) =>
    candidate.entry.article
      ? `${candidate.entry.article} ${candidate.entry.germanWord}`
      : candidate.entry.germanWord;

  return (
    <div className="container-page animate-fade-up py-12">
      <Link to="/progress" className="text-sm text-ink-muted hover:text-saffron-dark">
        <ArrowLeft className="mr-1 inline h-4 w-4" aria-hidden="true" />
        {pick({ de: 'Zum Fortschritt', en: 'Back to progress' })}
      </Link>

      <header className="mt-4">
        <p className="label-eyebrow">{pick({ de: 'Wiederholungsreise', en: 'Revision journey' })}</p>
        <h1 className="mt-2 text-4xl font-semibold">
          {pick({ de: 'Was brauchst du noch einmal?', en: 'What do you need again?' })}
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
          {pick({
            de: 'Diese Runde kommt aus deinen eigenen Antworten: Wörter, die du oft falsch hattest, stehen oben. Jede Runde ist eine kleine Reise durch den Wortschatz — dieselben Wörter in anderer Form.',
            en: 'This round is built from your own answers: words you often got wrong come first. Every round is a short journey through the vocabulary — the same words in a different shape.',
          })}
        </p>
      </header>

      {/* ------------------------------------------------------- stats */}
      <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: pick({ de: 'Geübt', en: 'Practised' }),
            value: `${summary.practised}`,
          },
          {
            label: pick({ de: 'Sicher', en: 'Secure' }),
            value: `${summary.mastered}`,
          },
          {
            label: pick({ de: 'Zur Wiederholung', en: 'Due for revision' }),
            value: `${summary.needsRevision}`,
          },
          {
            label: pick({ de: 'Gelernt', en: 'Learned' }),
            value: `${summary.learned} / 70`,
          },
        ].map((stat) => (
          <div key={stat.label} className="card p-4">
            <p className="label-eyebrow">{stat.label}</p>
            <p className="mt-1 font-display text-2xl font-semibold text-forest-dark">{stat.value}</p>
          </div>
        ))}
      </section>

      {/* ------------------------------------------------------- round */}
      {!round && (
        <section className="card mt-6 max-w-3xl p-6">
          <h2 className="font-display text-2xl font-semibold">
            {pick({ de: 'Bereit für eine Runde?', en: 'Ready for a round?' })}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            {pick({
              de: `Eine Runde hat ${ROUND_SIZE} Wörter. Du bekommst zuerst die Wörter, die zuletzt Probleme gemacht haben, danach neue. Hinweise sind erlaubt — sie kosten keine Punkte.`,
              en: `A round has ${ROUND_SIZE} words. You get the words that caused trouble last, then new ones. Hints are allowed — they cost nothing.`,
            })}
          </p>
          <button type="button" onClick={startRound} className="btn-primary mt-5">
            <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
            {pick({ de: 'Runde starten', en: 'Start a round' })}
          </button>
        </section>
      )}

      {round && !finished && current && challenge && (
        <section className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <ChallengeCard
              challenge={challenge}
              progressLabel={pick({
                de: `Wort ${index + 1} von ${round.candidates.length}`,
                en: `Word ${index + 1} of ${round.candidates.length}`,
              })}
              onAttempt={(correct) => handleAttempt(current, correct)}
              onResolved={(result) => handleResolved(current, result)}
              continueLabel={pick({ de: 'Nächstes Wort', en: 'Next word' })}
            />
          </div>

          <aside className="space-y-4">
            <section className="card p-5">
              <p className="label-eyebrow">{pick({ de: 'In dieser Runde', en: 'In this round' })}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {round.candidates.map((candidate, position) => (
                  <li
                    key={candidate.entry.id}
                    className={`flex items-start justify-between gap-2 ${
                      position === index ? 'font-semibold text-forest-dark' : 'text-ink-soft'
                    } ${position < index ? 'opacity-60' : ''}`}
                  >
                    <span>
                      {wordLabel(candidate)}
                      {position < index && (
                        <span className="ml-2 text-xs" aria-label={t('activity.completed')}>
                          ✓
                        </span>
                      )}
                    </span>
                    {position === index && (
                      <span className="chip shrink-0 bg-gold-light/30 text-ink-soft text-xs">
                        {pick(reasonOf(candidate))}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            <section className="card p-5">
              <p className="label-eyebrow">{pick({ de: 'Warum dieses Wort?', en: 'Why this word?' })}</p>
              <p className="mt-2 text-sm text-ink-soft">
                {pick(reasonOf(current))}
                {current.practice &&
                  ` · ${pick({ de: 'Bisher', en: 'So far' })}: ${current.practice.correct}/${
                    current.practice.seen
                  }`}
              </p>
            </section>
          </aside>
        </section>
      )}

      {round && finished && (
        <section className="card mt-6 max-w-3xl p-6">
          <h2 className="font-display text-2xl font-semibold">
            {pick({ de: 'Runde geschafft', en: 'Round complete' })}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            {pick({
              de: 'Dein Wortschatz wurde aktualisiert: sichere Antworten zählen als Streak, falsche Antworten kommen in der nächsten Runde zuerst dran.',
              en: 'Your vocabulary record is updated: secure answers build a streak, wrong answers come back first in the next round.',
            })}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {reviewedIds.map((id) => {
              const candidate = round.candidates.find((item) => item.entry.id === id);
              if (!candidate) return null;
              return (
                <Link
                  key={id}
                  to={`/vocabulary?q=${encodeURIComponent(candidate.entry.germanWord)}`}
                  className="chip bg-forest/10 text-forest-dark hover:bg-forest/20"
                >
                  {wordLabel(candidate)} — {candidate.entry.englishMeaning}
                </Link>
              );
            })}
          </div>

          {earnedXp > 0 && (
            <p className="mt-4 rounded-xl border border-gold/40 bg-gold-light/20 px-4 py-3 text-sm text-ink-soft">
              {pick({ de: `+${earnedXp} XP für diese Runde.`, en: `+${earnedXp} XP for this round.` })}
            </p>
          )}
          {earnedXp === 0 && (
            <p className="mt-4 text-sm text-ink-muted">
              {pick({
                de: 'Die XP für den heutigen Wortschatz ist schon vergeben — morgen gibt es wieder welche. Wiederholen ist trotzdem sinnvoll.',
                en: 'Today’s vocabulary XP has already been earned — there is more tomorrow. Revising again still counts as practice.',
              })}
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={startRound} className="btn-primary">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {pick({ de: 'Neue Runde', en: 'New round' })}
            </button>
            <Link to="/vocabulary" className="btn-secondary">
              {pick({ de: 'Zum Wortschatz', en: 'To the vocabulary' })}
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
