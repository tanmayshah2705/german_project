import type { Difficulty } from '../../types';

/**
 * Der Kulturdetektiv — case data.
 *
 * Every clue is German text the learner has to read. The solution is provable
 * from the clues alone; there is no hidden information and no clue that
 * contradicts another clue.
 *
 * Nationality never determines suspicion, honesty or guilt in these cases — the
 * characters are people with schedules, not cultural stereotypes.
 *
 * Each case is a small piece of logic:
 *   Der verschwundene Schlüssel — a timetable excludes one person, and a tidy-up
 *   sentence tells you where the key ended up.
 *   Das Missverständnis im Café — a price/menu reading mistake explains a
 *   "theft" that never happened.
 */

export interface CaseClue {
  id: string;
  /** German clue text — the learning target. */
  german: string;
  english: string;
  /** Who or what the clue comes from. */
  source: string;
  /** Vocabulary the clue practises. */
  vocabularyIds: string[];
  /** Why the clue matters, revealed after it is discovered. */
  significance: string;
  /** Three graduated hints, from subtle to direct. */
  hints: [string, string, string];
}

export interface CaseQuestion {
  id: string;
  kind: 'comprehension' | 'timeline' | 'vocabulary' | 'dialogue' | 'connection';
  /** German question. */
  prompt: string;
  promptEnglish: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  /** Clues that must be discovered before this question makes sense. */
  requiresClueIds: string[];
}

export interface CaseDeduction {
  prompt: string;
  promptEnglish: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface DetectiveCase {
  id: string;
  title: string;
  titleGerman: string;
  difficulty: Difficulty;
  /** Short German introduction to the case. */
  intro: string;
  introEnglish: string;
  setting: string;
  characters: { name: string; role: string; note: string }[];
  clues: CaseClue[];
  questions: CaseQuestion[];
  deduction: CaseDeduction;
  /** Vocabulary practised across the whole case. */
  vocabularyIds: string[];
  readingObjectives: string[];
}

export const detectiveCases: DetectiveCase[] = [
  {
    id: 'case-schluessel',
    title: 'The Missing Key',
    titleGerman: 'Der verschwundene Schlüssel',
    difficulty: 'A2',
    intro:
      'Ravi studiert seit drei Monaten in Freiburg. Heute Nachmittag wollte er das Haus verlassen — aber sein Schlüssel ist weg. Er hängt nicht am Haken im Gang. Am Nachmittag waren vier Personen in der Wohnung. Lies die Aussagen und finde heraus, wo der Schlüssel ist.',
    introEnglish:
      'Ravi has been studying in Freiburg for three months. This afternoon he wanted to leave the house — but his key is gone. It is not on the hook in the hallway. Four people were in the flat this afternoon. Read the statements and find out where the key is.',
    setting: 'Wohngemeinschaft in Freiburg, Dienstag, 15:00–17:00 Uhr',
    characters: [
      { name: 'Ravi', role: 'Student', note: 'Wohnt seit drei Monaten in der WG. Ist heute Nachmittag in der Küche gewesen.' },
      { name: 'Anna', role: 'Mitbewohnerin', note: 'Studiert und geht oft in die Bibliothek.' },
      { name: 'Lukas', role: 'Mitbewohner', note: 'War den ganzen Nachmittag zu Hause.' },
      { name: 'Frau Müller', role: 'Nachbarin', note: 'Hat einen Zweitschlüssel und gießt die Blumen, wenn niemand da ist.' },
    ],
    clues: [
      {
        id: 'clue-ravi-kueche',
        german:
          'Ravi: „Ich habe um halb vier den Schlüssel genommen, um das Paket anzunehmen. Danach habe ich in der Küche Tee gekocht und in meinem Zimmer gelernt.“',
        english:
          'Ravi: “At half past three I took the key to accept the parcel. After that I made tea in the kitchen and studied in my room.”',
        source: 'Ravi, Mitbewohner',
        vocabularyIds: ['vocab-everyday-08', 'vocab-food-05'],
        significance:
          'Ravi hatte den Schlüssel also selbst und hat ihn nach dem Paket nicht wieder am Haken aufgehängt. „um halb vier“ = 15:30.',
        hints: [
          'Lies die Zeitangabe genau: „halb vier“ ist 15:30, nicht 16:30.',
          'Achte auf die Reihenfolge: erst Paket, dann Tee.',
          'Ravi hat den Schlüssel nach dem Paket nicht zurückgehängt — er liegt irgendwo bei ihm.',
        ],
      },
      {
        id: 'clue-kuechentisch',
        german: 'Ravi: „Als ich Tee gekocht habe, lag der Schlüssel auf dem Küchentisch, neben meiner Tasse.“',
        english: 'Ravi: “While I was making tea, the key was on the kitchen table, next to my cup.”',
        source: 'Ravi, Mitbewohner',
        vocabularyIds: ['vocab-food-03'],
        significance:
          'Damit ist der Schlüssel zuletzt auf dem Küchentisch gesehen worden. Alles, was danach in der Küche passiert ist, ist wichtig.',
        hints: [
          'Merke den Ort: auf dem Küchentisch.',
          '„lag“ (liegen) beschreibt eine Lage, keine Bewegung.',
          'Wer hat den Tisch danach benutzt?',
        ],
      },
      {
        id: 'clue-lukas-tuer',
        german: 'Lukas: „Um vier Uhr hat es geklingelt. Ich habe die Tür geöffnet — das war Frau Müller.“',
        english: 'Lukas: “At four o’clock the bell rang. I opened the door — it was Frau Müller.”',
        source: 'Lukas, Mitbewohner',
        vocabularyIds: ['vocab-everyday-08'],
        significance:
          'Um 16:00 kam Frau Müller ins Haus. Lukas war also zu Hause und hat geöffnet — er hätte den Schlüssel nicht nehmen müssen.',
        hints: [
          '„die Tür öffnen“ = to open the door.',
          'Wer stand um 16:00 vor der Tür?',
          'Lukas war zu Hause — er brauchte keinen Schlüssel.',
        ],
      },
      {
        id: 'clue-anna-bibliothek',
        german: 'Anna: „Ich war um drei Uhr in der Bibliothek und bin erst um halb sechs zurückgekommen.“',
        english: 'Anna: “I was in the library at three and only came back at half past five.”',
        source: 'Anna, Mitbewohnerin',
        vocabularyIds: ['vocab-education-08'],
        significance:
          'Anna war den ganzen Nachmittag weg. Sie kann den Schlüssel nicht angefasst haben — und sie war es auch nicht, die um 16:00 geklingelt hat.',
        hints: [
          'Wann kam Anna zurück?',
          'Von 15:00 bis 17:30 war Anna nicht in der Wohnung.',
          'Damit scheidet Anna als Person am Küchentisch aus.',
        ],
      },
      {
        id: 'clue-mueller-bluemen',
        german: 'Frau Müller: „Ich bin um vier gekommen und habe die Blumen im Gang gegossen.“',
        english: 'Frau Müller: “I arrived at four and watered the flowers in the hallway.”',
        source: 'Frau Müller, Nachbarin',
        vocabularyIds: ['vocab-everyday-05'],
        significance:
          'Frau Müller kam um 16:00 — das passt zu Lukas’ Aussage. Sie war danach in der Wohnung, also auch in der Nähe der Küche.',
        hints: [
          'Vergleiche die Uhrzeit mit Lukas’ Aussage.',
          'Beide Aussagen passen zusammen: 16:00 Uhr.',
          'Frau Müller war die Person, die um 16:00 geklingelt hat.',
        ],
      },
      {
        id: 'clue-mueller-tisch',
        german:
          'Frau Müller: „Der Küchentisch war voller Sachen. Ich habe den Tisch abgewischt und alles in die Schublade gelegt.“',
        english:
          'Frau Müller: “The kitchen table was full of things. I wiped the table and put everything into the drawer.”',
        source: 'Frau Müller, Nachbarin',
        vocabularyIds: ['vocab-food-03'],
        significance:
          'Das ist der entscheidende Satz: Frau Müller hat alles, was auf dem Tisch lag, in die Schublade gelegt. Der Schlüssel lag auf dem Tisch — also liegt er jetzt in der Schublade.',
        hints: [
          '„abwischen“ und „legen“ sind zwei Handlungen: erst der Tisch, dann die Sachen.',
          '„alles“ schließt den Schlüssel mit ein.',
          '„in die Schublade“ (Akkusativ) → danach: „in der Schublade“.',
        ],
      },
      {
        id: 'clue-notiz-haken',
        german: 'Zettel am Kühlschrank, Handschrift von Ravi: „Schlüssel nicht vergessen zurückzuhängen!“',
        english: 'Note on the fridge, Ravi’s handwriting: “Don’t forget to hang the key back!”',
        source: 'Küche, Kühlschrank',
        vocabularyIds: ['vocab-everyday-08'],
        significance:
          'Die Notiz ist von Ravi selbst — sie zeigt nur, dass er es vorhatte. Eine falsche Spur: Sie beweist nicht, dass der Schlüssel am Haken hängt.',
        hints: [
          'Wessen Handschrift ist das?',
          'Die Notiz ist von Ravi, nicht von Anna.',
          'Eine Absicht ist kein Beweis — der Schlüssel hängt nicht am Haken.',
        ],
      },
    ],
    questions: [
      {
        id: 'q-comprehension-1',
        kind: 'comprehension',
        prompt: 'Was bedeutet „um halb vier“?',
        promptEnglish: 'What does “um halb vier” mean?',
        options: ['15:30', '16:30', '15:15'],
        correctAnswer: 0,
        explanation:
          '„halb vier“ heißt auf Deutsch 15:30 — die halbe Stunde VOR vier. Wer hier 16:30 liest, verwechselt die ganze Zeitleiste. Das ist einer der häufigsten Deutschfehler.',
        requiresClueIds: ['clue-ravi-kueche'],
      },
      {
        id: 'q-dialogue-1',
        kind: 'dialogue',
        prompt: 'Lukas sagt: „Um vier Uhr hat es geklingelt. Ich habe die Tür geöffnet.“ Wer stand vor der Tür?',
        promptEnglish: 'Who was at the door at 16:00?',
        options: ['Anna', 'Frau Müller', 'Ravi'],
        correctAnswer: 1,
        explanation:
          'Lukas hat es selbst gesagt, und Frau Müllers Aussage („Ich bin um vier gekommen“) bestätigt es. Anna war zu dieser Zeit noch in der Bibliothek.',
        requiresClueIds: ['clue-lukas-tuer', 'clue-mueller-bluemen'],
      },
      {
        id: 'q-connection-1',
        kind: 'connection',
        prompt: 'Welche Aussage zeigt, dass Anna den Schlüssel nicht genommen haben kann?',
        promptEnglish: 'Which statement shows that Anna cannot have taken the key?',
        options: [
          'Anna war von 15:00 bis 17:30 in der Bibliothek.',
          'Ravi hat Tee gekocht.',
          'Frau Müller hat die Blumen gegossen.',
        ],
        correctAnswer: 0,
        explanation:
          'Wer den ganzen Nachmittag nicht in der Wohnung war, kann den Schlüssel auf dem Küchentisch nicht weggenommen haben. Genau so arbeitet eine Ausschluss-Deduktion.',
        requiresClueIds: ['clue-anna-bibliothek'],
      },
      {
        id: 'q-vocabulary-1',
        kind: 'vocabulary',
        prompt: 'Was bedeutet „die Schublade“?',
        promptEnglish: 'What does “die Schublade” mean?',
        options: ['the drawer', 'the table', 'the lamp'],
        correctAnswer: 0,
        explanation:
          'die Schublade = the drawer. Der Küchentisch is „der Küchentisch“, die Lampe is „die Lampe“.',
        requiresClueIds: ['clue-mueller-tisch'],
      },
      {
        id: 'q-comprehension-2',
        kind: 'comprehension',
        prompt: '„Ich habe den Tisch abgewischt und alles in die Schublade gelegt.“ Was hat Frau Müller mit den Sachen gemacht?',
        promptEnglish: 'What did she do with the things?',
        options: [
          'Sie hat sie in die Schublade gelegt.',
          'Sie hat sie auf den Tisch gestellt.',
          'Sie hat sie weggeworfen.',
        ],
        correctAnswer: 0,
        explanation:
          '„legen“ beschreibt eine Bewegung (wohin?), „liegen“ einen Ort. „in die Schublade gelegt“ → sie sind jetzt in der Schublade. Weggeworfen hat sie nichts.',
        requiresClueIds: ['clue-mueller-tisch'],
      },
      {
        id: 'q-timeline-1',
        kind: 'timeline',
        prompt: 'Welche Reihenfolge ist richtig?',
        promptEnglish: 'Which order is correct?',
        options: [
          'Ravi nimmt den Schlüssel → Frau Müller wischt den Tisch ab → Anna kommt zurück',
          'Frau Müller wischt den Tisch ab → Ravi nimmt den Schlüssel → Anna kommt zurück',
          'Anna kommt zurück → Ravi nimmt den Schlüssel → Frau Müller wischt den Tisch ab',
        ],
        correctAnswer: 0,
        explanation:
          '15:30 Ravi nimmt den Schlüssel, 16:00 kommt Frau Müller und wischt ab, 17:30 kommt Anna. Die Zeitangaben in den Aussagen ergeben genau diese Reihenfolge.',
        requiresClueIds: ['clue-ravi-kueche', 'clue-mueller-tisch', 'clue-anna-bibliothek'],
      },
    ],
    deduction: {
      prompt: 'Wo ist Ravis Schlüssel jetzt?',
      promptEnglish: 'Where is Ravi’s key now?',
      options: [
        'in der Küchenschublade',
        'am Haken im Gang',
        'in der Bibliothek',
        'bei Frau Müller zu Hause',
      ],
      correctAnswer: 0,
      explanation:
        'Beweiskette: Ravi hat den Schlüssel um 15:30 genommen und beim Teekochen auf den Küchentisch gelegt. Frau Müller kam um 16:00 (Lukas’ Aussage und ihre eigene bestätigen das), hat den Tisch abgewischt und „alles“ in die Schublade gelegt. Anna war bis 17:30 in der Bibliothek und Lukas hat selbst geöffnet — keiner von beiden brauchte den Schlüssel. Die Notiz am Kühlschrank ist von Ravi und nur eine Absicht. Der Schlüssel liegt also in der Küchenschublade.',
    },
    vocabularyIds: ['vocab-everyday-08', 'vocab-food-03', 'vocab-education-08', 'vocab-food-01'],
    readingObjectives: [
      'Uhrzeiten verstehen (halb, Viertel nach)',
      'Perfekt mit „haben“ lesen (hat geöffnet, hat gelegt)',
      'Akkusativ nach „in“ erkennen (in die Schublade)',
      'Aussagen vergleichen und ausschließen',
    ],
  },
  {
    id: 'case-cafe',
    title: 'The Misunderstanding in the Café',
    titleGerman: 'Das Missverständnis im Café',
    difficulty: 'A2',
    intro:
      'Im Café Sonne fehlen am Abend zwanzig Euro in der Kasse. Die Kellnerin Mira schwört, sie habe richtig gerechnet. Drei Gäste saßen am Nachmittag am Fenstertisch. Lies die Belege und finde heraus, was wirklich passiert ist.',
    introEnglish:
      'At Café Sonne, twenty euros are missing from the till in the evening. Waitress Mira insists she counted correctly. Three guests sat at the window table in the afternoon. Read the receipts and find out what really happened.',
    setting: 'Café Sonne, Donnerstag, 14:00–18:00 Uhr',
    characters: [
      { name: 'Mira', role: 'Kellnerin', note: 'Arbeitet seit zwei Wochen im Café.' },
      { name: 'Herr Ohlsen', role: 'Gast', note: 'Trinkt jeden Tag um drei Uhr Kaffee.' },
      { name: 'Samira', role: 'Gast', note: 'Hat mit einer Gruppe studiert.' },
      { name: 'Tom', role: 'Gast', note: 'Hat nur ein Wasser bestellt.' },
    ],
    clues: [
      {
        id: 'clue-kasse',
        german: 'Kassenbericht: „Kasse 1, Donnerstag: Einnahmen 143,50 Euro. Abends gezählt: 123,50 Euro.“',
        english: 'Till report: “Till 1, Thursday: takings 143.50 euros. Counted in the evening: 123.50 euros.”',
        source: 'Kassenbericht',
        vocabularyIds: ['vocab-everyday-04'],
        significance: 'Es fehlen genau 20,00 Euro — nicht 2,00 und nicht 200. Die Differenz ist genau eine Rechnung.',
        hints: [
          'Rechne: 143,50 minus 123,50.',
          'Die Differenz ist eine runde Summe.',
          '20,00 Euro — genau ein Wert aus der Speisekarte.',
        ],
      },
      {
        id: 'clue-speisekarte',
        german:
          'Speisekarte: „Kaffee 2,80 € · Cappuccino 3,20 € · Kuchen 3,50 € · Mittagsmenü 12,50 € · Familienfrühstück für zwei Personen 20,00 €“',
        english:
          'Menu: coffee 2.80, cappuccino 3.20, cake 3.50, lunch menu 12.50, family breakfast for two 20.00 euros.',
        source: 'Speisekarte',
        vocabularyIds: ['vocab-food-05', 'vocab-food-01'],
        significance: 'Auf der Karte steht genau ein Gericht für 20,00 Euro: das Familienfrühstück für zwei Personen.',
        hints: [
          'Suche den Wert 20,00 € auf der Karte.',
          'Es ist kein Getränk.',
          '„für zwei Personen“ ist wichtig.',
        ],
      },
      {
        id: 'clue-mira',
        german: 'Mira: „Um halb fünf war die Kasse noch vollständig. Ich habe vorher alles zweimal gezählt.“',
        english: 'Mira: “At half past four the till was still complete. I counted everything twice.”',
        source: 'Mira, Kellnerin',
        vocabularyIds: ['vocab-everyday-04'],
        significance: 'Der Fehler ist also nach 16:30 passiert — das schränkt den Zeitraum ein.',
        hints: [
          '„halb fünf“ = 16:30.',
          'Vor 16:30 war die Kasse in Ordnung.',
          'Suche Belege nach 16:30.',
        ],
      },
      {
        id: 'clue-ohlsen',
        german: 'Herr Ohlsen: „Ich war um drei Uhr da und habe einen Kaffee getrunken. Bezahlt habe ich 2,80 Euro.“',
        english: 'Mr Ohlsen: “I was there at three and had a coffee. I paid 2.80 euros.”',
        source: 'Herr Ohlsen, Gast',
        vocabularyIds: ['vocab-food-05'],
        significance: 'Seine Rechnung stimmt mit der Speisekarte überein — und er war vor 16:30 da. Er scheidet aus.',
        hints: [
          '2,80 € ist der Preis für einen Kaffee.',
          'Er war um 15:00 da — vor Mira’s Zählung.',
          'Er hat den richtigen Betrag bezahlt.',
        ],
      },
      {
        id: 'clue-tom',
        german: 'Tom: „Ich habe nur ein Wasser bestellt und mit Karte bezahlt. Der Betrag war 2,50 Euro.“',
        english: 'Tom: “I only ordered a water and paid by card. The amount was 2.50 euros.”',
        source: 'Tom, Gast',
        vocabularyIds: ['vocab-food-05'],
        significance: 'Kartenzahlung erscheint nicht in der Bargeldkasse. Tom kann die fehlenden 20 Euro nicht erklären.',
        hints: [
          '„mit Karte bezahlt“ ist der Schlüssel.',
          'Kartenzahlungen laufen nicht über die Bargeldkasse.',
          'Tom war außerdem nur kurz da.',
        ],
      },
      {
        id: 'clue-samira',
        german:
          'Samira: „Wir waren zu sechs am Fenstertisch und haben um Viertel vor fünf ein Familienfrühstück für zwei Personen bestellt. Wir haben bar bezahlt.“',
        english:
          'Samira: “There were six of us at the window table and at a quarter to five we ordered a family breakfast for two. We paid in cash.”',
        source: 'Samira, Gast',
        vocabularyIds: ['vocab-food-05'],
        significance:
          'Der Betrag (20,00 €), die Uhrzeit (16:45, nach Miras Zählung) und die Zahlungsart (bar) passen genau zu den fehlenden 20 Euro.',
        hints: [
          'Vergleiche Betrag, Uhrzeit und Zahlungsart.',
          '20,00 € — bar — nach 16:30.',
          'Alles passt zur Kasse.',
        ],
      },
      {
        id: 'clue-bon',
        german: 'Gefundener Bon unter dem Fenstertisch: „Familienfrühstück 2 Pers. — 20,00 € — 16:45 — bar“',
        english: 'Receipt found under the window table: “Family breakfast 2 pers. — 20.00 — 16:45 — cash”.',
        source: 'Fenstertisch',
        vocabularyIds: ['vocab-food-01'],
        significance:
          'Der Bon ist gedruckt, aber nicht in der Kasse gebucht worden. Das Frühstück wurde serviert und bar bezahlt, aber der Betrag wurde nie in die Kasse gelegt.',
        hints: [
          'Der Bon existiert, aber die Kasse kennt ihn nicht.',
          'Das Geld wurde bezahlt — es kam nur nicht in die Kasse.',
          'Mira hat das Frühstück serviert, aber nicht gebucht.',
        ],
      },
    ],
    questions: [
      {
        id: 'q2-comprehension-1',
        kind: 'comprehension',
        prompt: 'Wie viel Geld fehlt in der Kasse?',
        promptEnglish: 'How much money is missing?',
        options: ['2,00 Euro', '20,00 Euro', '120,00 Euro'],
        correctAnswer: 1,
        explanation: '143,50 − 123,50 = 20,00 Euro. Rechnen mit Komma-Zahlen ist im Alltag oft nötig.',
        requiresClueIds: ['clue-kasse'],
      },
      {
        id: 'q2-vocabulary-1',
        kind: 'vocabulary',
        prompt: 'Was bedeutet „bar bezahlen“?',
        promptEnglish: 'What does “bar bezahlen” mean?',
        options: ['pay with cash', 'pay by card', 'pay later'],
        correctAnswer: 0,
        explanation:
          'bar = in cash; „mit Karte bezahlen“ ist the other possibility. „Später bezahlen“ heißt „auf Rechnung“ oder „anschreiben“.',
        requiresClueIds: ['clue-samira'],
      },
      {
        id: 'q2-dialogue-1',
        kind: 'dialogue',
        prompt: 'Warum kann Tom die fehlenden 20 Euro nicht erklären?',
        promptEnglish: 'Why can Tom not explain the missing money?',
        options: [
          'Er hat mit Karte bezahlt, und Kartenzahlungen kommen nicht in die Bargeldkasse.',
          'Er war zu lange im Café.',
          'Er hat zu viel bezahlt.',
        ],
        correctAnswer: 0,
        explanation:
          'Ein Kartenbetrag läuft über das Terminal, nicht über die Bargeldkasse. Deshalb kann er die Differenz nicht verursachen.',
        requiresClueIds: ['clue-tom'],
      },
      {
        id: 'q2-timeline-1',
        kind: 'timeline',
        prompt: 'Welche Reihenfolge passt zu den Belegen?',
        promptEnglish: 'Which order matches the receipts?',
        options: [
          'Kaffee (15:00) → Mira zählt (16:30) → Frühstück (16:45) → Abendzählung',
          'Frühstück (16:45) → Kaffee (15:00) → Mira zählt (16:30) → Abendzählung',
          'Mira zählt (16:30) → Kaffee (15:00) → Abendzählung → Frühstück (16:45)',
        ],
        correctAnswer: 0,
        explanation:
          'Nur wenn das Frühstück nach Miras Zählung liegt, kann es die fehlende Summe erklären. Das ist der Kern der Deduktion.',
        requiresClueIds: ['clue-mira', 'clue-samira', 'clue-bon'],
      },
    ],
    deduction: {
      prompt: 'Was ist im Café wirklich passiert?',
      promptEnglish: 'What really happened at the café?',
      options: [
        'Mira hat das Frühstück serviert und kassiert, aber den Betrag nicht in die Kasse gelegt.',
        'Tom hat Geld gestohlen.',
        'Herr Ohlsen hat zu wenig bezahlt.',
      ],
      correctAnswer: 0,
      explanation:
        'Die 20 Euro fehlen, der Bon über genau 20 Euro liegt unter dem Tisch, er ist bar bezahlt und um 16:45 ausgestellt — nach Miras Zählung und vor der Abendzählung. Tom zahlte mit Karte, Herr Ohlsen korrekt 2,80 Euro. Es war also kein Diebstahl, sondern ein Buchungsfehler: Das Geld wurde kassiert, aber nicht in die Kasse gelegt. Es ist ein Missverständnis, kein Verbrechen.',
    },
    vocabularyIds: ['vocab-food-05', 'vocab-everyday-04', 'vocab-food-01'],
    readingObjectives: [
      'Preise und Komma-Zahlen lesen',
      'Zahlungsarten unterscheiden (bar / mit Karte)',
      'Zeitangaben in Belegen auswerten',
      'Eine Ursache aus mehreren Belegen ableiten',
    ],
  },
];

const casesById = new Map(detectiveCases.map((entry) => [entry.id, entry]));

export function getCaseById(id: string): DetectiveCase | undefined {
  return casesById.get(id);
}
