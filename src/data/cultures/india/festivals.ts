import type { CulturalTopic } from '../../../types';
import { topicImages } from '../../images';

export const festivalsIndia: CulturalTopic = {
  id: 'topic-festivals-india',
  slug: 'festivals',
  category: 'festivals',
  country: 'india',
  title: { de: 'Feste in Indien', en: 'Festivals in India' },
  description: {
    de: 'Diwali, Holi, Eid und regionale Feste — Licht, Farben und Gemeinschaft.',
    en: 'Diwali, Holi, Eid and regional festivals — light, colour and community.',
  },
  introduction: {
    de: 'Feste sind ein fester Bestandteil des Lebens in Indien. Diwali (Fest des Lichts), Holi (Farbfest), Eid und Pongal werden je nach Region und Religion unterschiedlich gefeiert. Viele Feste haben einen religiösen Ursprung, werden aber von der ganzen Nachbarschaft gemeinsam begangen.',
    en: 'Festivals are part of everyday life in India. Diwali (festival of lights), Holi (festival of colours), Eid and Pongal are celebrated differently depending on region and religion. Many festivals have a religious origin but are celebrated by the whole neighbourhood together.',
  },
  sections: [
    {
      kind: 'prose',
      heading: { de: 'Diwali — Fest des Lichts', en: 'Diwali — festival of lights' },
      body: {
        de: 'Diwali dauert mehrere Tage. Menschen stellen kleine Öllampen (Diyas) und Kerzen auf, putzen die Wohnung und feiern mit Süßigkeiten und Feuerwerken. Es gilt als glückbringendes Fest. Für viele bedeutet es den Sieg des Lichts über die Dunkelheit.',
        en: 'Diwali lasts several days. People place small oil lamps (diyas) and candles, clean the house and celebrate with sweets and fireworks. It is considered a festival that brings good fortune. For many it means the victory of light over darkness.',
      },
    },
    {
      kind: 'list',
      heading: { de: 'Holi — Farbenfroh', en: 'Holi — colours' },
      body: {
        de: 'Beim Holi-Fest werfen sich Menschen buntes Pulver und Farbwasser zu. Früh feiern alle zusammen — Unterschiede wie Alter oder Herkunft treten in den Hintergrund. Danach isst man traditionelle Süßigkeiten wie Gujiya. In manchen Regionen wird ein Lagerfeuer entzündet.',
        en: 'At Holi, people throw coloured powder and coloured water at each other. Everyone celebrates together — differences such as age or background fade into the background. Afterwards people traditionally eat sweets like gujiya. In some regions a bonfire is lit.',
      },
    },
    {
      kind: 'prose',
      heading: { de: 'Feste von Minderheiten und Regionen', en: 'Minority and regional festivals' },
      body: {
        de: 'Eid al-Fitr beendet den Fastenmonat Ramadan und wird mit neuer Kleidung, Süßigkeiten und Besuchen gefeiert. Das tamilische Pongal dankt für die Ernte, Baisakhi markiert die Ernte im Norden. Die Vielfalt der Feste zeigt die kulturelle Dichte des Landes.',
        en: 'Eid al-Fitr ends the fasting month of Ramadan and is celebrated with new clothes, sweets and visits. Tamil Pongal gives thanks for the harvest; Baisakhi marks the harvest in the north. The variety of festivals shows the country’s cultural density.',
      },
    },
  ],
  facts: [
    {
      de: 'Indien hat gesetzliche Feiertage für Feste vieler Religionen.',
      en: 'India has public holidays for festivals of many religions.',
    },
    {
      de: 'Vor Diwali wird gründlich geputzt — ähnlich wie vor dem deutschen Frühjahrsputz.',
      en: 'Before Diwali, houses are thoroughly cleaned — similar to the German spring clean.',
    },
    {
      de: 'Holi-Farben werden heute oft mit natürlichen Inhaltsstoffen hergestellt.',
      en: 'Holi colours are now often made with natural ingredients.',
    },
    {
      de: 'Raksha Bandhan feiert die Bindung zwischen Bruder und Schwester.',
      en: 'Raksha Bandhan celebrates the bond between brother and sister.',
    },
  ],
  traditions: [
    {
      de: 'Vor Festen werden Nachbarschaft und Verwandte eingeladen — oft ohne vorherige Anmeldung.',
      en: 'Before festivals, neighbours and relatives are invited — often without prior notice.',
    },
    {
      de: 'Geschenke: Süßigkeiten, Kleidung, kleine Geldgeschenke.',
      en: 'Gifts: sweets, clothing, small monetary gifts.',
    },
    {
      de: 'Neues Kleid zum Fest gilt als besonders ehrenvoll.',
      en: 'Wearing new clothes for the festival is considered especially honourable.',
    },
  ],
  regions: [
    {
      de: 'In Kerala wird Onam mit Blumensträußen und dem Onam-Sadya-Mahl gefeiert, in Bengalien Durga Puja mit großen Statuen.',
      en: 'In Kerala, Onam is celebrated with flower carpets and the Onam sadya meal; in Bengal, Durga Puja with large statues.',
    },
    {
      de: 'Nordindien feiert Lohri und Baisakhi mit Feuer und Volkstanz.',
      en: 'Northern India celebrates Lohri and Baisakhi with fire and folk dance.',
    },
  ],
  images: topicImages['india:festivals'],
  relatedVocabularyIds: ['vocab-festivals-04', 'vocab-festivals-06', 'vocab-festivals-10'],
  relatedLessonId: 'lesson-festivals',
  relatedActivityIds: ['act-festivals-2'],
  relatedComparisonId: 'cmp-festivals',
};
