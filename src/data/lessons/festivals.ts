import type { Lesson } from '../../types';

export const festivalsLesson: Lesson = {
  id: 'lesson-festivals',
  category: 'festivals',
  title: { de: 'Lektion 2: Feste und Traditionen', en: 'Lesson 2: Festivals and traditions' },
  summary: {
    de: 'Weihnachten, Diwali, Holi — wie beide Länder feiern und wie du Feste auf Deutsch beschreibst.',
    en: 'Christmas, Diwali, Holi — how both countries celebrate and how to describe festivals in German.',
  },
  difficulty: 'A1',
  steps: [
    {
      kind: 'discover',
      heading: { de: 'Entdecken: Lichter überall', en: 'Discover: lights everywhere' },
      body: {
        de: 'Im Dezember leuchten in deutschen Städten Weihnachtsmärkte mit Glühwein und Kerzen. Im Herbst leuchten in indischen Straßen tausende kleiner Öllampen — Diwali, das Fest des Lichts. Beide Feste handeln vom Licht in der dunklen Jahreszeit und vom Zusammenkommen der Familie.',
        en: 'In December German cities glow with Christmas markets, mulled wine and candles. In autumn thousands of small oil lamps light up Indian streets — Diwali, the festival of lights. Both festivals are about light in the dark season and about family coming together.',
      },
    },
    {
      kind: 'understand',
      heading: { de: 'Verstehen: Hintergründe der Feste', en: 'Understand: the meaning behind the festivals' },
      body: {
        de: 'Diwali dauert mehrere Tage und symbolisiert den Sieg des Lichts über die Dunkelheit. Holi ist das Farbfest zum Frühlingsbeginn — mit buntem Pulver und Farbwasser. In Deutschland beginnt die Adventszeit vier Wochen vor Weihnachten, mit dem Adventskranz. Jedes Fest hat eigene Bräuche, aber alle verbinden Menschen.',
        en: 'Diwali lasts several days and symbolises the victory of light over darkness. Holi is the festival of colours at the start of spring — with coloured powder and water. In Germany Advent begins four weeks before Christmas, with the Advent wreath. Every festival has its own customs, but all of them connect people.',
      },
    },
    {
      kind: 'compare',
      heading: { de: 'Vergleichen: Was Feste verbindet', en: 'Compare: what festivals share' },
      body: {
        de: 'Auffällige Parallelen: Beide Kulturen putzen vor großen Festen gründlich (Frühlingsputz vor Weihnachten, Hausputz vor Diwali). Beide backen und verschenken Süßigkeiten. Beide besuchen Verwandte. Der Unterschied: In Indien gibt es gesetzliche Feiertage für viele Religionen — Eid, Pongal, Baisakhi und mehr.',
        en: 'Striking parallels: both cultures clean thoroughly before major festivals (spring cleaning before Christmas, house cleaning before Diwali). Both bake and give sweets. Both visit relatives. The difference: in India public holidays cover many religions — Eid, Pongal, Baisakhi and more.',
      },
    },
    {
      kind: 'learnGerman',
      heading: { de: 'Deutsch lernen: Feste beschreiben', en: 'Learn German: describing festivals' },
      body: {
        de: 'Nützliche Wörter: das Fest, die Tradition, der Brauch, die Kerze, das Feuerwerk, die Einladung. Sätze: „Frohe Festtage!“, „Ich lade dich zu … ein“, „Das ist eine Tradition aus meiner Familie.“ Merke: „einladen zu + Dativ“ — „Ich lade dich zur Party ein.“',
        en: 'Useful words: das Fest, die Tradition, der Brauch, die Kerze, das Feuerwerk, die Einladung. Sentences: “Frohe Festtage!”, “Ich lade dich zu … ein”, “Das ist eine Tradition aus meiner Familie.” Note: “einladen zu + dative” — “Ich lade dich zur Party ein.”',
      },
    },
    {
      kind: 'practice',
      heading: { de: 'Üben: Feste zuordnen', en: 'Practise: matching festivals' },
      body: {
        de: 'Ordne im Quiz die deutschen und indischen Festbegriffe den richtigen Jahreszeiten zu. In der Aktivität „Feste und Bräuche“ verbindest du jeweils den deutschen Begriff mit seiner englischen Bedeutung.',
        en: 'In the quiz, match German and Indian festival terms to the right seasons. In the activity “Festivals and customs”, pair each German term with its English meaning.',
      },
    },
    {
      kind: 'complete',
      heading: { de: 'Abschließen: Feste verstehen', en: 'Complete: understanding festivals' },
      body: {
        de: 'Du kannst jetzt Feste auf Deutsch benennen und die Gemeinsamkeiten zwischen deutschen und indischen Traditionen erklären. Perfekt für Gespräche über Kultur!',
        en: 'You can now name festivals in German and explain the similarities between German and Indian traditions. Perfect for conversations about culture!',
      },
    },
  ],
  relatedVocabularyIds: ['vocab-festivals-01', 'vocab-festivals-04', 'vocab-festivals-05', 'vocab-festivals-08'],
  relatedQuizIds: ['quiz-festivals'],
  relatedActivityIds: ['act-festivals-1', 'act-festivals-2'],
};
