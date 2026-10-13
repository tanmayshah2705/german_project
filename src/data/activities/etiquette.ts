import type { Activity } from '../../types';

export const etiquetteActivities: Activity[] = [
  {
    id: 'act-etiquette-1',
    category: 'etiquette',
    type: 'situation',
    title: { de: 'Bei den Nachbarn', en: 'With the neighbours' },
    instructions: {
      de: 'Du triffst deine deutsche Nachbarin im Treppenhaus. Was ist höflich?',
      en: 'You meet your German neighbour on the staircase. What is polite?',
    },
    content: {
      kind: 'situation',
      scenario: {
        de: 'Die Nachbarin kommt aus ihrer Wohnung. Sie sieht dich und lächelt.',
        en: 'Your neighbour comes out of her flat. She sees you and smiles.',
      },
      prompt: 'Welche Sätze sind höflich und passend?',
      options: [
        {
          text: 'Guten Morgen! Wie geht es Ihnen?',
          appropriate: true,
          feedback: 'Richtig! Standardgruß mit „Sie“ und Nachfrage.',
        },
        {
          text: 'Hallo, schönes Wetter heute, oder?',
          appropriate: true,
          feedback: 'Richtig! Das Wetter ist der klassische Small Talk in Deutschland.',
        },
        {
          text: 'Hey, lange nicht gesehen! Wie war dein Urlaub?',
          appropriate: true,
          feedback: 'Richtig — aber nur, wenn du die Nachbarin schon gut kennst („du“).',
        },
        {
          text: 'Was ist in deiner Wohnung für ein Lärm? Das war gestern wieder!',
          appropriate: false,
          feedback: 'Zu direkt. Besser: „Entschuldigung, könnten Sie nachts etwas leiser sein?“',
        },
        {
          text: 'Ich habe hier einen Kuchen für dich gebacken.',
          appropriate: true,
          feedback: 'Richtig! Ein Geschenk für neue Nachbarn ist ein schöner Brauch.',
        },
      ],
    },
    explanation: {
      de: 'Nachbarschaft in Deutschland: kurz grüßen, über das Wetter reden, Probleme höflich ansprechen — mit Bitte, nicht mit Vorwurf.',
      en: 'German neighbourhoods: greet briefly, talk about the weather, raise problems politely — with a request, not an accusation.',
    },
  },
  {
    id: 'act-etiquette-2',
    category: 'etiquette',
    type: 'matching',
    title: { de: 'Höflichkeitswörter', en: 'Politeness words' },
    instructions: {
      de: 'Ordne jedem deutschen Wort die richtige Bedeutung zu.',
      en: 'Match each German word with the correct meaning.',
    },
    content: {
      kind: 'matching',
      pairs: [
        { german: 'die Begrüßung', english: 'the greeting' },
        { german: 'der Handschlag', english: 'the handshake' },
        { german: 'die Entschuldigung', english: 'the apology' },
        { german: 'die Höflichkeit', english: 'the politeness' },
        { german: 'die Meinung', english: 'the opinion' },
      ],
    },
    explanation: {
      de: 'Höflichkeit ist in Deutschland allgegenwärtig: „bitte“ und „danke“ begleiten jeden Tag.',
      en: 'Politeness is everywhere in Germany: “bitte” and “danke” accompany every day.',
    },
  },
  {
    id: 'act-etiquette-3',
    category: 'etiquette',
    type: 'sentenceCompletion',
    title: { de: 'Satzbau: Höflichkeit', en: 'Sentence building: politeness' },
    instructions: {
      de: 'Vervollständige den höflichen Satz.',
      en: 'Complete the polite sentence.',
    },
    content: {
      kind: 'sentenceCompletion',
      sentence: '___________, können Sie mir bitte helfen? (Excuse me)',
      acceptedAnswers: ['Entschuldigung', 'entschuldigung', 'entschuldige', 'Sorry', 'sorry'],
    },
    explanation: {
      de: '„Entschuldigung“ bedeutet „sorry“ und „excuse me“ — der Kontext entscheidet. „Entschuldige“ (du) ist die lockere Variante.',
      en: '“Entschuldigung” means both “sorry” and “excuse me” — context decides. “Entschuldige” (du) is the casual variant.',
    },
  },
  {
    id: 'act-etiquette-4',
    category: 'etiquette',
    type: 'situation',
    title: { de: 'Im Supermarkt', en: 'At the supermarket' },
    instructions: {
      de: 'Du bist an der Kasse. Was ist höflich?',
      en: 'You are at the checkout. What is polite?',
    },
    content: {
      kind: 'situation',
      scenario: {
        de: 'An der Kasse. Die Kassiererin fragt: „Alles klar?“',
        en: 'At the checkout. The cashier asks: “Alles klar?”',
      },
      prompt: 'Welche Antworten sind üblich und höflich?',
      options: [
        {
          text: 'Ja, danke. Ebenso!',
          appropriate: true,
          feedback: 'Richtig! „Ebenso“ (likewise) ist die typische Antwort auf „Ebenfalls“.',
        },
        {
          text: 'Danke, Ihnen auch einen schönen Tag!',
          appropriate: true,
          feedback: 'Richtig! Freundlich und verbreitet.',
        },
        {
          text: 'Gib mir die Quittung!',
          appropriate: false,
          feedback: 'Unhöflich. Besser: „Die Quittung, bitte.“',
        },
        {
          text: 'Was bedeutet „Alles klar“ eigentlich?',
          appropriate: true,
          feedback: 'Richtig — als Frage ist das eine gute Sprachübung!',
        },
        {
          text: 'Ich brauche nichts. Tschüss!',
          appropriate: false,
          feedback: 'Kalt. Besser kurz grüßen: „Tschüss, danke!“',
        },
      ],
    },
    explanation: {
      de: 'Kassen-Grußkultur: Auf „Ebenfalls!“ antwortet man mit „Ebenso!“ — das ist gelebte Höflichkeit.',
      en: 'Checkout culture: answer “Ebenfalls!” with “Ebenso!” — that is politeness in practice.',
    },
  },
];
