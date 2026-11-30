import type { SubjectId } from '../design/tokens';
export const roadmap:Record<SubjectId,readonly (readonly string[])[]>={
 it:[['Kompyuter asoslari','Terminal va Git','HTML va CSS','JavaScript'],['TypeScript','React','Mobil dasturlash','Node.js va API','SQL'],['Algoritmlar','Tarmoqlar','Xavfsizlik va testlash','System Design va DevOps'],['Mustaqil Fullstack loyiha']],
 auto:[['Elektr kattaliklari','Multimetr va xavfsizlik'],['Akkumulyator','Generator va starter','Sug‘urta va rele','Elektr sxemalari'],['Datchiklar va aktuatorlar','CAN va LIN','Diagnostika'],['Virtual nosozlik diagnostikasi']],
 ecu:[['Dvigatel asoslari','ECU va OBD','Binary va HEX'],['Read-only diagnostika','Log tahlili','Kalibrovka asoslari'],['Virtual yoqilg‘i va ignition xaritalari','Chegaralar va checksum'],['Virtual kalibrovka tahlili']],
 physics:[['O‘lchov birliklari','Vektorlar','Harakat'],['Kuch va energiya','Impuls','Suyuqliklar va issiqlik'],['Elektr va magnetizm','To‘lqinlar va optika','Zamonaviy fizika'],['Virtual tajriba va model']],
 math:[['Arifmetika','Kasrlar va foizlar','O‘lchov birliklari'],['Algebra va tenglamalar','Geometriya','Funksiyalar'],['Trigonometriya','Ehtimollik va statistika','Analiz va chiziqli algebra'],['Muhandislik hisoblash loyihasi']],
 english:[['A1: Asosiy so‘zlar','Sodda gaplar','Talaffuz'],['A2: Kundalik suhbat','Grammatika','Tinglab tushunish'],['B1: Texnik ingliz tili','Matn va suhbat'],['B2: Texnik yozuv va taqdimot']]
};
