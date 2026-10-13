import type { Category, CategoryId } from '../types';

/**
 * The seven cultural categories. Every topic, comparison, lesson,
 * vocabulary entry, quiz and activity is tied to one of these ids.
 */
export const categories: Category[] = [
  {
    id: 'food',
    name: { de: 'Essen und Essgewohnheiten', en: 'Food and Eating Habits' },
    tagline: {
      de: 'Vom Büroklappenbrot bis zum Thali — wie beide Länder zum Tisch kommen.',
      en: 'From office canteen bread to thali — how both countries come to the table.',
    },
    icon: 'UtensilsCrossed',
    accent: 'saffron',
    order: 1,
  },
  {
    id: 'festivals',
    name: { de: 'Feste und Feiern', en: 'Festivals and Celebrations' },
    tagline: {
      de: 'Weihnachtsmarkt, Diwali, Karneval, Holi — Farben, Lichter, Gemeinschaft.',
      en: 'Christmas market, Diwali, carnival, Holi — colours, lights, community.',
    },
    icon: 'PartyPopper',
    accent: 'gold',
    order: 2,
  },
  {
    id: 'family',
    name: { de: 'Familie und soziales Leben', en: 'Family and Social Life' },
    tagline: {
      de: 'Wer wohnt zusammen, wer kümmert sich um wen, wie trifft man sich?',
      en: 'Who lives together, who cares for whom, how do people meet?',
    },
    icon: 'Users',
    accent: 'forest',
    order: 3,
  },
  {
    id: 'education',
    name: { de: 'Bildung', en: 'Education' },
    tagline: {
      de: 'Von der Grundschule zur Universität — Wege durch das Bildungssystem.',
      en: 'From primary school to university — paths through the education system.',
    },
    icon: 'GraduationCap',
    accent: 'forest',
    order: 4,
  },
  {
    id: 'work',
    name: { de: 'Arbeitskultur', en: 'Work Culture' },
    tagline: {
      de: 'Pünktlichkeit, Urlaub, Hierarchie und die Pause im Alltag der Arbeit.',
      en: 'Punctuality, holiday, hierarchy and the breaks in working life.',
    },
    icon: 'Briefcase',
    accent: 'clay',
    order: 5,
  },
  {
    id: 'etiquette',
    name: { de: 'Soziale Etikette', en: 'Social Etiquette' },
    tagline: {
      de: 'Duzen oder Siezen, Namaste oder Händedruck — Umgang miteinander.',
      en: 'Informal or formal address, namaste or handshake — how we treat each other.',
    },
    icon: 'HeartHandshake',
    accent: 'saffron',
    order: 6,
  },
  {
    id: 'everyday',
    name: { de: 'Alltag', en: 'Everyday Life' },
    tagline: {
      de: 'Einkaufen, Verkehr, Freizeit — die kleinen Routinen des Lebens.',
      en: 'Shopping, transport, leisure — the small routines of life.',
    },
    icon: 'Coffee',
    accent: 'gold',
    order: 7,
  },
];

export const categoryById = (id: CategoryId): Category =>
  categories.find((category) => category.id === id) ?? categories[0];
