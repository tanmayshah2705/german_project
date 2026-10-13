import type { CulturalTopic } from '../../../types';
import { topicImages } from '../../images';

export const familyIndia: CulturalTopic = {
  id: 'topic-family-india',
  slug: 'family',
  category: 'family',
  country: 'india',
  title: { de: 'Familie in Indien', en: 'Family in India' },
  description: {
    de: 'Erweiterte Familien, Respekt vor Älteren und junge Menschen zwischen Tradition und Moderne.',
    en: 'Joint families, respect for elders, and young people between tradition and modernity.',
  },
  introduction: {
    de: 'In Indien leben oft mehrere Generationen unter einem Dach — Kinder, Eltern und Großeltern. Man spricht von der „joint family“ (erweiterten Familie). Allerdings verändert sich das: In großen Städten leben viele junge Paare allein. Tradition und Moderne existieren nebeneinander.',
    en: 'In India, several generations often live under one roof — children, parents and grandparents. This is called the “joint family”. However, things are changing: in big cities many young couples live alone. Tradition and modernity exist side by side.',
  },
  sections: [
    {
      kind: 'prose',
      heading: { de: 'Ältere Menschen', en: 'Older people' },
      body: {
        de: 'Respekt gegenüber Älteren zeigt sich in der Sprache: Man verneigt sich, benutzt höfliche Formen und fragt nach dem Wohlergehen der Familie. Die Elternentscheidung bei wichtigen Lebensfragen wie der Heirat war früher üblich — heute entscheiden die meisten Paare selbst, besprechen die Wahl aber oft mit den Eltern.',
        en: 'Respect for older people is shown in language: people bow, use polite forms and ask about the family’s wellbeing. Parental decisions on major life questions such as marriage used to be common — today most couples decide themselves but often discuss the choice with their parents.',
      },
    },
    {
      kind: 'list',
      heading: { de: 'Zusammenleben', en: 'Living together' },
      body: {
        de: 'Charakteristisch: gemeinsames Kochen und Essen, Kinder betreuen sich gegenseitig, finanzielle Unterstützung innerhalb der Familie, gemeinsame Feiern. Wer umzieht, wird oft von der Familie bei Umzug und Einrichtung unterstützt.',
        en: 'Typical features: cooking and eating together, children looking after one another, financial support within the family, shared celebrations. When someone moves, the family often helps with the move and furnishing.',
      },
    },
    {
      kind: 'prose',
      heading: { de: 'Wandel in Städten', en: 'Change in cities' },
      body: {
        de: 'In Städten wie Bengaluru oder Hyderabad leben oft Kernfamilien. Die Großeltern betreuen weiterhin Enkelkinder, auch wenn sie woanders wohnen — über Videoanrufe und Besuche bleibt der Kontakt eng. Die erweiterte Familie ist weniger Alltag als Netzwerk.',
        en: 'In cities such as Bengaluru or Hyderabad, nuclear families are common. Grandparents still look after grandchildren even when they live elsewhere — contact stays close through video calls and visits. The joint family is less everyday life than a network.',
      },
    },
  ],
  facts: [
    {
      de: 'Familienfeste wie Hochzeiten dauern oft mehrere Tage.',
      en: 'Family celebrations such as weddings often last several days.',
    },
    {
      de: 'Hochzeiten werden oft von der Familie organisiert, mit vielen Gästen.',
      en: 'Weddings are often organised by the family, with many guests.',
    },
    {
      de: 'Das Wortschatz-Thema „Familie“ taucht in fast jeder deutschen A1-Prüfung auf.',
      en: 'The vocabulary topic “family” appears in almost every German A1 exam.',
    },
    {
      de: 'Viele junge Menschen ziehen erst nach der Heirat aus dem Elternhaus aus.',
      en: 'Many young people only move out of their parents’ home after marriage.',
    },
  ],
  traditions: [
    {
      de: 'Bei Besuchen bringt man meist etwas für die Familie mit — Süßigkeiten oder Früchte.',
      en: 'When visiting, you usually bring something for the family — sweets or fruit.',
    },
    {
      de: 'Die Achte und die Zehnte im indischen Kalender sind klassische Trauungstage.',
      en: 'The eighth and tenth days of the Indian calendar are classic wedding days.',
    },
    {
      de: 'Junge Menschen begrüßen Ältere oft mit gefalteten Händen (Namaste).',
      en: 'Young people often greet elders with folded hands (namaste).',
    },
  ],
  regions: [
    {
      de: 'In Punjab und Rajasthan sind große Familienhäuser verbreitet, in Südindien leben manche Familien in der Nähe des Familientempels.',
      en: 'In Punjab and Rajasthan, large family houses are common; in South India some families live near the family temple.',
    },
    {
      de: 'In Metropolen leben dagegen oft zwei bis vier Personen pro Haushalt.',
      en: 'In metropolises, on the other hand, households often consist of two to four people.',
    },
  ],
  images: topicImages['india:family'],
  relatedVocabularyIds: ['vocab-family-04', 'vocab-family-07', 'vocab-family-08'],
  relatedLessonId: 'lesson-family',
  relatedActivityIds: ['act-family-1', 'act-family-2'],
  relatedComparisonId: 'cmp-family',
};
