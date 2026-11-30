import type { Lesson } from './model';
export const lessons: Lesson[] = [{
 id:'auto-ohm-01',subject:'auto',level:1,module:'Elektr asoslari',title:'Om qonuni',minutes:15,review:'draft',
 objectives:['Kuchlanish, tok va qarshilikni farqlash','Om qonuni bilan tokni hisoblash'],
 blocks:[
 {type:'text',title:'Elektr zanjiri',body:'Kuchlanish elektr zaryadlarini harakatga keltiruvchi potensiallar farqidir. Tok — vaqt birligida o‘tgan zaryad. Qarshilik tokka qarshilik ko‘rsatadi.'},
 {type:'glossary',terms:[{uz:'Kuchlanish',ru:'Напряжение',en:'Voltage'},{uz:'Tok kuchi',ru:'Сила тока',en:'Current'},{uz:'Qarshilik',ru:'Сопротивление',en:'Resistance'}]},
 {type:'formula',expression:'I = U / R',explanation:'I — amper (A), U — volt (V), R — om (Ω). Formula ideal rezistiv zanjir uchun.'},
 {type:'example',title:'12 V va 6 Ω',steps:['U = 12 V, R = 6 Ω','I = 12 / 6','I = 2 A']},
 {type:'simulation',id:'ohm'},
 {type:'text',title:'Xavfsizlik',body:'Bu virtual model. Haqiqiy avtomobil akkumulyatorida qisqa tutashuv xavfli. Amaliy ishni malakali ustoz nazoratida bajaring.'}
 ],
 quiz:[{question:'12 V va 4 Ω bo‘lsa, tok qancha?',choices:['48 A','3 A','0.33 A'],correct:1,explanation:'I = 12 / 4 = 3 A.'},{question:'Kuchlanish o‘zgarmasa, qarshilik ikki baravar oshganda tok nima qiladi?',choices:['Ikki baravar kamayadi','Ikki baravar oshadi','O‘zgarmaydi'],correct:0,explanation:'I = U / R, shuning uchun tok qarshilikka teskari proporsional.'}]
}];
