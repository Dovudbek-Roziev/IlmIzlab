import type { Lesson } from './model';

type Topic = {
  id: string;
  title: string;
  formula: string;
  calculate: (first: number, second: number) => number;
  inputs: [string, string];
  unit: string;
  first: [number, number, number];
  second: [number, number, number];
  theory: string;
  check: [question: string, answer: string, distractor: string];
};

export function workshopLessons(subject: Lesson['subject'], module: string, topics: Topic[]): Lesson[] {
  return topics.map(topic => {
    const {first, second, unit, formula, theory, inputs} = topic;
    const compute = (a: number, b: number) => Number(topic.calculate(a, b).toFixed(4));
    const given = (a: number, b: number) => inputs[0] + ' = ' + a + ', ' + inputs[1] + ' = ' + b;
    const result = (a: number, b: number) => compute(a,b) + ' ' + unit;
    const explain = (a: number, b: number) => given(a,b) + '. ' + formula + ' bo‘yicha natija ' + result(a,b) + '.';
    const quiz = first.map((a, i) => {
      const b = second[i];
      const value = compute(a,b);
      const step = Number((Math.abs(value) / 5 || 1).toPrecision(2));
      const choices = [Number((value + step).toPrecision(8)) + ' ' + unit, Number((value - step).toPrecision(8)) + ' ' + unit];
      const correct = i % 3;
      choices.splice(correct, 0, result(a,b));
      return { question: given(a,b) + '. Natija qancha?', choices, correct, explanation: explain(a,b) };
    });
    const compare = (a1: number, b1: number, a2: number, b2: number, label: string) => {
      const left = compute(a1, b1);
      const right = compute(a2, b2);
      return {
        question: label + ' A: ' + given(a1, b1) + '. B: ' + given(a2, b2) + '. Qaysi natija katta?',
        choices: ['A', 'B', 'Ikkalasi teng'],
        correct: left > right ? 0 : left < right ? 1 : 2,
        explanation: 'A natijasi ' + result(a1, b1) + ', B natijasi ' + result(a2, b2) + '.',
      };
    };
    quiz.push(compare(first[0], second[0], first[1], second[0], 'Birinchi qiymat o‘zgarganda.'));
    quiz.push(compare(first[1], second[0], first[1], second[2], 'Ikkinchi qiymat o‘zgarganda.'));
    quiz.push(compare(first[0], second[2], first[2], second[0], 'Ikki vaziyatni taqqoslang.'));
    const valueA = compute(first[0], second[0]);
    const valueB = compute(first[2], second[2]);
    const difference = Number(Math.abs(valueA - valueB).toFixed(4));
    const delta = Number((Math.abs(difference) / 5 || 1).toPrecision(2));
    const average = Number(((valueA + valueB) / 2).toFixed(4));
    const averageStep = Number((Math.abs(average) / 5 || 1).toPrecision(2));
    quiz.push({
      question: 'A: ' + given(first[0], second[0]) + '. B: ' + given(first[2], second[2]) + '. Natijalar farqining moduli qancha?',
      choices: [difference + ' ' + unit, Number((difference + delta).toPrecision(8)) + ' ' + unit, Number((difference + 2 * delta).toPrecision(8)) + ' ' + unit],
      correct: 0,
      explanation: 'A = ' + valueA + ', B = ' + valueB + '. Ayirmaning moduli ' + difference + ' ' + unit + '.',
    });
    quiz.push({
      question: 'A: ' + given(first[0], second[0]) + '. B: ' + given(first[2], second[2]) + '. A va B natijalarining o‘rtachasi qancha?',
      choices: [
        average + ' ' + unit,
        Number((average + averageStep).toPrecision(8)) + ' ' + unit,
        Number((average - averageStep).toPrecision(8)) + ' ' + unit,
      ],
      correct: 0,
      explanation: 'Hisoblangan ' + valueA + ' va ' + valueB + ' natijalarini qo‘shib, ikkiga bo‘lamiz.',
    });
    const [question, answer, distractor] = topic.check;
    const correct = topic.title.length % 2;
    const choices = [distractor];
    choices.splice(correct, 0, answer);
    quiz.push({question, choices, correct, explanation:answer + '. ' + theory});
    const low = compute(first[2], second[0]);
    const high = compute(first[2], second[2]);
    quiz.push({
      question: given(first[2],second[0]) + '. Keyin ikkinchi qiymat ' + second[2] + ' bo‘ldi. Natija qanday o‘zgardi?',
      choices: ['Ortadi', 'Kamayadi', 'O‘zgarmaydi'],
      correct: high > low ? 0 : high < low ? 1 : 2,
      explanation: formula + ' bo‘yicha avval ' + low + ' ' + unit + ', keyin ' + high + ' ' + unit + ' chiqadi.',
    });
    const a = first[0], b = second[0];
    const nodes = [{label:'Berilgan', detail:given(a,b)}, {label:'Bog‘lanish',detail:formula}, {label:'Natija',detail:result(a,b)}];
    return {
      id:topic.id, subject, title:topic.title, module, level:2, review:'reviewed', minutes:20,
      objectives:[topic.title + ' bo‘yicha masala yechish', question + ' Javobni misol orqali asoslash.'],
      blocks:[
        {type:'text',title:'Model va shartlar',body:theory},
        {type:'formula',expression:formula,explanation:inputs.join(' va ') + ' beriladi. Natija birligi: ' + unit + '.'},
        {type:'diagram',title:'Hisoblash ketma-ketligi',nodes,alt:explain(a,b),caption:topic.title},
        {type:'example',title:'Ishlangan masala',steps:[given(a,b),formula,result(a,b)]},
        {type:'practice',title:'Mustaqil hisoblash',question:given(first[1],second[1])+'. Natijani hisoblang. Zarur bo‘lsa verguldan keyin to‘rt xonagacha yaxlitlang.',unit,answer:compute(first[1],second[1]),tolerance:0.0001,hint:formula,explanation:explain(first[1],second[1])},
        {type:'text',title:'Taqqoslash topshirig‘i',body:inputs[0]+' uchun '+first[2]+' ni oling. '+inputs[1]+' qiymatini '+second[0]+' dan '+second[2]+' ga o‘zgartiring. Ikki natijani hisoblang va farqni formula yordamida tushuntiring.'},
      ],quiz,
    };
  });
}
