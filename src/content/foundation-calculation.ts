import { calculationLesson, type CalculationTopic } from './calculation-lessons';
import type { Lesson } from './model';

type Question = CalculationTopic['questions'][number];

export type FoundationCalculation = Omit<CalculationTopic, 'title' | 'module' | 'prerequisite' | 'questions' | 'review'> & {
 questions: [Question, Question, Question];
};

export function expandFoundationCalculation(lesson: Lesson, topic: FoundationCalculation | undefined): Lesson {
 if (!topic) return lesson;
 const original = lesson.quiz[0];
 const alternatives = original.choices.filter((_, index) => index !== original.correct);
 const first: Question = [original.question, original.choices[original.correct], alternatives[0], alternatives[1], original.explanation];
 const expanded = calculationLesson(lesson.subject, {
  ...topic,
  title: lesson.title,
  module: lesson.module,
  prerequisite: 'Formuladagi belgilarni o‘qing va qiymatlarni qo‘yishdan oldin birliklarni tekshiring.',
  review: 'reviewed',
  questions: [first, ...topic.questions],
 });
 const retained = lesson.blocks.filter(block => block.type === 'simulation' || (block.type === 'text' && block.title === 'Xavfsizlik'));
 return { ...expanded, level: lesson.level, blocks: [...expanded.blocks, ...retained] };
}
