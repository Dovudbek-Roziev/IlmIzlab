import type { Lesson } from './model';
import { itProgrammingFoundation } from './it-programming-foundation';
import { itWebFoundation } from './it-web-foundation';

type Term = [name: string, meaning: string];
type Question = [prompt: string, answer: string, distractor: string, otherDistractor: string, explanation: string];
type DiagramNode = [label: string, detail: string];

export type ItFoundationTopic = {
  id: string;
  focus: string;
  theory: string;
  worked: string;
  assignment: string;
  diagram: [title: string, ...nodes: DiagramNode[]];
  terms: Term[];
  questions: Question[];
};

const topicsById = new Map(
  [...itWebFoundation, ...itProgrammingFoundation].map(topic => [topic.id, topic]),
);

export function expandItLesson(lesson: Lesson): Lesson {
  const topic = topicsById.get(lesson.id);
  if (!topic) return lesson;

  const [diagramTitle, ...diagramNodes] = topic.diagram;
  const termQuestions = topic.terms.map(([name, meaning], index): Question => [
    `Qaysi atama ta’rifga mos? ${meaning}.`,
    name,
    topic.terms[(index + 1) % topic.terms.length][0],
    topic.terms[(index + 2) % topic.terms.length][0],
    `${name} — ${meaning}.`,
  ]);
  const quiz = [...termQuestions, ...topic.questions].map(([question, answer, first, second, explanation], index) => {
    const correct = (index + Number(lesson.id.slice(-1))) % 3;
    const choices = [first, second];
    choices.splice(correct, 0, answer);
    return { question, choices, correct, explanation };
  });
  const supportingBlocks = lesson.blocks.filter(block => block.type === 'practice' || block.type === 'simulation');

  return {
    ...lesson,
    minutes: 16,
    objectives: [topic.focus, 'Natijani mustaqil topshiriqda tekshirish'],
    blocks: [
      { type: 'text', title: topic.focus, body: topic.theory },
      {
        type: 'diagram',
        title: diagramTitle,
        alt: diagramNodes.map(([label, detail]) => `${label}. ${detail}`).join('. '),
        caption: topic.focus,
        nodes: diagramNodes.map(([label, detail]) => ({ label, detail })),
      },
      { type: 'example', title: 'Ishlangan misol', steps: [topic.worked] },
      { type: 'text', title: 'Asosiy atamalar', body: topic.terms.map(([name, meaning]) => `${name} — ${meaning}.`).join('\n') },
      ...supportingBlocks,
      { type: 'text', title: 'Mustaqil topshiriq', body: topic.assignment },
    ],
    quiz: [...lesson.quiz, ...quiz],
  };
}
