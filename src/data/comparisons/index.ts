import type { CulturalComparison } from '../../types';
import { foodComparison } from './food';
import { festivalsComparison } from './festivals';
import { familyComparison } from './family';
import { educationComparison } from './education';
import { workComparison } from './work';
import { etiquetteComparison } from './etiquette';
import { everydayComparison } from './everyday';

/** All seven cultural comparisons, one per category. */
export const comparisons: CulturalComparison[] = [
  foodComparison,
  festivalsComparison,
  familyComparison,
  educationComparison,
  workComparison,
  etiquetteComparison,
  everydayComparison,
];

const comparisonsById = new Map(comparisons.map((comparison) => [comparison.id, comparison]));

export function getComparisonById(id: string): CulturalComparison | undefined {
  return comparisonsById.get(id);
}

export function getComparisonByCategory(
  category: CulturalComparison['category'],
): CulturalComparison | undefined {
  return comparisons.find((comparison) => comparison.category === category);
}
