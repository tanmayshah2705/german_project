import type { CulturalComparison } from '../../types';

export const etiquetteComparison: CulturalComparison = {
  id: 'cmp-etiquette',
  category: 'etiquette',
  germanPerspective: {
    heading: { de: 'Deutschland 🇩🇪 — Direkt und höflich', en: 'Germany 🇩🇪 — direct and polite' },
    points: [
      { de: '„Bitte“ und „danke“ begleiten jeden Tag — auch im Supermarkt.', en: '“Bitte” and “danke” accompany every day — even in the supermarket.' },
      { de: 'Anrede mit „Sie“ bei Fremden und Älteren, „du“ unter Kollegen und Freunden.', en: 'Address with “Sie” for strangers and elders, “du” among colleagues and friends.' },
      { de: 'Pünktlichkeit gilt als Respekt — 5 Minuten Verspätung ist schon zu viel.', en: 'Punctuality equals respect — 5 minutes late is already too much.' },
      { de: 'Begrüßung mit Handschlag, auch im Berufsleben.', en: 'Greeting with a handshake, also in professional life.' },
      { de: 'Kritik wird oft direkt geäußert — das gilt als ehrlich, nicht unhöflich.', en: 'Criticism is often expressed directly — that is considered honest, not rude.' },
    ],
  },
  indianPerspective: {
    heading: { de: 'Indien 🇮🇳 — Namaste und Respekt', en: 'India 🇮🇳 — namaste and respect' },
    points: [
      { de: 'Namaste mit gefalteten Händen ist die klassische Begrüßung.', en: 'Namaste with folded hands is the classic greeting.' },
      { de: '„Ji“ als Respektssuffix (z. B. „Sharma ji“) drückt Wertschätzung aus.', en: '“Ji” as a respectful suffix (e.g. “Sharma ji”) expresses appreciation.' },
      { de: 'Mit der rechten Hand geben und empfangen — die linke gilt als unrein.', en: 'Give and receive with the right hand — the left is considered unclean.' },
      { de: 'Gastfreundschaft: Nachbarn und Verwandte werden oft unangemeldet besucht.', en: 'Hospitality: neighbours and relatives often visit unannounced.' },
      { de: 'Indirekte Ablehnung („vielleicht“) gilt als höflicher als ein direktes „nein“.', en: 'Indirect refusal (“maybe”) is politer than a direct “no”.' },
    ],
  },
  similarities: [
    { de: 'Beide Kulturen schätzen Respekt gegenüber Älteren.', en: 'Both cultures value respect for elders.' },
    { de: 'Dankbarkeit wird ausgedrückt — verbal und durch Gesten.', en: 'Gratitude is expressed — verbally and through gestures.' },
    { de: 'Bei Besuchen bringt man etwas mit (Geschenk, Süßigkeiten).', en: 'When visiting, you bring something (a gift, sweets).' },
    { de: 'Entschuldigung wird erwartet, wenn man Fehler macht.', en: 'An apology is expected when you make mistakes.' },
  ],
  differences: [
    { de: 'Begrüßung: Handschlag in Deutschland, Namaste oder Verbeugung in Indien.', en: 'Greeting: handshake in Germany, namaste or bowing in India.' },
    { de: 'Direktheit: Deutschland sagt „nein“ klarer, Indien oft indirekter.', en: 'Directness: Germany says “no” more clearly, India often more indirectly.' },
    { de: 'Pünktlichkeit: Deutschland strikt, Indien flexibler („Standard Time“).', en: 'Punctuality: Germany strict, India more flexible (“standard time”).' },
    { de: 'Anrede: Deutschland „du“/„Sie“, Indien Titel und „Ji“.', en: 'Address: Germany “du”/“Sie”, India titles and “ji”.' },
  ],
  observations: [
    {
      title: { de: 'Die Macht von „bitte“', en: 'The power of “bitte”' },
      detail: {
        de: '„Bitte“ bedeutet „please“ und „you’re welcome“ — zwei Funktionen, ein Wort. Deutsche sagen es ständig.',
        en: '“Bitte” means both “please” and “you’re welcome” — two functions, one word. Germans say it constantly.',
      },
    },
    {
      title: { de: 'Kopfnicken und Handzeichen', en: 'Head wobbles and hand signs' },
      detail: {
        de: 'In Südindien kann ein Kopfwackeln „ja“ bedeuten — im Deutschen ist ein Nicken klarer: ja/nein.',
        en: 'In South India a head wobble can mean “yes” — in German a nod is clear: yes/no.',
      },
    },
    {
      title: { de: 'Schuhe aus im Haus', en: 'Shoes off in the house' },
      detail: {
        de: 'In Indien zieht man im Haus die Schuhe aus, in Deutschland oft auch — aber nicht immer. Gäste fragen kurz nach.',
        en: 'In India you take off shoes in the house, in Germany often too — but not always. Guests briefly ask.',
      },
    },
  ],
  vocabularyIds: ['vocab-etiquette-02', 'vocab-etiquette-04', 'vocab-etiquette-07', 'vocab-etiquette-10'],
};
