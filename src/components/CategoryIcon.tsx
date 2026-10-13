import {
  Briefcase,
  Coffee,
  GraduationCap,
  HeartHandshake,
  PartyPopper,
  UtensilsCrossed,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { CategoryId } from '../types';

const categoryIcons: Record<CategoryId, LucideIcon> = {
  food: UtensilsCrossed,
  festivals: PartyPopper,
  family: Users,
  education: GraduationCap,
  work: Briefcase,
  etiquette: HeartHandshake,
  everyday: Coffee,
};

export function CategoryIcon({ id, className }: { id: CategoryId; className?: string }) {
  const Icon = categoryIcons[id];
  return <Icon className={className} aria-hidden="true" />;
}
