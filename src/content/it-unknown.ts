import type { Lesson } from './model';

export const unknownInputLesson: Lesson = {
 id: 'it-typescript-unknown-input', subject: 'it', level: 2, module: 'TypeScript',
 title: 'TypeScript’da unknown va turni aniqlash', minutes: 18, review: 'reviewed',
 objectives: ['unknown va any orasidagi farqni tushuntirish', 'typeof orqali qiymat turini aniqlash', 'Profil ismini qabul qiluvchi funksiya yozish'],
 blocks: [
  {type:'text', title:'Oldindan bilish kerak', body:'TypeScript’dagi string va number turlari, if sharti hamda funksiya qiymat qaytarishini bilish.'},
  {type:'text', title:'Noma’lum qiymat qayerdan keladi?', body:'Sozlamalar fayli yoki ilovaga yuborilgan ma’lumot ichida ism matn, son yoki null bo‘lishi mumkin. unknown barcha shu qiymatlarni qabul qiladi. Qiymat ustida matn usulini chaqirish uchun avval uning matn ekanini tekshirasiz. any esa bunday chaqiruvni tur tekshiruvidan o‘tkazadi, natijada xato dastur ishlayotganda chiqishi mumkin.'},
  {type:'glossary', terms:[{uz:'Noma’lum tur',ru:'Неизвестный тип',en:'Unknown type'},{uz:'Turni toraytirish',ru:'Сужение типа',en:'Type narrowing'},{uz:'Turni tekshirish sharti',ru:'Проверка типа',en:'Type guard'}]},
  {type:'diagram', title:'Ismni qabul qilish yo‘li', alt:'Qiymat unknown sifatida kiradi. Matn bo‘lsa bo‘shliqlar olib tashlanadi, matn bo‘lmasa null qaytadi.', caption:'Tur tekshiruvi qiymatga qaysi amallarni qo‘llash mumkinligini belgilaydi.', nodes:[{label:'Kirish',detail:'Qiymatning turi hozircha unknown.'},{label:'typeof value === "string"',detail:'Shart to‘g‘ri bo‘lsa, TypeScript value’ni string deb biladi.'},{label:'Natija',detail:'Bo‘shliqlardan tozalangan ism yoki null.'}]},
  {type:'code', language:'TypeScript', code:'function readName(value: unknown): string | null {\n  if (typeof value !== "string") return null;\n  const name = value.trim();\n  return name.length > 0 ? name : null;\n}'},
  {type:'example', title:'Uchta qiymatni tekshiring', steps:['readName("  Aziza  ") matn shartidan o‘tadi; trim() natijasi "Aziza".', 'readName("   ") matn shartidan o‘tadi; trim() natijasi bo‘sh, shuning uchun null qaytadi.', 'readName(42) matn shartidan o‘tmaydi; funksiya trim() chaqirishdan oldin null qaytaradi.']},
  {type:'text', title:'Mustaqil topshiriq', body:'readAge(value: unknown) funksiyasini yozing. Manfiy bo‘lmagan butun son bo‘lsa o‘sha sonni, boshqa qiymatlarda null qaytarsin. 0 va 18 qabul qilinishi, −1, 1.5 va "18" rad etilishini tekshiring. Avval typeof value === "number" shartini, keyin Number.isInteger(value) va value >= 0 shartlarini qo‘llang.'},
 ],
 quiz:[
  {question:'unknown o‘zgaruvchiga son berish mumkinmi?',choices:['Ha','Faqat son kasr bo‘lsa','Yo‘q'],correct:0,explanation:'unknown turidagi o‘zgaruvchi har xil turdagi qiymatlarni qabul qiladi.'},
  {question:'unknown qiymatda trim() ni qachon chaqirish mumkin?',choices:['Har doim','Qiymat string ekanini tekshirgandan keyin','Qiymat number bo‘lsa'],correct:1,explanation:'trim() matn usuli, shuning uchun TypeScript qiymat string ekanini bilishi kerak.'},
  {question:'readName("  Ali  ") nima qaytaradi?',choices:['"  Ali  "','null','"Ali"'],correct:2,explanation:'trim() boshidagi va oxiridagi bo‘shliqlarni olib tashlaydi.'},
  {question:'readName(42) nima qaytaradi?',choices:['null','"42"','42'],correct:0,explanation:'42 son bo‘lgani uchun funksiya birinchi shartda null qaytaradi.'},
  {question:'readName("   ") nima qaytaradi?',choices:['"   "','null','"Ism"'],correct:1,explanation:'trim() bo‘sh matn qaytaradi va uning uzunligi noldan katta emas.'},
  {question:'TypeScript’da unknown’dan any’ga o‘tish qanday oqibatga ega?',choices:['Qiymat doim matnga aylanadi','Qo‘shimcha tekshiruvlar boshlanadi','Mos kelmaydigan usul chaqiruvlari tur tekshiruvidan o‘tishi mumkin'],correct:2,explanation:'any ishlatilganda TypeScript ko‘plab amallarni tekshirmaydi. Qiymatning o‘zi o‘zgarmaydi.'},
  {question:'typeof "18" qanday natija beradi?',choices:['"string"','"number"','"unknown"'],correct:0,explanation:'Qo‘shtirnoq ichidagi 18 matn qiymatidir.'},
  {question:'readAge topshirig‘ida 0 qabul qilinadimi?',choices:['Yo‘q, 0 manfiy','Ha, 0 butun va manfiy bo‘lmagan son','Yo‘q, 0 matn'],correct:1,explanation:'0 butun son va 0 >= 0 sharti to‘g‘ri.'},
  {question:'typeof value === "number" sharti 1.5 ni rad etadimi?',choices:['Ha, barcha kasrlarni rad etadi','Ha, 1.5 matn','Yo‘q, butunlikni Number.isInteger tekshiradi'],correct:2,explanation:'1.5 son turiga kiradi, lekin butun son emas.'},
  {question:'string | null qaytish turi nimani anglatadi?',choices:['Funksiya matn yoki null qaytarishi mumkin','Funksiya ikkita qiymatni bir vaqtda qaytaradi','Funksiya istalgan turni qaytaradi'],correct:0,explanation:'Union turi ruxsat etilgan variantlarni ko‘rsatadi. Har chaqiruv bitta qiymat qaytaradi.'},
 ],
};
