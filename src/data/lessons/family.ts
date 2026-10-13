import type { Lesson } from '../../types';

export const familyLesson: Lesson = {
  id: 'lesson-family',
  category: 'family',
  title: { de: 'Lektion 3: Familie und Zusammenleben', en: 'Lesson 3: Family and living together' },
  summary: {
    de: 'Kleine Familie in Deutschland, erweiterte Familie in Indien — und wie du deine Familie auf Deutsch vorstellst.',
    en: 'Small families in Germany, joint families in India — and how to introduce your family in German.',
  },
  difficulty: 'A1',
  steps: [
    {
      kind: 'discover',
      heading: { de: 'Entdecken: Wer wohnt mit wem?', en: 'Discover: who lives with whom?' },
      body: {
        de: 'In Indien wohnen oft drei Generationen unter einem Dach: Kinder, Eltern, Großeltern. Man nennt das „joint family“. In Deutschland leben die meisten Kinder nur mit ihren Eltern — der sogenannten Kernfamilie. Beide Modelle haben Vorteile: In der großen Familie ist immer jemand da, in der kleinen gibt es mehr Eigenraum.',
        en: 'In India three generations often live under one roof: children, parents, grandparents. This is called a “joint family”. In Germany most children live only with their parents — the so-called nuclear family. Both models have advantages: in a big family someone is always around, in a small one there is more private space.',
      },
    },
    {
      kind: 'understand',
      heading: { de: 'Verstehen: Respekt und Verantwortung', en: 'Understand: respect and responsibility' },
      body: {
        de: 'In beiden Kulturen achten Kinder auf ihre Eltern — in Indien verneigt man sich und nutzt respektvolle Anreden wie „Ji“. In Deutschland zeigt sich Respekt eher durch Hilfe im Haushalt und Gespräche auf Augenhöhe. Achtung: In Deutschland dürfen Kinder ab 14 Jahren selbst entscheiden, wo sie wohnen möchten — in Indien regeln das die Familien.',
        en: 'In both cultures children respect their parents — in India people bow and use respectful forms like “ji”. In Germany respect shows more through help with chores and eye-level conversations. Note: in Germany children can decide where to live from age 14 — in India families regulate this.',
      },
    },
    {
      kind: 'compare',
      heading: { de: 'Vergleichen: Nähe und Freiheit', en: 'Compare: closeness and freedom' },
      body: {
        de: 'Die erweiterte Familie in Indien bedeutet Unterstützung, aber weniger Privatsphäre. Die Kernfamilie in Deutschland bedeutet Eigenständigkeit, aber oft weniger Hilfe im Alltag. Tatsächlich ändert sich beides: Indische Städte ziehen zum Kernfamilienmodell, deutsche Großfamilien wachsen wieder — oft durch Zuwanderung.',
        en: 'The joint family in India means support, but less privacy. The German nuclear family means independence, but often less everyday help. In fact both are changing: Indian cities are moving toward nuclear families, while German extended families are growing again — often through immigration.',
      },
    },
    {
      kind: 'learnGerman',
      heading: { de: 'Deutsch lernen: Familie vorstellen', en: 'Learn German: introducing your family' },
      body: {
        de: 'Wörter: die Familie, die Eltern, die Großeltern, der Bruder, die Schwester, die Hochzeit, die Verwandten. Sätze: „Das ist meine Mutter“, „Ich habe zwei Brüder“, „Meine Familie wohnt in Delhi“. Wichtig: Im Deutschen ist „Eltern“ immer Plural — „meine Eltern sind …“',
        en: 'Words: die Familie, die Eltern, die Großeltern, der Bruder, die Schwester, die Hochzeit, die Verwandten. Sentences: “Das ist meine Mutter”, “Ich habe zwei Brüder”, “Meine Familie wohnt in Delhi”. Important: “Eltern” is always plural in German — “meine Eltern sind …”',
      },
    },
    {
      kind: 'practice',
      heading: { de: 'Üben: Familie benennen', en: 'Practise: naming family' },
      body: {
        de: 'Im Quiz ordnest du deutsche Familienbegriffe den richtigen Personen zu. In der Aktivität „Familiengespräch“ wählst du die passenden Höflichkeitsformen für ein deutsches Familientreffen.',
        en: 'In the quiz you match German family terms to the right people. In the activity “Family conversation” you choose the right polite forms for a German family gathering.',
      },
    },
    {
      kind: 'complete',
      heading: { de: 'Abschließen: Deine Familie auf Deutsch', en: 'Complete: your family in German' },
      body: {
        de: 'Jetzt kannst du deine eigene Familie auf Deutsch vorstellen. Übe den Satz: „Ich komme aus Indien und meine Familie besteht aus …“ — perfekt für den ersten Tag in Deutschland!',
        en: 'Now you can introduce your own family in German. Practise the sentence: “Ich komme aus Indien und meine Familie besteht aus …” — perfect for your first day in Germany!',
      },
    },
  ],
  relatedVocabularyIds: ['vocab-family-01', 'vocab-family-02', 'vocab-family-03', 'vocab-family-06'],
  relatedQuizIds: ['quiz-family'],
  relatedActivityIds: ['act-family-1', 'act-family-2'],
};
