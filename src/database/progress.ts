import { database } from './profile';
async function storage(){
 const db=await database();
 await db.execAsync('CREATE TABLE IF NOT EXISTS quiz_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT, lesson_id TEXT NOT NULL, subject_id TEXT NOT NULL, correct INTEGER NOT NULL, total INTEGER NOT NULL, created_at INTEGER NOT NULL)');
 return db;
}
export async function saveAttempt(lessonId:string,subjectId:string,correct:number,total:number){
 if(!Number.isInteger(correct)||!Number.isInteger(total)||total<1||correct<0||correct>total)throw new Error('Natija noto‘g‘ri');
 await (await storage()).runAsync('INSERT INTO quiz_attempts (lesson_id,subject_id,correct,total,created_at) VALUES (?,?,?,?,?)',lessonId,subjectId,correct,total,Date.now());
}
export async function getProgress(){
 return (await storage()).getAllAsync<{lessonId:string;subjectId:string;best:number;attempts:number}>('SELECT lesson_id AS lessonId, subject_id AS subjectId, MAX(100.0*correct/total) AS best, COUNT(*) AS attempts FROM quiz_attempts GROUP BY lesson_id,subject_id');
}

export async function getHistory(){return (await storage()).getAllAsync<{id:number;lessonId:string;correct:number;total:number;createdAt:number}>('SELECT id,lesson_id AS lessonId,correct,total,created_at AS createdAt FROM quiz_attempts ORDER BY created_at DESC,id DESC LIMIT 200');}
