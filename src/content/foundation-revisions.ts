import type { Lesson } from './model';

export const foundationRevisions: Lesson[] = [
 {
  id:'physics-batch-b-2', subject:'physics', level:1, module:'Mexanika', title:'Mexanik ish', minutes:20, review:'reviewed',
  objectives:['Kuch va siljish yo‘nalishini solishtirish','Ishning ishorasi va birligini aniqlash','Kuch siljish bo‘ylab ta’sir qilganda ishni hisoblash'],
  blocks:[
   {type:'text',title:'Oldingi bilimlar',body:'Kuch, siljish va ularning yo‘nalishlarini eslang. Bu darsda kuch o‘zgarmas deb olinadi.'},
   {type:'text',title:'Yo‘nalish ham ahamiyatli',body:'Kuch siljish bo‘ylab ta’sir qilsa uning ishi W = Fs. Teskari yo‘nalgan kuchning ishi manfiy, siljishga tik kuchning ishi nol. Umumiy holatda W = Fs cos θ, bunda θ kuch bilan siljish orasidagi burchak. Ish joulda o‘lchanadi. 1 J = 1 N·m.'},
   {type:'glossary',terms:[{uz:'Mexanik ish',ru:'Механическая работа',en:'Mechanical work'}]},
   {type:'diagram',title:'Ishning ishorasini tanlang',alt:'Siljish bo‘ylab kuch musbat, siljishga qarshi kuch manfiy, tik kuch nol ish bajaradi.',caption:'Har bir kuchning ishini uning yo‘nalishiga qarab alohida hisoblang.',nodes:[{label:'Bo‘ylab',detail:'θ = 0°, W = Fs.'},{label:'Qarshi',detail:'θ = 180°, W = −Fs.'},{label:'Tik',detail:'θ = 90°, W = 0.'}]},
   {type:'example',title:'Aravachaga ikkita kuch ta’siri',steps:['Aravacha 4 m oldinga siljiydi. Tortish kuchi 5 N oldinga, ishqalanish 2 N orqaga yo‘nalgan.','Tortish kuchi 5 × 4 = 20 J ish bajaradi.','Ishqalanishning ishi −2 × 4 = −8 J. Jami ish 20 − 8 = 12 J.']},
   {type:'practice',title:'Ishni hisoblang',question:'6 N kuch siljish yo‘nalishida ta’sir qiladi. Jism 3 m siljisa, kuchning ishi qancha?',unit:'J',answer:18,tolerance:0.001,hint:'Kuch va siljishni ko‘paytiring.',explanation:'6 × 3 = 18 J. Yo‘nalishlar bir xil bo‘lgani uchun ish musbat.'},
   {type:'text',title:'Mustaqil topshiriq',body:'Bir xil 4 N kuch uchun jism 2 m siljiydi deb oling. Kuch avval siljish bo‘ylab, keyin unga qarshi va tik yo‘nalganida ishni toping. Natijalarni 8 J, −8 J va 0 J bilan tekshiring.'},
  ],
  quiz:[
   {question:'Mexanik ish birligi qaysi?',choices:['J','N','W'],correct:0,explanation:'Mexanik ish joulda o‘lchanadi.'},
   {question:'8 N kuch siljish bo‘ylab 2 m ta’sir qilsa ishi qancha?',choices:['10 J','16 J','4 J'],correct:1,explanation:'W = 8 × 2 = 16 J.'},
   {question:'Bir xil miqdordagi kuch siljishga qarshi bo‘lsa ish ishorasi qanday?',choices:['Musbat','Har doim nol','Manfiy'],correct:2,explanation:'Qarama-qarshi yo‘nalishdagi kuch uchun cos 180° = −1.'},
   {question:'Kuch siljishga tik bo‘lsa, uning ishi qancha?',choices:['0 J','Fs','−Fs'],correct:0,explanation:'Siljish yo‘nalishidagi kuch komponenti nol.'},
   {question:'Jism siljimasa, o‘zgarmas kuch bajargan mexanik ish qancha?',choices:['Kuch miqdoriga teng','0 J','Har doim 1 J'],correct:1,explanation:'Siljish nolga teng.'},
   {question:'10 J va −3 J ishlar yig‘indisi qancha?',choices:['13 J','−7 J','7 J'],correct:2,explanation:'Ishlar ishorasi bilan qo‘shiladi.'},
   {question:'W = Fs cos θ da θ nimani bildiradi?',choices:['Kuch va siljish orasidagi burchakni','Kuch va massa orasidagi burchakni','Ikki vaqt orasidagi farqni'],correct:0,explanation:'Burchak kuchning siljish yo‘nalishidagi qismini aniqlaydi.'},
   {question:'4 N o‘zgarmas kuch 2 m siljishga qarshi yo‘nalgan. Ish qancha?',choices:['8 J','−8 J','0 J'],correct:1,explanation:'Qarama-qarshi kuch uchun W = −4 × 2 = −8 J.'},
   {question:'Bir xil yo‘nalish va kuchda siljish uch baravar bo‘lsa ish qanday o‘zgaradi?',choices:['To‘qqiz baravar oshadi','O‘zgarmaydi','Uch baravar oshadi'],correct:2,explanation:'Ish siljishga chiziqli bog‘langan.'},
   {question:'10 N kuch siljish bilan 60° burchak hosil qiladi. Siljish 2 m. cos 60° = 0.5 bo‘lsa ish qancha?',choices:['10 J','20 J','−10 J'],correct:0,explanation:'10 × 2 × 0.5 = 10 J.'},
  ],
 },
 {
  id:'ecu-batch-b-1', subject:'ecu', level:1, module:'Diagnostika asoslari', title:'Namuna olish', minutes:20, review:'reviewed',
  objectives:['Namuna olish tezligi va intervalini bog‘lash','Kuzatuv oynasini birinchi va oxirgi belgi oralig‘idan farqlash','Log tezligini hisoblash'],
  blocks:[
   {type:'text',title:'Oldingi bilimlar',body:'Sekund, millisekund va o‘zaro teskari sonlarni eslang. Bu darsda faqat to‘qima, o‘qish uchun mo‘ljallangan log ishlatiladi.'},
   {type:'text',title:'Vaqtni qayerdan hisoblaymiz?',body:'Har 0.2 s da bitta namuna olinadigan teng oraliqli yozuvning tezligi 1/0.2 = 5 Hz. To‘liq 4 s kuzatuv oynasida 20 ta namuna sanalsa, kuzatilgan tezlik 20/4 = 5 namuna/s. Lekin 20 ta namunaning faqat birinchi va oxirgi vaqt belgilarini ayirsak, ularning orasida 19 ta interval bo‘ladi.'},
   {type:'glossary',terms:[{uz:'Namuna olish tezligi',ru:'Частота дискретизации',en:'Sampling rate'}]},
   {type:'diagram',title:'Belgi soni va interval soni',alt:'0, 0.2 va 0.4 sekundda uchta namuna bor. Ular orasida ikkita interval.',caption:'Vaqtni birinchi va oxirgi belgidan topsangiz, intervallar sonidan foydalaning.',nodes:[{label:'Belgilar',detail:'0 s → 0.2 s → 0.4 s.'},{label:'Intervallar',detail:'2 ta, har biri 0.2 s.'},{label:'Tezlik',detail:'2 / 0.4 = 5 Hz.'}]},
   {type:'example',title:'Ikki hisobni taqqoslang',steps:['10 s kuzatuv oynasida 50 ta namuna qayd etildi. Tezlik 50/10 = 5 namuna/s.','Alohida yozuvda 11 ta namunaning birinchi va oxirgi belgilari orasida 2 s o‘tdi. Bu 10 ta interval.','Ikkinchi usulda 10/2 = 5 Hz. Har ikki hisobda vaqtning qayerdan olingani ko‘rsatiladi.']},
   {type:'practice',title:'Intervaldan tezlikni toping',question:'Teng interval 0.25 s bo‘lsa, namuna olish tezligi qancha?',unit:'Hz',answer:4,tolerance:0.001,hint:'1 ni intervalga bo‘ling.',explanation:'1/0.25 = 4 Hz.'},
   {type:'text',title:'Mustaqil topshiriq',body:'0, 100, 200 va 300 ms belgilarini yozing. Uchta interval borligini belgilang. 300 ms = 0.3 s qilib, tezlikni hisoblang. 3/0.3 = 10 Hz chiqadi.'},
  ],
  quiz:[
   {question:'Teng interval T bo‘lsa namuna olish tezligi nima?',choices:['1/T','T²','T'],correct:0,explanation:'Tezlik bir sekundga nechta interval to‘g‘ri kelishini bildiradi.'},
   {question:'5 s to‘liq kuzatuv oynasida 30 namuna qayd etildi. Tezlik qancha?',choices:['5 Hz','6 Hz','150 Hz'],correct:1,explanation:'30/5 = 6 namuna/s.'},
   {question:'Ketma-ket 20 ta namunaning birinchi va oxirgi belgisi orasida nechta interval bor?',choices:['20','21','19'],correct:2,explanation:'Qo‘shni belgilar orasidagi intervallar soni N − 1.'},
   {question:'100 ms necha sekund?',choices:['0.1 s','1 s','10 s'],correct:0,explanation:'1000 ms = 1 s.'},
   {question:'Interval 0.5 s bo‘lsa tezlik qancha?',choices:['0.5 Hz','2 Hz','5 Hz'],correct:1,explanation:'1/0.5 = 2 Hz.'},
   {question:'Bir interval juda katta chiqsa avval nimani tekshirasiz?',choices:['Fayl rangini','Jadval sarlavhasini','Vaqt belgisi va namuna yo‘qolganini'],correct:2,explanation:'Katta oraliq yozuvdagi uzilish sababli ham bo‘lishi mumkin.'},
   {question:'0, 100, 200, 300 ms belgilarida nechta qo‘shni interval bor?',choices:['3','4','5'],correct:0,explanation:'To‘rtta vaqt belgisi uchta interval beradi.'},
   {question:'11 namuna birinchi belgidan oxirgisigacha 2 s orasida yozildi. O‘rtacha tezlik qancha?',choices:['5.5 Hz','5 Hz','22 Hz'],correct:1,explanation:'(11 − 1)/2 = 5 Hz.'},
   {question:'Namuna tezligi nimaga ta’sir qiladi?',choices:['Fayl nomiga','Faqat signal birligiga','Qancha vaqt tafsilotini kuzatish mumkinligiga'],correct:2,explanation:'Kamyob namuna tez o‘zgarishlarni o‘tkazib yuborishi mumkin.'},
   {question:'Hisobotdagi vaqtga qanday izoh yozish kerak?',choices:['To‘liq kuzatuv oynasi yoki ikki belgi ayirmasi ekanini','Faqat sekund raqamini','Vaqt qanday olinganini ko‘rsatmaslik kerak'],correct:0,explanation:'Hisobni qaytarish uchun vaqt chegarasi ma’lum bo‘lishi kerak.'},
  ],
 },
];
