import type { CulturalTopic } from '../../../types';
import { topicImages } from '../../images';

export const educationGermany: CulturalTopic = {
  id: 'topic-education-germany',
  slug: 'education',
  category: 'education',
  country: 'germany',
  title: { de: 'Bildung und Schule in Deutschland', en: 'Education and school in Germany' },
  description: {
    de: 'Grundschule, weiterführende Schule, Ausbildung und Studium.',
    en: 'Primary school, secondary school, vocational training and university.',
  },
  introduction: {
    de: 'Das deutsche Bildungssystem ist vielfältig und unterscheidet sich von Bundesland zu Bundesland. Kinder gehen meist sechs Jahre in die Grundschule. Danach wählen Familien zwischen Hauptschule, Realschule, Gymnasium und Gesamtschule — die Namen und Wege variieren regional.',
    en: 'The German education system is diverse and differs from state to state. Children usually attend primary school for six years. After that, families choose between Hauptschule, Realschule, Gymnasium and comprehensive schools — the names and paths vary by region.',
  },
  sections: [
    {
      kind: 'prose',
      heading: { de: 'Der Schulalltag', en: 'The school day' },
      body: {
        de: 'Die Schule beginnt oft um 7:30 oder 8:00 Uhr und endet gegen 13 oder 14 Uhr. Es gibt Deutsch, Mathematik, Fremdsprachen (meist Englisch ab der 3. Klasse), Naturwissenschaften, Sport und Kunst. Hausaufgaben gehören dazu, und zweimal im Jahr gibt es Klassenarbeiten. Viele Schülerinnen und Schüler fahren selbst mit dem Bus oder Zug zur Schule.',
        en: 'School often starts at 7:30 or 8 am and ends around 1 or 2 pm. Subjects include German, maths, foreign languages (usually English from grade 3), sciences, sport and art. Homework is part of it, and twice a year there are tests. Many students travel to school by bus or train themselves.',
      },
    },
    {
      kind: 'list',
      heading: { de: 'Ausbildung statt Studium — oder dazu', en: 'Vocational training instead of studying — or both' },
      body: {
        de: 'Nach der Schule können Jugendliche eine duale Ausbildung machen: Sie arbeiten drei bis dreieinhalb Tage in einem Betrieb und lernen ein bis zwei Tage in der Berufsschule. Berufe wie Elektriker, Kaufmann, Mechatroniker oder Bäcker werden so gelernt. Das System heißt „duale Ausbildung“, weil zwei Lernorte zusammenarbeiten.',
        en: 'After school, young people can start a dual vocational training: they work three to three and a half days in a company and learn at vocational school for one to two days. Professions such as electrician, office clerk, mechatronics technician or baker are learned this way. The system is called “duale Ausbildung” because two learning locations work together.',
      },
    },
    {
      kind: 'prose',
      heading: { de: 'Studium und Hochschule', en: 'University and higher education' },
      body: {
        de: 'Für das Studium gibt es Universitäten (mit Forschung) und Fachhochschulen (mit Praxisbezug). Viele Studierende ziehen für das Studium in eine andere Stadt und wohnt in einer WG (Wohngemeinschaft). Studiengebühren sind niedrig oder fallen weg, dafür gibt es semesterbeiträge für das Semester-Ticket.',
        en: 'For studying there are universities (with research) and universities of applied sciences (with a practical focus). Many students move to another city and live in a shared flat (WG). Tuition fees are low or waived; instead there is a semester contribution for the public transport ticket.',
      },
    },
  ],
  facts: [
    {
      de: 'In Deutschland beginnt die Schule für Sechsjährige mit der Einschulung — oft mit einer Zuckertüte.',
      en: 'In Germany, school starts for six-year-olds with an enrolment ceremony — often with a paper cone of sweets.',
    },
    {
      de: 'Studierende sind oft zwischen 20 und 30 Jahren alt — viele kommen erst nach Zivildienst, Ausbildung oder Reisen.',
      en: 'Students are often between 20 and 30 years old — many start after community service, training or travelling.',
    },
    {
      de: 'Bildung ist Ländersache: Jedes der 16 Bundesländer hat eigene Schulgesetze.',
      en: 'Education is a matter of the states: each of the 16 federal states has its own school laws.',
    },
    {
      de: 'Schulranzen und Federmäppchen gehören zum Start — die „Schultüte“ ist ein Symbol für den ersten Schultag.',
      en: 'School bags and pencil cases are part of starting school; the paper cone is a symbol of the first day.',
    },
  ],
  traditions: [
    {
      de: 'Der erste Schultag wird mit einer Schultüte und oft mit einem Fest gefeiert.',
      en: 'The first day of school is celebrated with a paper cone and often a small party.',
    },
    {
      de: 'Zum Abschluss gibt es den „Abschlussball“ oder das „Abiball“ — ein festlicher Abend mit Lehrern und Eltern.',
      en: 'At the end there is a graduation ball — an evening with teachers and parents.',
    },
    {
      de: 'Noten von 1 (sehr gut) bis 6 (ungenügend) bestimmen den weiteren Weg.',
      en: 'Grades from 1 (very good) to 6 (fail) shape the next steps.',
    },
  ],
  regions: [
    {
      de: 'In Hamburg und Berlin gibt es Gesamtschulen ab Klasse 1; in Bayern dominiert das Gymnasium ab Klasse 5.',
      en: 'In Hamburg and Berlin, comprehensive schools start at grade 1; in Bavaria, the Gymnasium dominates from grade 5.',
    },
    {
      de: 'In Baden-Württemberg beginnt die Ausbildung oft nach der 9. oder 10. Klasse, in anderen Ländern nach dem Abitur.',
      en: 'In Baden-Württemberg, vocational training often begins after grade 9 or 10; elsewhere after the Abitur.',
    },
  ],
  images: topicImages['germany:education'],
  relatedVocabularyIds: ['vocab-education-01', 'vocab-education-02', 'vocab-education-03', 'vocab-education-05', 'vocab-education-10'],
  relatedLessonId: 'lesson-education',
  relatedActivityIds: ['act-education-1', 'act-education-2'],
  relatedComparisonId: 'cmp-education',
};
