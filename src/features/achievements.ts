import { lessons } from '../content/lessons';
import type { getProgress } from '../database/progress';
export function achievements(rows:Awaited<ReturnType<typeof getProgress>>){
 const known=rows.filter(r=>lessons.some(l=>l.id===r.lessonId&&l.subject===r.subjectId));
 const xp=known.reduce((sum,r)=>sum+Math.round(Math.max(0,Math.min(100,r.best))),0);
 const level=Math.floor(xp/500)+1;
 const medals=[
 {id:'first',title:'Birinchi qadam',description:'Birinchi testni yakunlang',earned:known.length>=1},
 {id:'perfect',title:'A’lo natija',description:'Bir testdan 100% oling',earned:known.some(r=>r.best===100)},
 {id:'five',title:'Izlanuvchi',description:'5 ta turli dars testidan kamida 80% oling',earned:known.filter(r=>r.best>=80).length>=5},
 {id:'six',title:'Keng dunyoqarash',description:'6 ta fandan kamida bitta testda 80% oling',earned:new Set(known.filter(r=>r.best>=80).map(r=>r.subjectId)).size>=6}
 ];
 return {xp,level,levelXP:xp%500,nextLevelXP:500,medals};
}
