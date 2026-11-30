import { database } from './profile';
async function storage(){
 const db=await database();
 await db.execAsync("CREATE TABLE IF NOT EXISTS lesson_library (lesson_id TEXT PRIMARY KEY, bookmarked INTEGER NOT NULL DEFAULT 0, note TEXT NOT NULL DEFAULT '')");
 return db;
}
export async function getLessonLibrary(id:string){
 return (await storage()).getFirstAsync<{bookmarked:number;note:string}>('SELECT bookmarked,note FROM lesson_library WHERE lesson_id=?',id);
}
export async function setBookmark(id:string,value:boolean){
 await (await storage()).runAsync('INSERT INTO lesson_library(lesson_id,bookmarked) VALUES (?,?) ON CONFLICT(lesson_id) DO UPDATE SET bookmarked=excluded.bookmarked',id,value?1:0);
}
export async function saveNote(id:string,note:string){
 await (await storage()).runAsync('INSERT INTO lesson_library(lesson_id,note) VALUES (?,?) ON CONFLICT(lesson_id) DO UPDATE SET note=excluded.note',id,note.slice(0,10000));
}
export async function listLibrary(){
 return (await storage()).getAllAsync<{lessonId:string;bookmarked:number;note:string}>("SELECT lesson_id AS lessonId,bookmarked,note FROM lesson_library WHERE bookmarked=1 OR length(trim(note))>0");
}
