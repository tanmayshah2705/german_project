import type { Difficulty, GermanChallenge } from '../../types';

/**
 * German challenges for Kultur-Kampf.
 *
 * Nothing here is decorative: a correct answer earns a "Sprachzug" that makes
 * the tiger skip its next move, so comprehension changes the outcome of the
 * board game. Every challenge carries vocabulary ids, so the words it practises
 * are recorded and linked back to the vocabulary section.
 *
 * Difficulty changes the language, not a timer: easy uses A1 words and English
 * hints, medium adds A1–A2 grammar with fewer hints, hard uses A2 reading and
 * longer instructions with almost no English support.
 */
export const kampfChallenges: GermanChallenge[] = [
  /* ---------------------------------------------------------------- easy */
  {
    id: 'kampf-e1',
    skill: 'vocabulary',
    difficulty: 'A1',
    prompt: 'Was bedeutet „der Zug“?',
    promptEnglish: 'What does “der Zug” mean?',
    options: ['das Fenster', 'das Fahrzeug auf Schienen', 'die Schule'],
    correctAnswer: 1,
    explanation:
      'der Zug = the train, the vehicle on rails. das Fenster = the window, die Schule = the school. On the board a “Zug” is also a move — a nice double meaning to remember.',
    hint: 'Du fährst damit zum Bahnhof.',
    vocabularyIds: ['vocab-everyday-07'],
    relatedLessonId: 'lesson-everyday',
  },
  {
    id: 'kampf-e2',
    skill: 'grammar',
    difficulty: 'A1',
    prompt: 'Ich ___ ein Brot.',
    promptEnglish: 'I ___ a loaf of bread.',
    options: ['kaufe', 'kaufst', 'kaufen'],
    correctAnswer: 0,
    explanation:
      'Mit „ich“ steht die Endung -e: ich kaufe. „du kaufst“, „wir kaufen“. Das ist das normale Präsens.',
    hint: 'Die Endung für „ich“ ist -e.',
    vocabularyIds: ['vocab-food-02'],
    relatedLessonId: 'lesson-food',
  },
  {
    id: 'kampf-e3',
    skill: 'directions',
    difficulty: 'A1',
    prompt: 'Der Tiger soll nach links springen. Was heißt das?',
    promptEnglish: 'The tiger should jump to the left. What does that mean?',
    options: ['nach rechts', 'nach links', 'nach oben'],
    correctAnswer: 1,
    explanation:
      '„links“ ist die Seite, wo das Herz ist. „rechts“ ist die andere Seite, „oben“ ist nach oben.',
    hint: 'Denk an deine linke Hand.',
    vocabularyIds: ['vocab-everyday-02'],
  },
  {
    id: 'kampf-e4',
    skill: 'vocabulary',
    difficulty: 'A1',
    prompt: 'Das Tier auf dem Brett ist ein Tiger. Wie heißt es auf Deutsch?',
    options: ['der Tiger', 'der Hund', 'die Katze'],
    correctAnswer: 0,
    explanation:
      'der Tiger — a tiger, a large predator. The other two are „der Hund“ (dog) and „die Katze“ (cat).',
    hint: 'Im Indischen heißt das Spiel „Aadu Puli Aattam“: Ziege und Tiger.',
    vocabularyIds: [],
  },
  {
    id: 'kampf-e5',
    skill: 'sentence',
    difficulty: 'A1',
    prompt: 'Bilde den Satz.',
    promptEnglish: 'Build the sentence: “I would like a key, please.”',
    tokens: ['Ich', 'möchte', 'einen', 'Schlüssel', 'bitte'],
    correctAnswer: 'Ich möchte einen Schlüssel bitte',
    explanation:
      '„möchten“ steht an Position 2: Ich möchte … „einen Schlüssel“ ist Akkusativ maskulin (der Schlüssel → einen Schlüssel).',
    hint: 'Das Verb steht an zweiter Stelle.',
    vocabularyIds: [],
  },
  {
    id: 'kampf-e6',
    skill: 'vocabulary',
    difficulty: 'A1',
    prompt: 'Was bedeutet „die Ziege“?',
    promptEnglish: 'What does “die Ziege” mean?',
    options: ['goat', 'tiger', 'board'],
    correctAnswer: 0,
    explanation: 'die Ziege = goat. Die drei Tiger auf dem Brett fangen die Ziegen.',
    hint: 'Im Spiel setzt du eine nach der anderen.',
    vocabularyIds: [],
  },

  /* -------------------------------------------------------------- medium */
  {
    id: 'kampf-m1',
    skill: 'grammar',
    difficulty: 'A2',
    prompt: 'Der Zug fährt ___ zehn Minuten.',
    promptEnglish: 'The train leaves ___ ten minutes.',
    options: ['in', 'auf', 'von'],
    correctAnswer: 0,
    explanation:
      '„in“ + Zeitangabe bedeutet „nach Ablauf dieser Zeit“: in zehn Minuten. „auf“ und „von“ passen hier nicht.',
    hint: 'Futur: „in zwei Tagen“, „in zehn Minuten“.',
    vocabularyIds: ['vocab-everyday-07'],
    relatedLessonId: 'lesson-everyday',
  },
  {
    id: 'kampf-m2',
    skill: 'reading',
    difficulty: 'A2',
    prompt: 'Lies: „Die Bibliothek schließt um 16 Uhr. Bitte geben Sie die Bücher vorher ab.“ Was musst du tun?',
    promptEnglish: 'Read the notice: does the library close at 16:00 and must books be returned before that?',
    options: [
      'Die Bücher vor 16 Uhr zurückgeben',
      'Die Bücher nach 16 Uhr abgeben',
      'Die Bibliothek um 16 Uhr öffnen',
    ],
    correctAnswer: 0,
    explanation:
      '„vorher“ heißt „vor 16 Uhr“. Wer die Bücher später abgibt, kommt zu spät. schließen = to close, abgeben = to hand in.',
    hint: '„vorher“ ist der Schlüssel.',
    vocabularyIds: ['vocab-education-08'],
    relatedLessonId: 'lesson-education',
  },
  {
    id: 'kampf-m3',
    skill: 'sentence',
    difficulty: 'A2',
    prompt: 'Ordne die Wörter: „Am Samstag habe ich keine Zeit.“',
    promptEnglish: 'Arrange: “On Saturday I have no time.”',
    tokens: ['Am', 'Samstag', 'habe', 'ich', 'keine', 'Zeit'],
    correctAnswer: 'Am Samstag habe ich keine Zeit',
    explanation:
      'Wenn ein Satzteil an Position 1 steht, rutscht das Verb auf Position 2: „Am Samstag habe ich …“. Das ist die klassische deutsche Umstellung.',
    hint: 'Das Verb bleibt an zweiter Stelle.',
    vocabularyIds: ['vocab-everyday-10'],
  },
  {
    id: 'kampf-m4',
    skill: 'reading',
    difficulty: 'A2',
    prompt: '„Ich habe die Tür geöffnet.“ Was hat die Person gemacht?',
    promptEnglish: 'What did the person do?',
    options: ['die Tür geschlossen', 'die Tür geöffnet', 'die Tür gekauft'],
    correctAnswer: 1,
    explanation:
      'Partizip II: öffnen → hat geöffnet. „schließen“ ist das Gegenteil (closed).',
    hint: '„geöffnet“ gehört zu „öffnen“.',
    vocabularyIds: ['vocab-everyday-08'],
  },
  {
    id: 'kampf-m5',
    skill: 'vocabulary',
    difficulty: 'A2',
    prompt: 'Was bedeutet „Nachbarschaft“?',
    promptEnglish: 'What does “Nachbarschaft” mean?',
    options: ['neighbourhood', 'newspaper', 'night shift'],
    correctAnswer: 0,
    explanation:
      'die Nachbarschaft = neighbourhood; die Nachbarin ist a female neighbour. Die Endung -schaft bildet Substantive wie Freundschaft oder Mannschaft.',
    hint: 'Das Wort kommt von „Nachbar“.',
    vocabularyIds: ['vocab-everyday-05'],
  },

  /* ---------------------------------------------------------------- hard */
  {
    id: 'kampf-h1',
    skill: 'reading',
    difficulty: 'A2',
    prompt:
      'Ankündigung: „Wegen Bauarbeiten fährt der Zug nach Köln heute von Gleis 7 ab. Reisende nach Bonn nutzen bitte Gleis 4.“ Auf welchem Gleis fährt der Zug nach Bonn?',
    promptEnglish: 'Cologne → platform 7. Travellers to Bonn → platform 4.',
    options: ['Gleis 4', 'Gleis 7', 'Gleis 1'],
    correctAnswer: 0,
    explanation:
      'Zwei Informationen in einem Satz: Köln → Gleis 7, Bonn → Gleis 4. „nutzen“ heißt „benutzen“. Wer nur das erste Gleis liest, verwechselt die Züge.',
    hint: 'Suche das Wort „Bonn“.',
    vocabularyIds: ['vocab-everyday-07', 'vocab-everyday-06'],
  },
  {
    id: 'kampf-h2',
    skill: 'grammar',
    difficulty: 'A2',
    prompt: 'Wenn ich die Prüfung bestehe, ___ ich nach Deutschland.',
    promptEnglish: 'If I pass the exam, I ___ to Germany.',
    options: ['fliege', 'fliegen', 'fliegst'],
    correctAnswer: 0,
    explanation:
      'Im wenn-Satz steht das Verb am Ende (bestehe); im Hauptsatz folgt es direkt nach dem Komma. Mit „ich“: ich fliege.',
    hint: 'Das Subjekt ist „ich“.',
    vocabularyIds: ['vocab-education-03'],
    relatedLessonId: 'lesson-education',
  },
  {
    id: 'kampf-h3',
    skill: 'reading',
    difficulty: 'A2',
    prompt:
      '„Ravi war in der Küche, weil er Tee kochen wollte. Danach ging er in sein Zimmer.“ Wo war Ravi zuerst?',
    promptEnglish: 'Where was Ravi first — in the kitchen making tea, then his room?',
    options: ['in der Küche', 'in seinem Zimmer', 'im Bad'],
    correctAnswer: 0,
    explanation:
      'Die Reihenfolge steckt in „danach“ (= after that). Zuerst Küche, dann Zimmer. Die Nebensatz-Konstruktion mit „weil“ schiebt das Verb ans Ende: weil er Tee kochen wollte.',
    hint: 'Achte auf „danach“.',
    vocabularyIds: [],
  },
  {
    id: 'kampf-h4',
    skill: 'sentence',
    difficulty: 'A2',
    prompt: 'Ordne: „Der Tiger springt über die Ziege.“',
    promptEnglish: 'Arrange: “The tiger jumps over the goat.”',
    tokens: ['Der', 'Tiger', 'springt', 'über', 'die', 'Ziege'],
    correctAnswer: 'Der Tiger springt über die Ziege',
    explanation:
      '„über“ verlangt hier den Akkusativ: über die Ziege. Genau dieser Sprung ist im Spiel ein Fangzug.',
    hint: 'Nach „über“ steht „die Ziege“.',
    vocabularyIds: [],
  },
  {
    id: 'kampf-h5',
    skill: 'reading',
    difficulty: 'A2',
    prompt:
      '„Frau Müller hat den Küchentisch abgewischt und alles in die Schublade gelegt.“ Wo sind die Sachen jetzt?',
    promptEnglish: 'She wiped the kitchen table and put everything into the drawer — where are the things now?',
    options: ['in der Schublade', 'auf dem Tisch', 'im Regal'],
    correctAnswer: 0,
    explanation:
      '„in die Schublade“ (Bewegung, Akkusativ) wird zu „in der Schublade“ (Ort, Dativ). Die Handlung ist abgeschlossen, die Sachen liegen jetzt in der Schublade.',
    hint: 'Perfekt: hat gelegt — die Handlung ist fertig.',
    vocabularyIds: [],
  },
];

export function challengesForDifficulty(difficulty: Difficulty): GermanChallenge[] {
  if (difficulty === 'A1') return kampfChallenges.filter((challenge) => challenge.difficulty === 'A1');
  return kampfChallenges.filter(
    (challenge) => challenge.difficulty === 'A1' || challenge.difficulty === 'A2',
  );
}
