import type { CulturalTopic } from '../../../types';
import { topicImages } from '../../images';

export const workIndia: CulturalTopic = {
  id: 'topic-work-india',
  slug: 'work',
  category: 'work',
  country: 'india',
  title: { de: 'Arbeitswelt in Indien', en: 'Working life in India' },
  description: {
    de: 'IT-Büros, Familienbetriebe, Hierarchie und Feiertage — Arbeiten in Indien.',
    en: 'IT offices, family businesses, hierarchy and holidays — working in India.',
  },
  introduction: {
    de: 'Die indische Arbeitswelt ist zweigeteilt: einerseits große IT-Unternehmen und Start-ups mit internationalen Teams, andererseits Familienbetriebe und traditionelle Handwerke. Beides hat eigene Regeln für Zeit, Hierarchie und Umgangston.',
    en: 'Indian working life is split in two: on one hand large IT companies and start-ups with international teams; on the other family businesses and traditional crafts. Both have their own rules for time, hierarchy and tone.',
  },
  sections: [
    {
      kind: 'prose',
      heading: { de: 'Hierarchie und Respekt', en: 'Hierarchy and respect' },
      body: {
        de: 'In vielen Unternehmen wird die Position durch Titel und Anrede sichtbar: „Sir“, „Ma’am“ oder der Familienname mit „ji“. Junge Mitarbeiter sprechen Vorgesetzte formal an. In Start-ups ist der Ton dagegen lockerer — hier entscheidet häufig das Team, nicht die Hierarchie.',
        en: 'In many companies, position is visible through titles and forms of address: “sir”, “ma’am” or the family name with “ji”. Junior staff address superiors formally. In start-ups the tone is more relaxed — there the team often decides rather than the hierarchy.',
      },
    },
    {
      kind: 'list',
      heading: { de: 'Arbeitszeit und Urlaub', en: 'Working time and holiday' },
      body: {
        de: 'Der Arbeitstag beginnt oft zwischen 9 und 10 Uhr und endet gegen 18–19 Uhr. Urlaub: typisch sind 15 bis 20 Arbeitstage pro Jahr plus gesetzliche Feiertage — Indien hat je nach Staat 14 bis 20 Feiertage. Festival-Tage werden oft mit dem eigenen Urlaub verbunden.',
        en: 'The working day often starts between 9 and 10 and ends around 18–19. Holiday: typically 15 to 20 working days a year plus public holidays — India has 14 to 20 holidays depending on the state. Festival days are often combined with personal leave.',
      },
    },
    {
      kind: 'prose',
      heading: { de: 'Neue Arbeitsformen', en: 'New ways of working' },
      body: {
        de: 'Nach Corona arbeiten viele IT-Mitarbeiter hybrid. Firmen wie TCS oder Infosys beschreiben weltweit tausende Menschen. Daneben bleiben Familienbetriebe wichtig — Bäckereien, Textilhandel, Transport. Für viele Inder bedeutet „a job“ Sicherheit für die ganze erweiterte Familie.',
        en: 'Since the pandemic many IT employees work hybrid. Companies such as TCS or Infosys employ thousands of people worldwide. Family businesses remain important alongside them — bakeries, textile trade, transport. For many Indians, “a job” means security for the whole extended family.',
      },
    },
  ],
  facts: [
    {
      de: 'Die IT-Hauptstadt Bengaluru hat einen eigenen Arbeitstag-Nickname: „Silicon Valley of India“.',
      en: 'The IT capital Bengaluru has its own nickname: “Silicon Valley of India”.',
    },
    {
      de: 'Mittagspause: 30–60 Minuten, oft mit kollektivem Essen im Büro.',
      en: 'Lunch break: 30–60 minutes, often with communal eating in the office.',
    },
    {
      de: 'Feste wie Diwali gelten als „Bonus-Zeit“ — viele bekommen ein Festtagsgeld.',
      en: 'Festivals such as Diwali are “bonus time” — many receive a festival bonus.',
    },
    {
      de: 'Wöchentlicher Feiertag variiert: Samstag/Sonntag, je nach Branche.',
      en: 'The weekly day off varies: Saturday/Sunday, depending on the sector.',
    },
  ],
  traditions: [
    {
      de: 'Bei Meetings wird meist mit „Namaste“ oder Handschlag begrüßt.',
      en: 'Meetings usually start with “namaste” or a handshake.',
    },
    {
      de: 'Gästen und neuen Kollegen wird oft Tee angeboten.',
      en: 'Guests and new colleagues are often offered tea.',
    },
    {
      de: 'Wer eine neue Stelle antreten darf, bringt Süßigkeiten fürs Team mit.',
      en: 'Anyone starting a new job brings sweets for the team.',
    },
  ],
  regions: [
    {
      de: 'Bengaluru und Hyderabad stehen für IT, Mumbai für Film und Finanzen, Surat für Textilien.',
      en: 'Bengaluru and Hyderabad stand for IT, Mumbai for film and finance, Surat for textiles.',
    },
    {
      de: 'In ländlichen Regionen dominieren Landwirtschaft und Handwerk mit saisonalen Arbeitszeiten.',
      en: 'In rural areas agriculture and crafts dominate, with seasonal working hours.',
    },
  ],
  images: topicImages['india:work'],
  relatedVocabularyIds: ['vocab-work-04', 'vocab-work-06'],
  relatedLessonId: 'lesson-work',
  relatedActivityIds: ['act-work-1'],
  relatedComparisonId: 'cmp-work',
};
