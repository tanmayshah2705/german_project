import type { Lesson } from '../../types';

export const everydayLesson: Lesson = {
  id: 'lesson-everyday',
  category: 'everyday',
  title: { de: 'Lektion 7: Alltag in Deutschland', en: 'Lesson 7: Everyday life in Germany' },
  summary: {
    de: 'Mülltrennung, Feierabend, Nachbarschaft — wie der deutsche Alltag funktioniert.',
    en: 'Recycling, leisure time, neighbours — how German everyday life works.',
  },
  difficulty: 'A1',
  steps: [
    {
      kind: 'discover',
      heading: { de: 'Entdecken: Der deutsche Alltag', en: 'Discover: German everyday life' },
      body: {
        de: 'Ein deutscher Tag sieht oft so aus: Frühstück um 7 Uhr, Arbeitsweg mit Bahn oder Fahrrad, Arbeit bis 17 Uhr, Einkauf im Supermarkt, Abend mit Familie oder Sport. Am Samstag geht es auf den Wochenmarkt, sonntags wird ausgeruht. Viele Läden sonntags geschlossen — Ruhezeit ist gesetzlich geregelt.',
        en: 'A German day often looks like this: breakfast at 7, commute by train or bike, work until 5, shopping at the supermarket, evening with family or sport. On Saturday there is the weekly market, on Sunday people rest. Many shops close on Sunday — quiet time is regulated by law.',
      },
    },
    {
      kind: 'understand',
      heading: { de: 'Verstehen: Regeln im Alltag', en: 'Understand: everyday rules' },
      body: {
        de: 'Alltag in Deutschland hat viele unausgesprochene Regeln: Mülltrennung (Papier, Plastik, Biomüll, Restmüll), Pünktlichkeit bei Terminen, Ruhezeit ab 22 Uhr. Nachbarn grüßt man, aber besucht man sie nicht ohne Anmeldung. Im Treppenhaus wird es ruhig — Lärm stört andere.',
        en: 'Everyday life in Germany has many unwritten rules: recycling (paper, plastic, bio, residual waste), punctuality for appointments, quiet time from 10 pm. You greet neighbours but do not visit without announcing it. Staircases stay quiet — noise disturbs others.',
      },
    },
    {
      kind: 'compare',
      heading: { de: 'Vergleichen: Indien und Deutschland', en: 'Compare: India and Germany' },
      body: {
        de: 'Anders als in Indien ist der Einkauf in Deutschland oft anonym — Supermarkt statt Marktstand. Die Nachbarschaft ist distanzierter. Aber: Deutschland hat dichte ÖPNV-Netze und viele Sportvereine, die den Alltag verbinden. In Indien ist der Markt persönlicher, in Deutschland effizienter.',
        en: 'Unlike in India, shopping in Germany is often anonymous — supermarket instead of market stall. Neighbourhoods are more distant. But: Germany has dense public transport and many sports clubs that connect everyday life. In India the market is more personal, in Germany more efficient.',
      },
    },
    {
      kind: 'learnGerman',
      heading: { de: 'Deutsch lernen: Alltagssituationen', en: 'Learn German: everyday situations' },
      body: {
        de: 'Wörter: der Alltag, die Straße, der Markt, der Einkauf, die Nachbarschaft, der Verkehr, die Wohnung. Sätze: „Ich erledige den Einkauf“, „Der Verkehr ist dicht“, „Meine Wohnung hat drei Zimmer“. Merke: „Wohnung“ (flat) vs. „Zimmer“ (room) — im Deutschen zählt man Zimmer.',
        en: 'Words: der Alltag, die Straße, der Markt, der Einkauf, die Nachbarschaft, der Verkehr, die Wohnung. Sentences: “Ich erledige den Einkauf”, “Der Verkehr ist dicht”, “Meine Wohnung hat drei Zimmer”. Note: “Wohnung” (flat) vs. “Zimmer” (room) — in German you count rooms.',
      },
    },
    {
      kind: 'practice',
      heading: { de: 'Üben: Alltagssituationen', en: 'Practise: everyday situations' },
      body: {
        de: 'Im Quiz lernst du typische Alltagswörter. In der Aktivität „Im Supermarkt“ wählst du die richtigen Sätze für einen Einkauf in Deutschland.',
        en: 'In the quiz you learn typical everyday words. In the activity “At the supermarket” you pick the right sentences for shopping in Germany.',
      },
    },
    {
      kind: 'complete',
      heading: { de: 'Abschließen: Alltagssicherheit', en: 'Complete: everyday confidence' },
      body: {
        de: 'Du kennst jetzt die Struktur des deutschen Alltags und die wichtigsten Wörter dafür. Das macht deinen Start in Deutschland leichter!',
        en: 'You now know the structure of German everyday life and the key words for it. That makes your start in Germany easier!',
      },
    },
  ],
  relatedVocabularyIds: ['vocab-everyday-01', 'vocab-everyday-02', 'vocab-everyday-04', 'vocab-everyday-06'],
  relatedQuizIds: ['quiz-everyday'],
  relatedActivityIds: ['act-everyday-1', 'act-everyday-2'],
};
