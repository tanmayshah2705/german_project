import type { Activity } from '../../types';

export const foodActivities: Activity[] = [
  {
    id: 'act-food-1',
    category: 'food',
    type: 'situation',
    title: { de: 'Im Restaurant', en: 'At the restaurant' },
    instructions: {
      de: 'Du bist in einem Restaurant in Berlin. Welche Sätze sind höflich?',
      en: 'You are in a restaurant in Berlin. Which sentences are polite?',
    },
    content: {
      kind: 'situation',
      scenario: {
        de: 'Ein deutsches Restaurant am Abend. Der Kellner kommt zu dir.',
        en: 'A German restaurant in the evening. The waiter comes to you.',
      },
      prompt: 'Welche Sätze sind höflich und passend?',
      options: [
        {
          text: 'Die Rechnung, bitte.',
          appropriate: true,
          feedback: 'Richtig! Das ist die Standardformel für die Rechnung.',
        },
        {
          text: 'Können Sie mir das Menü erklären?',
          appropriate: true,
          feedback: 'Richtig! Höflich mit „Sie“ und Bitte.',
        },
        {
          text: 'Hey, gib mir Essen!',
          appropriate: false,
          feedback: 'Nein — zu direkt und unhöflich. Besser: „Ich hätte gern …“',
        },
        {
          text: 'Entschuldigung, was können Sie empfehlen?',
          appropriate: true,
          feedback: 'Richtig! Eine klassische höfliche Frage im Restaurant.',
        },
        {
          text: 'Das Essen ist schlecht!',
          appropriate: false,
          feedback: 'Nein — direkt kritisieren gilt als unhöflich. Besser: „Entschuldigung, das schmeckt nicht ganz so, wie ich dachte.“',
        },
      ],
    },
    explanation: {
      de: 'Höflichkeit im Restaurant: „Ich hätte gern …“, „Die Rechnung, bitte“, „Können Sie empfehlen?“ — mit „Sie“ und Bitte-Formeln.',
      en: 'Politeness in restaurants: “Ich hätte gern …”, “Die Rechnung, bitte”, “Können Sie empfehlen?” — with “Sie” and please-formulas.',
    },
  },
  {
    id: 'act-food-2',
    category: 'food',
    type: 'matching',
    title: { de: 'Wörter zuordnen: Essen', en: 'Matching: food words' },
    instructions: {
      de: 'Ordne jedem deutschen Wort die richtige englische Bedeutung zu.',
      en: 'Match each German word with the correct English meaning.',
    },
    content: {
      kind: 'matching',
      pairs: [
        { german: 'der Hunger', english: 'the hunger' },
        { german: 'das Gewürz', english: 'the spice' },
        { german: 'die Mahlzeit', english: 'the meal' },
        { german: 'das Brot', english: 'the bread' },
        { german: 'der Geschmack', english: 'the taste' },
      ],
    },
    explanation: {
      de: 'Diese fünf Wörter brauchst du für jedes Gespräch über Essen auf Deutsch.',
      en: 'These five words are needed for every German conversation about food.',
    },
  },
  {
    id: 'act-food-3',
    category: 'food',
    type: 'sentenceCompletion',
    title: { de: 'Satzbau: Essen', en: 'Sentence building: food' },
    instructions: {
      de: 'Vervollständige den deutschen Satz. Du kannst auf Deutsch oder Englisch antworten.',
      en: 'Complete the German sentence. You can answer in German or English.',
    },
    content: {
      kind: 'sentenceCompletion',
      sentence: 'Ich habe ______ und möchte etwas essen.',
      acceptedAnswers: ['hunger', 'Hunger', 'den hunger'],
    },
    explanation: {
      de: '„Ich habe Hunger“ — im Deutschen drückt man Hunger mit „haben“ aus, nicht mit „sein“ wie im Englischen.',
      en: '“Ich habe Hunger” — in German hunger is expressed with “haben”, not “sein” as in English.',
    },
  },
];
