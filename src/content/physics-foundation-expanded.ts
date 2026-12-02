import { calculationLesson, type CalculationTopic } from './calculation-lessons';
import type { Lesson } from './model';

type Topic = Omit<CalculationTopic, 'title' | 'module' | 'prerequisite' | 'questions' | 'review'> & {
 questions: [CalculationTopic['questions'][number], CalculationTopic['questions'][number], CalculationTopic['questions'][number]];
};

const topics: Topic[] = [
 {
  id: "first30-1", term: ["SI uzunlik","Длина","SI length"], theory: "Metr, kilogramm va sekund turli kattalik birliklari. Santimetrni metrga o‘tkazishda 100 ga bo‘lamiz. Bo‘laklar teng bo‘lsa bittasini ularning soniga ko‘paytiramiz.",
  formula: "L = a × n / 100", inputs: ["a (bo‘lak, cm)","n (bo‘lak soni)"], unit: "m",
  cases: [[50,4],[25,6],[30,4],[40,4]], calculate: (a, b) => a*b/100,
  questions: [
   ["1 m necha cm?","100","10","1000","Centi yuzdan biridir."],
   ["5 kg dagi kg nimani bildiradi?","Massa birligini","Uzunlik birligini","Vaqt birligini","Kilogramm massa birligidir."],
   ["Nega 250 cm va 2.5 m teng?","Birlik almashgan, uzunlik saqlangan","Ikkinchisi yuz baravar uzun","Ikkalasi tezlik","250 ÷ 100 = 2.5."],
  ],
 },
 {
  id: "first30-2", term: ["Vektor moduli","Модуль вектора","Vector magnitude"], theory: "Skalyar kattalik uchun yo‘nalish berilmaydi. Kuch vektor. Tik x va y komponentlar modulini Pifagor teoremasi bilan topamiz. Komponent ishorasi yo‘nalishni, modul kattalikni bildiradi.",
  formula: "F = √(x² + y²)", inputs: ["x (N)","y (N)"], unit: "N",
  cases: [[3,4],[5,12],[-6,8],[8,-15]], calculate: (a, b) => Math.hypot(a,b),
  questions: [
   ["Massa qaysi turga kiradi?","Skalyar","Vektor","Burchak","Massa yo‘nalishga ega emas."],
   ["Faqat vektor moduli berilsa yo‘nalish aniqlanadimi?","Yo‘q","Har doim","Faqat modul juft bo‘lsa","Bir modul turli yo‘nalishda mumkin."],
   ["Bitta komponent ishorasi almashsa modul?","Saqlanadi","Manfiylashadi","Ikki baravar","Kvadrat ishorani yo‘qotadi."],
  ],
 },
 {
  id: "first30-3", term: ["Sanoq boshi","Начало отсчёта","Origin"], theory: "Sanoq boshini almashtirganda o‘q yo‘nalishi o‘zgarmasa, yangi koordinata eski koordinatadan yangi boshning eski koordinatasini ayirish bilan topiladi. Jismning o‘zi ko‘chmaydi.",
  formula: "x = p − o", inputs: ["p (eski koordinata, m)","o (yangi bosh, m)"], unit: "m",
  cases: [[8,3],[3,5],[-4,-6],[6,-2]], calculate: (a, b) => a-b,
  questions: [
   ["Jism yangi boshda bo‘lsa x?","0","Har doim musbat","Har doim manfiy","p=o."],
   ["p=3 m va o=5 m bo‘lsa x qaysi tomonda?","Manfiy tomonda","Musbat tomonda","Aynan boshda","Jism yangi boshdan chapda."],
   ["Sanoq boshini almashtirish jismni harakatlantiradimi?","Yo‘q","Ha","Faqat x katta bo‘lsa","Faqat koordinata ifodasi o‘zgaradi."],
  ],
 },
 {
  id: "first30-4", term: ["Siljish","Перемещение","Displacement"], theory: "Siljish yakuniy va boshlang‘ich koordinatalar ayirmasi. Masofa jami yo‘l uzunligidir. Dastlabki nuqtaga qaytilsa masofa musbat bo‘lishi mumkin, siljish nol.",
  formula: "Δx = x₂ − x₁", inputs: ["x₁ (m)","x₂ (m)"], unit: "m",
  cases: [[1,5],[8,3],[-2,4],[5,5]], calculate: (a, b) => b-a,
  questions: [
   ["Manfiy siljish nimani aytadi?","Musbatga teskari yo‘nalish","Yo‘l uzunligi manfiy","Jism yo‘q","Siljish ishorali."],
   ["x₁=8 m, x₂=3 m bo‘lsa siljish?","−5 m","5 m","11 m","3−8=−5."],
   ["Qaytib kelganda qaysi biri musbat bo‘lishi mumkin?","Bosib o‘tilgan masofa","Noldan farqli siljish","Yakuniy va boshlang‘ich nuqtalar farqi","Yo‘l hisobda saqlanadi."],
  ],
 },
 {
  id: "first30-6", term: ["Erkin tushish tezligi","Скорость свободного падения","Free-fall speed"], theory: "Jism tinchdan, havo qarshiligisiz tushsa v=gt. Yer yuziga yaqin g taxminan 9.8 m/s². Past musbat deb olingan va jism hali to‘siqqa urilmagan.",
  formula: "v = g × t", inputs: ["g (m/s²)","t (s)"], unit: "m/s",
  cases: [[9.8,2],[10,3],[10,1],[10,4]], calculate: (a, b) => a*b,
  questions: [
   ["Qaysi ta’sir hisobga olinmaydi?","Havo qarshiligi","Yer tortishi","Vaqt","Ideal erkin tushish modeli."],
   ["Vakuumda bir xil joyda turli massalarning g si?","Bir xil","Og‘irrog‘ida katta","Nol","g massa bilan o‘zgarmaydi."],
   ["Boshlang‘ich tezlik mavjud bo‘lsa v=gt yetarlimi?","Yo‘q, boshlang‘ich tezlik ham kerak","Ha, har doim","Faqat Yerda","Umumiy holatda v=v₀+gt."],
  ],
 },
 {
  id: "first30-7", term: ["Gravitatsion kuch","Сила тяжести","Gravitational force"], theory: "Yer yaqinida tortishish kuchi pastga ta’sir qiladi va moduli mg. Tayanchga ta’sir qiladigan og‘irlik tezlanayotgan tizimda mg ga teng bo‘lishi shart emas. Hisob gravitatsion kuch uchun.",
  formula: "F = m × g", inputs: ["m (kg)","g (m/s²)"], unit: "N",
  cases: [[2,10],[5,9.8],[3,10],[4,10]], calculate: (a, b) => a*b,
  questions: [
   ["Massa birligi?","kg","N","J","Kilogramm massa uchun."],
   ["Bir xil g da massa ikki baravar bo‘lsa kuch?","Ikki baravar","O‘zgarmaydi","To‘rt baravar","F chiziqli bog‘langan."],
   ["Kuchning yo‘nalishi Yer yaqinida?","Yer markazi tomonga","Har doim sharqqa","Sirtga parallel","Gravitatsion jalb qilish pastga."],
  ],
 },
 {
  id: "first30-8", term: ["Sirpanish ishqalanishi","Трение скольжения","Kinetic friction"], theory: "Sirpanish ishqalanishi sirtlarning nisbiy sirpanishiga qarshi yo‘naladi. Oddiy modelda miqdor μN, N sirtga tik tayanch kuchi. Statik ishqalanish zarur qiymatga, maksimal chegaragacha o‘zgaradi.",
  formula: "F = μ × N", inputs: ["μ (koeffitsiyent)","N (tayanch kuchi)"], unit: "N",
  cases: [[0.3,20],[0.4,50],[0.2,40],[0.3,40]], calculate: (a, b) => a*b,
  questions: [
   ["μ qaysi birlikda?","Birliksiz","Nyuton","Metr","Kuchlar nisbati."],
   ["Tayanch kuchi ikki baravar, μ bir xil. Sirpanish kuchi?","Ikki baravar","To‘rt baravar","O‘zgarmaydi","N ko‘paytuvchi."],
   ["Statik ishqalanish doim maksimalmi?","Yo‘q","Ha","Faqat g=10 bo‘lsa","Tashqi kuchga moslasha oladi."],
  ],
 },
 {
  id: "first30-9", term: ["Elastik kuch","Сила упругости","Elastic force"], theory: "Chiziqli elastik sohada prujina muvozanatga qaytaruvchi kuch beradi. Kuch moduli k × abs(x). Cho‘zilish yoki siqilish ishorasi modulga ta’sir qilmaydi. Model chiziqli elastik sohada amal qiladi.",
  formula: "F = k × abs(x)", inputs: ["k (N/m)","x (m)"], unit: "N",
  cases: [[100,0.02],[200,-0.03],[150,0.02],[100,0.05]], calculate: (a, b) => a*Math.abs(b),
  questions: [
   ["k ning birligi?","N/m","N·m","J/s","Kuchni cho‘zilishga bo‘lamiz."],
   ["Cho‘zilgan prujina kuchi qayerga yo‘naladi?","Muvozanatga","Cho‘zilish tomonga","Har doim tepaga","Tiklovchi kuch."],
   ["Formula istalgan deformatsiyaga amal qiladimi?","Yo‘q, chiziqli elastik sohaga","Ha","Faqat x manfiyda","Katta deformatsiyada bog‘lanish o‘zgaradi."],
  ],
 },
 {
  id: "first30-10", term: ["Potensial energiya","Потенциальная энергия","Potential energy"], theory: "Nol sathdan h balandlikdagi energiya mgh. Mashqlarda g=10 m/s². Nol sath o‘zgarsa son qiymati ham o‘zgaradi, ikki nuqta energiyalari farqi saqlanadi.",
  formula: "Eₚ = m × 10 × h", inputs: ["m (kg)","h (m)"], unit: "J",
  cases: [[2,3],[4,5],[2,2],[3,3]], calculate: (a, b) => 10*a*b,
  questions: [
   ["h qayerdan o‘lchanadi?","Tanlangan nol sathdan","Har doim dengizdan","Jism hajmidan","Nol sath tanlanadi."],
   ["Balandlik kamayganda energiya?","Kamayadi","Ortadi","Har doim o‘zgarmaydi","E balandlikka bog‘liq."],
   ["Bir xil balandlikda massa ikki baravar. Natija?","Ikki baravar","To‘rt baravar","Yarim","E massaga proporsional."],
  ],
 },
 {
  id: "first30-11", term: ["Energiya saqlanishi","Сохранение энергии","Energy conservation"], theory: "Izolyatsiyalangan tizimda umumiy energiya saqlanadi. Ishqalanishsiz modelda mexanik energiya ham saqlanadi. Ishqalanish bo‘lsa mexanik energiyaning bir qismi ichki energiyaga o‘tishi mumkin.",
  formula: "Eₖ = Eₜ − Eₚ", inputs: ["Eₜ (mexanik, J)","Eₚ (potensial, J)"], unit: "J",
  cases: [[30,10],[50,20],[60,45],[40,10]], calculate: (a, b) => a-b,
  questions: [
   ["Ishqalanishda mexanik energiya qayerga o‘tishi mumkin?","Ichki energiyaga","Yo‘q bo‘lib ketadi","Faqat potensialga","Energiya shaklini o‘zgartiradi."],
   ["Jami 40 J, kinetik 30 J. Potensial?","10 J","70 J","1200 J","40−30."],
   ["Mexanik jami doimiy, potensial ortsa kinetik?","Kamayadi","Ortadi","O‘zgarmaydi","Yig‘indi bir xil."],
  ],
 },
 {
  id: "first30-12", term: ["Jami impuls","Суммарный импульс","Total momentum"], theory: "Bir o‘qdagi impulslar ishora bilan qo‘shiladi. Tashqi natijaviy impuls nol bo‘lsa, to‘qnashuvdan oldin va keyin jami bir xil. Noelastik to‘qnashuvda kinetik energiya saqlanmasligi mumkin.",
  formula: "p = p₁ + p₂", inputs: ["p₁ (kg·m/s)","p₂ (kg·m/s)"], unit: "kg·m/s",
  cases: [[6,-2],[8,-3],[5,-5],[2,7]], calculate: (a, b) => a+b,
  questions: [
   ["+5 va −5 ning jami?","0","10","−10","Teskari komponentlar bekor bo‘ladi."],
   ["Noelastik to‘qnashuvda kinetik energiya doim saqlanadimi?","Yo‘q","Ha","Faqat tezlik katta bo‘lsa","Bir qismi ichki energiyaga o‘tishi mumkin."],
   ["Manfiy impuls nimani anglatadi?","O‘qning manfiy yo‘nalishi","Manfiy massa","Manfiy vaqt","Impuls vektor."],
  ],
 },
 {
  id: "first30-13", term: ["Aylana tezligi","Скорость движения по окружности","Circular speed"], theory: "Bir sikldagi yo‘l 2πr. Davrga bo‘lsak chiziqli tezlik moduli chiqadi. Tezlik urinma bo‘ylab, markazga intilma tezlanish markazga yo‘naladi.",
  formula: "v = 2π × r / T", inputs: ["r (m)","T (s)"], unit: "m/s",
  cases: [[3,2],[2,4],[2,2],[3,4]], calculate: (a, b) => 2*Math.PI*a/b,
  questions: [
   ["Tezlik vektori qayerga yo‘naladi?","Aylana urinmasiga","Markazga","Tashqariga radial","Shu ondagi harakat yo‘nalishi urinma."],
   ["Davr ikki baravar, radius o‘zgarmasa tezlik?","Yarmi","Ikki baravar","O‘zgarmaydi","T maxrajda."],
   ["Bir aylanishda bosilgan yo‘l?","2πr","πr²","2r","Bu aylana uzunligi."],
  ],
 },
 {
  id: "first30-14", term: ["Chastota","Частота","Frequency"], theory: "Chastota sekunddagi sikllar soni. Tugagan sikllarni sanab, vaqtga bo‘ling. Bitta siklning davomiyligi davr. Chastota davrga teskari.",
  formula: "f = n / t", inputs: ["n (sikl)","t (s)"], unit: "Hz",
  cases: [[10,2],[12,3],[20,4],[15,5]], calculate: (a, b) => a/b,
  questions: [
   ["1 Hz nimani bildiradi?","Sekundiga bitta sikl","Siklga bitta metr","Soatiga bitta sikl","Hz=s⁻¹."],
   ["Bir xil vaqtda sikl ko‘paysa f?","Ortadi","Kamayadi","O‘zgarmaydi","Sikl soni suratda."],
   ["f va T munosabati?","f=1/T","f=T","f=T²","Ular teskari kattaliklar."],
  ],
 },
 {
  id: "first30-15", term: ["Davr","Период","Period"], theory: "Davr bitta sikl davomiyligi. Ko‘p sikl uchun jami vaqtni sikllar soniga bo‘ling. Bir sikl yakuni ayni holat va harakat yo‘nalishi qaytganida qayd etiladi.",
  formula: "T = t / n", inputs: ["t (s)","n (to‘liq sikl)"], unit: "s",
  cases: [[4,8],[12,6],[10,5],[9,6]], calculate: (a, b) => a/b,
  questions: [
   ["T birligi?","s","Hz","N","Davr vaqt oralig‘i."],
   ["6 sikl 12 s da bo‘lsa T?","2 s","72 s","0.5 s","12÷6."],
   ["T ikki baravar bo‘lsa f?","Yarmi","Ikki baravar","O‘zgarmaydi","f=1/T."],
  ],
 },
 {
  id: "first30-16", term: ["Arximed kuchi","Сила Архимеда","Buoyant force"], theory: "Tinch suyuqlikda ko‘taruvchi kuch siqib chiqarilgan suyuqlik og‘irligiga teng. g=10 m/s² deb olingan. Qisman botgan jism uchun faqat botgan hajm olinadi.",
  formula: "F = ρ × 10 × V", inputs: ["ρ (kg/m³)","V (siqib chiqarilgan, m³)"], unit: "N",
  cases: [[1000,0.01],[900,0.02],[1000,0.03],[800,0.01]], calculate: (a, b) => 10*a*b,
  questions: [
   ["F qayerga yo‘naladi?","Yuqoriga","Pastga","Doim yon tomonga","Bosim pastroqda katta."],
   ["Qisman botgan jismda qaysi hajm olinadi?","Suyuqlik siqib chiqarilgan hajm","Doim jismning to‘liq hajmi","Idish hajmi","Faqat botgan qism suyuqlikni siqadi."],
   ["ρ=1000, V=0.002 va g=10 bo‘lsa F?","20 N","2 N","200 N","1000×10×0.002=20."],
  ],
 },
 {
  id: "first30-17", term: ["Harorat farqi","Разность температур","Temperature difference"], theory: "Harorat termik holatni bildiradi. Absolyut harorat uchun T(K)=t(°C)+273.15. Ikki harorat ayirmasida 273.15 qisqaradi, shuning uchun 7 °C o‘zgarish 7 K o‘zgarish bilan teng.",
  formula: "ΔT = T₂ − T₁", inputs: ["T₁ (°C)","T₂ (°C)"], unit: "K",
  cases: [[18,25],[25,19],[-2,5],[20,22]], calculate: (a, b) => b-a,
  questions: [
   ["0 °C necha K?","273.15 K","0 K","100 K","Absolyut haroratga 273.15 qo‘shiladi."],
   ["Harorat farqini K da yozishda 273.15 qo‘shiladimi?","Yo‘q","Ha","Faqat sovishda","Ayirmada ikkala ofset qisqaradi."],
   ["Sovishda ΔT qanday?","Manfiy","Doim musbat","Har doim nol","Yakuniy harorat pastroq."],
  ],
 },
 {
  id: "first30-18", term: ["Issiqlik miqdori","Количество теплоты","Heat transferred"], theory: "Faza o‘zgarmasa Q=mcΔT. Mashqlarda c=400 J/(kg·K) deb olingan. Musbat ΔT isitilishni, manfiy ΔT sovishni bildiradi. Erish yoki bug‘lanish uchun alohida faza modeli kerak.",
  formula: "Q = m × 400 × ΔT", inputs: ["m (kg)","ΔT (K)"], unit: "J",
  cases: [[2,3],[0.5,10],[3,2],[1,8]], calculate: (a, b) => 400*a*b,
  questions: [
   ["c nimani bildiradi?","Solishtirma issiqlik sig‘imini","Jism tezligini","Qarshilikni","Bir kg ni bir K ga isitish energiyasi."],
   ["Massa ikki baravar, qolganlari teng. Q?","Ikki baravar","Yarmiga tushadi","O‘zgarmaydi","Q massaga proporsional."],
   ["Manfiy ΔT qaysi holat?","Sovish","Qizish","Massa yo‘q","Yakuniy harorat pastroq."],
  ],
 },
 {
  id: "first30-19", term: ["To‘lqin uzunligi","Длина волны","Wavelength"], theory: "To‘lqin uzunligi bir xil fazadagi qo‘shni nuqtalar masofasi. To‘lqin bir davrda λ yo‘l bosadi, shuning uchun v=fλ. Bir xil tezlikda chastota oshsa uzunlik qisqaradi.",
  formula: "λ = v / f", inputs: ["v (m/s)","f (Hz)"], unit: "m",
  cases: [[12,3],[30,5],[20,5],[24,6]], calculate: (a, b) => a/b,
  questions: [
   ["f birligi?","Hz","m","s","Chastota sekundga teskari."],
   ["v o‘zgarmasa f ikki baravar bo‘lsa λ?","Yarmiga tushadi","Ikki baravar","O‘zgarmaydi","f maxrajda."],
   ["Ikki yonma-yon cho‘qqi oralig‘i?","Bitta to‘lqin uzunligi","Yarim davrning o‘zi","Har doim bitta metr","Cho‘qqilarda faza bir xil."],
  ],
 },
 {
  id: "first30-20", term: ["Qaytgan nurning sirtga burchagi","Угол отражения","Angle of reflection"], theory: "Tekis oynada tushish va qaytish burchagi normaldan o‘lchansa teng. Normal sirtga tik, α=90°. Sirtdan o‘lchangan qaytish burchagi 90°−θ. Mashqlarda aynan sirtdan burchak so‘raladi.",
  formula: "φ = α − θ", inputs: ["α (normal va sirt, °)","θ (normaldan tushish, °)"], unit: "°",
  cases: [[90,30],[90,45],[90,20],[90,60]], calculate: (a, b) => a-b,
  questions: [
   ["Normal sirtga nisbatan qaysi yo‘nalishda?","Tik","Parallel","45°","Normal perpendikulyar."],
   ["Normaldan tushish 30° bo‘lsa normaldan qaytish?","30°","60°","90°","Qonunda ikkalasi normaldan o‘lchanadi."],
   ["Tushayotgan nur normal bo‘ylab kelsa qanday qaytadi?","Ayni chiziq bo‘ylab teskari","Sirtga parallel","Har doim 45°","Normalga nisbatan burchak 0°."],
  ],
 },
 {
  id: "first30-21", term: ["Sinish burchagi","Угол преломления","Angle of refraction"], theory: "Nurning ikki muhit chegarasidan o‘tishi Snell qonuniga bo‘ysunadi. Birinchi muhit n₁=1 deb olinadi. Burchaklar normaldan o‘lchanadi. Kattaroq sinish ko‘rsatkichiga o‘tganda nur normalga yaqinlashadi.",
  formula: "θ₂ = arcsin(sin θ₁ / n₂)", inputs: ["θ₁ (°)","n₂ (ikkinchi muhit)"], unit: "°",
  cases: [[30,1.5],[45,1.5],[30,1.2],[30,1.8]], calculate: (a, b) => Math.asin(Math.sin(a*Math.PI/180)/b)*180/Math.PI,
  questions: [
   ["Snell qonunida burchak qayerdan?","Normaldan","Sirt bo‘ylab","Istalgan o‘qdan","Ikkala muhitda bir xil normal."],
   ["n₂>n₁ bo‘lsa nur qayerga og‘adi?","Normalga yaqin","Normaldan uzoq","Har doim sirtga parallel","Sinish burchagi kichikroq chiqadi."],
   ["Normal bo‘ylab kirganda yo‘nalish?","O‘zgarmaydi","90° buriladi","Tasodifiy","Sinus nol bo‘lib qoladi."],
  ],
 },
 {
  id: "batch-b-1", term: ["Jism impulsi","Импульс тела","Momentum"], theory: "Impuls massa va tezlik vektori ko‘paytmasi. Bir o‘qda tezlik ishorasi impulsga o‘tadi. Teskari yo‘nalishdagi tezlikning miqdori bir xil bo‘lsa, impuls moduli ham saqlanadi.",
  formula: "p = m × v", inputs: ["m (kg)","v (m/s)"], unit: "kg·m/s",
  cases: [[3,4],[5,-2],[2,6],[4,2]], calculate: (a, b) => a*b,
  questions: [
   ["Impuls qaysi yo‘nalishda?","Tezlik bilan bir xil","Faqat yuqoriga","Tezlikka tik","Massa musbat."],
   ["Tinch jism impulsi?","Nol","Massaga teng","Cheksiz","v=0."],
   ["Massani ikki baravar, tezlikni yarim qilsak modul?","Saqlanadi","To‘rt baravar","Yarim","Ko‘paytmada nisbatlar bekor bo‘ladi."],
  ],
 },
 {
  id: "batch-b-3", term: ["O‘rtacha quvvat","Средняя мощность","Average power"], theory: "O‘rtacha quvvat bajarilgan ishni vaqtga bo‘ladi. Bir vatt sekundiga bir joulga teng. Ish bir xil bo‘lsa qisqaroq vaqt kattaroq quvvat demakdir.",
  formula: "P = W / t", inputs: ["W (J)","t (s)"], unit: "W",
  cases: [[60,3],[120,8],[80,4],[90,3]], calculate: (a, b) => a/b,
  questions: [
   ["1 W nimaga teng?","1 J/s","1 J·s","1 N·s","Energiyaning uzatilish tezligi."],
   ["Bir xil ish ikki baravar uzoq bajarilsa quvvat?","Yarmi","Ikki baravar","O‘zgarmaydi","Vaqt maxrajda."],
   ["50 W 2 s davom etsa ish?","100 J","25 J","52 J","W=P×t."],
  ],
 },
 {
  id: "batch-b-4", term: ["Zichlik","Плотность","Density"], theory: "Zichlik birlik hajmga to‘g‘ri keladigan massa. Bir jinsli materialdan kattaroq bo‘lak olsa ham massa va hajm bir nisbatda o‘sadi. Zichlik massaning o‘zi emas.",
  formula: "ρ = m / V", inputs: ["m (kg)","V (m³)"], unit: "kg/m³",
  cases: [[800,2],[1200,3],[500,2],[900,3]], calculate: (a, b) => a/b,
  questions: [
   ["Bir jinsli blokni ikkiga bo‘lsak zichlik?","Saqlanadi","Yarmi","Ikki baravar","Massa va hajm bir nisbatda kamayadi."],
   ["Qaysi SI birlik?","kg/m³","m³/kg","N·m","Massa hajmga bo‘linadi."],
   ["500 kg/m³ materialning 2 m³ massasi?","1000 kg","250 kg","502 kg","m=ρV."],
  ],
 },
 {
  id: "batch-b-5", term: ["Sirt bosimi","Давление","Pressure"], theory: "Bir tekis taqsimlangan tik kuch sirt yuzasiga bo‘linsa bosim chiqadi. Bir xil kuch kichik yuzada katta bosim beradi. Kuch sirtga tik bo‘lmasa uning tik komponenti olinadi.",
  formula: "p = F / A", inputs: ["F (normal kuch, N)","A (m²)"], unit: "Pa",
  cases: [[100,2],[150,3],[80,4],[100,5]], calculate: (a, b) => a/b,
  questions: [
   ["1 Pa nimaga teng?","1 N/m²","1 N·m","1 m²/N","Kuch yuzaga bo‘linadi."],
   ["Bir xil kuchda yuza yarmiga tushsa bosim?","Ikki baravar","Yarmi","O‘zgarmaydi","Yuza maxrajda."],
   ["Kuch qiya bo‘lsa qaysi komponent olinadi?","Sirtga tik","Faqat parallel","Har ikkisi yig‘indisi","Bosim normal kuchdan keladi."],
  ],
 },
 {
  id: "batch-a-1", term: ["O‘rtacha tezlanish","Среднее ускорение","Average acceleration"], theory: "Bir o‘qda o‘rtacha tezlanish tezlik komponentining yakuniy va boshlang‘ich farqini vaqtga bo‘lish bilan topiladi. Manfiy tezlanish koordinata yo‘nalishiga tegishli va har doim sekinlashish degani emas.",
  formula: "a = Δv / t", inputs: ["Δv (m/s)","t (s)"], unit: "m/s²",
  cases: [[12,4],[-10,5],[12,6],[20,5]], calculate: (a, b) => a/b,
  questions: [
   ["Tezlik o‘zgarmasa Δv?","0","Musbat","Tezlikning o‘zi","Ayirma nol."],
   ["Tezlik −3 m/s, tezlanish −2 m/s². Modul qisqa vaqtda?","Ortadi","Kamayadi","Doim o‘zgarmaydi","Vektorlar bir tomonda."],
   ["5 dan 17 m/s ga o‘tish uchun Δv?","12 m/s","22 m/s","−12 m/s","Yakuniydan boshlang‘ich ayiriladi."],
  ],
 },
 {
  id: "batch-a-2", term: ["Natijaviy kuch","Равнодействующая сила","Net force"], theory: "O‘zgarmas massali jismda natijaviy kuch ma. Bir o‘qda kuchning ishorasi tezlanish bilan bir xil. Yakka kuch emas, barcha kuchlarning vektor yig‘indisi qo‘llanadi.",
  formula: "F = m × a", inputs: ["m (kg)","a (m/s²)"], unit: "N",
  cases: [[2,4],[5,-2],[3,2],[4,3]], calculate: (a, b) => a*b,
  questions: [
   ["Bir-biriga qarshi 5 va 5 N kuchlar yig‘indisi?","Nol","10 N","25 N","Yo‘nalishlari qarama-qarshi."],
   ["Kuch 6 N, massa 3 kg. Tezlanish?","2 m/s²","18 m/s²","9 m/s²","a=F/m."],
   ["Tezlanish yo‘nalishi nimaga mos?","Natijaviy kuchga","Har doim tezlikka","Har doim pastga","Massa musbat."],
  ],
 },
 {
  id: "batch-a-3", term: ["Kinetik energiya","Кинетическая энергия","Kinetic energy"], theory: "Harakatdagi jismning klassik kinetik energiyasi mv²/2. Tezlik ishorasi energiyani manfiy qilmaydi. Tezlik ikki baravar oshsa energiya to‘rt baravar oshadi.",
  formula: "E = m × v² / 2", inputs: ["m (kg)","v (m/s)"], unit: "J",
  cases: [[2,3],[4,5],[2,4],[3,3]], calculate: (a, b) => a*b*b/2,
  questions: [
   ["Tezlik ikki baravar, massa teng. Energiya?","To‘rt baravar","Ikki baravar","Yarmi","Tezlik kvadratga oshiriladi."],
   ["v=0 bo‘lsa energiya?","Nol","m/2","Har doim 1 J","v²=0."],
   ["v va −v energiyalari?","Teng","Manfiyga teskari","Faqat massa nol bo‘lsa","Kvadrat ishorani yo‘qotadi."],
  ],
 },
 {
  id: "foundation-01", term: ["O‘rtacha yo‘l tezligi","Средняя путевая скорость","Average speed"], theory: "O‘rtacha yo‘l tezligi jami bosib o‘tilgan masofani jami vaqtga bo‘ladi. To‘xtagan vaqtingiz safarga kirsa, u ham maxrajda hisoblanadi. Alohida bo‘lak tezliklarining oddiy o‘rtachasi har doim mos emas.",
  formula: "v = s / t", inputs: ["s (m)","t (s)"], unit: "m/s",
  cases: [[100,20],[150,30],[80,20],[90,15]], calculate: (a, b) => a/b,
  questions: [
   ["To‘xtash safar vaqtiga kirsa qayerga qo‘shiladi?","Jami vaqtga","Masofaga","Tezlikka","To‘xtash paytida masofa ortmaydi."],
   ["Bosib o‘tgan masofa va siljish ayni kattalikmi?","Yo‘q","Har doim","Faqat tezlik katta bo‘lsa","Masofa yo‘l bo‘ylab sanaladi."],
   ["120 m va 20 s bo‘lsa o‘rtacha tezlik?","6 m/s","2.4 m/s","2400 m/s","120÷20."],
  ],
 },
];
const topicsById = new Map(topics.map(topic => ['physics-' + topic.id, topic]));

export function expandPhysicsLesson(lesson: Lesson): Lesson {
 const topic = topicsById.get(lesson.id);
 if (!topic) return lesson;
 const original = lesson.quiz[0];
 const alternatives = original.choices.filter((_, index) => index !== original.correct);
 const first: CalculationTopic['questions'][number] = [
  original.question, original.choices[original.correct], alternatives[0], alternatives[1], original.explanation,
 ];
 const expanded = calculationLesson('physics', {
  ...topic,
  title: lesson.title,
  module: lesson.module,
  prerequisite: 'Formuladagi belgilarni o‘qing va berilgan kattaliklarning birliklarini bir xil tizimga keltiring.',
  review: 'reviewed',
  questions: [first, ...topic.questions],
 });
 return { ...expanded, level: lesson.level };
}
