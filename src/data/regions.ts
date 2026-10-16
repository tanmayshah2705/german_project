import type { MapRegion } from '../types';

/**
 * Cultural map regions for Germany and India.
 *
 * IMPORTANT — the map behind this data is a *locator diagram*, not a
 * geographically accurate map: each region is drawn as a selectable marker at
 * an approximate position. No borders are drawn, because simplified borders
 * would present a claim about territory that this project cannot support.
 * The accessible region list is therefore the primary navigation on every
 * screen size.
 *
 * The regions below are examples of regional diversity, never a claim that a
 * region is culturally uniform.
 */
export const mapRegions: MapRegion[] = [
  {
    id: 'region-bayern',
    country: 'germany',
    name: { de: 'Bayern', en: 'Bavaria' },
    x: 62,
    y: 78,
    context: {
      de: 'Bayern ist das größte Bundesland und stark katholisch geprägt — aber auch sehr unterschiedlich: München ist anders als Franken, und München ist anders als das ländliche Niederbayern.',
      en: 'Bavaria is the largest federal state and strongly Catholic in tradition — but also very varied: Munich differs from Franconia, and Munich differs from rural Lower Bavaria.',
    },
    foods: [
      { de: 'Weißwurst mit Brezel und süßem Senf', en: 'White sausage with pretzel and sweet mustard' },
      { de: 'Brezn und Radi auf der Wiesn', en: 'Pretzels and radish at the Oktoberfest' },
      { de: 'Schweinshaxe', en: 'Roast pork knuckle' },
    ],
    festivals: [
      { de: 'Oktoberfest (München, September bis Oktober)', en: 'Oktoberfest (Munich, September to October)' },
      { de: 'Starkbierfest (Fastenzeit)', en: 'Strong beer festival (Lent)' },
      { de: 'Fasching im Februar', en: 'Fasching in February' },
    ],
    languageNotes: {
      de: 'Bairisch ist eine eigene Dialektgruppe. „Grüß Gott“ ist hier eine ganz normale Begrüßung, „Servus“ unter Bekannten.',
      en: 'Bavarian is a dialect group of its own. “Grüß Gott” is a completely normal greeting here, “Servus” among acquaintances.',
    },
    vocabularyIds: ['vocab-festivals-01', 'vocab-food-02', 'vocab-everyday-03'],
    activityId: 'act-food-2',
  },
  {
    id: 'region-berlin',
    country: 'germany',
    name: { de: 'Berlin', en: 'Berlin' },
    x: 71,
    y: 32,
    context: {
      de: 'Berlin ist Stadtstaat und Hauptstadt. Die Stadt ist sehr international: In vielen Kiezen wird mehr Englisch als Deutsch gehört.',
      en: 'Berlin is both a city and a federal state, and the capital. It is very international: in many neighbourhoods you hear more English than German.',
    },
    foods: [
      { de: 'Currywurst', en: 'Currywurst' },
      { de: 'Döner Kebab', en: 'Döner kebab' },
      { de: 'Berliner Pfannkuchen (Krapfen)', en: 'Berliner pancakes (doughnuts)' },
    ],
    festivals: [
      { de: 'Karneval der Kulturen (Frühling)', en: 'Carnival of Cultures (spring)' },
      { de: 'Christopher Street Day (Juli)', en: 'Christopher Street Day (July)' },
      { de: 'Festival of Lights (Oktober)', en: 'Festival of Lights (October)' },
    ],
    languageNotes: {
      de: 'Berlinerisch kennt man an „ick“ und „dit“ (ich, das). Standarddeutsch versteht man überall.',
      en: 'Berlin dialect is recognisable by “ick” and “dit” (ich, das). Standard German is understood everywhere.',
    },
    vocabularyIds: ['vocab-everyday-06', 'vocab-food-05'],
    activityId: 'act-everyday-2',
  },
  {
    id: 'region-hamburg',
    country: 'germany',
    name: { de: 'Hamburg', en: 'Hamburg' },
    x: 55,
    y: 18,
    context: {
      de: 'Hamburg ist Hafenstadt und wirtschaftlich vom Handel geprägt. Man sagt, die Stadt sei „regenfest“ — das Wetter ändert sich schnell.',
      en: 'Hamburg is a port city shaped by trade. People say the city is “rain-proof” — the weather changes quickly.',
    },
    foods: [
      { de: 'Fischbrötchen am Hafen', en: 'Fish rolls at the harbour' },
      { de: 'Labskaus', en: 'Labskaus (potted meat hash)' },
      { de: 'Franzbrötchen', en: 'Franzbrötchen (cinnamon pastry)' },
    ],
    festivals: [
      { de: 'Hafengeburtstag (Mai)', en: 'Harbour birthday (May)' },
      { de: 'Dom (Volksfest, mehrmals pro Jahr)', en: 'Dom fair (several times a year)' },
    ],
    languageNotes: {
      de: 'Plattdeutsch wird wieder mehr gepflegt. „Moin“ ist hier die Begrüßung für den ganzen Tag.',
      en: 'Low German is being revived. “Moin” here is a greeting for the whole day.',
    },
    vocabularyIds: ['vocab-everyday-07', 'vocab-everyday-02'],
  },
  {
    id: 'region-sachsen',
    country: 'germany',
    name: { de: 'Sachsen', en: 'Saxony' },
    x: 74,
    y: 46,
    context: {
      de: 'Sachsen verbindet Industriegeschichte mit Kulturstädten wie Dresden und Leipzig. Der Weihnachtsmarkt in Dresden gehört zu den ältesten Deutschlands.',
      en: 'Saxony combines industrial history with cities such as Dresden and Leipzig. Dresden’s Christmas market is one of the oldest in Germany.',
    },
    foods: [
      { de: 'Dresdner Christstollen', en: 'Dresden Christmas stollen' },
      { de: 'Sächsische Kartoffelsuppe', en: 'Saxon potato soup' },
      { de: 'Quarkkeulchen', en: 'Quark fritters' },
    ],
    festivals: [
      { de: 'Striezelmarkt (Dresden, Advent)', en: 'Striezelmarkt (Dresden, Advent)' },
      { de: 'Leipziger Weihnachtsmarkt', en: 'Leipzig Christmas market' },
    ],
    languageNotes: {
      de: 'Sächsisch ist ein eigener Dialekt. Im Alltag hört man beides: Standard und Dialekt.',
      en: 'Saxon is a dialect in its own right. In daily life you hear both: standard German and dialect.',
    },
    vocabularyIds: ['vocab-festivals-04', 'vocab-festivals-07'],
  },
  {
    id: 'region-nrw',
    country: 'germany',
    name: { de: 'Nordrhein-Westfalen', en: 'North Rhine-Westphalia' },
    x: 34,
    y: 40,
    context: {
      de: 'Nordrhein-Westfalen ist das bevölkerungsreichste Bundesland. Das Ruhrgebiet war lange vom Bergbau geprägt und verändert sich seit Jahrzehnten.',
      en: 'North Rhine-Westphalia is the most populous federal state. The Ruhr area was long shaped by mining and has been changing for decades.',
    },
    foods: [
      { de: 'Rheinischer Sauerbraten', en: 'Rhenish sauerbraten' },
      { de: 'Himmel un Ääd', en: 'Himmel un Ääd (apple and potato mash)' },
      { de: 'Halve Hahn', en: 'Halve Hahn (rye roll with cheese)' },
    ],
    festivals: [
      { de: 'Karneval in Köln (Februar)', en: 'Carnival in Cologne (February)' },
      { de: 'Rheinkirmes Düsseldorf (Juli)', en: 'Rhine fair in Düsseldorf (July)' },
    ],
    languageNotes: {
      de: 'Kölsch und Ruhrdeutsch sind präsent. „Kölle“ ist Köln, „Büdchen“ ist ein kleiner Kiosk.',
      en: 'Kölsch and Ruhr German are present. “Kölle” is Cologne, a “Büdchen” is a small corner shop.',
    },
    vocabularyIds: ['vocab-festivals-02', 'vocab-everyday-04'],
    activityId: 'act-festivals-2',
  },
  {
    id: 'region-maharashtra',
    country: 'india',
    name: { de: 'Maharashtra', en: 'Maharashtra' },
    x: 30,
    y: 66,
    context: {
      de: 'Maharashtra ist wirtschaftlich stark und kulturell vielfältig. Mumbai und Pune sind sehr unterschiedliche Städte — Industrie und IT in der einen, Tradition und Universitäten in der anderen.',
      en: 'Maharashtra is economically strong and culturally varied. Mumbai and Pune are very different cities — industry and IT in one, tradition and universities in the other.',
    },
    foods: [
      { de: 'Vada Pav', en: 'Vada Pav' },
      { de: 'Poha', en: 'Poha' },
      { de: 'Misal Pav', en: 'Misal Pav' },
    ],
    festivals: [
      { de: 'Ganesh Chaturthi (August/September)', en: 'Ganesh Chaturthi (August/September)' },
      { de: 'Gudi Padwa (Neujahr nach Mondkalender)', en: 'Gudi Padwa (lunar new year)' },
    ],
    languageNotes: {
      de: 'Amtssprache ist Marathi, in Mumbai spricht man auch viel Hindi und Englisch.',
      en: 'The official language is Marathi; in Mumbai many people also speak Hindi and English.',
    },
    vocabularyIds: ['vocab-everyday-03', 'vocab-food-01'],
    activityId: 'act-food-1',
  },
  {
    id: 'region-gujarat',
    country: 'india',
    name: { de: 'Gujarat', en: 'Gujarat' },
    x: 20,
    y: 58,
    context: {
      de: 'Gujarat hat eine lange Handelstradition und eine sehr eigenständige vegetarische Küche.',
      en: 'Gujarat has a long trading tradition and a very distinctive vegetarian cuisine.',
    },
    foods: [
      { de: 'Dhokla', en: 'Dhokla' },
      { de: 'Thepla', en: 'Thepla (flatbread)' },
      { de: 'Khandvi', en: 'Khandvi' },
    ],
    festivals: [
      { de: 'Navratri (neun Nächte, Garba-Tanz)', en: 'Navratri (nine nights of Garba dancing)' },
      { de: 'Uttarayan (Drachenfest im Januar)', en: 'Uttarayan (kite festival in January)' },
    ],
    languageNotes: {
      de: 'Gujarati ist die Hauptsprache. Für Besucher ist „Kem cho?“ (Wie geht es dir?) ein guter Anfang.',
      en: 'Gujarati is the main language. For visitors, “Kem cho?” (how are you?) is a good start.',
    },
    vocabularyIds: ['vocab-food-07', 'vocab-festivals-02'],
  },
  {
    id: 'region-punjab',
    country: 'india',
    name: { de: 'Punjab', en: 'Punjab' },
    x: 24,
    y: 32,
    context: {
      de: 'Der Punjab ist eine wichtige Agrarregion. Punjab bedeutet „fünf Flüsse“ — der Name beschreibt die Landschaft.',
      en: 'The Punjab is an important agricultural region. Punjab means “five rivers” — the name describes the landscape.',
    },
    foods: [
      { de: 'Sarson da Saag mit Makki di Roti', en: 'Mustard greens with corn flatbread' },
      { de: 'Chole Bhature', en: 'Chole bhature' },
      { de: 'Lassi', en: 'Lassi' },
    ],
    festivals: [
      { de: 'Baisakhi (April, Erntefest)', en: 'Baisakhi (April, harvest festival)' },
      { de: 'Lohri (Januar, Winterfest)', en: 'Lohri (January, winter festival)' },
    ],
    languageNotes: {
      de: 'Punjabi wird in Gurmukhi-Schrift geschrieben. „Sat Sri Akal“ ist eine verbreitete Begrüßung.',
      en: 'Punjabi is written in the Gurmukhi script. “Sat Sri Akal” is a common greeting.',
    },
    vocabularyIds: ['vocab-food-10', 'vocab-food-07'],
  },
  {
    id: 'region-westbengalen',
    country: 'india',
    name: { de: 'Westbengalen', en: 'West Bengal' },
    x: 66,
    y: 50,
    context: {
      de: 'Westbengalen ist kulturell stark von Literatur, Musik und Theater geprägt. Kolkata war lange Zentrum der indischen Moderne.',
      en: 'West Bengal has a culture strongly shaped by literature, music and theatre. Kolkata was long a centre of Indian modernism.',
    },
    foods: [
      { de: 'Macher Jhol (Fischcurry)', en: 'Macher jhol (fish curry)' },
      { de: 'Rasgulla', en: 'Rasgulla' },
      { de: 'Mishti Doi (süßer Joghurt)', en: 'Mishti doi (sweet yoghurt)' },
    ],
    festivals: [
      { de: 'Durga Puja (September/Oktober)', en: 'Durga Puja (September/October)' },
      { de: 'Poila Boishakh (bengalisches Neujahr)', en: 'Poila Boishakh (Bengali new year)' },
    ],
    languageNotes: {
      de: 'Bengali hat eine eigene Schrift. „Nomoshkar“ ist die höfliche Begrüßung.',
      en: 'Bengali has its own script. “Nomoshkar” is the polite greeting.',
    },
    vocabularyIds: ['vocab-food-06', 'vocab-festivals-02'],
  },
  {
    id: 'region-kerala',
    country: 'india',
    name: { de: 'Kerala', en: 'Kerala' },
    x: 34,
    y: 88,
    context: {
      de: 'Kerala liegt an der Südwestküste und hat eine lange christliche, muslimische und hinduistische Geschichte nebeneinander.',
      en: 'Kerala lies on the south-west coast and has a long history of Christian, Muslim and Hindu communities side by side.',
    },
    foods: [
      { de: 'Appam mit Stew', en: 'Appam with stew' },
      { de: 'Kerala Fish Curry mit Kokos', en: 'Kerala fish curry with coconut' },
      { de: 'Puttu', en: 'Puttu' },
    ],
    festivals: [
      { de: 'Onam (August/September)', en: 'Onam (August/September)' },
      { de: 'Theyyam (Tempelfeste)', en: 'Theyyam (temple festivals)' },
    ],
    languageNotes: {
      de: 'Malayalam ist die Sprache. Das Alphabet hat viele Buchstaben — kein Wunder, dass viele auch Englisch sprechen.',
      en: 'Malayalam is the language, with a very large alphabet — no surprise that many people also speak English.',
    },
    vocabularyIds: ['vocab-food-06', 'vocab-food-10'],
  },
  {
    id: 'region-tamil-nadu',
    country: 'india',
    name: { de: 'Tamil Nadu', en: 'Tamil Nadu' },
    x: 40,
    y: 84,
    context: {
      de: 'Tamil Nadu hat eine der ältesten Literatursprachen der Welt. Tempelarchitektur und klassische Musik prägen das Bild.',
      en: 'Tamil Nadu has one of the world’s oldest literary languages. Temple architecture and classical music shape its image.',
    },
    foods: [
      { de: 'Idli und Dosa', en: 'Idli and dosa' },
      { de: 'Sambar', en: 'Sambar' },
      { de: 'Filterkaffee', en: 'Filter coffee' },
    ],
    festivals: [
      { de: 'Pongal (Januar, Erntedank)', en: 'Pongal (January, harvest thanks)' },
      { de: 'Karthigai Deepam (Lichterfest)', en: 'Karthigai Deepam (festival of lights)' },
    ],
    languageNotes: {
      de: 'Tamil wird in eigener Schrift geschrieben. „Vanakkam“ ist die Begrüßung.',
      en: 'Tamil has its own script. “Vanakkam” is the greeting.',
    },
    vocabularyIds: ['vocab-food-01', 'vocab-food-10'],
    activityId: 'act-food-3',
  },
  {
    id: 'region-rajasthan',
    country: 'india',
    name: { de: 'Rajasthan', en: 'Rajasthan' },
    x: 22,
    y: 44,
    context: {
      de: 'Rajasthan ist die Wüstenregion im Westen. Städte wie Jaipur und Jodhpur sind für Architektur und Handwerk bekannt.',
      en: 'Rajasthan is the desert region in the west. Cities such as Jaipur and Jodhpur are known for architecture and crafts.',
    },
    foods: [
      { de: 'Dal Baati Churma', en: 'Dal baati churma' },
      { de: 'Gatte ki Sabzi', en: 'Gatte ki sabzi' },
      { de: 'Ker Sangri', en: 'Ker sangri' },
    ],
    festivals: [
      { de: 'Pushkar Camel Fair (November)', en: 'Pushkar Camel Fair (November)' },
      { de: 'Teej (Monsunzeit, Prozession)', en: 'Teej (monsoon, procession)' },
    ],
    languageNotes: {
      de: 'Rajasthani und Marwari sind verbreitet, Hindi ist Amtssprache.',
      en: 'Rajasthani and Marwari are widespread; Hindi is the official language.',
    },
    vocabularyIds: ['vocab-everyday-03', 'vocab-food-08'],
  },
];

const regionById = new Map(mapRegions.map((region) => [region.id, region]));

export function getRegionById(id: string): MapRegion | undefined {
  return regionById.get(id);
}

export function getRegionsByCountry(country: MapRegion['country']): MapRegion[] {
  return mapRegions.filter((region) => region.country === country);
}
