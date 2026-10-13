import type { CulturalTopic } from '../../../types';
import { topicImages } from '../../images';

export const festivalsGermany: CulturalTopic = {
  id: 'topic-festivals-germany',
  slug: 'festivals',
  category: 'festivals',
  country: 'germany',
  title: { de: 'Feste und Feiern in Deutschland', en: 'Festivals and celebrations in Germany' },
  description: {
    de: 'Advent, Karneval, Oktoberfest und regionale Straßenfeste im Jahreslauf.',
    en: 'Advent, carnival, Oktoberfest and local street festivals through the year.',
  },
  introduction: {
    de: 'Feste in Deutschland gehören zum Jahr wie Wochenenden zum Monat. Manche Feste sind religiös (Weihnachten, Ostern), manche regional (Karneval, Oktoberfest) und manche kommen in den letzten Jahren aus anderen Kulturen dazu (zum Beispiel Diwali-Feiern in großen Städten).',
    en: 'Festivals in Germany belong to the year the way weekends belong to a month. Some are religious (Christmas, Easter), some regional (carnival, Oktoberfest) and some have arrived from other cultures in recent years (for example Diwali celebrations in larger cities).',
  },
  sections: [
    {
      kind: 'prose',
      heading: { de: 'Weihnachten und Advent', en: 'Christmas and Advent' },
      body: {
        de: 'Von Ende November bis Weihnachten ist viele Städten ein Weihnachtsmarkt (der Weihnachtsmarkt) offen. Da gibt es Glühwein, Lebkuchen und handgemachte Geschenke. Familien stellen einen Adventskranz mit vier Kerzen auf den Tisch und öffnen ein Türchen am Adventskalender. Am 24. Dezember wird beschenkt, am 25. und 26. Dezember besucht man Verwandte.',
        en: 'From late November to Christmas, many cities have an open Christmas market. There you find mulled wine, gingerbread and handmade gifts. Families put an Advent wreath with four candles on the table and open one door of the Advent calendar. Gifts are exchanged on 24 December; on 25 and 26 December people visit relatives.',
      },
    },
    {
      kind: 'prose',
      heading: { de: 'Karneval, Fasching, Oktoberfest', en: 'Carnival and Oktoberfest' },
      body: {
        de: 'Vor der Fastenzeit feiern viele Regionen Karneval — in Köln, Mainz und Düsseldorf ist es sehr groß. Man verkleidet sich, singt Lieder und zieht mit Umzügen durch die Stadt. In Bayern beginnt das Oktoberfest Mitte September: Man trifft sich in großen Zelten, isst Hendl und Brezn und trinkt Bier (auch alkoholfreie Getränke für Kinder und Jugendliche).',
        en: 'Before Lent, many regions celebrate carnival — in Cologne, Mainz and Düsseldorf it is very large. People dress up, sing songs and join parades. In Bavaria, Oktoberfest starts in mid-September: people meet in large tents, eat chicken and pretzels and drink beer (soft drinks are also available for children and teenagers).',
      },
    },
    {
      kind: 'list',
      heading: { de: 'Was viele Deutsche gemeinsam feiern', en: 'What many Germans celebrate together' },
      body: {
        de: 'Silvester mit Feuerwerk, Geburtstage mit Kuchen im Büro, Abschied von der Schule mit Abiball, Hochzeiten mit Trauung und anschließendem Fest. Feiern ist oft privat: Die Einladung kommt per Nachricht, das Geschenk ist meist bescheiden.',
        en: 'New Year’s Eve with fireworks, birthdays with cake in the office, school leaving with a prom, weddings with a ceremony followed by a party. Celebrations are often private: the invitation arrives by message and the gift is usually modest.',
      },
    },
  ],
  facts: [
    {
      de: 'Der Kölner Karneval beginnt am 11.11. um 11:11 Uhr und dauert bis Aschermittwoch.',
      en: 'Cologne’s carnival starts on 11 November at 11:11 am and lasts until Ash Wednesday.',
    },
    {
      de: 'Das Oktoberfest ist eigentlich ein Erntedankfest — die erste Feier war 1810.',
      en: 'Oktoberfest is actually a harvest festival — the first celebration was in 1810.',
    },
    {
      de: 'Am 3. Oktober ist der Tag der Deutschen Einheit und ein gesetzlicher Feiertag.',
      en: '3 October is German Unity Day and a public holiday.',
    },
    {
      de: 'In manchen Bundesländern ist Fasching ein Feiertag, in anderen nicht.',
      en: 'In some federal states carnival Monday is a public holiday, in others it is not.',
    },
  ],
  traditions: [
    {
      de: 'Zur Adventszeit backen viele Familien Plätzchen (Weihnachtskekse) selbst.',
      en: 'During Advent, many families bake Christmas cookies themselves.',
    },
    {
      de: 'Zum Geburtstag bekommt man oft einen Kranz aus Luftschlangen — man „hat Geburtstag“.',
      en: 'On a birthday you often receive a garland of paper streamers — you “have birthday”.',
    },
    {
      de: 'Am Silvesterabend gibt es oft Raclette oder Fondue mit Freunden.',
      en: 'On New Year’s Eve, raclette or fondue with friends is common.',
    },
  ],
  regions: [
    {
      de: 'In Köln und Mainz ist Karneval groß, im katholischen Süden eher klein; im Protestantischen Norden wird Fastnacht seltener gefeiert.',
      en: 'Carnival is big in Cologne and Mainz, smaller in the Catholic south; in the Protestant north it is celebrated less.',
    },
    {
      de: 'Der Schweizerdeutsch-Raum und Österreich haben eigene Formen: Fasching, Fasnacht, Innviertler Fasching.',
      en: 'German-speaking Switzerland and Austria have their own forms of carnival.',
    },
  ],
  images: topicImages['germany:festivals'],
  relatedVocabularyIds: ['vocab-festivals-01', 'vocab-festivals-02', 'vocab-festivals-03', 'vocab-festivals-05', 'vocab-festivals-08'],
  relatedLessonId: 'lesson-festivals',
  relatedActivityIds: ['act-festivals-1', 'act-festivals-2'],
  relatedComparisonId: 'cmp-festivals',
};
