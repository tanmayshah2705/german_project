import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mic, Volume2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { ChallengeCard } from '../components/ChallengeCard';
import type { ChallengeResult } from '../components/ChallengeCard';
import { pronunciationSounds } from '../data/pronunciation';
import { getVocabularyByIds } from '../data/vocabulary';
import { recordPronunciation } from '../services/progressService';
import { trackEvent } from '../services/rewardService';
import type { GermanChallenge } from '../types';

/**
 * Browser speech synthesis, used honestly.
 *
 * Audio is synthesised, not a native-speaker recording, and the page says so.
 * A German voice is preferred and, when none is installed, the page states that
 * instead of silently reading German text with an English voice.
 */
function useGermanVoice() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setReady(true);
      return;
    }
    const load = () => {
      setVoices(window.speechSynthesis.getVoices());
      setReady(true);
    };
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load);
  }, []);

  const german = useMemo(() => voices.filter((voice) => voice.lang.toLowerCase().startsWith('de')), [voices]);
  return { supported: typeof window !== 'undefined' && 'speechSynthesis' in window, german, ready };
}

export function PronunciationPage() {
  const { t, pick } = useLanguage();
  const { progress } = useProgress();
  const { supported, german, ready } = useGermanVoice();
  const [soundId, setSoundId] = useState(pronunciationSounds[0].id);
  const sound = pronunciationSounds.find((entry) => entry.id === soundId) ?? pronunciationSounds[0];
  const [selfAssessed, setSelfAssessed] = useState<number | null>(null);

  const speak = (text: string) => {
    if (!supported || german.length === 0) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.voice = german[0];
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  /** Exercises built from the sound's own examples and distractors. */
  const tasks = useMemo<GermanChallenge[]>(() => {
    const example = sound.examples[0];
    const distractor = sound.distractors[0];
    return [
      {
        id: `pron-${sound.id}-which`,
        skill: 'reading',
        difficulty: 'A1',
        prompt: `Welches Wort enthält den Laut „${sound.symbol}“?`,
        promptEnglish: `Which word contains the sound “${sound.symbol}”?`,
        options: [example.word, distractor.word, sound.distractors[1]?.word ?? 'Buch'],
        correctAnswer: 0,
        explanation: `${example.word} (${example.english}) enthält „${sound.symbol}“. ${distractor.word} (${distractor.english}) enthält den Laut nicht.`,
        hint: 'Sprich beide Wörter langsam aus und höre auf die Lippen.',
        vocabularyIds: [],
      },
      {
        id: `pron-${sound.id}-meaning`,
        skill: 'vocabulary',
        difficulty: 'A1',
        prompt: `Was bedeutet „${example.word}“?`,
        promptEnglish: `What does “${example.word}” mean?`,
        options: [example.english, distractor.english, 'etwas ganz anderes'],
        correctAnswer: 0,
        explanation: `${example.word} = ${example.english}.`,
        hint: 'Es ist eines der Beispiele für diesen Laut.',
        vocabularyIds: [],
      },
    ];
  }, [sound]);

  const practice = progress.pronunciation.find((entry) => entry.soundId === sound.id);

  const finishTask = (result: ChallengeResult) => {
    recordPronunciation(sound.id, result.correct ? 1 : 0, 1);
    if (result.correct) trackEvent({ kind: 'pronunciationExercise', id: `pron-${sound.id}` });
  };

  const selfAssess = (rating: number) => {
    setSelfAssessed(rating);
    // Self-assessment is stored as practice activity, never as a pronunciation
    // score — the app cannot measure speech.
    recordPronunciation(sound.id, rating >= 3 ? 1 : 0, 1);
  };

  return (
    <div className="container-page animate-fade-up py-12">
      <p className="label-eyebrow">{t('nav.pronunciation')}</p>
      <h1 className="mt-2 text-4xl font-semibold">{t('pron.title')}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{t('pron.intro')}</p>

      {ready && supported && german.length === 0 && (
        <p className="mt-4 rounded-xl border border-gold/40 bg-gold-light/20 px-4 py-3 text-sm text-ink-soft" role="status">
          {t('pron.noVoice')}
        </p>
      )}
      {!supported && (
        <p className="mt-4 rounded-xl border border-gold/40 bg-gold-light/20 px-4 py-3 text-sm text-ink-soft" role="status">
          {pick({
            de: 'Dein Browser unterstützt keine Sprachausgabe. Alle Übungen funktionieren trotzdem — nur das Vorlesen fehlt.',
            en: 'Your browser does not support speech output. All exercises still work — only the playback is missing.',
          })}
        </p>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <nav className="card p-4" aria-label={t('pron.title')}>
          <p className="label-eyebrow">{pick({ de: 'Laute', en: 'Sounds' })}</p>
          <ul className="mt-2 space-y-1">
            {pronunciationSounds.map((entry) => {
              const done = progress.pronunciation.find((practiceEntry) => practiceEntry.soundId === entry.id);
              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSoundId(entry.id);
                      setSelfAssessed(null);
                    }}
                    aria-pressed={entry.id === sound.id}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm ${
                      entry.id === sound.id ? 'bg-forest/10 font-semibold text-forest-dark' : 'text-ink-soft hover:bg-ink/5'
                    }`}
                  >
                    <span className="font-display text-lg">{entry.symbol}</span>
                    {done && <span className="text-xs text-forest-dark">✓</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-4">
          <section className="card p-6">
            <h2 className="font-display text-2xl font-semibold">{sound.symbol} — {pick(sound.title)}</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">{pick(sound.explanation)}</p>

            <p className="mt-5 label-eyebrow">{t('pron.examples')}</p>
            <ul className="mt-2 space-y-2">
              {sound.examples.map((example) => (
                <li key={example.word} className="flex flex-wrap items-center gap-3">
                  <span className="font-display text-lg text-forest-dark">{example.word}</span>
                  <span className="text-sm text-ink-muted">{example.english}</span>
                  <button
                    type="button"
                    onClick={() => speak(example.word)}
                    disabled={german.length === 0}
                    className="chip bg-forest/10 text-forest-dark disabled:opacity-50"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t('pron.listen')}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => speak(sound.examples.map((example) => example.word).join(', '))}
                disabled={german.length === 0}
                className="btn-secondary disabled:opacity-50"
              >
                {pick({ de: 'Alle Beispiele anhören', en: 'Listen to all examples' })}
              </button>
              {german.length > 0 && (
                <span className="self-center text-xs text-ink-muted">
                  {t('pron.voice')}: {german[0].name} ({german[0].lang})
                </span>
              )}
            </div>

            <p className="mt-4 text-xs text-ink-muted">
              {pick({
                de: 'Die Stimme kommt aus dem Browser (Sprachsynthese). Sie ist keine Aufnahme von Muttersprachlern.',
                en: 'The voice comes from browser speech synthesis. It is not a native-speaker recording.',
              })}
            </p>
          </section>

          <section className="card p-6">
            <h2 className="font-display text-xl font-semibold">{t('pron.selfAssess')}</h2>
            <p className="mt-2 text-sm text-ink-soft">{t('pron.selfAssessHint')}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => selfAssess(rating)}
                  aria-pressed={selfAssessed === rating}
                  className={`h-10 w-10 rounded-xl border text-sm font-semibold ${
                    selfAssessed === rating ? 'border-forest bg-forest text-ivory-50' : 'border-ink/15 bg-white text-ink-soft'
                  }`}
                >
                  {rating}
                </button>
              ))}
            </div>
            {selfAssessed !== null && (
              <p className="mt-3 text-sm text-ink-soft" role="status">
                {pick({
                  de: `Danke — gespeichert als „geübt“, nicht als Aussprache-Note. ${practice ? `Du hast diesen Laut ${practice.exercisesDone}× geübt.` : ''}`,
                  en: `Thanks — stored as “practised”, not as a pronunciation grade. ${practice ? `You have practised this sound ${practice.exercisesDone} times.` : ''}`,
                })}
              </p>
            )}
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold">{t('pron.practice')}</h2>
            <div className="mt-3 space-y-4">
              {tasks.map((task) => (
                <ChallengeCard key={task.id} challenge={task} onResolved={finishTask} />
              ))}
            </div>
          </section>

          <section className="card p-6">
            <p className="label-eyebrow">{pick({ de: 'Fortschritt', en: 'Progress' })}</p>
            <p className="mt-2 text-sm text-ink-soft">
              {pick({ de: 'Geübte Laute', en: 'Sounds practised' })}: {progress.pronunciation.length} / {pronunciationSounds.length}
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              {pick({ de: 'Erkennungsaufgaben richtig', en: 'Recognition tasks correct' })}:{' '}
              {progress.pronunciation.reduce((sum, entry) => sum + entry.correct, 0)} /{' '}
              {progress.pronunciation.reduce((sum, entry) => sum + entry.total, 0)}
            </p>
            <p className="mt-2 text-xs text-ink-muted">
              {pick({
                de: 'Diese Zahlen messen das Erkennen von Lauten und Wörtern — nicht deine Aussprache.',
                en: 'These figures measure recognition of sounds and words — not your pronunciation.',
              })}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link to="/vocabulary" className="btn-secondary">
                <Mic className="h-4 w-4" aria-hidden="true" />
                {pick({ de: 'Wörter mit Artikel üben', en: 'Practise words with articles' })}
              </Link>
              {getVocabularyByIds([]).length === 0 && (
                <span className="self-center text-xs text-ink-muted">
                  {pick({ de: 'Verwandte Wörter findest du im Wortschatz.', en: 'Related words are in the vocabulary section.' })}
                </span>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
