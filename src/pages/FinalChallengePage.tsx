import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { ChallengeCard } from '../components/ChallengeCard';
import type { ChallengeResult } from '../components/ChallengeCard';
import { Select } from '../components/Select';
import { challengeStages, skillOfTask } from '../data/finalChallenge';
import { lessons } from '../data/lessons';
import { getVocabularyByIds } from '../data/vocabulary';
import { recordChallengeResult } from '../services/progressService';
import { trackEvent } from '../services/rewardService';
import type { ChallengeSkill, ChallengeSkillResult, GermanChallenge } from '../types';

const SKILL_LABELS: Record<ChallengeSkill, { de: string; en: string }> = {
  vocabulary: { de: 'Wortschatz', en: 'Vocabulary' },
  grammar: { de: 'Grammatik', en: 'Grammar' },
  reading: { de: 'Leseverstehen', en: 'Reading comprehension' },
  communication: { de: 'Praktische Kommunikation', en: 'Practical communication' },
  culture: { de: 'Kulturelles Verständnis', en: 'Cultural understanding' },
};

interface Attempt {
  taskId: string;
  correct: boolean;
  firstTry: boolean;
}

export function FinalChallengePage() {
  const { t, pick } = useLanguage();
  const { progress } = useProgress();
  const [level, setLevel] = useState<'A1' | 'A2'>('A1');
  const [started, setStarted] = useState(false);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  const tasks = useMemo<GermanChallenge[]>(() => {
    const all = challengeStages.flatMap((stage) => stage.tasks);
    // The selected level decides the language complexity of what is asked.
    return level === 'A1'
      ? all.filter((task) => task.difficulty === 'A1' || task.skill === 'culture' || task.skill === 'communication')
      : all;
  }, [level]);

  const previousResults = progress.challengeResults;

  const skillResults: ChallengeSkillResult[] = useMemo(() => {
    return (Object.keys(SKILL_LABELS) as ChallengeSkill[])
      .map((skill) => {
        const skillAttempts = attempts.filter((attempt) => skillOfTask(attempt.taskId) === skill);
        return {
          skill,
          correct: skillAttempts.filter((attempt) => attempt.correct).length,
          total: skillAttempts.length,
        };
      })
      .filter((entry) => entry.total > 0);
  }, [attempts]);

  const correctCount = attempts.filter((attempt) => attempt.correct).length;
  const score = attempts.length > 0 ? Math.round((correctCount / attempts.length) * 100) : 0;

  const start = () => {
    setAttempts([]);
    setIndex(0);
    setFinished(false);
    setStarted(true);
  };

  const resolve = (taskId: string, result: ChallengeResult) => {
    const nextAttempts = [...attempts, { taskId, correct: result.correct, firstTry: result.firstTry }];
    setAttempts(nextAttempts);
    const nextIndex = index + 1;
    if (nextIndex >= tasks.length) {
      setFinished(true);
      const skills = (Object.keys(SKILL_LABELS) as ChallengeSkill[])
        .map((skill) => {
          const skillAttempts = nextAttempts.filter((attempt) => skillOfTask(attempt.taskId) === skill);
          return {
            skill,
            correct: skillAttempts.filter((attempt) => attempt.correct).length,
            total: skillAttempts.length,
          };
        })
        .filter((entry) => entry.total > 0);
      const finalScore = Math.round((nextAttempts.filter((attempt) => attempt.correct).length / tasks.length) * 100);
      recordChallengeResult({
        level,
        score: finalScore,
        correct: nextAttempts.filter((attempt) => attempt.correct).length,
        total: tasks.length,
        skills,
        completedAt: Date.now(),
      });
      trackEvent({ kind: 'culturalChallenge', id: `final-challenge-${level}` });
    }
    setIndex(nextIndex);
  };

  const weakSkills = skillResults.filter((entry) => entry.total > 0 && entry.correct / entry.total < 0.7);
  const strongSkills = skillResults.filter((entry) => entry.total > 0 && entry.correct / entry.total >= 0.7);

  const recommendedLessons = useMemo(() => {
    const mapping: Partial<Record<ChallengeSkill, string[]>> = {
      vocabulary: ['lesson-food', 'lesson-everyday'],
      grammar: ['lesson-education', 'lesson-work'],
      reading: ['lesson-education', 'lesson-festivals'],
      communication: ['lesson-etiquette', 'lesson-work'],
      culture: ['lesson-festivals', 'lesson-family'],
    };
    const ids = new Set(weakSkills.flatMap((entry) => mapping[entry.skill] ?? []));
    return lessons.filter((lesson) => ids.has(lesson.id));
  }, [weakSkills]);

  const recommendedVocabulary = useMemo(() => {
    const ids = tasks
      .flatMap((task) => task.vocabularyIds)
      .filter((id) => {
        const attemptedWeakly = attempts.some(
          (attempt) => !attempt.correct && tasks.find((task) => task.id === attempt.taskId)?.vocabularyIds.includes(id),
        );
        return attemptedWeakly;
      });
    return getVocabularyByIds([...new Set(ids)]);
  }, [tasks, attempts]);

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('nav.finalChallenge')}</p>
      <h1 className="mt-2 text-4xl font-semibold">
        {pick({ de: 'Abschluss-Challenge', en: 'Final Cultural Challenge' })}
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
        {pick({
          de: 'Keine Deutschland-Quizshow: Hier wendest du Deutsch an — Nachrichten verstehen, Dialoge führen, höflich formulieren und Kultur einordnen. Wortschatz, Grammatik, Lesen, Kommunikation und Kultur werden getrennt ausgewertet.',
          en: 'Not a Germany trivia show: here you use German — understanding notices, holding dialogues, phrasing politely and interpreting culture. Vocabulary, grammar, reading, communication and culture are assessed separately.',
        })}
      </p>
      <p className="mt-2 max-w-2xl text-sm text-ink-muted">
        {pick({
          de: 'Sprechen wird nicht bewertet, weil die App gesprochene Sprache nicht messen kann.',
          en: 'Speaking is not assessed, because the app cannot measure spoken language.',
        })}
      </p>

      {!started && (
        <section className="card mt-8 max-w-3xl p-6">
          <h2 className="font-display text-2xl font-semibold">{pick({ de: 'Vorbereitung', en: 'Before you start' })}</h2>
          <div className="mt-4 flex flex-wrap items-end gap-3">
            <Select
              controlId="challenge-level"
              label={pick({ de: 'Niveau', en: 'Level' })}
              value={level}
              onChange={(next) => setLevel(next as 'A1' | 'A2')}
              options={[
                { value: 'A1', label: pick({ de: 'A1 — Grundlagen, kurze Sätze', en: 'A1 — basics, short sentences' }) },
                { value: 'A2', label: pick({ de: 'A2 — längere Texte, mehr Grammatik', en: 'A2 — longer texts, more grammar' }) },
              ]}
            />
            <button type="button" onClick={start} className="btn-primary">
              {pick({ de: 'Challenge starten', en: 'Start the challenge' })}
            </button>
            {previousResults.length > 0 && (
              <p className="self-center text-sm text-ink-soft">
                {pick({
                  de: `Bisher bestes Ergebnis: ${Math.max(...previousResults.map((entry) => entry.score))}%`,
                  en: `Best result so far: ${Math.max(...previousResults.map((entry) => entry.score))}%`,
                })}
              </p>
            )}
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            {pick({ de: 'Aufgaben in dieser Runde', en: 'Tasks in this round' })}: {tasks.length}
          </p>
          <p className="mt-2 text-xs text-ink-muted">
            {pick({
              de: 'Die Wiederholung ist möglich, aber die Punkte gibt es nur einmal pro Abschluss.',
              en: 'Repeating is allowed, but the points are granted once per completion.',
            })}
          </p>
        </section>
      )}

      {started && !finished && index < tasks.length && (
        <section className="mt-8">
          <div className="mb-3 flex flex-wrap items-center gap-3 text-sm text-ink-soft">
            <span>
              {pick({ de: 'Aufgabe', en: 'Task' })} {index + 1} / {tasks.length}
            </span>
            <span>· {pick({ de: 'richtig', en: 'correct' })}: {correctCount}</span>
            <span>· {pick(SKILL_LABELS[skillOfTask(tasks[index].id) ?? 'vocabulary'])}</span>
          </div>
          <ChallengeCard
            key={tasks[index].id}
            challenge={tasks[index]}
            onResolved={(result) => resolve(tasks[index].id, result)}
          />
        </section>
      )}

      {finished && (
        <section className="card mt-8 max-w-3xl p-6">
          <h2 className="font-display text-2xl font-semibold">{pick({ de: 'Ergebnis', en: 'Result' })}</h2>
          <p className="mt-2 font-display text-4xl font-semibold text-forest-dark">{score}%</p>
          <p className="mt-1 text-sm text-ink-soft">
            {correctCount} / {attempts.length} {pick({ de: 'richtig', en: 'correct' })} · {level}
          </p>

          <div className="mt-5">
            <p className="label-eyebrow">{pick({ de: 'Nach Fähigkeit', en: 'By skill' })}</p>
            <ul className="mt-2 space-y-2">
              {skillResults.map((entry) => (
                <li key={entry.skill}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ink-soft">{pick(SKILL_LABELS[entry.skill])}</span>
                    <span className="font-semibold">
                      {entry.correct} / {entry.total}
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-ink/10">
                    <div
                      className={`h-full rounded-full ${
                        entry.correct / entry.total >= 0.7 ? 'bg-forest' : 'bg-clay'
                      }`}
                      style={{ width: `${(entry.correct / entry.total) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {strongSkills.length > 0 && (
            <div className="mt-4 paper-panel">
              <p className="label-eyebrow">{pick({ de: 'Das sitzt schon', en: 'Already solid' })}</p>
              <p className="mt-2 text-sm text-ink-soft">
                {strongSkills.map((entry) => pick(SKILL_LABELS[entry.skill])).join(' · ')}
              </p>
            </div>
          )}

          {weakSkills.length > 0 && (
            <div className="mt-4 paper-panel">
              <p className="label-eyebrow">{pick({ de: 'Das lohnt sich zu wiederholen', en: 'Worth revising' })}</p>
              <p className="mt-2 text-sm text-ink-soft">
                {weakSkills.map((entry) => pick(SKILL_LABELS[entry.skill])).join(' · ')}
              </p>
            </div>
          )}

          {attempts.some((attempt) => !attempt.correct) && (
            <div className="mt-4 paper-panel">
              <p className="label-eyebrow">{pick({ de: 'Erklärungen zu deinen Fehlern', en: 'Explanations for your mistakes' })}</p>
              <ul className="mt-2 space-y-3 text-sm text-ink-soft">
                {attempts
                  .filter((attempt) => !attempt.correct)
                  .map((attempt) => {
                    const task = tasks.find((entry) => entry.id === attempt.taskId);
                    return (
                      <li key={attempt.taskId}>
                        <p className="font-semibold">{task?.prompt}</p>
                        <p className="mt-1">{task?.explanation}</p>
                      </li>
                    );
                  })}
              </ul>
            </div>
          )}

          {recommendedLessons.length > 0 && (
            <div className="mt-4">
              <p className="label-eyebrow">{pick({ de: 'Empfohlene Lektionen', en: 'Recommended lessons' })}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {recommendedLessons.map((lesson) => (
                  <Link key={lesson.id} to={`/learn/${lesson.category}`} className="btn-secondary">
                    {pick(lesson.title)}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {recommendedVocabulary.length > 0 && (
            <div className="mt-4">
              <p className="label-eyebrow">{pick({ de: 'Empfohlener Wortschatz', en: 'Recommended vocabulary' })}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {recommendedVocabulary.map((entry) => (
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
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-3">
            {weakSkills.some((entry) => entry.skill === 'communication') && (
              <Link to="/scenarios" className="btn-secondary">
                {pick({ de: 'Situationen üben', en: 'Practise scenarios' })}
              </Link>
            )}
            {weakSkills.some((entry) => entry.skill === 'reading') && (
              <Link to="/games/kulturdetektiv" className="btn-secondary">
                {pick({ de: 'Lesen im Kulturdetektiv', en: 'Reading in Kulturdetektiv' })}
              </Link>
            )}
            <button type="button" onClick={start} className="btn-primary">
              {pick({ de: 'Nochmal versuchen', en: 'Try again' })}
            </button>
          </div>

          <p className="mt-4 text-xs text-ink-muted">
            {pick({
              de: 'Das Abzeichen „Kulturkenner“ und die Punkte werden über das zentrale Belohnungssystem vergeben — einmal pro Abschluss.',
              en: 'The “Culture Connoisseur” badge and the points are granted through the central reward service — once per completion.',
            })}
          </p>
        </section>
      )}
    </div>
  );
}
