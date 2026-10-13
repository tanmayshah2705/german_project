import type { CulturalComparison } from '../../types';

export const familyComparison: CulturalComparison = {
  id: 'cmp-family',
  category: 'family',
  germanPerspective: {
    heading: { de: 'Deutschland 🇩🇪 — Kernfamilie', en: 'Germany 🇩🇪 — nuclear family' },
    points: [
      { de: 'Kernfamilie ist das häufigste Modell: Eltern und Kinder unter einem Dach.', en: 'The nuclear family is the most common model: parents and children under one roof.' },
      { de: 'Kinder werden früh selbstständig: eigener Haushalt oft mit 18–25.', en: 'Children become independent early: own household often at 18–25.' },
      { de: 'Eltern und Kinder gelten als gleichberechtigt — Debatten sind üblich.', en: 'Parents and children are considered equal — debates are common.' },
      { de: 'Großeltern betreuen Enkel, aber seltener täglich (Kita ersetzt oft die Betreuung).', en: 'Grandparents look after grandchildren, but rarely daily (daycare often replaces care).' },
      { de: 'Hochzeiten sind meistens ein Tag: Standesamt und Feier.', en: 'Weddings are usually one day: registry and party.' },
    ],
  },
  indianPerspective: {
    heading: { de: 'Indien 🇮🇳 — Joint Family', en: 'India 🇮🇳 — joint family' },
    points: [
      { de: 'Erweiterte Familien leben oft zusammen: Kinder, Eltern, Großeltern.', en: 'Extended families often live together: children, parents, grandparents.' },
      { de: 'Respekt vor Älteren zeigt sich in Sprache und Gesten (Namaste, Verbeugung).', en: 'Respect for elders shows in language and gestures (namaste, bowing).' },
      { de: 'Wichtige Entscheidungen (Heirat, Ausbildung) werden oft familiär besprochen.', en: 'Important decisions (marriage, education) are often discussed within the family.' },
      { de: 'Hochzeiten dauern mehrere Tage mit vielen Gästen.', en: 'Weddings last several days with many guests.' },
      { de: 'In Städten ändert sich das: Viele junge Paare leben in Kernfamilien.', en: 'In cities things are changing: many young couples live in nuclear families.' },
    ],
  },
  similarities: [
    { de: 'Familie steht im Mittelpunkt — in beiden Kulturen.', en: 'Family takes centre stage — in both cultures.' },
    { de: 'Feste und Mahlzeiten werden gemeinsam gefeiert.', en: 'Festivals and meals are celebrated together.' },
    { de: 'Eltern wollen gute Bildung für ihre Kinder.', en: 'Parents want a good education for their children.' },
    { de: 'Beide Länder kennen arrangierte und freie Liebeshochzeiten.', en: 'Both countries know arranged and free-choice marriages.' },
  ],
  differences: [
    { de: 'Wohnform: Deutschland eher Kernfamilie, Indien oft Joint Family.', en: 'Living form: Germany rather nuclear family, India often joint family.' },
    { de: 'Anrede: In Deutschland „du“/„Sie“, in Indien respektvolle Titel und „Ji“.', en: 'Address: in Germany “du”/“Sie”, in India respectful titles and “ji”.' },
    { de: 'Heiratsalter: In Deutschland oft später, in Indien früher (variiert stark).', en: 'Marriage age: in Germany often later, in India earlier (varies greatly).' },
    { de: 'Unterstützung: In Indien finanziert die Familie oft Ausbildung und Wohnen.', en: 'Support: in India the family often finances education and housing.' },
  ],
  observations: [
    {
      title: { de: '„Ji“ als Respektssuffix', en: '“Ji” as respectful suffix' },
      detail: {
        de: '„Sharma ji“ ist in Indien eine respektvolle Anrede — im Deutschen gibt es nur „Sie“ und Titel wie „Herr/Frau“.',
        en: '“Sharma ji” is a respectful address in India — in German there is only “Sie” and titles like “Mr/Ms”.',
      },
    },
    {
      title: { de: 'Wohnen bei den Eltern', en: 'Living with parents' },
      detail: {
        de: 'In Indien ist das Ausziehen nach der Heirat üblich, in Deutschland oft schon vorher — aus Studium oder Job.',
        en: 'In India moving out after marriage is common, in Germany often before — for study or work.',
      },
    },
    {
      title: { de: 'Zwei-Wochen-Regel?', en: 'Two-week rule?' },
      detail: {
        de: 'In Deutschland besucht man Verwandte mit Absprache, in Indien oft spontan — beides ist respektvoll gemeint.',
        en: 'In Germany you visit relatives by arrangement, in India often spontaneously — both are meant respectfully.',
      },
    },
  ],
  vocabularyIds: ['vocab-family-01', 'vocab-family-02', 'vocab-family-06', 'vocab-family-09'],
};
