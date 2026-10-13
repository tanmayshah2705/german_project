import type { CulturalComparison } from '../../types';

export const foodComparison: CulturalComparison = {
  id: 'cmp-food',
  category: 'food',
  germanPerspective: {
    heading: { de: 'Deutschland 🇩🇪 — Brotland', en: 'Germany 🇩🇪 — land of bread' },
    points: [
      { de: 'Brot ist das Grundnahrungsmittel: über 3000 Sorten, vom Roggenbrot bis zum Vollkornbrot.', en: 'Bread is the staple food: over 3,000 varieties, from rye to wholegrain.' },
      { de: 'Abendessen ist oft „brot“: Käse, Wurst, Gemüse auf Brot („Abendbrot“).', en: 'Dinner is often “bread”: cheese, cold cuts, vegetables on bread (“Abendbrot”).' },
      { de: 'Mittagessen ist die Hauptmahlzeit, meist um 12–13 Uhr.', en: 'Lunch is the main meal, usually at 12–1 pm.' },
      { de: 'Kaffee und Kuchen am Nachmittag („Kaffee und Kuchen“) ist eine feste Tradition.', en: 'Coffee and cake in the afternoon is a fixed tradition.' },
      { de: 'Vegetarisches Essen ist im Alltag verbreitet, Fleisch ist aber klassisch (Schnitzel, Bratwurst).', en: 'Vegetarian food is common, but meat is classic (schnitzel, bratwurst).' },
    ],
  },
  indianPerspective: {
    heading: { de: 'Indien 🇮🇳 — Reis und Gewürze', en: 'India 🇮🇳 — rice and spices' },
    points: [
      { de: 'Reis ist im Süden das Hauptnahrungsmittel, Brot (Roti, Naan) im Norden.', en: 'Rice is the staple of the south, bread (roti, naan) of the north.' },
      { de: 'Das Thali vereint mehrere Gerichte: Dal, Curry, Reis, Brot, Chutney.', en: 'The thali combines several dishes: dal, curry, rice, bread, chutney.' },
      { de: 'Gewürze wie Kurkuma, Kardamom und Kreuzkümmel prägen den Geschmack.', en: 'Spices like turmeric, cardamom and cumin define the flavour.' },
      { de: 'Vegetarisches Essen ist in vielen Regionen Standard — aus religiösen und kulturellen Gründen.', en: 'Vegetarian food is standard in many regions — for religious and cultural reasons.' },
      { de: 'Street Food wie Samosa, Pav Bhaji oder Dosa ist im Alltag präsent.', en: 'Street food like samosa, pav bhaji or dosa is part of everyday life.' },
    ],
  },
  similarities: [
    { de: 'Beide Kulturen kennen das „Sonntagsessen“ als festes Familienritual.', en: 'Both cultures have the “Sunday meal” as a family ritual.' },
    { de: 'Street Food ist beliebt: Currywurst und Döner in Deutschland, Samosa und Chaat in Indien.', en: 'Street food is popular: currywurst and döner in Germany, samosa and chaat in India.' },
    { de: 'Brot ist in beiden Ländern Alltag — nur die Zubereitung unterscheidet sich.', en: 'Bread is everyday life in both countries — only the preparation differs.' },
    { de: 'Vegetarische Küchen sind in beiden Ländern entwickelt und vielfältig.', en: 'Both countries have developed, varied vegetarian cuisines.' },
  ],
  differences: [
    { de: 'Gewürze: Deutsch eher mild (Pfeffer, Petersilie), Indisch komplex und oft scharf.', en: 'Spices: German rather mild (pepper, parsley), Indian complex and often hot.' },
    { de: 'Mahlzeitenzeit: Deutschland 7/12/18 Uhr, Indien oft 8/13/20 Uhr.', en: 'Meal times: Germany 7 am/noon/6 pm, India often 8 am/1 pm/8 pm.' },
    { de: 'Reis vs. Brot: In Deutschland Brot dominant, in Indien regional geteilt.', en: 'Rice vs. bread: bread dominates in Germany, divided by region in India.' },
    { de: 'Gastfreundschaft: In Indien wird mehrfach nachgeschenkt, in Deutschland öfter „nein“ akzeptiert.', en: 'Hospitality: in India refilling is repeated, in Germany “no thank you” is accepted sooner.' },
  ],
  observations: [
    {
      title: { de: 'Chai und Tee', en: 'Chai and tea' },
      detail: {
        de: 'In Deutschland trinkt man oft Kaffee („Kaffee und Kuchen“), in Indien Chai — beide Kulturen haben ihre Teepausen.',
        en: 'In Germany people often drink coffee (“Kaffee und Kuchen”), in India chai — both cultures have their tea breaks.',
      },
    },
    {
      title: { de: 'Essen mit den Händen', en: 'Eating with hands' },
      detail: {
        de: 'In Indien isst man traditionell mit den Fingern (rechte Hand). In Deutschland ist das seltener — aber Brot isst man auch mit den Händen.',
        en: 'In India food is traditionally eaten with fingers (right hand). In Germany that is rarer — but bread is also eaten with hands.',
      },
    },
    {
      title: { de: 'Festtagsessen', en: 'Festival food' },
      detail: {
        de: 'Zu Weihnachten gibt es in Deutschland Weihnachtsgans oder Fondue, zu Diwali in Indien Ladoo und Barfi — Süßes steht im Mittelpunkt.',
        en: 'At Christmas Germans have roast goose or fondue, at Diwali Indians have ladoo and barfi — sweets take centre stage.',
      },
    },
  ],
  vocabularyIds: ['vocab-food-01', 'vocab-food-02', 'vocab-food-08', 'vocab-food-10'],
};
