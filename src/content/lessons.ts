import type { Lesson } from './model';
import { foundationLessons } from './foundation';
import { computerLesson } from './computer';
import { meterLesson } from './meter';
import { batchA } from './batch-a';
import { autoPowerLessons } from './auto-power';
import { ecuDiagnostics } from './ecu-diagnostics';
import { batchB } from './batch-b';
import { itFirst30 } from './first30-it';
import { autoFirst30 } from './first30-auto';
import { ecuFirst30 } from './first30-ecu';
import { physicsFirst30 } from './first30-physics';
import { mathFirst30 } from './first30-math';
import { englishFirst30 } from './first30-english';
import { itNext } from './it-next';
export const lessons: Lesson[] = [...itNext, ...itFirst30,...autoFirst30,...ecuFirst30,...physicsFirst30,...mathFirst30,...englishFirst30, ...batchB, ...ecuDiagnostics, ...autoPowerLessons, ...batchA, meterLesson, computerLesson, ...foundationLessons.filter(l=>l.id!==computerLesson.id), {
 id:'auto-ohm-01',subject:'auto',level:1,module:'Elektr asoslari',title:'Om qonuni',minutes:15,review:'draft',
 objectives:['Kuchlanish, tok va qarshilikni farqlash','Om qonuni bilan tokni hisoblash'],
 blocks:[
 {type:'text',title:'Elektr zanjiri',body:'Kuchlanish elektr zaryadlarini harakatga keltiruvchi potensiallar farqidir. Tok — vaqt birligida o‘tgan zaryad. Qarshilik tokka qarshilik ko‘rsatadi.'},
 {type:'diagram',title:'Elektr kattaliklari orasidagi bog‘lanish',alt:'Kuchlanish va qarshilik tok kuchini belgilaydi',caption:'Bu sababiy bog‘lanish modeli, elektr ulanish sxemasi emas. Qarshilik o‘zgarmasa kuchlanish oshishi bilan tok oshadi.',nodes:[{label:'U — Kuchlanish',detail:'Potensiallar farqi, volt (V)'},{label:'R — Qarshilik',detail:'Tokni cheklovchi kattalik, om (Ω)',link:'U va R birgalikda hisobga olinadi'},{label:'I — Tok kuchi',detail:'I = U / R, amper (A)',link:'Om qonuni'}]},
 {type:'glossary',terms:[{uz:'Kuchlanish',ru:'Напряжение',en:'Voltage'},{uz:'Tok kuchi',ru:'Сила тока',en:'Current'},{uz:'Qarshilik',ru:'Сопротивление',en:'Resistance'}]},
 {type:'formula',expression:'I = U / R',explanation:'I — amper (A), U — volt (V), R — om (Ω). Formula ideal rezistiv zanjir uchun.'},
 {type:'example',title:'12 V va 6 Ω',steps:['U = 12 V, R = 6 Ω','I = 12 / 6','I = 2 A']},
 {type:'simulation',id:'ohm'},
 {type:'practice',title:'Mustaqil mashq 1',question:'Ideal zanjirda U = 12 V va R = 8 Ω. Tok kuchini hisoblang.',unit:'A',answer:1.5,tolerance:0.001,hint:'I = U / R. 12 ni 8 ga bo‘ling.',explanation:'I = 12 / 8 = 1.5 A.'},
 {type:'practice',title:'Mustaqil mashq 2',question:'U = 12 V va I = 3 A. Qarshilikni toping.',unit:'Ω',answer:4,tolerance:0.001,hint:'Om qonunidan R = U / I.',explanation:'R = 12 / 3 = 4 Ω.'},
 {type:'text',title:'Xavfsizlik',body:'Bu virtual model. Haqiqiy avtomobil akkumulyatorida qisqa tutashuv xavfli. Amaliy ishni malakali ustoz nazoratida bajaring.'}
 ],
 quiz:[{question:'12 V va 4 Ω bo‘lsa, tok qancha?',choices:['48 A','3 A','0.33 A'],correct:1,explanation:'I = 12 / 4 = 3 A.'},{question:'Kuchlanish o‘zgarmasa, qarshilik ikki baravar oshganda tok nima qiladi?',choices:['Ikki baravar kamayadi','Ikki baravar oshadi','O‘zgarmaydi'],correct:0,explanation:'I = U / R, shuning uchun tok qarshilikka teskari proporsional.'}]
}];
