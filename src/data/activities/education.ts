import type { Activity } from '../../types';

export const educationActivities: Activity[] = [
  {
    id: 'act-education-1',
    category: 'education',
    type: 'situation',
    title: { de: 'In der Deutschklasse', en: 'In the German class' },
    instructions: {
      de: 'Du bist in einem Deutschkurs in Deutschland. Was ist höflich im Unterricht?',
      en: 'You are in a German course in Germany. What is polite in class?',
    },
    content: {
      kind: 'situation',
      scenario: {
        de: 'Der Lehrer erklärt Grammatik. Du hast eine Frage.',
        en: 'The teacher is explaining grammar. You have a question.',
      },
      prompt: 'Welche Sätze sind höflich und passend?',
      options: [
        {
          text: 'Entschuldigung, kann ich eine Frage stellen?',
          appropriate: true,
          feedback: 'Richtig! „Entschuldigung“ + Bitte ist die Standardformel.',
        },
        {
          text: 'Das verstehe ich nicht. Können Sie das wiederholen?',
          appropriate: true,
          feedback: 'Richtig! Direkt und trotzdem höflich mit „Sie“.',
        },
        {
          text: 'Langsamer! Ich verstehe gar nichts.',
          appropriate: false,
          feedback: 'Nein — zu direkt. Besser: „Können Sie bitte langsamer sprechen?“',
        },
        {
          text: 'Ich habe eine Frage zur Hausaufgabe.',
          appropriate: true,
          feedback: 'Richtig! Klare, höfliche Formulierung.',
        },
        {
          text: 'Ich bin müde. Können wir Pause machen?',
          appropriate: false,
          feedback: 'Unhöflich gegenüber der Klasse. Besser warten, bis der Lehrer eine Pause anbietet.',
        },
      ],
    },
    explanation: {
      de: 'Im deutschen Unterricht: „Entschuldigung“, „Können Sie …?“ und „Das verstehe ich nicht“ sind höfliche Standardformeln.',
      en: 'In German classes: “Entschuldigung”, “Können Sie …?” and “Das verstehe ich nicht” are polite standard phrases.',
    },
  },
  {
    id: 'act-education-2',
    category: 'education',
    type: 'matching',
    title: { de: 'Bildungswörter', en: 'Education words' },
    instructions: {
      de: 'Ordne jedem deutschen Bildungswort die richtige Bedeutung zu.',
      en: 'Match each German education word with the correct meaning.',
    },
    content: {
      kind: 'matching',
      pairs: [
        { german: 'die Prüfung', english: 'the exam' },
        { german: 'die Bibliothek', english: 'the library' },
        { german: 'der Kurs', english: 'the course' },
        { german: 'die Universität', english: 'the university' },
        { german: 'der Abschluss', english: 'the degree' },
      ],
    },
    explanation: {
      de: 'Mit diesen Wörtern sprichst du über Schule und Studium — im Kurs und in Bewerbungen.',
      en: 'These words let you talk about school and university — in class and in applications.',
    },
  },
  {
    id: 'act-education-3',
    category: 'education',
    type: 'sentenceCompletion',
    title: { de: 'Satzbau: Studium', en: 'Sentence building: studies' },
    instructions: {
      de: 'Vervollständige den Satz mit dem richtigen Verb.',
      en: 'Complete the sentence with the correct verb.',
    },
    content: {
      kind: 'sentenceCompletion',
      sentence: 'Ich _______ Deutsch an der Universität Hyderabad.',
      acceptedAnswers: ['studiere', 'lerne'],
    },
    explanation: {
      de: 'An der Universität „studiert“ man: „Ich studiere Deutsch“. „Lernen“ nutzt man für Schule und Sprachen.',
      en: 'At university you “studieren”: “Ich studiere Deutsch”. “Lernen” is used for school and languages.',
    },
  },
];
