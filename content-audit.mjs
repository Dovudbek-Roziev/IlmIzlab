import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';

registerHooks({
 resolve(specifier, context, nextResolve) {
  try {
   return nextResolve(specifier, context);
  } catch (error) {
   if (specifier.startsWith('.') && !specifier.endsWith('.ts') && error.code === 'ERR_MODULE_NOT_FOUND') {
    return nextResolve(`${specifier}.ts`, context);
   }
   throw error;
  }
 },
});

const { lessons, curriculumLessons } = await import('./src/content/lessons.ts');
const { subjects } = await import('./src/design/tokens.ts');
const { lessonTargets } = await import('./src/content/curriculum.ts');
const { isReadyLesson, missingLessonComponents, readyLessonMinimum } = await import('./src/content/lesson-quality.ts');
const ids = new Set();
const titles = new Set();
const findings = [];
const simulationIds = new Set(['ohm', 'computer', 'meter', 'motion']);

for (const lesson of lessons) {
 assert.ok(!ids.has(lesson.id), `Duplicate ID ${lesson.id}`);
 ids.add(lesson.id);
 const titleKey = `${lesson.subject}:${lesson.title.trim().toLowerCase()}`;
 assert.ok(!titles.has(titleKey), `Duplicate title ${lesson.title}`);
 titles.add(titleKey);
 assert.ok(subjects.some(subject => subject.id === lesson.subject), lesson.id);
 assert.ok(lesson.level >= 1 && lesson.level <= 4, lesson.id);
 assert.ok(Number.isFinite(lesson.minutes) && lesson.minutes > 0, `${lesson.id} invalid duration`);
 assert.ok(lesson.title.trim() && lesson.objectives.length && lesson.objectives.every(item => item.trim()) && lesson.blocks.length && lesson.quiz.length, lesson.id);
 assert.equal(new Set(lesson.quiz.map(item => item.question.trim())).size, lesson.quiz.length, `${lesson.id} repeated question`);
 for (const question of lesson.quiz) {
  assert.ok(Number.isInteger(question.correct) && question.correct >= 0 && question.correct < question.choices.length, `${lesson.id} invalid answer`);
  assert.ok(question.question.trim() && question.explanation.trim(), `${lesson.id} missing explanation`);
  assert.ok(question.choices.length >= 2 && question.choices.every(choice => choice.trim()), `${lesson.id} missing choice`);
  assert.equal(new Set(question.choices.map(choice => choice.trim())).size, question.choices.length, `${lesson.id} repeated choice`);
 }
 for (const block of lesson.blocks) {
  if (block.type === 'practice') {
   assert.ok(Number.isFinite(block.answer) && Number.isFinite(block.tolerance) && block.tolerance >= 0, `${lesson.id} invalid calculation`);
   const matching = lesson.quiz.find(item => item.question === block.question);
   const key = matching?.choices[matching.correct].trim().match(/^[−-]?\d+(?:[.,]\d+)?(?=\s|$)/)?.[0];
   if (key) {
    const expected = Number(key.replace('−', '-').replace(',', '.'));
    assert.ok(Math.abs(expected - block.answer) <= block.tolerance, `${lesson.id} quiz and practice disagree`);
   }
  }
  if (block.type === 'text') assert.ok(block.title.trim() && block.body.trim(), `${lesson.id} empty explanation`);
  if (block.type === 'example') assert.ok(block.title.trim() && block.steps.length && block.steps.every(step => step.trim()), `${lesson.id} empty example`);
  if (block.type === 'diagram') assert.ok(block.alt.trim() && block.nodes.length && block.nodes.every(node => node.label.trim() && node.detail.trim()), `${lesson.id} incomplete diagram`);
  if (block.type === 'simulation') assert.ok(simulationIds.has(block.id), `${lesson.id} unknown simulation`);
  if (block.type === 'writing') {
   assert.ok(block.question.trim() && block.hint.trim() && block.explanation.trim(), `${lesson.id} incomplete writing practice`);
   assert.ok(block.answers.length > 0 && block.answers.every(answer => answer.trim()), `${lesson.id} missing writing answer`);
  }
 }
 if (!curriculumLessons.includes(lesson)) continue;
 const missing = missingLessonComponents(lesson);
 if (missing.length) findings.push({ id: lesson.id, subject: lesson.subject, missing });
}

console.table(subjects.map(subject => {
 const items = curriculumLessons.filter(lesson => lesson.subject === subject.id);
 const target = lessonTargets[subject.id];
 assert.ok(items.length <= target, `${subject.id} exceeds curriculum target`);
 return {
  fan: subject.title, mavjud: items.length, maqsad: target,
  yetishmaydi: target - items.length,
  reviewed: items.filter(lesson => lesson.review === 'reviewed').length,
  toliq: items.filter(isReadyLesson).length,
  tahrirKerak: findings.filter(item => item.subject === subject.id).length,
 };
}));
console.log(`${lessons.length} ta dars va mashq tuzilishi tekshirildi. ${findings.length} ta asosiy darsni kengaytirish kerak.`);
if (process.argv.includes('--details')) console.log(JSON.stringify(findings, null, 2));
if (process.argv.includes('--review')) assert.ok(lessons.every(lesson => lesson.review === 'reviewed'), 'Mazmuni tekshirilmagan dars yoki mashq bor');
if (process.argv.includes('--milestone')) {
 for (const subject of subjects) {
  const ready = curriculumLessons.filter(lesson => lesson.subject === subject.id && isReadyLesson(lesson)).length;
  assert.ok(ready >= readyLessonMinimum, `${subject.title}: ${ready}/${readyLessonMinimum} ta to‘liq dars`);
 }
}
if (process.argv.includes('--release')) {
 assert.ok(subjects.every(subject => curriculumLessons.filter(lesson => lesson.subject === subject.id).length === lessonTargets[subject.id]), 'Fanlar bo‘yicha dars maqsadlari bajarilishi kerak');
 assert.equal(findings.length, 0, 'Dars sifati talablari bajarilmagan');
 assert.ok(curriculumLessons.every(lesson => lesson.review === 'reviewed'), 'Darslar tekshirilishi kerak');
}
