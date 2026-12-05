import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lightbulb, XCircle } from 'lucide-react';
import type { GermanChallenge } from '../types';
import { checkChallenge, describeCorrectAnswer } from '../services/answerUtils';
import { getVocabularyByIds } from '../data/vocabulary';
import { useLanguage } from '../contexts/LanguageContext';

export interface ChallengeResult {
  correct: boolean;
  /** True when the learner got it right the first time, without retrying. */
  firstTry: boolean;
  hintsUsed: number;
}

interface ChallengeCardProps {
  challenge: GermanChallenge;
  /** Progress indicator, e.g. "Frage 3 von 8". */
  progressLabel?: string;
  /** Called once when the learner presses Continue ("Weiter"). */
  onResolved?: (result: ChallengeResult) => void;
  /**
   * Called on every check with the immediate outcome, so a page can record a
   * wrong first attempt (review selection depends on those records). Optional:
   * callers that only care about completion simply leave it out.
   */
  onAttempt?: (correct: boolean) => void;
  continueLabel?: string;
}

interface Hint {
  label: { de: string; en: string };
  text: string;
}

/**
 * Graduated hints: a nudge, then a language hint, then a vocabulary aid.
 * Beginners are not punished for using them, but the answer is never revealed
 * before the learner has attempted the challenge.
 */
export function buildHints(challenge: GermanChallenge): Hint[] {
  const hints: Hint[] = [];
  if (challenge.hint) {
    hints.push({ label: { de: 'Tipp', en: 'Hint' }, text: challenge.hint });
  }
  if (challenge.promptEnglish) {
    hints.push({ label: { de: 'Übersetzung', en: 'Translation' }, text: challenge.promptEnglish });
  }
  const vocabulary = getVocabularyByIds(challenge.vocabularyIds);
  if (vocabulary.length > 0) {
    hints.push({
      label: { de: 'Wortschatz', en: 'Vocabulary' },
      text: vocabulary
        .map((entry) => `${entry.article ? `${entry.article} ` : ''}${entry.germanWord} = ${entry.englishMeaning}`)
        .join(' · '),
    });
  }
  if (challenge.tokens) {
    hints.push({ label: { de: 'Satzanfang', en: 'Sentence start' }, text: `${challenge.tokens[0]} …` });
  }
  return hints;
}

/**
 * One German challenge: prompt, answer area, graduated hints and teaching
 * feedback. Every game renders questions through this component, so evaluation,
 * hint behaviour and feedback stay identical across the platform.
 */
export function ChallengeCard({
  challenge,
  progressLabel,
  onResolved,
  onAttempt,
  continueLabel,
}: ChallengeCardProps) {
  const { t } = useLanguage();
  const [choice, setChoice] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  /** Indices of the arranged tokens, so repeated words stay independent. */
  const [chosen, setChosen] = useState<number[]>([]);
  const [hintsShown, setHintsShown] = useState(0);
  const [checked, setChecked] = useState(false);
  const [wrongOnce, setWrongOnce] = useState(false);

  const hints = useMemo(() => buildHints(challenge), [challenge]);
  const vocabulary = getVocabularyByIds(challenge.vocabularyIds);

  const arranged = chosen.map((index) => challenge.tokens?.[index] ?? '');
  const given: number | string | string[] | null = challenge.tokens
    ? arranged
    : challenge.options
      ? choice
      : typed;

  const answered = challenge.tokens
    ? chosen.length > 0
    : challenge.options
      ? choice !== null
      : typed.trim() !== '';

  const correct = checked && given !== null ? checkChallenge(challenge, given) : false;

  const check = () => {
    setChecked(true);
    const ok = given !== null && checkChallenge(challenge, given);
    if (!ok) setWrongOnce(true);
    onAttempt?.(ok);
  };

  const retry = () => {
    setChecked(false);
    setChoice(null);
    setTyped('');
    setChosen([]);
  };

  return (
    <div className="card p-6">
      {progressLabel && <p className="label-eyebrow">{progressLabel}</p>}

      <p className="mt-2 font-display text-xl font-semibold text-forest-dark">{challenge.prompt}</p>
      {challenge.promptEnglish && (
        <p className="mt-1 text-sm text-ink-muted">{challenge.promptEnglish}</p>
      )}

      {/* ---- multiple choice ---- */}
      {challenge.options && !challenge.tokens && (
        <div className="mt-4 space-y-2">
          {challenge.options.map((option, index) => {
            const picked = choice === index;
            return (
              <button
                key={option}
                type="button"
                disabled={checked}
                onClick={() => setChoice(index)}
                aria-pressed={picked}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                  picked ? 'border-forest bg-forest/10' : 'border-ink/12 bg-white hover:border-saffron'
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                    picked ? 'border-forest bg-forest' : 'border-ink/25'
                  }`}
                  aria-hidden="true"
                >
                  {picked && <span className="h-2 w-2 rounded-full bg-white" />}
                </span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* ---- sentence building ---- */}
      {challenge.tokens && (
        <div className="mt-4">
          <div className="min-h-14 rounded-xl border border-dashed border-ink/20 bg-ivory-100/60 p-3">
            <p className="text-sm font-semibold text-ink">
              {arranged.length > 0 ? arranged.join(' ') : t('challenge.arrangeWords')}
            </p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {challenge.tokens.map((word, index) => {
              const used = chosen.includes(index);
              return (
                <button
                  key={`${word}-${index}`}
                  type="button"
                  disabled={checked || used}
                  onClick={() => setChosen((previous) => [...previous, index])}
                  className={`chip border border-ink/12 ${
                    used ? 'bg-ink/5 text-ink-muted' : 'bg-white text-ink hover:border-saffron'
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>
          {chosen.length > 0 && !checked && (
            <button type="button" onClick={() => setChosen([])} className="btn-secondary mt-3">
              {t('challenge.clear')}
            </button>
          )}
        </div>
      )}

      {/* ---- typed answer ---- */}
      {!challenge.options && !challenge.tokens && (
        <label className="mt-4 block">
          <span className="sr-only">{t('challenge.yourAnswer')}</span>
          <input
            type="text"
            value={typed}
            disabled={checked}
            autoComplete="off"
            onChange={(event) => setTyped(event.target.value)}
            placeholder={t('challenge.typeGerman')}
            className="w-full max-w-md rounded-xl border border-ink/12 bg-white px-4 py-3 text-sm focus:border-saffron focus:outline-none"
          />
        </label>
      )}

      {/* ---- action row ---- */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {!checked ? (
          <button type="button" onClick={check} disabled={!answered} className="btn-primary">
            {t('challenge.check')}
          </button>
        ) : correct ? (
          <button
            type="button"
            onClick={() => onResolved?.({ correct: true, firstTry: !wrongOnce, hintsUsed: hintsShown })}
            className="btn-primary"
          >
            {continueLabel ?? t('challenge.continue')}
          </button>
        ) : (
          <button type="button" onClick={retry} className="btn-secondary">
            {t('challenge.tryAgain')}
          </button>
        )}

        {!checked && hintsShown < hints.length && (
          <button type="button" onClick={() => setHintsShown((count) => count + 1)} className="btn-secondary">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            {t('challenge.showHint')}
            {hintsShown > 0 ? ` (${hintsShown}/${hints.length})` : ''}
          </button>
        )}
      </div>

      {/* ---- graduated hints ---- */}
      {hintsShown > 0 && (
        <ul className="mt-4 space-y-2">
          {hints.slice(0, hintsShown).map((hint) => (
            <li
              key={hint.text}
              className="rounded-xl border border-gold/30 bg-gold-light/20 px-4 py-3 text-sm text-ink-soft"
            >
              <span className="font-semibold text-gold">
                {hint.label.de} / {hint.label.en}
              </span>{' '}
              — {hint.text}
            </li>
          ))}
        </ul>
      )}

      {/* ---- feedback that teaches ---- */}
      {checked && (
        <div
          className={`mt-4 rounded-xl border p-4 ${
            correct ? 'border-forest/30 bg-forest/5' : 'border-clay/30 bg-clay/5'
          }`}
          role="status"
        >
          <p
            className={`flex items-center gap-2 font-semibold ${
              correct ? 'text-forest-dark' : 'text-clay'
            }`}
          >
            {correct ? (
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            ) : (
              <XCircle className="h-5 w-5" aria-hidden="true" />
            )}
            {correct
              ? wrongOnce
                ? t('challenge.correctRetry')
                : t('challenge.correctFirstTry')
              : t('challenge.incorrect')}
          </p>
          {!correct && (
            <p className="mt-2 text-sm text-ink-soft">
              <span className="font-semibold">{t('quiz.correctAnswer')}:</span>{' '}
              {describeCorrectAnswer(challenge)}
            </p>
          )}
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{challenge.explanation}</p>
        </div>
      )}

      {/* ---- vocabulary echo: practised words reappear and link back ---- */}
      {checked && vocabulary.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {t('challenge.practisedWords')}
          </span>
          {vocabulary.map((entry) => (
            <Link
              key={entry.id}
              to={`/vocabulary?q=${encodeURIComponent(entry.germanWord)}`}
              className="chip bg-forest/10 text-forest-dark hover:bg-forest/20"
            >
              {entry.article ? `${entry.article} ` : ''}
              {entry.germanWord}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
