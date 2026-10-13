import type { CulturalTopic } from '../../../types';
import { topicImages } from '../../images';

export const etiquetteGermany: CulturalTopic = {
  id: 'topic-etiquette-germany',
  slug: 'etiquette',
  category: 'etiquette',
  country: 'germany',
  title: { de: 'Umgangsformen in Deutschland', en: 'Social etiquette in Germany' },
  description: {
    de: 'Duzen und Siezen, Höflichkeit, direkte Worte und persönliche Nähe.',
    en: 'Informal and formal address, politeness, direct words and personal distance.',
  },
  introduction: {
    de: 'Höflichkeit zeigt sich in Deutschland über Sprache und Regeln: das „Sie“ und das „Du“, das Händedruck bei der Begrüßung und das „Bitte“ und „Danke“ im Alltag. Die Regeln unterscheiden sich nach Situation und Alter, aber die Grundidee ist: Respekt zeigt sich in Form.',
    en: 'In Germany, politeness shows in language and rules: the formal “Sie” and the informal “du”, the handshake when greeting, and “please” and “thank you” in daily life. The rules differ by situation and age, but the basic idea is: respect shows in form.',
  },
  sections: [
    {
      kind: 'prose',
      heading: { de: 'Duzen oder Siezen?', en: 'Informal or formal address?' },
      body: {
        de: 'Zu Beginn sagt man „Sie“ zu Erwachsenen, die man nicht kennt: „Wie heißen Sie?“ „Kann ich Ihnen helfen?“ Nach einer Weile fragt man: „Wollen wir uns duzen?“ Dann wird es „du“. Im Job hängt es von der Firma ab, in der Schule duzt man meist die Mitschüler, aber die Lehrkräfte werden gesiezt.',
        en: 'At first you use “Sie” with adults you do not know: “Wie heißen Sie?” (What is your name?). After a while people ask: “Wollen wir uns duzen?” (shall we use informal address?). Then it becomes “du”. At work it depends on the company; at school classmates use “du”, but teachers are addressed formally.',
      },
    },
    {
      kind: 'list',
      heading: { de: 'Begrüßen und Abschiednehmen', en: 'Greeting and saying goodbye' },
      body: {
        de: 'Man schüttelt die Hände, sagt „Guten Tag“, „Hallo“ oder den Namen der Tageszeit („Guten Morgen“ bis mittags). Bei Vertrauten gibt es Umarmungen. Abschied: „Auf Wiedersehen“, „Tschüss“ oder „Bis bald“. Wer einladen möchte, sagt: „Hast du Lust auf einen Kaffee?“',
        en: 'People shake hands and say “Guten Tag”, “Hallo” or a time-of-day greeting (“Guten Morgen” until noon). Among close people there are hugs. Goodbye: “Auf Wiedersehen”, “Tschüss” or “Bis bald”. If you want to invite someone: “Hast du Lust auf einen Kaffee?”',
      },
    },
    {
      kind: 'prose',
      heading: { de: 'Direkte Worte', en: 'Direct words' },
      body: {
        de: 'Deutsche sagen oft klar, was sie denken — auch als Kritik. Das gilt nicht als unhöflich, sondern als ehrlich: „Das sehe ich anders.“ Wer etwas möchte, sagt es direkt: „Ich hätte gern …“ Wer verbessert wird, kann sagen: „Danke für den Hinweis.“',
        en: 'Germans often say clearly what they think — including criticism. This is not considered impolite, but honest: “Das sehe ich anders.” (I see it differently.) Anyone who wants something says it directly: “Ich hätte gern …” (I would like …). If you are corrected you can say: “Danke für den Hinweis.” (Thanks for the tip.)',
      },
    },
  ],
  facts: [
    {
      de: 'In Bussen und Bahnen hilft man beim Ein- und Aussteigen — man stellt sich hinten an.',
      en: 'On buses and trains people help each other get on and off — you queue at the back.',
    },
    {
      de: 'Pünktlichkeit gilt als Höflichkeit: Wer zu spät kommt, entschuldigt sich kurz.',
      en: 'Punctuality counts as politeness: anyone arriving late apologises briefly.',
    },
    {
      de: 'In Restaurants legt man seine Handtasche oder Jacke nicht auf den Stuhl neben sich.',
      en: 'In restaurants you do not put your bag or jacket on the chair next to you.',
    },
    {
      de: '„Man“ und „Frau“ (z. B. „Entschuldigen Sie, man …“) sind höfliche Anreden mit Fremden.',
      en: 'Formal forms of address are used with strangers — “Sie” is the safe choice.',
    },
  ],
  traditions: [
    {
      de: 'Bei der Arbeit sagt man „Guten Morgen“ zu allen, auch wenn man sich kennt.',
      en: 'At work, people say “Guten Morgen” to everyone, even if they know each other.',
    },
    {
      de: 'Ein Gast bringt meist eine Kleinigkeit mit: Wein, Blumen oder Süßes — nie pünktlich, nie ohne Ankündigung.',
      en: 'A guest usually brings something small: wine, flowers or sweets — announced in advance.',
    },
    {
      de: 'Zahlen im Restaurant: „Zusammen oder getrennt?“ ist eine typische Frage.',
      en: 'Paying in a restaurant: “Together or separately?” is a typical question.',
    },
  ],
  regions: [
    {
      de: 'Im Norden ist man im Umgang oft etwas zurückhaltender, im Süden und Osten persönlicher — das ist ein Trend, keine Regel.',
      en: 'In the north, people tend to be a little more reserved; in the south and east a little more personal — a trend, not a rule.',
    },
    {
      de: 'In manchen Regionen ist „Sie“ auch unter Freunden üblich, in anderen sehr selten.',
      en: 'In some regions the formal “Sie” is common even among friends; in others it is rare.',
    },
  ],
  images: topicImages['germany:etiquette'],
  relatedVocabularyIds: ['vocab-etiquette-01', 'vocab-etiquette-02', 'vocab-etiquette-03', 'vocab-etiquette-05', 'vocab-etiquette-08'],
  relatedLessonId: 'lesson-etiquette',
  relatedActivityIds: ['act-etiquette-1', 'act-etiquette-2'],
  relatedComparisonId: 'cmp-etiquette',
};
