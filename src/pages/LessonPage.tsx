import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { getLessonsByCategory } from '../data/lessons';
import { categoryById } from '../data/categories';
import { getVocabularyByIds } from '../data/vocabulary';
import type { CategoryId, LessonStepKind } from '../types';
import { NotFoundPage } from './NotFoundPage';

const STEP_LABEL_KEYS: Record<LessonStepKind, string> = {
  discover: 'learn.stepDiscover',
  understand: 'learn.stepUnderstand',
  compare: 'learn.stepCompare',
  learnGerman: 'learn.stepLearnGerman',
  practice: 'learn.stepPractice',
  complete: 'learn.stepComplete',
};

function isCategoryId(value: string | undefined): value is CategoryId {
  return ['food', 'festivals', 'family', 'education', 'work', 'etiquette', 'everyday'].includes(
    value ?? '',
  );
}

export function LessonPage() {
  const { category } = useParams();
  const navigate = useNavigate();
  const { t, pick } = useLanguage();
  const { progress, completeLesson, setLastVisitedLesson } = useProgress();

  const lesson = isCategoryId(category) ? getLessonsByCategory(category)[0] : undefined;
  const [stepIndex, setStepIndex] = useState(() => {
    if (lesson && progress.lastVisitedLesson?.lessonId === lesson.id) {
      return Math.min(progress.lastVisitedLesson.stepIndex, lesson.steps.length - 1);
    }
    return 0;
  });

  useEffect(() => {
    if (lesson) setLastVisitedLesson(lesson.id, stepIndex);
    // Only react to lesson/step changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.id, stepIndex]);

  if (!lesson) return <NotFoundPage />;

  const step = lesson.steps[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === lesson.steps.length - 1;
  const vocab = getVocabularyByIds(lesson.relatedVocabularyIds);
  const meta = categoryById(lesson.category);

  return (
    <div className="container-page animate-fade-up py-10">
      {/* Header */}
      <nav className="text-sm text-ink-muted" aria-label="Breadcrumb">
        <Link to="/learn" className="hover:text-saffron-dark">
          {t('learn.title')}
        </Link>
        {' / '}
        <span className="text-ink-soft">{pick(meta.name)}</span>
      </nav>

      <h1 className="mt-4 text-3xl font-semibold">{pick(lesson.title)}</h1>
      <p className="mt-2 text-ink-soft">{pick(lesson.summary)}</p>

      {/* Step progress */}
      <ol className="mt-8 flex flex-wrap gap-2" aria-label={t('learn.step')}>
        {lesson.steps.map((item, index) => (
          <li key={item.kind}>
            <button
              type="button"
              onClick={() => setStepIndex(index)}
              aria-current={index === stepIndex ? 'step' : undefined}
              className={`chip transition-colors ${
                index === stepIndex
                  ? 'bg-forest text-ivory-50'
                  : index < stepIndex
                    ? 'bg-forest/10 text-forest-dark'
                    : 'bg-ink/5 text-ink-muted'
              }`}
            >
              {index < stepIndex && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
              {t(STEP_LABEL_KEYS[item.kind])}
            </button>
          </li>
        ))}
      </ol>

      <p className="mt-4 text-sm text-ink-muted">
        {t('learn.step')} {stepIndex + 1} {t('learn.stepOf')} {lesson.steps.length}
      </p>

      {/* Step content */}
      <section className="paper-panel mt-4 animate-fade-up" key={stepIndex}>
        <h2 className="font-display text-2xl font-semibold">{pick(step.heading)}</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-ink-soft">{pick(step.body)}</p>

        {/* Vocabulary inside the Learn-German step */}
        {step.kind === 'learnGerman' && vocab.length > 0 && (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {vocab.map((entry) => (
              <div key={entry.id} className="card p-4">
                <p className="font-semibold text-forest-dark">
                  {entry.article ? `${entry.article} ` : ''}
                  {entry.germanWord}
                </p>
                <p className="text-sm text-saffron-dark">{entry.englishMeaning}</p>
                <p className="mt-2 text-sm italic text-ink-soft">„{entry.exampleGerman}“</p>
              </div>
            ))}
          </div>
        )}

        {/* Practice step: direct links */}
        {step.kind === 'practice' && (
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={`/quizzes/quiz-${lesson.category}`} className="btn-saffron">
              {t('learn.relatedQuiz')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to={`/activities/${lesson.category}`} className="btn-secondary">
              {t('learn.relatedActivity')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>

      {/* Navigation */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setStepIndex((index) => Math.max(0, index - 1))}
          disabled={isFirst}
          className="btn-secondary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t('learn.prevStep')}
        </button>

        {isLast ? (
          <button
            type="button"
            onClick={() => {
              completeLesson(lesson.id);
              navigate('/learn');
            }}
            className="btn-primary"
          >
            {progress.completedLessons.includes(lesson.id)
              ? t('common.completed')
              : t('learn.completeLesson')}
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setStepIndex((index) => index + 1)}
            className="btn-primary"
          >
            {t('learn.nextStep')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {progress.completedLessons.includes(lesson.id) && (
        <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-forest-dark">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          {t('learn.lessonComplete')}
        </p>
      )}
    </div>
  );
}
