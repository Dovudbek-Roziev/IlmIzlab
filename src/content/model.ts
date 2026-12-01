import type { SubjectId } from '../design/tokens';
export type Block =
 | {type:'text'; title:string; body:string}
 | {type:'formula'; expression:string; explanation:string}
 | {type:'example'; title:string; steps:string[]}
 | {type:'glossary'; terms:{uz:string;ru:string;en:string}[]}
 | {type:'code'; language:string; code:string}
 | {type:'diagram';title:string;alt:string;caption:string;nodes:{label:string;detail:string;link?:string}[]}
 | {type:'practice';title:string;question:string;unit:string;answer:number;tolerance:number;hint:string;explanation:string}
 | {type:'writing';title:string;question:string;answers:string[];hint:string;explanation:string}
 | {type:'simulation'; id:'ohm'|'computer'|'meter'|'motion'};
export type Lesson = {id:string;subject:SubjectId;level:1|2|3|4;module:string;title:string;minutes:number;objectives:string[];blocks:Block[];quiz:{question:string;choices:string[];correct:number;explanation:string}[];review:'draft'|'reviewed'};
