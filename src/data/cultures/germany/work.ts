import type { CulturalTopic } from '../../../types';
import { topicImages } from '../../images';

export const workGermany: CulturalTopic = {
  id: 'topic-work-germany',
  slug: 'work',
  category: 'work',
  country: 'germany',
  title: { de: 'Arbeitskultur in Deutschland', en: 'Work culture in Germany' },
  description: {
    de: 'Pünktlichkeit, Urlaub, Besprechungen und die Grenze zwischen Arbeit und Freizeit.',
    en: 'Punctuality, holiday, meetings and the line between work and free time.',
  },
  introduction: {
    de: 'Wie gearbeitet wird, hängt vom Beruf, der Branche und der Firma ab. In vielen Büros gelten feste Regeln: Termine werden eingehalten, E-Mails sind höflich und formell, und am Feierabend ist die Arbeit zu Ende. Diese Tendenz ist verbreitet, aber nicht jede Person und nicht jede Firma arbeitet gleich.',
    en: 'How people work depends on the job, the industry and the company. In many offices there are fixed rules: appointments are kept, emails are polite and formal, and work ends in the evening. This tendency is common, but not every person and every company works the same way.',
  },
  sections: [
    {
      kind: 'prose',
      heading: { de: 'Zeit und Pünktlichkeit', en: 'Time and punctuality' },
      body: {
        de: 'Termine beginnen zur angegebenen Zeit. Wer zu einem Meeting kommt, bringt eine Agenda mit. In vielen Firmen gibt es Gleitzeit: Man kann selbst entscheiden, wann man beginnt, solange die Arbeitszeit stimmt. Verlässlichkeit gilt als wichtig — Absagen sollten früh kommen.',
        en: 'Appointments start at the stated time. Whoever comes to a meeting brings an agenda. In many companies there is flexitime: you can decide when you start as long as the working hours add up. Reliability is valued — cancellations should come early.',
      },
    },
    {
      kind: 'list',
      heading: { de: 'Urlaub und Feierabend', en: 'Holiday and end of the working day' },
      body: {
        de: 'Gesetzlich haben Vollzeitbeschäftigte mindestens 20 Urlaubstage, üblich sind 25 bis 30. Zwischen 12 und 14 Uhr ist oft Mittagspause. Telefonate nach 18 Uhr gelten als unhöflich, es sei denn, es ist dringend. In Homeoffice-Tagen sind die Grenzen fließender — trotzdem ist „Feierabend“ ein fester Begriff.',
        en: 'By law, full-time employees have at least 20 days of holiday; 25 to 30 are usual. There is often a lunch break between 12 and 2 pm. Phone calls after 6 pm are considered impolite unless urgent. On home-office days the boundaries are more fluid — still, “Feierabend” (end of the working day) is a fixed concept.',
      },
    },
    {
      kind: 'prose',
      heading: { de: 'Umgang im Büro', en: 'Behaviour in the office' },
      body: {
        de: 'Kolleginnen und Kollegen duzen sich oft schon nach kurzer Zeit, aber in manchen Firmen bleibt das „Sie“ länger. Vertrauliche Themen bespricht man nicht offen am Platz. Für Entscheidungen gibt es Besprechungen — manchmal viele. Wer eine Idee hat, kann sie vorbringen, aber mit Daten und Argumenten.',
        en: 'Colleagues often use the informal “du” after a short time, but in some companies the formal “Sie” remains longer. Confidential matters are not discussed openly at your desk. Decisions are made in meetings — sometimes many. Anyone with an idea can raise it, but with data and arguments.',
      },
    },
  ],
  facts: [
    {
      de: 'Es gilt das Arbeitszeitgesetz: Mehr als acht Stunden pro Tag sind nur ausnahmsweise erlaubt.',
      en: 'The Working Hours Act applies: more than eight hours per day is only allowed in exceptional cases.',
    },
    {
      de: 'Der Feierabend wird oft durch das „Feierabendbier“ oder einen Spaziergang markiert.',
      en: 'The end of the working day is often marked by an after-work beer or a walk.',
    },
    {
      de: 'Betriebsräte (Gremien der Belegschaft) haben in größeren Firmen Mitbestimmung.',
      en: 'Works councils (employee committees) have co-determination rights in larger companies.',
    },
    {
      de: 'Anmeldung am Arbeitsplatz heißt oft „Kolleginnen und Kollegen“ — inklusiv und ohne Nachname.',
      en: 'Introductions at work are often “Kolleginnen und Kollegen” — inclusive and without last names.',
    },
  ],
  traditions: [
    {
      de: 'Zum Geburtstag bringt man oft Kuchen für das Team mit.',
      en: 'On a birthday, people often bring cake for the team.',
    },
    {
      de: 'Das Weihnachtsessen mit der Firma (das „Betriebsfest“) ist im Winter üblich.',
      en: 'The company Christmas dinner (“Betriebsfest”) is common in winter.',
    },
    {
      de: 'Wer krank ist, meldet sich telefonisch oder per Nachricht krank — meist am Morgen.',
      en: 'Anyone who is ill reports sick by phone or message — usually in the morning.',
    },
  ],
  regions: [
    {
      de: 'Im Süden (Bayern, Baden-Württemberg) gibt es viele Industrie- und Mittelstandsfirmen; im Norden und Westen mehr Dienstleistung und Logistik.',
      en: 'The south (Bavaria, Baden-Württemberg) has many industrial and medium-sized companies; the north and west have more services and logistics.',
    },
    {
      de: 'In Berlin und Hamburg sind Start-ups und kreative Branchen stärker vertreten — mit lockereren Regeln.',
      en: 'In Berlin and Hamburg, start-ups and creative industries are stronger — with looser rules.',
    },
  ],
  images: topicImages['germany:work'],
  relatedVocabularyIds: ['vocab-work-01', 'vocab-work-02', 'vocab-work-04', 'vocab-work-06', 'vocab-work-10'],
  relatedLessonId: 'lesson-work',
  relatedActivityIds: ['act-work-1', 'act-work-2'],
  relatedComparisonId: 'cmp-work',
};
