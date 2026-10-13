import type { Lesson } from '../../types';

export const educationLesson: Lesson = {
  id: 'lesson-education',
  category: 'education',
  title: { de: 'Lektion 4: Bildung und Schule', en: 'Lesson 4: Education and school' },
  summary: {
    de: 'Schulsysteme im Vergleich — und wie du über Schule und Studium auf Deutsch sprichst.',
    en: 'School systems compared — and how to talk about school and studies in German.',
  },
  difficulty: 'A2',
  steps: [
    {
      kind: 'discover',
      heading: { de: 'Entdecken: Zwei Schulsysteme', en: 'Discover: two school systems' },
      body: {
        de: 'In Deutschland gehen Kinder etwa 13 Jahre zur Schule und schließen mit dem Abitur ab. In Indien dauert die Schulzeit 12 Jahre und endet mit den Board Exams. Beide Systeme prägen den weiteren Weg: In Deutschland entscheidest du dich nach der Schule für Ausbildung oder Studium, in Indien entscheiden die Board-Exam-Noten über deinen Studienplatz.',
        en: 'In Germany children attend school for about 13 years and finish with the Abitur. In India schooling lasts 12 years and ends with board exams. Both systems shape what follows: in Germany you choose between training or university after school, in India your board exam grades decide your study place.',
      },
    },
    {
      kind: 'understand',
      heading: { de: 'Verstehen: Alltag in der Schule', en: 'Understand: school everyday life' },
      body: {
        de: 'Auffällige Unterschiede: In Deutschland sprechen viele Schüler erst ab der 5. Klasse Englisch, in Indien oft schon von der Grundschule an — Unterrichtssprache ist häufig Englisch. In Deutschland gibt es Ganztagsschulen mit Mittagessen, in Indien endet Schule meist vormittags. Beide Länder haben Noten ab der Grundschule.',
        en: 'Striking differences: in Germany many pupils start English only in grade 5, in India often from primary school — instruction is frequently in English. In Germany there are full-day schools with lunch, in India school usually ends in the morning. Both countries grade pupils from primary school on.',
      },
    },
    {
      kind: 'compare',
      heading: { de: 'Vergleichen: Leistungsdruck', en: 'Compare: pressure to perform' },
      body: {
        de: 'In beiden Ländern gibt es Prüfungsdruck — in Indien werden Board-Exam-Ergebnisse teils öffentlich aushängt, in Deutschland stehen die Abinoten auf dem Zeugnis. Ein Unterschied: Der Weg zur Universität ist in Deutschland breiter (Fachhochschulen, duale Studiengänge), in Indien führen fast nur sehr gute Noten zu Wunschstudienplätzen.',
        en: 'Both countries have exam pressure — in India board exam results are sometimes published publicly, in Germany Abitur grades appear on the certificate. One difference: the path to university is broader in Germany (universities of applied sciences, dual study programmes), while in India only very good grades lead to desired study places.',
      },
    },
    {
      kind: 'learnGerman',
      heading: { de: 'Deutsch lernen: Über Schule sprechen', en: 'Learn German: talking about school' },
      body: {
        de: 'Wörter: die Schule, der Lehrer, die Prüfung, das Fach, der Kurs, die Universität, die Hausaufgaben, die Bibliothek. Sätze: „Ich lerne Deutsch“, „Die Prüfung ist am Montag“, „Mein Lieblingsfach ist Mathe.“ Wichtig: „lernen“ (Wissen) vs. „studieren“ (an der Uni).',
        en: 'Words: die Schule, der Lehrer, die Prüfung, das Fach, der Kurs, die Universität, die Hausaufgaben, die Bibliothek. Sentences: “Ich lerne Deutsch”, “Die Prüfung ist am Montag”, “Mein Lieblingsfach ist Mathe.” Important: “lernen” (knowledge) vs. “studieren” (at university).',
      },
    },
    {
      kind: 'practice',
      heading: { de: 'Üben: Schulalltag verstehen', en: 'Practise: school everyday' },
      body: {
        de: 'Im Quiz beantwortest du Fragen zum deutschen Schulsystem. In der Aktivität „Schulalltag“ wählst du passende Formulierungen für einen Schultag in Deutschland.',
        en: 'In the quiz you answer questions about the German school system. In the activity “School day” you choose fitting expressions for a school day in Germany.',
      },
    },
    {
      kind: 'complete',
      heading: { de: 'Abschließen: Bildung global denken', en: 'Complete: thinking education globally' },
      body: {
        de: 'Du vergleichst jetzt zwei Bildungssysteme und kannst dein eigenes auf Deutsch erklären. Das ist wertvoll — im Sprachtandem und im Bewerbungsgespräch!',
        en: 'You can now compare two education systems and explain your own in German. That is valuable — in language tandums and job interviews!',
      },
    },
  ],
  relatedVocabularyIds: ['vocab-education-01', 'vocab-education-02', 'vocab-education-03', 'vocab-education-06'],
  relatedQuizIds: ['quiz-education'],
  relatedActivityIds: ['act-education-1', 'act-education-2'],
};
