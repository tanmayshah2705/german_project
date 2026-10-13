import type { Activity } from '../../types';

export const everydayActivities: Activity[] = [
  {
    id: 'act-everyday-1',
    category: 'everyday',
    type: 'situation',
    title: { de: 'Im Supermarkt', en: 'At the supermarket' },
    instructions: {
      de: 'Du kaufst in einem deutschen Supermarkt ein. Was ist höflich?',
      en: 'You are shopping in a German supermarket. What is polite?',
    },
    content: {
      kind: 'situation',
      scenario: {
        de: 'An der Kasse. Du hast viele Sachen. Die Kassiererin lächelt dich an.',
        en: 'At the checkout. You have many items. The cashier smiles at you.',
      },
      prompt: 'Welche Sätze sind höflich und passend?',
      options: [
        {
          text: 'Guten Tag! Ich hätte gern eine Tüte, bitte.',
          appropriate: true,
          feedback: 'Richtig! „Ich hätte gern“ ist die höfliche Bestellformel.',
        },
        {
          text: 'Kartenzahlung, bitte.',
          appropriate: true,
          feedback: 'Richtig! Kurz und üblich an der Kasse.',
        },
        {
          text: 'Gib mir die Sachen sofort!',
          appropriate: false,
          feedback: 'Unhöflich! Besser: „Können Sie mir bitte helfen?“',
        },
        {
          text: 'Danke, schönen Tag noch!',
          appropriate: true,
          feedback: 'Richtig! Der klassische Abschied an der Kasse.',
        },
        {
          text: 'Entschuldigung, ich habe vergessen, zu zahlen.',
          appropriate: true,
          feedback: 'Richtig — ehrlich und mit „Entschuldigung“ höflich formuliert.',
        },
      ],
    },
    explanation: {
      de: 'Supermarkt-Etikette: „Guten Tag“, „Ich hätte gern“, „Danke, schönen Tag noch!“ — kurz, freundlich, höflich.',
      en: 'Supermarket etiquette: “Guten Tag”, “Ich hätte gern”, “Danke, schönen Tag noch!” — short, friendly, polite.',
    },
  },
  {
    id: 'act-everyday-2',
    category: 'everyday',
    type: 'matching',
    title: { de: 'Alltagswörter', en: 'Everyday words' },
    instructions: {
      de: 'Ordne jedem deutschen Alltagswort die richtige Bedeutung zu.',
      en: 'Match each German everyday word with the correct meaning.',
    },
    content: {
      kind: 'matching',
      pairs: [
        { german: 'die Straße', english: 'the street' },
        { german: 'der Markt', english: 'the market' },
        { german: 'der Verkehr', english: 'the traffic' },
        { german: 'die Wohnung', english: 'the flat' },
        { german: 'der Termin', english: 'the appointment' },
      ],
    },
    explanation: {
      de: 'Mit diesen Wörtern meisterst du den deutschen Alltag — von der Straße bis zur Wohnung.',
      en: 'These words master German everyday life — from the street to the flat.',
    },
  },
  {
    id: 'act-everyday-3',
    category: 'everyday',
    type: 'sentenceCompletion',
    title: { de: 'Satzbau: Einkaufen', en: 'Sentence building: shopping' },
    instructions: {
      de: 'Vervollständige den Satz mit der richtigen Wortform.',
      en: 'Complete the sentence with the correct word form.',
    },
    content: {
      kind: 'sentenceCompletion',
      sentence: 'Samstag gehe ich auf den _________. (market)',
      acceptedAnswers: ['Markt', 'markt', 'Wochenmarkt', 'wochenmarkt'],
    },
    explanation: {
      de: '„der Markt“ — maskulin. Mit „auf den“ (Akkusativ, Richtung): „Ich gehe auf den Markt.“',
      en: '“der Markt” — masculine. With “auf den” (accusative, direction): “Ich gehe auf den Markt.”',
    },
  },
];
