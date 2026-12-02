import { expandFoundationCalculation, type FoundationCalculation } from './foundation-calculation';
import type { Lesson } from './model';

const topics: FoundationCalculation[] = [
 {
  id: "first30-1", term: ["Xotira budjeti","Бюджет памяти","Memory budget"], theory: "ECU dastur ko‘rsatmalarini va ish ma’lumotlarini xotirada saqlaydi. Oddiy budjetda alohida qismlar hajmi qo‘shiladi. Yuklovchi va zaxira mintaqalari qo‘shilsa umumiy talab yana ortadi. Bu virtual hajm hisobi.",
  formula: "S = P + D", inputs: ["P (dastur, kB)","D (ma’lumot, kB)"], unit: "kB",
  cases: [[100,20],[200,32],[96,20],[115,30]], calculate: (a, b) => a+b,
  questions: [
   ["Ishchi xotiraning odatiy vazifasi?","Vaqtinchalik hisob natijalarini saqlash","Bosimni bevosita o‘lchash","Quvvat ishlab chiqarish","Hisob paytida oraliq ma’lumot saqlanadi."],
   ["Joy ajratilgan, lekin ishlatilmagan bo‘lsa nima?","Hisobda zaxira sifatida ko‘rsatiladi","Doim dastur ko‘rsatmasi","Faqat tok o‘lchovi","Budjet tarkibi aniqlashtiriladi."],
   ["kB va B aynan bir birlikmi?","Yo‘q","Ha","Faqat blok kichik bo‘lsa","kB odatda 1000 B."],
  ],
 },
 {
  id: "first30-2", term: ["Flash sahifasi hajmi","Объём страниц flash","Flash page capacity"], theory: "Flash quvvat uzilganda ma’lumotni saqlaydi. O‘qish, yozish va o‘chirish granulyatsiyasi qurilmaga bog‘liq. Teng hajmli sahifalar uchun jami sig‘im sahifa soni bilan o‘lchamining ko‘paytmasi. Bu faqat virtual xotira modeli.",
  formula: "S = N × L", inputs: ["N (sahifa)","L (B/sahifa)"], unit: "B",
  cases: [[4,256],[6,512],[8,256],[4,1024]], calculate: (a, b) => a*b,
  questions: [
   ["Flash uchuvchanmi?","Yo‘q","Ha","Faqat batareya zaryadli bo‘lsa","Quvvatsiz ma’lumotni saqlaydi."],
   ["Yozish sahifasi va o‘chirish bloki doim tengmi?","Yo‘q, qurilmaga bog‘liq","Ha","Ikkalasi har doim 1 B","Amallar granulyatsiyasi turlicha."],
   ["4 ta 256 B sahifa qancha?","1024 B","260 B","64 B","4×256."],
  ],
 },
 {
  id: "first30-3", term: ["RAM buferi","Буфер в оперативной памяти","RAM buffer"], theory: "RAM odatda tezkor va uchuvchan xotira. Namunalarning vaqtinchalik buferi uchun har yozuv egallagan bayt soni hisoblanadi. Bu modelda qo‘shimcha metadata va tekislanish joyi olinmagan.",
  formula: "S = N × L", inputs: ["N (namuna)","L (B/namuna)"], unit: "B",
  cases: [[10,4],[25,8],[40,4],[30,8]], calculate: (a, b) => a*b,
  questions: [
   ["RAM quvvat uzilganda odatda saqlanadimi?","Yo‘q","Ha, doimo","Faqat namuna juft bo‘lsa","Uchuvchan xotira."],
   ["Bufer nima uchun?","Vaqtinchalik namunalarni tutish uchun","Har doim firmware o‘chirish uchun","Tarmoq kuchlanishini oshirish uchun","Ma’lumot ishlovga qadar saqlanadi."],
   ["Metadata bo‘lsa hajm nima qiladi?","Ortiqcha baytlar qo‘shiladi","Nolga tushadi","Har doim yarmiga tushadi","Amaldagi yozuv kengayadi."],
  ],
 },
 {
  id: "first30-4", term: ["Elektron xotira yozuvlari soni","Число записей EEPROM","EEPROM write count"], theory: "EEPROM energiyaga qaram bo‘lmagan xotira. Yozish sikllari chegaralangan va muddat qurilma sharoitiga bog‘liq. Virtual takror yozish sanog‘i kunlar bilan kunlik qayd sonining ko‘paytmasi.",
  formula: "N = d × n", inputs: ["d (kun)","n (yozuv/kun)"], unit: "yozuv",
  cases: [[10,5],[30,4],[10,10],[20,8]], calculate: (a, b) => a*b,
  questions: [
   ["Yozish chegarasi barcha EEPROM da bir xilmi?","Yo‘q","Ha","Har doim 100","Ishlab chiqaruvchi ma’lumotiga bog‘liq."],
   ["O‘qish va yozish ayni amalmi?","Yo‘q","Ha","Faqat elektr o‘chiqda","Holat faqat yozishda yangilanadi."],
   ["Bir xil kun, yozuv ikki baravar. Jami?","Ikki baravar","O‘zgarmaydi","To‘rt baravar","Chiziqli bog‘lanish."],
  ],
 },
 {
  id: "first30-5", term: ["Ishorasiz sonlar","Беззнаковое число","Unsigned number"], theory: "n bit ishorasiz kodlar 0 dan 2ⁿ−1 gacha. Eng yuqoridan k-o‘rindagi qiymat 2ⁿ−k. Masalan, k=2 maksimumdan bir kichik son. Matematik modelda k 1 dan 2ⁿ gacha.",
  formula: "M = 2ⁿ − k", inputs: ["n (bit)","k (eng yuqoridan o‘rin, 1 dan)"], unit: "birlik",
  cases: [[8,1],[6,1],[7,1],[8,2]], calculate: (a, b) => 2**a-b,
  questions: [
   ["0 hisobga kiradimi?","Ha","Yo‘q","Faqat n=0 bo‘lsa","Minimal kod 0."],
   ["n=4 da nechta kod?","16","15","4","2⁴."],
   ["4 bitning eng katta soni?","15","16","8","2⁴−1."],
  ],
 },
 {
  id: "first30-6", term: ["Ishorali sonlar","Знаковое число","Signed number"], theory: "n bit two’s complement shaklida chegaralar −2^(n−1) va 2^(n−1)−1. Yuqoridan k-o‘rindagi qiymat shu maksimumdan k−1 ga kichik. Manfiy tomonda nol hisobiga bitta ortiq qiymat bor.",
  formula: "M = 2^(n − 1) − k", inputs: ["n (bit)","k (yuqoridan o‘rin, 1 dan)"], unit: "birlik",
  cases: [[8,1],[6,1],[7,1],[8,2]], calculate: (a, b) => 2**(a-1)-b,
  questions: [
   ["8 bit minimum qaysi?","−128","−127","0","−2⁷."],
   ["4 bit maksimum qaysi?","7","8","15","2³−1."],
   ["Bu qoida barcha signed formatlarga amal qiladimi?","Yo‘q, two’s complement uchun","Ha","Faqat 8 bit bo‘lsa boshqa","Boshqa taqdimotlar chegarasi farq qilishi mumkin."],
  ],
 },
 {
  id: "first30-7", term: ["Kichik bayt avval","Порядок little-endian","Little-endian decoding"], theory: "Little-endian 16 bitli ishorasiz qiymatda kichik og‘irlikdagi bayt birinchi keladi. Ikkinchi bayt 256 ga ko‘payadi. Big-endian da yuqori og‘irlikdagi bayt avval keladi. Bayt tartibi formatdan olinadi.",
  formula: "v = L + 256 × H", inputs: ["L (birinchi bayt)","H (ikkinchi bayt)"], unit: "birlik",
  cases: [[1,2],[52,18],[30,1],[1,3]], calculate: (a, b) => a+256*b,
  questions: [
   ["Bayt tartibi nimani o‘zgartiradi?","Baytlarning vaznini talqin qilishni","Tok birligini","Bitlar sonini doim","Kod yozuvi to‘g‘ri tartibda o‘qiladi."],
   ["Little-endian da og‘ir bayt qayerda?","Ikkinchi","Birinchi","Yo‘q","Birinchi pastki bayt."],
   ["L=255 va H=0 natija?","255","65280","0","H ko‘paytmasi nol."],
  ],
 },
 {
  id: "first30-8", term: ["Bit niqobi","Битовая маска","Bit mask"], theory: "Bitma-bit AND ikkala tomondagi mos bit 1 bo‘lsa 1 beradi. Niqobda 1 saqlanadigan joy, 0 olib tashlanadigan joy. Misollar kichik virtual sonlarda.",
  formula: "y = x AND m", inputs: ["x (ishorasiz)","m (niqob)"], unit: "birlik",
  cases: [[12,8],[13,5],[14,2],[14,6]], calculate: (a, b) => a&b,
  questions: [
   ["1 AND 0 nima?","0","1","2","Ikki bit ham 1 bo‘lishi shart."],
   ["1 AND 1 nima?","1","0","2","Ikkalasi 1."],
   ["Barcha niqob bitlari 0 bo‘lsa natija?","Nol","X ning ayni o‘zi","Har doim 1","Har bit bekor qilinadi."],
  ],
 },
 {
  id: "first30-9", term: ["ADC ning ideal kvant qadami","Шаг АЦП","ADC quantization step"], theory: "ADC analog kirishni diskret kodlarga o‘tkazadi. n bitli ideal modelda 2ⁿ ta kod va U/2ⁿ nominal qadam bor. Millivolt uchun volt sonini 1000 ga ko‘paytiramiz. To‘liq o‘lchov aniqligi faqat bit soniga bog‘liq emas.",
  formula: "Δ = 1000 × U / 2ⁿ", inputs: ["U (diapazon, V)","n (bit)"], unit: "mV",
  cases: [[5,8],[4,10],[3,8],[5,10]], calculate: (a, b) => 1000*a/2**b,
  questions: [
   ["8 bit nechta daraja?","256","255","8","2⁸ daraja."],
   ["Bit ortsa ideal qadam?","Kamayadi","Ortadi","Har doim teng","Maxraj 2ⁿ kattalashadi."],
   ["Qadam signal shovqinini bekor qiladimi?","Yo‘q","Ha","Faqat 10 bitda","Shovqin o‘lchovga qo‘shilishi mumkin."],
  ],
 },
 {
  id: "first30-10", term: ["Signalning modeldan qoldig‘i","Остаток сигнала","Signal residual"], theory: "Shovqin foydali signalga qo‘shilgan istalmagan tebranish. Ma’lum tayanch qiymat bilan ayirma qoldiqni beradi. Bitta qoldiq shovqin, siljish yoki tayanch xatosidan kelishi mumkin. Bir nechta nuqta taqqoslanadi.",
  formula: "e = u − r", inputs: ["u (o‘lchov, V)","r (tayanch, V)"], unit: "V",
  cases: [[2.1,2],[1.9,2],[2.2,2],[1.7,2]], calculate: (a, b) => a-b,
  questions: [
   ["Ayirma manfiy bo‘lsa o‘lchov?","Tayanchdan past","Tayanchdan baland","Aynan teng","u−r manfiy."],
   ["Qoldiqning o‘zi sababni isbotlaydimi?","Yo‘q","Ha","Faqat volt bilan","Ko‘proq dalil kerak."],
   ["Tayanchga teng o‘lchov qoldig‘i?","Nol","Tayanchga teng","Yig‘indi","Teng qiymatlar ayiriladi."],
  ],
 },
 {
  id: "first30-11", term: ["Ikki nuqtali filtr","Фильтр по двум отсчётам","Two-sample average filter"], theory: "Oddiy ikki nuqtali filtr ketma-ket ikki namunaning o‘rtachasini oladi. Tasodifiy tebranishni yumshatishi mumkin, lekin signal sakrashini ham yumshatadi va kechikish hosil qiladi.",
  formula: "y = (x₁ + x₂) / 2", inputs: ["x₁ (V)","x₂ (V)"], unit: "V",
  cases: [[2,4],[4,8],[2,6],[4,6]], calculate: (a, b) => (a+b)/2,
  questions: [
   ["Ikki teng qiymat o‘rtachasi?","Shu qiymat","Ikki baravar","Nol","Teng qiymatlar yig‘indisi ikkiga bo‘linadi."],
   ["Filtr barcha shovqinni yo‘qotadimi?","Yo‘q","Ha","Faqat kuchlanish nol bo‘lsa","Turli shovqin turiga ta’siri turlicha."],
   ["Signal tez o‘zgarsa katta oyna nima qilishi mumkin?","O‘zgarishni xiralashtiradi","Har doim kuchaytiradi","Chastotani aniq ikki baravar qiladi","Filtr javobi sekinlashishi mumkin."],
  ],
 },
 {
  id: "first30-12", term: ["Virtual koeffitsiyent modeli","Коэффициент виртуальной модели","Virtual coefficient"], theory: "Simulyatsiyada o‘zgarmas k kirish qiymatini chiqish birligiga aylantiradi. Qaror yoki model sozlamasining ta’sirini mustaqil namunalarda solishtirish mumkin. Mashq haqiqiy ECU yozish yoki motor sozlashni o‘z ichiga olmaydi.",
  formula: "y = k × x", inputs: ["k (birlik/V)","x (V)"], unit: "birlik",
  cases: [[5,2],[4,3],[6,2],[2,4]], calculate: (a, b) => a*b,
  questions: [
   ["k nimani bildiradi?","Bir voltga chiqish qiymati","Kuchlanishning o‘zini","Namuna vaqtini","O‘lchov masshtabi."],
   ["x o‘zgarmasdan k oshsa y?","Ortadi","Kamayadi","O‘zgarmaydi","Model ko‘paytma."],
   ["Modelni qanday tekshiramiz?","Mustaqil namuna bilan","Faqat nomini o‘zgartirib","Faqat taxminni takrorlab","Tekshiruv alohida dalil talab qiladi."],
  ],
 },
 {
  id: "first30-13", term: ["Jadval kataklari","Ячейки таблицы","Table cells"], theory: "O‘quv jadvalida qator va ustun o‘qlari turli kirishlarni bildiradi. Har kesishmadagi katak chiqish qiymatini beradi. Teng qator uzunlikli to‘liq jadvalda kataklar soni qator×ustun.",
  formula: "N = r × c", inputs: ["r (qator)","c (ustun)"], unit: "katak",
  cases: [[3,4],[4,5],[5,4],[3,6]], calculate: (a, b) => a*b,
  questions: [
   ["O‘q nomi nima uchun kerak?","Kirish kattaligi va birlikni bilish","Katak rangini tanlash","Jadval hajmini doim ikki baravar qilish","Har ikki o‘qni o‘qish lozim."],
   ["Qator va ustun almashtirilsa katak soni?","Saqlanadi","Nol","Har doim ikki baravar","Ko‘paytma o‘rin almashtiradi."],
   ["N=12, r=3 bo‘lsa ustun?","4","9","36","12/3=4."],
  ],
 },
 {
  id: "first30-14", term: ["Chiziqli interpolatsiya","Линейная интерполяция","Linear interpolation"], theory: "Interpolatsiya ikki ma’lum nuqta orasida qiymat baholaydi. Chiziqli modelda chorak nuqta A dan B ga farqning choragini qo‘shish bilan topiladi. Oraliqdan tashqaridagi qiymat ekstrapolatsiya.",
  formula: "y = A + (B − A) / 4", inputs: ["A (boshlanish)","B (yakun)"], unit: "birlik",
  cases: [[10,30],[12,32],[4,12],[8,24]], calculate: (a, b) => a+(b-a)/4,
  questions: [
   ["Chorak nuqtasi oraliq ichidami?","Ha","Yo‘q","Faqat A=B bo‘lsa","0.25 ulush 0 va 1 orasida."],
   ["A=12, B=20 bo‘lsa chorakdagi qiymat?","14","16","18","12+(20−12)/4=14."],
   ["Interpolatsiya o‘lchangan faktmi?","Yo‘q, model bahosi","Ha, doimo","Faqat birliksiz bo‘lsa","Ikki nuqta orasida model tanlanadi."],
  ],
 },
 {
  id: "first30-15", term: ["Sodda tekshiruv yig‘indisi","Контрольная сумма","Checksum"], theory: "Xayoliy ikki baytli dars misolida baytlar yig‘indisining 256 ga bo‘lgandagi qoldig‘i olinadi. Qayd qilingan va qayta hisoblangan natija farqlansa ma’lumotni qayta tekshiramiz. Haqiqiy protokollar boshqa algoritm ishlatishi mumkin. Bitta yig‘indi autentifikatsiya kafolati emas.",
  formula: "s = (b₁ + b₂) mod 256", inputs: ["b₁ (o‘quv bayt)","b₂ (o‘quv bayt)"], unit: "birlik",
  cases: [[120,50],[200,75],[92,24],[235,35]], calculate: (a, b) => (a+b)%256,
  questions: [
   ["270 mod 256?","14","256","270","270−256."],
   ["Turli kirishlar ayni natijani berishi mumkinmi?","Ha","Yo‘q","Faqat baytlar nol bo‘lsa","256 mumkin natija ko‘p kirishlarga umumiy."],
   ["Bu o‘yinchoq algoritm barcha haqiqiy protokollarga mosmi?","Yo‘q","Ha","Faqat baytlar kichik bo‘lsa","Har format o‘z tekshiruv qoidasiga ega."],
  ],
 },
 {
  id: "first30-16", term: ["CAN logida kadrlar tezligi","Частота кадров CAN","CAN log frame rate"], theory: "CAN qurilmalar orasida xabar almashadi. O‘quv logida ma’lum vaqt ichida faqat kuzatilgan kadrlar sanaladi. Kadr tezligi bit tezligiga teng emas, chunki kadrda ko‘p bit bor.",
  formula: "r = N / t", inputs: ["N (qayd qilingan kadr)","t (s)"], unit: "kadr/s",
  cases: [[40,4],[60,5],[30,3],[48,4]], calculate: (a, b) => a/b,
  questions: [
   ["CAN nima uchun ishlatiladi?","Qurilmalar o‘rtasida aloqa uchun","Haroratni bevosita o‘lchash uchun","Akkumulyator zaryadini to‘plash uchun","Bu tarmoq protokoli."],
   ["Kadr/s va bit/s bir xilmi?","Yo‘q","Ha","Faqat jadvalda","Kadr ko‘p bitdan tuziladi."],
   ["Log bir qismini o‘tkazib yuborsa hisob?","Faqat kuzatilgan tezlikni beradi","Haqiqiy tezlikni doim aniq beradi","Har doim nol","Yo‘q namunalar sonni kamaytirishi mumkin."],
  ],
 },
 {
  id: "first30-17", term: ["LIN jadvalida vaqt oralig‘i","Интервал расписания LIN","LIN schedule interval"], theory: "LIN sodda qurilmalar o‘rtasida rejalashtirilgan almashuvga mos aloqa tarmog‘i. O‘quv jadvalida bir xil uzunlikdagi n oraliq ketma-ket joylashgan. Jami vaqt nT. Bu haqiqiy avtomobil jadvali yoki buyruqlari emas.",
  formula: "t = n × T", inputs: ["n (oraliq soni)","T (ms)"], unit: "ms",
  cases: [[4,20],[3,30],[6,10],[4,25]], calculate: (a, b) => a*b,
  questions: [
   ["Jadvaldagi vaqt uyasi nima?","Almashuvga ajratilgan vaqt","Signal kuchlanishi","Fayl nomi","Xabarlar vaqt bo‘yicha rejalashtiriladi."],
   ["T lar turlicha bo‘lsa nima qilinadi?","Oraliqlar alohida qo‘shiladi","Faqat eng kattasi olinadi","Har doim n×20 olinadi","Bir xil uzunlik sharti buziladi."],
   ["1000 ms qancha?","1 s","10 s","0.1 s","Milli mingdan bir."],
  ],
 },
 {
  id: "first30-18", term: ["Kuzatuv sessiyasi davomiyligi","Длительность сеанса","Observation session duration"], theory: "Diagnostika sessiyasi qurilma bilan ma’lum aloqa kontekstida olib boriladi. Virtual kuzatuv uchun boshlanish va tugash vaqtlarini bir tayanchdan qayd eting. Davomiylik tugash minus boshlanish.",
  formula: "t = t₂ − t₁", inputs: ["t₁ (boshlanish, s)","t₂ (tugash, s)"], unit: "s",
  cases: [[4,12],[5,19],[3,16],[9,25]], calculate: (a, b) => b-a,
  questions: [
   ["Sessiya tugaganini qayd qilish nima uchun?","Kuzatuv oynasini aniqlash uchun","Kuchlanishni oshirish uchun","Vaqt o‘rniga harorat yozish uchun","Natija ma’lum oraliqqa tegishli."],
   ["t₂<t₁ chiqsa nima tekshiriladi?","Vaqt tartibi va tayanchi","Faqat qurilma rangi","Faqat grafika","Noto‘g‘ri yoki turli soat bo‘lishi mumkin."],
   ["Bir xil ofset ikkala vaqtga qo‘shilsa davomiylik?","Saqlanadi","Ikki baravar","Nol","Ayirmada ofset bekor bo‘ladi."],
  ],
 },
 {
  id: "first30-19", term: ["O‘qishdagi muvaffaqiyat ulushi","Доля успешных чтений","Successful read ratio"], theory: "Faqat o‘qish sessiyasi mavjud qiymatlarni kuzatishga qaratiladi. Sintetik yozuvda muvaffaqiyatli o‘qishlar soni jami so‘rovga bo‘linadi. Foizni yozishda kuzatuv oralig‘i va jami so‘rov sonini ham saqlang.",
  formula: "p = 100 × s / n", inputs: ["s (muvaffaqiyatli o‘qish)","n (jami so‘rov)"], unit: "%",
  cases: [[9,10],[18,20],[8,10],[19,20]], calculate: (a, b) => 100*a/b,
  questions: [
   ["100% o‘qish mazmun aniq ekanini bildiradimi?","Yo‘q","Ha","Faqat n=20 bo‘lsa","Aloqa muvaffaqiyati va o‘lchov aniqligi farq qiladi."],
   ["n=0 bo‘lsa ulush?","Aniqlanmagan","100%","0% har doim","Nolga bo‘linmaydi."],
   ["O‘qish muvaffaqiyatsiz bo‘lsa qiymatga 0 qo‘yamizmi?","Yo‘q, yo‘q qiymat deb belgilaymiz","Ha","Faqat kuchlanish bo‘lsa","Nol haqiqiy kuzatuv bo‘lishi mumkin."],
  ],
 },
 {
  id: "first30-20", term: ["Hisobotdagi tekshirilgan satrlar ulushi","Доля проверенных записей","Reviewed log entry share"], theory: "Yaxshi log hisoboti kuzatuv, sharoit, birlik va noaniqlikni ajratadi. Tekshirilgan satr ulushi qamrov haqida ma’lumot beradi. Yetarli dalil bo‘lmasa taxmin alohida belgilanadi.",
  formula: "p = 100 × s / n", inputs: ["s (tekshirilgan satr)","n (jami satr)"], unit: "%",
  cases: [[15,20],[21,30],[18,20],[16,20]], calculate: (a, b) => 100*a/b,
  questions: [
   ["Sharoit nima uchun yoziladi?","Hisobni qaytarish uchun","Natijani bezash uchun","Birlikni yashirish uchun","Qachon va qanday yozilgani muhim."],
   ["80% tekshirilgan bo‘lsa nima bilinadi?","Qamrov, xulosa to‘g‘riligi emas","Har bir natija aniq","Barcha satr ko‘rib chiqilgan","20% hali qolgan."],
   ["Birlik noaniq bo‘lsa nima qilinadi?","Manbadan aniqlashtiriladi","Istalgan birlik tanlanadi","Fayl nomi birlik bo‘ladi","Birliklar xulosani o‘zgartiradi."],
  ],
 },
 {
  id: "batch-b-2", term: ["Signal diapazoni","Диапазон сигнала","Signal range"], theory: "Diapazon kuzatilgan maksimum va minimum orasidagi kenglik. U signal markazi yoki amplitudasini har doim ifodalamaydi. Qaysi vaqt oynasi olinishi natijaga ta’sir qiladi.",
  formula: "D = H − L", inputs: ["H (maksimum V)","L (minimum V)"], unit: "V",
  cases: [[4,1],[5,0.5],[3.8,1.2],[4.1,0.9]], calculate: (a, b) => a-b,
  questions: [
   ["Minimum maksimumga teng bo‘lsa kenglik?","Nol","Ikki baravar","Maksimumning o‘zi","Ayirma nol."],
   ["Maksimum va minimum o‘rin almashtirilsa nima tekshiriladi?","Tartib xatosi","Faqat birlik","Sensor rangi","H≥L talab."],
   ["Bitta xato sakrash diapazonga ta’sir qiladimi?","Ha","Yo‘q","Faqat minimum nol bo‘lsa","Ekstremum o‘zgarishi mumkin."],
  ],
 },
 {
  id: "batch-b-3", term: ["O‘lchov o‘zgarishi","Изменение измерения","Measurement change"], theory: "Yakuniy qiymatdan boshlang‘ichni ayirib o‘zgarishni topamiz. Harorat ayirmasi uchun 1 °C o‘zgarish 1 K o‘zgarishga teng. Farq sababni yakka isbotlamaydi.",
  formula: "Δx = x₂ − x₁", inputs: ["x₁ (°C)","x₂ (°C)"], unit: "K",
  cases: [[20,35],[45,32],[18,28],[25,50]], calculate: (a, b) => b-a,
  questions: [
   ["Manfiy farq nimani bildiradi?","Kamayish","Oshish","Har doim signal yo‘q","Yakuniy qiymat pastroq."],
   ["Sababni bilish uchun nima ham kerak?","Sharoit va qo‘shimcha dalil","Faqat ayirma soni","Faqat jadval rangi","Bir nechta sabab bir xil farq beradi."],
   ["Vaqtga bo‘lsak nima chiqadi?","O‘rtacha o‘zgarish tezligi","Birliksiz son","Yakuniy qiymat","Δx/Δt."],
  ],
 },
 {
  id: "sensor", term: ["Analog datchikning chiziqli modeli","Линейная модель датчика","Linear sensor model"], theory: "Datchik fizik kattalikni signal bilan ifodalaydi. Ideal nol-ofset modelida kattalik k×U. Raqamli datchik uzatgan kodni talqin qilish uchun kod formatini bilish kerak. Mashqlardagi k to‘qima.",
  formula: "x = k × U", inputs: ["k (birlik/V)","U (V)"], unit: "birlik",
  cases: [[20,2],[10,3],[15,2],[10,4]], calculate: (a, b) => a*b,
  questions: [
   ["k birligi?","birlik/V","V/birlik","s","Bir voltga javob."],
   ["U ikki baravar bo‘lsa shu modelda x?","Ikki baravar","Yarmi","O‘zgarmaydi","Chiziqli model."],
   ["Signal qotib qolsa nosozlik sababi bitta o‘lchov bilan bilinadimi?","Yo‘q","Ha","Faqat k=20 bo‘lsa","Kuzatish, sharoit va boshqa dalil kerak."],
  ],
 },
 {
  id: "obd", term: ["OBD kuzatuv oynasi","Окно наблюдения OBD","OBD observation window"], theory: "OBD tizimi diagnostika ma’lumotini beradi. DTC tekshiriladigan holatni, freeze frame shu paytdagi mavjud parametrlarni, jonli log esa vaqt bo‘yicha kuzatuvni ko‘rsatadi. Bu hisob xayoliy kuzatuv oynasidagi qayd tezligi.",
  formula: "r = N / t", inputs: ["N (qayd)","t (s)"], unit: "qayd/s",
  cases: [[10,5],[24,6],[18,3],[20,5]], calculate: (a, b) => a/b,
  questions: [
   ["DTC detalning albatta buzilganini aytadimi?","Yo‘q","Ha","Faqat log qisqa bo‘lsa","Kod holatni bildiradi, sabab tekshiriladi."],
   ["Freeze frame va jonli log nimada farq qiladi?","Biri oniy surat, ikkinchisi vaqt ketma-ketligi","Ikkalasi bir xil","Biri sig‘im","Mahsus vaqt konteksti turli."],
   ["Hisobni solishtirishda nima saqlanadi?","Kuzatuv davomiyligi va sharoit","Faqat fayl nomi","Faqat sonning ishorasi","Raqamlar sharoit bilan talqin qilinadi."],
  ],
 },
 {
  id: "logs", term: ["Jadvaldagi o‘rtacha qayd","Среднее по журналу","Log mean"], theory: "Logning har satri vaqt belgisi va qiymatga ega. O‘rtacha uchun yaroqli qiymatlar yig‘iladi va yaroqli namuna soniga bo‘linadi. Bo‘sh qiymat avtomatik nol emas, yo‘q qiymat siyosatini yozing.",
  formula: "m = S / N", inputs: ["S (yig‘indi)","N (yaroqli namuna)"], unit: "birlik",
  cases: [[66,3],[90,5],[80,4],[96,4]], calculate: (a, b) => a/b,
  questions: [
   ["O‘rtacha oldida birliklar qanday bo‘lishi kerak?","Bir xil","Istalgan","Har biri boshqa","Mos birliklar yig‘iladi."],
   ["N=0 bo‘lsa o‘rtacha?","Aniqlanmaydi","0 har doim","1","Nolga bo‘linmaydi."],
   ["O‘rtacha har bir sakrashni ko‘rsatadimi?","Yo‘q","Ha","Faqat birliklar saqlansa","Sakrashlar o‘rtachada yo‘qolishi mumkin."],
  ],
 },
 {
  id: "batch-a-1", term: ["Ikkilik xonaning og‘irligi","Вес двоичного разряда","Binary place weight"], theory: "Ikkilik sanoqda o‘ngdan noldan boshlab har xona 2 darajasiga mos. Bit 1 bo‘lsa shu og‘irlik qo‘shiladi, 0 bo‘lsa qo‘shilmaydi. Bir nechta faol xonani qo‘shish o‘nlik qiymatni beradi.",
  formula: "v = b × 2ⁿ", inputs: ["b (bit, 0 yoki 1)","n (o‘ngdan indeks)"], unit: "birlik",
  cases: [[1,3],[1,5],[1,4],[0,5]], calculate: (a, b) => a*2**b,
  questions: [
   ["Eng o‘ngdagi bit vazni?","1","0","2","2⁰=1."],
   ["101₂ o‘nlikda?","5","3","8","4+1."],
   ["Vazni 8 bo‘lgan xona nechinchi indeks?","3","8","2","2³=8."],
  ],
 },
 {
  id: "batch-a-2", term: ["Hex ikki xonani o‘qish","Двухразрядное шестнадцатеричное число","Two-digit hexadecimal value"], theory: "Hex sanoqda A–F mos ravishda 10–15. Ikki xonali sonning chap xonasi 16 ga ko‘paytiriladi va o‘ng xonasi qo‘shiladi. Formuladagi H va L xonaning o‘nlik qiymati.",
  formula: "n = 16H + L", inputs: ["H (yuqori xona qiymati)","L (pastki xona qiymati)"], unit: "birlik",
  cases: [[1,10],[2,15],[3,7],[4,5]], calculate: (a, b) => 16*a+b,
  questions: [
   ["Hex B ning qiymati?","11","10","12","A=10, keyingi B=11."],
   ["FF hex o‘nlikda?","255","256","240","15×16+15=255."],
   ["10 hex va 10 o‘nlik qiymati tengmi?","Yo‘q","Ha","Faqat nol bo‘lmasa","10 hex 16 ga teng."],
  ],
 },
 {
  id: "batch-a-3", term: ["Virtual chiziqli masshtab","Масштаб виртуального сигнала","Virtual signal scaling"], theory: "To‘qima masshtabda kod avval k ga ko‘paytiriladi, so‘ng ofset 2 qo‘shiladi. Ofset nol bo‘lgan maxsus holat oldingi xk modeli. Birlik, koeffitsiyent va ofsetni alohida yozish qayta hisobga yordam beradi.",
  formula: "y = x × k + 2", inputs: ["x (xom kod)","k (birlik/kod)"], unit: "birlik",
  cases: [[80,0.5],[50,0.4],[40,0.5],[60,0.6]], calculate: (a, b) => a*b+2,
  questions: [
   ["Ofset qaysi amal?","Qo‘shish","Darajaga oshirish","Qoldiq olish","Modelda +2."],
   ["x=0 bo‘lsa shu model chiqishi?","2","0","k","Ko‘paytma nol, ofset qoladi."],
   ["Bir xil x da k ortsa chiqish qachon ortadi?","x musbat bo‘lsa","Har doim, shu jumladan x=0","Hech qachon","x musbat bo‘lsa ko‘paytma ortadi."],
  ],
 },
 {
  id: "foundation-01", term: ["Oddiy boshqaruv sikli","Цикл управления","Control cycle"], theory: "ECU datchik qiymatini qabul qiladi, algoritm bilan baholaydi va aktuatorga buyruq beradi. Ketma-ket bajarilgan ikki bosqich vaqti qo‘shiladi. Real tizimda bir vaqtda bajarilish yoki tarmoq kechikishi alohida hisoblanishi mumkin.",
  formula: "T = t₁ + t₂", inputs: ["t₁ (o‘qish va hisob, ms)","t₂ (chiqishni yangilash, ms)"], unit: "ms",
  cases: [[4,6],[5,9],[3,4],[6,8]], calculate: (a, b) => a+b,
  questions: [
   ["Datchik vazifasi?","Kirish qiymatini kuzatish","Buyruqni mexanik bajarish","Faqat xotira saqlash","Datchik fizik kattalikni ifodalaydi."],
   ["Aktuator vazifasi?","Buyruqqa javoban ta’sir qilish","Faqat logni ko‘rish","Qaydga nom berish","U boshqaruv chiqishini bajaradi."],
   ["Ikki bosqich bir vaqtda ishlasa oddiy yig‘indi yetarlimi?","Yo‘q, vaqt jadvali kerak","Ha","Faqat ikkalasi musbat bo‘lsa","Model ketma-ket bajarishga tayanadi."],
  ],
 },
];

const topicsById = new Map(topics.map(topic => ['ecu-' + topic.id, topic]));

export function expandEcuLesson(lesson: Lesson): Lesson {
 return expandFoundationCalculation(lesson, topicsById.get(lesson.id));
}
