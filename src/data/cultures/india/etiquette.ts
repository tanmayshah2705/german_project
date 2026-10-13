import type { CulturalTopic } from '../../../types';
import { topicImages } from '../../images';

export const etiquetteIndia: CulturalTopic = {
  id: 'topic-etiquette-india',
  slug: 'etiquette',
  category: 'etiquette',
  country: 'india',
  title: { de: 'Umgangsformen in Indien', en: 'Social etiquette in India' },
  description: {
    de: 'Namaste, Gastfreundschaft, Höflichkeit — wie man sich in Indien verhält.',
    en: 'Namaste, hospitality, politeness — how to behave in India.',
  },
  introduction: {
    de: 'Höflichkeit zeigt sich in Indien vor allem im Umgang mit anderen: Begrüßen, Gastfreundschaft, Respekt vor Älteren. Viele Regeln sind flexibel — aber wer sie kennt, macht weniger Fehler und kommt schneller ins Gespräch.',
    en: 'In India, politeness is shown above all in how you treat others: greeting, hospitality, respect for elders. Many rules are flexible — but knowing them means fewer mistakes and quicker conversation.',
  },
  sections: [
    {
      kind: 'prose',
      heading: { de: 'Begrüßen', en: 'Greeting' },
      body: {
        de: '„Namaste“ mit gefalteten Händen ist die klassische Begrüßung — funktional und respektvoll. Im Geschäftsskontext üblich ist auch der Handschlag. Mit Älteren verneigt man sich leicht; der Familienname plus „ji“ (z. B. „Sharma ji“) drückt Respekt aus.',
        en: '“Namaste” with folded hands is the classic greeting — functional and respectful. In a business context a handshake is also common. With older people you bow slightly; the family name plus “ji” (e.g. “Sharma ji”) expresses respect.',
      },
    },
    {
      kind: 'list',
      heading: { de: 'Gastfreundschaft', en: 'Hospitality' },
      body: {
        de: 'Wer zu Besuch kommt, wird mit Getränk und Snack empfangen — oft mehrfach nachgefragt. „Nee, danke“ zweimal ist legitim; beim dritten Mal darf man zugeben, dass man doch etwas probiert. Nach dem Besuch meldet man sich, um sich zu bedanken.',
        en: 'Visitors are offered drinks and snacks — often asked repeatedly. Saying “no, thank you” twice is legitimate; on the third you may admit you would like to try something. After a visit you get in touch to say thank you.',
      },
    },
    {
      kind: 'prose',
      heading: { de: 'Hände, Schuhe, Köpfe', en: 'Hands, shoes, heads' },
      body: {
        de: 'Mit der rechten Hand geben und empfangen — die linke Hand gilt als unrein. In vielen Häusern und Tempeln zieht man die Schuhe aus. Den Kopf berührt man nicht fremden Menschen; bei Kindern ist ein Kuss auf den Kopf dagegen ein Zeichen von Zuneigung.',
        en: 'Give and receive with the right hand — the left hand is considered unclean. In many houses and temples you take off your shoes. Do not touch strangers’ heads; on children, however, a kiss on the head is a sign of affection.',
      },
    },
  ],
  facts: [
    {
      de: 'Pünktlichkeit bei privaten Treffen ist flexibler als im Geschäftsleben — „Indian Standard Time“ ist ein bekannter Begriff.',
      en: 'Punctuality at private meetings is more flexible than in business — “Indian Standard Time” is a well-known expression.',
    },
    {
      de: 'Fragen nach Familie und Herkunft gelten als Interesse, nicht als Neugier.',
      en: 'Questions about family and origin are seen as interest, not curiosity.',
    },
    {
      de: '„Entschuldigung“ kann man mit „Sorry“ oder „Excuse me“ sagen — beides ist üblich.',
      en: '“Excuse me” can be said with “sorry” or “excuse me” — both are common.',
    },
    {
      de: 'Offenes Zeigen von Ablehnung gilt als unhöflich — man sagt oft indirekt „vielleicht“.',
      en: 'Openly showing refusal is considered impolite — people often say “maybe” indirectly.',
    },
  ],
  traditions: [
    {
      de: 'Bei der Namaste-Geste gilt: Hände vor der Brust, leichtes Neigen des Kopfes.',
      en: 'For namaste: hands in front of the chest, slight bow of the head.',
    },
    {
      de: 'Das Fingerzeig mit dem Zeigefinger gilt als unhöflich — besser den ganzen Handrücken verwenden.',
      en: 'Pointing with the index finger is considered rude — better use the back of the hand.',
    },
    {
      de: 'Bei Hochzeiten wird oft die gesamte Familie begrüßt, nicht nur das Brautpaar.',
      en: 'At weddings the whole family is often greeted, not just the couple.',
    },
  ],
  regions: [
    {
      de: 'Im Süden ist das Kopfnicken anders: In Kerala bedeutet leichtes Kopfwackeln oft „ja“.',
      en: 'In the south, head movements differ: in Kerala a slight head wobble often means “yes”.',
    },
    {
      de: 'In großen Städten ist der Umgang internationaler und direkter als auf dem Land.',
      en: 'In big cities interaction is more international and more direct than in the countryside.',
    },
  ],
  images: topicImages['india:etiquette'],
  relatedVocabularyIds: ['vocab-etiquette-05', 'vocab-etiquette-07', 'vocab-etiquette-10'],
  relatedLessonId: 'lesson-etiquette',
  relatedActivityIds: ['act-etiquette-1', 'act-etiquette-3'],
  relatedComparisonId: 'cmp-etiquette',
};
