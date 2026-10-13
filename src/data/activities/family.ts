import type { Activity } from '../../types';

export const familyActivities: Activity[] = [
  {
    id: 'act-family-1',
    category: 'family',
    type: 'situation',
    title: { de: 'Sich vorstellen', en: 'Introducing yourself' },
    instructions: {
      de: 'Du triffst einen deutschen Nachbarn zum ersten Mal. Was ist passend?',
      en: 'You meet a German neighbour for the first time. What is appropriate?',
    },
    content: {
      kind: 'situation',
      scenario: {
        de: 'Im Treppenhaus. Dein Nachbar sagt: „Hallo, ich bin Herr Bauer. Sie sind neu, oder?“',
        en: 'On the staircase. Your neighbour says: “Hallo, ich bin Herr Bauer. You are new, right?”',
      },
      prompt: 'Welche Antworten sind höflich und passend?',
      options: [
        {
          text: 'Hallo, freut mich! Ich bin Priya Sharma.',
          appropriate: true,
          feedback: 'Richtig! Kurz, freundlich, mit Namen.',
        },
        {
          text: 'Ja, ich bin neu. Wie geht es Ihnen?',
          appropriate: true,
          feedback: 'Richtig! „Sie“ beim ersten Treffen mit Nachbarn ist üblich.',
        },
        {
          text: 'Ja, und was geht dich das an?',
          appropriate: false,
          feedback: 'Nein — sehr unhöflich. Nachbarn grüßt man freundlich.',
        },
        {
          text: 'Ich wohne hier mit meiner Familie. Einladung zum Tee!',
          appropriate: true,
          feedback: 'Richtig! Freundlich und offen — so entsteht Nachbarschaft.',
        },
        {
          text: 'Hallo. Tschüss!',
          appropriate: false,
          feedback: 'Zu kurz — ein Gespräch wäre höflicher. „Tschüss“ behält man für Vertraute.',
        },
      ],
    },
    explanation: {
      de: 'Nachbarschaft in Deutschland: mit „Sie“ beginnen, kurz plaudern, „Tschüss“ gibt es erst für Bekannte.',
      en: 'Neighbourhood in Germany: start with “Sie”, chat briefly, “Tschüss” is only for people you know.',
    },
  },
  {
    id: 'act-family-2',
    category: 'family',
    type: 'matching',
    title: { de: 'Familienwörter', en: 'Family words' },
    instructions: {
      de: 'Ordne jedem deutschen Familienwort die richtige Bedeutung zu.',
      en: 'Match each German family word with the correct meaning.',
    },
    content: {
      kind: 'matching',
      pairs: [
        { german: 'die Großeltern', english: 'the grandparents' },
        { german: 'der Bruder', english: 'the brother' },
        { german: 'die Tochter', english: 'the daughter' },
        { german: 'die Verwandten', english: 'the relatives' },
        { german: 'die Hochzeit', english: 'the wedding' },
      ],
    },
    explanation: {
      de: 'Familie ist in beiden Kulturen zentral — mit diesen Wörtern stellst du deine Familie auf Deutsch vor.',
      en: 'Family is central in both cultures — these words let you introduce your family in German.',
    },
  },
  {
    id: 'act-family-3',
    category: 'family',
    type: 'sentenceCompletion',
    title: { de: 'Satzbau: Familie', en: 'Sentence building: family' },
    instructions: {
      de: 'Vervollständige den Satz mit der richtigen Wortform (Plural).',
      en: 'Complete the sentence with the correct word form (plural).',
    },
    content: {
      kind: 'sentenceCompletion',
      sentence: 'Meine __________ wohnen in Chennai. (Eltern)',
      acceptedAnswers: ['Eltern', 'eltern'],
    },
    explanation: {
      de: '„Eltern“ ist immer Plural — es gibt keinen Singular. Deshalb immer „meine Eltern sind/wohnen …“.',
      en: '“Eltern” is always plural — there is no singular. Hence always “meine Eltern sind/wohnen …”.',
    },
  },
];
