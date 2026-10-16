import type { MythStatement } from '../types';

/**
 * Myth vs Reality.
 *
 * The task is never a plain true/false: learners decide whether a statement is
 * a *reliable generalization*, an *oversimplification*, or *context dependent*.
 * Every explanation says what is accurate, what is exaggerated, and how the
 * practice varies. Statements about India are held to exactly the same standard
 * as statements about Germany — no stereotype is replaced with another one.
 */
export const mythStatements: MythStatement[] = [
  {
    id: 'myth-puenktlichkeit',
    statement: {
      de: 'Alle Deutschen sind immer pünktlich.',
      en: 'All Germans are always punctual.',
    },
    verdict: 'oversimplified',
    explanation: {
      de: 'Pünktlichkeit ist in vielen beruflichen und universitären Situationen wichtig — zu spät zu einer Besprechung zu kommen, gilt als unhöflich. Trotzdem sind Menschen unterschiedlich, und „immer“ stimmt nie. Bei privaten Einladungen ist „pünktlich“ oft entspannter gemeint.',
      en: 'Punctuality matters in many professional and university situations — arriving late to a meeting is seen as impolite. People are still individuals, and “always” is never true. At private invitations “punctual” is often meant more loosely.',
    },
    germanExample: 'Der Termin beginnt um neun Uhr. Sei bitte pünktlich!',
    germanExampleEnglish: 'The appointment starts at nine. Please be on time!',
    vocabularyIds: ['vocab-everyday-10', 'vocab-work-05'],
    topicId: 'topic-work-germany',
  },
  {
    id: 'myth-sie-du',
    statement: {
      de: 'In Deutschland sagt man immer „Sie“ zu Fremden.',
      en: 'In Germany you always use “Sie” with strangers.',
    },
    verdict: 'reliable',
    explanation: {
      de: 'Das ist eine gute Grundregel: Erwachsene, die man nicht kennt, werden gesiezt — im Geschäft, im Büro, bei Behörden. Ausnahmen gibt es unter jungen Leuten, in der Freizeit und überall dort, wo jemand ausdrücklich das „du“ anbietet.',
      en: 'This is a good basic rule: adults you do not know are addressed with “Sie” — in shops, at the office, at public authorities. Exceptions exist among young people, in leisure settings and wherever someone explicitly offers the “du”.',
    },
    germanExample: 'Entschuldigung, können Sie mir bitte helfen?',
    germanExampleEnglish: 'Excuse me, could you please help me?',
    vocabularyIds: ['vocab-etiquette-01', 'vocab-etiquette-04'],
    topicId: 'topic-etiquette-germany',
  },
  {
    id: 'myth-familie-india',
    statement: {
      de: 'In Indien leben alle in Großfamilien.',
      en: 'In India everyone lives in joint families.',
    },
    verdict: 'oversimplified',
    explanation: {
      de: 'Große Familienverbände sind in vielen Teilen Indiens wichtig, und Mehrgenerationenhäuser sind verbreitet. Genauso gibt es Millionen von Kleinfamilien, Singlehaushalte und Studierende, die allein in einer anderen Stadt leben. Städte, Schichten und Regionen unterscheiden sich stark.',
      en: 'Large family networks matter in many parts of India, and multi-generation households are common. There are equally millions of nuclear families, single households and students living alone in another city. Cities, social strata and regions differ greatly.',
    },
    germanExample: 'Meine Großeltern wohnen bei uns. Meine Cousine wohnt allein in Bangalore.',
    germanExampleEnglish: 'My grandparents live with us. My cousin lives alone in Bangalore.',
    vocabularyIds: ['vocab-family-01', 'vocab-family-03'],
    topicId: 'topic-family-india',
  },
  {
    id: 'myth-brot',
    statement: {
      de: 'Deutsches Essen besteht nur aus Brot und Wurst.',
      en: 'German food is only bread and sausages.',
    },
    verdict: 'oversimplified',
    explanation: {
      de: 'Brot und Wurst sind wirklich wichtig, aber deutsche Küche ist regional sehr verschieden: Fisch im Norden, Kartoffel- und Mehlspeisen im Süden, viel Gemüse und Salat im Alltag. Dazu kommen Einflüsse aus Italien, der Türkei und vielen anderen Küchen.',
      en: 'Bread and sausage really are important, but German cuisine varies a lot by region: fish in the north, potato and flour dishes in the south, plenty of vegetables and salad in daily life. Add influences from Italy, Turkey and many other cuisines.',
    },
    germanExample: 'Zum Mittagessen gibt es Gemüsesuppe mit Brot.',
    germanExampleEnglish: 'For lunch there is vegetable soup with bread.',
    vocabularyIds: ['vocab-food-02', 'vocab-food-07'],
    topicId: 'topic-food-germany',
  },
  {
    id: 'myth-vegetarisch',
    statement: {
      de: 'Vegetarisch essen ist in Indien überall selbstverständlich.',
      en: 'Eating vegetarian is taken for granted everywhere in India.',
    },
    verdict: 'contextDependent',
    explanation: {
      de: 'Es stimmt, dass vegetarische Küche in Indien eine lange Tradition hat und in vielen Regionen und Gemeinschaften normal ist — es gibt mehr vegetarische Restaurants als in Deutschland. Es stimmt aber nicht „überall“: In Küstenregionen, im Nordosten und in vielen muslimischen und christlichen Gemeinschaften sind Fisch und Fleisch wichtiger Bestandteil der Küche.',
      en: 'It is true that vegetarian cooking has a long tradition in India and is normal in many regions and communities — there are more vegetarian restaurants than in Germany. But not “everywhere”: in coastal regions, in the north-east and in many Muslim and Christian communities, fish and meat are a central part of the cuisine.',
    },
    germanExample: 'Ich esse vegetarisch. Gibt es hier ein Gericht ohne Fleisch?',
    germanExampleEnglish: 'I eat vegetarian food. Is there a dish without meat here?',
    vocabularyIds: ['vocab-food-07', 'vocab-food-05'],
    topicId: 'topic-food-india',
  },
  {
    id: 'myth-pause',
    statement: {
      de: 'In Deutschland macht man keine Pausen bei der Arbeit.',
      en: 'In Germany people do not take breaks at work.',
    },
    verdict: 'oversimplified',
    explanation: {
      de: 'Das Gegenteil ist eher richtig: Pausen sind gesetzlich geregelt und werden ernst genommen. Wer sie überspringt, wird eher ermahnt als bewundert. Was stimmt: Während der Arbeitszeit wird konzentriert gearbeitet, Privates bleibt in der Pause.',
      en: 'The opposite is closer to the truth: breaks are regulated by law and taken seriously. Someone who skips them is more likely to be reminded than admired. What is true: during working hours people work with focus, and private matters stay in the break.',
    },
    germanExample: 'Wir machen um zwölf Uhr eine halbe Stunde Pause.',
    germanExampleEnglish: 'We take a half-hour break at twelve.',
    vocabularyIds: ['vocab-work-08', 'vocab-work-06'],
    topicId: 'topic-work-germany',
  },
  {
    id: 'myth-universitaet',
    statement: {
      de: 'An deutschen Universitäten muss man für alles bezahlen.',
      en: 'At German universities you have to pay for everything.',
    },
    verdict: 'oversimplified',
    explanation: {
      de: 'Die meisten staatlichen Universitäten erheben keine Studiengebühren, nur einen Semesterbeitrag — der umfasst oft das Semesterticket für den Nahverkehr. Kosten entstehen für Miete, Krankenversicherung, Material und manche Lebenshaltung. Für internationale Studierende gibt es zusätzlich den Nachweis der Finanzierung.',
      en: 'Most public universities charge no tuition, only a semester contribution — which often includes a public transport ticket. Costs arise for rent, health insurance, materials and part of living expenses. For international students there is also proof of funding.',
    },
    germanExample: 'Ich zahle den Semesterbeitrag und bekomme ein Ticket für den Bus.',
    germanExampleEnglish: 'I pay the semester contribution and get a ticket for the bus.',
    vocabularyIds: ['vocab-education-06', 'vocab-everyday-06'],
    topicId: 'topic-education-germany',
  },
  {
    id: 'myth-englisch',
    statement: {
      de: 'In Deutschland kann man sowieso überall Englisch sprechen.',
      en: 'In Germany you can speak English everywhere anyway.',
    },
    verdict: 'contextDependent',
    explanation: {
      de: 'In großen Städten und an Universitäten kommen viele Menschen mit Englisch gut zurecht, und junge Leute sprechen oft sehr gutes Englisch. In Ämtern, Arztpraxen, Handwerksbetrieben und im Alltag außerhalb der Zentren ist Deutsch aber oft notwendig — und ohne Deutsch bleiben viele Gespräche auf der Strecke.',
      en: 'In large cities and at universities many people cope well in English, and young people often speak it very well. But at public authorities, doctors’ practices, workshops and in daily life outside city centres, German is often necessary — and without German many conversations simply do not happen.',
    },
    germanExample: 'Sprechen Sie Englisch? — Ein bisschen. Können wir es auf Deutsch versuchen?',
    germanExampleEnglish: 'Do you speak English? — A little. Can we try in German?',
    vocabularyIds: ['vocab-education-06', 'vocab-everyday-01'],
  },
  {
    id: 'myth-transport',
    statement: {
      de: 'Deutsche Züge sind immer pünktlich.',
      en: 'German trains are always on time.',
    },
    verdict: 'oversimplified',
    explanation: {
      de: 'Der Nahverkehr in Städten ist meistens zuverlässig, und der Takt ist eng. Im Fernverkehr und bei Baustellen kommt es häufig zu Verspätungen. Was stimmt: Man kann sich fast immer auf Anschlüsse und Informationen verlassen, und Verspätungen werden angesagt.',
      en: 'Local transport in cities is mostly reliable and runs frequently. On long-distance routes and during construction there are frequent delays. What is true: you can almost always rely on connections and information, and delays are announced.',
    },
    germanExample: 'Der Zug nach Berlin hat zwanzig Minuten Verspätung.',
    germanExampleEnglish: 'The train to Berlin is twenty minutes late.',
    vocabularyIds: ['vocab-everyday-06', 'vocab-everyday-07'],
    topicId: 'topic-everyday-germany',
  },
  {
    id: 'myth-gruessen',
    statement: {
      de: '„Namaste“ ist in Indien eine universelle Begrüßung.',
      en: '“Namaste” is a universal greeting in India.',
    },
    verdict: 'contextDependent',
    explanation: {
      de: 'In vielen Teilen Nordindiens ist „Namaste“ sehr verbreitet, in Südindien hört man je nach Sprache auch „Vanakkam“ oder „Nomoshkar“ in Westbengalen. „Sat Sri Akal“ ist unter Sikhs üblich, „Salaam“ unter Muslimen. Es gibt also nicht eine einzige Begrüßung für alle.',
      en: 'In much of northern India “Namaste” is very common; in the south you also hear “Vanakkam”, and in West Bengal “Nomoshkar”. “Sat Sri Akal” is usual among Sikhs, “Salaam” among Muslims. So there is no single greeting for everyone.',
    },
    germanExample: 'Guten Tag — auf Hindi sagt man „Namaste“.',
    germanExampleEnglish: 'Good day — in Hindi people say “Namaste”.',
    vocabularyIds: ['vocab-etiquette-01', 'vocab-etiquette-02'],
    topicId: 'topic-etiquette-india',
  },
  {
    id: 'myth-feste',
    statement: {
      de: 'Indische Feste sind alle religiös und alle gleich.',
      en: 'Indian festivals are all religious and all the same.',
    },
    verdict: 'oversimplified',
    explanation: {
      de: 'Sehr viele Feste haben religiöse Wurzeln, aber sie gehören zu verschiedenen Religionen, und jedes Fest hat einen eigenen Anlass, Kalender, Speisen und regionalen Charakter. Dazu kommen nationale Feiertage und Erntefeste, die nicht religiös sind.',
      en: 'Many festivals have religious roots, but they belong to different religions, and each has its own occasion, calendar, foods and regional character. There are also national holidays and harvest festivals that are not religious at all.',
    },
    germanExample: 'Diwali ist ein Lichterfest. Pongal ist ein Erntefest.',
    germanExampleEnglish: 'Diwali is a festival of lights. Pongal is a harvest festival.',
    vocabularyIds: ['vocab-festivals-01', 'vocab-festivals-08'],
    topicId: 'topic-festivals-india',
  },
  {
    id: 'myth-hierarchie',
    statement: {
      de: 'In Deutschland gibt es im Büro keine Hierarchie.',
      en: 'There is no hierarchy in German offices.',
    },
    verdict: 'oversimplified',
    explanation: {
      de: 'Es stimmt, dass Hierarchien oft flacher sind: Man duzt sich in vielen Firmen, Vorschläge von unten sind erwünscht, und auch die Professorin isst in derselben Mensa. Es stimmt nicht, dass es keine Hierarchie gibt — Entscheidungen, Verantwortung und Gehalt folgen klaren Zuständigkeiten.',
      en: 'It is true that hierarchies are often flatter: many companies use the informal “du”, suggestions from below are welcome, and the professor eats in the same canteen. It is not true that there is no hierarchy — decisions, responsibility and salary follow clear lines of authority.',
    },
    germanExample: 'Ich spreche das kurz mit meiner Teamleiterin ab.',
    germanExampleEnglish: 'I will briefly coordinate that with my team lead.',
    vocabularyIds: ['vocab-work-05', 'vocab-work-04'],
    topicId: 'topic-work-germany',
  },
];

const mythById = new Map(mythStatements.map((statement) => [statement.id, statement]));

export function getMythById(id: string): MythStatement | undefined {
  return mythById.get(id);
}
