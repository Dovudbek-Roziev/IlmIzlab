import type { Lesson } from './model';

type Question = [question: string, answer: string, wrong1: string, wrong2: string, explanation: string];
type Values = [number, number];
export type CalculationTopic = {
 id: string;
 title: string;
 review: Lesson['review'];
 module: string;
 prerequisite: string;
 theory: string;
 term: [uz: string, ru: string, en: string];
 formula: string;
 inputs: [string, string];
 unit: string;
 cases: [Values, Values, Values, Values];
 calculate: (first: number, second: number) => number;
 questions: [Question, Question, Question, Question];
};

const round = (value: number) => Number(value.toFixed(6));

export function calculationLesson(subject: Lesson['subject'], topic: CalculationTopic): Lesson {
 const [worked, practice, first, second] = topic.cases;
 const [input1, input2] = topic.inputs;
 const values = ([a, b]: Values) => `${input1} = ${a}, ${input2} = ${b}`;
 const result = ([a, b]: Values) => round(topic.calculate(a, b));
 const withUnit = (value: number) => `${value} ${topic.unit}`;
 const explanation = (pair: Values) => `${topic.formula}. ${values(pair)} bo‘lsa, natija ${withUnit(result(pair))}.`;
 const getNumericQuestion = (question: string, answer: number, why: string): Question => {
  const step = Math.max(Math.abs(answer) / 4, 0.0001);
  return [question, withUnit(answer), withUnit(round(answer + step)), withUnit(round(answer - step)), why];
 };
 const firstResult = result(first);
 const secondResult = result(second);
 const difference = round(Math.abs(firstResult - secondResult));
 const unitDistractors = ['V', 'A', 's', 'N', 'J', 'Hz'].filter(unit => unit !== topic.unit);
 const questions: Question[] = [
  ...topic.questions,
  getNumericQuestion(`A holatida ${values(first)}. Natija qancha?`, firstResult, explanation(first)),
  getNumericQuestion(`B holatida ${values(second)}. Natija qancha?`, secondResult, explanation(second)),
  getNumericQuestion('A va B natijalari orasidagi mutlaq farq qancha?', difference, `|${firstResult} − ${secondResult}| = ${withUnit(difference)}.`),
  ['Qaysi holatning natijasi kattaroq?', ...(firstResult > secondResult
   ? ['A', 'B', 'Ikkalasi teng'] as const
   : firstResult < secondResult ? ['B', 'A', 'Ikkalasi teng'] as const : ['Ikkalasi teng', 'A', 'B'] as const),
   `A natijasi ${withUnit(firstResult)}, B natijasi ${withUnit(secondResult)}.`],
  ['Formuladagi natija birligini tanlang.', topic.unit, unitDistractors[0], unitDistractors[1], `Natija ${topic.unit} birligida ifodalanadi.`],
  getNumericQuestion(`Nazorat misolida ${values(practice)}. Hisobni tekshiring.`, result(practice), explanation(practice)),
 ];
 const [uz, ru, en] = topic.term;

 return {
  id: `${subject}-${topic.id}`, subject, level: 2, module: topic.module, title: topic.title,
  minutes: 20, review: topic.review,
  objectives: [`${uz} tushunchasini izohlash`, `${topic.formula} formulasini qo‘llash`, 'Ikki holatning natijasini taqqoslash'],
  blocks: [
   { type: 'text', title: 'Oldingi bilimlar', body: topic.prerequisite },
   { type: 'text', title: 'Nazariya', body: topic.theory },
   { type: 'glossary', terms: [{ uz, ru, en }] },
   { type: 'formula', expression: topic.formula, explanation: `Kirish kattaliklari: ${input1} va ${input2}. Natija ${topic.unit} birligida.` },
   { type: 'diagram', title: 'Hisoblash tartibi', alt: explanation(worked), caption: 'Avval birliklarni tekshiring, keyin qiymatlarni formulaga qo‘ying.', nodes: [
    { label: 'Kirish', detail: values(worked) },
    { label: 'Bog‘lanish', detail: topic.formula },
    { label: 'Natija', detail: withUnit(result(worked)) },
   ] },
   { type: 'example', title: 'Ishlangan misol', steps: [values(worked), topic.formula, explanation(worked)] },
   { type: 'practice', title: 'Mustaqil hisoblash', question: `${values(practice)}. Natijani hisoblang.`, unit: topic.unit, answer: result(practice), tolerance: 0.000005,
    hint: `Avval birliklarni tekshiring va ${topic.formula} formulasidan foydalaning.`, explanation: explanation(practice) },
   { type: 'text', title: 'A va B holatlari', body: `A: ${values(first)}. B: ${values(second)}. Ikkala natijani mustaqil hisoblang, so‘ng farqni toping. Keyingi savollar shu holatlarga tayanadi.` },
  ],
  quiz: questions.map(([question, answer, wrong1, wrong2, why], index) => {
   const choices = [wrong1, wrong2];
   const correct = (index + topic.id.length) % 3;
   choices.splice(correct, 0, answer);
   return { question, choices, correct, explanation: why };
  }),
 };
}
