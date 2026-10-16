import type { Festival } from '../types';
import { imagesFor } from './images';

const [germanyFestivalImage] = imagesFor('germany:festivals');
const [indiaFestivalImage] = imagesFor('india:festivals');

/**
 * Festivals from Germany and India, written for German learners.
 *
 * Two rules shape this data:
 *  - No festival is presented as something everybody in a country celebrates.
 *  - Nothing claims that two festivals are "the same" because they share a
 *    theme. Comparisons name what is shared and what stays distinct.
 * Dates are given as periods (not invented exact dates); several festivals
 * follow a lunar or liturgical calendar and move every year.
 */
export const festivals: Festival[] = [
  {
    id: 'fest-weihnachten',
    name: 'Weihnachten',
    nameGerman: 'Weihnachten',
    culture: 'germany',
    period: { de: 'Ende Dezember (24.–26.12.)', en: 'Late December (24–26 Dec)' },
    description: {
      de: 'Weihnachten ist in Deutschland das wichtigste Familienfest des Jahres. Am 24. Dezember, dem Heiligabend, kommt die Familie zusammen; die Geschenke werden meist am Abend ausgepackt.',
      en: 'Christmas is the most important family celebration of the year in Germany. On 24 December, Christmas Eve, the family gathers and presents are usually opened in the evening.',
    },
    significance: {
      de: 'Für viele ist es ein christliches Fest, für andere vor allem eine Zeit mit der Familie. Beides gibt es — nicht jede Familie feiert religiös, fast alle treffen sich.',
      en: 'For many it is a Christian festival, for others mainly a time with family. Both exist — not every family celebrates religiously, almost all get together.',
    },
    traditions: [
      { de: 'Der Weihnachtsbaum wird oft am 24. Dezember geschmückt.', en: 'The Christmas tree is often decorated on 24 December.' },
      { de: 'Viele Familien gehen in die Christmette oder zum Gottesdienst.', en: 'Many families attend a church service on Christmas Eve.' },
      { de: 'Am 25. und 26. Dezember besucht man Verwandte.', en: 'On 25 and 26 December people visit relatives.' },
    ],
    food: {
      de: 'Kartoffelsalat mit Würstchen am 24. Dezember, Gans oder Ente am 25. Dezember, viele Plätzchen im Advent.',
      en: 'Potato salad with sausages on 24 December, goose or duck on 25 December, and lots of biscuits during Advent.',
    },
    vocabularyIds: ['vocab-festivals-01', 'vocab-festivals-02', 'vocab-festivals-07', 'vocab-festivals-08'],
    readingGerman:
      'Am 24. Dezember ist Heiligabend. Viele Familien schmücken am Nachmittag den Weihnachtsbaum und kochen zusammen. Am Abend gibt es Geschenke, danach essen alle Kartoffelsalat mit Würstchen. Am nächsten Tag besuchen wir die Großeltern.',
    readingEnglish:
      'On 24 December it is Christmas Eve. Many families decorate the Christmas tree in the afternoon and cook together. In the evening there are presents, afterwards everyone eats potato salad with sausages. The next day we visit the grandparents.',
    comparisonNote: {
      de: 'Weihnachten und Diwali sind keine „dasselbe Fest in zwei Ländern“: Weihnachten ist ein christliches Fest mit festem Datum, Diwali ein hinduistisches Lichterfest nach dem Mondkalender. Gemeinsam sind Lichter, Familie und Süßigkeiten — die religiöse Bedeutung bleibt unterschiedlich.',
      en: 'Christmas and Diwali are not “the same festival in two countries”: Christmas is a Christian festival with a fixed date, Diwali a Hindu festival of lights dated by the lunar calendar. Lights, family and sweets are shared — the religious meaning is not.',
    },
    image: germanyFestivalImage,
  },
  {
    id: 'fest-weihnachtsmarkt',
    name: 'Weihnachtsmarkt',
    nameGerman: 'Weihnachtsmarkt',
    culture: 'germany',
    period: { de: 'Ende November bis 23. Dezember', en: 'Late November to 23 December' },
    description: {
      de: 'In fast jeder deutschen Stadt gibt es im Advent einen Weihnachtsmarkt mit Holzbuden, Lichtern und Glühwein.',
      en: 'In almost every German town there is a Christmas market during Advent, with wooden stalls, lights and mulled wine.',
    },
    significance: {
      de: 'Der Markt ist ein Treffpunkt: Man geht mit Kolleginnen, Freundinnen oder der Familie eine Runde über den Markt.',
      en: 'The market is a meeting place: people go for a round with colleagues, friends or family.',
    },
    traditions: [
      { de: 'Glühwein oder Kinderpunsch trinken und dabei stehen.', en: 'Drinking mulled wine or children’s punch while standing.' },
      { de: 'Lebkuchen, gebrannte Mandeln und Bratwurst kaufen.', en: 'Buying gingerbread, roasted almonds and bratwurst.' },
      { de: 'Auf vielen Märkten gibt es ein Karussell für Kinder.', en: 'Many markets have a carousel for children.' },
    ],
    food: { de: 'Bratwurst, Reibekuchen, gebrannte Mandeln, Glühwein.', en: 'Bratwurst, potato fritters, roasted almonds, mulled wine.' },
    vocabularyIds: ['vocab-festivals-04', 'vocab-festivals-07', 'vocab-food-02'],
    readingGerman:
      'Der Weihnachtsmarkt beginnt um elf Uhr und schließt um einundzwanzig Uhr. Ich möchte zwei Glühwein, bitte. Der Stand ist neben dem Karussell.',
    readingEnglish:
      'The Christmas market opens at eleven and closes at nine in the evening. I would like two mulled wines, please. The stall is next to the carousel.',
    comparisonNote: {
      de: 'Weihnachtsmärkte ähneln in ihrer Funktion indischen Jahrmärkten oder Festmärkten: Man kauft Essen, trifft Leute und geht mit der Familie hin. Die Anlässe sind aber verschieden.',
      en: 'In function, Christmas markets resemble Indian fun fairs or festival markets: buying food, meeting people, going with family. The occasions differ.',
    },
    image: germanyFestivalImage,
  },
  {
    id: 'fest-oktoberfest',
    name: 'Oktoberfest',
    nameGerman: 'Oktoberfest',
    culture: 'germany',
    period: { de: 'Mitte September bis Anfang Oktober', en: 'Mid-September to early October' },
    description: {
      de: 'Das Münchner Oktoberfest ist das größte Volksfest der Welt. Es ist ein regionales bayerisches Fest, kein bundesweiter Feiertag.',
      en: 'The Munich Oktoberfest is the largest fun fair in the world. It is a regional Bavarian festival, not a nationwide holiday.',
    },
    significance: {
      de: 'Für München ist es wirtschaftlich und kulturell bedeutend. In anderen Bundesländern gibt es eigene Volksfeste, etwa die Cannstatter Wasen in Stuttgart.',
      en: 'It matters economically and culturally for Munich. Other federal states have their own fairs, such as the Cannstatter Wasen in Stuttgart.',
    },
    traditions: [
      { de: 'Tracht: Lederhose und Dirndl sind auf dem Fest üblich.', en: 'Traditional dress: lederhosen and dirndl are common at the festival.' },
      { de: 'Bier in Maßkrügen (ein Liter).', en: 'Beer in one-litre mugs called Maß.' },
      { de: 'Blasmusik und Fahrgeschäfte auf der Wiesn.', en: 'Brass music and fairground rides on the Wiesn.' },
    ],
    food: { de: 'Hendl (Brathähnchen), Brezn, Weißwurst, Kaiserschmarrn.', en: 'Roast chicken, pretzels, white sausage, shredded pancake.' },
    vocabularyIds: ['vocab-festivals-01', 'vocab-festivals-08', 'vocab-food-05'],
    readingGerman:
      'Auf dem Oktoberfest trägt viele Leute eine Tracht. Eine Maß Bier kostet über zehn Euro. Ich nehme lieber eine Brezn und ein Wasser.',
    readingEnglish:
      'Many people wear traditional dress at the Oktoberfest. A litre of beer costs over ten euros. I would rather have a pretzel and a water.',
    comparisonNote: {
      de: 'Anders als religiöse Feste ist das Oktoberfest ein Volksfest. Es ist mit bayerischer Identität verbunden — nicht mit „deutscher Kultur“ insgesamt.',
      en: 'Unlike religious festivals, the Oktoberfest is a people’s fair. It is tied to Bavarian identity — not to “German culture” as a whole.',
    },
  },
  {
    id: 'fest-karneval',
    name: 'Karneval / Fasching',
    nameGerman: 'Karneval',
    culture: 'germany',
    period: { de: 'November bis Februar, Höhepunkt im Februar', en: 'November to February, peak in February' },
    description: {
      de: 'Karneval ist die „fünfte Jahreszeit“. Besonders im Rheinland und in Teilen Süddeutschlands (dort Fasching) wird mit Kostümen gefeiert.',
      en: 'Carnival is the “fifth season”. It is celebrated with costumes especially in the Rhineland and in parts of southern Germany (there called Fasching).',
    },
    significance: {
      de: 'Karneval ist regional sehr unterschiedlich: In Köln und Mainz ist er groß, in Norddeutschland kleiner oder gar nicht präsent.',
      en: 'Carnival differs strongly by region: it is large in Cologne and Mainz, smaller or absent in northern Germany.',
    },
    traditions: [
      { de: 'Kostüme und Masken, Umzüge am Rosenmontag.', en: 'Costumes and masks, parades on Rose Monday.' },
      { de: 'Der Karnevalsverein und der Elferrat.', en: 'The carnival club and its council of eleven.' },
      { de: 'Büttenreden und Kamelle (Süßigkeiten) beim Umzug.', en: 'Comic speeches and sweets thrown during the parade.' },
    ],
    food: { de: 'Krapfen (Berliner Pfannkuchen), Reibekuchen, Altbier.', en: 'Doughnuts, potato fritters, altbier.' },
    vocabularyIds: ['vocab-festivals-02', 'vocab-festivals-10'],
    readingGerman:
      'Am Rosenmontag ziehen die Kostüme durch die Stadt. Die Kinder rufen „Kamelle!“ und sammeln Süßigkeiten. Danach isst die Familie Krapfen.',
    readingEnglish:
      'On Rose Monday the costumes parade through the city. Children shout “Kamelle!” and collect sweets. Afterwards the family eats doughnuts.',
    comparisonNote: {
      de: 'Karneval und Holi haben beide Farben, Kostüme und Ausgelassenheit. Holi ist aber ein hinduistisches Fest mit religiösem Ursprung, Karneval ist eine katholisch geprägte Fastnachtszeit.',
      en: 'Carnival and Holi both involve colour, costumes and exuberance. Holi, however, is a Hindu festival with religious origins, while Carnival is a carnival season shaped by Catholic tradition.',
    },
  },
  {
    id: 'fest-ostern',
    name: 'Ostern',
    nameGerman: 'Ostern',
    culture: 'germany',
    period: { de: 'März oder April (bewegliches Datum)', en: 'March or April (movable date)' },
    description: {
      de: 'Ostern ist das wichtigste Fest im christlichen Kalender. Der Termin richtet sich nach dem Mond und liegt immer auf einem Sonntag.',
      en: 'Easter is the most important festival in the Christian calendar. Its date follows the moon and always falls on a Sunday.',
    },
    significance: {
      de: 'Der Karfreitag ist in Deutschland ein stiller Feiertag: Tanzveranstaltungen sind vielerorts verboten.',
      en: 'Good Friday is a quiet public holiday in Germany: dance events are banned in many places.',
    },
    traditions: [
      { de: 'Eier bemalen und verstecken, Kinder suchen sie.', en: 'Painting and hiding eggs, which children then search for.' },
      { de: 'Osterfeuer in vielen Dörfern.', en: 'Easter bonfires in many villages.' },
      { de: 'Der Osterhase bringt die Süßigkeiten.', en: 'The Easter bunny brings the sweets.' },
    ],
    food: { de: 'Osterlamm (Rührkuchen in Lammform), gefärbte Eier, Hefezopf.', en: 'Easter lamb cake, coloured eggs, braided yeast bread.' },
    vocabularyIds: ['vocab-festivals-01', 'vocab-festivals-09', 'vocab-family-01'],
    readingGerman:
      'Am Sonntag suchen die Kinder bunte Eier im Garten. Der Osterhase hat sie versteckt. Zum Frühstück gibt es Hefezopf und gefärbte Eier.',
    readingEnglish:
      'On Sunday the children search for colourful eggs in the garden. The Easter bunny hid them. For breakfast there is braided bread and coloured eggs.',
    comparisonNote: {
      de: 'Ostern und Pongal sind beide Erntefeste — Ostern im christlichen, Pongal im tamilischen Kalender. Beide danken für die Ernte, aber die Religion und die Jahreszeit sind verschieden.',
      en: 'Easter and Pongal are both harvest festivals — Easter in the Christian calendar, Pongal in the Tamil one. Both give thanks for the harvest, but the religion and the season differ.',
    },
  },
  {
    id: 'fest-diwali',
    name: 'Diwali',
    nameGerman: 'Diwali',
    culture: 'india',
    period: { de: 'Oktober oder November (Mondkalender)', en: 'October or November (lunar calendar)' },
    description: {
      de: 'Diwali ist das Lichterfest. Kleine Öllampen (Diyas) stehen vor Häusern, auf Balkonen und in Geschäften.',
      en: 'Diwali is the festival of lights. Small oil lamps (diyas) are placed in front of houses, on balconies and in shops.',
    },
    significance: {
      de: 'Diwali wird von Hindus, Jains, Sikhs und Buddhisten gefeiert — mit unterschiedlichen Geschichten. Ein „Weihnachten Indiens“ ist Diwali nicht.',
      en: 'Diwali is celebrated by Hindus, Jains, Sikhs and Buddhists — each with different stories. Diwali is not “India’s Christmas”.',
    },
    traditions: [
      { de: 'Diyas anzünden und Rangoli vor der Tür legen.', en: 'Lighting diyas and drawing rangoli in front of the door.' },
      { de: 'Neue Kleidung und Süßigkeiten für Familie und Nachbarn.', en: 'New clothes and sweets for family and neighbours.' },
      { de: 'Gebete, teilweise Feuerwerk.', en: 'Prayers, and in some places fireworks.' },
    ],
    food: { de: 'Süßigkeiten wie Laddu und Barfi, herzhafte Snacks.', en: 'Sweets such as laddu and barfi, plus savoury snacks.' },
    vocabularyIds: ['vocab-festivals-04', 'vocab-festivals-05', 'vocab-festivals-07'],
    readingGerman:
      'Zu Diwali zünden wir am Abend Diyas an. Wir tragen neue Kleidung, besuchen die Familie und verteilen Süßigkeiten. Die Straße ist hell und laut.',
    readingEnglish:
      'At Diwali we light diyas in the evening. We wear new clothes, visit family and hand out sweets. The street is bright and loud.',
    comparisonNote: {
      de: 'Diwali und Weihnachten teilen Lichter, Familie und Süßigkeiten. Weihnachten ist ein christliches Fest mit festem Datum, Diwali folgt dem Mondkalender und wird von mehreren Religionen unterschiedlich gedeutet.',
      en: 'Diwali and Christmas share lights, family and sweets. Christmas is a Christian festival on a fixed date; Diwali follows the lunar calendar and carries different meanings in several religions.',
    },
    image: indiaFestivalImage,
  },
  {
    id: 'fest-holi',
    name: 'Holi',
    nameGerman: 'Holi',
    culture: 'india',
    period: { de: 'März, am Tag nach dem Vollmond', en: 'March, the day after the full moon' },
    description: {
      de: 'Holi ist das Frühlingsfest der Farben. Am Tag des Holi werfen Menschen farbiges Pulver und Wasser.',
      en: 'Holi is the spring festival of colours. On the day of Holi people throw coloured powder and water.',
    },
    significance: {
      de: 'Erzählt wird die Geschichte von Holika und Prahlad, daneben feiert man den Beginn des Frühlings und die Überwindung von Streit.',
      en: 'It tells the story of Holika and Prahlad, and it also marks the start of spring and the settling of quarrels.',
    },
    traditions: [
      { de: 'Gulal (Farbpulver) und Wasser auf Straßen und Plätzen.', en: 'Gulal (colour powder) and water in streets and squares.' },
      { de: 'Ein Lagerfeuer am Abend vorher, Holika Dahan.', en: 'A bonfire the evening before, called Holika Dahan.' },
      { de: 'Man besucht Freunde, auch ohne Einladung.', en: 'People visit friends, sometimes without an invitation.' },
    ],
    food: { de: 'Süßigkeiten wie Gujiya, Getränke wie Thandai.', en: 'Sweets such as gujiya, drinks such as thandai.' },
    vocabularyIds: ['vocab-festivals-06', 'vocab-festivals-02', 'vocab-festivals-05'],
    readingGerman:
      'Am Morgen ziehen wir weiße Kleidung an — am Abend ist sie bunt. Nach Holi besuchen wir Freunde und essen Gujiya zusammen.',
    readingEnglish:
      'In the morning we put on white clothes — by evening they are colourful. After Holi we visit friends and eat gujiya together.',
    comparisonNote: {
      de: 'Wie Karneval hat Holi Kostüme, Kostümfarben und Umzüge im öffentlichen Raum. Der Anlass ist aber ein anderes Fest mit religiösem Hintergrund.',
      en: 'Like Carnival, Holi has costumes, colour and public processions. But the occasion is a different festival with a religious background.',
    },
  },
  {
    id: 'fest-ganesh-chaturthi',
    name: 'Ganesh Chaturthi',
    nameGerman: 'Ganesh Chaturthi',
    culture: 'india',
    period: { de: 'August oder September, zehn Tage lang', en: 'August or September, lasting ten days' },
    description: {
      de: 'Das Fest ehrt Ganesha, den Gott mit dem Elefantenkopf. Besonders in Maharashtra stehen grosse Figuren in Zelten und auf Strassen.',
      en: 'The festival honours Ganesha, the god with the elephant head. Especially in Maharashtra large statues stand in tents and on streets.',
    },
    significance: {
      de: 'Das Fest ist überall in Indien bekannt, die größten Feiern gibt es aber in Mumbai und Pune.',
      en: 'The festival is known across India, but the largest celebrations take place in Mumbai and Pune.',
    },
    traditions: [
      { de: 'Ganesha-Figuren aufstellen und täglich besuchen.', en: 'Installing Ganesha statues and visiting them daily.' },
      { de: 'Am letzten Tag werden die Figuren ins Wasser gebracht.', en: 'On the last day the statues are carried to the water.' },
      { de: 'Modak als Lieblingsspeise des Ganesha.', en: 'Modak, Ganesha’s favourite food.' },
    ],
    food: { de: 'Modak (gefüllte Teigtaschen), Prasad als gemeinsames Essen.', en: 'Modak (filled dumplings) and prasad shared as a communal meal.' },
    vocabularyIds: ['vocab-festivals-02', 'vocab-festivals-10', 'vocab-family-01'],
    readingGerman:
      'In Mumbai gibt es jedes Jahr viele große Figuren. Am zehnten Tag bringen die Leute sie zum Meer. Danach feiern alle zusammen.',
    readingEnglish:
      'In Mumbai there are many large statues every year. On the tenth day people take them to the sea. Afterwards everyone celebrates together.',
    comparisonNote: {
      de: 'Wie das Münchner Oktoberfest zieht auch Ganesh Chaturthi riesige Mengen an und ist wirtschaftlich bedeutend — die Anlässe sind aber ganz verschieden.',
      en: 'Like the Munich Oktoberfest, Ganesh Chaturthi draws huge crowds and matters economically — but the occasions are entirely different.',
    },
  },
  {
    id: 'fest-eid',
    name: 'Eid',
    nameGerman: 'Eid',
    culture: 'india',
    period: { de: 'Zwei Termine nach Mondkalender', en: 'Two dates following the lunar calendar' },
    description: {
      de: 'Eid al-Fitr beendet den Fastenmonat Ramadan, Eid al-Adha folgt etwa zwei Monate später. In Indien feiern muslimische Gemeinden beide Feste.',
      en: 'Eid al-Fitr ends the fasting month of Ramadan; Eid al-Adha follows about two months later. Muslim communities across India celebrate both.',
    },
    significance: {
      de: 'Das Fest ist nicht regional auf einen Bundesstaat begrenzt: In fast allen indischen Städten gibt es muslimische Gemeinden.',
      en: 'The festival is not limited to one state: most Indian cities have Muslim communities.',
    },
    traditions: [
      { de: 'Gebete am Morgen, oft im Freien.', en: 'Morning prayers, often outdoors.' },
      { de: 'Besuche bei Familie und Nachbarn.', en: 'Visits to family and neighbours.' },
      { de: 'Zakat und Spenden für Bedürftige.', en: 'Charitable giving to those in need.' },
    ],
    food: { de: 'Biriyani, Sheer Khurma, Süßgebäck wie Baklava-Varianten.', en: 'Biryani, sheer khurma, sweet pastries.' },
    vocabularyIds: ['vocab-festivals-01', 'vocab-family-10', 'vocab-food-10'],
    readingGerman:
      'Wir beten am Morgen im Park. Danach besuchen wir unsere Nachbarn und essen Biriyani. Alle tragen neue Kleidung.',
    readingEnglish:
      'We pray in the park in the morning. Afterwards we visit our neighbours and eat biryani. Everyone wears new clothes.',
    comparisonNote: {
      de: 'Wie Weihnachten ist Eid ein Fest mit religiösem Kern, festen Speisen und Familientreffen. Die Religion und der Kalender sind unterschiedlich.',
      en: 'Like Christmas, Eid is a festival with a religious core, traditional foods and family gatherings. The religion and the calendar differ.',
    },
  },
  {
    id: 'fest-pongal',
    name: 'Pongal',
    nameGerman: 'Pongal',
    culture: 'india',
    period: { de: 'Mitte Januar, vier Tage', en: 'Mid-January, four days' },
    description: {
      de: 'Pongal ist ein tamilisches Erntedankfest. Der Name bedeutet „überkochen“ — der Reis kocht über und symbolisiert Überfluss.',
      en: 'Pongal is a Tamil harvest festival. The name means “to boil over” — the rice boils over and symbolises abundance.',
    },
    significance: {
      de: 'Besonders in Tamil Nadu, aber auch in anderen südindischen Staaten von Bedeutung.',
      en: 'Especially important in Tamil Nadu, and also observed in other southern Indian states.',
    },
    traditions: [
      { de: 'Reis in Milch kochen, bis er überkocht.', en: 'Cooking rice in milk until it boils over.' },
      { de: 'Die Ernte und das Vieh werden geschmückt und geehrt.', en: 'The harvest and cattle are decorated and honoured.' },
      { de: 'Türen und Böden mit Kolam-Schmuck.', en: 'Doors and floors decorated with kolam patterns.' },
    ],
    food: { de: 'Sakkarai Pongal (süßer Reisbrei) und Ven Pongal (herzhaft).', en: 'Sakkarai pongal (sweet rice) and ven pongal (savoury).' },
    vocabularyIds: ['vocab-food-10', 'vocab-festivals-08', 'vocab-festivals-01'],
    readingGerman:
      'Zu Pongal kochen wir Reis mit Milch in einem Tontopf. Der Reis kocht über — das ist ein gutes Zeichen. Danach essen wir gemeinsam.',
    readingEnglish:
      'At Pongal we cook rice with milk in a clay pot. The rice boils over — that is a good sign. Afterwards we eat together.',
    comparisonNote: {
      de: 'Wie Ostern ist Pongal ein Erntefest mit Familie und bestimmten Speisen. Die Jahreszeit und der religiöse Rahmen unterscheiden sich.',
      en: 'Like Easter, Pongal is a harvest festival with family and specific foods. The season and the religious framework differ.',
    },
  },
];

const festivalById = new Map(festivals.map((festival) => [festival.id, festival]));

export function getFestivalById(id: string): Festival | undefined {
  return festivalById.get(id);
}

export function getFestivalsByCulture(culture: Festival['culture']): Festival[] {
  return festivals.filter((festival) => festival.culture === culture);
}
