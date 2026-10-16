import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MessageCircle, RotateCcw } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { scenarios } from '../data/scenarios';
import type { Scenario, ScenarioOption } from '../types';
import { recordScenario } from '../services/progressService';
import { trackEvent } from '../services/rewardService';
import { getVocabularyByIds } from '../data/vocabulary';
import { getLessonById } from '../data/lessons';

type View = { kind: 'list' } | { kind: 'run'; scenarioId: string };

/** 'good' earns full points, 'acceptable' partial, 'poor' none — and never ends the run. */
const QUALITY_POINTS: Record<ScenarioOption['quality'], number> = {
  good: 10,
  acceptable: 6,
  poor: 0,
};

export function ScenariosPage() {
  const { pick } = useLanguage();
  const { progress } = useProgress();
  const [view, setView] = useState<View>({ kind: 'list' });

  return (
    <div className="container-page animate-fade-up py-12">
      <Link to="/games" className="text-sm text-ink-muted hover:text-saffron-dark">
        <ArrowLeft className="mr-1 inline h-4 w-4" aria-hidden="true" />
        {pick({ de: 'Zurück zu den Spielen', en: 'Back to the games' })}
      </Link>

      <header className="mt-4">
        <p className="label-eyebrow">{pick({ de: 'Situationen', en: 'Scenarios' })}</p>
        <h1 className="mt-2 text-4xl font-semibold">
          {pick({ de: 'Echte Alltagssituationen', en: 'Real everyday situations' })}
        </h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          {pick({
            de: 'Kurze Gespräche, die du einzeln spielen kannst — ergänzend zu Escape Deutschland. Eine unpassende Antwort erklärt, warum sie unpassend ist, und du kannst es direkt noch einmal versuchen.',
            en: 'Short conversations you can play one at a time — complementary to Escape Deutschland. An unsuitable answer explains why, and you can try again immediately.',
          })}
        </p>
      </header>

      {view.kind === 'list' && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {scenarios.map((scenario) => {
            const record = progress.scenarios.find((entry) => entry.scenarioId === scenario.id);
            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => setView({ kind: 'run', scenarioId: scenario.id })}
                className="card-hover p-5 text-left"
              >
                <span className="chip bg-ink/5 text-ink-soft">
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {scenario.steps.length} {pick({ de: 'Schritte', en: 'steps' })}
                </span>
                <h2 className="mt-2 font-display text-xl font-semibold">{pick(scenario.title)}</h2>
                <p className="text-sm text-ink-muted">{pick(scenario.partner)}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{pick(scenario.context)}</p>
                {record?.completed && (
                  <span className="chip mt-3 bg-forest text-ivory-50">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {pick({ de: 'abgeschlossen', en: 'completed' })} · {record.bestScore} {pick({ de: 'Punkte', en: 'points' })}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {view.kind === 'run' && (
        <ScenarioRunner
          key={view.scenarioId}
          scenario={scenarios.find((entry) => entry.id === view.scenarioId) ?? scenarios[0]}
          onBack={() => setView({ kind: 'list' })}
        />
      )}
    </div>
  );
}

function ScenarioRunner({ scenario, onBack }: { scenario: Scenario; onBack: () => void }) {
  const { pick } = useLanguage();
  const [stepIndex, setStepIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ quality: ScenarioOption['quality']; text: string } | null>(null);
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState(false);

  const step = scenario.steps[stepIndex];
  const vocabulary = getVocabularyByIds(step.vocabularyIds);

  const choose = (option: ScenarioOption) => {
    setFeedback({ quality: option.quality, text: option.feedback });
    if (option.quality !== 'poor') {
      setScore((current) => current + QUALITY_POINTS[option.quality]);
    }
  };

  const advance = () => {
    setFeedback(null);
    if (stepIndex + 1 >= scenario.steps.length) {
      setFinished(true);
      if (!saved) {
        setSaved(true);
        const finalScore = score;
        recordScenario(scenario.id, finalScore);
        trackEvent({ kind: 'scenario', id: scenario.id });
      }
      return;
    }
    setStepIndex((current) => current + 1);
  };

  if (finished) {
    const max = scenario.steps.length * QUALITY_POINTS.good;
    const lesson = getLessonById(scenario.relatedLessonId);
    return (
      <section className="card mt-8 max-w-3xl p-6">
        <h2 className="font-display text-2xl font-semibold">{pick({ de: 'Situation abgeschlossen', en: 'Scenario completed' })}</h2>
        <p className="mt-2 text-sm text-ink-soft">
          {pick({ de: 'Deine Punkte', en: 'Your points' })}: {score} / {max}
        </p>

        <div className="mt-4 paper-panel">
          <p className="label-eyebrow">{pick({ de: 'Geübte Fähigkeiten', en: 'Skills practised' })}</p>
          <ul className="mt-2 space-y-1 text-sm text-ink-soft">
            {scenario.skills.map((skill) => (
              <li key={skill.de}>• {pick(skill)}</li>
            ))}
          </ul>
        </div>

        <div className="mt-4 paper-panel">
          <p className="label-eyebrow">{pick({ de: 'Kultureller Hinweis', en: 'Cultural note' })}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{pick(scenario.culturalNote)}</p>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setStepIndex(0);
              setScore(0);
              setFeedback(null);
              setFinished(false);
              setSaved(false);
            }}
            className="btn-secondary"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {pick({ de: 'Nochmal spielen', en: 'Play again' })}
          </button>
          {lesson && (
            <Link to={`/learn/${lesson.category}`} className="btn-secondary">
              {pick({ de: 'Passende Lektion', en: 'Matching lesson' })}
            </Link>
          )}
          <button type="button" onClick={onBack} className="btn-primary">
            {pick({ de: 'Andere Situationen', en: 'Other scenarios' })}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="card p-6">
        <p className="label-eyebrow">
          {pick({ de: 'Schritt', en: 'Step' })} {stepIndex + 1} {pick({ de: 'von', en: 'of' })} {scenario.steps.length}
        </p>
        <h2 className="mt-1 font-display text-xl font-semibold">{pick(scenario.title)}</h2>
        <p className="mt-1 text-sm text-ink-muted">{pick(scenario.partner)}</p>

        <div className="mt-4 rounded-xl bg-ivory-100/70 p-4">
          <p className="text-sm font-semibold text-ink-muted">{pick(scenario.partner)}</p>
          <p className="mt-1 font-display text-lg text-forest-dark">{step.prompt}</p>
          {step.promptEnglish && <p className="text-sm text-ink-muted">{step.promptEnglish}</p>}
        </div>

        <p className="mt-4 label-eyebrow">{pick({ de: 'Deine Antwort', en: 'Your answer' })}</p>
        <div className="mt-3 space-y-2">
          {step.options.map((option) => (
            <button
              key={option.id}
              type="button"
              disabled={feedback !== null}
              onClick={() => choose(option)}
              className="flex w-full flex-col items-start gap-1 rounded-xl border border-ink/12 bg-white px-4 py-3 text-left text-sm transition-colors hover:border-saffron disabled:opacity-70"
            >
              <span className="font-semibold text-ink">{option.german}</span>
              <span className="text-xs text-ink-muted">{option.english}</span>
            </button>
          ))}
        </div>

        {feedback && (
          <div
            className={`mt-4 rounded-xl border p-4 ${
              feedback.quality === 'good'
                ? 'border-forest/30 bg-forest/5'
                : feedback.quality === 'acceptable'
                  ? 'border-gold/40 bg-gold-light/20'
                  : 'border-clay/30 bg-clay/5'
            }`}
            role="status"
          >
            <p className="text-sm leading-relaxed text-ink-soft">{feedback.text}</p>
            {feedback.quality === 'poor' ? (
              <button type="button" onClick={() => setFeedback(null)} className="btn-secondary mt-3">
                {pick({ de: 'Anders antworten', en: 'Answer differently' })}
              </button>
            ) : (
              <button type="button" onClick={advance} className="btn-primary mt-3">
                {stepIndex + 1 >= scenario.steps.length
                  ? pick({ de: 'Situation abschließen', en: 'Complete the scenario' })
                  : pick({ de: 'Weiter', en: 'Continue' })}
              </button>
            )}
          </div>
        )}

        {vocabulary.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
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
      </div>

      <aside className="space-y-4">
        <section className="card p-5">
          <p className="label-eyebrow">{pick({ de: 'Kontext', en: 'Context' })}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{pick(scenario.context)}</p>
        </section>
        <section className="card p-5">
          <p className="label-eyebrow">{pick({ de: 'Lernziele', en: 'Learning objectives' })}</p>
          <ul className="mt-2 space-y-1 text-sm text-ink-soft">
            {scenario.skills.map((skill) => (
              <li key={skill.de}>• {pick(skill)}</li>
            ))}
          </ul>
        </section>
        <section className="card p-5">
          <p className="label-eyebrow">{pick({ de: 'Punkte', en: 'Points' })}</p>
          <p className="mt-2 text-sm text-ink-soft">{score}</p>
        </section>
      </aside>
    </section>
  );
}
