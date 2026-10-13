import type { CulturalTopic } from '../../../types';
import { topicImages } from '../../images';

export const foodGermany: CulturalTopic = {
  id: 'topic-food-germany',
  slug: 'food',
  category: 'food',
  country: 'germany',
  title: { de: 'Essen in Deutschland', en: 'Eating in Germany' },
  description: {
    de: 'Brot, Mittagessen und Kaffee — Routinen rund um den deutschen Tisch.',
    en: 'Bread, lunch and coffee — routines around the German table.',
  },
  introduction: {
    de: 'In Deutschland gilt das Brot als wichtiger Teil des Essens. Es gibt viele Brotsorten: Vollkornbrot, Roggenbrot, Laugenbrezeln. Viele Menschen essen morgens Brot mit Käse oder Aufstrich und trinken Kaffee dazu.',
    en: 'In Germany, bread is considered an important part of eating. There are many kinds of bread: wholemeal bread, rye bread, pretzel rolls. Many people eat bread with cheese or spread in the morning and drink coffee with it.',
  },
  sections: [
    {
      kind: 'prose',
      heading: { de: 'Das mittägliche Essen', en: 'The midday meal' },
      body: {
        de: 'Traditionell ist das Mittagessen die Hauptmahlzeit. Viele Menschen essen zwischen 12 und 14 Uhr eine warme Mahlzeit, zum Beispiel Schnitzel, Eintopf oder Nudeln mit Soße. In Kantinen, Schulen und Betrieben ist das Mittagessen oft die größte Mahlzeit des Tages. Abends essen viele Deutsche leichter: Brot, Suppe oder Salat. In Familien und Restaurants ist es üblich, vor dem Essen „Guten Appetit“ zu sagen.',
        en: 'Traditionally, lunch is the main meal. Many people eat a warm meal between 12 and 2 pm, for example schnitzel, stew or pasta with sauce. In canteens, schools and companies, lunch is often the biggest meal of the day. In the evening, many Germans eat more lightly: bread, soup or salad. In families and restaurants it is common to say “Guten Appetit” before eating.',
      },
    },
    {
      kind: 'list',
      heading: { de: 'Kaffee und Kuchen', en: 'Coffee and cake' },
      body: {
        de: 'Am Wochenende treffen sich viele Menschen zum „Kaffee und Kuchen“. Die Einladung heißt oft „Kaffeeklatsch“. Dazu gibt es Kuchen wie Streuselkuchen, Schwarzwälder Kirschtorte oder Marmorkuchen. In der Bäckerei gibt es außerdem morgens frische Brötchen und nachmittags warme Brezeln. Ein Café-Besuch ist ein beliebtes Treffen mit Freunden.',
        en: 'At the weekend many people meet for “coffee and cake”. The invitation is often called a “Kaffeeklatsch”. There is cake such as crumble cake, Black Forest gateau or marble cake. Bakeries also sell rolls, croissants and fresh pretzels in the afternoon. Meeting in a café is a popular way to meet friends.',
      },
    },
  ],
  facts: [
    {
      de: 'In Deutschland gibt es über 300 Brotsorten — mehr als in jedem anderen Land.',
      en: 'Germany has more than 300 types of bread — more than any other country.',
    },
    {
      de: 'Die mittägliche Pause wird oft „Mittagspause“ genannt; viele Läden schließen kurz dafür.',
      en: 'The midday break is often called “Mittagspause”; many shops close briefly for it.',
    },
    {
      de: 'Deutschland hat ein eigenes Brot-Register: Das „Brotkultur-Erbe“ steht seit 2014 auf der Liste des UNESCO-Welterbes.',
      en: 'Germany has its own bread register: bread culture has been part of Germany’s intangible cultural heritage list since 2014.',
    },
    {
      de: 'In vielen Restaurants zahlt man pro Person, auch wenn man gemeinsam isst.',
      en: 'In many restaurants each person pays for themselves, even when eating together.',
    },
  ],
  traditions: [
    {
      de: 'Vor dem Essen sagt man „Guten Appetit!“ — auch in der Kantine und in der Schule.',
      en: 'Before eating, people say “Guten Appetit!” — also in the canteen and at school.',
    },
    {
      de: 'Zum Frühstück gibt es oft Brot, Aufschnitt, Käse und ein Ei. Ein komplettes Frühstück heißt „ausgedehntes Frühstück“.',
      en: 'Breakfast often means bread, cold cuts, cheese and an egg. A full breakfast is called an “ausgedehntes Frühstück”.',
    },
    {
      de: 'Beim Einladen zahlt in der Regel der Gastgeber. In der Gruppe wird oft „getrennt“ gezahlt.',
      en: 'When invited, the host usually pays. In a group, people often pay separately (“getrennt”).',
    },
  ],
  regions: [
    {
      de: 'Im Norden isst man oft Fisch (Finkenwerder Scholle), im Süden mehr Knödel und Spätzle. In Bayern zählt das Brezen zum Frühstück, in Hessen zur Suppe.',
      en: 'In the north, fish is common; in the south there are more dumplings and spaetzle. In Bavaria the pretzel belongs to breakfast, in Hesse it is eaten with soup.',
    },
    {
      de: 'Die Küche unterscheidet sich auch heute regional: Was in Hamburg „Fischbrötchen“ heißt, ist woanders einfach ein „Brötchen mit Fisch“.',
      en: 'The cuisine still differs by region: what Hamburg calls “Fischbrötchen” is simply a “roll with fish” elsewhere.',
    },
  ],
  images: topicImages['germany:food'],
  relatedVocabularyIds: ['vocab-food-01', 'vocab-food-02', 'vocab-food-03', 'vocab-food-05', 'vocab-food-07'],
  relatedLessonId: 'lesson-food',
  relatedActivityIds: ['act-food-1', 'act-food-2'],
  relatedComparisonId: 'cmp-food',
};
