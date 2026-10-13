import type { CulturalComparison } from '../../types';

export const festivalsComparison: CulturalComparison = {
  id: 'cmp-festivals',
  category: 'festivals',
  germanPerspective: {
    heading: { de: 'Deutschland 🇩🇪 — Weihnachten und Bräuche', en: 'Germany 🇩🇪 — Christmas and customs' },
    points: [
      { de: 'Weihnachten ist das zentrale Fest: Adventskranz, Weihnachtsmarkt, Heiligabend.', en: 'Christmas is the central festival: Advent wreath, Christmas market, Christmas Eve.' },
      { de: 'Ostern ist religiös und frühlingshaft: Eier, Osterhase, Frühstück draußen.', en: 'Easter is religious and spring-like: eggs, Easter bunny, breakfast outdoors.' },
      { de: 'Silvester wird mit Feuerwerk und Sekt gefeiert.', en: 'New Year’s Eve is celebrated with fireworks and sparkling wine.' },
      { de: 'Volkfeste wie das Oktoberfest oder der Karneval sind regional wichtig.', en: 'Folk festivals like Oktoberfest or carnival are regionally important.' },
      { de: 'Erntedankfest und Fronleichnam sind traditionelle, weniger kommerzielle Feste.', en: 'Harvest festival and Corpus Christi are traditional, less commercial festivals.' },
    ],
  },
  indianPerspective: {
    heading: { de: 'Indien 🇮🇳 — Feste das ganze Jahr', en: 'India 🇮🇳 — festivals all year' },
    points: [
      { de: 'Diwali (Fest des Lichts) wird mit Öllampen, Süßigkeiten und Feuerwerk gefeiert.', en: 'Diwali (festival of lights) is celebrated with oil lamps, sweets and fireworks.' },
      { de: 'Holi ist das Farbfest zum Frühlingsbeginn.', en: 'Holi is the festival of colours at the start of spring.' },
      { de: 'Es gibt gesetzliche Feiertage für viele Religionen: Eid, Pongal, Baisakhi.', en: 'Public holidays cover many religions: Eid, Pongal, Baisakhi.' },
      { de: 'Feste werden oft mehrere Tage lang mit Familie und Nachbarschaft gefeiert.', en: 'Festivals are often celebrated for several days with family and neighbours.' },
      { de: 'Der Karneval in Goa oder Kerala zeigt regionale Eigenarten.', en: 'Carnival in Goa or Kerala shows regional specifics.' },
    ],
  },
  similarities: [
    { de: 'Beide Kulturen putzen vor großen Festen gründlich (Frühlingsputz vor Weihnachten, Hausputz vor Diwali).', en: 'Both cultures clean thoroughly before big festivals (spring clean before Christmas, house cleaning before Diwali).' },
    { de: 'Süßigkeiten werden selbstgemacht und verschenkt.', en: 'Sweets are homemade and given as gifts.' },
    { de: 'Feste verbinden Familien über weite Entfernungen.', en: 'Festivals connect families across long distances.' },
    { de: 'Lichter spielen eine Rolle: Adventskerzen in Deutschland, Diyas in Indien.', en: 'Lights play a role: Advent candles in Germany, diyas in India.' },
  ],
  differences: [
    { de: 'Religiöse Vielfalt: In Indien haben viele Religionen eigene Feiertage, in Deutschland überwiegt das christliche Erbe.', en: 'Religious diversity: in India many religions have their own holidays, in Germany the Christian heritage dominates.' },
    { de: 'Dauer: Indische Feste dauern oft mehrere Tage, deutsche Weihnachten meist den 24.–26.12.', en: 'Duration: Indian festivals often last several days, German Christmas usually 24–26 December.' },
    { de: 'Kommerz: Deutsche Weihnachtsmärkte sind kommerziell, indische Feste stärker familiär.', en: 'Commercialisation: German Christmas markets are commercial, Indian festivals more family-focused.' },
    { de: 'Feuerwerk: In Deutschland vor allem zu Silvester, in Indien zu Diwali und Holi.', en: 'Fireworks: in Germany mainly at New Year, in India at Diwali and Holi.' },
  ],
  observations: [
    {
      title: { de: 'Der Adventskranz', en: 'The Advent wreath' },
      detail: {
        de: 'Vier Kerzen, eine pro Woche — das Ritual beginnt vier Wochen vor Weihnachten und macht die Wartezeit sichtbar.',
        en: 'Four candles, one per week — the ritual begins four weeks before Christmas and makes the waiting visible.',
      },
    },
    {
      title: { de: 'Holi und Frühling', en: 'Holi and spring' },
      detail: {
        de: 'Holi markiert das Ende des Winters — ähnlich wie Ostern im deutschen Frühling. Beide feiern Erneuerung.',
        en: 'Holi marks the end of winter — similar to Easter in the German spring. Both celebrate renewal.',
      },
    },
    {
      title: { de: 'Feiertage gesetzlich', en: 'Public holidays by law' },
      detail: {
        de: 'In Deutschland gibt es je nach Bundesstaat 9–13 Feiertage, in Indien 14–20 je nach Staat — mehr religiöse Vielfalt.',
        en: 'In Germany there are 9–13 public holidays per federal state, in India 14–20 per state — more religious diversity.',
      },
    },
  ],
  vocabularyIds: ['vocab-festivals-01', 'vocab-festivals-04', 'vocab-festivals-05', 'vocab-festivals-08'],
};
