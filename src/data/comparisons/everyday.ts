import type { CulturalComparison } from '../../types';

export const everydayComparison: CulturalComparison = {
  id: 'cmp-everyday',
  category: 'everyday',
  germanPerspective: {
    heading: { de: 'Deutschland 🇩🇪 — Ordnung und Ruhe', en: 'Germany 🇩🇪 — order and quiet' },
    points: [
      { de: 'Mülltrennung ist Alltag: Papier, Plastik, Biomüll, Restmüll.', en: 'Recycling is everyday life: paper, plastic, bio, residual waste.' },
      { de: 'Sonntag ist Ruhetag — Läden geschlossen, Ruhezeit ab 22 Uhr.', en: 'Sunday is a rest day — shops closed, quiet time from 10 pm.' },
      { de: 'Pünktlichkeit bei Terminen ist selbstverständlich.', en: 'Punctuality for appointments is a given.' },
      { de: 'ÖPNV (Bus, Bahn) ist in Städten dicht und zuverlässig.', en: 'Public transport (bus, train) is dense and reliable in cities.' },
      { de: 'Vereine (Sport, Musik) verbinden den Nachmittag.', en: 'Clubs (sport, music) fill the afternoon.' },
    ],
  },
  indianPerspective: {
    heading: { de: 'Indien 🇮🇳 — Leben auf der Straße', en: 'India 🇮🇳 — life on the street' },
    points: [
      { de: 'Märkte und Straßenstände sind der Alltagseinkauf — Feilschen üblich.', en: 'Markets and street stalls are everyday shopping — bargaining is normal.' },
      { de: 'Metro, Busse und Tuk-Tuks prägen den Verkehr.', en: 'Metros, buses and tuk-tuks shape traffic.' },
      { de: 'Nachbarschaften sind eng vernetzt — man kennt die Händler persönlich.', en: 'Neighbourhoods are closely networked — traders are known personally.' },
      { de: 'Digital: UPI-Zahlungen per Handy sind auch an kleinen Ständen üblich.', en: 'Digital: UPI phone payments are common even at small stalls.' },
      { de: 'Regenzeit (Monsun) verändert den Rhythmus der Städte.', en: 'The monsoon season changes the rhythm of the cities.' },
    ],
  },
  similarities: [
    { de: 'Beide Länder haben dichte Verkehrsnetze in den Städten.', en: 'Both countries have dense transport networks in cities.' },
    { de: 'Supermärkte und Märkte existieren nebeneinander.', en: 'Supermarkets and markets exist side by side.' },
    { de: 'Nachbarschaftshilfe ist in beiden Kulturen verbreitet.', en: 'Neighbourly help is common in both cultures.' },
    { de: 'Technik verändert den Alltag — mobile Bezahlung, Online-Shopping.', en: 'Technology changes everyday life — mobile payment, online shopping.' },
  ],
  differences: [
    { de: 'Sonntag: In Deutschland Ruhetag, in Indien normeller Geschäftstag.', en: 'Sunday: in Germany a rest day, in India a normal business day.' },
    { de: 'Einkauf: In Deutschland oft Supermarkt, in Indien Marktstand.', en: 'Shopping: in Germany often supermarket, in India market stall.' },
    { de: 'Verkehr: Deutschland Bahn und Auto, Indien Zweiräder und Tuk-Tuks.', en: 'Traffic: Germany train and car, India two-wheelers and tuk-tuks.' },
    { de: 'Lärm: In Deutschland Ruhezeiten, in Indien lebendige Straßen mit Hupen.', en: 'Noise: in Germany quiet hours, in India lively streets with honking.' },
  ],
  observations: [
    {
      title: { de: 'Mülltrennung als Bürgerpflicht', en: 'Recycling as a civic duty' },
      detail: {
        de: 'In Deutschland ist Mülltrennung gesetzlich und kulturell verankert — ein wiederkehrendes Thema für Neueinwanderer.',
        en: 'In Germany recycling is anchored in law and culture — a recurring topic for newcomers.',
      },
    },
    {
      title: { de: 'Der Wochenmarkt', en: 'The weekly market' },
      detail: {
        de: 'In Deutschland gibt es den Wochenmarkt (meist Samstag), in Indien den täglichen Markt — beide verbinden Einkauf und Gespräch.',
        en: 'Germany has a weekly market (usually Saturday), India a daily market — both combine shopping and conversation.',
      },
    },
    {
      title: { de: 'Ruhezeit vs. Leben', en: 'Quiet time vs. life' },
      detail: {
        de: 'Deutsche Ruhezeiten (Sonntag, Nacht) sind gesetzlich — in Indien ist die Straße oft der Lebensraum.',
        en: 'German quiet times (Sunday, night) are regulated by law — in India the street is often the living space.',
      },
    },
  ],
  vocabularyIds: ['vocab-everyday-01', 'vocab-everyday-03', 'vocab-everyday-06', 'vocab-everyday-10'],
};
