import type { CulturalTopic } from '../../../types';
import { topicImages } from '../../images';

export const foodIndia: CulturalTopic = {
  id: 'topic-food-india',
  slug: 'food',
  category: 'food',
  country: 'india',
  title: { de: 'Essen in Indien', en: 'Eating in India' },
  description: {
    de: 'Reis, Brot, Gewürze — Regionen, Mahlzeiten und Essgewohnheiten in Indien.',
    en: 'Rice, bread, spices — regions, meals and eating habits in India.',
  },
  introduction: {
    de: 'Indien ist sehr vielfältig: Im Süden dominiert Reis, im Norden oft Weizenbrot (Roti, Naan). Die Gewürze unterscheiden sich von Staat zu Staat. Wer „indische Küche“ sagt, meint eigentlich viele Küchen — von Punjabi über Bengali bis Tamilisch.',
    en: 'India is very diverse: in the south rice dominates, in the north often wheat bread (roti, naan). The spices differ from state to state. Anyone saying “Indian cuisine” really means many cuisines — from Punjabi to Bengali to Tamil.',
  },
  sections: [
    {
      kind: 'prose',
      heading: { de: 'Mahlzeiten am Tag', en: 'Meals through the day' },
      body: {
        de: 'Viele Menschen essen dreimal am Tag: ein leichtes Frühstück, ein großes Mittagessen und ein Abendessen. Das Mittagessen gilt als wichtigste Mahlzeit. Es besteht oft aus Reis oder Brot, Dal (Linsen), Gemüse und Joghurt. Wer es scharf mag, gibt Chutney oder frischen Chili dazu.',
        en: 'Many people eat three times a day: a light breakfast, a large lunch and dinner. Lunch is considered the most important meal. It often consists of rice or bread, dal (lentils), vegetables and yoghurt. Those who like it hot add chutney or fresh chilli.',
      },
    },
    {
      kind: 'list',
      heading: { de: 'Das Thali', en: 'The thali' },
      body: {
        de: 'Ein Thali ist ein Tablett mit vielen kleinen Schalen: Dal, Curry, Reis, Brot, Pickles und Süßem. Man isst mit den Fingern — normalerweise mit der rechten Hand. Das Brot (Roti, Chapati) wird benutzt, um Gemüse aufzunehmen.',
        en: 'A thali is a tray with many small bowls: dal, curry, rice, bread, pickles and something sweet. People eat with their fingers — usually the right hand. The bread (roti, chapati) is used to scoop up vegetables.',
      },
    },
    {
      kind: 'prose',
      heading: { de: 'Vegetarisch und Getränke', en: 'Vegetarian options and drinks' },
      body: {
        de: 'Vegetarisches Essen ist in Indien verbreitet und vielfältig — viele Menschen essen kein Fleisch aus religiösen oder kulturellen Gründen. Getränke: Chai (Tee mit Milch und Gewürzen), Lassi (Joghurtdrink), Wasser mit Mineralien. Bei Straßenständen nimmt man am besten abgefülltes Wasser.',
        en: 'Vegetarian food is widespread and varied in India — many people do not eat meat for religious or cultural reasons. Drinks: chai (tea with milk and spices), lassi (yoghurt drink), mineral water. At street stalls it is safest to take bottled water.',
      },
    },
  ],
  facts: [
    {
      de: 'Indien hat über 28 Bundesstaaten — jede hat eigene Spezialitäten.',
      en: 'India has more than 28 states — each has its own specialities.',
    },
    {
      de: 'In Kerala wird viel Kokosnuss verwendet, in Punjab Sahne und Butter.',
      en: 'In Kerala, coconut is used a lot; in Punjab, cream and butter.',
    },
    {
      de: 'Mischküchen sind möglich: Wer möchte, isst Reis und Brot zusammen.',
      en: 'Mixing is possible: people eat rice and bread together if they want.',
    },
    {
      de: 'Festtage wie Diwali bringen besondere Süßigkeiten: Ladoo, Barfi, Kheer.',
      en: 'Festivals such as Diwali bring special sweets: ladoo, barfi, kheer.',
    },
  ],
  traditions: [
    {
      de: 'Gäste werden mit einem Glas Wasser oder Tee empfangen — „Pehle paani“ (erst Wasser) ist ein klassischer Satz.',
      en: 'Guests are welcomed with a glass of water or tea — offering a drink first is a classic courtesy.',
    },
    {
      de: 'Mit der rechten Hand essen gilt als höflich; die linke Hand gilt als unrein.',
      en: 'Eating with the right hand is considered polite; the left hand is considered unclean.',
    },
    {
      de: 'In vielen Familien wird für Nachbarn und ältere Menschen eine Portion abgegeben.',
      en: 'In many families a portion is shared with neighbours and older people.',
    },
  ],
  regions: [
    {
      de: 'Südindien (Tamil Nadu, Kerala): Reis, Kokos, scharfe Currys, Dosa und Idli. Nordindien: Naan, Paneer, milder Currys, Dal Makhani.',
      en: 'South India (Tamil Nadu, Kerala): rice, coconut, hot curries, dosa and idli. North India: naan, paneer, milder curries, dal makhani.',
    },
    {
      de: 'Bengalien ist für Süßigkeiten und Fisch bekannt, Rajasthan für trockene Gerichte mit Getreide.',
      en: 'Bengal is known for sweets and fish, Rajasthan for dry dishes with grains.',
    },
  ],
  images: topicImages['india:food'],
  relatedVocabularyIds: ['vocab-food-04', 'vocab-food-06', 'vocab-food-08', 'vocab-food-09', 'vocab-food-10'],
  relatedLessonId: 'lesson-food',
  relatedActivityIds: ['act-food-1', 'act-food-2'],
  relatedComparisonId: 'cmp-food',
};
