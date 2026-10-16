import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, XCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { mythStatements } from '../data/myths';
import { getVocabularyByIds } from '../data/vocabulary';
import { recordMythAnswer } from '../services/progressService';
import { trackEvent } from '../services/rewardService';
import type { MythVerdict } from '../types';

const VERDICT_OPTIONS: { id: MythVerdict; label: { de: string; en: string }; hint: { de: string; en: string } }[] = [
  {
    id: 'reliable',
    label: { de: 'Zutreffende Verallgemeinerung', en: 'A reliable generalization' },
    hint: { de: 'Trifft in der Regel zu — mit normalen Ausnahmen.', en: 'Usually true — with normal exceptions.' },
  },
  {
    id: 'oversimplified',
    label: { de: 'Zu stark vereinfacht', en: 'An oversimplification' },
    hint: { de: 'Es gibt einen Kern, aber „alle“ und „immer“ machen es falsch.', en: 'There is a core of truth, but “all” and “always” make it wrong.' },
  },
  {
    id: 'contextDependent',
    label: { de: 'Kommt auf die Situation an', en: 'Depends on the context' },
    hint: { de: 'Es stimmt an manchen Orten oder in manchen Gruppen — und sonst nicht.', en: 'True in some places or groups — and not elsewhere.' },
  },
];

export function MythRealityPage() {
  const { t, pick } = useLanguage();
  const { progress } = useProgress();
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<MythVerdict | null>(null);
  const [checked, setChecked] = useState(false);

  const statement = mythStatements[Math.min(index, mythStatements.length - 1)];
  const vocabulary = getVocabularyByIds(statement.vocabularyIds);
  const answered = progress.answeredMyths.includes(statement.id);
  const correct = checked && choice === statement.verdict;

  const check = () => {
    if (choice === null) return;
    setChecked(true);
    if (choice === statement.verdict && !answered) {
      recordMythAnswer(statement.id);
      trackEvent({ kind: 'culturalChallenge', id: `myth-${statement.id}`, amount: 5 });
    }
  };

  const next = () => {
    setChoice(null);
    setChecked(false);
    setIndex((current) => (current + 1) % mythStatements.length);
  };

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('nav.myths')}</p>
      <h1 className="mt-2 text-4xl font-semibold">{pick({ de: 'Klischee oder Realität?', en: 'Myth vs Reality' })}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
        {pick({
          de: 'Nicht jede Aussage ist einfach „falsch“. Entscheide, ob sie zutrifft, zu stark vereinfacht ist oder von der Situation abhängt. Aussagen über Indien werden genauso streng geprüft wie Aussagen über Deutschland.',
          en: 'Not every statement is simply “false”. Decide whether it holds, is oversimplified, or depends on the situation. Statements about India are held to the same standard as statements about Germany.',
        })}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-ink-soft">
        <span>
          {pick({ de: 'Aussage', en: 'Statement' })} {index + 1} {pick({ de: 'von', en: 'of' })} {mythStatements.length}
        </span>
        <span>· {progress.answeredMyths.length} {pick({ de: 'bearbeitet', en: 'handled' })}</span>
      </div>

      <section className="card mt-4 max-w-3xl p-6">
        <p className="font-display text-2xl font-semibold text-forest-dark">{pick(statement.statement)}</p>

        <div className="mt-5 space-y-2">
          {VERDICT_OPTIONS.map((option) => {
            const picked = choice === option.id;
            const isRight = option.id === statement.verdict;
            return (
              <button
                key={option.id}
                type="button"
                disabled={checked}
                aria-pressed={picked}
                onClick={() => setChoice(option.id)}
                className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                  picked ? 'border-forest bg-forest/10' : 'border-ink/12 bg-white hover:border-saffron'
                } ${checked && isRight ? 'ring-2 ring-forest/40' : ''}`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                    picked ? 'border-forest bg-forest' : 'border-ink/25'
                  }`}
                  aria-hidden="true"
                />
                <span>
                  <span className="font-semibold">{pick(option.label)}</span>
                  <span className="mt-0.5 block text-xs text-ink-muted">{pick(option.hint)}</span>
                </span>
              </button>
            );
          })}
        </div>

        {!checked ? (
          <button type="button" onClick={check} disabled={choice === null} className="btn-primary mt-5">
            {pick({ de: 'Antwort prüfen', en: 'Check answer' })}
          </button>
        ) : (
          <div className="mt-5" role="status">
            <p className={`flex items-center gap-2 font-semibold ${correct ? 'text-forest-dark' : 'text-clay'}`}>
              {correct ? (
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              ) : (
                <XCircle className="h-5 w-5" aria-hidden="true" />
              )}
              {correct
                ? pick({ de: 'Richtig eingeordnet!', en: 'Correctly classified!' })
                : pick({ de: 'Anders eingeordnet — lies die Erklärung.', en: 'Classified differently — read the explanation.' })}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{pick(statement.explanation)}</p>
            <div className="mt-3 rounded-xl bg-ivory-100/70 p-4">
              <p className="label-eyebrow">{pick({ de: 'Beispielsatz auf Deutsch', en: 'German example sentence' })}</p>
              <p className="mt-1 font-display text-lg text-forest-dark">{statement.germanExample}</p>
              <p className="text-sm text-ink-muted">{statement.germanExampleEnglish}</p>
            </div>

            {vocabulary.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {vocabulary.map((entry) => (
                  <Link
                    key={entry.id}
                    to={`/vocabulary?q=${encodeURIComponent(entry.germanWord)}`}
                    className="chip bg-forest/10 text-forest-dark"
                  >
                    {entry.article ? `${entry.article} ` : ''}
                    {entry.germanWord}
                  </Link>
                ))}
              </div>
            )}

            {statement.topicId && (
              <Link
                to={`/explore/${statement.topicId.includes('-india') ? 'india' : 'germany'}/${statement.topicId.split('-')[1]}`}
                className="btn-secondary mt-4"
              >
                {pick({ de: 'Kulturthema lesen', en: 'Read the cultural topic' })}
              </Link>
            )}

            <button type="button" onClick={next} className="btn-primary mt-4 ml-3">
              {pick({ de: 'Nächste Aussage', en: 'Next statement' })}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
