import type { CulturalTopic } from '../../../types';
import { topicImages } from '../../images';

export const educationIndia: CulturalTopic = {
  id: 'topic-education-india',
  slug: 'education',
  category: 'education',
  country: 'india',
  title: { de: 'Bildung in Indien', en: 'Education in India' },
  description: {
    de: 'Schulsystem, Prüfungen, Englisch und IITs — Bildung als Aufstiegsweg.',
    en: 'School system, exams, English and IITs — education as a path upward.',
  },
  introduction: {
    de: 'Bildung gilt in vielen indischen Familien als wichtigster Weg zu einem besseren Leben. Das Schulsystem umfasst 12 Klassen; nach der 10. Klasse folgt die Wahl zwischen Naturwissenschaften, Handel und Geisteswissenschaften. Staatsschulen sind kostenlos, private Schulen sind oft beliebter.',
    en: 'Education is considered by many Indian families the most important path to a better life. The school system has 12 grades; after grade 10 students choose between science, commerce and humanities. State schools are free; private schools are often more popular.',
  },
  sections: [
    {
      kind: 'prose',
      heading: { de: 'Schule und Prüfungen', en: 'School and exams' },
      body: {
        de: 'Die Board-Exams nach der 10. und 12. Klasse bestimmen den weiteren Weg: Sie entscheiden über Studienplätze. Noten werden oft öffentlich aushängen oder in Zeitungen gedruckt — der Leistungsdruck ist hoch. Viele Schüler lernen zusätzlich in Nachhilfeschulen (Tuition).',
        en: 'The board exams after grades 10 and 12 determine the next step: they decide access to university places. Grades are often published publicly or printed in newspapers — the pressure to perform is high. Many pupils additionally attend tutoring schools (tuition).',
      },
    },
    {
      kind: 'list',
      heading: { de: 'Sprachen im Unterricht', en: 'Languages in class' },
      body: {
        de: 'Unterrichtssprache ist oft Englisch, daneben Hindi und eine Regionalsprache. Zwei bis drei Sprachen von Anfang an — das prägt die Sprachkompetenz. Wer ein IIT oder eine Top-Universität erreichen will, muss hohe Noten in Mathematik und Naturwissenschaften haben.',
        en: 'The language of instruction is often English, alongside Hindi and a regional language. Two to three languages from the start — this shapes language skills. Anyone aiming for an IIT or top university needs high grades in maths and science.',
      },
    },
    {
      kind: 'prose',
      heading: { de: 'Studium und Abschlüsse', en: 'University and degrees' },
      body: {
        de: 'Die IITs (Indian Institutes of Technology) sind extrem selektiv — Aufnahmeprüfungen mit Millionen Bewerbern. Aber auch klassische Universitäten wie die University of Mumbai oder die Delhi University sind begehrt. Ein Bachelor dauert drei bis vier Jahre, ähnlich wie in Deutschland.',
        en: 'The IITs (Indian Institutes of Technology) are extremely selective — entrance exams with millions of applicants. Classic universities such as the University of Mumbai or Delhi University are also in demand. A bachelor’s degree takes three to four years, similar to Germany.',
      },
    },
  ],
  facts: [
    {
      de: 'Indien hat Millionen von Ingenieurabschlüssen pro Jahr — eine der größten Studentenzahlen weltweit.',
      en: 'India produces millions of engineering graduates a year — one of the largest student populations worldwide.',
    },
    {
      de: 'Der 5. September ist Teacher’s Day (Geburtstag von Präsident Radhakrishnan).',
      en: '5 September is Teacher’s Day (the birthday of President Radhakrishnan).',
    },
    {
      de: 'In vielen Schulen gibt es Morgenversammlung mit Gebet und Übungen.',
      en: 'Many schools hold a morning assembly with prayer and exercises.',
    },
    {
      de: 'Studiengebühren unterscheiden sich stark zwischen staatlich und privat.',
      en: 'Tuition fees vary greatly between public and private institutions.',
    },
  ],
  traditions: [
    {
      de: 'Lehrer werden mit „Sir“ oder „Ma’am“ angesprochen und erhalten am Teacher’s Day Blumen.',
      en: 'Teachers are addressed as “sir” or “ma’am” and receive flowers on Teacher’s Day.',
    },
    {
      de: 'Abschlussfeiern (Farewell) sind emotional und weit verbreitet.',
      en: 'Farewell celebrations are emotional and widespread.',
    },
    {
      de: 'Bücher werden oft weitergegeben oder getauscht.',
      en: 'Books are often passed on or exchanged.',
    },
  ],
  regions: [
    {
      de: 'Kota in Rajasthan ist für seine Coaching-Zentren bekannt, Bengaluru für IT-Studiengänge.',
      en: 'Kota in Rajasthan is known for its coaching centres; Bengaluru for IT programmes.',
    },
    {
      de: 'In ländlichen Regionen gibt es oft eine einzige Schule für mehrere Dörfer.',
      en: 'In rural areas there is often a single school for several villages.',
    },
  ],
  images: topicImages['india:education'],
  relatedVocabularyIds: ['vocab-education-03', 'vocab-education-07'],
  relatedLessonId: 'lesson-education',
  relatedActivityIds: ['act-education-2'],
  relatedComparisonId: 'cmp-education',
};
