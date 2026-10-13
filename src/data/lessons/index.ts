import type { Lesson } from '../../types';
import { foodLesson } from './food';
import { festivalsLesson } from './festivals';
import { familyLesson } from './family';
import { educationLesson } from './education';
import { workLesson } from './work';
import { etiquetteLesson } from './etiquette';
import { everydayLesson } from './everyday';

/** All seven guided lessons, one per cultural category. */
export const lessons: Lesson[] = [
  foodLesson,
  festivalsLesson,
  familyLesson,
  educationLesson,
  workLesson,
  etiquetteLesson,
  everydayLesson,
];

const lessonsById = new Map(lessons.map((lesson) => [lesson.id, lesson]));

export function getLessonById(id: string): Lesson | undefined {
  return lessonsById.get(id);
}

export function getLessonsByCategory(category: Lesson['category']): Lesson[] {
  return lessons.filter((lesson) => lesson.category === category);
}
