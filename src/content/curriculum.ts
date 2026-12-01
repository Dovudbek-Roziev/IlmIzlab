import type { SubjectId } from '../design/tokens';

export const lessonTargets: Record<SubjectId, number> = {
 it: 100,
 auto: 100,
 ecu: 100,
 physics: 100,
 math: 100,
 english: 150,
};
export const totalLessonTarget = Object.values(lessonTargets).reduce((sum, count) => sum + count, 0);
export const subjectOrder: readonly SubjectId[] = ['it', 'auto', 'ecu', 'physics', 'math', 'english'];
