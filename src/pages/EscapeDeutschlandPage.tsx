import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { ChallengeCard } from '../components/ChallengeCard';
import type { ChallengeResult } from '../components/ChallengeCard';
import { escapeLevels } from '../games/escapeDeutschland/levels';
import type { EscapeLevel } from '../games/escapeDeutschland/levels';
import {
  POINTS_PER_TASK,
  createLevelRun,
  levelStats,
  nextLevelId,
  practisedSkills,
  recommendedLessons,
  recordTask,
} from '../games/escapeDeutschland/engine';
import type { LevelRun } from '../games/escapeDeutschland/engine';
import { getVocabularyByIds } from '../data/vocabulary';
import { getLessonById } from '../data/lessons';
import { recordGameUnit } from '../services/progressService';
import { trackEvent } from '../services/rewardService';

type View = { kind: 'list' } | { kind: 'level'; levelId: string };

const SKILL_LABELS: Record<string, { de: string; en: string }> = {
  vocabulary: { de: 'Wortschatz', en: 'Vocabulary' },
  grammar: { de: 'Grammatik', en: 'Grammar' },
  reading: { de: 'Leseverstehen', en: 'Reading' },
  directions: { de: 'Wegbeschreibung', en: 'Directions' },
  sentence: { de: 'Satzbau', en: 'Sentence building' },
  communication: { de: 'Kommunikation', en: 'Communication' },
  culture: { de: 'Kulturverständnis', en: 'Cultural understanding' },
};

export function EscapeDeutschlandPage() {
  const { pick } = useLanguage();
  const { progress } = useProgress();
  const [view, setView] = useState<View>({ kind: 'list' });

  const record = progress.games.find((game) => game.gameId === 'escape-deutschland');
  const completedIds = (record?.units ?? []).filter((unit) => unit.completed).map((unit) => unit.unitId);
  const next = nextLevelId(completedIds);

  return (
    <div className="container-page animate-fade-up py-12">
      <Link to="/games" className="text-sm text-ink-muted hover:text-saffron-dark">
        <ArrowLeft className="mr-1 inline h-4 w-4" aria-hidden="true" />
        {pick({ de: 'Zurück zu den Spielen', en: 'Back to the games' })}
      </Link>

      <header className="mt-4">
        <p className="label-eyebrow">
          {pick({ de: 'Sprich Deutsch. Löse Aufgaben. Entdecke Deutschland.', en: 'Speak German. Solve tasks. Discover Germany.' })}
        </p>
        <h1 className="mt-2 text-4xl font-semibold">Escape Deutschland</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          {pick({
            de: 'Acht Etappen von der Ankunft in Frankfurt bis zum Weihnachtsmarkt in Freiburg. In jeder Etappe entscheidet dein Deutsch, was als Nächstes passiert.',
            en: 'Eight stages from your arrival in Frankfurt to the Christmas market in Freiburg. In each stage your German decides what happens next.',
          })}
        </p>
      </header>

      {view.kind === 'list' && (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-ink-soft">
            <span>
              {pick({ de: 'Etappen geschafft', en: 'Stages completed' })}: {completedIds.length}/{escapeLevels.length}
            </span>
            {next && (
              <button
                type="button"
                onClick={() => setView({ kind: 'level', levelId: next })}
                className="btn-primary"
              >
                {completedIds.length === 0
                  ? pick({ de: 'Reise starten', en: 'Start the journey' })
                  : pick({ de: 'Weiter reisen', en: 'Continue the journey' })}
              </button>
            )}
          </div>

          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            {escapeLevels.map((level) => {
              const completion = (record?.units ?? []).find((unit) => unit.unitId === level.id);
              const done = completedIds.includes(level.id);
              return (
                <li key={level.id}>
                  <button
                    type="button"
                    onClick={() => setView({ kind: 'level', levelId: level.id })}
                    className="card-hover flex h-full w-full flex-col items-start gap-2 p-5 text-left"
                  >
                    <span className="chip bg-ink/5 text-ink-soft">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {pick({ de: 'Etappe', en: 'Stage' })} {level.index}
                    </span>
                    <span className="font-display text-xl font-semibold">{level.titleGerman}</span>
                    <span className="text-sm text-ink-muted">{level.titleEnglish} · {level.locationGerman}</span>
                    <span className="mt-1 flex flex-wrap gap-2 text-xs text-ink-soft">
                      <span>{level.tasks.length} {pick({ de: 'Aufgaben', en: 'tasks' })}</span>
                      <span>· {level.words.length} {pick({ de: 'Wörter', en: 'words' })}</span>
                      {completion && <span>· {pick({ de: 'bestes Ergebnis', en: 'best score' })} {completion.bestScore}%</span>}
                    </span>
                    {done && (
                      <span className="chip mt-1 bg-forest text-ivory-50">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {pick({ de: 'geschafft', en: 'completed' })}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </>
      )}

      {view.kind === 'level' && (
        <LevelPlayer
          key={view.levelId}
          level={escapeLevels.find((level) => level.id === view.levelId) ?? escapeLevels[0]}
          onBack={() => setView({ kind: 'list' })}
        />
      )}
    </div>
  );
}

function LevelPlayer({ level, onBack }: { level: EscapeLevel; onBack: () => void }) {
  const { pick } = useLanguage();
  const [run, setRun] = useState<LevelRun>(() => createLevelRun(level.id));
  const [taskIndex, setTaskIndex] = useState(0);
  const [saved, setSaved] = useState(false);

  const stats = useMemo(() => levelStats(run, level), [run, level]);
  const task = level.tasks[taskIndex];
  const finished = taskIndex >= level.tasks.length;

  const vocabulary = getVocabularyByIds(level.vocabularyIds);

  const resolve = (result: ChallengeResult) => {
    const nextRun = recordTask(run, task.id, result);
    setRun(nextRun);
    const nextIndex = taskIndex + 1;
    setTaskIndex(nextIndex);
    // Award XP once per finished level, never per task replay.
    if (nextIndex >= level.tasks.length && !saved) {
      const finalStats = levelStats(nextRun, level);
      setSaved(true);
      recordGameUnit('escape-deutschland', level.id, finalStats.points, finalStats.passed);
      trackEvent({ kind: 'gameLevel', id: level.id, completed: finalStats.passed });
    }
  };

  if (finished) {
    const revision = recommendedLessons(run, level).map((id) => getLessonById(id)).filter(Boolean);
    return (
      <section className="card mt-8 max-w-3xl p-6">
        <h2 className="font-display text-2xl font-semibold">
          {stats.passed
            ? pick({ de: 'Etappe geschafft!', en: 'Stage completed!' })
            : pick({ de: 'Etappe noch nicht bestanden', en: 'Stage not passed yet' })}
        </h2>
        <p className="mt-2 text-sm text-ink-soft">
          {pick({
            de: 'Du brauchst mindestens 60 % der Aufgaben, um weiterzureisen.',
            en: 'You need at least 60% of the tasks to travel on.',
          })}
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="paper-panel">
            <p className="label-eyebrow">{pick({ de: 'Punkte', en: 'Score' })}</p>
            <p className="mt-2 font-semibold">
              {stats.points} / {level.tasks.length * POINTS_PER_TASK}
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              {pick({ de: 'Aufgaben gelöst', en: 'Tasks solved' })}: {stats.solved}/{stats.total}
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              {pick({ de: 'Richtig beim ersten Versuch', en: 'Correct on first try' })}: {stats.firstTryCorrect}
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              {pick({ de: 'Hinweise benutzt', en: 'Hints used' })}: {stats.hintsUsed}
            </p>
          </div>
          <div className="paper-panel">
            <p className="label-eyebrow">{pick({ de: 'Geübte Fähigkeiten', en: 'Skills practised' })}</p>
            <ul className="mt-2 space-y-1 text-sm text-ink-soft">
              {practisedSkills(level).map((skill) => (
                <li key={skill}>• {pick(SKILL_LABELS[skill] ?? { de: skill, en: skill })}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-4">
          <p className="label-eyebrow">{pick({ de: 'Etappen-Zusammenfassung', en: 'Stage summary' })}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{pick(level.summary)}</p>
        </div>

        {revision.length > 0 && (
          <div className="mt-4">
            <p className="label-eyebrow">{pick({ de: 'Zum Wiederholen', en: 'To revise' })}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {revision.map((lesson) => (
                <Link key={lesson!.id} to={`/learn/${lesson!.category}`} className="btn-secondary">
                  {pick(lesson!.title)}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setRun(createLevelRun(level.id));
              setTaskIndex(0);
              setSaved(false);
            }}
            className="btn-secondary"
          >
            {pick({ de: 'Etappe nochmal spielen', en: 'Replay the stage' })}
          </button>
          <button type="button" onClick={onBack} className="btn-primary">
            {pick({ de: 'Zur Etappenliste', en: 'Back to the stages' })}
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section>
        <div className="card p-6">
          <p className="label-eyebrow">
            {pick({ de: 'Etappe', en: 'Stage' })} {level.index} — {level.locationGerman}
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold">{level.titleGerman}</h2>
          <p className="mt-3 leading-relaxed text-ink-soft">{level.storyGerman}</p>
          <details className="mt-2">
            <summary className="cursor-pointer text-sm text-saffron-dark">
              {pick({ de: 'Englisch anzeigen', en: 'Show English' })}
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{level.storyEnglish}</p>
          </details>
        </div>

        <div className="mt-4">
          <ChallengeCard
            key={task.id}
            challenge={task.challenge}
            progressLabel={`${pick({ de: 'Aufgabe', en: 'Task' })} ${taskIndex + 1} ${pick({ de: 'von', en: 'of' })} ${level.tasks.length}`}
            onResolved={resolve}
          />
        </div>

        <div className="card mt-4 p-5">
          <p className="label-eyebrow">{pick({ de: 'Situation', en: 'Situation' })}</p>
          <p className="mt-2 font-semibold">{task.situation}</p>
          {task.situationEnglish && (
            <p className="mt-1 text-sm text-ink-muted">{task.situationEnglish}</p>
          )}
        </div>
      </section>

      <aside className="space-y-4">
        <section className="card p-5">
          <p className="label-eyebrow">{pick({ de: 'Lernziele', en: 'Learning objectives' })}</p>
          <ul className="mt-2 space-y-1 text-sm text-ink-soft">
            {level.objectives.map((objective) => (
              <li key={objective.de}>• {pick(objective)}</li>
            ))}
          </ul>
        </section>

        <section className="card p-5">
          <p className="label-eyebrow">{pick({ de: 'Wortschatz der Etappe', en: 'Stage vocabulary' })}</p>
          <ul className="mt-2 space-y-2 text-sm">
            {level.words.map((word) => (
              <li key={word.german}>
                <span className="font-semibold text-forest-dark">{word.german}</span>
                <span className="text-ink-soft"> — {word.english}</span>
                {word.note && <span className="block text-xs text-ink-muted">{word.note}</span>}
              </li>
            ))}
          </ul>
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
        </section>

        <section className="card p-5">
          <p className="label-eyebrow">{pick({ de: 'Fortschritt', en: 'Progress' })}</p>
          <p className="mt-2 text-sm text-ink-soft">
            {stats.solved} / {level.tasks.length} {pick({ de: 'Aufgaben gelöst', en: 'tasks solved' })}
          </p>
          <ul className="mt-2 space-y-1 text-xs text-ink-muted">
            {run.solved.map((entry) => {
              const solvedTask = level.tasks.find((candidate) => candidate.id === entry.taskId);
              return (
                <li key={entry.taskId}>
                  ✓ {solvedTask?.challenge.prompt.slice(0, 42)}
                  {solvedTask && solvedTask.challenge.prompt.length > 42 ? '…' : ''}
                </li>
              );
            })}
          </ul>
        </section>
      </aside>
    </div>
  );
}
