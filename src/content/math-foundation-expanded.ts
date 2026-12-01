import { calculationLesson, type CalculationTopic } from './calculation-lessons';
import type { Lesson } from './model';

function gcd(a: number, b: number): number {
 while (b !== 0) {
  [a, b] = [b, a % b];
 }
 return a;
}

const topics: Omit<CalculationTopic, 'title' | 'module' | 'prerequisite' | 'review'>[] = [
 {
  id: "first30-1", term: ["Keyingi natural son","Следующее натуральное число","Successor"],
  theory: "Natural sonlar butun narsalarni sanaydi. Nolni natural sonlar qatoriga kiritish qo‘llanayotgan kelishuvga bog‘liq. 7 dan keyingi son 8. Sonlar o‘qida bitta qadam — bir birlik. Boshlang‘ich nuqtani qadam sifatida sanamang.",
  formula: "x = n + k", inputs: ["n (boshlanish)","k (oldinga qadam)"], unit: "ta",
  cases: [[3,1],[7,1],[9,2],[10,3]], calculate: (a, b) => a+b,
  questions: [
   ["7 dan keyin qaysi son?","8","6","9","Bir birlik oldinga yuriladi."],
   ["Natural son bo‘la olmaydigan qiymat?","−2","3","8","Manfiy son natural emas."],
   ["Nolning natural ekanligi nimaga bog‘liq?","Kelishuvga","Son rangiga","Faqat yozuvga","Natural sonlarning qayerdan boshlanishi ta’rifdagi kelishuvga bog‘liq."],
   ["5 dan 8 gacha necha qadam bor?","3","4","2","8 − 5 = 3."],
  ],
 },
 {
  id: "first30-2", term: ["Butun son","Целое число","Integer"],
  theory: "Butun sonlar qatorida manfiy sonlar, nol va musbat sonlar bor. Manfiy qo‘shiluvchi son o‘qida chapga, musbati o‘ngga siljitadi. Yig‘indi nol bo‘lsa ikki son bir-biriga qarama-qarshi.",
  formula: "z = a + b", inputs: ["a (butun son)","b (butun son)"], unit: "birlik",
  cases: [[3,-5],[-5,8],[-4,7],[4,-6]], calculate: (a, b) => a+b,
  questions: [
   ["Qaysi son butun?","−4","0.5","1/3","Butun sonning kasr qismi yo‘q."],
   ["−7 soni −3 ga nisbatan qayerda?","Chapda","O‘ngda","Ayni nuqtada","Sonlar chapdan o‘ngga ortadi."],
   ["Qaysi son 4 bilan qo‘shilganda nol?","−4","4","−1","Qarama-qarshi butun sonlar yig‘indisi nol."],
   ["−3 + (−2) qaysi yo‘nalishda siljiydi?","Chapga","O‘ngga","Siljimaydi","Ikkinchi qo‘shiluvchi manfiy."],
  ],
 },
 {
  id: "first30-3", term: ["O‘nli kasr","Десятичная дробь","Decimal fraction"],
  theory: "O‘ndan bir va yuzdan bir joylari turli qiymatga ega. Qo‘shishda nuqtalarni ustma-ust qo‘ying. 0.3 = 0.30 bo‘lgani uchun 0.30 + 0.25 = 0.55. 0.03 esa 0.3 dan o‘n baravar kichik.",
  formula: "s = a + b", inputs: ["a (o‘nli son)","b (o‘nli son)"], unit: "birlik",
  cases: [[0.3,0.25],[1.2,0.08],[2.05,0.1],[1.4,0.75]], calculate: (a, b) => a+b,
  questions: [
   ["0.07 ning 7 raqami qaysi xonada?","Yuzdan bir","O‘ndan bir","Birlar","Ikki xona o‘ngda."],
   ["0.4 va 0.40 qanday?","Teng","Birinchisi katta","Ikkinchisi katta","Oxirga qo‘shilgan nol qiymatni o‘zgartirmaydi."],
   ["Qo‘shishda nimani tekislaysiz?","O‘nli nuqtalarni","Faqat oxirgi raqamni","Son uzunligini","Bir xil xona qiymatlari qo‘shiladi."],
   ["1 + 0.09 nechaga teng?","1.09","1.9","0.19","0.09 to‘qqizta yuzdan birdir."],
  ],
 },
 {
  id: "first30-4", term: ["Kasrlar ko‘paytmasi","Умножение дробей","Fraction multiplication"],
  theory: "Ikki oddiy kasrni ko‘paytirishda suratlar va maxrajlar mos ravishda ko‘payadi. Masalan, 2/3 × 3/4 = 6/12 = 1/2. Maxrajlar nol bo‘la olmaydi. Ushbu mashqlarda maxrajlar 4 va 5 deb berilgan.",
  formula: "r = (a/4) × (b/5)", inputs: ["a (birinchi surat)","b (ikkinchi surat)"], unit: "birlik",
  cases: [[2,3],[3,4],[1,4],[3,2]], calculate: (a, b) => a*b/20,
  questions: [
   ["Ko‘paytmada maxrajlar nima qilinadi?","Ko‘paytiriladi","Qo‘shiladi","Birinchisi saqlanadi","Bir butun nechta ulushga bo‘lingani ikkala maxrajga bog‘liq."],
   ["1/2 × 1/2 qancha?","1/4","1/2","2/4","Yarimning yarmi chorak."],
   ["Kasrni qisqartirishda nima qilinadi?","Surat va maxraj umumiy bo‘luvchiga bo‘linadi","Suratdan maxraj ayriladi","Maxraj nol qilinadi","Qiymat saqlanadi."],
   ["2/3 × 3/4 qanday?","1/2","5/7","1","6/12 = 1/2."],
  ],
 },
 {
  id: "first30-5", term: ["Kasrlar bo‘linmasi","Деление дробей","Fraction division"],
  theory: "Nol bo‘lmagan kasrga bo‘lish uning teskarisiga ko‘paytirishdir. 1/2 ÷ 1/4 masalasida yarimning ichida nechta chorak borligi so‘raladi. Ikki chorak yarimga teng, javob 2.",
  formula: "r = (a/4) ÷ (b/8)", inputs: ["a (birinchi surat)","b (bo‘luvchi surati)"], unit: "birlik",
  cases: [[2,2],[4,2],[3,2],[4,4]], calculate: (a, b) => 2*a/b,
  questions: [
   ["Qaysi kasr teskarilanadi?","Bo‘luvchi","Faqat bo‘linuvchi","Ikkalasi","a ÷ b = a × 1/b."],
   ["1/2 ÷ 1/4 qancha?","2","1/8","1/2","Yarimda ikki chorak bor."],
   ["Bo‘luvchi nol bo‘lishi mumkinmi?","Yo‘q","Har doim","Faqat surat nol bo‘lsa","Nolga bo‘lish aniqlanmagan."],
   ["1/4 ÷ 1/2 natija qanday?","1/2","2","1/8","Chorak yarimning yarmidir."],
  ],
 },
 {
  id: "first30-6", term: ["Eng katta umumiy bo‘luvchi","Наибольший общий делитель","Greatest common divisor"],
  theory: "Ikkala sonni qoldiqsiz bo‘luvchi sonlar orasidagi eng kattasi EKUB. 12 va 18 uchun umumiy bo‘luvchilar 1, 2, 3 va 6. Evklid usulida katta sonni kichikka bo‘lib qoldiq olinadi va qoldiq nol bo‘lguncha takrorlanadi.",
  formula: "g = EKUB(a, b)", inputs: ["a (musbat butun)","b (musbat butun)"], unit: "birlik",
  cases: [[12,18],[20,30],[8,12],[14,21]], calculate: (a, b) => gcd(a,b),
  questions: [
   ["EKUB ikkala songa qanday ta’sir qiladi?","Ikkalasini qoldiqsiz bo‘ladi","Ikkalasidan kattaroq bo‘ladi","Har doim ularning yig‘indisi","Umumiy bo‘luvchi ikkala sonning bo‘luvchisi."],
   ["7 va 9 ning EKUBi?","1","7","63","1 dan boshqa umumiy bo‘luvchi yo‘q."],
   ["Sonlar teng bo‘lsa EKUB nima?","Shu son","1","Nol","Son o‘zini qoldiqsiz bo‘ladi."],
   ["12 va 18 ning umumiy bo‘luvchisi qaysi?","3","4","9","3 ikkalasini ham bo‘ladi."],
  ],
 },
 {
  id: "first30-7", term: ["Eng kichik umumiy karrali","Наименьшее общее кратное","Least common multiple"],
  theory: "EKUK ikkala musbat butun songa ham qoldiqsiz bo‘linadigan eng kichik musbat sondir. Masalan, har 4 va 6 kunda takrorlanuvchi ishlar bugun birga boshlansa, keyingi uchrashuv 12 kundan so‘ng. Kasrlarga umumiy maxraj tanlashda ham qo‘llanadi.",
  formula: "m = a × b / EKUB(a, b)", inputs: ["a (musbat butun)","b (musbat butun)"], unit: "birlik",
  cases: [[4,6],[6,8],[3,5],[10,15]], calculate: (a, b) => a*b/gcd(a,b),
  questions: [
   ["EKUK 4 va 6 uchun qancha?","12","2","24","12 birinchi umumiy musbat karrali."],
   ["3 va 5 o‘zaro tub. EKUK qancha?","15","8","1","EKUB 1 bo‘lsa ko‘paytma EKUK bo‘ladi."],
   ["EKUK 4 soniga qanday ta’sir qiladi?","4 ga qoldiqsiz bo‘linadi","4 ni qoldiqsiz bo‘ladi har doim","4 dan kichik bo‘ladi","Umumiy karrali sharti bo‘linishdir."],
   ["EKUK kasrlarda nimaga yordam beradi?","Umumiy maxraj topishga","Suratni nolga tushirishga","Kasrlarni manfiy qilishga","Maxrajlar uchun umumiy karrali olinadi."],
  ],
 },
 {
  id: "first30-8", term: ["Proporsiya","Пропорция","Proportion"],
  theory: "Proporsiya teng nisbatlar tenglamasi. Mashqdagi 2/a = x/b ifodada a va b nol emas. Ikki tomonni ab ga ko‘paytirsak 2b = ax kelib chiqadi. Masalan, 2/3 = x/9 bo‘lsa x = 6.",
  formula: "x = 2b / a", inputs: ["a (chap maxraj)","b (o‘ng maxraj)"], unit: "birlik",
  cases: [[3,9],[4,10],[5,15],[6,9]], calculate: (a, b) => 2*b/a,
  questions: [
   ["2/3 va 6/9 qanday?","Teng","Birinchisi katta","Ikkinchisi katta","6/9 uchga qisqaradi."],
   ["Proporsiyada maxraj nol bo‘ladimi?","Yo‘q","Ha","Faqat x musbat bo‘lsa","Nolga bo‘lish aniqlanmagan."],
   ["2/a = x/b uchun ko‘ndalang ko‘paytma?","2b = ax","2a = bx","ab = 2 + x","Tenglamaning ikkala tomoni ab ga ko‘paytiriladi."],
   ["2/5 = x/10 uchun x?","4","2","5","Maxraj ikki baravar, surat ham ikki baravar."],
  ],
 },
 {
  id: "first30-9", term: ["Foiz o‘zgarishi","Процентное изменение","Percentage change"],
  theory: "Foiz o‘zgarishi yakuniy va boshlang‘ich qiymat farqini boshlang‘ich qiymatga bo‘lib topiladi. Boshlang‘ich qiymat musbat bo‘lishi kerak. Musbat natija oshish, manfiy natija kamayish. 100 dan 120 ga o‘tish 20% oshish.",
  formula: "p = 100 × (b − a) / a", inputs: ["a (boshlang‘ich)","b (yakuniy)"], unit: "%",
  cases: [[100,120],[80,60],[20,30],[40,60]], calculate: (a, b) => 100*(b-a)/a,
  questions: [
   ["Foiz o‘zgarishida maxraj qaysi?","Boshlang‘ich qiymat","Yakuniy qiymat","Qiymatlar yig‘indisi","O‘zgarish boshlang‘ich holatga solishtiriladi."],
   ["Manfiy p nimani anglatadi?","Kamayishni","Ortishni","Nol qiymatni","Yakuniy qiymat kichik."],
   ["100 dan 150 ga oshish qancha?","50%","150%","25%","50/100 × 100%."],
   ["100 dan 120, keyin 120 dan 100. Ikkinchi o‘zgarish −20% mi?","Yo‘q, taxminan −16.67%","Ha","Nol foiz","Ikkinchi o‘zgarishning asosi 120."],
  ],
 },
 {
  id: "first30-10", term: ["Sonning moduli","Модуль числа","Absolute value"],
  theory: "Sonning moduli uning noldan masofasi. Ikki nuqta orasidagi masofa ayirmaning moduli bilan topiladi. Sonlar o‘qida −4 va 2 orasida 6 birlik bor. Masofa yo‘nalishga bog‘liq bo‘lmagani uchun ishora natijaga o‘tmaydi.",
  formula: "d = |a − b|", inputs: ["a (birinchi nuqta)","b (ikkinchi nuqta)"], unit: "birlik",
  cases: [[3,0],[-7,0],[-4,2],[2,-4]], calculate: (a, b) => Math.abs(a-b),
  questions: [
   ["−7 ning moduli?","7","−7","0","Modul noldan masofa."],
   ["Modul manfiy bo‘la oladimi?","Yo‘q","Ha","Faqat manfiy son kiritilsa","Masofa manfiy bo‘lmaydi."],
   ["Masofada nuqtalarni almashtirsak nima bo‘ladi?","Masofa saqlanadi","Masofa manfiy bo‘ladi","Masofa ikki baravar","Ayirma ishorasi o‘zgaradi, modul saqlanadi."],
   ["−3 va 0 ning masofasi?","3","−3","0","Ayirmaning moduli 3."],
  ],
 },
 {
  id: "first30-11", term: ["Taqsimot qonuni","Распределительный закон","Distributive property"],
  theory: "Qavs oldidagi ko‘paytuvchi qavsning har bir hadiga ko‘paytiriladi. 3(x + 2) = 3x + 6. Agar oldinda manfiy son bo‘lsa, uning ishorasi har bir ko‘paytmada qatnashadi.",
  formula: "r = a(x + 2) = ax + 2a", inputs: ["a (ko‘paytuvchi)","x (o‘zgaruvchi qiymati)"], unit: "birlik",
  cases: [[3,5],[4,2],[2,6],[5,2]], calculate: (a, b) => a*(b+2),
  questions: [
   ["3(x + 2) ning ochilgan shakli?","3x + 6","3x + 2","x + 6","Ikki had ham 3 ga ko‘payadi."],
   ["−2(x + 3) qanday ochiladi?","−2x − 6","−2x + 6","2x − 6","−2 ikkala hadga ta’sir qiladi."],
   ["Tekshirishning bir yo‘li?","Bir xil x ni ikkala ifodaga qo‘yish","Qavsni e’tiborsiz qoldirish","Faqat belgilar sonini solishtirish","Teng ifoda bir xil x uchun bir xil natija beradi."],
   ["4(x − 1) qanday?","4x − 4","4x − 1","x − 4","4 × (−1) = −4."],
  ],
 },
 {
  id: "first30-12", term: ["O‘xshash hadlar","Подобные слагаемые","Like terms"],
  theory: "Bir xil o‘zgaruvchi va darajali hadlar qo‘shilganda koeffitsiyentlar qo‘shilib, o‘zgaruvchi qismi saqlanadi. 3x + 5x = 8x. 3x va 5x² o‘xshash hadlar emas. Hisoblash misollarida x = 3.",
  formula: "r = ax + bx = (a + b)x, x = 3", inputs: ["a (koeffitsiyent)","b (koeffitsiyent)"], unit: "birlik",
  cases: [[2,4],[6,-2],[4,5],[7,3]], calculate: (a, b) => 3*(a+b),
  questions: [
   ["3x + 5x qanday soddalashadi?","8x","15x","8x²","Faqat koeffitsiyentlarni qo‘shamiz."],
   ["3x va 5x² o‘xshashmi?","Yo‘q","Har doim","Faqat x musbat bo‘lsa","Darajalari turli."],
   ["4x − x qanday?","3x","4","3x²","X koeffitsiyenti 1."],
   ["2xy + 3yx qanday?","5xy","6x²y²","5x","xy va yx ko‘paytmalari teng."],
  ],
 },
 {
  id: "first30-13", term: ["Tengsizlik chegarasi","Граница неравенства","Inequality boundary"],
  theory: "Tengsizlikning ikkala tomoni manfiy songa bo‘linganda belgi yo‘nalishi almashadi. −2x > 6 bo‘lsa x < −3. Javobdagi b/a chegaradan kichik sonlar yechim. Qat’iy belgi sabab chegaraning o‘zi yechimga kirmaydi.",
  formula: "a × x > b va a < 0 → x < b / a", inputs: ["a (manfiy bo‘luvchi)","b (o‘ng tomon)"], unit: "chegara",
  cases: [[-2,6],[-3,12],[-4,20],[-5,10]], calculate: (a, b) => b/a,
  questions: [
   ["−2x > 6 yechimi?","x < −3","x > −3","x < 3","Manfiy −2 ga bo‘lganda belgi almashadi."],
   ["Musbat songa bo‘lsak belgi nima qiladi?","Saqlanadi","Almashadi","Tenglik bo‘ladi","Yo‘nalish musbat koeffitsiyentda saqlanadi."],
   ["x < 4 ga 4 kiradimi?","Yo‘q","Ha","Faqat juft bo‘lsa","Qat’iy tengsizlik."],
   ["−2x > 6 da x = −4 mosmi?","Ha","Yo‘q","Faqat x musbat bo‘lsa","−2 × −4 = 8, 8 > 6."],
  ],
 },
 {
  id: "first30-14", term: ["Gorizontal koordinata farqi","Разность координат","Coordinate difference"],
  theory: "Nuqta (x,y) tartiblangan juftlikda beriladi. x gorizontal, y vertikal. Ikki nuqtaning gorizontal o‘zgarishi x₂ − x₁. Manfiy natija chap tomonga o‘zgarishni bildiradi. Bu ayirma umumiy masofa emas, chunki y ham o‘zgarishi mumkin.",
  formula: "Δx = x₂ − x₁", inputs: ["x₁ (boshlanish)","x₂ (yakun)"], unit: "birlik",
  cases: [[1,4],[-2,3],[5,1],[-3,2]], calculate: (a, b) => b-a,
  questions: [
   ["(2,3) nuqtaning x koordinatasi?","2","3","5","Birinchi qiymat x."],
   ["y qaysi o‘qqa tegishli?","Vertikal","Gorizontal","Ikkalasiga","Odatdagi koordinata tekisligida y vertikal."],
   ["(−2,5) dan (3,5) ga Δx qancha?","5","1","−5","3 − (−2) = 5."],
   ["Δx manfiy bo‘lsa gorizontal yo‘nalish?","Chapga","O‘ngga","Faqat yuqoriga","X kamaygan."],
  ],
 },
 {
  id: "first30-15", term: ["Chiziqli funksiya","Линейная функция","Linear function"],
  theory: "y = kx + b da k har bir x birligi uchun y qanchaga o‘zgarishini bildiradi. b x nol bo‘lgandagi qiymat. Rasmda (0,b) nuqtadan boshlang, x bir birlik oshsa k birlik yuqoriga yoki pastga o‘ting. Mashqlarda b = 3.",
  formula: "y = kx + 3", inputs: ["k (qiyalik)","x (kirish)"], unit: "birlik",
  cases: [[2,4],[3,2],[-2,4],[1,4]], calculate: (a, b) => a*b+3,
  questions: [
   ["y = 2x + 3 ning qiyaligi?","2","3","5","X ning koeffitsiyenti k."],
   ["x = 0 da y nimaga teng?","b ga","k ga","Har doim 0 ga","kx nol bo‘ladi."],
   ["k manfiy bo‘lsa x o‘sganda nima bo‘ladi?","y kamayadi","y ortadi","y har doim nol","Qiyalik manfiy."],
   ["y = 2x + 3 da x = 4 bo‘lsa y?","11","9","14","2 × 4 + 3 = 11."],
  ],
 },
 {
  id: "first30-16", term: ["Gipotenuza","Гипотенуза","Hypotenuse"],
  theory: "To‘g‘ri burchakli uchburchakda gipotenuza 90° burchak qarshisidagi eng uzun tomon. Pifagor teoremasi c² = a² + b². Ikki katetdan gipotenuza topilganda musbat ildiz olinadi, chunki uzunlik musbat.",
  formula: "c = √(a² + b²)", inputs: ["a (katet)","b (katet)"], unit: "birlik",
  cases: [[3,4],[5,12],[6,8],[8,15]], calculate: (a, b) => Math.hypot(a,b),
  questions: [
   ["Gipotenuza qaysi tomonda?","To‘g‘ri burchak qarshisida","Faqat eng qisqa tomonda","Istalgan tomonda","90° qarshisidagi tomon gipotenuza."],
   ["3 va 4 katetlar uchun gipotenuza?","5","7","25","√(9 + 16) = 5."],
   ["c = 13, a = 5 bo‘lsa b?","12","8","18","√(169 − 25) = 12."],
   ["Formula qaysi uchburchakda bevosita qo‘llanadi?","To‘g‘ri burchaklida","Hammasida","Faqat teng tomonlida","a va b perpendikulyar katetlar."],
  ],
 },
 {
  id: "first30-17", term: ["Aylana uzunligi","Длина окружности","Circumference"],
  theory: "Aylana uzunligi C = 2πr = πd. Diametr radiusning ikki baravari. Bir xil radiusli n aylananing chegaralar yig‘indisi nC. Sonli mashqlarda π ≈ 3.14, aniq javoblarda π belgisi saqlanishi mumkin.",
  formula: "C ≈ 2 × 3.14 × r × n", inputs: ["r (cm)","n (aylanalar soni)"], unit: "cm",
  cases: [[3,1],[5,2],[2,3],[4,2]], calculate: (a, b) => 2*3.14*a*b,
  questions: [
   ["Radius 3 bo‘lsa bitta aylana uzunligi aniq shaklda?","6π","3π","9π","C = 2π × 3."],
   ["Radius ikki baravar oshsa aylana uzunligi?","Ikki baravar oshadi","To‘rt baravar oshadi","O‘zgarmaydi","C radiusga chiziqli bog‘liq."],
   ["Diametr 10 cm bo‘lsa radius?","5 cm","10 cm","20 cm","r = d/2."],
   ["Chegara uzunligi birligi qaysi?","cm","cm²","cm³","Bu chiziqli o‘lcham."],
  ],
 },
 {
  id: "first30-18", term: ["Doira yuzasi","Площадь круга","Circle area"],
  theory: "Doira ichki qismi yuzasi πr². Bir xil radiusli, ustma-ust tushmaydigan n doiralarning yuzalari qo‘shiladi. Diametr berilsa ikkiga bo‘lib radius topiladi. Mashqlarda π ≈ 3.14.",
  formula: "S ≈ 3.14 × r² × n", inputs: ["r (cm)","n (doiralar soni)"], unit: "cm²",
  cases: [[4,1],[3,2],[2,3],[4,2]], calculate: (a, b) => 3.14*a*a*b,
  questions: [
   ["Radius 4 bo‘lsa aniq yuza?","16π","8π","4π","Radius kvadrati 16."],
   ["Radius ikki baravar oshsa yuza?","To‘rt baravar","Ikki baravar","O‘zgarmaydi","Yuza r² ga proporsional."],
   ["Diametr 8 cm bo‘lsa radius?","4 cm","8 cm","16 cm","Diametr ikki radiusdan iborat."],
   ["Chegara uzunligi va yuza birliklari qanday?","cm va cm²","Ikkalasi cm³","Ikkalasi faqat cm","Ikki turli kattalik o‘lchanadi."],
  ],
 },
 {
  id: "first30-19", term: ["Kub hajmi","Объём куба","Cube volume"],
  theory: "Kubning uch yo‘nalishdagi o‘lchami bir xil a. Hajm a × a × a. Bir xil o‘lchamli, ustma-ust tushmaydigan n kubning jami hajmi na³. Qirra ikki baravar bo‘lsa hajm sakkiz baravar.",
  formula: "V = a³ × n", inputs: ["a (qirra, cm)","n (kublar soni)"], unit: "cm³",
  cases: [[3,1],[4,2],[2,3],[3,2]], calculate: (a, b) => a**3*b,
  questions: [
   ["3 cm qirrali bitta kub hajmi?","27 cm³","9 cm³","6 cm³","3 × 3 × 3 = 27."],
   ["Qirra ikki baravar bo‘lsa hajm?","Sakkiz baravar oshadi","Ikki baravar oshadi","To‘rt baravar oshadi","2³ = 8."],
   ["a² kub haqida nimani beradi?","Bitta yuzaning maydonini","Jami hajmni","Barcha qirralar uzunligini","Bitta yuzasi kvadrat."],
   ["1 cm³ qanday o‘lchamga ega kub hajmi?","1 cm × 1 cm × 1 cm","1 cm × 1 cm","3 cm × 3 cm × 3 cm","Uch birlik qirra hosil qiladi."],
  ],
 },
 {
  id: "first30-20", term: ["Arifmetik o‘rtacha","Среднее арифметическое","Arithmetic mean"],
  theory: "Arifmetik o‘rtacha barcha qiymatlar yig‘indisini ularning soniga bo‘ladi. Masalan, 2, 4, 9 yig‘indisi 15, o‘rtacha 5. Natija ro‘yxatdagi qiymatning o‘zi bo‘lishi shart emas. Bo‘sh ro‘yxatda oddiy o‘rtacha aniqlanmaydi.",
  formula: "m = S / n", inputs: ["S (yig‘indi)","n (qiymatlar soni)"], unit: "birlik",
  cases: [[15,3],[24,4],[30,5],[36,4]], calculate: (a, b) => a/b,
  questions: [
   ["2, 4, 9 ning o‘rtachasi?","5","15","4","15/3 = 5."],
   ["Bo‘sh ro‘yxatda o‘rtacha qanday?","Aniqlanmaydi","Har doim nol","Har doim bir","Nolga bo‘linmaydi."],
   ["Barcha qiymatlar 2 ga ortsa o‘rtacha?","2 ga ortadi","O‘zgarmaydi","2 ga kamayadi","Bir xil qo‘shimcha o‘rtachaga ko‘chadi."],
   ["O‘rtacha albatta ro‘yxat a’zosi bo‘ladimi?","Yo‘q","Har doim","Faqat ro‘yxat toq bo‘lsa","2 va 6 ning o‘rtachasi 4."],
  ],
 },
 {
  id: "first30-21", term: ["Hodisa ehtimoli","Вероятность события","Event probability"],
  theory: "Teng imkoniyatli natijalar modelida mos natijalar sonini jami soniga bo‘lamiz. Foiz uchun 100 ga ko‘paytiramiz. Masalan, adolatli kubikda olti tushishi 1/6. Natijalar teng bo‘lmasa ularni shunchaki sanash yetmaydi.",
  formula: "p = 100 × k / n", inputs: ["k (mos natija)","n (teng imkoniyatli jami)"], unit: "%",
  cases: [[1,4],[3,6],[2,8],[4,8]], calculate: (a, b) => 100*a/b,
  questions: [
   ["Adolatli kubikda olti tushishi ehtimoli?","1/6","1/2","1","Olti teng natijadan bittasi mos."],
   ["Imkonsiz hodisa ehtimoli?","0","1","50%","Mos natija yo‘q."],
   ["Hammasi mos bo‘lsa ehtimol?","100%","0%","50%","k = n."],
   ["Teng imkoniyat bo‘lmasa oddiy sanoq yetadimi?","Yo‘q","Ha, doim","Faqat sonlar juft bo‘lsa","Natijalar ehtimollari hisobga olinadi."],
  ],
 },
 {
  id: "batch-b-1", term: ["Ishorali yig‘indi","Сумма чисел со знаками","Signed sum"],
  theory: "Manfiy qo‘shiluvchi son o‘qida chapga siljitadi. Ishoralari turli sonlarda modullar ayirmasi olinadi, katta modulning ishorasi saqlanadi. Modullar teng bo‘lsa natija nol. Ikki manfiy son qo‘shilsa modullar yig‘iladi va manfiy ishora saqlanadi.",
  formula: "s = a + b", inputs: ["a (birinchi son)","b (ikkinchi son)"], unit: "birlik",
  cases: [[-8,13],[-5,-3],[7,-9],[-4,11]], calculate: (a, b) => a+b,
  questions: [
   ["−8 + 13 qancha?","5","−5","21","Katta modul 13 va ishora musbat."],
   ["−5 + (−3) qancha?","−8","8","−2","Ikkala son ham manfiy."],
   ["7 + (−7) qiymati?","0","14","−14","Qarama-qarshi sonlar yig‘indisi nol."],
   ["Manfiy sonni qo‘shishda son o‘qida qayerga yuriladi?","Chapga","O‘ngga","Faqat yuqoriga","Qiymat kamayadi."],
  ],
 },
 {
  id: "batch-b-2", term: ["Musbat butun daraja","Степень с натуральным показателем","Positive integer power"],
  theory: "Musbat butun n uchun aⁿ degani a ni o‘ziga n marta ko‘paytirish. 2⁵ = 2 × 2 × 2 × 2 × 2 = 32. Bu 2 × 5 emas. Qavslar manfiy asosning ishorasi ham ko‘paytmaga kirishini bildiradi.",
  formula: "r = aⁿ", inputs: ["a (asos)","n (musbat daraja)"], unit: "birlik",
  cases: [[2,5],[3,3],[2,4],[3,2]], calculate: (a, b) => a**b,
  questions: [
   ["2⁵ qanday ochiladi?","2 × 2 × 2 × 2 × 2","2 × 5","5 × 5","Daraja takroriy ko‘paytma."],
   ["a¹ nimaga teng?","a","1","a²","Bitta ko‘paytuvchi a."],
   ["(−2)² qancha?","4","−4","−2","Ikki manfiy ko‘paytuvchi musbat beradi."],
   ["(−2)³ qancha?","−8","8","−6","Uch manfiy ko‘paytuvchi natijasi manfiy."],
  ],
 },
 {
  id: "batch-b-3", term: ["Arifmetik kvadrat ildiz","Арифметический квадратный корень","Principal square root"],
  theory: "√x real sonlarda x ≥ 0 bo‘lsa aniqlanadi va natija manfiy bo‘lmaydi. √81 = 9, chunki 9² = 81. x² = 81 tenglama esa 9 va −9 yechimlarga ega. Xohlagan natijani kvadratga oshirib tekshiring.",
  formula: "r = √(a × b)", inputs: ["a (manfiy bo‘lmagan)","b (manfiy bo‘lmagan)"], unit: "birlik",
  cases: [[9,9],[16,4],[9,4],[25,4]], calculate: (a, b) => Math.sqrt(a*b),
  questions: [
   ["√81 qiymati?","9","−9","81","Arifmetik ildiz manfiy bo‘lmaydi."],
   ["x² = 81 ning nechta real yechimi bor?","2","1","0","9 va −9 ning kvadrati teng."],
   ["√0 nechaga teng?","0","1","Aniqlanmagan","0² = 0."],
   ["√(−4) bu darsdagi real sonlarda qanday?","Aniqlanmagan","−2","2","Real son kvadrati manfiy bo‘lmaydi."],
  ],
 },
 {
  id: "batch-b-4", term: ["To‘g‘ri to‘rtburchak yuzasi","Площадь прямоугольника","Rectangle area"],
  theory: "To‘g‘ri to‘rtburchakning qarama-qarshi tomonlari teng, burchaklari 90°. Yuza uzunlik va en ko‘paytmasi. Ikki o‘lchov bir xil birlikda bo‘lishi kerak. Perimetr kerak bo‘lsa barcha tomonlar yig‘iladi.",
  formula: "S = a × b", inputs: ["a (uzunlik, cm)","b (en, cm)"], unit: "cm²",
  cases: [[7,4],[8,3],[5,3],[6,4]], calculate: (a, b) => a*b,
  questions: [
   ["7 cm × 4 cm yuzasi?","28 cm²","14 cm²","22 cm²","Uzunlikni enga ko‘paytiramiz."],
   ["S = 24 cm², eni 4 cm. Uzunligi?","6 cm","20 cm","96 cm","24/4 = 6."],
   ["Bir tomon ikki baravar, boshqa tomon bir xil. Yuza?","Ikki baravar oshadi","To‘rt baravar oshadi","Kamayadi","Bitta ko‘paytuvchi o‘zgardi."],
   ["7 cm × 4 cm perimetri?","22 cm","28 cm²","11 cm","2 × (7 + 4) = 22."],
  ],
 },
 {
  id: "batch-b-5", term: ["Uchburchak yuzasi","Площадь треугольника","Triangle area"],
  theory: "Uchburchak yuzasi asos bilan unga tik balandlik ko‘paytmasining yarmi. Balandlik asosga perpendikulyar bo‘lishi kerak. Nusxa uchburchakni joylashtirib asos va balandligi bir xil parallelogramm olish mumkin, shuning uchun 2 ga bo‘lamiz.",
  formula: "S = a × h / 2", inputs: ["a (asos, cm)","h (tik balandlik, cm)"], unit: "cm²",
  cases: [[10,6],[8,5],[6,4],[10,3]], calculate: (a, b) => a*b/2,
  questions: [
   ["10 cm asos va 6 cm balandlik uchun yuza?","30 cm²","60 cm²","16 cm²","10 × 6 / 2 = 30."],
   ["Balandlikning asosga burchagi?","90°","45°","0°","Tik yo‘nalish 90°."],
   ["S = 20 cm², asos 10 cm. Balandlik?","4 cm","2 cm","200 cm","h = 2S/a."],
   ["Qiya yon tomon odatda balandlik bo‘ladimi?","Yo‘q, balandlik tik","Har doim","Faqat uzunroq bo‘lsa","Tik o‘lchov shart."],
  ],
 },
 {
  id: "batch-a-1", term: ["Teng maxrajli kasrlar","Дроби с одинаковыми знаменателями","Fractions with a common denominator"],
  theory: "Teng maxrajli kasrlar bir xil o‘lchamdagi bo‘laklardan tuzilgan. Suratlar qo‘shiladi, maxraj o‘zgarmaydi. Masalan, 2/7 + 3/7 = 5/7. Ushbu mashqlarda maxraj 8, natija o‘nli ko‘rinishda tekshiriladi.",
  formula: "s = (a + b) / 8", inputs: ["a (birinchi surat)","b (ikkinchi surat)"], unit: "butun ulushi",
  cases: [[2,3],[1,5],[2,2],[3,4]], calculate: (a, b) => (a+b)/8,
  questions: [
   ["2/7 + 3/7 qancha?","5/7","5/14","6/7","Bir xil yettidan bir bo‘laklar sanaladi."],
   ["Surat nimani bildiradi?","Olingan bo‘laklar sonini","Butun bo‘lingan jami bo‘laklarni","Doimo nolni","Pastki qiymat maxraj."],
   ["1/8 + 7/8 qancha?","1","1/8","8","8/8 = 1."],
   ["Maxrajlar turlicha bo‘lsa avval nima qilinadi?","Umumiy maxraj tanlanadi","Ikkalasi qo‘shiladi","Suratlar bekor qilinadi","Bo‘lak kattaligi mos bo‘lishi kerak."],
  ],
 },
 {
  id: "batch-a-2", term: ["Ikki kattalik nisbati","Отношение величин","Ratio"],
  theory: "a:b tartibli nisbat a/b degani, b nol emas. Bir xil o‘lchovdagi qiymatlar uchun birliklar qisqaradi. 18:6 = 3:1 = 3. Tartibni almashtirish odatda qiymatni o‘zgartiradi.",
  formula: "r = a / b", inputs: ["a (birinchi miqdor)","b (ikkinchi miqdor)"], unit: "marta",
  cases: [[18,6],[20,5],[12,4],[24,6]], calculate: (a, b) => a/b,
  questions: [
   ["18:6 ning son qiymati?","3","12","108","18 ni 6 ga bo‘lamiz."],
   ["12:4 qanday soddalashadi?","3:1","8:1","1:3","Ikkala hadni 4 ga bo‘lamiz."],
   ["6:18 va 18:6 tengmi?","Yo‘q","Ha","Faqat yozuvda","Tartib o‘zgarib, qiymat teskari bo‘ladi."],
   ["Nisbatni saqlash uchun nima qilish mumkin?","Ikkalasini teng noldan farqli songa bo‘lish","Faqat birinchi hadga qo‘shish","Ikkinchi hadni nol qilish","Ko‘paytirish yoki bo‘lishdagi umumiy omil qisqaradi."],
  ],
 },
 {
  id: "batch-a-3", term: ["Chiziqli tenglama yechimi","Решение линейного уравнения","Linear equation solution"],
  theory: "ax + 2 = b tenglamada a nol emas. Ikki tomondan 2 ni ayirib, a ga bo‘lamiz. Tenglamaning ikkala tomoniga bir xil teskari amal qo‘llansa tenglik yechimi saqlanadi. Topilgan x ni asl tenglamaga qo‘yib tekshiring.",
  formula: "x = (b − 2) / a", inputs: ["a (x koeffitsiyenti)","b (o‘ng tomon)"], unit: "birlik",
  cases: [[3,17],[2,12],[4,22],[5,17]], calculate: (a, b) => (b-2)/a,
  questions: [
   ["3x + 2 = 17 bo‘lsa birinchi qadam?","Har ikki tomondan 2 ni ayirish","Faqat chapga 2 qo‘shish","O‘ng tomonni nol qilish","Qo‘shilgan 2 teskari amal bilan olib tashlanadi."],
   ["3x = 15 bo‘lsa x?","5","12","45","Ikkala tomonni 3 ga bo‘lamiz."],
   ["Yechimni qanday tekshiramiz?","Asl tenglamaga qo‘yamiz","Faqat ishorasini o‘zgartiramiz","B ni tashlaymiz","Ikkala tomon teng bo‘lishi kerak."],
   ["a nol bo‘lsa oddiy bo‘lish usuli bajariladimi?","Yo‘q","Ha","Faqat b katta bo‘lsa","Nolga bo‘lish aniqlanmagan."],
  ],
 },
 {
  id: "foundation-01", term: ["Foiz ulushi","Процентная доля","Percentage of an amount"],
  theory: "Foiz yuzdan bir ulush. p% ni kasrga aylantirish uchun p ni 100 ga bo‘lamiz. Keyin butun qiymatga ko‘paytiramiz. Masalan, 80 ning 25 foizi 20. «20% qancha?» savoli uchun qaysi butun qiymat berilganini bilish kerak.",
  formula: "q = a × p / 100", inputs: ["a (butun miqdor)","p (foiz)"], unit: "birlik",
  cases: [[80,25],[400,25],[150,10],[90,20]], calculate: (a, b) => a*b/100,
  questions: [
   ["25% kasr shaklida?","1/4","1/25","25/10","25/100 = 1/4."],
   ["80 ning 25% i qancha?","20","25","40","80 × 0.25 = 20."],
   ["100% nimani bildiradi?","Butun miqdorni","Har doim 100 dona buyumni","Nolni","Foiz nisbiy o‘lcham."],
   ["Butun miqdor ikki baravarlansa bir xil p% ning qiymati?","Ikki baravar oshadi","O‘zgarmaydi","Yarim bo‘ladi","a ko‘paytuvchidir."],
  ],
 },
];

const mathTopics = new Map(topics.map(topic => ['math-' + topic.id, topic]));

export function expandMathLesson(lesson: Lesson): Lesson {
 const topic = mathTopics.get(lesson.id);
 if (!topic) return lesson;
 const expanded = calculationLesson('math', {
  ...topic,
  title: lesson.title,
  module: lesson.module,
  prerequisite: 'Butun sonlar bilan asosiy hisob amallarini va misolda ishlatilgan belgilarni eslang.',
  review: 'reviewed',
 });
 return { ...expanded, id: lesson.id, level: lesson.level };
}
