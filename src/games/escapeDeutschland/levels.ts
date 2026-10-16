import type { GermanChallenge, Localized } from '../../types';

/**
 * Escape Deutschland — five levels of a single journey.
 *
 * The learner is visiting Germany for the first time and has to reach a final
 * destination. Each level has its own word list, its own objectives and tasks
 * whose German content decides what happens next in the story: understanding the
 * announcement is what reveals the platform, understanding the menu is what lets
 * you order.
 */

export interface EscapeWord {
  german: string;
  english: string;
  note?: string;
}

export interface EscapeTask {
  id: string;
  /** German framing line shown above the challenge. */
  situation: string;
  situationEnglish?: string;
  challenge: GermanChallenge;
  /** What the German comprehension unlocks — shown in the level summary. */
  consequence: string;
}

export interface EscapeLevel {
  id: string;
  index: number;
  titleGerman: string;
  titleEnglish: string;
  locationGerman: string;
  storyGerman: string;
  storyEnglish: string;
  objectives: Localized[];
  words: EscapeWord[];
  /** Words that also exist in the platform vocabulary, for cross-linking. */
  vocabularyIds: string[];
  tasks: EscapeTask[];
  summary: Localized;
  relatedLessonId: string;
}

export const escapeLevels: EscapeLevel[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    id: 'escape-bahnhof',
    index: 1,
    titleGerman: 'Am Bahnhof',
    titleEnglish: 'At the railway station',
    locationGerman: 'Hauptbahnhof Frankfurt',
    storyGerman:
      'Du bist in Frankfurt gelandet. Deine Gastfamilie wohnt in Freiburg. Am Bahnhof hörst du eine Durchsage und musst deinen Zug finden.',
    storyEnglish:
      'You have landed in Frankfurt. Your host family lives in Freiburg. At the station you hear an announcement and have to find your train.',
    objectives: [
      { de: 'Eine Bahnhofsdurchsage verstehen', en: 'Understand a station announcement' },
      { de: 'Ein Gleis identifizieren', en: 'Identify a platform' },
      { de: 'Eine Abfahrtszeit lesen', en: 'Read a departure time' },
      { de: 'Nach Informationen fragen', en: 'Ask for information' },
    ],
    words: [
      { german: 'der Bahnhof', english: 'railway station' },
      { german: 'der Zug', english: 'train', note: 'Achtung: „Zug“ ist auch ein Spielzug.' },
      { german: 'das Gleis', english: 'platform / track' },
      { german: 'die Fahrkarte', english: 'ticket' },
      { german: 'die Abfahrt', english: 'departure' },
      { german: 'die Durchsage', english: 'announcement' },
    ],
    vocabularyIds: ['vocab-everyday-07'],
    tasks: [
      {
        id: 'bahnhof-t1',
        situation:
          'Durchsage: „Der ICE nach Freiburg fährt heute von Gleis 9 ab. Auf Gleis 7 fährt der Zug nach Stuttgart.“',
        situationEnglish: 'The ICE to Freiburg leaves from platform 9; platform 7 is the Stuttgart train.',
        challenge: {
          id: 'bahnhof-c1',
          skill: 'reading',
          difficulty: 'A1',
          prompt: 'Von welchem Gleis fährt dein Zug nach Freiburg ab?',
          promptEnglish: 'Which platform does your train to Freiburg leave from?',
          options: ['Gleis 7', 'Gleis 9', 'Gleis 1'],
          correctAnswer: 1,
          explanation:
            'Die Durchsage nennt zwei Züge: Freiburg → Gleis 9, Stuttgart → Gleis 7. „abfahren“ heißt „to depart“. Wer nur „Gleis 7“ hört, landet in Stuttgart.',
          hint: 'Suche das Wort „Freiburg“.',
          vocabularyIds: ['vocab-everyday-07'],
        },
        consequence: 'Du kennst dein Gleis und gehst nicht in den falschen Zug.',
      },
      {
        id: 'bahnhof-t2',
        situation: 'Abfahrtstafel: „14:32 ICE 271 Freiburg — planmäßig · 14:47 RE 4471 Stuttgart — 10 Min. später“',
        situationEnglish: 'Departure board: your 14:32 train is on time; the 14:47 is ten minutes late.',
        challenge: {
          id: 'bahnhof-c2',
          skill: 'reading',
          difficulty: 'A1',
          prompt: 'Wann fährt dein Zug ab?',
          promptEnglish: 'When does your train depart?',
          options: ['um 14:47', 'um 14:32', 'in zehn Minuten'],
          correctAnswer: 1,
          explanation:
            '„planmäßig“ heißt „on time“ — die Abfahrt ist um 14:32. Zehn Minuten später betrifft nur den Zug nach Stuttgart.',
          hint: '„planmäßig“ = pünktlich.',
          vocabularyIds: [],
        },
        consequence: 'Du bist rechtzeitig am Gleis.',
      },
      {
        id: 'bahnhof-t3',
        situation: 'Ein Bahnmitarbeiter kommt vorbei. Du brauchst eine Information.',
        situationEnglish: 'A railway employee passes by. You need information.',
        challenge: {
          id: 'bahnhof-c3',
          skill: 'sentence',
          difficulty: 'A1',
          prompt: 'Ordne die höfliche Frage.',
          promptEnglish: 'Arrange the polite question: “Excuse me, where is platform 9?”',
          tokens: ['Entschuldigung', 'wo', 'ist', 'Gleis', '9', 'bitte'],
          correctAnswer: 'Entschuldigung wo ist Gleis 9 bitte',
          explanation:
            '„Entschuldigung“ öffnet höflich, dann folgt die W-Frage: wo ist …? Das „bitte“ am Ende macht die Frage freundlich.',
          hint: 'Beginne mit „Entschuldigung“.',
          vocabularyIds: [],
        },
        consequence: 'Der Mitarbeiter zeigt dir den Weg zum Gleis.',
      },
      {
        id: 'bahnhof-t4',
        situation: 'Im Zug. Der Schaffner kommt und will deine Fahrkarte sehen.',
        situationEnglish: 'On the train the conductor wants to see your ticket.',
        challenge: {
          id: 'bahnhof-c4',
          skill: 'vocabulary',
          difficulty: 'A1',
          prompt: 'Was bedeutet „die Fahrkarte“?',
          promptEnglish: 'What does “die Fahrkarte” mean?',
          options: ['the ticket', 'the car', 'the card game'],
          correctAnswer: 0,
          explanation:
            'die Fahrkarte = the ticket. „fahren“ (to travel) + „die Karte“ (card) — ein zusammengesetztes Wort. Die Karte is not a card game.',
          hint: 'Du brauchst sie, um mitzufahren.',
          vocabularyIds: [],
        },
        consequence: 'Du zeigst das richtige Ticket und fährst weiter.',
      },
    ],
    summary: {
      de: 'Du hast eine Durchsage verstanden, die Abfahrtszeit gelesen und höflich gefragt. Damit ist der wichtigste Teil des Bahnhofs geschafft: du bist im richtigen Zug.',
      en: 'You understood an announcement, read the departure time and asked politely. The hardest part of the station is done: you are on the right train.',
    },
    relatedLessonId: 'lesson-everyday',
  },
  /* ------------------------------------------------------------------ 2 */
  {
    id: 'escape-baeckerei',
    index: 2,
    titleGerman: 'In der Bäckerei',
    titleEnglish: 'At the bakery',
    locationGerman: 'Bäckerei in Freiburg',
    storyGerman:
      'In Freiburg angekommen möchtest du frühstücken. Die Bäckerei ist voll, und die Verkäuferin fragt: „Was möchten Sie?“',
    storyEnglish:
      'Arrived in Freiburg you want breakfast. The bakery is full and the shop assistant asks: “What would you like?”',
    objectives: [
      { de: 'Produkte erkennen', en: 'Recognise products' },
      { de: 'Preise verstehen', en: 'Understand prices' },
      { de: 'Einen Kauf abschließen', en: 'Complete a purchase' },
      { de: 'Auf „Was möchten Sie?“ antworten', en: 'Respond to “Was möchten Sie?”' },
    ],
    words: [
      { german: 'die Bäckerei', english: 'bakery' },
      { german: 'das Brötchen', english: 'bread roll' },
      { german: 'das Brot', english: 'bread' },
      { german: 'kaufen', english: 'to buy' },
      { german: 'möchten', english: 'would like' },
      { german: 'die Verkäuferin', english: 'shop assistant (female)' },
    ],
    vocabularyIds: ['vocab-food-02', 'vocab-food-01'],
    tasks: [
      {
        id: 'baeckerei-t1',
        situation: 'Schild an der Wand: „Krustenbrot 3,20 € · Brötchen 0,80 € · Brezel 1,10 € · Laugenstange 1,20 €“',
        situationEnglish: 'Price board: bread 3.20, roll 0.80, pretzel 1.10, lye stick 1.20 euros.',
        challenge: {
          id: 'baeckerei-c1',
          skill: 'reading',
          difficulty: 'A1',
          prompt: 'Wie viel kostet ein Brötchen?',
          promptEnglish: 'How much does a roll cost?',
          options: ['1,10 Euro', '0,80 Euro', '3,20 Euro'],
          correctAnswer: 1,
          explanation:
            'Die Preise stehen in Euro und Cent: 0,80 € heißt 80 Cent. „kosten“ = to cost. Die Brezel kostet 1,10 € und das Brot 3,20 €.',
          hint: 'Suche „Brötchen“ auf dem Schild.',
          vocabularyIds: ['vocab-food-02'],
        },
        consequence: 'Du kennst die Preise und kannst bezahlen.',
      },
      {
        id: 'baeckerei-t2',
        situation: 'Die Verkäuferin: „Guten Morgen! Was möchten Sie?“',
        situationEnglish: 'The shop assistant asks what you would like.',
        challenge: {
          id: 'baeckerei-c2',
          skill: 'grammar',
          difficulty: 'A1',
          prompt: 'Was ist die passende Antwort?',
          promptEnglish: 'Which answer fits?',
          options: [
            'Ich möchte zwei Brötchen, bitte.',
            'Ich will zwei Brötchen sofort.',
            'Zwei Brötchen geben!',
          ],
          correctAnswer: 0,
          explanation:
            '„möchten“ ist die höfliche Form: Ich möchte … bitte. „Ich will“ klingt fordernd, und „geben!“ ist ein Imperativ — in einer Bäckerei unhöflich.',
          hint: 'Höflich bestellen: „Ich möchte …“',
          vocabularyIds: ['vocab-food-02'],
        },
        consequence: 'Die Verkäuferin nimmt deine Bestellung auf.',
      },
      {
        id: 'baeckerei-t3',
        situation: 'Die Verkäuferin: „Noch etwas dazu? Wir haben heute frischen Käsekuchen.“',
        situationEnglish: 'Anything else? There is fresh cheesecake today.',
        challenge: {
          id: 'baeckerei-c3',
          skill: 'vocabulary',
          difficulty: 'A1',
          prompt: 'Was bedeutet „frisch“?',
          promptEnglish: 'What does “frisch” mean?',
          options: ['fresh', 'frozen', 'expensive'],
          correctAnswer: 0,
          explanation:
            'frisch = fresh. „gefroren“ is frozen and „teuer“ is expensive — a common mix-up when shopping.',
          hint: 'Gegenteil von alt.',
          vocabularyIds: [],
        },
        consequence: 'Du verstehst das Angebot und entscheidest dich.',
      },
      {
        id: 'baeckerei-t4',
        situation: 'Du bezahlst. Die Verkäuferin: „Das macht 2,70 Euro.“',
        situationEnglish: 'You pay. The total is 2.70 euros.',
        challenge: {
          id: 'baeckerei-c4',
          skill: 'vocabulary',
          difficulty: 'A1',
          prompt: '„Das macht 2,70 Euro“ bedeutet …',
          promptEnglish: '“Das macht 2,70 Euro” means …',
          options: ['Das kostet zusammen 2,70 Euro.', 'Ich gebe Ihnen 2,70 Euro Trinkgeld.', 'Das ist billiger als 2,70 Euro.'],
          correctAnswer: 0,
          explanation:
            '„Das macht …“ ist die übliche Formel an der Kasse und bedeutet „das kostet zusammen“. Verwechsle es nicht mit „machen“ im Sinne von „tun“.',
          hint: 'Es geht um den Gesamtpreis.',
          vocabularyIds: [],
        },
        consequence: 'Der Kauf ist abgeschlossen — du hast gefrühstückt.',
      },
    ],
    summary: {
      de: 'Du hast Preise gelesen, höflich bestellt und bezahlt. In einer Bäckerei braucht man dafür genau drei Dinge: „Ich möchte …“, „Was kostet …?“ und „bitte“.',
      en: 'You read prices, ordered politely and paid. In a bakery that needs exactly three things: “Ich möchte …”, “Was kostet …?” and “bitte”.',
    },
    relatedLessonId: 'lesson-food',
  },
  /* ------------------------------------------------------------------ 3 */
  {
    id: 'escape-cafe',
    index: 3,
    titleGerman: 'Im Café',
    titleEnglish: 'At the café',
    locationGerman: 'Café am Augustinerplatz',
    storyGerman:
      'Du triffst deine Kommilitonin Lena im Café. Ihr bestellt zusammen und müsst am Ende getrennt bezahlen — dafür brauchst du die Rechnung.',
    storyEnglish:
      'You meet your fellow student Lena at the café. You order together and have to pay separately at the end — for that you need the bill.',
    objectives: [
      { de: 'Eine Speisekarte lesen', en: 'Read a menu' },
      { de: 'Essen bestellen', en: 'Order food' },
      { de: 'Einen Dialog ergänzen', en: 'Complete a dialogue' },
      { de: 'Um die Rechnung bitten', en: 'Ask for the bill' },
    ],
    words: [
      { german: 'die Speisekarte', english: 'menu' },
      { german: 'der Kaffee', english: 'coffee' },
      { german: 'das Wasser', english: 'water' },
      { german: 'die Rechnung', english: 'bill' },
      { german: 'bestellen', english: 'to order' },
      { german: 'getrennt bezahlen', english: 'to pay separately' },
    ],
    vocabularyIds: ['vocab-food-05'],
    tasks: [
      {
        id: 'cafe-t1',
        situation:
          'Speisekarte: „Kaffee 2,80 € · Cappuccino 3,20 € · Wasser (0,3 l) 2,40 € · Apfelkuchen 3,50 € · Tagesgericht: Kartoffelsuppe mit Brot 7,90 €“',
        situationEnglish: 'Menu: coffee 2.80, cappuccino 3.20, water 2.40, apple cake 3.50, soup of the day 7.90.',
        challenge: {
          id: 'cafe-c1',
          skill: 'reading',
          difficulty: 'A2',
          prompt: 'Was ist heute das Tagesgericht?',
          promptEnglish: 'What is today’s dish of the day?',
          options: ['Kartoffelsuppe mit Brot', 'Apfelkuchen', 'Cappuccino'],
          correctAnswer: 0,
          explanation:
            '„Tagesgericht“ ist das Angebot des Tages — hier Kartoffelsuppe mit Brot für 7,90 €. Apfelkuchen und Cappuccino stehen fest auf der Karte.',
          hint: 'Suche das Wort „Tagesgericht“.',
          vocabularyIds: ['vocab-food-06', 'vocab-food-02'],
        },
        consequence: 'Du weißt, was heute frisch gekocht ist.',
      },
      {
        id: 'cafe-t2',
        situation: 'Kellner: „Was darf ich Ihnen bringen?“',
        situationEnglish: 'The waiter asks what he may bring you.',
        challenge: {
          id: 'cafe-c2',
          skill: 'grammar',
          difficulty: 'A1',
          prompt: 'Du möchtest Kaffee und Wasser. Was sagst du?',
          promptEnglish: 'You want coffee and water. What do you say?',
          options: [
            'Ich nehme einen Kaffee und ein Wasser, bitte.',
            'Einen Kaffee und ein Wasser geben.',
            'Kaffee. Wasser. Schnell.',
          ],
          correctAnswer: 0,
          explanation:
            '„Ich nehme …“ ist die höfliche Standardform beim Bestellen. „geben“ ohne Subjekt ist ungrammatisch, und „Schnell!“ klingt wie ein Befehl.',
          hint: '„Ich nehme …“ ist die übliche Formel.',
          vocabularyIds: ['vocab-food-05'],
        },
        consequence: 'Die Bestellung geht auf.',
      },
      {
        id: 'cafe-t3',
        situation: 'Lena fragt: „Magst du den Apfelkuchen mit mir teilen?“',
        situationEnglish: 'Lena asks whether you want to share the apple cake.',
        challenge: {
          id: 'cafe-c3',
          skill: 'sentence',
          difficulty: 'A2',
          prompt: 'Ordne deine Antwort: „Ja, gerne. Aber ich bezahle getrennt.“',
          promptEnglish: 'Arrange: “Yes, gladly. But I will pay separately.”',
          tokens: ['Ja', 'gerne', 'aber', 'ich', 'bezahle', 'getrennt'],
          correctAnswer: 'Ja gerne aber ich bezahle getrennt',
          explanation:
            'Nach „aber“ folgt ein Hauptsatz mit dem Verb an Position 2: aber ich bezahle getrennt. „getrennt bezahlen“ ist in Deutschland völlig normal.',
          hint: 'Das Verb steht nach „aber“ an zweiter Stelle.',
          vocabularyIds: [],
        },
        consequence: 'Lena nickt — getrennt zahlen ist hier üblich.',
      },
      {
        id: 'cafe-t4',
        situation: 'Ihr seid fertig. Der Kellner kommt an den Tisch.',
        situationEnglish: 'You are done and the waiter comes to the table.',
        challenge: {
          id: 'cafe-c4',
          skill: 'vocabulary',
          difficulty: 'A1',
          prompt: 'Wie bittest du höflich um die Rechnung?',
          promptEnglish: 'How do you politely ask for the bill?',
          options: [
            'Die Rechnung, bitte.',
            'Geld, jetzt.',
            'Wo ist der Kuchen?',
          ],
          correctAnswer: 0,
          explanation:
            '„Die Rechnung, bitte“ ist die übliche kurze Formel. Das Wort „Rechnung“ selbst bedeutet bill. Der Kellner fragt danach: „Zusammen oder getrennt?“',
          hint: 'Rechnung = bill.',
          vocabularyIds: [],
        },
        consequence: 'Der Kellner bringt die Rechnung und fragt: „Getrennt oder zusammen?“',
      },
    ],
    summary: {
      de: 'Du hast eine Speisekarte gelesen, bestellt und höflich um die Rechnung gebeten. Wichtig: „zusammen oder getrennt“ ist eine ganz normale Frage und keine Kritik.',
      en: 'You read a menu, ordered and asked for the bill politely. Important: “together or separately” is a normal question, not a criticism.',
    },
    relatedLessonId: 'lesson-food',
  },
  /* ------------------------------------------------------------------ 4 */
  {
    id: 'escape-universitaet',
    index: 4,
    titleGerman: 'An der Universität',
    titleEnglish: 'At the university',
    locationGerman: 'Universität Freiburg',
    storyGerman:
      'Deine erste Vorlesung beginnt um zehn Uhr. Auf dem Campus suchst du den Hörsaal und die Bibliothek — und du verstehst nicht jede Anweisung sofort.',
    storyEnglish:
      'Your first lecture starts at ten. On campus you look for the lecture hall and the library — and you do not understand every instruction immediately.',
    objectives: [
      { de: 'Wegbeschreibungen verstehen', en: 'Understand directions' },
      { de: 'Einen Stundenplan lesen', en: 'Read a timetable' },
      { de: 'Einen Raum finden', en: 'Locate a room' },
      { de: 'Akademische Anweisungen verstehen', en: 'Interpret academic instructions' },
    ],
    words: [
      { german: 'die Universität', english: 'university' },
      { german: 'der Hörsaal', english: 'lecture hall' },
      { german: 'die Bibliothek', english: 'library' },
      { german: 'die Vorlesung', english: 'lecture' },
      { german: 'die Prüfung', english: 'exam' },
      { german: 'der Stundenplan', english: 'timetable' },
    ],
    vocabularyIds: ['vocab-education-06', 'vocab-education-08', 'vocab-education-03'],
    tasks: [
      {
        id: 'uni-t1',
        situation: 'Aushang: „Germanistik I — Einführung in die Sprachwissenschaft. Dienstag 10:00–12:00, Hörsaal 3, Gebäude 2, 1. Stock.“',
        situationEnglish: 'Notice: Tuesday 10:00–12:00, lecture hall 3, building 2, first floor.',
        challenge: {
          id: 'uni-c1',
          skill: 'reading',
          difficulty: 'A2',
          prompt: 'Wo findet die Vorlesung statt?',
          promptEnglish: 'Where does the lecture take place?',
          options: ['Hörsaal 3, Gebäude 2, 1. Stock', 'Hörsaal 2, Gebäude 3, 10. Stock', 'Bibliothek, Erdgeschoss'],
          correctAnswer: 0,
          explanation:
            'Wichtig: Im Deutschen ist „1. Stock“ das erste Obergeschoss, also one floor above the ground floor (Erdgeschoss). Verwechsle nicht Hörsaal 3 und Gebäude 2.',
          hint: 'Achte auf die Reihenfolge: Hörsaal … , Gebäude …',
          vocabularyIds: ['vocab-education-06'],
        },
        consequence: 'Du findest den richtigen Hörsaal.',
      },
      {
        id: 'uni-t2',
        situation: 'Eine Studentin zeigt dir den Weg: „Gehen Sie hier geradeaus, dann die zweite Treppe links. Der Hörsaal ist neben der Bibliothek.“',
        situationEnglish: 'Go straight ahead, then the second staircase on the left; the hall is next to the library.',
        challenge: {
          id: 'uni-c2',
          skill: 'directions',
          difficulty: 'A2',
          prompt: 'Was liegt neben dem Hörsaal?',
          promptEnglish: 'What is next to the lecture hall?',
          options: ['die Bibliothek', 'die Mensa', 'der Bahnhof'],
          correctAnswer: 0,
          explanation:
            '„neben“ = next to. „geradeaus“ = straight ahead, „links“ = left. Die Mensa und der Bahnhof werden in der Wegbeschreibung nicht genannt.',
          hint: 'Suche das Wort „neben“.',
          vocabularyIds: ['vocab-education-08'],
        },
        consequence: 'Du kennst die Bibliothek schon, bevor die Vorlesung beginnt.',
      },
      {
        id: 'uni-t3',
        situation: 'Der Dozent: „Bitte melden Sie sich bis Freitag für die Prüfung an. Ohne Anmeldung können Sie nicht teilnehmen.“',
        situationEnglish: 'Register for the exam by Friday; without registration you cannot take part.',
        challenge: {
          id: 'uni-c3',
          skill: 'reading',
          difficulty: 'A2',
          prompt: 'Was musst du bis Freitag machen?',
          promptEnglish: 'What must you do by Friday?',
          options: [
            'mich für die Prüfung anmelden',
            'die Prüfung schreiben',
            'die Bibliothek schließen',
          ],
          correctAnswer: 0,
          explanation:
            '„sich anmelden“ = to register. „Ohne Anmeldung können Sie nicht teilnehmen“ heißt: ohne Anmeldung kein Platz. Die Prüfung selbst ist später.',
          hint: '„sich anmelden“ ist der Schlüssel.',
          vocabularyIds: ['vocab-education-03'],
        },
        consequence: 'Du meldest dich fristgerecht an.',
      },
      {
        id: 'uni-t4',
        situation: 'Der Dozent sagt: „Könnten Sie das bitte wiederholen? Ich habe das nicht verstanden.“',
        situationEnglish: 'You did not understand — and you have to say so.',
        challenge: {
          id: 'uni-c4',
          skill: 'sentence',
          difficulty: 'A2',
          prompt: 'Ordne die höfliche Nachfrage.',
          promptEnglish: 'Arrange: “Excuse me, could you say that again, please?”',
          tokens: ['Entschuldigung', 'könnten', 'Sie', 'das', 'bitte', 'wiederholen'],
          correctAnswer: 'Entschuldigung könnten Sie das bitte wiederholen',
          explanation:
            '„könnten“ ist der Konjunktiv II von „können“ und macht die Bitte höflich. Nachfragen ist an deutschen Universitäten normal und erwünscht.',
          hint: 'Beginne mit „könnten“.',
          vocabularyIds: [],
        },
        consequence: 'Der Dozent erklärt es noch einmal — du verstehst es jetzt.',
      },
    ],
    summary: {
      de: 'Du hast einen Aushang gelesen, eine Wegbeschreibung verstanden, eine Frist erkannt und höflich nachgefragt. Genau diese vier Dinge braucht man im Studium am häufigsten.',
      en: 'You read a notice, understood directions, recognised a deadline and asked politely. Those four things are what you need most at university.',
    },
    relatedLessonId: 'lesson-education',
  },
  /* ------------------------------------------------------------------ 5 */
  {
    id: 'escape-weihnachtsmarkt',
    index: 5,
    titleGerman: 'Auf dem Weihnachtsmarkt',
    titleEnglish: 'At the Christmas market',
    locationGerman: 'Weihnachtsmarkt, Münsterplatz',
    storyGerman:
      'Am Abend gehst du mit Lena auf den Weihnachtsmarkt. Du möchtest Geschenke kaufen, Preise verstehen und am Ende ein Festtagsgespräch führen.',
    storyEnglish:
      'In the evening you go to the Christmas market with Lena. You want to buy presents, understand prices and finally hold a festive conversation.',
    objectives: [
      { de: 'Nach Preisen fragen', en: 'Ask for prices' },
      { de: 'Festwortschatz verstehen', en: 'Understand festival vocabulary' },
      { de: 'Einkäufe machen', en: 'Make purchases' },
      { de: 'Wegbeschreibungen folgen', en: 'Follow directions' },
      { de: 'Eine kulturelle Sprachaufgabe lösen', en: 'Complete a final cultural-language task' },
    ],
    words: [
      { german: 'der Weihnachtsmarkt', english: 'Christmas market' },
      { german: 'das Geschenk', english: 'present' },
      { german: 'der Preis', english: 'price' },
      { german: 'kaufen', english: 'to buy' },
      { german: 'kosten', english: 'to cost' },
      { german: 'der Glühwein', english: 'mulled wine' },
      { german: 'die Kerze', english: 'candle' },
    ],
    vocabularyIds: ['vocab-festivals-04', 'vocab-festivals-07', 'vocab-festivals-02'],
    tasks: [
      {
        id: 'markt-t1',
        situation: 'Stand mit Kerzen: „Handgemachte Kerzen 6,50 € · Große Kerzen 9,90 € · Weihnachtsset (3 Kerzen) 15,00 €“',
        situationEnglish: 'Candle stall: hand-made candles 6.50, large candles 9.90, set of three 15.00.',
        challenge: {
          id: 'markt-c1',
          skill: 'reading',
          difficulty: 'A2',
          prompt: 'Was kostet das Weihnachtsset mit drei Kerzen?',
          promptEnglish: 'How much is the set of three candles?',
          options: ['15,00 Euro', '6,50 Euro', '9,90 Euro'],
          correctAnswer: 0,
          explanation:
            'Drei Preise, drei Produkte: 6,50 € die handgemachte Kerze, 9,90 € die große Kerze, 15,00 € das Set mit drei Kerzen. Zusammenrechnen lohnt beim Einkaufen.',
          hint: 'Suche „Set“.',
          vocabularyIds: ['vocab-festivals-04'],
        },
        consequence: 'Du weißt, welches Geschenk in dein Budget passt.',
      },
      {
        id: 'markt-t2',
        situation: 'Du möchtest ein Geschenk für deine Gastmutter und fragst am Stand.',
        situationEnglish: 'You want a present for your host mother and ask at the stall.',
        challenge: {
          id: 'markt-c2',
          skill: 'grammar',
          difficulty: 'A2',
          prompt: 'Welche Frage ist richtig und höflich?',
          promptEnglish: 'Which question is right and polite?',
          options: [
            'Ich suche ein Geschenk. Was kostet die große Kerze?',
            'Geben Sie mir ein Geschenk, schnell.',
            'Ich will kaufen Geschenk.',
          ],
          correctAnswer: 0,
          explanation:
            '„Ich suche …“ + „Was kostet …?“ ist die natürliche Reihenfolge: erst das Interesse, dann die Frage nach dem Preis. „Ich will kaufen Geschenk“ verletzt die deutsche Satzstellung (das Verb steht an zweiter Stelle).',
          hint: 'Verb an zweiter Stelle.',
          vocabularyIds: ['vocab-festivals-07'],
        },
        consequence: 'Der Verkäufer zeigt dir das Set.',
      },
      {
        id: 'markt-t3',
        situation: 'Lena: „Hast du schon einen Glühwein? Der Stand ist hinter dem Karussell.“',
        situationEnglish: 'Lena says the mulled wine stall is behind the carousel.',
        challenge: {
          id: 'markt-c3',
          skill: 'directions',
          difficulty: 'A2',
          prompt: 'Wo steht der Glühweinstand?',
          promptEnglish: 'Where is the mulled wine stall?',
          options: ['hinter dem Karussell', 'neben der Bibliothek', 'vor der Bäckerei'],
          correctAnswer: 0,
          explanation:
            '„hinter“ = behind, „vor“ = in front of. Bei „hinter“ steht der Dativ: hinter dem Karussell. Bibliothek und Bäckerei sind hier falsche Spuren.',
          hint: 'Suche „hinter“.',
          vocabularyIds: [],
        },
        consequence: 'Du findest den richtigen Stand.',
      },
      {
        id: 'markt-t4',
        situation:
          'Am Ende des Abends fragt Lena: „Und? Wie hat dir der Weihnachtsmarkt gefallen?“',
        situationEnglish: 'At the end Lena asks how you liked the Christmas market.',
        challenge: {
          id: 'markt-c4',
          skill: 'sentence',
          difficulty: 'A2',
          prompt: 'Ordne deine Antwort: „Es war sehr schön, auch wenn es laut war.“',
          promptEnglish: 'Arrange: “It was very nice, even if it was loud.”',
          tokens: ['Es', 'war', 'sehr', 'schön', 'auch', 'wenn', 'es', 'laut', 'war'],
          correctAnswer: 'Es war sehr schön auch wenn es laut war',
          explanation:
            '„auch wenn“ führt einen Nebensatz ein — dort steht das Verb am Ende: auch wenn es laut war. Eine ehrliche Antwort mit einer kleinen Einschränkung ist im Deutschen völlig normal.',
          hint: 'Im Nebensatz steht das Verb am Ende.',
          vocabularyIds: ['vocab-festivals-01'],
        },
        consequence: 'Du beendest den Abend mit einem echten Gespräch auf Deutsch.',
      },
    ],
    summary: {
      de: 'Du hast Preise gelesen, höflich gefragt, einer Wegbeschreibung gefolgt und ein Gespräch über deinen Abend geführt. Damit ist die Reise durch fünf Situationen komplett.',
      en: 'You read prices, asked politely, followed directions and held a conversation about your evening. That completes the journey through five situations.',
    },
    relatedLessonId: 'lesson-festivals',
  },
];

const levelsById = new Map(escapeLevels.map((level) => [level.id, level]));

export function getEscapeLevel(id: string): EscapeLevel | undefined {
  return levelsById.get(id);
}

export const firstEscapeLevel = escapeLevels[0];
