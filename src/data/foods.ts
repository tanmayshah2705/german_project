import type { FoodItem } from '../types';
import { imagesFor } from './images';

const [germanyFoodImage] = imagesFor('germany:food');
const [indiaFoodImage] = imagesFor('india:food');

/**
 * Representative dishes from Germany and India, written for German learners.
 *
 * Origins are described carefully: several dishes are associated with a region
 * or a community rather than owned by one, and where the origin is debated the
 * text says so instead of choosing a story.
 */
export const foodItems: FoodItem[] = [
  {
    id: 'food-brot',
    name: 'Bread',
    germanName: 'Brot',
    germanWord: 'Brot',
    culture: 'germany',
    context: {
      de: 'Brot gehört in Deutschland zu jeder Mahlzeit — besonders zum Frühstück und zum Abendbrot.',
      en: 'Bread accompanies every meal in Germany — especially breakfast and the evening meal.',
    },
    description: {
      de: 'Es gibt über 300 Brotsorten. Sauerteig, Roggen und Vollkorn sind typisch, und das Brot wird oft dunkel und kräftig gebacken.',
      en: 'There are more than 300 kinds of bread. Sourdough, rye and wholegrain are typical, and bread is often baked dark and hearty.',
    },
    ingredients: ['Roggenmehl', 'Weizenmehl', 'Sauerteig', 'Salz', 'Wasser'],
    germanSentence: 'Ich kaufe ein Brot beim Bäcker.',
    germanSentenceEnglish: 'I buy a loaf of bread at the bakery.',
    vocabularyIds: ['vocab-food-02', 'vocab-food-01'],
    image: germanyFoodImage,
  },
  {
    id: 'food-broetchen',
    name: 'Roll',
    germanName: 'Brötchen',
    germanWord: 'Brötchen',
    culture: 'germany',
    context: {
      de: 'Das Brötchen ist das typische deutsche Frühstücksgebäck. In Süddeutschland und Österreich heißt es „Semmel“, in Teilen Ostdeutschlands „Schrippe“.',
      en: 'The Brötchen is the typical German breakfast roll. In southern Germany and Austria it is called “Semmel”, in parts of eastern Germany “Schrippe”.',
    },
    description: {
      de: 'Klein, knusprig und meistens weiß gebacken. Man isst es mit Butter, Käse, Marmelade oder Wurst.',
      en: 'Small, crisp and usually white. People eat it with butter, cheese, jam or cold cuts.',
    },
    ingredients: ['Weizenmehl', 'Hefe', 'Salz', 'Wasser'],
    germanSentence: 'Ich möchte ein Brötchen mit Käse, bitte.',
    germanSentenceEnglish: 'I would like a roll with cheese, please.',
    vocabularyIds: ['vocab-food-02', 'vocab-food-01'],
  },
  {
    id: 'food-brezel',
    name: 'Pretzel',
    germanName: 'Brezel',
    germanWord: 'Brezel',
    culture: 'germany',
    context: {
      de: 'Die Brezel ist stark mit Bayern und Baden-Württemberg verbunden. Auf dem Oktoberfest isst man sie zur Weißwurst.',
      en: 'The pretzel is strongly associated with Bavaria and Baden-Württemberg. At the Oktoberfest it is eaten with white sausage.',
    },
    description: {
      de: 'Der Teig wird vor dem Backen in Lauge getaucht — daher die braune Kruste und der typische Geschmack.',
      en: 'The dough is dipped in lye before baking — that is what gives it the brown crust and its typical taste.',
    },
    ingredients: ['Weizenmehl', 'Hefe', 'Natronlauge', 'Salz', 'Butter'],
    germanSentence: 'Auf dem Weihnachtsmarkt kaufe ich eine Brezel.',
    germanSentenceEnglish: 'At the Christmas market I buy a pretzel.',
    vocabularyIds: ['vocab-food-02'],
  },
  {
    id: 'food-bratwurst',
    name: 'Bratwurst',
    germanName: 'Bratwurst',
    germanWord: 'Bratwurst',
    culture: 'germany',
    context: {
      de: 'Die Bratwurst hat viele regionale Varianten: von der Nürnberger Rostbratwurst bis zur Thüringer Bratwurst. Es gibt nicht „die eine“ deutsche Bratwurst.',
      en: 'The bratwurst has many regional variants, from the small Nürnberg sausage to the Thuringian one. There is no single “German bratwurst”.',
    },
    description: {
      de: 'Meist vom Schwein, gewürzt mit Salz, Pfeffer und Kräutern, und im Brötchen mit Senf serviert.',
      en: 'Usually pork, seasoned with salt, pepper and herbs, served in a roll with mustard.',
    },
    ingredients: ['Schweinefleisch', 'Salz', 'Pfeffer', 'Majoran', 'Senf'],
    germanSentence: 'Eine Bratwurst mit Senf, bitte.',
    germanSentenceEnglish: 'One bratwurst with mustard, please.',
    vocabularyIds: ['vocab-food-05', 'vocab-food-08'],
  },
  {
    id: 'food-currywurst',
    name: 'Currywurst',
    germanName: 'Currywurst',
    germanWord: 'Currywurst',
    culture: 'germany',
    context: {
      de: 'Die Currywurst ist ein Berliner Klassiker und wird in ganz Deutschland gegessen. Ihre Erfindung wird oft Herta Heuwer zugeschrieben, ist aber nicht eindeutig belegt.',
      en: 'Currywurst is a Berlin classic, eaten all over Germany. Its invention is often attributed to Herta Heuwer, but this is not conclusively documented.',
    },
    description: {
      de: 'Gebratene Wurst in Stücke geschnitten, mit Tomatensoße und Currypulver, oft mit Pommes.',
      en: 'Fried sausage cut into pieces with tomato sauce and curry powder, often served with chips.',
    },
    ingredients: ['Bratwurst', 'Tomatensoße', 'Currypulver', 'Paprika'],
    germanSentence: 'Ich nehme eine Currywurst mit Pommes.',
    germanSentenceEnglish: 'I will take a currywurst with chips.',
    vocabularyIds: ['vocab-food-05', 'vocab-food-09'],
  },
  {
    id: 'food-kartoffelsalat',
    name: 'Potato salad',
    germanName: 'Kartoffelsalat',
    germanWord: 'Kartoffelsalat',
    culture: 'germany',
    context: {
      de: 'Es gibt zwei Hauptarten: mit Mayonnaise im Norden und mit Essig und Öl im Süden. Beides heißt Kartoffelsalat.',
      en: 'There are two main styles: with mayonnaise in the north, with vinegar and oil in the south. Both are called Kartoffelsalat.',
    },
    description: {
      de: 'Gekochte Kartoffeln, Zwiebeln und Gurken. Am 24. Dezember wird er sehr oft mit Würstchen gegessen.',
      en: 'Boiled potatoes, onions and gherkins. On 24 December it is very often eaten with sausages.',
    },
    ingredients: ['Kartoffeln', 'Zwiebeln', 'Gurken', 'Essig', 'Öl oder Mayonnaise'],
    germanSentence: 'Zu Weihnachten essen wir Kartoffelsalat mit Würstchen.',
    germanSentenceEnglish: 'At Christmas we eat potato salad with sausages.',
    vocabularyIds: ['vocab-food-07', 'vocab-festivals-02'],
  },
  {
    id: 'food-apfelstrudel',
    name: 'Apple strudel',
    germanName: 'Apfelstrudel',
    germanWord: 'Apfelstrudel',
    culture: 'germany',
    context: {
      de: 'Apfelstrudel ist in Süddeutschland, Österreich und Böhmen verbreitet — die Wurzeln liegen im ehemaligen Habsburger Raum.',
      en: 'Apple strudel is common in southern Germany, Austria and Bohemia — its roots lie in the former Habsburg area.',
    },
    description: {
      de: 'Sehr dünn gezogener Teig mit Äpfeln, Rosinen und Zimt, warm serviert mit Vanillesoße.',
      en: 'Very thinly stretched dough with apples, raisins and cinnamon, served warm with vanilla sauce.',
    },
    ingredients: ['Mehl', 'Äpfel', 'Rosinen', 'Zimt', 'Zucker'],
    germanSentence: 'Als Nachtisch nehme ich einen Apfelstrudel.',
    germanSentenceEnglish: 'For dessert I will have an apple strudel.',
    vocabularyIds: ['vocab-food-09', 'vocab-food-05'],
  },
  {
    id: 'food-vada-pav',
    name: 'Vada Pav',
    germanName: 'Vada Pav',
    germanWord: 'Vada Pav',
    culture: 'india',
    context: {
      de: 'Vada Pav ist ein Strassenessen aus Mumbai und Maharashtra. Es wird als Snack gegessen, nicht als festliches Gericht.',
      en: 'Vada Pav is street food from Mumbai and Maharashtra. It is eaten as a snack, not as a festive dish.',
    },
    description: {
      de: 'Ein frittiertes Kartoffelbällchen in einem weichen Brötchen, dazu Chutney und grüne Chilis.',
      en: 'A fried potato dumpling in a soft bread roll, with chutney and green chillies.',
    },
    ingredients: ['Kartoffeln', 'Kichererbsenmehl', 'Brötchen', 'Chutney', 'Chili'],
    germanSentence: 'Auf dem Markt kostet ein Vada Pav wenig Geld.',
    germanSentenceEnglish: 'At the market a Vada Pav costs very little money.',
    vocabularyIds: ['vocab-everyday-03', 'vocab-food-08'],
  },
  {
    id: 'food-dosa',
    name: 'Dosa',
    germanName: 'Dosa',
    germanWord: 'Dosa',
    culture: 'india',
    context: {
      de: 'Dosa kommt aus Südindien und wird aus fermentiertem Reis- und Linsen-Teil gebacken. Jede Region hat eigene Varianten.',
      en: 'Dosa comes from southern India and is baked from fermented rice and lentil batter. Each region has its own variants.',
    },
    description: {
      de: 'Dünn, knusprig und oft mit Kokoschutney oder Sambar serviert.',
      en: 'Thin and crisp, often served with coconut chutney or sambar.',
    },
    ingredients: ['Reis', 'Linsen', 'Salz', 'Öl'],
    germanSentence: 'Zum Frühstück esse ich ein Dosa mit Kokoschutney.',
    germanSentenceEnglish: 'For breakfast I eat a dosa with coconut chutney.',
    vocabularyIds: ['vocab-food-10', 'vocab-food-01'],
  },
  {
    id: 'food-idli',
    name: 'Idli',
    germanName: 'Idli',
    germanWord: 'Idli',
    culture: 'india',
    context: {
      de: 'Idli ist ein gedämpfter Reis-Linsen-Kuchen aus Südindien — leicht und deshalb auch als Frühstück beliebt.',
      en: 'Idli is a steamed rice-and-lentil cake from southern India — light, and therefore popular for breakfast.',
    },
    description: {
      de: 'Weich und mild im Geschmack, serviert mit Sambar und Chutney.',
      en: 'Soft and mild in taste, served with sambar and chutney.',
    },
    ingredients: ['Reis', 'Linsen', 'Salz'],
    germanSentence: 'Idli mit Sambar, bitte.',
    germanSentenceEnglish: 'Idli with sambar, please.',
    vocabularyIds: ['vocab-food-10', 'vocab-food-06'],
  },
  {
    id: 'food-dhokla',
    name: 'Dhokla',
    germanName: 'Dhokla',
    germanWord: 'Dhokla',
    culture: 'india',
    context: {
      de: 'Dhokla ist ein Snack aus Gujarat. Er wird gedämpft und ist dadurch leichter als frittiertes Streetfood.',
      en: 'Dhokla is a snack from Gujarat. It is steamed, which makes it lighter than fried street food.',
    },
    description: {
      de: 'Gedämpfter Kichererbsen-Teig, gewürzt mit Senfkörnern und Kurkuma, oft mit Chutney.',
      en: 'Steamed chickpea batter seasoned with mustard seeds and turmeric, often with chutney.',
    },
    ingredients: ['Kichererbsenmehl', 'Joghurt', 'Senfkörner', 'Kurkuma'],
    germanSentence: 'Ich esse Dhokla als Snack am Nachmittag.',
    germanSentenceEnglish: 'I eat dhokla as an afternoon snack.',
    vocabularyIds: ['vocab-food-08', 'vocab-food-09'],
  },
  {
    id: 'food-poha',
    name: 'Poha',
    germanName: 'Poha',
    germanWord: 'Poha',
    culture: 'india',
    context: {
      de: 'Poha wird vor allem in Maharashtra, Madhya Pradesh und Gujarat zum Frühstück gegessen.',
      en: 'Poha is eaten for breakfast especially in Maharashtra, Madhya Pradesh and Gujarat.',
    },
    description: {
      de: 'Gequetschter und gedämpfter Reis mit Zwiebeln, Erdnüssen, Kurkuma und Zitrone.',
      en: 'Flattened and steamed rice with onions, peanuts, turmeric and lemon.',
    },
    ingredients: ['Reisflocken', 'Zwiebeln', 'Erdnüsse', 'Kurkuma', 'Zitrone'],
    germanSentence: 'Zum Frühstück gibt es Poha mit Tee.',
    germanSentenceEnglish: 'For breakfast there is poha with tea.',
    vocabularyIds: ['vocab-food-01', 'vocab-food-10'],
  },
  {
    id: 'food-biryani',
    name: 'Biryani',
    germanName: 'Biryani',
    germanWord: 'Biryani',
    culture: 'india',
    context: {
      de: 'Biryani wird in vielen Regionen Indiens unterschiedlich zubereitet — von Hyderabad bis Lucknow. Von „einem“ Rezept kann man nicht sprechen.',
      en: 'Biryani is prepared differently across India — from Hyderabad to Lucknow. There is no single recipe.',
    },
    description: {
      de: 'Gewürzter Reis, oft mit Fleisch oder Gemüse, in Schichten gekocht, dazu Joghurt oder Raita.',
      en: 'Spiced rice, often with meat or vegetables, cooked in layers, served with yoghurt or raita.',
    },
    ingredients: ['Basmatireis', 'Gewürze', 'Zwiebeln', 'Fleisch oder Gemüse', 'Joghurt'],
    germanSentence: 'Zum Festessen kochen wir Biryani mit Gemüse.',
    germanSentenceEnglish: 'For the festive meal we cook biryani with vegetables.',
    vocabularyIds: ['vocab-food-10', 'vocab-food-07'],
    image: indiaFoodImage,
  },
];

const foodById = new Map(foodItems.map((item) => [item.id, item]));

export function getFoodById(id: string): FoodItem | undefined {
  return foodById.get(id);
}

export function getFoodsByCulture(culture: FoodItem['culture']): FoodItem[] {
  return foodItems.filter((item) => item.culture === culture);
}
