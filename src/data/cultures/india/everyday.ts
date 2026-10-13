import type { CulturalTopic } from '../../../types';
import { topicImages } from '../../images';

export const everydayIndia: CulturalTopic = {
  id: 'topic-everyday-india',
  slug: 'everyday',
  category: 'everyday',
  country: 'india',
  title: { de: 'Alltag in Indien', en: 'Everyday life in India' },
  description: {
    de: 'Straßen, Märkte, Verkehr und Nachbarschaft — ein Tag in indischer Alltag.',
    en: 'Streets, markets, traffic and neighbourhood — a day in Indian everyday life.',
  },
  introduction: {
    de: 'Der Alltag in Indien ist lebhaft: Märkte, Straßenstände, Tuk-Tuks, Musik. In Städten beginnt der Tag oft früh; in der Nachmittagshitze wird es ruhiger. Wer Indien besucht, erlebt viele kleine Reize gleichzeitig — Geräusche, Farben, Gerüche.',
    en: 'Everyday life in India is lively: markets, street stalls, tuk-tuks, music. In cities the day often starts early; during the afternoon heat things get quieter. Visitors to India experience many small sensations at once — sounds, colours, smells.',
  },
  sections: [
    {
      kind: 'prose',
      heading: { de: 'Einkaufen', en: 'Shopping' },
      body: {
        de: 'Traditionelle Märkte (Sabzi Mandi) sind für Obst und Gemüse beliebt — hier wird noch gehandelt. Supermärkte wie Reliance Fresh oder D-Metro wachsen. Wer kauft, fragt meist nach dem besten Preis — Feilschen gehört dazu.',
        en: 'Traditional markets (sabzi mandi) are popular for fruit and vegetables — bargaining is still part of it. Supermarkets such as Reliance Fresh or DMart are growing. Shoppers usually ask for the best price — haggling is normal.',
      },
    },
    {
      kind: 'list',
      heading: { de: 'Verkehr', en: 'Traffic' },
      body: {
        de: 'In großen Städten gibt es Metro, Busse und Tuk-Tuks (Autos). Das Hupen gehört zum Verkehrsbild und hat eigene Bedeutungen. Zweiräder sind weit verbreitet. Wer planen muss, kalkuliert Pufferzeiten ein — Staus sind Alltag.',
        en: 'In big cities there are metros, buses and tuk-tuks (autos). Honking is part of the traffic picture and has its own meanings. Two-wheelers are widespread. Anyone planning should allow buffer time — traffic jams are everyday life.',
      },
    },
    {
      kind: 'prose',
      heading: { de: 'Nachbarschaft und Technik', en: 'Neighbourhood and technology' },
      body: {
        de: 'Viele Viertel sind eng vernetzt: Man kennt den Gemüsehändler, den Klempner, die Familie nebenan. Gleichzeitig ist Indien digital: Per Handy bezahlt man mit UPI, bestellt Essen oder Tickets. Diese Mischung aus persönlich und digital prägt den Alltag.',
        en: 'Many neighbourhoods are closely networked: people know the greengrocer, the plumber, the family next door. At the same time India is digital: you pay by phone with UPI, order food or tickets. This mix of personal and digital shapes everyday life.',
      },
    },
  ],
  facts: [
    {
      de: 'UPI (Handy-Bezahlsystem) wird auch von kleinen Straßenständen genutzt.',
      en: 'UPI (mobile payment system) is used even by small street stalls.',
    },
    {
      de: 'In Bengal gibt es Zeitungsboten, die morgens Zeitungen werfen — ein alter Brauch.',
      en: 'In Bengal there are paperboys who throw newspapers in the morning — an old custom.',
    },
    {
      de: 'Mangosaison (Mai–Juli) ist ein festes Thema in Gesprächen.',
      en: 'Mango season (May–July) is a fixed topic of conversation.',
    },
    {
      de: '„Chai-Pause“ gibt es auch in indischen Büros — meist um 11 Uhr.',
      en: 'There is also a “chai break” in Indian offices — usually at 11 a.m.',
    },
  ],
  traditions: [
    {
      de: 'Wer umzieht, lädt die Nachbarschaft zur „Griha Pravesh“-Einweihung ein.',
      en: 'When moving house, people invite the neighbourhood to a “griha pravesh” housewarming.',
    },
    {
      de: 'Straßenessen gilt als köstlich, aber man achtet auf Hygiene.',
      en: 'Street food is considered delicious, but people pay attention to hygiene.',
    },
    {
      de: 'Regenzeiten (Juni–September) verändern den Rhythmus der Städte.',
      en: 'The monsoon season (June–September) changes the rhythm of the cities.',
    },
  ],
  regions: [
    {
      de: 'In Kolkata fährt noch die Straßenbahn, in Mumbai die legendäre Local Bahn mit Millionen Fahrgästen pro Tag.',
      en: 'In Kolkata trams still run; in Mumbai the legendary local train carries millions of passengers a day.',
    },
    {
      de: 'In Kleinstädten ist das Fahrrad das wichtigste Fortbewegungsmittel.',
      en: 'In small towns the bicycle is the most important means of transport.',
    },
  ],
  images: topicImages['india:everyday'],
  relatedVocabularyIds: ['vocab-etiquette-01', 'vocab-food-08'],
  relatedLessonId: 'lesson-everyday',
  relatedActivityIds: ['act-everyday-1'],
  relatedComparisonId: 'cmp-everyday',
};
