import type { CulturalComparison } from '../../types';

export const educationComparison: CulturalComparison = {
  id: 'cmp-education',
  category: 'education',
  germanPerspective: {
    heading: { de: 'Deutschland 🇩🇪 — Abitur und Ausbildung', en: 'Germany 🇩🇪 — Abitur and vocational training' },
    points: [
      { de: 'Schule dauert 12–13 Jahre, Abschluss oft mit Abitur.', en: 'School lasts 12–13 years, often finishing with the Abitur.' },
      { de: 'Nach der Schule: duale Ausbildung (Berufsschule + Betrieb) oder Studium.', en: 'After school: dual vocational training (vocational school + company) or university.' },
      { de: 'Studiengebühren sind fast überall null (nur Semesterbeitrag).', en: 'Tuition fees are almost everywhere zero (only a semester contribution).' },
      { de: 'Ganztagsschulen mit Mittagessen und Nachmittagsbetreuung sind verbreitet.', en: 'Full-day schools with lunch and afternoon care are common.' },
      { de: 'Praktika und Nebenjobs während der Schulzeit sind üblich.', en: 'Internships and part-time jobs during school years are common.' },
    ],
  },
  indianPerspective: {
    heading: { de: 'Indien 🇮🇳 — Board Exams und IITs', en: 'India 🇮🇳 — board exams and IITs' },
    points: [
      { de: 'Schule dauert 12 Jahre, entscheidend sind die Board Exams nach der 10. und 12. Klasse.', en: 'School lasts 12 years, the board exams after grades 10 and 12 are decisive.' },
      { de: 'Studienplätze an Top-Universitäten (IIT, AIIMS) sind extrem kompetitiv.', en: 'Study places at top universities (IIT, AIIMS) are extremely competitive.' },
      { de: 'Nachhilfe („Tuition“) ist weit verbreitet — oft zusätzlich zur Schule.', en: 'Tutoring (“tuition”) is widespread — often in addition to school.' },
      { de: 'Englisch ist oft Unterrichtssprache, dazu Hindi und Regionalsprachen.', en: 'English is often the language of instruction, plus Hindi and regional languages.' },
      { de: 'Abschlüsse: Bachelor 3–4 Jahre, Master 2 Jahre — ähnlich wie in Deutschland.', en: 'Degrees: bachelor 3–4 years, master 2 years — similar to Germany.' },
    ],
  },
  similarities: [
    { de: 'Bildung gilt als wichtiger Weg zu einem besseren Leben.', en: 'Education is seen as an important path to a better life.' },
    { de: 'Prüfungen bestimmen den weiteren Weg — in beiden Ländern.', en: 'Exams determine the next step — in both countries.' },
    { de: 'Eltern engagieren sich stark in der Bildung ihrer Kinder.', en: 'Parents are heavily involved in their children’s education.' },
    { de: 'Universitäten bieten Bachelor- und Masterstudiengänge an.', en: 'Universities offer bachelor’s and master’s programmes.' },
  ],
  differences: [
    { de: 'Sprache: Deutschland meist Deutsch, Indien oft Englisch als Unterrichtssprache.', en: 'Language: Germany usually German, India often English as instruction language.' },
    { de: 'Notenveröffentlichung: In Indien teils öffentlich, in Deutschland privat.', en: 'Grade publication: in India sometimes public, in Germany private.' },
    { de: 'Ausbildung: Deutschland hat das duale System, Indien meist reines Studium.', en: 'Vocational training: Germany has the dual system, India mostly pure university study.' },
    { de: 'Kosten: Studium in Deutschland fast gratis, in Indien stark nach Institution gestreut.', en: 'Cost: university in Germany nearly free, in India widely varying by institution.' },
  ],
  observations: [
    {
      title: { de: 'Das duale System', en: 'The dual system' },
      detail: {
        de: 'Deutschlands duale Ausbildung verbindet Betrieb und Berufsschule — ein Modell, das viele Länder beneiden.',
        en: 'Germany’s dual training combines company and vocational school — a model many countries admire.',
      },
    },
    {
      title: { de: 'IITs und Selektion', en: 'IITs and selection' },
      detail: {
        de: 'Die IIT-Aufnahmeprüfung gehört zu den selektivsten der Welt — mit Millionen Bewerbern.',
        en: 'The IIT entrance exam is among the most selective in the world — with millions of applicants.',
      },
    },
    {
      title: { de: 'Sprachen von Anfang an', en: 'Languages from the start' },
      detail: {
        de: 'Indische Schüler lernen oft zwei bis drei Sprachen — in Deutschland meist Englisch ab der 5. Klasse.',
        en: 'Indian pupils often learn two to three languages — in Germany usually English from grade 5.',
      },
    },
  ],
  vocabularyIds: ['vocab-education-01', 'vocab-education-03', 'vocab-education-06', 'vocab-education-09'],
};
