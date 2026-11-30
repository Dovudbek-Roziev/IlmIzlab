import { database } from './profile';
async function storage(){
 const db=await database();
 await db.execAsync('CREATE TABLE IF NOT EXISTS study_activity (lesson_id TEXT PRIMARY KEY, subject_id TEXT NOT NULL, seconds INTEGER NOT NULL DEFAULT 0, last_opened INTEGER NOT NULL)');
 return db;
}
export async function recordActivity(lessonId:string,subjectId:string,seconds:number){
 await (await storage()).runAsync('INSERT INTO study_activity (lesson_id,subject_id,seconds,last_opened) VALUES (?,?,?,?) ON CONFLICT(lesson_id) DO UPDATE SET seconds=seconds+excluded.seconds,last_opened=excluded.last_opened',lessonId,subjectId,Math.max(0,Math.floor(seconds)),Date.now());
}
export async function lastLesson(){
 return (await storage()).getFirstAsync<{lessonId:string}>('SELECT lesson_id AS lessonId FROM study_activity ORDER BY last_opened DESC LIMIT 1');
}
export async function studyTotals(){
 return (await storage()).getAllAsync<{subjectId:string;seconds:number}>('SELECT subject_id AS subjectId,SUM(seconds) AS seconds FROM study_activity GROUP BY subject_id');
}
