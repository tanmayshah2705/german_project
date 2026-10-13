import type { CulturalTopic } from '../../../types';
import { topicImages } from '../../images';

export const everydayGermany: CulturalTopic = {
  id: 'topic-everyday-germany',
  slug: 'everyday',
  category: 'everyday',
  country: 'germany',
  title: { de: 'Alltag in Deutschland', en: 'Everyday life in Germany' },
  description: {
    de: 'Einkaufen, Verkehr, Mülltrennung und Freizeit im deutschen Alltag.',
    en: 'Shopping, transport, recycling and leisure in German daily life.',
  },
  introduction: {
    de: 'Der Alltag in Deutschland ist oft geplant: Arbeitszeit, Einkauf, Sportverein, Haushalt. Viele Wege werden zu Fuß, mit dem Rad oder mit öffentlichen Verkehrsmitteln zurückgelegt. Regeln — auch kleine — geben dem Tag Struktur.',
    en: 'Everyday life in Germany is often planned: working hours, shopping, sports club, household. Many journeys are covered on foot, by bike or by public transport. Rules — even small ones — give the day structure.',
  },
  sections: [
    {
      kind: 'prose',
      heading: { de: 'Einkaufen', en: 'Shopping' },
      body: {
        de: 'Im Supermarkt nimmt man einen Einkaufswagen (manchmal mit 1 oder 2 Euro Pfand) oder einen Korb. An der Kasse legt man die Waren auf das Band und bezahlt bar oder mit Karte. Viele Läden schließen am Nachmittag; donnerstags sind viele bis 20 Uhr offen. Am Sonntag ist fast alles geschlossen.',
        en: 'In the supermarket you take a trolley (sometimes with a 1 or 2 euro deposit) or a basket. At the checkout you put the goods on the belt and pay by cash or card. Many shops close in the afternoon; on Thursdays many are open until 8 pm. On Sundays almost everything is closed.',
      },
    },
    {
      kind: 'list',
      heading: { de: 'Müll trennen und Pfand', en: 'Sorting waste and deposits' },
      body: {
        de: 'Müll wird getrennt: Papier, Glas, Plastik (Gelbe Tonne), Biomüll und Restmüll. Für Flaschen gibt es Pfand: 25 Cent für Getränkedosen und Plastikflaschen, 8 Cent für Glasflaschen, 15 Cent für Mehrwegflaschen. Wer „Pfand“ sagt, bringt die Flaschen zurück zum Laden.',
        en: 'Waste is separated: paper, glass, plastic (yellow bin), organic and residual waste. Bottles carry a deposit: 25 cents for cans and plastic bottles, 8 cents for glass bottles, 15 cents for reusable bottles. Anyone returning “Pfand” brings bottles back to the shop.',
      },
    },
    {
      kind: 'prose',
      heading: { de: 'Verkehr und Freizeit', en: 'Transport and leisure' },
      body: {
        de: 'Viele fahren mit Bus und Bahn; das Monatsticket (oder „Semesterticket“ für Studierende) lohnt sich. Radschnellwege machen das Rad zur Alternative. In der Freizeit: Vereinssport, Spaziergänge im Wald, Kaffee mit Freunden, Markt am Samstag. Nachtruhe gilt ab 22 Uhr — laute Musik ist dann unhöflich.',
        en: 'Many travel by bus and train; a monthly ticket (or a semester ticket for students) is worth it. Cycle routes make the bike a real alternative. In leisure time: club sport, walks in the forest, coffee with friends, market on Saturday. Night rest applies from 10 pm — loud music is impolite then.',
      },
    },
  ],
  facts: [
    {
      de: 'Supermarkt-Einkaufswagen brauchen oft eine Münze — die „Einkswagen-Münze“ ist ein Alltagsstück.',
      en: 'Supermarket trolleys often need a coin — the trolley coin is an everyday item.',
    },
    {
      de: 'Am Mittwoch ist in vielen Städten Wochenmarkt mit frischem Obst, Brot und Blumen.',
      en: 'In many cities, Wednesday is market day with fresh fruit, bread and flowers.',
    },
    {
      de: '„Feierabend“ ist ein Wort, das man nicht direkt übersetzen kann: die Zeit nach der Arbeit.',
      en: '“Feierabend” is a word that does not translate directly: the time after work.',
    },
    {
      de: 'In der Bahn gilt „Ruhebereich“ — in diesen Wagen spricht man leise am Telefon.',
      en: 'On trains there is a “quiet area” — in those carriages you speak quietly on the phone.',
    },
  ],
  traditions: [
    {
      de: 'Samstag ist Einkaufstag; viele Familien gehen zusammen in die Innenstadt.',
      en: 'Saturday is shopping day; many families go into town together.',
    },
    {
      de: 'Wer umzieht, lädt die Freunde zum „Helfen“ ein und kauft danach Pizza.',
      en: 'Anyone moving house invites friends to “help” and buys pizza afterwards.',
    },
    {
      de: 'Kleinanzeigen und Flohmärkte sind beliebt für gebrauchte Sachen.',
      en: 'Online classifieds and flea markets are popular for second-hand things.',
    },
  ],
  regions: [
    {
      de: 'In großen Städten fährt die U-Bahn bis Mitternacht; auf dem Land endet der Bus oft früher.',
      en: 'In large cities the underground runs until midnight; in the countryside buses often stop earlier.',
    },
    {
      de: 'Im Süden gibt es mehr Bäckereien pro Straße, im Norden mehr Fisch- und Imbissstände.',
      en: 'In the south there are more bakeries per street; in the north more fish and snack stalls.',
    },
  ],
  images: topicImages['germany:everyday'],
  relatedVocabularyIds: ['vocab-everyday-01', 'vocab-everyday-02', 'vocab-everyday-03', 'vocab-everyday-05', 'vocab-everyday-10'],
  relatedLessonId: 'lesson-everyday',
  relatedActivityIds: ['act-everyday-1', 'act-everyday-2'],
  relatedComparisonId: 'cmp-everyday',
};
