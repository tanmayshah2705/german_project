import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, FileText, Lightbulb, Search } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { detectiveCases } from '../games/kulturdetektiv/cases';
import type { DetectiveCase } from '../games/kulturdetektiv/cases';
import {
  answerQuestion,
  availableQuestions,
  createInvestigation,
  currentHint,
  discoverClue,
  evaluateDeduction,
  investigationProgress,
  isDeductionUnlocked,
  openHint,
  practisedVocabulary,
  submitDeduction,
  totalHintsUsed,
} from '../games/kulturdetektiv/engine';
import type { InvestigationState } from '../games/kulturdetektiv/engine';
import { getVocabularyByIds } from '../data/vocabulary';
import { getLessonById } from '../data/lessons';
import { recordGameUnit } from '../services/progressService';
import { trackEvent } from '../services/rewardService';

type View = { kind: 'list' } | { kind: 'case'; caseId: string };

export function KulturdetektivPage() {
  const { pick } = useLanguage();
  const { progress } = useProgress();
  const [view, setView] = useState<View>({ kind: 'list' });

  const record = progress.games.find((game) => game.gameId === 'kulturdetektiv');
  const completedIds = (record?.units ?? []).filter((unit) => unit.completed).map((unit) => unit.unitId);

  return (
    <div className="container-page animate-fade-up py-12">
      <Link to="/games" className="text-sm text-ink-muted hover:text-saffron-dark">
        <ArrowLeft className="mr-1 inline h-4 w-4" aria-hidden="true" />
        {pick({ de: 'Zurück zu den Spielen', en: 'Back to the games' })}
      </Link>

      <header className="mt-4">
        <p className="label-eyebrow">{pick({ de: 'Lies. Verstehe. Löse den Fall.', en: 'Read. Understand. Solve the case.' })}</p>
        <h1 className="mt-2 text-4xl font-semibold">Der Kulturdetektiv</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          {pick({
            de: 'Ein Fall, deutsche Aussagen und Belege. Die Lösung steht nirgends als Liste — du musst sie aus dem deutschen Text ableiten. Herkunft entscheidet hier nie über Verdacht.',
            en: 'A case, German statements and evidence. The solution is never listed anywhere — you have to deduce it from the German text. Nationality never determines suspicion here.',
          })}
        </p>
      </header>

      {view.kind === 'list' && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {detectiveCases.map((caseData) => {
            const done = completedIds.includes(caseData.id);
            return (
              <button
                key={caseData.id}
                type="button"
                onClick={() => setView({ kind: 'case', caseId: caseData.id })}
                className="card-hover p-5 text-left"
              >
                <span className="chip bg-ink/5 text-ink-soft">
                  <Search className="h-3.5 w-3.5" aria-hidden="true" />
                  {caseData.difficulty} · {caseData.clues.length} {pick({ de: 'Hinweise', en: 'clues' })}
                </span>
                <h2 className="mt-2 font-display text-xl font-semibold">{caseData.titleGerman}</h2>
                <p className="text-sm text-ink-muted">{caseData.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{caseData.intro}</p>
                {done && (
                  <span className="chip mt-3 bg-forest text-ivory-50">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {pick({ de: 'gelöst', en: 'solved' })}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {view.kind === 'case' && (
        <CaseInvestigation
          key={view.caseId}
          caseData={detectiveCases.find((entry) => entry.id === view.caseId) ?? detectiveCases[0]}
          onBack={() => setView({ kind: 'list' })}
        />
      )}
    </div>
  );
}

function CaseInvestigation({ caseData, onBack }: { caseData: DetectiveCase; onBack: () => void }) {
  const { pick } = useLanguage();
  const [state, setState] = useState<InvestigationState>(createInvestigation);
  const [openClueId, setOpenClueId] = useState<string | null>(null);
  const [deductionChoice, setDeductionChoice] = useState<number | null>(null);
  const [deductionChecked, setDeductionChecked] = useState(false);
  const [saved, setSaved] = useState(false);

  const progressInfo = investigationProgress(caseData, state);
  const questions = useMemo(() => availableQuestions(caseData, state), [caseData, state]);
  const unlocked = isDeductionUnlocked(caseData, state);
  // The lesson to recommend is derived from the vocabulary the case trains.
  const recommendedLessonCategory = getVocabularyByIds(caseData.vocabularyIds)[0]?.category ?? 'everyday';

  const discoveredVocab = getVocabularyByIds(
    practisedVocabulary(caseData, state).filter((id) => getVocabularyByIds([id]).length > 0),
  );

  const checkDeduction = () => {
    if (deductionChoice === null) return;
    const correct = evaluateDeduction(caseData, deductionChoice);
    const nextState = submitDeduction(state, correct);
    setState(nextState);
    setDeductionChecked(true);
    if (correct && !saved) {
      setSaved(true);
      const score = Math.max(
        30,
        100 - totalHintsUsed(nextState) * 5 - (nextState.deductionAttempts - 1) * 20,
      );
      recordGameUnit('kulturdetektiv', caseData.id, score, true);
      trackEvent({ kind: 'gameLevel', id: caseData.id });
    }
  };

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-4">
        <section className="card p-6">
          <p className="label-eyebrow">{pick({ de: 'Fallakte', en: 'Case file' })}</p>
          <h2 className="mt-1 font-display text-2xl font-semibold">{caseData.titleGerman}</h2>
          <p className="text-sm text-ink-muted">{caseData.title} · {caseData.setting}</p>
          <p className="mt-3 leading-relaxed text-ink-soft">{caseData.intro}</p>
          <details className="mt-2">
            <summary className="cursor-pointer text-sm text-saffron-dark">
              {pick({ de: 'Englisch anzeigen', en: 'Show English' })}
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{caseData.introEnglish}</p>
          </details>
        </section>

        <section className="card p-6">
          <h3 className="font-display text-xl font-semibold">{pick({ de: 'Personen', en: 'Characters' })}</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {caseData.characters.map((character) => (
              <li key={character.name} className="paper-panel">
                <p className="font-semibold">{character.name}</p>
                <p className="text-xs uppercase tracking-wider text-ink-muted">{character.role}</p>
                <p className="mt-1 text-sm text-ink-soft">{character.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-6">
          <h3 className="font-display text-xl font-semibold">
            {pick({ de: 'Hinweise und Beweise', en: 'Clues and evidence' })}
          </h3>
          <p className="mt-1 text-sm text-ink-muted">
            {pick({
              de: 'Klicke einen Hinweis an, um den deutschen Text zu lesen. Erst danach zählt er als Beweis.',
              en: 'Open a clue to read the German text. Only then does it count as evidence.',
            })}
          </p>
          <ul className="mt-4 space-y-3">
            {caseData.clues.map((clue) => {
              const found = state.discoveredClueIds.includes(clue.id);
              const level = state.hintLevels[clue.id] ?? 0;
              return (
                <li
                  key={clue.id}
                  className={`rounded-xl border border-ink/10 bg-white p-4 ${
                    openClueId === clue.id ? 'ring-2 ring-saffron/50' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm font-semibold">
                      <FileText className="h-4 w-4 text-saffron" aria-hidden="true" />
                      {clue.source}
                    </span>
                    {found ? (
                      <span className="chip bg-forest/10 text-forest-dark">
                        {pick({ de: 'entdeckt', en: 'discovered' })}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setState((previous) => discoverClue(previous, clue.id));
                          setOpenClueId(clue.id);
                        }}
                        className="btn-secondary"
                      >
                        {pick({ de: 'Hinweis lesen', en: 'Read clue' })}
                      </button>
                    )}
                  </div>

                  {found && (
                    <>
                      <p className="mt-3 font-display text-lg font-semibold text-forest-dark">
                        {clue.german}
                      </p>
                      <p className="mt-1 text-sm text-ink-muted">{clue.english}</p>
                      <p className="mt-2 rounded-xl bg-ivory-100/70 p-3 text-sm text-ink-soft">
                        <span className="font-semibold">{pick({ de: 'Warum wichtig', en: 'Why it matters' })}:</span>{' '}
                        {clue.significance}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setState((previous) => openHint(previous, clue.id))}
                          disabled={level >= 3}
                          className="btn-secondary"
                        >
                          <Lightbulb className="h-4 w-4" aria-hidden="true" />
                          {level === 0
                            ? pick({ de: 'Hinweis geben', en: 'Give me a hint' })
                            : pick({ de: 'Noch ein Hinweis', en: 'One more hint' })}{' '}
                          ({level}/3)
                        </button>
                        {level > 0 && (
                          <p className="text-sm text-ink-soft">
                            {currentHint(clue.hints, level)}
                          </p>
                        )}
                      </div>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="card p-6">
          <h3 className="font-display text-xl font-semibold">{pick({ de: 'Ermittlungsaufgaben', en: 'Investigation tasks' })}</h3>
          {questions.length === 0 && (
            <p className="mt-2 text-sm text-ink-muted">
              {pick({
                de: 'Lies zuerst einen Hinweis — die Aufgaben schalten sich mit den Beweisen frei.',
                en: 'Read a clue first — tasks unlock as the evidence comes in.',
              })}
            </p>
          )}
          <ul className="mt-3 space-y-4">
            {questions.map((question) => {
              const answered = state.answeredQuestionIds.includes(question.id);
              return (
                <li key={question.id} className="paper-panel">
                  <p className="font-semibold">{question.prompt}</p>
                  <p className="mt-1 text-sm text-ink-muted">{question.promptEnglish}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {question.options.map((option, index) => {
                      const isCorrect = index === question.correctAnswer;
                      const show = answered;
                      return (
                        <span
                          key={option}
                          className={`chip border ${
                            show && isCorrect
                              ? 'border-forest/40 bg-forest/10 text-forest-dark'
                              : 'border-ink/12 bg-white text-ink-soft'
                          }`}
                        >
                          {option}
                        </span>
                      );
                    })}
                  </div>
                  {answered ? (
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                      <span className="font-semibold">{pick({ de: 'Erklärung', en: 'Explanation' })}:</span>{' '}
                      {question.explanation}
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setState((previous) => answerQuestion(previous, question.id))}
                      className="btn-secondary mt-3"
                    >
                      {pick({ de: 'Erklärung anzeigen', en: 'Show the explanation' })}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="card p-6">
          <h3 className="font-display text-xl font-semibold">{pick({ de: 'Deine Schlussfolgerung', en: 'Your deduction' })}</h3>
          {!unlocked && (
            <p className="mt-2 text-sm text-ink-muted">
              {pick({
                de: 'Finde zuerst alle Hinweise, dann kannst du den Fall abschließen.',
                en: 'Find every clue first, then you can close the case.',
              })}
            </p>
          )}
          {unlocked && (
            <>
              <p className="mt-2 font-semibold">{caseData.deduction.prompt}</p>
              <p className="mt-1 text-sm text-ink-muted">{caseData.deduction.promptEnglish}</p>
              <div className="mt-3 space-y-2">
                {caseData.deduction.options.map((option, index) => (
                  <button
                    key={option}
                    type="button"
                    disabled={state.solved}
                    onClick={() => setDeductionChoice(index)}
                    aria-pressed={deductionChoice === index}
                    className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm ${
                      deductionChoice === index
                        ? 'border-forest bg-forest/10'
                        : 'border-ink/12 bg-white hover:border-saffron'
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        deductionChoice === index ? 'border-forest bg-forest' : 'border-ink/25'
                      }`}
                      aria-hidden="true"
                    />
                    {option}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={checkDeduction}
                disabled={deductionChoice === null}
                className="btn-primary mt-4"
              >
                {pick({ de: 'Fall abschließen', en: 'Close the case' })}
              </button>
            </>
          )}

          {deductionChecked && (
            <div
              className={`mt-4 rounded-xl border p-4 ${
                state.solved ? 'border-forest/30 bg-forest/5' : 'border-clay/30 bg-clay/5'
              }`}
              role="status"
            >
              <p className="font-semibold">
                {state.solved
                  ? pick({ de: 'Fall gelöst!', en: 'Case solved!' })
                  : pick({ de: 'Das ist es noch nicht — lies die Erklärung und versuch es erneut.', en: 'Not yet — read the explanation and try again.' })}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{caseData.deduction.explanation}</p>
              {!state.solved && (
                <button
                  type="button"
                  onClick={() => {
                    setDeductionChecked(false);
                    setDeductionChoice(null);
                  }}
                  className="btn-secondary mt-3"
                >
                  {pick({ de: 'Nochmal versuchen', en: 'Try again' })}
                </button>
              )}
            </div>
          )}
        </section>
      </div>

      <aside className="space-y-4">
        <section className="card p-5">
          <p className="label-eyebrow">{pick({ de: 'Ermittlungsstand', en: 'Investigation progress' })}</p>
          <p className="mt-2 text-sm text-ink-soft">
            {progressInfo.value} / {progressInfo.total}
          </p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-ink/10">
            <div
              className="h-full rounded-full bg-forest transition-all"
              style={{ width: `${(progressInfo.value / progressInfo.total) * 100}%` }}
            />
          </div>
          <ul className="mt-3 space-y-1 text-xs text-ink-muted">
            <li>{pick({ de: 'Beweise', en: 'Evidence' })}: {state.discoveredClueIds.length}/{caseData.clues.length}</li>
            <li>{pick({ de: 'Aufgaben', en: 'Tasks' })}: {state.answeredQuestionIds.length}/{caseData.questions.length}</li>
            <li>{pick({ de: 'Hinweise benutzt', en: 'Hints used' })}: {totalHintsUsed(state)}</li>
            <li>{pick({ de: 'Versuch', en: 'Attempts' })}: {state.deductionAttempts}</li>
          </ul>
        </section>

        <section className="card p-5">
          <p className="label-eyebrow">{pick({ de: 'Beweisbrett', en: 'Evidence board' })}</p>
          <ul className="mt-2 space-y-2 text-sm">
            {caseData.clues.map((clue) => {
              const found = state.discoveredClueIds.includes(clue.id);
              return (
                <li key={clue.id} className={found ? 'text-ink-soft' : 'text-ink-muted'}>
                  {found ? '📌' : '▫️'} {found ? clue.source : pick({ de: 'noch unbekannt', en: 'still unknown' })}
                  {found && (
                    <button
                      type="button"
                      onClick={() => setOpenClueId(clue.id)}
                      className="ml-1 text-xs text-saffron-dark underline"
                    >
                      {pick({ de: 'ansehen', en: 'view' })}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="card p-5">
          <p className="label-eyebrow">{pick({ de: 'Geübter Wortschatz', en: 'Vocabulary practised' })}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {discoveredVocab.length === 0 && (
              <span className="text-sm text-ink-muted">{pick({ de: 'Noch nichts.', en: 'Nothing yet.' })}</span>
            )}
            {discoveredVocab.map((entry) => (
              <Link
                key={entry.id}
                to={`/vocabulary?q=${encodeURIComponent(entry.germanWord)}`}
                className="chip bg-forest/10 text-forest-dark"
              >
                {entry.germanWord}
              </Link>
            ))}
          </div>
        </section>

        <section className="card p-5">
          <p className="label-eyebrow">{pick({ de: 'Lernziele des Falls', en: 'Case learning objectives' })}</p>
          <ul className="mt-2 space-y-1 text-sm text-ink-soft">
            {caseData.readingObjectives.map((objective) => (
              <li key={objective}>• {objective}</li>
            ))}
          </ul>
          {getLessonById(`lesson-${recommendedLessonCategory}`) && (
            <Link to={`/learn/${recommendedLessonCategory}`} className="btn-secondary mt-3">
              {pick({ de: 'Passende Lektion', en: 'Matching lesson' })}
            </Link>
          )}
        </section>

        <button type="button" onClick={onBack} className="btn-secondary">
          {pick({ de: 'Zur Fallliste', en: 'Back to the case list' })}
        </button>
      </aside>
    </div>
  );
}
