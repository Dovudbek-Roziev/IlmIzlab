import type { Lesson } from './model';

export const englishCommunication: Lesson[] = [
 {
  id:'english-asking-for-help', subject:'english', level:1, module:'A1 muloqot',
  title:'Tushunmaganda yordam so‘rash', minutes:20, review:'reviewed',
  objectives:['Takrorlash va sekinroq gapirishni so‘rash','So‘zning ma’nosi va yozilishini so‘rash','Tushunmaganini muloyim ifodalash'],
  blocks:[
   {type:'text',title:'Oldingi bilimlar',body:'You olmoshi, please — iltimos va thank you — rahmat iboralarini bilish foydali. Darsdagi tayyor iboralarni vaziyat bilan birga yodlang.'},
   {type:'text',title:'Tushunmaganini aytish',body:'Sorry, I don’t understand. — Kechirasiz, tushunmayapman. Could you repeat that, please? — Iltimos, aytganingizni takrorlay olasizmi? Could you speak more slowly, please? — Iltimos, sekinroq gapira olasizmi? Could you bu savollarda muloyim iltimosni bildiradi. So‘zlovchining o‘zini o‘zgartirishni emas, gapirish usulini so‘rayapsiz.'},
   {type:'text',title:'Ma’no va yozilish',body:'What does “book” mean? — “Book” nimani anglatadi? How do you spell “book”? — “Book” qanday harflanadi? B-O-O-K. Birinchi savol ma’noni, ikkinchisi harflarni so‘raydi. Could you write it down, please? — Iltimos, uni yozib bera olasizmi?'},
   {type:'diagram',title:'Qaysi yordam kerak?',alt:'Eshitilmagan gap uchun repeat, juda tez nutq uchun more slowly, noma’lum so‘z uchun mean, yozilish uchun spell.',caption:'Iltimosni sizga ayni paytda kerak bo‘lgan yordamga qarab tanlang.',nodes:[{label:'Gapni eshitmadim',detail:'Could you repeat that, please?'},{label:'So‘z ma’nosini bilmayman',detail:'What does this word mean?'},{label:'Harflarni bilmoqchiman',detail:'How do you spell it?'}]},
   {type:'example',title:'Darsdagi suhbat',steps:['Teacher: Open your workbook.','Learner: Sorry, what does “workbook” mean?','Teacher: A book with exercises.','Learner: Thank you. Could you write it down, please?','O‘quvchi avval so‘zning ma’nosini, keyin yozilishini so‘radi.']},
   {type:'writing',title:'Iltimos tuzing',question:'“Iltimos, buni takrorlay olasizmi?” gapini Could you bilan boshlang. repeat that va please so‘zlarini ishlating.',answers:['Could you repeat that, please?','Could you please repeat that?'],hint:'Could you + repeat that + please. Please oldinda bo‘lishi ham mumkin.',explanation:'Could you repeat that, please? yoki Could you please repeat that? Ikkalasi ham muloyim iltimos.'},
   {type:'text',title:'Mustaqil topshiriq',body:'Uchta vaziyatni ovoz chiqarib ijro eting. Birinchisida suhbatdoshingiz juda tez gapiryapti. Ikkinchisida bir so‘zning ma’nosini bilmaysiz. Uchinchisida manzilni yozib berishini so‘raysiz. Har safar mos iltimos va oxirida Thank you ayting. Iboralarni keyingi o‘qishda matnga qaramasdan eslang.'},
  ],
  quiz:[
   {question:'Gapni qayta aytishni qanday so‘raysiz?',choices:['Could you repeat that, please?','What does it mean?','How do you spell it?'],correct:0,explanation:'Repeat — qayta aytish, takrorlash.'},
   {question:'“Speak more slowly” nimani so‘raydi?',choices:['Balandroq yozishni','Sekinroq gapirishni','Tezroq o‘qishni'],correct:1,explanation:'Slowly — sekin. More slowly — sekinroq.'},
   {question:'“Book” so‘zining ma’nosini so‘rash uchun qaysi savol mos?',choices:['How do you spell “book”?','Where is my book?','What does “book” mean?'],correct:2,explanation:'What does … mean? so‘z yoki iboraning ma’nosini so‘raydi.'},
   {question:'How do you spell “book”? savoliga mos javobni tanlang.',choices:['B-O-O-K.','Kitob degani.','On the desk.'],correct:0,explanation:'Spell savoli harflab aytishni so‘raydi.'},
   {question:'“Tushunmayapman” iborasini tanlang.',choices:['I don’t repeat.','I don’t understand.','I don’t write.'],correct:1,explanation:'Understand — tushunmoq. Don’t understand — tushunmayman.'},
   {question:'Suhbatdoshdan manzilni qog‘ozga yozishni qanday so‘raysiz?',choices:['Could you eat it?','Could you read faster?','Could you write it down, please?'],correct:2,explanation:'Write it down — yozib qo‘ymoq yoki yozib bermoq.'},
   {question:'Please bu iltimoslarda qanday vazifa bajaradi?',choices:['Iltimosni muloyimlashtiradi','Gapni inkor qiladi','So‘zni ko‘plikka aylantiradi'],correct:0,explanation:'Please — iltimos. Suhbatda so‘rovni muloyim ifodalaydi.'},
   {question:'Kimdir sizga yordam berganda nima deysiz?',choices:['Repeat that.','Thank you.','What does it mean?'],correct:1,explanation:'Thank you yordam uchun rahmat aytishdir.'},
   {question:'“Could you repeat that, please?” savolida that nimani bildiradi?',choices:['Faqat uzoqdagi stolni','Faqat kitobni','Hozirgina aytilgan gap yoki ma’lumotni'],correct:2,explanation:'That oldin aytilgan ma’lumotga ham ishora qilishi mumkin.'},
   {question:'O‘qituvchi juda tez gapiryapti. Qaysi iltimos eng mos?',choices:['Could you speak more slowly, please?','How do you spell it?','What is your name?'],correct:0,explanation:'Sizga kerak yordam — nutq tezligini pasaytirish.'},
  ],
 },
];
