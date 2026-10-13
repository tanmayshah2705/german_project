import type { CulturalTopic } from '../../types';
import { germanyTopics } from './germany';
import { indianTopics } from './india';

/** Every cultural topic: all German topics then all Indian topics. */
export const allCulturalTopics: CulturalTopic[] = [...germanyTopics, ...indianTopics];

const topicsById = new Map(allCulturalTopics.map((topic) => [topic.id, topic]));

export function getTopicById(id: string): CulturalTopic | undefined {
  return topicsById.get(id);
}

export function getTopicsByCountry(country: CulturalTopic['country']): CulturalTopic[] {
  return allCulturalTopics.filter((topic) => topic.country === country);
}

export function getTopicByCountryAndSlug(
  country: CulturalTopic['country'],
  slug: string,
): CulturalTopic | undefined {
  return allCulturalTopics.find((topic) => topic.country === country && topic.slug === slug);
}

export function getTopicsByCategory(category: CulturalTopic['category']): CulturalTopic[] {
  return allCulturalTopics.filter((topic) => topic.category === category);
}

/** Both topics of one category (Germany + India), for comparison links. */
export function getTopicPair(
  category: CulturalTopic['category'],
): { germany: CulturalTopic | undefined; india: CulturalTopic | undefined } {
  return {
    germany: allCulturalTopics.find((topic) => topic.category === category && topic.country === 'germany'),
    india: allCulturalTopics.find((topic) => topic.category === category && topic.country === 'india'),
  };
}
