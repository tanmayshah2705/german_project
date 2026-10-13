import type { CulturalTopic } from '../../../types';
import { topicImages } from '../../images';

export const familyGermany: CulturalTopic = {
  id: 'topic-family-germany',
  slug: 'family',
  category: 'family',
  country: 'germany',
  title: { de: 'Familie und soziales Leben', en: 'Family and social life in Germany' },
  description: {
    de: 'Kleinfamilie, Freunde, Nachbarn — wie Menschen in Deutschland zusammenleben.',
    en: 'Nuclear families, friends, neighbours — how people live together in Germany.',
  },
  introduction: {
    de: '„Familie“ bedeutet in Deutschland unterschiedliche Dinge. Die meisten Kinder wachsen mit ihren Eltern zusammen auf (die Kleinfamilie). Große Familien mit Großeltern unter einem Dach gibt es seltener, aber der Kontakt zu Großeltern und Onkeln ist oft eng.',
    en: '“Family” means different things in Germany. Most children grow up with their parents (the nuclear family). Large families with grandparents under one roof are less common, but contact with grandparents and aunts and uncles is often close.',
  },
  sections: [
    {
      kind: 'prose',
      heading: { de: 'Alltag in der Familie', en: 'Daily life in the family' },
      body: {
        de: 'Eltern arbeiten oft beide. Deshalb gibt es Krippen, Kindergärten und Horte — Kinder bleiben dort bis zum Nachmittag. Viele Familien essen abends gemeinsam, aber nicht immer: Sportvereine, Musikschule und Hausaufgaben füllen den Nachmittag. Am Wochenende wird gearbeitet im Garten, besucht oder gefeiert.',
        en: 'Parents often both work. That is why there are crèches, kindergartens and after-school clubs — children stay there until the afternoon. Many families eat together in the evening, but not always: sports clubs, music school and homework fill the afternoon. At the weekend people do garden work, visit or celebrate.',
      },
    },
    {
      kind: 'list',
      heading: { de: 'Freunde und Nachbarn', en: 'Friends and neighbours' },
      body: {
        de: 'Freunde trifft man im Verein, in der Schule oder am Arbeitsplatz. Nachbarschaftliche Hilfe ist üblich: Man passt auf Pakete auf oder gießt die Pflanzen im Urlaub. Privatsphäre ist trotzdem wichtig — ohne Ankündigung kommt man nicht einfach vorbei.',
        en: 'Friends are met in clubs, at school or at work. Helping neighbours is normal: you watch deliveries or water plants during holidays. Privacy is still important — you do not simply drop by without announcing it.',
      },
    },
    {
      kind: 'prose',
      heading: { de: 'Ältere Menschen und Pflege', en: 'Older people and care' },
      body: {
        de: 'Viele ältere Menschen leben allein und zu Hause. Wenn Pflege nötig ist, unterstützen Verwandte, mobile Dienste oder Pflegeheime. Der Staat zahlt eine „Pflegeversicherung“ — das Geld hilft bei der Betreuung. Besuche bei den Großeltern sind oft ein fester Termin im Monat.',
        en: 'Many older people live alone at home. When care is needed, relatives, mobile services or care homes support them. The state pays a “Pflegeversicherung” (long-term care insurance) that helps cover costs. Visiting grandparents is often a fixed date once a month.',
      },
    },
  ],
  facts: [
    {
      de: 'Ab 15 Uhr holen viele Grundschulkinder ihre Kinder vom Hort ab — das ist ein typischer Familienablauf.',
      en: 'From 3 pm many primary school children are picked up from the after-school club — a typical family routine.',
    },
    {
      de: 'Elternzeit (Mutterschafts- und Vaterschaftsurlaub) gibt es in Deutschland bis zu drei Jahre pro Kind.',
      en: 'Parental leave exists in Germany for up to three years per child.',
    },
    {
      de: 'Die Uhrzeit „zehn vor acht“ ist in vielen Familien die Essenszeit am Abend.',
      en: '“Ten to eight” is the dinner time in many families.',
    },
    {
      de: 'Vereine (Vereine für Sport, Musik, Tiere) sind ein wichtiger Teil des sozialen Lebens.',
      en: 'Clubs (for sport, music, animals) are an important part of social life.',
    },
  ],
  traditions: [
    {
      de: 'Zum Geburtstag gratuliert man am Abend vorher — man „kommt zum Geburtstag“.',
      en: 'On a birthday, congratulations happen the evening before — you “come to the birthday”.',
    },
    {
      de: 'Familien treffen sich oft bei einem „Sonntagsessen“ oder beim Grillen im Garten.',
      en: 'Families often meet for a “Sunday lunch” or a barbecue in the garden.',
    },
    {
      de: 'Paten (Taufpaten) bleiben oft ein Leben lang enge Ansprechpartner für Kinder.',
      en: 'Godparents often stay close contacts for a child throughout life.',
    },
  ],
  regions: [
    {
      de: 'In den neuen Bundesländern war bis in die 1990er Jahre die Kinderbetreuung ausgebaut — der Anteil berufstätiger Mütter ist bis heute etwas höher als im Westen.',
      en: 'In the former eastern states, childcare was well established until the 1990s — the share of working mothers is still somewhat higher than in the west.',
    },
    {
      de: 'In größeren Städten leben mehr Alleinstehende; auf dem Land wohnen Familien häufiger im eigenen Haus.',
      en: 'More single people live in larger cities; in the countryside families more often live in their own house.',
    },
  ],
  images: topicImages['germany:family'],
  relatedVocabularyIds: ['vocab-family-01', 'vocab-family-02', 'vocab-family-04', 'vocab-family-06', 'vocab-family-09'],
  relatedLessonId: 'lesson-family',
  relatedActivityIds: ['act-family-1', 'act-family-2'],
  relatedComparisonId: 'cmp-family',
};
