import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { getQuizMetaById, getQuizQuestions, scoreQuiz } from '../data/quizzes';
import { NotFoundPage } from './NotFoundPage';
import type { QuizQuestion } from '../types';

type MatchingPair = {
  german: string;
  english: string;
};

type Answers = Record<string, string | number>;

function isMatchingAnswerComplete(
  value: string | number | undefined,
  question: QuizQuestion,
): boolean {
  if (typeof value !== 'string' || !value || !question.pairs) {
    return false;
  }

  try {
    const selections: MatchingPair[] = JSON.parse(value);

    if (!Array.isArray(selections)) return false;

    const complete = question.pairs.every((pair) =>
      selections.some(
        (selection) =>
          selection.german === pair.german &&
          typeof selection.english === 'string' &&
          selection.english.trim() !== '',
      ),
    );

    const uniqueSelections = new Set(
      selections.map((selection) => selection.english),
    );

    return complete && uniqueSelections.size === question.pairs.length;
  } catch {
    return false;
  }
}

function QuestionInput({
  question,
  value,
  onChange,
}: {
  question: QuizQuestion;
  value: string | number;
  onChange: (value: string | number) => void;
}) {
  const { t } = useLanguage();

  if (question.type === 'multipleChoice' || question.type === 'trueFalse') {
    return (
      <div
        className="space-y-3"
        role="radiogroup"
        aria-label={question.questionGerman}
      >
        {question.options?.map((option, index) => {
          const selected = value === index;

          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(index)}
              className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                selected
                  ? 'border-forest bg-forest/10 font-semibold'
                  : 'border-ink/12 bg-white hover:border-saffron'
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                  selected
                    ? 'border-forest bg-forest'
                    : 'border-ink/25'
                }`}
                aria-hidden="true"
              >
                {selected && (
                  <span className="h-2 w-2 rounded-full bg-white" />
                )}
              </span>

              {option}
            </button>
          );
        })}
      </div>
    );
  }

  if (question.type === 'fillBlank') {
    return (
      <input
        type="text"
        value={typeof value === 'string' ? value : ''}
        onChange={(event) => onChange(event.target.value)}
        placeholder={t('quiz.fillBlank')}
        className="w-full rounded-xl border border-ink/12 bg-white px-4 py-3 text-sm focus:border-saffron focus:outline-none"
        autoComplete="off"
      />
    );
  }

  // Matching: each German word maintains its own selection.
  let selections: MatchingPair[] = [];

  try {
    if (typeof value === 'string' && value) {
      const parsed: unknown = JSON.parse(value);

      if (Array.isArray(parsed)) {
        selections = parsed;
      }
    }
  } catch {
    selections = [];
  }

  const selectedTranslations: Record<string, string> = {};

  selections.forEach((selection) => {
    if (
      selection &&
      typeof selection.german === 'string' &&
      typeof selection.english === 'string'
    ) {
      selectedTranslations[selection.german] = selection.english;
    }
  });

  return (
    <div className="space-y-3">
      {question.pairs?.map((pair) => {
        const selected = selectedTranslations[pair.german] ?? '';

        return (
          <div
            key={pair.german}
            className="flex items-center gap-3"
          >
            <span className="min-w-40 font-semibold text-forest-dark">
              {pair.german}
            </span>

            <select
              className="flex-1 rounded-xl border border-ink/12 bg-white px-3 py-2.5 text-sm"
              value={selected}
              onChange={(event) => {
                const updatedTranslations = {
                  ...selectedTranslations,
                  [pair.german]: event.target.value,
                };

                // Preserve the array format expected by checkAnswer().
                const updatedPairs = question.pairs!.map((item) => ({
                  german: item.german,
                  english: updatedTranslations[item.german] ?? '',
                }));

                onChange(JSON.stringify(updatedPairs));
              }}
              aria-label={pair.german}
            >
              <option value="">—</option>

              {question.pairs?.map((option) => {
                const alreadySelected = Object.entries(
                  selectedTranslations,
                ).some(
                  ([german, english]) =>
                    german !== pair.german &&
                    english === option.english,
                );

                return (
                  <option
                    key={option.english}
                    value={option.english}
                    disabled={alreadySelected}
                  >
                    {option.english}
                  </option>
                );
              })}
            </select>
          </div>
        );
      })}
    </div>
  );
}

export function QuizPage() {
  const { quizId } = useParams();
  const { t, pick } = useLanguage();
  const { recordQuizAttempt } = useProgress();

  const meta = getQuizMetaById(quizId ?? '');
  const questions = getQuizQuestions(quizId ?? '');

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [checked, setChecked] = useState(false);
  const [finished, setFinished] = useState(false);

  if (!meta || questions.length === 0) return <NotFoundPage />;

  const question = questions[current];
  const isLast = current === questions.length - 1;
  const userAnswer = answers[question.id];

  const isCorrectNow = (): boolean => {
    if (userAnswer === undefined || userAnswer === '') return false;

    const result = scoreQuiz(meta.id, {
      [question.id]: userAnswer,
    });

    return result.correct === 1;
  };

  const handleCheck = () => {
    setChecked(true);
  };

  const handleNext = () => {
    if (isLast) {
      const final = scoreQuiz(meta.id, answers);

      recordQuizAttempt({
        quizId: meta.id,
        score: final.score,
        correct: final.correct,
        total: final.total,
        completedAt: Date.now(),
      });

      setFinished(true);
      return;
    }

    setCurrent((index) => index + 1);
    setChecked(false);
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrent(0);
    setChecked(false);
    setFinished(false);
  };

  const result = finished ? scoreQuiz(meta.id, answers) : null;

  return (
    <div className="container-page animate-fade-up py-12">
      <nav className="text-sm text-ink-muted" aria-label="Breadcrumb">
        <Link to="/quizzes" className="hover:text-saffron-dark">
          {t('quiz.backToQuizzes')}
        </Link>
      </nav>

      <h1 className="mt-4 text-3xl font-semibold">
        {pick(meta.title)}
      </h1>

      {finished && result ? (
        <section className="paper-panel mt-8 max-w-xl text-center">
          <CheckCircle2
            className="mx-auto h-12 w-12 text-forest"
            aria-hidden="true"
          />

          <h2 className="mt-4 font-display text-2xl font-semibold">
            {t('quiz.resultTitle')}
          </h2>

          <p className="mt-4 text-4xl font-bold text-forest-dark">
            {result.correct} {t('common.of')} {result.total}
          </p>

          <p className="mt-1 text-lg text-ink-soft">
            {t('quiz.yourScore')}: {result.score} %
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="btn-saffron"
            >
              {t('quiz.retry')}
            </button>

            <Link to="/quizzes" className="btn-secondary">
              {t('quiz.backToQuizzes')}
            </Link>
          </div>
        </section>
      ) : (
        <>
          {/* Progress */}
          <div className="mt-6 flex items-center gap-4">
            <p className="text-sm text-ink-muted">
              {t('quiz.question')} {current + 1} {t('quiz.of')}{' '}
              {questions.length}
            </p>

            <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink/10">
              <div
                className="h-full rounded-full bg-saffron transition-all duration-300"
                style={{
                  width: `${((current + 1) / questions.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <section className="paper-panel mt-6 max-w-2xl">
            <p className="label-eyebrow">
              {question.type === 'fillBlank'
                ? t('quiz.fillBlank')
                : question.type === 'matching'
                  ? t('quiz.matching')
                  : t('quiz.question')}
            </p>

            <h2 className="mt-2 font-display text-xl font-semibold">
              {question.questionGerman}
            </h2>

            {question.questionEnglish && (
              <p className="mt-1 text-sm text-ink-muted">
                {question.questionEnglish}
              </p>
            )}

            <div className="mt-6">
              <QuestionInput
                question={question}
                value={userAnswer ?? ''}
                onChange={(value) => {
                  if (checked) return;

                  setAnswers((prev) => ({
                    ...prev,
                    [question.id]: value,
                  }));
                }}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {!checked ? (
                <button
                  type="button"
                  onClick={handleCheck}
                  disabled={
                    question.type === 'matching'
                      ? !isMatchingAnswerComplete(userAnswer, question)
                      : userAnswer === undefined || userAnswer === ''
                  }
                  className="btn-primary"
                >
                  {question.type === 'matching'
                    ? t('quiz.matchCheck')
                    : t('quiz.check')}
                </button>
              ) : (
                <>
                  <p
                    className={`flex items-center gap-2 font-semibold ${
                      isCorrectNow()
                        ? 'text-forest-dark'
                        : 'text-clay'
                    }`}
                    role="status"
                  >
                    {isCorrectNow() ? (
                      <>
                        <CheckCircle2
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                        {t('quiz.correct')}
                      </>
                    ) : (
                      <>
                        <XCircle
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                        {t('quiz.incorrect')}
                      </>
                    )}
                  </p>

                  {!isCorrectNow() && (
                    <p className="text-sm text-ink-soft">
                      <span className="font-semibold">
                        {t('quiz.correctAnswer')}:
                      </span>{' '}
                      {question.type === 'fillBlank'
                        ? question.expectedAnswer
                        : question.type === 'matching'
                          ? question.pairs
                              ?.map(
                                (pair) =>
                                  `${pair.german} = ${pair.english}`,
                              )
                              .join(', ')
                          : question.options?.[
                              Number(question.correctAnswer ?? 0)
                            ]}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-saffron ml-auto"
                  >
                    {isLast
                      ? t('quiz.resultTitle')
                      : t('quiz.nextQuestion')}

                    <ArrowRight
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </button>
                </>
              )}
            </div>

            {checked && (
              <p className="mt-4 animate-fade-in border-t border-ink/10 pt-4 text-sm leading-relaxed text-ink-soft">
                <span className="font-semibold">
                  {t('common.explanation')}:
                </span>{' '}
                {question.explanation}
              </p>
            )}
          </section>

          <div className="mt-6">
            <button
              type="button"
              onClick={() =>
                setCurrent((index) => Math.max(0, index - 1))
              }
              disabled={current === 0}
              className="btn-secondary"
            >
              <ArrowLeft
                className="h-4 w-4"
                aria-hidden="true"
              />
              {t('common.previous')}
            </button>
          </div>
        </>
      )}
    </div>
  );
}