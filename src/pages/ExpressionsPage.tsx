import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { ChallengeCard } from '../components/ChallengeCard';
import { Select } from '../components/Select';
import {
  expressionCategories,
  formalityLabels,
  germanExpressions,
} from '../data/expressions';
import { getVocabularyByIds } from '../data/vocabulary';
import type { ExpressionCategory, GermanChallenge } from '../types';

/** One practice task per expression: pick the meaning, or pick the right situation. */
function expressionTasks(category: ExpressionCategory | 'all'): GermanChallenge[] {
  const list =
    category === 'all'
      ? germanExpressions
      : germanExpressions.filter((expression) => expression.category === category);

  return list.slice(0, 6).map((expression) => {
    const wrong = germanExpressions
      .filter((candidate) => candidate.id !== expression.id)
      .slice(0, 2)
      .map((candidate) => candidate.meaning.de);
    const options = [expression.meaning.de, ...wrong];
    return {
      id: `expr-task-${expression.id}`,
      skill: 'vocabulary',
      difficulty: 'A2',
      prompt: `Wann und wie verwendet man „${expression.expression}“?`,
      promptEnglish: 'Choose the meaning and usage that fits.',
      options,
      correctAnswer: 0,
      explanation: `${expression.expression} — ${expression.meaning.de} (${pickFormality(expression.formality)}). ${expression.note.de}`,
      hint: expression.situation.de,
      vocabularyIds: expression.vocabularyIds,
    };
  });
}

function pickFormality(formality: 'informal' | 'neutral' | 'formal'): string {
  return formality === 'formal' ? 'formell' : formality === 'informal' ? 'umgangssprachlich' : 'neutral';
}

export function ExpressionsPage() {
  const { t, pick } = useLanguage();
  const [category, setCategory] = useState<ExpressionCategory | 'all'>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return germanExpressions.filter((expression) => {
      if (category !== 'all' && expression.category !== category) return false;
      if (!needle) return true;
      return (
        expression.expression.toLowerCase().includes(needle) ||
        expression.meaning.de.toLowerCase().includes(needle) ||
        expression.meaning.en.toLowerCase().includes(needle)
      );
    });
  }, [category, search]);

  const tasks = useMemo(() => expressionTasks(category), [category]);

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('nav.expressions')}</p>
      <h1 className="mt-2 text-4xl font-semibold">{pick({ de: 'Redewendungen im Alltag', en: 'Everyday German expressions' })}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
        {pick({
          de: 'Jede Wendung mit Bedeutung, Förmlichkeit, typischer Situation, Beispiel und kultureller Einordnung. Regionale Wendungen sind als regional markiert — nichts wird als „überall in Deutschland“ verkauft.',
          en: 'Every expression with meaning, formality, typical situation, example dialogue and context. Regional expressions are labelled as regional — nothing is sold as “everywhere in Germany”.',
        })}
      </p>

      <div className="mt-6 flex flex-wrap items-end gap-3">
        <label className="min-w-56 flex-1">
          <span className="sr-only">{t('common.search')}</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={pick({ de: 'Wendung suchen …', en: 'Search an expression …' })}
            className="w-full rounded-xl border border-ink/12 bg-white px-4 py-2.5 text-sm focus:border-saffron focus:outline-none"
          />
        </label>
        <Select
          controlId="expr-category"
          label={pick({ de: 'Kategorie', en: 'Category' })}
          hideLabel
          value={category}
          onChange={(next) => setCategory(next as ExpressionCategory | 'all')}
          options={[
            { value: 'all', label: pick({ de: 'Alle Kategorien', en: 'All categories' }) },
            ...expressionCategories.map((entry) => ({ value: entry.id, label: pick(entry.label) })),
          ]}
        />
      </div>

      {filtered.length === 0 && <p className="mt-8 text-ink-soft">{t('search.empty')}</p>}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {filtered.map((expression) => (
          <article key={expression.id} className="card p-5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-xl font-semibold text-forest-dark">{expression.expression}</h2>
              <span className="chip bg-ink/5 text-ink-soft">{pick(formalityLabels[expression.formality])}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{pick(expression.meaning)}</p>
            <p className="mt-2 text-sm text-ink-muted">
              <span className="font-semibold">{t('common.situation')}:</span> {pick(expression.situation)}
            </p>

            <div className="mt-3 rounded-xl bg-ivory-100/70 p-4 text-sm">
              {expression.dialogue.map((line) => (
                <p key={`${expression.id}-${line.speaker}-${line.line}`} className="text-ink-soft">
                  <span className="font-semibold">{line.speaker}:</span> {line.line}
                </p>
              ))}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{pick(expression.note)}</p>

            {expression.alternative && (
              <p className="mt-2 text-sm text-ink-muted">
                <span className="font-semibold">{pick({ de: 'Alternative', en: 'Alternative' })}:</span>{' '}
                „{expression.alternative.expression}“ — {pick(expression.alternative.note)}
              </p>
            )}

            {getVocabularyByIds(expression.vocabularyIds).length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {getVocabularyByIds(expression.vocabularyIds).map((entry) => (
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
          </article>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">{pick({ de: 'Übung', en: 'Practice' })}</h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft">
          {pick({
            de: 'Wähle die Bedeutung und die passende Verwendung. Umgangssprachliche und regionale Wendungen werden ausdrücklich als solche erklärt.',
            en: 'Choose the meaning and the fitting usage. Informal and regional expressions are explicitly explained as such.',
          })}
        </p>
        <div className="mt-4 space-y-4">
          {tasks.map((task) => (
            <ChallengeCard key={task.id} challenge={task} />
          ))}
        </div>
      </section>
    </div>
  );
}
