import type { Lesson } from '../../types';

export const workLesson: Lesson = {
  id: 'lesson-work',
  category: 'work',
  title: { de: 'Lektion 5: Arbeiten in Deutschland', en: 'Lesson 5: Working in Germany' },
  summary: {
    de: 'Vom Büroalltag zu Terminen und Pausen — wie du über Arbeit auf Deutsch sprichst.',
    en: 'From office life to appointments and breaks — how to talk about work in German.',
  },
  difficulty: 'A2',
  steps: [
    {
      kind: 'discover',
      heading: { de: 'Entdecken: Ein Tag im Büro', en: 'Discover: a day in the office' },
      body: {
        de: 'Der deutsche Arbeitstag beginnt oft um 8 oder 9 Uhr. Viele Unternehmen haben „Gleitzeit“ — man kann selbst entscheiden, wann man anfängt, solange die Kernarbeitszeit erfüllt ist. Um 12 Uhr ist Mittagspause, oft in der Kantine. Feierabend ist meist um 17 oder 18 Uhr — danach gehört die Zeit dir.',
        en: 'The German working day often starts at 8 or 9. Many companies have “Gleitzeit” (flextime) — you decide when to start, as long as core hours are covered. At 12 it is lunch break, often in the canteen. The day usually ends at 5 or 6 — afterwards the time is yours.',
      },
    },
    {
      kind: 'understand',
      heading: { de: 'Verstehen: Urlaub und Feiertage', en: 'Understand: holiday and public holidays' },
      body: {
        de: 'In Deutschland hat man Anspruch auf mindestens 20 Urlaubstage im Jahr — dazu kommen 9 bis 13 je nach Bundesstaat gesetzliche Feiertage. Urlaub plant man früh: In manchen Teams muss man ihn ein halbes Jahr im Voraus abstimmen. In Indien sind es oft 15 bis 20 Urlaubstage plus 14 bis 20 Feiertage je nach Staat.',
        en: 'In Germany you are entitled to at least 20 holiday days a year — plus 9 to 13 public holidays depending on the federal state. Holiday is planned early: in some teams you must arrange it half a year ahead. In India it is often 15 to 20 holiday days plus 14 to 20 public holidays depending on the state.',
      },
    },
    {
      kind: 'compare',
      heading: { de: 'Vergleichen: Arbeit und Alltag', en: 'Compare: work and everyday life' },
      body: {
        de: 'Parallelen: In beiden Ländern gibt es Telearbeit („Homeoffice“) und IT-Büros mit internationalen Teams. Unterschiede: In Deutschland ist die Mittagspause oft kurz und die Anrede höflich („Sie“). In Indien sind Familienfeste wie Diwali mit Bonuszahlungen verbunden, in Deutschland oft das 13. Monatsgehalt vor Weihnachten.',
        en: 'Parallels: both countries have remote work (“Homeoffice”) and IT offices with international teams. Differences: in Germany the lunch break is often short and the address polite (“Sie”). In India family festivals like Diwali come with bonus payments, in Germany often a 13th salary before Christmas.',
      },
    },
    {
      kind: 'learnGerman',
      heading: { de: 'Deutsch lernen: Über Arbeit sprechen', en: 'Learn German: talking about work' },
      body: {
        de: 'Wörter: die Arbeit, der Beruf, die Firma, der Kollege, die Besprechung, die Arbeitszeit. Sätze: „Ich arbeite als Ingenieur/in“, „Die Besprechung dauert eine Stunde“, „Ich habe Urlaub“. Wichtig: „Was machst du beruflich?“ ist die gängige Frage — höflicher als „Wie viel verdienst du?“',
        en: 'Words: die Arbeit, der Beruf, die Firma, der Kollege, die Besprechung, die Arbeitszeit. Sentences: “Ich arbeite als Ingenieur/in”, “Die Besprechung dauert eine Stunde”, “Ich habe Urlaub”. Important: “Was machst du beruflich?” is the common question — politer than “How much do you earn?”',
      },
    },
    {
      kind: 'practice',
      heading: { de: 'Üben: Arbeitswelt verstehen', en: 'Practise: working world' },
      body: {
        de: 'Im Quiz lernst du typische deutsche Arbeitsbegriffe. In der Aktivität „Arbeitsbesprechung“ übst du höfliche Formulierungen für ein Meeting.',
        en: 'In the quiz you learn typical German work terms. In the activity “Meeting” you practise polite phrases for a meeting.',
      },
    },
    {
      kind: 'complete',
      heading: { de: 'Abschließen: Beruflich sicher sprechen', en: 'Complete: speaking confidently about work' },
      body: {
        de: 'Du beschreibst jetzt deine Arbeit auf Deutsch und kennst die wichtigsten Regeln der deutschen Arbeitskultur. Perfekt für Praktika und Bewerbungen!',
        en: 'You can now describe your work in German and know the key rules of German work culture. Perfect for internships and applications!',
      },
    },
  ],
  relatedVocabularyIds: ['vocab-work-01', 'vocab-work-02', 'vocab-work-05', 'vocab-work-06'],
  relatedQuizIds: ['quiz-work'],
  relatedActivityIds: ['act-work-1', 'act-work-2'],
};
