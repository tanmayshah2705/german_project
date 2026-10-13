import type { Activity } from '../../types';

export const festivalsActivities: Activity[] = [
  {
    id: 'act-festivals-1',
    category: 'festivals',
    type: 'situation',
    title: { de: 'Zur Weihnachtsfeier eingeladen', en: 'Invited to a Christmas party' },
    instructions: {
      de: 'Deine Kollegin lädt dich zur Weihnachtsfeier ein. Was sagst du?',
      en: 'Your colleague invites you to a Christmas party. What do you say?',
    },
    content: {
      kind: 'situation',
      scenario: {
        de: 'Im Büro. Deine Kollegin fragt: „Hast du am Freitag Zeit? Wir feiern Weihnachten im Team.“',
        en: 'In the office. Your colleague asks: “Are you free on Friday? We are celebrating Christmas as a team.”',
      },
      prompt: 'Welche Antworten sind höflich und passend?',
      options: [
        {
          text: 'Ja, gerne! Vielen Dank für die Einladung.',
          appropriate: true,
          feedback: 'Richtig! Zustimmung plus Dank — die beste Antwort.',
        },
        {
          text: 'Nein, ich habe keine Lust.',
          appropriate: false,
          feedback: 'Nein — direkt und unhöflich. Besser: „Leider kann ich nicht, aber danke für die Einladung!“',
        },
        {
          text: 'Leider kann ich nicht. Das tut mir leid!',
          appropriate: true,
          feedback: 'Richtig! „Leider“ plus Entschuldigung ist die höfliche Absage.',
        },
        {
          text: 'Kann ich einen Freund mitbringen?',
          appropriate: true,
          feedback: 'Richtig! Nachfragen ist erlaubt — höflich mit Bitte formuliert.',
        },
        {
          text: 'Warum feiert ihr Weihnachten? Das ist doch nicht euer Fest.',
          appropriate: false,
          feedback: 'Nein — missverständlich und unhöflich. Interesse zeigt man anders: „Erzähl mir mehr über eure Tradition!“',
        },
      ],
    },
    explanation: {
      de: 'Einladungen in Deutschland: Zustimmung mit Dank, Absage mit „Leider“ und Entschuldigung. Nachfragen ist willkommen.',
      en: 'Invitations in Germany: accept with thanks, decline with “Leider” and an apology. Asking questions is welcome.',
    },
  },
  {
    id: 'act-festivals-2',
    category: 'festivals',
    type: 'matching',
    title: { de: 'Feste und Bräuche', en: 'Festivals and customs' },
    instructions: {
      de: 'Ordne jedem deutschen Festbegriff die richtige Bedeutung zu.',
      en: 'Match each German festival term with the correct meaning.',
    },
    content: {
      kind: 'matching',
      pairs: [
        { german: 'das Feuerwerk', english: 'the fireworks' },
        { german: 'die Kerze', english: 'the candle' },
        { german: 'der Brauch', english: 'the custom' },
        { german: 'die Einladung', english: 'the invitation' },
        { german: 'das Lagerfeuer', english: 'the bonfire' },
      ],
    },
    explanation: {
      de: 'Diese Wörter tauchen bei allen deutschen Festen auf — von Weihnachten bis Silvester.',
      en: 'These words appear at all German festivals — from Christmas to New Year’s Eve.',
    },
  },
  {
    id: 'act-festivals-3',
    category: 'festivals',
    type: 'sentenceCompletion',
    title: { de: 'Satzbau: Feste', en: 'Sentence building: festivals' },
    instructions: {
      de: 'Vervollständige den Satz mit der richtigen Wortform.',
      en: 'Complete the sentence with the correct word form.',
    },
    content: {
      kind: 'sentenceCompletion',
      sentence: 'Zu Silvester gibt es ein großes ________.',
      acceptedAnswers: ['Feuerwerk', 'feuerwerk', 'das Feuerwerk'],
    },
    explanation: {
      de: '„Das Feuerwerk“ — neutrum mit Artikel. Im Plural: „die Feuerwerke“.',
      en: '“Das Feuerwerk” — neuter with article. Plural: “die Feuerwerke”.',
    },
  },
];
