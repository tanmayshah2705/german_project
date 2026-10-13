import type { Lesson } from '../../types';

export const foodLesson: Lesson = {
  id: 'lesson-food',
  category: 'food',
  title: { de: 'Lektion 1: Essen und Kultur', en: 'Lesson 1: Food and culture' },
  summary: {
    de: 'Wie Brot und Reis zwei Küchen prägen — und wie du über Essen auf Deutsch sprichst.',
    en: 'How bread and rice shape two cuisines — and how to talk about food in German.',
  },
  difficulty: 'A1',
  steps: [
    {
      kind: 'discover',
      heading: { de: 'Entdecken: Zwei Küchen im Vergleich', en: 'Discover: two cuisines compared' },
      body: {
        de: 'Stell dir zwei Teller vor: einer mit Bauernbrot, Käse und Wurst, der andere mit Reis, Dal und Currysauce. Beide gehören zu einem Alltag, der viel über eine Kultur erzählt. In Deutschland ist Brot Kult — über 3000 Sorten, vom Roggenbrot bis zum Laugenbrezel. In Indien ist Reis im Süden das Grundnahrungsmittel, während im Norden Brot wie Roti und Naan den Tisch bestimmt.',
        en: 'Picture two plates: one with farmhouse bread, cheese and cold cuts, the other with rice, dal and curry sauce. Both belong to an everyday life that tells you a lot about a culture. In Germany bread is sacred — over 3,000 varieties, from rye bread to pretzel. In India rice is the staple of the south, while in the north breads like roti and naan dominate the table.',
      },
    },
    {
      kind: 'understand',
      heading: { de: 'Verstehen: Gewürze und Regionen', en: 'Understand: spices and regions' },
      body: {
        de: 'Indiens Küche ist keine einzelne Küche: Jeder Bundesstaat hat eigene Gewürzmischungen. Kerala nutzt viel Kokosnuss, Punjab Sahne und Butter, Bengalien Muschel und Senföl. In Deutschland unterscheiden sich die Regionen auch — schwäbische Spätzle, bayerische Brezn, norddeutscher Fisch. „Indisch“ oder „deutsch“ meint also immer auch: „aus welcher Region?“',
        en: 'Indian cuisine is not one cuisine: every state has its own spice blends. Kerala uses a lot of coconut, Punjab cream and butter, Bengal mustard oil. In Germany regions differ too — Swabian spätzle, Bavarian pretzels, northern fish. So “Indian” or “German” always also means: “from which region?”',
      },
    },
    {
      kind: 'compare',
      heading: { de: 'Vergleichen: Gemeinsamkeiten entdecken', en: 'Compare: finding common ground' },
      body: {
        de: 'Überraschend viel ist ähnlich: Beide Kulturen kennen das „Sonntagsessen“ — in Deutschland Sauerbraten, in Indien Biryani oder festliches Thali. Beide schätzen Brot als Alltagsnahrung. Beide haben ein reiches Street-Food: Currywurst und Döner in Deutschland, Samosa und Pav Bhaji in Indien. Der Unterschied liegt oft in der Schärfe und in der Bedeutung von Gewürzen.',
        en: 'Surprisingly much is similar: both cultures know the “Sunday meal” — in Germany sauerbraten, in India biryani or festive thali. Both treasure bread as everyday food. Both have rich street food: currywurst and döner in Germany, samosa and pav bhaji in India. The difference often lies in spiciness and the role of spices.',
      },
    },
    {
      kind: 'learnGerman',
      heading: { de: 'Deutsch lernen: Am Esstisch', en: 'Learn German: at the table' },
      body: {
        de: 'Wichtigste Sätze für den Alltag: „Guten Appetit!“ (vor dem Essen), „Das schmeckt gut!“, „Ich habe Hunger / Durst.“, „Die Rechnung, bitte.“ (im Restaurant), „Können Sie mir empfehlen …?“ Den Artikel merken: der Hunger, die Suppe, das Brot, das Essen. Achte auf „der Reis“ — im Deutschen maskulin!',
        en: 'Key sentences for daily life: “Guten Appetit!” (before eating), “Das schmeckt gut!”, “Ich habe Hunger / Durst.”, “Die Rechnung, bitte.” (in a restaurant), “Können Sie mir empfehlen …?” Remember the articles: der Hunger, die Suppe, das Brot, das Essen. Note “der Reis” — masculine in German!',
      },
    },
    {
      kind: 'practice',
      heading: { de: 'Üben: Quiz und Aktivität', en: 'Practise: quiz and activity' },
      body: {
        de: 'Teste dein Wissen im Quiz „Essen und Trinken“. Danach probiere die Aktivität „Essensituationen“: Welche Fragen sind höflich, wenn du in einem deutschen Restaurant bestellst? Du bekommst sofort eine Rückmeldung.',
        en: 'Test your knowledge in the quiz “Food and drink”. Then try the activity “Eating situations”: which questions are polite when ordering in a German restaurant? You get instant feedback.',
      },
    },
    {
      kind: 'complete',
      heading: { de: 'Abschließen: Deine Fortschritte', en: 'Complete: your progress' },
      body: {
        de: 'Geschafft! Du kennst jetzt die wichtigsten Begriffe rund um Essen und kennst kulturelle Unterschiede zwischen deutschen und indischen Essgewohnheiten. Deine Wortschatz-Einträge werden deinem Fortschritt hinzugefügt — du kannst jederzeit im Dashboard nachsehen.',
        en: 'Done! You now know the key terms around food and understand cultural differences between German and Indian eating habits. Your vocabulary entries are added to your progress — you can check the dashboard any time.',
      },
    },
  ],
  relatedVocabularyIds: ['vocab-food-01', 'vocab-food-02', 'vocab-food-03', 'vocab-food-05', 'vocab-food-07'],
  relatedQuizIds: ['quiz-food'],
  relatedActivityIds: ['act-food-1', 'act-food-2'],
};
