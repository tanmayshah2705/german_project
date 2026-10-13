import type { Activity } from '../../types';

export const workActivities: Activity[] = [
  {
    id: 'act-work-1',
    category: 'work',
    type: 'situation',
    title: { de: 'Im Meeting', en: 'In the meeting' },
    instructions: {
      de: 'Du bist in einem deutschen Meeting. Was ist höflich?',
      en: 'You are in a German meeting. What is polite?',
    },
    content: {
      kind: 'situation',
      scenario: {
        de: 'Ein Team-Meeting. Deine Kollegin präsentiert. Du hast eine andere Meinung.',
        en: 'A team meeting. Your colleague is presenting. You have a different opinion.',
      },
      prompt: 'Welche Sätze sind höflich und passend?',
      options: [
        {
          text: 'Meiner Meinung nach sollten wir das anders machen.',
          appropriate: true,
          feedback: 'Richtig! „Meiner Meinung nach“ leitet Kritik höflich ein.',
        },
        {
          text: 'Könnte man nicht auch …? Was hältst du davon?',
          appropriate: true,
          feedback: 'Richtig! Als Frage formuliert wirkt Kritik kooperativ.',
        },
        {
          text: 'Das ist falsch. So geht das nicht.',
          appropriate: false,
          feedback: 'Nein — zu direkt. Besser als Frage formulieren.',
        },
        {
          text: 'Können wir kurz innehalten? Ich habe eine Frage.',
          appropriate: true,
          feedback: 'Richtig! Unterbrechen mit Bitte ist im Meeting üblich.',
        },
        {
          text: 'Ich verstehe gar nichts. Erklär das bitte nochmal.',
          appropriate: true,
          feedback: 'Richtig! Nachfragen ist erwünscht — nur höflich formuliert.',
        },
      ],
    },
    explanation: {
      de: 'Im deutschen Meeting: Kritik als Frage oder mit „Meiner Meinung nach“ — direkte Widersprüche wirken unhöflich.',
      en: 'In German meetings: frame criticism as a question or with “Meiner Meinung nach” — direct contradiction seems impolite.',
    },
  },
  {
    id: 'act-work-2',
    category: 'work',
    type: 'matching',
    title: { de: 'Arbeitswörter', en: 'Work words' },
    instructions: {
      de: 'Ordne jedem deutschen Arbeitswort die richtige Bedeutung zu.',
      en: 'Match each German work word with the correct meaning.',
    },
    content: {
      kind: 'matching',
      pairs: [
        { german: 'die Firma', english: 'the company' },
        { german: 'der Kollege', english: 'the colleague' },
        { german: 'die Besprechung', english: 'the meeting' },
        { german: 'die Arbeitszeit', english: 'the working hours' },
        { german: 'die Pause', english: 'the break' },
      ],
    },
    explanation: {
      de: 'Diese Wörter brauchst du für Bewerbungen und den Büroalltag in Deutschland.',
      en: 'These words are needed for applications and office life in Germany.',
    },
  },
  {
    id: 'act-work-3',
    category: 'work',
    type: 'sentenceCompletion',
    title: { de: 'Satzbau: Beruf', en: 'Sentence building: profession' },
    instructions: {
      de: 'Vervollständige den Satz mit dem richtigen Verb.',
      en: 'Complete the sentence with the correct verb.',
    },
    content: {
      kind: 'sentenceCompletion',
      sentence: 'Ich _______ als Krankenpfleger in einem Krankenhaus.',
      acceptedAnswers: ['arbeite', 'bin'],
    },
    explanation: {
      de: '„Ich arbeite als …“ ist die Standardformel für den Beruf. „Ich bin …“ (z. B. „Ich bin Ingenieur“) geht auch.',
      en: '“Ich arbeite als …” is the standard phrase for a profession. “Ich bin …” (e.g. “Ich bin Ingenieur”) also works.',
    },
  },
];
