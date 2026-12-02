import { database,loadProfile } from './profile';
import { getProgress } from './progress';
import { studyTotals } from './activity';
import { listLibrary } from './library';
const tables=['local_profile','quiz_attempts','study_activity','lesson_library'] as const;
type Row=Record<string,unknown>;
const columns=[['id','first_name','last_name'],['id','lesson_id','subject_id','correct','total','created_at'],['lesson_id','subject_id','seconds','last_opened'],['lesson_id','bookmarked','note']] as const;
async function prepare(){await loadProfile();await getProgress();await studyTotals();await listLibrary();return database()}
export async function exportBackup(){
 const db=await prepare();
 const data:Record<string,Row[]>={};
 await db.withExclusiveTransactionAsync(async tx=>{for(const t of tables)data[t]=await tx.getAllAsync<Row>('SELECT * FROM '+t)});
 const raw=JSON.stringify({format:'ilmizlab',version:1,exportedAt:Date.now(),data});
 validateBackup(raw);
 return raw;
}
const str=(v:unknown,max=10000):v is string=>typeof v==='string'&&v.length<=max;
const int=(v:unknown,min=0):v is number=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=min;
function valid(i:number,r:Row){
 if(i===0)return r.id===1&&str(r.first_name,80)&&!!r.first_name.trim()&&str(r.last_name,80);
 if(!str(r.lesson_id,200)||!r.lesson_id)return false;
 if(i===3)return (r.bookmarked===0||r.bookmarked===1)&&str(r.note);
 if(!str(r.subject_id,50)||!['it','auto','ecu','physics','math','english'].includes(r.subject_id))return false;
 if(i===1)return int(r.id,1)&&int(r.correct)&&int(r.total,1)&&r.correct<=r.total&&int(r.created_at);
 return int(r.seconds)&&int(r.last_opened);
}
export function validateBackup(raw:string):Record<string,Row[]>{
 if(raw.length>10000000)throw new Error('Fayl juda katta');
 let b;
 try{b=JSON.parse(raw)}catch{throw new Error('Backup fayli yaroqli JSON emas');}
 if(b?.format!=='ilmizlab'||b.version!==1||!b.data)throw new Error('Backup formati mos emas');
 for(let i=0;i<tables.length;i++){
 const rows=b.data[tables[i]];
 if(!Array.isArray(rows)||rows.length>100000||!rows.every(r=>r&&typeof r==='object'&&valid(i,r)))throw new Error('Backup ma’lumotlari noto‘g‘ri');
 const primaryKey=columns[i][0];
 if(new Set(rows.map(row=>row[primaryKey])).size!==rows.length)throw new Error('Backup faylida takrorlangan yozuvlar bor');
 }
 if(b.data.local_profile.length!==1)throw new Error('Profil topilmadi');
 return b.data;
}
export async function restoreBackup(raw:string){
 const data=validateBackup(raw),db=await prepare();
 await db.withExclusiveTransactionAsync(async tx=>{
 for(let i=0;i<tables.length;i++){
 const t=tables[i],cols=columns[i];
 await tx.runAsync('DELETE FROM '+t);
 for(const row of data[t])await tx.runAsync('INSERT INTO '+t+' ('+cols.join(',')+') VALUES ('+cols.map(()=>'?').join(',')+')',...cols.map(c=>row[c] as string|number));
 }
 });
}
