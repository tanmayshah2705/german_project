import type { ChallengeSkill, GermanChallenge } from '../types';

/**
 * Final Cultural Challenge.
 *
 * This is not a trivia quiz about Germany. Every task asks the learner to *do*
 * something with German: understand a notice, complete a dialogue, choose the
 * polite form, interpret a cultural explanation. Skills are reported separately
 * so the result screen can say what to revise.
 *
 * Speaking is deliberately absent: the app cannot evaluate spoken German, so it
 * is not assessed here.
 */

export interface ChallengeStage {
  id: string;
  skill: ChallengeSkill;
  title: { de: string; en: string };
  tasks: GermanChallenge[];
}

export const challengeStages: ChallengeStage[] = [
  {
    id: 'stage-vocabulary',
    skill: 'vocabulary',
    title: { de: 'Wortschatz', en: 'Vocabulary' },
    tasks: [
      {
        id: 'fc-vocab-1',
        skill: 'vocabulary',
        difficulty: 'A1',
        prompt: 'Was bedeutet „die Einladung“?',
        promptEnglish: 'What does “die Einladung” mean?',
        options: ['invitation', 'explanation', 'departure'],
        correctAnswer: 0,
        explanation:
          'die Einladung = invitation, von „einladen“ (to invite). „einladen“ hat nichts mit „laden“ (to load) zu tun.',
        hint: 'Damit lädt man Gäste ein.',
        vocabularyIds: ['vocab-festivals-09'],
      },
      {
        id: 'fc-vocab-2',
        skill: 'vocabulary',
        difficulty: 'A2',
        prompt: 'Was bedeutet „die Besprechung“?',
        promptEnglish: 'What does “die Besprechung” mean?',
        options: ['meeting / discussion', 'description', 'completion'],
        correctAnswer: 0,
        explanation: 'die Besprechung = meeting, von „besprechen“ (to discuss). Nicht mit „Beschreibung“ (description) verwechseln.',
        hint: 'Im Büro sitzt man dafür zusammen.',
        vocabularyIds: ['vocab-work-05'],
      },
      {
        id: 'fc-vocab-3',
        skill: 'vocabulary',
        difficulty: 'A2',
        prompt: 'Was bedeutet „der Gewürz“-ähnliche Begriff „das Gewürz“?',
        promptEnglish: 'What does “das Gewürz” mean?',
        options: ['spice', 'weight', 'vegetable'],
        correctAnswer: 0,
        explanation:
          'das Gewürz = spice. Verwechsle es nicht mit „das Gewicht“ (weight). Das Verb ist „würzen“ (to season).',
        hint: 'Es macht das Essen würzig.',
        vocabularyIds: ['vocab-food-08'],
      },
    ],
  },
  {
    id: 'stage-grammar',
    skill: 'grammar',
    title: { de: 'Grammatik', en: 'Grammar' },
    tasks: [
      {
        id: 'fc-grammar-1',
        skill: 'grammar',
        difficulty: 'A1',
        prompt: 'Wir ___ am Samstag zum Weihnachtsmarkt.',
        promptEnglish: 'We ___ to the Christmas market on Saturday.',
        options: ['gehen', 'geht', 'gehe'],
        correctAnswer: 0,
        explanation: 'Mit „wir“ steht die Grundform: wir gehen. „du gehst“, „ich gehe“.',
        hint: 'Die wir-Form ist identisch mit dem Infinitiv.',
        vocabularyIds: ['vocab-festivals-01'],
      },
      {
        id: 'fc-grammar-2',
        skill: 'grammar',
        difficulty: 'A2',
        prompt: 'Ich habe die Karte ___ .',
        promptEnglish: 'I have ___ the ticket.',
        options: ['gekauft', 'kaufen', 'kaufte'],
        correctAnswer: 0,
        explanation:
          'Perfekt mit „haben“: Partizip II am Ende — ich habe die Karte gekauft. „kaufte“ wäre Präteritum.',
        hint: 'Perfekt = haben + Partizip II.',
        vocabularyIds: [],
      },
      {
        id: 'fc-grammar-3',
        skill: 'grammar',
        difficulty: 'A2',
        prompt: 'Ich wohne ___ der Universität.',
        promptEnglish: 'I live near the university.',
        options: ['neben', 'nebst', 'nächst'],
        correctAnswer: 0,
        explanation:
          '„neben“ verlangt den Dativ: neben der Universität. „nebst“ ist veraltend, „nächst“ ist ein Adjektiv.',
        hint: 'Lokale Präposition mit Dativ.',
        vocabularyIds: ['vocab-education-06'],
      },
    ],
  },
  {
    id: 'stage-reading',
    skill: 'reading',
    title: { de: 'Leseverstehen', en: 'Reading comprehension' },
    tasks: [
      {
        id: 'fc-reading-1',
        skill: 'reading',
        difficulty: 'A2',
        prompt:
          'Aushang: „Am Samstag bleibt die Bibliothek geschlossen. Bücher können bis Freitag 18 Uhr zurückgegeben werden.“ Kannst du am Samstag Bücher abgeben?',
        promptEnglish: 'The library is closed on Saturday; books can be returned until Friday 18:00.',
        options: ['Nein, nur bis Freitag.', 'Ja, bis 18 Uhr.', 'Ja, den ganzen Tag.'],
        correctAnswer: 0,
        explanation:
          '„geschlossen“ = closed, „bis Freitag 18 Uhr“ setzt die Frist. Am Samstag ist niemand da, der Bücher annehmen könnte.',
        hint: '„geschlossen“ ist der Schlüssel.',
        vocabularyIds: ['vocab-education-08'],
      },
      {
        id: 'fc-reading-2',
        skill: 'reading',
        difficulty: 'A2',
        prompt:
          '„Zu Weihnachten isst viele Familien Kartoffelsalat mit Würstchen. Andere kochen eine Gans.“ Was ist richtig?',
        promptEnglish: 'At Christmas many families eat potato salad with sausages; others cook a goose.',
        options: [
          'Es gibt mehr als eine Tradition.',
          'Alle essen Kartoffelsalat.',
          'Niemand isst Gans.',
        ],
        correctAnswer: 0,
        explanation:
          '„viele … andere …“ zeigt zwei Möglichkeiten. Wer „alle“ liest, überliest das Wort „andere“.',
        hint: 'Achte auf „viele“ und „andere“.',
        vocabularyIds: ['vocab-festivals-01'],
      },
    ],
  },
  {
    id: 'stage-communication',
    skill: 'communication',
    title: { de: 'Praktische Kommunikation', en: 'Practical communication' },
    tasks: [
      {
        id: 'fc-comm-1',
        skill: 'communication',
        difficulty: 'A1',
        prompt: 'Ordne die Bestellung im Café.',
        promptEnglish: 'Arrange the café order: “I would like a coffee, please.”',
        tokens: ['Ich', 'möchte', 'einen', 'Kaffee', 'bitte'],
        correctAnswer: 'Ich möchte einen Kaffee bitte',
        explanation: 'Höfliche Bestellung: Subjekt, „möchten“, Akkusativobjekt, „bitte“.',
        hint: 'Beginne mit „Ich möchte“.',
        vocabularyIds: ['vocab-food-05'],
      },
      {
        id: 'fc-comm-2',
        skill: 'communication',
        difficulty: 'A2',
        prompt:
          'Durchsage: „Der Zug nach Freiburg fährt heute von Gleis 7 ab. Reisende nach Basel nutzen Gleis 3.“ Wo fährt dein Zug nach Basel ab?',
        promptEnglish: 'Freiberg → platform 7. Basel → platform 3.',
        options: ['Gleis 3', 'Gleis 7', 'Gleis 1'],
        correctAnswer: 0,
        explanation:
          'Zwei Züge, zwei Gleise. „nutzen“ = to use — hier bedeutet es „von Gleis 3 fahren“. Wichtig ist, welcher Ort zu welchem Gleis gehört.',
        hint: 'Suche „Basel“.',
        vocabularyIds: ['vocab-everyday-07'],
      },
      {
        id: 'fc-comm-3',
        skill: 'communication',
        difficulty: 'A2',
        prompt: 'Du schreibst einer Professorin zum ersten Mal. Welche Anrede ist passend?',
        promptEnglish: 'You write to a professor for the first time. Which opening fits?',
        options: [
          'Sehr geehrte Frau Professor Weber,',
          'Hi Frau Weber,',
          'Hallo Prof!',
        ],
        correctAnswer: 0,
        explanation:
          '„Sehr geehrte Frau Professor Weber“ ist die formelle Anrede in einer E-Mail. „Hi“ und „Hallo Prof!“ sind mündlich oder sehr informell.',
        hint: 'Formelle E-Mail auf Deutsch.',
        vocabularyIds: ['vocab-education-02'],
      },
    ],
  },
  {
    id: 'stage-culture',
    skill: 'culture',
    title: { de: 'Kulturelles Verständnis', en: 'Cultural understanding' },
    tasks: [
      {
        id: 'fc-culture-1',
        skill: 'culture',
        difficulty: 'A2',
        prompt:
          '„In vielen deutschen Firmen duzt man sich, in anderen ist ‚Sie‘ üblich.“ Was folgt daraus?',
        promptEnglish: 'Some German companies use “du”, others “Sie”.',
        options: [
          'Man kann nicht sicher sein und sollte sich am Umfeld orientieren.',
          'In Deutschland duzt man immer.',
          'In Deutschland siezt man immer.',
        ],
        correctAnswer: 0,
        explanation:
          'Beide Formen existieren nebeneinander. Wer neu ist, wartet ab, was die Kolleginnen anbieten — oder fragt freundlich nach.',
        hint: 'Achte auf „in vielen … in anderen …“.',
        vocabularyIds: ['vocab-work-04'],
      },
      {
        id: 'fc-culture-2',
        skill: 'culture',
        difficulty: 'A2',
        prompt: 'Welche Aussage über Diwali und Weihnachten ist korrekt?',
        promptEnglish: 'Which statement about Diwali and Christmas is correct?',
        options: [
          'Beide sind Lichterfeste, haben aber unterschiedliche religiöse Bedeutungen.',
          'Beide sind dasselbe Fest.',
          'Beide haben ein festes Datum im Kalender.',
        ],
        correctAnswer: 0,
        explanation:
          'Lichter und Familie sind ähnlich — die Religion und der Kalender sind verschieden: Weihnachten hat ein festes Datum, Diwali folgt dem Mondkalender.',
        hint: 'Ähnliche Form, unterschiedliche Bedeutung.',
        vocabularyIds: ['vocab-festivals-04'],
      },
      {
        id: 'fc-culture-3',
        skill: 'culture',
        difficulty: 'A2',
        prompt: 'Eine Kollegin sagt: „Ich melde mich krank.“ Was bedeutet das im deutschen Arbeitsalltag?',
        promptEnglish: 'A colleague says she is calling in sick. What does that mean?',
        options: [
          'Sie informiert den Arbeitgeber, dass sie nicht arbeiten kann.',
          'Sie sagt, dass sie müde ist.',
          'Sie bittet um Urlaub.',
        ],
        correctAnswer: 0,
        explanation:
          '„sich krankmelden“ heißt, den Arbeitgeber über die Arbeitsunfähigkeit zu informieren — meist am ersten Tag und möglichst früh. Urlaub ist etwas anderes („Urlaub beantragen“).',
        hint: 'Es geht um Krankheit und Arbeit.',
        vocabularyIds: ['vocab-work-01'],
      },
    ],
  },
];

export function stageTasks(level: 'A1' | 'A2'): GermanChallenge[] {
  const all = challengeStages.flatMap((stage) => stage.tasks);
  if (level === 'A2') return all;
  // A1 excludes the explicitly A2 tasks.
  return all.filter((task) => task.difficulty === 'A1');
}

export function skillOfTask(taskId: string): ChallengeSkill | undefined {
  for (const stage of challengeStages) {
    if (stage.tasks.some((task) => task.id === taskId)) return stage.skill;
  }
  return undefined;
}
