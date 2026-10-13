import type { Lesson } from '../../types';

export const etiquetteLesson: Lesson = {
  id: 'lesson-etiquette',
  category: 'etiquette',
  title: { de: 'Lektion 6: Höflichkeit und Umgang', en: 'Lesson 6: Politeness and manners' },
  summary: {
    de: 'Begrüßen, bedanken, verabschieden — wie du dich in Deutschland höflich verhältst.',
    en: 'Greeting, thanking, saying goodbye — how to behave politely in Germany.',
  },
  difficulty: 'A1',
  steps: [
    {
      kind: 'discover',
      heading: { de: 'Entdecken: Drei Wörter, jeden Tag', en: 'Discover: three words, every day' },
      body: {
        de: 'Ein Deutscher sagt im Supermarkt etwa 15 Mal „Danke“ und „Bitte“ — oft ohne darüber nachzudenken. Höflichkeit ist in Deutschland fast automatisch: Man bedankt sich beim Bäcker, grüßt die Nachbarn, sagt „Entschuldigung“ beim Vorbeigehen. Wer diese drei Wörter meistert, ist schon sehr höflich.',
        en: 'A German says “Danke” and “Bitte” about 15 times in a supermarket — often without thinking. Politeness in Germany is almost automatic: you thank the baker, greet your neighbours, say “Entschuldigung” when passing by. Master these three words and you are already very polite.',
      },
    },
    {
      kind: 'understand',
      heading: { de: 'Verstehen: Sie und Du', en: 'Understand: Sie and du' },
      body: {
        de: 'Die große Frage: „Sie“ oder „Du“? Im Beruf und mit Fremden sagt man meist „Sie“ — besonders bei Älteren, Kunden und Autoritäten. Unter Kollegen und bei jungen Leuten ist „Du“ üblich. Merke: Es ist unhöflich, jemanden zu duzen, der siezt. In Indien ist es ähnlich — dort kommt „Ji“ als Respektssuffix hinzu.',
        en: 'The big question: “Sie” or “du”? At work and with strangers Germans usually say “Sie” — especially with elders, customers and authorities. Among colleagues and with young people “du” is common. Remember: it is impolite to “du” someone who “siezt” you. In India it is similar — there “Ji” is added as a respectful suffix.',
      },
    },
    {
      kind: 'compare',
      heading: { de: 'Vergleichen: Höflichkeit weltweit', en: 'Compare: politeness worldwide' },
      body: {
        de: 'Parallelen: In beiden Kulturen verneigt man sich oder verbeugt sich bei Respektspersonen, beide schätzen Dank und Bitte. Unterschiede: In Deutschland sind Begrüßungen im Alltag knapper („Hallo“, „Tschüss“), in Indien ausführlicher (Namaste mit gefalteten Händen). Das bedeutet nicht weniger Respekt — nur andere Formen.',
        en: 'Parallels: in both cultures people bow to show respect, and both value thanks and requests. Differences: in Germany everyday greetings are shorter (“Hallo”, “Tschüss”), in India more elaborate (namaste with folded hands). That does not mean less respect — just different forms.',
      },
    },
    {
      kind: 'learnGerman',
      heading: { de: 'Deutsch lernen: Höfliche Sätze', en: 'Learn German: polite sentences' },
      body: {
        de: 'Die wichtigsten Sätze: „Guten Tag“, „Entschuldigung, können Sie mir helfen?“, „Vielen Dank“, „Bitte schön“, „Auf Wiedersehen“. Merke: „Entschuldigung“ bedeutet „sorry“ und „excuse me“. „Bitte“ kann „you’re welcome“ und „please“ bedeuten.',
        en: 'The most important sentences: “Guten Tag”, “Entschuldigung, können Sie mir helfen?”, “Vielen Dank”, “Bitte schön”, “Auf Wiedersehen”. Note: “Entschuldigung” means both “sorry” and “excuse me”. “Bitte” can mean both “you’re welcome” and “please”.',
      },
    },
    {
      kind: 'practice',
      heading: { de: 'Üben: Situationen meistern', en: 'Practise: handling situations' },
      body: {
        de: 'Im Quiz erkennst du höfliche und unhöfliche Formulierungen. In der Aktivität „Umgangsformen“ wählst du die richtige Reaktion für typische deutsche Situationen — etwa im Laden oder bei Nachbarn.',
        en: 'In the quiz you identify polite and impolite expressions. In the activity “Manners” you pick the right reaction for typical German situations — in a shop or with neighbours, for example.',
      },
    },
    {
      kind: 'complete',
      heading: { de: 'Abschließen: Sicher begegnen', en: 'Complete: meeting people with confidence' },
      body: {
        de: 'Du beherrschst jetzt die wichtigsten höflichen Formulierungen auf Deutsch. Das macht den Alltag in Deutschland viel leichter!',
        en: 'You now master the most important polite expressions in German. That makes everyday life in Germany much easier!',
      },
    },
  ],
  relatedVocabularyIds: ['vocab-etiquette-02', 'vocab-etiquette-04', 'vocab-etiquette-09', 'vocab-etiquette-08'],
  relatedQuizIds: ['quiz-etiquette'],
  relatedActivityIds: ['act-etiquette-1', 'act-etiquette-2', 'act-etiquette-3'],
};
