import type { CulturalComparison } from '../../types';

export const workComparison: CulturalComparison = {
  id: 'cmp-work',
  category: 'work',
  germanPerspective: {
    heading: { de: 'Deutschland 🇩🇪 — Gleitzeit und Feierabend', en: 'Germany 🇩🇪 — flextime and knock-off' },
    points: [
      { de: 'Arbeitszeit gesetzlich geregelt: max. 8 Std./Tag, Meist 40 Std./Woche.', en: 'Working hours regulated by law: max 8 h/day, usually 40 h/week.' },
      { de: 'Gleitzeit erlaubt flexible Arbeitsbeginn in der Kernarbeitszeit.', en: 'Flextime allows a flexible start within core hours.' },
      { de: 'Mindestens 20 Urlaubstage plus 9–13 Feiertage je nach Bundesstaat.', en: 'At least 20 holiday days plus 9–13 public holidays per federal state.' },
      { de: 'Betriebsrat (works council) vertritt die Interessen der Mitarbeitenden.', en: 'The works council represents employees’ interests.' },
      { de: 'Homeoffice ist nach Corona verbreitet, aber nicht überall üblich.', en: 'Homeoffice is common after the pandemic, but not everywhere.' },
    ],
  },
  indianPerspective: {
    heading: { de: 'Indien 🇮🇳 — IT und Familienbetriebe', en: 'India 🇮🇳 — IT and family businesses' },
    points: [
      { de: 'IT-Sektor (Bengaluru, Hyderabad) mit internationalen Teams und Start-ups.', en: 'IT sector (Bengaluru, Hyderabad) with international teams and start-ups.' },
      { de: 'Familienbetriebe dominieren in vielen Regionen (Handel, Handwerk).', en: 'Family businesses dominate in many regions (trade, crafts).' },
      { de: 'Urlaub: 15–20 Tage plus 14–20 Feiertage je nach Staat.', en: 'Holiday: 15–20 days plus 14–20 public holidays depending on the state.' },
      { de: 'Hierarchie ist oft klarer — respektvolle Anrede ist wichtig.', en: 'Hierarchy is often clearer — respectful address matters.' },
      { de: 'Festival-Bonus (z. B. zu Diwali) ist in vielen Firmen üblich.', en: 'Festival bonus (e.g. at Diwali) is common in many companies.' },
    ],
  },
  similarities: [
    { de: 'IT und Start-ups arbeiten hybrid und international.', en: 'IT and start-ups work hybrid and internationally.' },
    { de: 'Pünktlichkeit wird im Geschäftsleben geschätzt.', en: 'Punctuality is valued in business life.' },
    { de: 'Mittagspause ist fester Bestandtag des Arbeitstages.', en: 'The lunch break is a fixed part of the working day.' },
    { de: 'Berufserfahrung zählt in Bewerbungen in beiden Ländern.', en: 'Professional experience counts in applications in both countries.' },
  ],
  differences: [
    { de: 'Urlaub: Deutschland 20+ Tage gesetzlich, Indien 15–20 je nach Firma.', en: 'Holiday: Germany 20+ days by law, India 15–20 depending on company.' },
    { de: 'Hierarchie: Deutschland flacher im Ton, Indien formeller mit Titeln.', en: 'Hierarchy: Germany flatter in tone, India more formal with titles.' },
    { de: 'Arbeitszeit: Deutschland oft 8–17 Uhr, Indien oft 9–18 Uhr.', en: 'Working hours: Germany often 8–5, India often 9–6.' },
    { de: 'Gehaltsgespräche: In Deutschland tabuisiert, in Indien offener.', en: 'Salary talk: taboo in Germany, more open in India.' },
  ],
  observations: [
    {
      title: { de: 'Der Feierabend', en: 'The end of the working day' },
      detail: {
        de: '„Feierabend“ ist ein eigenes Wort — abends gehört die Zeit dir. In Indien oft später Feierabend durch andere Zeitzonen.',
        en: '“Feierabend” is its own word — evenings belong to you. In India the day often ends later due to time zones.',
      },
    },
    {
      title: { de: 'Kantinenkultur', en: 'Canteen culture' },
      detail: {
        de: 'In Deutschland gibt es oft Betriebskantinen, in Indien mehr Street Food und Teepausen im Büro.',
        en: 'In Germany there are often company canteens, in India more street food and office tea breaks.',
      },
    },
    {
      title: { de: 'Titel und Anrede', en: 'Titles and address' },
      detail: {
        de: 'In Indien sind „Sir/Ma’am“ üblich, in Deutschland oft „du“ unter Kollegen — kultureller Unterschied im Büro.',
        en: 'In India “sir/ma’am” is common, in Germany often “du” among colleagues — a cultural difference in the office.',
      },
    },
  ],
  vocabularyIds: ['vocab-work-01', 'vocab-work-02', 'vocab-work-05', 'vocab-work-06'],
};
