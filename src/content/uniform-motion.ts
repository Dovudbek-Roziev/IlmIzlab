import type { Lesson } from './model';

export const uniformMotion: Lesson = {
 id: 'physics-first30-5', subject: 'physics', level: 1, module: 'Fizika asoslari',
 title: 'Tekis harakat', minutes: 18, review: 'reviewed',
 objectives: ['Tekis to‘g‘ri chiziqli harakatni tanish', 'Yo‘l, tezlik va vaqtni hisoblash', 'Yo‘l–vaqt grafigini izohlash'],
 blocks: [
  {type:'text', title:'Oldindan bilish kerak', body:'Masofani metrda, vaqtni sekundda ifodalash va oddiy ko‘paytirish hamda bo‘lishni bilish.'},
  {type:'text', title:'Qachon harakat tekis bo‘ladi?', body:'Jism to‘g‘ri chiziq bo‘ylab bir yo‘nalishda o‘zgarmas tezlik bilan yursa, teng vaqt oralig‘ida teng yo‘l bosadi. Masalan, aravacha har sekundda 3 metr yursa, birinchi sekundda ham, keyingi sekundda ham 3 metr yo‘l bosadi. Har sekunddagi yo‘l 2, 3, 4 metr bo‘lib o‘zgarsa, harakat tekis emas.'},
  {type:'glossary', terms:[{uz:'Bosib o‘tilgan yo‘l',ru:'Путь',en:'Distance travelled'},{uz:'Tezlik',ru:'Скорость',en:'Speed'},{uz:'Vaqt',ru:'Время',en:'Time'}]},
  {type:'formula', expression:'s = v × t', explanation:'s — yo‘l (m), v — o‘zgarmas tezlik (m/s), t — o‘tgan vaqt (s). Tezlikni topish uchun v = s / t (t > 0), vaqtni topish uchun t = s / v (v > 0).'},
  {type:'diagram', title:'Yo‘l–vaqt grafigini qurish', alt:'Aravacha 0 sekundda 0 metr, 1 sekundda 3 metr, 2 sekundda 6 metr va 3 sekundda 9 metr yo‘l bosadi.', caption:'Gorizontal o‘qqa vaqtni, vertikal o‘qqa yo‘lni yozing. Nuqtalarni tutashtirsangiz, to‘g‘ri chiziq chiqadi. Chiziq qancha tik bo‘lsa, tezlik shuncha katta.', nodes:[{label:'0 s → 0 m',detail:'Vaqt sanog‘i boshlanadi.'},{label:'1 s → 3 m',detail:'Birinchi sekundda 3 m qo‘shildi.'},{label:'2 s → 6 m',detail:'Yana 3 m qo‘shildi.'},{label:'3 s → 9 m',detail:'Har sekundda bir xil o‘sish.'}]},
  {type:'example', title:'Birlikni almashtirib hisoblash', steps:['Velosipedchi 18 km/soat tezlikda tekis harakatlanadi. 12 sekundda qancha yo‘l bosadi?', '18 km/soat = 18 000 m / 3 600 s = 5 m/s.', 's = 5 × 12 = 60 m.']},
  {type:'simulation', id:'motion'},
  {type:'practice', title:'Laboratoriya natijasini solishtiring', question:'Tezlikni 4 m/s, vaqtni 3 s qilib qo‘ying. Vaqtni 6 s ga oshirsangiz, yangi yo‘l necha metr bo‘ladi?', unit:'m', answer:24, tolerance:0.001, hint:'Tezlik o‘zgarmaydi. Formulada 4 ni 6 ga ko‘paytiring.', explanation:'3 s da 12 m, 6 s da 24 m bosiladi. Vaqt ikki baravar oshganda yo‘l ham ikki baravar oshdi.'},
  {type:'practice', title:'Tezlikni toping', question:'Aravacha 7 sekundda 28 metr yo‘l bosdi. Harakat tekis bo‘lsa, tezligi qancha?', unit:'m/s', answer:4, tolerance:0.001, hint:'Yo‘lni vaqtga bo‘ling.', explanation:'v = 28 / 7 = 4 m/s.'},
 ],
 quiz: [
  {question:'Tekis to‘g‘ri chiziqli harakatda har bir sekunddagi yo‘l qanday?', choices:['Bir xil','Har sekund ortadi','Har sekund kamayadi'], correct:0, explanation:'O‘zgarmas tezlikda teng vaqt oralig‘ida teng yo‘l bosiladi.'},
  {question:'5 m/s tezlikda 8 s davomida qancha yo‘l bosiladi?', choices:['13 m','40 m','1.6 m'], correct:1, explanation:'s = 5 × 8 = 40 m.'},
  {question:'60 m yo‘l 12 s da bosildi. Tezlik qancha?', choices:['72 m/s','0.2 m/s','5 m/s'], correct:2, explanation:'v = 60 / 12 = 5 m/s.'},
  {question:'36 m yo‘lni 6 m/s tezlikda bosish uchun necha sekund kerak?', choices:['6 s','30 s','216 s'], correct:0, explanation:'t = 36 / 6 = 6 s.'},
  {question:'36 km/soat necha m/s?', choices:['36 m/s','10 m/s','3.6 m/s'], correct:1, explanation:'36 000 m / 3 600 s = 10 m/s.'},
  {question:'Vaqt bir xil bo‘lsa, tezlik uch baravar oshganda yo‘l qanday o‘zgaradi?', choices:['O‘zgarmaydi','Uch baravar kamayadi','Uch baravar oshadi'], correct:2, explanation:'s = v × t formulada vaqt o‘zgarmasa, yo‘l tezlikka to‘g‘ri proporsional.'},
  {question:'Yo‘l–vaqt grafigida ikki to‘g‘ri chiziqdan qaysi biri katta tezlikni bildiradi?', choices:['Tikrog‘i','Yotiqrog‘i','Faqat vaqt o‘qini kesgani'], correct:0, explanation:'Tikroq chiziqda bir xil vaqt ichida yo‘l ko‘proq ortadi.'},
  {question:'Aravacha ketma-ket uch sekundda 2 m, 2 m va 4 m yo‘l bosdi. Harakat qanday?', choices:['Tekis, chunki vaqt oraliqlari teng','Tekis emas, chunki yo‘l oraliqlari farq qiladi','Tekis, chunki yo‘l hech qachon nol bo‘lmagan'], correct:1, explanation:'Teng vaqt oraliqlarida bosilgan yo‘l bir xil bo‘lishi kerak.'},
  {question:'Yo‘l–vaqt grafigida gorizontal kesma nimani bildiradi?', choices:['Tezlik ortmoqda','Vaqt to‘xtagan','Bosilgan yo‘l ortmayapti'], correct:2, explanation:'Vaqt o‘tadi, ammo yo‘l o‘zgarmaydi. Jism shu oraliqda tinch turadi.'},
  {question:'Jism 24 m yo‘l bosdi. Vaqt berilmasa, uning tezligini aniqlash mumkinmi?', choices:['Yo‘q, vaqt ham kerak','Ha, 24 m/s','Ha, 1 m/s'], correct:0, explanation:'v = s / t. Bitta yo‘l qiymatiga turli vaqt va tezlik juftliklari mos kelishi mumkin.'},
 ],
};
