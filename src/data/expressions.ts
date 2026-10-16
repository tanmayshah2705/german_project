import type { ExpressionCategory, FormalityLevel, GermanExpression, Localized } from '../types';

/**
 * Everyday German expressions with the usage information a learner actually
 * needs: how formal it is, where it is used, and what to say instead when the
 * expression is regional, dated or very informal.
 *
 * Regional expressions are always labelled as regional. Nothing here is
 * presented as universal German when it is not.
 */
export const germanExpressions: GermanExpression[] = [
  {
    id: 'expr-guten-tag',
    expression: 'Guten Tag!',
    meaning: { de: 'Höfliche Begrüßung über den ganzen Tag.', en: 'A polite greeting used all day.' },
    formality: 'formal',
    situation: {
      de: 'Im Geschäft, im Büro, bei Behörden — immer passend.',
      en: 'In shops, at the office, at official offices — always appropriate.',
    },
    dialogue: [
      { speaker: 'Kundin', line: 'Guten Tag! Ich suche ein Brötchen.' },
      { speaker: 'Verkäufer', line: 'Guten Tag! Möchten Sie auch ein Brot?' },
    ],
    note: {
      de: '„Guten Tag“ passt bis zum Abend. Nach etwa 18 Uhr sagt man eher „Guten Abend“.',
      en: '“Guten Tag” works until the evening. After roughly 6 p.m. people say “Guten Abend”.',
    },
    category: 'greetings',
    alternative: {
      expression: 'Guten Morgen!',
      note: { de: 'Bis etwa 11 Uhr üblich.', en: 'Common until roughly 11 a.m.' },
    },
    vocabularyIds: ['vocab-etiquette-01', 'vocab-food-02'],
  },
  {
    id: 'expr-hallo',
    expression: 'Hallo!',
    meaning: { de: 'Neutrale, freundliche Begrüßung.', en: 'A neutral, friendly greeting.' },
    formality: 'neutral',
    situation: {
      de: 'Unter Freunden, in der Freizeit, auch im Laden unter Jüngeren.',
      en: 'With friends, in leisure settings, and among younger people in shops.',
    },
    dialogue: [
      { speaker: 'Lena', line: 'Hallo! Bist du auch in der Bibliothek?' },
      { speaker: 'Arjun', line: 'Hallo Lena! Ja, ich lerne für die Prüfung.' },
    ],
    note: {
      de: '„Hallo“ ist fast überall möglich, aber im Bewerbungsgespräch oder beim Amt klingt „Guten Tag“ besser.',
      en: '“Hallo” is possible almost everywhere, but in a job interview or at a public office “Guten Tag” sounds better.',
    },
    category: 'greetings',
    vocabularyIds: ['vocab-education-08', 'vocab-education-03'],
  },
  {
    id: 'expr-gruess-gott',
    expression: 'Grüß Gott!',
    meaning: {
      de: 'Begrüßung, die in Bayern und Baden-Württemberg üblich ist.',
      en: 'A greeting common in Bavaria and Baden-Württemberg.',
    },
    formality: 'neutral',
    situation: {
      de: 'Regional: in Süddeutschland und in Österreich im Alltag weit verbreitet.',
      en: 'Regional: widely used in southern Germany and Austria.',
    },
    dialogue: [
      { speaker: 'Nachbar', line: 'Grüß Gott! Schönes Wetter heute, oder?' },
      { speaker: 'Student', line: 'Grüß Gott! Ja, endlich Sonne.' },
    ],
    note: {
      de: 'Das ist kein religiöses Gespräch, sondern eine normale Begrüßung. In Norddeutschland sagt man das kaum.',
      en: 'This is not a religious conversation but an ordinary greeting. In northern Germany people rarely say it.',
    },
    category: 'greetings',
    alternative: {
      expression: 'Guten Tag!',
      note: {
        de: 'Überall verständlich, wenn dir die regionale Form fremd ist.',
        en: 'Understandable everywhere if the regional form feels unfamiliar.',
      },
    },
    vocabularyIds: ['vocab-etiquette-01'],
  },
  {
    id: 'expr-wie-geht-es',
    expression: 'Wie geht es Ihnen?',
    meaning: { de: 'Höfliche Frage nach dem Befinden.', en: 'A polite “how are you?”.' },
    formality: 'formal',
    situation: {
      de: 'Mit Vorgesetzten, Lehrenden, älteren Personen oder Unbekannten.',
      en: 'With superiors, teachers, older people or strangers.',
    },
    dialogue: [
      { speaker: 'Professorin', line: 'Guten Tag, Herr Sharma. Wie geht es Ihnen?' },
      { speaker: 'Student', line: 'Danke, gut. Und Ihnen?' },
    ],
    note: {
      de: '„Ihnen“ schreibt man groß — es ist die höfliche Form von „dir“. Unter Freunden: „Wie geht es dir?“',
      en: '“Ihnen” is capitalised because it is the polite form of “dir”. Among friends: “Wie geht es dir?”',
    },
    category: 'greetings',
    alternative: {
      expression: 'Wie geht’s?',
      note: { de: 'Kurzform für Freunde.', en: 'Short form for friends.' },
    },
    vocabularyIds: ['vocab-etiquette-01', 'vocab-etiquette-09'],
  },
  {
    id: 'expr-freut-mich',
    expression: 'Freut mich!',
    meaning: { de: 'Ich freue mich, Sie kennenzulernen.', en: 'Nice to meet you.' },
    formality: 'neutral',
    situation: {
      de: 'Nach der Vorstellung einer neuen Person — im Kurs, im Praktikum, im Büro.',
      en: 'After being introduced to someone new — in class, on an internship, at the office.',
    },
    dialogue: [
      { speaker: 'Kollege', line: 'Das ist Frau Weber, unsere neue Kollegin.' },
      { speaker: 'Student', line: 'Freut mich! Ich bin Arjun.' },
    ],
    note: {
      de: 'Die volle Form ist „Freut mich, Sie kennenzulernen“. Mit Handschlag ist das im Büro üblich.',
      en: 'The full form is “Freut mich, Sie kennenzulernen”. A handshake is usual at the office.',
    },
    category: 'introductions',
    alternative: {
      expression: 'Sehr angenehm.',
      note: { de: 'Etwas förmlicher und heute seltener.', en: 'A little more formal and rarer today.' },
    },
    vocabularyIds: ['vocab-etiquette-07', 'vocab-work-04'],
  },
  {
    id: 'expr-ich-heisse',
    expression: 'Ich heiße Arjun Sharma.',
    meaning: { de: 'Sich mit dem Namen vorstellen.', en: 'Introducing yourself by name.' },
    formality: 'neutral',
    situation: {
      de: 'Erster Tag im Kurs, im Wohnheim, bei einer Anmeldung.',
      en: 'First day in class, at a hall of residence, when registering somewhere.',
    },
    dialogue: [
      { speaker: 'Student', line: 'Ich heiße Arjun Sharma. Ich bin neu im Kurs.' },
      { speaker: 'Kommilitonin', line: 'Willkommen! Ich bin Lena.' },
    ],
    note: {
      de: '„Ich bin Arjun“ ist genauso richtig und kürzer. „Mein Name ist …“ klingt etwas formeller.',
      en: '“Ich bin Arjun” is equally correct and shorter. “Mein Name ist …” sounds slightly more formal.',
    },
    category: 'introductions',
    vocabularyIds: ['vocab-education-05', 'vocab-education-06'],
  },
  {
    id: 'expr-entschuldigung-helfen',
    expression: 'Entschuldigung, können Sie mir helfen?',
    meaning: { de: 'Höflich um Hilfe bitten.', en: 'Asking politely for help.' },
    formality: 'formal',
    situation: {
      de: 'Auf der Straße, im Bahnhof, im Gebäude einer Universität.',
      en: 'On the street, at the station, in a university building.',
    },
    dialogue: [
      { speaker: 'Student', line: 'Entschuldigung, können Sie mir helfen? Ich suche Gleis 4.' },
      { speaker: 'Reisender', line: 'Ja, gern. Gehen Sie hier rechts.' },
    ],
    note: {
      de: '„Entschuldigung“ ist der universelle Einstieg: Es entschuldigt, unterbricht höflich und ersetzt auch „sorry“.',
      en: '“Entschuldigung” is the universal opener: it apologises, politely interrupts, and replaces “sorry”.',
    },
    category: 'askingForHelp',
    vocabularyIds: ['vocab-etiquette-09', 'vocab-everyday-06'],
  },
  {
    id: 'expr-wiederholen',
    expression: 'Könnten Sie das bitte wiederholen?',
    meaning: { de: 'Um Wiederholung bitten.', en: 'Asking someone to repeat something.' },
    formality: 'formal',
    situation: {
      de: 'Im Unterricht oder im Gespräch, wenn du etwas nicht verstanden hast.',
      en: 'In class or in conversation when you did not catch something.',
    },
    dialogue: [
      { speaker: 'Dozent', line: 'Die Prüfung ist am Dienstag um zehn Uhr.' },
      { speaker: 'Student', line: 'Könnten Sie das bitte wiederholen? Um wie viel Uhr?' },
      { speaker: 'Dozent', line: 'Um zehn Uhr.' },
    ],
    note: {
      de: '„Wie bitte?“ ist kürzer, klingt aber je nach Tonfall überrascht. „Könnten Sie …“ ist sicherer.',
      en: '“Wie bitte?” is shorter but can sound surprised depending on the tone. “Könnten Sie …” is safer.',
    },
    category: 'askingForHelp',
    alternative: {
      expression: 'Noch einmal, bitte.',
      note: { de: 'Neutral, kurz, höflich.', en: 'Neutral, short, polite.' },
    },
    vocabularyIds: ['vocab-education-03'],
  },
  {
    id: 'expr-ich-verstehe-nicht',
    expression: 'Ich habe das nicht verstanden.',
    meaning: { de: 'Sagen, dass etwas nicht angekommen ist.', en: 'Saying that something did not come across.' },
    formality: 'neutral',
    situation: {
      de: 'Im Kurs, im Gespräch, am Telefon.',
      en: 'In class, in conversation, on the phone.',
    },
    dialogue: [
      { speaker: 'Studentin', line: 'Kommst du morgen zum Sport?' },
      { speaker: 'Student', line: 'Ich habe das nicht verstanden. Morgen um wie viel Uhr?' },
    ],
    note: {
      de: 'Perfekt mit „haben“: verstehen — habe verstanden. Das ist A2-Grammatik und im Alltag sehr nützlich.',
      en: 'Perfect with “haben”: verstehen — habe verstanden. This is A2 grammar and very useful in daily life.',
    },
    category: 'askingForHelp',
    vocabularyIds: ['vocab-education-10'],
  },
  {
    id: 'expr-ich-moechte',
    expression: 'Ich möchte einen Kaffee, bitte.',
    meaning: { de: 'Etwas höflich bestellen.', en: 'Ordering something politely.' },
    formality: 'neutral',
    situation: { de: 'Im Café, im Restaurant, an der Theke.', en: 'In a café, a restaurant, at the counter.' },
    dialogue: [
      { speaker: 'Kellner', line: 'Bitte schön, was möchten Sie?' },
      { speaker: 'Gast', line: 'Ich möchte einen Kaffee, bitte.' },
      { speaker: 'Kellner', line: 'Gerne. Und etwas dazu?' },
    ],
    note: {
      de: '„möchte“ ist die höfliche Form von „will“. „Ich will einen Kaffee“ klingt hart und fast unhöflich.',
      en: '“möchte” is the polite form of “will”. “Ich will einen Kaffee” sounds blunt, almost rude.',
    },
    category: 'orderingFood',
    alternative: {
      expression: 'Ich hätte gern einen Kaffee.',
      note: {
        de: 'Noch etwas höflicher — der Konjunktiv macht den Wunsch weicher.',
        en: 'Even more polite — the subjunctive softens the request.',
      },
    },
    vocabularyIds: ['vocab-food-05', 'vocab-food-02'],
  },
  {
    id: 'expr-bezahlen',
    expression: 'Zahlen, bitte!',
    meaning: { de: 'Um die Rechnung bitten.', en: 'Asking for the bill.' },
    formality: 'neutral',
    situation: { de: 'Im Restaurant oder im Café am Ende des Essens.', en: 'In a restaurant or café at the end of the meal.' },
    dialogue: [
      { speaker: 'Gast', line: 'Zahlen, bitte!' },
      { speaker: 'Kellner', line: 'Zusammen oder getrennt?' },
      { speaker: 'Gast', line: 'Getrennt, bitte.' },
    ],
    note: {
      de: '„Zusammen oder getrennt?“ hört man fast überall in Deutschland — getrennt zahlen ist völlig normal.',
      en: '“Zusammen oder getrennt?” is heard almost everywhere in Germany — paying separately is completely normal.',
    },
    category: 'orderingFood',
    vocabularyIds: ['vocab-food-05'],
  },
  {
    id: 'expr-was-kostet',
    expression: 'Was kostet das?',
    meaning: { de: 'Nach dem Preis fragen.', en: 'Asking the price.' },
    formality: 'neutral',
    situation: { de: 'Im Laden, auf dem Markt, am Stand.', en: 'In a shop, at the market, at a stall.' },
    dialogue: [
      { speaker: 'Kundin', line: 'Was kostet das Brötchen?' },
      { speaker: 'Verkäufer', line: 'Das kostet 80 Cent.' },
      { speaker: 'Kundin', line: 'Dann nehme ich zwei, bitte.' },
    ],
    note: {
      de: 'Auf dem Markt ist „Was macht das?“ ebenfalls üblich, aber „Was kostet das?“ versteht man immer.',
      en: 'At a market “Was macht das?” is also heard, but “Was kostet das?” is always understood.',
    },
    category: 'shopping',
    vocabularyIds: ['vocab-everyday-03', 'vocab-food-02'],
  },
  {
    id: 'expr-groesse',
    expression: 'Haben Sie das in einer anderen Größe?',
    meaning: { de: 'Nach einer anderen Größe fragen.', en: 'Asking for another size.' },
    formality: 'formal',
    situation: { de: 'In einem Bekleidungsgeschäft.', en: 'In a clothes shop.' },
    dialogue: [
      { speaker: 'Kundin', line: 'Haben Sie das in einer anderen Größe?' },
      { speaker: 'Verkäufer', line: 'Ja, welche Größe brauchen Sie?' },
      { speaker: 'Kundin', line: 'Größe 38, bitte.' },
    ],
    note: {
      de: 'Deutsche Größen sind anders als indische oder britische. Im Zweifel einfach anprobieren: „Kann ich das anprobieren?“',
      en: 'German sizes differ from Indian or British ones. When unsure, just try it on: “Kann ich das anprobieren?”',
    },
    category: 'shopping',
    vocabularyIds: ['vocab-everyday-04'],
  },
  {
    id: 'expr-wo-ist-bahnhof',
    expression: 'Wie komme ich zum Bahnhof?',
    meaning: { de: 'Nach dem Weg fragen.', en: 'Asking for directions.' },
    formality: 'neutral',
    situation: { de: 'Auf der Straße oder in einer Bahnhofshalle.', en: 'On the street or in a station hall.' },
    dialogue: [
      { speaker: 'Student', line: 'Entschuldigung, wie komme ich zum Bahnhof?' },
      { speaker: 'Passant', line: 'Gehen Sie hier geradeaus, dann die zweite Straße links.' },
      { speaker: 'Student', line: 'Geradeaus und dann links. Vielen Dank!' },
    ],
    note: {
      de: '„zu“ + Dativ: zum Bahnhof, zur Universität. Die Antwort wiederholt man am besten laut — so merkt man sie sich.',
      en: '“zu” takes the dative: zum Bahnhof, zur Universität. It helps to repeat the answer aloud — that is how it sticks.',
    },
    category: 'directions',
    vocabularyIds: ['vocab-everyday-06', 'vocab-everyday-02'],
  },
  {
    id: 'expr-vorlesung',
    expression: 'Wann beginnt die Vorlesung?',
    meaning: { de: 'Nach dem Zeitpunkt einer Veranstaltung fragen.', en: 'Asking when a class or lecture starts.' },
    formality: 'neutral',
    situation: { de: 'An der Universität, im Seminar, im Sekretariat.', en: 'At university, in a seminar, at the office.' },
    dialogue: [
      { speaker: 'Student', line: 'Wann beginnt die Vorlesung?' },
      { speaker: 'Kommilitone', line: 'Um neun Uhr im Hörsaal 3.' },
    ],
    note: {
      de: 'Deutsche Uhrzeiten sind oft 24-Stunden-Zeiten: „18:30“ sagt man „achtzehn Uhr dreißig“.',
      en: 'German times are often 24-hour: “18:30” is said “achtzehn Uhr dreißig”.',
    },
    category: 'university',
    vocabularyIds: ['vocab-education-06', 'vocab-everyday-10'],
  },
  {
    id: 'expr-bibliothek',
    expression: 'Wo finde ich die Bibliothek?',
    meaning: { de: 'Nach einem Raum oder Gebäude fragen.', en: 'Asking where to find a room or building.' },
    formality: 'neutral',
    situation: { de: 'Auf dem Campus, im Hauptgebäude.', en: 'On campus, in the main building.' },
    dialogue: [
      { speaker: 'Student', line: 'Entschuldigung, wo finde ich die Bibliothek?' },
      { speaker: 'Mitarbeiterin', line: 'Im zweiten Stock, am Ende des Ganges.' },
    ],
    note: {
      de: '„Wo finde ich …?“ ist höflicher als „Wo ist …?“ und funktioniert in Gebäuden und Städten.',
      en: '“Wo finde ich …?” is more polite than “Wo ist …?” and works in buildings and cities.',
    },
    category: 'university',
    vocabularyIds: ['vocab-education-08'],
  },
  {
    id: 'expr-pause',
    expression: 'Haben Sie kurz Zeit?',
    meaning: { de: 'Um ein kurzes Gespräch bitten.', en: 'Asking for a short conversation.' },
    formality: 'formal',
    situation: { de: 'Im Büro bei der Betreuerin oder beim Vorgesetzten.', en: 'At the office with your supervisor.' },
    dialogue: [
      { speaker: 'Student', line: 'Guten Tag, Frau Weber. Haben Sie kurz Zeit?' },
      { speaker: 'Betreuerin', line: 'Ja, in der Pause. Passt das?' },
    ],
    note: {
      de: '„Pause“ ist im deutschen Arbeitsalltag heilig: In der Mittagspause werden oft keine Termine gemacht.',
      en: '“Pause” is almost sacred in German working life: meetings are rarely scheduled during the lunch break.',
    },
    category: 'work',
    vocabularyIds: ['vocab-work-08', 'vocab-everyday-10'],
  },
  {
    id: 'expr-termin',
    expression: 'Können wir einen Termin machen?',
    meaning: { de: 'Um einen Termin bitten.', en: 'Asking for an appointment.' },
    formality: 'formal',
    situation: {
      de: 'Sprechstunde, Arztpraxis, Sekretariat, Bank.',
      en: 'Office hours, a doctor’s practice, a secretary’s office, a bank.',
    },
    dialogue: [
      { speaker: 'Student', line: 'Können wir einen Termin machen?' },
      { speaker: 'Sekretärin', line: 'Klar. Dienstag um vierzehn Uhr?' },
      { speaker: 'Student', line: 'Dienstag passt gut. Danke.' },
    ],
    note: {
      de: 'Ohne Termin geht in Deutschland wenig — auch für kurze Fragen ist ein Termin üblich.',
      en: 'Little happens in Germany without an appointment — even short questions are usually scheduled.',
    },
    category: 'politeRequests',
    vocabularyIds: ['vocab-everyday-10', 'vocab-work-05'],
  },
  {
    id: 'expr-koennten-sie',
    expression: 'Könnten Sie mir bitte helfen?',
    meaning: { de: 'Sehr höfliche Bitte.', en: 'A very polite request.' },
    formality: 'formal',
    situation: {
      de: 'Wenn du jemanden wirklich um etwas bitten musst.',
      en: 'When you really need someone to do something for you.',
    },
    dialogue: [
      { speaker: 'Student', line: 'Könnten Sie mir bitte helfen? Ich finde mein Formular nicht.' },
      { speaker: 'Mitarbeiter', line: 'Natürlich. Welches Formular brauchen Sie?' },
    ],
    note: {
      de: 'Der Konjunktiv II („könnten“, „würden“, „hätten“) ist der normale Weg, im Deutschen höflich zu sein.',
      en: 'The subjunctive II (“könnten”, “würden”, “hätten”) is the normal way to be polite in German.',
    },
    category: 'politeRequests',
    alternative: {
      expression: 'Kannst du mir bitte helfen?',
      note: { de: 'Für Freunde und Familie.', en: 'For friends and family.' },
    },
    vocabularyIds: ['vocab-etiquette-06', 'vocab-etiquette-04'],
  },
  {
    id: 'expr-alles-klar',
    expression: 'Alles klar!',
    meaning: { de: 'Verstanden / geht in Ordnung.', en: 'Understood / all good.' },
    formality: 'informal',
    situation: {
      de: 'Unter Freunden, unter Kollegen, auch im Laden an der Kasse.',
      en: 'Among friends, among colleagues, even at the till.',
    },
    dialogue: [
      { speaker: 'Mitbewohnerin', line: 'Ich kaufe Brot und Milch. Brauchst du etwas?' },
      { speaker: 'Student', line: 'Alles klar, danke!' },
    ],
    note: {
      de: '„Alles klar“ ist extrem häufig und nicht unhöflich — in einem formellen Brief schreibt man es aber nicht.',
      en: '“Alles klar” is extremely common and not rude — but you would not write it in a formal letter.',
    },
    category: 'informal',
    alternative: {
      expression: 'In Ordnung, danke.',
      note: { de: 'Neutral und überall sicher.', en: 'Neutral and safe everywhere.' },
    },
    vocabularyIds: ['vocab-everyday-01'],
  },
  {
    id: 'expr-was-geht',
    expression: 'Was geht?',
    meaning: {
      de: 'Informelle Begrüßung unter jungen Leuten — etwa „Was läuft?“',
      en: 'An informal greeting among young people — roughly “What’s up?”',
    },
    formality: 'informal',
    situation: {
      de: 'Jugendsprache, unter Freunden. Nicht bei Erwachsenen, die man siezt.',
      en: 'Youth language, among friends. Not with adults you address formally.',
    },
    dialogue: [
      { speaker: 'Freund', line: 'Hey, was geht?' },
      { speaker: 'Student', line: 'Nicht viel. Und bei dir?' },
    ],
    note: {
      de: '„Was geht?“ ist stark situationsabhängig und klingt bei unbekannten oder älteren Personen seltsam. Neutral ist „Wie geht es dir?“',
      en: '“Was geht?” depends heavily on the situation and sounds odd with strangers or older people. “Wie geht es dir?” is the neutral choice.',
    },
    category: 'informal',
    alternative: {
      expression: 'Wie geht es dir?',
      note: { de: 'Neutral, immer verständlich.', en: 'Neutral and always understandable.' },
    },
    vocabularyIds: ['vocab-etiquette-02'],
  },
  {
    id: 'expr-genau',
    expression: 'Genau!',
    meaning: { de: 'Zustimmung — genau so ist es.', en: 'Agreement — exactly.' },
    formality: 'neutral',
    situation: { de: 'Im Gespräch, im Unterricht, bei einer Erklärung.', en: 'In conversation, in class, during an explanation.' },
    dialogue: [
      { speaker: 'Kursleiterin', line: 'Der Zug fährt von Gleis 4, oder?' },
      { speaker: 'Student', line: 'Genau!' },
    ],
    note: {
      de: '„Genau“ hört man in Deutschland sehr oft und bedeutet Zustimmung, nicht „approximately“. Für „ungefähr“ sagt man „etwa“ oder „circa“.',
      en: '“Genau” is heard very often in Germany and means agreement, not “approximately”. For “approximately” use “etwa” or “circa”.',
    },
    category: 'reactions',
    vocabularyIds: ['vocab-everyday-06'],
  },
  {
    id: 'expr-ach-so',
    expression: 'Ach so!',
    meaning: { de: 'Jetzt verstehe ich es.', en: 'Oh, I see now.' },
    formality: 'informal',
    situation: { de: 'Nach einer Erklärung, wenn dir etwas klar wird.', en: 'After an explanation, when something clicks.' },
    dialogue: [
      { speaker: 'Tutor', line: 'Der Bus fährt am Samstag nur jede Stunde.' },
      { speaker: 'Student', line: 'Ach so! Deshalb sind alle früher losgefahren.' },
    ],
    note: {
      de: 'Kein Widerspruch und keine Enttäuschung — „ach so“ ist einfach Interesse und Verstehen.',
      en: 'It is not a contradiction or disappointment — “ach so” simply signals interest and understanding.',
    },
    category: 'reactions',
    vocabularyIds: ['vocab-everyday-06'],
  },
  {
    id: 'expr-vielen-dank',
    expression: 'Vielen Dank!',
    meaning: { de: 'Starker, höflicher Dank.', en: 'A strong, polite thank-you.' },
    formality: 'neutral',
    situation: { de: 'Überall — im Laden, im Büro, nach Hilfe.', en: 'Anywhere — in a shop, at the office, after help.' },
    dialogue: [
      { speaker: 'Student', line: 'Vielen Dank für Ihre Hilfe!' },
      { speaker: 'Mitarbeiterin', line: 'Gern geschehen.' },
    ],
    note: {
      de: 'Die Antwort auf Dank ist „Gern geschehen“ oder einfach „Bitte“. „Bitte“ bedeutet im Deutschen sowohl „please“ als auch „you’re welcome“.',
      en: 'The reply to thanks is “Gern geschehen” or simply “Bitte”. “Bitte” in German means both “please” and “you’re welcome”.',
    },
    category: 'reactions',
    vocabularyIds: ['vocab-etiquette-06', 'vocab-etiquette-08'],
  },
  {
    id: 'expr-verabredung',
    expression: 'Hast du am Samstag Zeit? Wir könnten etwas machen.',
    meaning: { de: 'Freundschaftlich etwas vorschlagen.', en: 'Suggesting something in a friendly way.' },
    formality: 'informal',
    situation: { de: 'Mit Freunden, Mitbewohnern, Kommilitonen.', en: 'With friends, flatmates, fellow students.' },
    dialogue: [
      { speaker: 'Lena', line: 'Hast du am Samstag Zeit? Wir könnten auf den Markt gehen.' },
      { speaker: 'Student', line: 'Am Samstag? Ja, gern. Um zehn?' },
      { speaker: 'Lena', line: 'Perfekt.' },
    ],
    note: {
      de: 'Deutsche Verabredungen sind oft konkret: Man nennt Zeit und Ort. „Wir sollten mal etwas machen“ bleibt meistens ein Plan ohne Termin.',
      en: 'German arrangements are often concrete: you name a time and place. “Wir sollten mal etwas machen” usually stays a plan without a date.',
    },
    category: 'informal',
    vocabularyIds: ['vocab-etiquette-05', 'vocab-everyday-03'],
  },
];

export const expressionCategories: { id: ExpressionCategory; label: Localized }[] = [
  { id: 'greetings', label: { de: 'Begrüßungen', en: 'Greetings' } },
  { id: 'introductions', label: { de: 'Sich vorstellen', en: 'Introductions' } },
  { id: 'askingForHelp', label: { de: 'Um Hilfe bitten', en: 'Asking for help' } },
  { id: 'orderingFood', label: { de: 'Essen bestellen', en: 'Ordering food' } },
  { id: 'shopping', label: { de: 'Einkaufen', en: 'Shopping' } },
  { id: 'directions', label: { de: 'Wegbeschreibung', en: 'Directions' } },
  { id: 'university', label: { de: 'Universität', en: 'University' } },
  { id: 'work', label: { de: 'Arbeit', en: 'Work' } },
  { id: 'politeRequests', label: { de: 'Höfliche Bitten', en: 'Polite requests' } },
  { id: 'informal', label: { de: 'Umgangssprache', en: 'Informal language' } },
  { id: 'reactions', label: { de: 'Reaktionen', en: 'Reactions' } },
];

export const formalityLabels: Record<FormalityLevel, Localized> = {
  informal: { de: 'Umgangssprache', en: 'Informal' },
  neutral: { de: 'Neutral', en: 'Neutral' },
  formal: { de: 'Höflich / formell', en: 'Polite / formal' },
};

const expressionById = new Map(germanExpressions.map((expression) => [expression.id, expression]));

export function getExpressionById(id: string): GermanExpression | undefined {
  return expressionById.get(id);
}

export function getExpressionsByCategory(category: ExpressionCategory): GermanExpression[] {
  return germanExpressions.filter((expression) => expression.category === category);
}
