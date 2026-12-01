import type { Lesson } from './model';

export const readyLessonMinimum = 50;

export function missingLessonComponents(lesson: Lesson): string[] {
 const missing: string[] = [];
 if (lesson.quiz.length < 10 || lesson.quiz.length > 15) missing.push(`${lesson.quiz.length} ta test savoli (mezon 10–15 ta)`);
 if (!lesson.blocks.some(block => block.type === 'example')) missing.push('ishlangan misol');
 if (!lesson.blocks.some(block => block.type === 'practice' || block.type === 'writing' || (block.type === 'text' && /topshiriq/i.test(block.title)))) missing.push('mustaqil topshiriq');
 if (!lesson.blocks.some(block => block.type === 'diagram' || block.type === 'simulation')) missing.push('vizual tushuntirish');
 return missing;
}

export function isReadyLesson(lesson: Lesson): boolean {
 return lesson.review === 'reviewed' && missingLessonComponents(lesson).length === 0;
}
