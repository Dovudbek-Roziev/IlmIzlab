import type { Lesson } from './model';

export const englishPronouns: Lesson = {
 id: 'english-first30-1', subject: 'english', level: 1, module: 'A1',
 title: 'Personal pronouns', minutes: 20, review: 'reviewed',
 objectives: ['Ega olmoshlarini shaxs va songa mos tanlash', 'O‘zingiz va boshqalar haqida sodda gap tuzish', 'Ega va to‘ldiruvchi olmoshlarini farqlash'],
 blocks: [
  {type:'text', title:'Boshlashdan oldin', body:'Bu boshlang‘ich dars. Inglizcha gaplarni ovoz chiqarib o‘qing. Ega gapda kim yoki nima haqida gap ketayotganini bildiradi. Masalan, “Ali is a student” gapidagi Ali o‘rniga he qo‘yish mumkin.'},
  {type:'text', title:'Olmoshlarni tanlang', body:'I — men, you — sen yoki siz, he — u (erkak), she — u (ayol), it — u (narsa yoki hayvon haqida), we — biz, they — ular. You bir kishiga ham, ko‘pchilikka ham murojaatda ishlatiladi. Uy hayvonining jinsi ma’lum bo‘lsa, unga he yoki she ham ishlatiladi. Inglizchada I har doim katta harf bilan yoziladi.'},
  {type:'diagram', title:'Kim haqida gapiryapsiz?', alt:'So‘zlovchi bir kishi bo‘lsa I, so‘zlovchi bilan boshqalar we, tinglovchi you, uchinchi shaxs he yoki she, narsa it, ko‘plik they.', caption:'Olmoshni tanlashdan oldin so‘zlovchi, tinglovchi va gapdagi boshqa shaxslarni aniqlang.', nodes:[{label:'Men yoki biz',detail:'I — men. We — men va yana boshqalar.'},{label:'Suhbatdosh',detail:'You — sen, siz yoki sizlar.'},{label:'Boshqa shaxs yoki narsa',detail:'He, she, it — birlik. They — ko‘plik.'}]},
  {type:'text', title:'Am, is va are bilan gap tuzish', body:'I am a student. — Men o‘quvchiman. You are ready. — Siz tayyorsiz. He is a teacher. — U o‘qituvchi. She is here. — U shu yerda. It is a book. — Bu kitob. We are friends. — Biz do‘stmiz. They are students. — Ular o‘quvchilar. Inglizchada shu gaplarda am, is yoki are kerak bo‘ladi.'},
  {type:'example', title:'Ismni olmoshga almashtirish', steps:['Aziza is a student. Aziza is ready.', 'Aziza haqida qayta gapirganda she ishlatamiz: Aziza is a student. She is ready.', 'Aziza and Ali are students. Ikkita odam uchun they: They are students.', 'Aziza and I are students. Men ham guruhda bo‘lsam we: We are students.']},
  {type:'text', title:'Ega va to‘ldiruvchini farqlang', body:'I know Ali. — Men Alini taniyman. Ali knows me. — Ali meni taniydi. I ega vazifasida, me esa harakat kimga qaratilganini bildiradi. “Me am a student” o‘rniga “I am a student” deyiladi. He/him va she/her juftliklarida ham shunday farq bor.'},
  {type:'writing', title:'Ismlarni olmoshga almashtiring', question:'Ali and I are students. Gapni We bilan qayta yozing.', answers:['We are students.'], hint:'Ali and I — men ham bor guruh. We dan keyin are keladi.', explanation:'We are students. — Biz o‘quvchilarmiz. Ali and I o‘rniga we qo‘yildi.'},
  {type:'text', title:'Mustaqil topshiriq — yozish', body:'I, you, he, she, it, we va they bilan bittadan gap yozing. Keyin uchta gapdagi olmoshni mos ism yoki predmet bilan almashtiring. Namuna: She is a teacher. → Aziza is a teacher. Javoblaringizni pastdagi konspektga saqlang.'},
  {type:'text', title:'Gapirish va eslab qolish', body:'Matnga qaramasdan o‘zingiz haqingizda “I am …”, bir do‘stingiz haqida “He is …” yoki “She is …”, guruhingiz haqida “We are …” bilan gap tuzing. So‘ng matnni ochib olmosh va fe’lni solishtiring. Keyingi o‘qishda yana uchta yangi gap ayting.'},
 ],
 quiz: [
  {question:'___ am a student.',choices:['I','Me','He'],correct:0,explanation:'Am I bilan ishlatiladi. I ega olmoshi bo‘lib, “men” degani.'},
  {question:'Aziza is a teacher. ___ is here.',choices:['He','She','They'],correct:1,explanation:'Aziza haqida birlikdagi ayol shaxs sifatida gapirilmoqda, shuning uchun she tanlanadi.'},
  {question:'Ali and Aziza are ready. ___ are ready.',choices:['It','He','They'],correct:2,explanation:'Ikki shaxs uchun ko‘plikdagi they ishlatiladi.'},
  {question:'My brother is a student. ___ is a student.',choices:['He','We','It'],correct:0,explanation:'My brother — akam yoki ukam. U haqida he bilan gapiramiz.'},
  {question:'Ali and I are friends. ___ are friends.',choices:['They','We','She'],correct:1,explanation:'Gapiruvchi ham guruhga kiradi, shuning uchun we — biz.'},
  {question:'The book is new. ___ is new.',choices:['We','You','It'],correct:2,explanation:'Bitta kitobga nisbatan it ishlatiladi.'},
  {question:'Bir kishiga ham, bir guruhga ham murojaat qilishda qaysi olmosh ishlatiladi?',choices:['You','I','She'],correct:0,explanation:'You sen, siz va sizlar ma’nolarida kelishi mumkin.'},
  {question:'Qaysi gap to‘g‘ri yozilgan?',choices:['Me am ready.','I am ready.','He am ready.'],correct:1,explanation:'Ega I bo‘lsa am keladi. Me ega shakli emas, he bilan is kerak.'},
  {question:'Ali knows ___. — Ali meni taniydi.',choices:['I','we','me'],correct:2,explanation:'Harakat menga qaratilgan, bu yerda to‘ldiruvchi shakli me kerak.'},
  {question:'Inglizchada “men” olmoshi qanday yoziladi?',choices:['Har doim I','Faqat gap boshida I, qolganida i','Har doim me'],correct:0,explanation:'I gapning qayerida kelishidan qat’i nazar katta harfda yoziladi.'},
 ],
};
