import { expandFoundationCalculation, type FoundationCalculation } from './foundation-calculation';
import type { Lesson } from './model';

const topics: FoundationCalculation[] = [
 {
  id: "first30-1", term: ["Rele g‘altagi","Катушка реле","Relay coil"], theory: "Elektromexanik rele g‘altagi magnit maydon bilan kontaktni siljitadi. G‘altak va yuk zanjiri alohida bo‘lishi mumkin. Bu hisob g‘altakning DC quvvati, kontakt orqali o‘tadigan yuk quvvati emas.",
  formula: "P = U × I", inputs: ["U (V)","I (A)"], unit: "W",
  cases: [[12,0.1],[12,0.15],[10,0.1],[12,0.2]], calculate: (a, b) => a*b,
  questions: [
   ["Qaysi qism magnit maydon hosil qiladi?","G‘altak","Faqat yuk kontakti","Sug‘urta","Tok g‘altakdan o‘tadi."],
   ["G‘altak va yuk toki doim tengmi?","Yo‘q","Ha","Faqat g‘altak o‘chiq bo‘lsa","Ular alohida zanjirlar bo‘lishi mumkin."],
   ["Rele chertishi yuk tokini isbotlaydimi?","Yo‘q, kontakt holati ham kerak","Ha","Faqat yuk katta bo‘lsa","Mexanik harakat elektr o‘tkazishni kafolatlamaydi."],
  ],
 },
 {
  id: "first30-2", term: ["Qaytish yo‘li tushuvi","Падение напряжения в цепи массы","Ground return drop"], theory: "Qaytish yo‘lidagi kontakt qarshiligi yuklama toki bilan kuchlanish tushuvini hosil qiladi. Bu virtual modelda yuklama uchun mavjud kuchlanish kamayadi. Bir xil massa nuqtasidan foydalangan modullarda birgalikdagi ta’sir ko‘rinishi mumkin.",
  formula: "ΔU = I × R", inputs: ["I (A)","R (Ω)"], unit: "V",
  cases: [[4,0.1],[5,0.04],[6,0.05],[2,0.1]], calculate: (a, b) => a*b,
  questions: [
   ["Qaytish yo‘li vazifasi?","Tok konturini yopish","Qo‘shimcha volt yaratish","Fayl saqlash","Tok manbaga qaytadi."],
   ["Tok nol bo‘lganda ideal kontakt tushuvi?","Nol","Har doim 12 V","Cheksiz","U=IR."],
   ["Massa muammosi bitta qurilmadan tashqariga ta’sir qilishi mumkinmi?","Ha, umumiy qaytish nuqtasi bo‘lsa","Yo‘q","Faqat chiroqlar bo‘lmasa","Bir necha yuk umumiy yo‘ldan foydalanishi mumkin."],
  ],
 },
 {
  id: "first30-3", term: ["Sxemadagi ikki tugun","Узлы электрической схемы","Circuit nodes"], theory: "Elektr sxemasida tugunlar va elektr bog‘lanishlar ko‘rsatiladi. Chiziqning rasmda uzunligi simning fizik uzunligi uchun o‘lchov emas. Ikki tugun bir tayanchga nisbatan o‘lchansa, ayirma ularning orasidagi kuchlanishni beradi.",
  formula: "ΔU = U₁ − U₂", inputs: ["U₁ (V)","U₂ (V)"], unit: "V",
  cases: [[12,11.5],[12,11.2],[10,9.6],[12,11.7]], calculate: (a, b) => a-b,
  questions: [
   ["Sxemadagi chiziq uzunligi sim uzunligini beradimi?","Yo‘q","Ha","Faqat gorizontal chiziqda","Sxema topologiyani tasvirlaydi."],
   ["Ikki tugun kuchlanishini ayirishda tayanch qanday?","Bir xil","Mutlaqo boshqa","Ixtiyoriy o‘zgaruvchan","Potensiallar bitta tayanchda solishtiriladi."],
   ["U₁=U₂ bo‘lsa ΔU?","Nol","Yig‘indi","Birinchi qiymat","Ikki teng son ayiriladi."],
  ],
 },
 {
  id: "first30-4", term: ["Simning qarshiligi","Сопротивление провода","Wire resistance"], theory: "Bir xil kesim va haroratdagi simning qarshiligi uzunlik bilan ortadi. Izolyatsiya simlar o‘rtasida bexosdan elektr tutashuvining oldini oladi. Bu mashq faqat bir yo‘lning qarshiligini hisoblaydi.",
  formula: "R = r × L", inputs: ["r (mΩ/m)","L (m)"], unit: "mΩ",
  cases: [[5,4],[8,3],[5,6],[8,2]], calculate: (a, b) => a*b,
  questions: [
   ["Bir to‘plamdagi ikki simning izolyatsiyasi shikastlanib, metallari tegsa nima yuz berishi mumkin?","Rejalashtirilmagan elektr tutashuv","Simlar avtomatik ajraladi","Tokning yo‘nalishi doim saqlanadi","Izolyatsiya kabel ichidagi elektr yo‘llarini ajratib turadi."],
   ["Bir xil sim ikki baravar uzun bo‘lsa qarshilik?","Ikki baravar","Yarim","O‘zgarmaydi","R uzunlikka proporsional."],
   ["r o‘lchovi?","mΩ/m","mΩ²","A/m","Har metrga qarshilik."],
  ],
 },
 {
  id: "first30-5", term: ["Konnektor tushuvi","Падение напряжения на разъёме","Connector voltage drop"], theory: "Ajraladigan kontaktlar bo‘shashishi yoki korroziyalanishi mumkin. Ularning qarshiligi ortsa, ish toki mavjud paytda tushuv ortadi. mΩ ni Ω ga aylantirishda 1000 ga bo‘linadi.",
  formula: "ΔU = I × R / 1000", inputs: ["I (A)","R (mΩ)"], unit: "V",
  cases: [[5,20],[8,30],[4,25],[10,15]], calculate: (a, b) => a*b/1000,
  questions: [
   ["5 mΩ necha Ω?","0.005","0.05","5000","Milli mingdan bir."],
   ["Korroziya nimani yomonlashtiradi?","Elektr kontaktini","Faqat moslama rangini","Batareya nomini","Kontakt yuzasi qarshiligi ortishi mumkin."],
   ["Kuchlanish tushuvini qachon solishtirish mazmunli?","Bir xil yuklama sharoitida","Istalgan tasodifiy sharoitda","Faqat tok yozilmasa","U tokka ham bog‘liq."],
  ],
 },
 {
  id: "first30-6", term: ["Dioddagi quvvat yo‘qotishi","Потери на диоде","Diode power dissipation"], theory: "Diodning oldinga va teskari holati farq qiladi. Oldinga holatda kuchlanish tushuvi bo‘ladi, shuning uchun P≈UI issiqlikka o‘tishi mumkin. Tushuv haroratga va tokka bog‘liq.",
  formula: "P = U × I", inputs: ["U (oldinga tushuv, V)","I (A)"], unit: "W",
  cases: [[0.7,1],[0.75,2],[0.6,1.5],[0.8,1]], calculate: (a, b) => a*b,
  questions: [
   ["Diod teskari holatda ideal modelda nima qiladi?","Tokni to‘sadi","To‘liq bir xil tok o‘tkazadi","Kuchlanishni yo‘q qiladi","O‘tkazish yo‘nalishga bog‘liq."],
   ["0.7 V barcha diodlar uchun aniq doimiymi?","Yo‘q","Ha","Faqat tok katta bo‘lsa","Tur va ish sharoiti ta’sir qiladi."],
   ["P qaysi ta’sirni ko‘rsatadi?","Energiya tarqalish tezligini","Kuchlanish yo‘nalishi o‘zgarishini","Sig‘imni","Vatt quvvat birligi."],
  ],
 },
 {
  id: "first30-7", term: ["LED elektr quvvati","Электрическая мощность светодиода","LED input power"], theory: "LED oldinga tok o‘tganda nur chiqaradi. Kirish elektr quvvati U×I. Volt va milliamperdan millivatt chiqadi. Yorug‘lik foydali chiqishning bir qismi, qolgan energiya issiqlikka aylanishi mumkin.",
  formula: "P = U × I", inputs: ["U (V)","I (mA)"], unit: "mW",
  cases: [[2,10],[3,15],[2,12],[3,10]], calculate: (a, b) => a*b,
  questions: [
   ["I ni milliamper, U ni voltda olsak natija?","mW","W har doim","mV","Milli tok ko‘paytmaga o‘tadi."],
   ["LED quvvatining hammasi nurga aylanadimi?","Yo‘q","Ha","Faqat kichik voltlarda","Issiqlik ham chiqadi."],
   ["LED zanjirida tokni cheklash nima uchun?","Ruxsat etilgan ish tokini saqlash uchun","LED rangini majburan o‘zgartirish uchun","Kuchlanishni cheksiz qilish uchun","Ortiqcha tok komponentni shikastlashi mumkin."],
  ],
 },
 {
  id: "first30-8", term: ["Kondensatorning RC vaqt doimiysi","Постоянная времени RC","RC time constant"], theory: "Ideal RC zanjirda τ = RC. Zaryadsiz kondensator bosqichli DC kuchlanishga ulanganda bir τ dan keyin yakuniy qiymatning taxminan 63 foiziga keladi. Kondensatorni vaqtincha energiya saqlovchi element sifatida model qilamiz.",
  formula: "τ = R × C", inputs: ["R (kΩ)","C (µF)"], unit: "ms",
  cases: [[2,10],[4,25],[3,20],[2,40]], calculate: (a, b) => a*b,
  questions: [
   ["1 τ dan keyin ulush taxminan?","63%","100%","0%","1−e⁻¹≈0.632."],
   ["R ikki baravar oshsa C bir xil bo‘lganda τ?","Ikki baravar","Yarim","O‘zgarmaydi","R ko‘paytuvchi."],
   ["kΩ × µF qaysi vaqt?","ms","s har doim","µs","10³×10⁻⁶=10⁻³ s."],
  ],
 },
 {
  id: "first30-9", term: ["G‘altak kuchlanishi","Напряжение на индуктивности","Inductor voltage"], theory: "Ideal induktiv element tokning o‘zgarishiga qarshi ta’sir ko‘rsatadi. Passiv ishora qoidasida U = L di/dt. Ushbu misollarda musbat o‘zgarish tezligi olinadi. Amaliy g‘altakda sim qarshiligi ham mavjud.",
  formula: "U = L × di/dt", inputs: ["L (mH)","di/dt (A/s)"], unit: "mV",
  cases: [[10,20],[5,30],[8,20],[4,50]], calculate: (a, b) => a*b,
  questions: [
   ["O‘zgarmas DC tokda ideal g‘altak kuchlanishi?","Nol","Doim 12 V","Cheksiz","di/dt nol."],
   ["Tok tezroq o‘zgarsa bir xil L da kuchlanish moduli?","Ortadi","Kamayadi","O‘zgarmaydi","L va o‘zgarish tezligi ko‘payadi."],
   ["Induktivlik birligi?","H","F","Ω/s","Genri induktivlik birligi."],
  ],
 },
 {
  id: "first30-10", term: ["Tranzistordagi o‘tkazish yo‘qotishi","Потери проводимости ключа","Switch conduction loss"], theory: "Elektron kalit o‘tkazishda ideal nol tushuvga ega bo‘lmasligi mumkin. O‘zgarmas rejimda P=UI tarqaladi. Bu hisob kalit almashayotgan paytdagi yo‘qotishni o‘z ichiga olmaydi.",
  formula: "P = U × I", inputs: ["U (kalit tushuvi, V)","I (A)"], unit: "W",
  cases: [[0.2,3],[0.3,2],[0.1,5],[0.2,4]], calculate: (a, b) => a*b,
  questions: [
   ["P hisobida qaysi kuchlanish olinadi?","Kalitning o‘zidagi tushuv","Barcha tizim kuchlanishi har doim","Sensed harorat","Yo‘qotish elementda hisoblanadi."],
   ["Kalit o‘tkazmasa ideal tok?","Nol","Cheksiz","Har doim 1 A","Ochiq kalit yo‘lni uzadi."],
   ["Issiqlikni baholashga nima ham kerak?","Sovitish va termik qarshilik","Faqat displey rangi","Faqat buyruq nomi","Quvvat bir o‘zi haroratni belgilamaydi."],
  ],
 },
 {
  id: "first30-11", term: ["Yuklanmagan kuchlanish bo‘luvchi","Делитель напряжения","Voltage divider"], theory: "Ketma-ket ikki rezistorli ideal bo‘luvchida r=R₂/(R₁+R₂). Chiqish R₂ uchidan olinadi, yuk ulanmagan. R₂ kattalashsa kirishning kattaroq ulushi chiqishga tushadi.",
  formula: "Uₒ = Uᵢ × r", inputs: ["Uᵢ (V)","r (chiqish ulushi)"], unit: "V",
  cases: [[12,0.5],[10,0.3],[8,0.25],[10,0.4]], calculate: (a, b) => a*b,
  questions: [
   ["Teng ikki rezistorda r?","0.5","1","2","R₂/(R₁+R₂)=1/2."],
   ["Chiqishga sezilarli yuk ulansa nima bo‘ladi?","Ideal nisbat o‘zgarishi mumkin","Hech qachon ta’sir qilmaydi","Chiqish cheksiz bo‘ladi","Yuk pastki tarmoqni o‘zgartiradi."],
   ["r ning birligi?","Birliksiz","V","Ω²","Qarshiliklar nisbati."],
  ],
 },
 {
  id: "first30-12", term: ["NTC qarshilik o‘zgarishi","Изменение сопротивления NTC","NTC resistance change"], theory: "NTC termistor odatda qiziganda qarshiligi kamayadi. Mashqlardagi qiymatlar o‘qish uchun berilgan va detaldagi haqiqiy kalibrovka jadvali emas. Qarshilik o‘zgarishining ishorasi yo‘nalishni ko‘rsatadi.",
  formula: "ΔR = R₂ − R₁", inputs: ["R₁ (Ω)","R₂ (Ω)"], unit: "Ω",
  cases: [[2000,1500],[1500,1000],[1200,900],[1500,950]], calculate: (a, b) => b-a,
  questions: [
   ["Qizigan NTC da R odatda qanday?","Kamayadi","Ortadi","Doim teng","Salbiy harorat koeffitsiyenti."],
   ["Hamma termistor NTC mi?","Yo‘q, PTC ham bor","Ha","Faqat elektrda emas","Musbat koeffitsiyentli tur ham mavjud."],
   ["R₁ katta, R₂ kichik bo‘lsa ΔR?","Manfiy","Musbat","Doim nol","Yangi qiymatdan eski ayiriladi."],
  ],
 },
 {
  id: "first30-13", term: ["Hall impulslari chastotasi","Частота импульсов Холла","Hall pulse frequency"], theory: "Hall sezgir element magnit maydondan elektr signal hosil qilishi mumkin. Virtual aylanish modelida impulslar vaqt oynasida sanaladi. Bir necha impuls aylanishning bitta to‘liq davri ichida hosil bo‘lishi mumkin.",
  formula: "f = n / t", inputs: ["n (impuls)","t (s)"], unit: "Hz",
  cases: [[30,2],[40,4],[24,2],[30,3]], calculate: (a, b) => a/b,
  questions: [
   ["Hall elementi nimaga sezgir?","Magnit maydonga","Havo bosimiga","Yoqilg‘i rangiga","Hall effekti magnit maydon bilan bog‘liq."],
   ["Impuls chastotasi doim aylanish chastotasiga tengmi?","Yo‘q, impulslar soniga bog‘liq","Ha","Faqat t=1 bo‘lsa","Bir aylanishda bir necha impuls bo‘lishi mumkin."],
   ["Bir xil t da impuls ko‘paysa f?","Ortadi","Kamayadi","O‘zgarmaydi","f=n/t."],
  ],
 },
 {
  id: "first30-14", term: ["MAP va atmosfera tayanchi","Абсолютное давление во впуске","Manifold absolute pressure"], theory: "MAP kollektorning mutlaq bosimi haqida qiymat beradi. Atmosferaga nisbatan bosim uchun mutlaq bosimdan atmosfera qiymati ayriladi. Manfiy nisbiy natija mutlaq bosim manfiy degani emas.",
  formula: "pᵍ = pₐ − p₀", inputs: ["pₐ (kPa mutlaq)","p₀ (kPa atmosfera)"], unit: "kPa",
  cases: [[60,100],[95,101],[60,99],[80,101]], calculate: (a, b) => a-b,
  questions: [
   ["MAP dagi A nimani anglatadi?","Absolute","Alternating","Average speed","Mutlaq bosim."],
   ["Atmosfera bilan teng bo‘lsa pᵍ?","0 kPa","100 kPa har doim","−100 kPa har doim","Ayirma nol."],
   ["−30 kPa nisbiy bosim nimani bildiradi?","Atmosferadan 30 kPa past","Mutlaq bosim nol","Havo oqimi −30 g/s","Bosim tayanchga nisbatan olingan."],
  ],
 },
 {
  id: "first30-15", term: ["Havo massa oqimidan massa","Расход воздуха по массе","Mass air flow"], theory: "MAF havo massa oqimini baholaydi. Oqim o‘zgarmas bo‘lsa, vaqt davomida kirgan massa q×t. Agar oqim o‘zgarib tursa, bo‘laklar bo‘yicha hisoblanadi.",
  formula: "m = q × t", inputs: ["q (g/s)","t (s)"], unit: "g",
  cases: [[8,3],[15,2],[10,4],[12,3]], calculate: (a, b) => a*b,
  questions: [
   ["MAF ning chiqishi qaysi kattalik?","Massa oqimi","Bosim","Harorat","Odatda massa/vaqt."],
   ["5 g/s 2 s davom etsa massa?","10 g","5 g","2.5 g","Oqim vaqtga ko‘payadi."],
   ["Bitta ondagi oqim butun vaqt davomida o‘zgarmasa degan farazmi?","Ha, hisob uchun faraz","Yo‘q, barcha oqim doim o‘zgarmas","U faqat bosim","O‘zgaruvchan signalga bo‘lakli hisob kerak."],
  ],
 },
 {
  id: "first30-16", term: ["Tirsakli val impulslari va aylanish","Датчик положения коленвала","Crankshaft position signal"], theory: "CKP tirsakli valning holati va tezligi haqida ma’lumot beradi. Virtual g‘ildirakda n teng impuls bir aylanishga to‘g‘ri keladi. f/n — sekunddagi aylanish, 60 ga ko‘paytirsak bir minutdagi aylanish.",
  formula: "rpm = 60 × f / n", inputs: ["f (Hz)","n (impuls/aylanish)"], unit: "ayl/min",
  cases: [[600,60],[300,60],[400,40],[600,40]], calculate: (a, b) => 60*a/b,
  questions: [
   ["CKP qaysi val bilan bog‘liq?","Tirsakli val","Taqsimlash vali","Generator rotori doim","Crankshaft — tirsakli val."],
   ["60 ko‘paytuvchining sababi?","Sekundni minutga o‘tkazish","Barcha diskda 60 tish shart","Kuchlanishni moslash","Bir minut 60 s."],
   ["Yetishmaydigan tishli diskka aynan shu sodda model kifoyami?","Yo‘q, haqiqiy impuls tuzilmasi kerak","Ha","Faqat dvigatel to‘xtasa","Mashq teng impulsli model."],
  ],
 },
 {
  id: "first30-17", term: ["Taqsimlash vali fazasi","Фаза распределительного вала","Camshaft phase"], theory: "CMP taqsimlash valining fazasi haqida signal beradi. Sodda virtual grafikda noldan Δt kech kelgan hodisa T siklning Δt/T ulushiga to‘g‘ri keladi. Burchak taqsimlash vali sikliga nisbatan olinadi.",
  formula: "φ = 360 × Δt / T", inputs: ["Δt (ms)","T (ms)"], unit: "°",
  cases: [[5,40],[10,100],[3,60],[6,60]], calculate: (a, b) => 360*a/b,
  questions: [
   ["CMP qaysi val?","Taqsimlash vali","Tirsakli val","Rul vali","Camshaft — taqsimlash vali."],
   ["Δt=T/4 bo‘lsa φ?","90°","45°","180°","Aylanishning choragi."],
   ["T va Δt birliklari qanday?","Bir xil","Biri volt","Har doim turli","Nisbatda qisqaradi."],
  ],
 },
 {
  id: "first30-18", term: ["Sovutish suyuqligi harorati trendi","Температура охлаждающей жидкости","Coolant temperature trend"], theory: "ECT sovutish suyuqligi haroratini baholash uchun ishlatiladi. Ikkita o‘lchovdagi farq qizish yoki sovish trendini ko‘rsatadi. Harorat ayirmasida bir K va bir °C qadam bir xil. Bitta qiymatdan nosozlik sababi topilmaydi.",
  formula: "ΔT = T₂ − T₁", inputs: ["T₁ (°C)","T₂ (°C)"], unit: "K",
  cases: [[25,55],[50,80],[40,65],[80,65]], calculate: (a, b) => b-a,
  questions: [
   ["ECT nimani baholaydi?","Sovutish suyuqligi haroratini","Havo massa oqimini","Drossel burchagini","Harorat datchigi."],
   ["T₂<T₁ bo‘lsa ΔT?","Manfiy","Musbat","Nol","Harorat kamaygan."],
   ["Bir marta sakragan qiymat sababni isbotlaydimi?","Yo‘q, boshqa dalillar kerak","Ha","Faqat qiymat katta bo‘lsa","O‘lchov xatosi ham bo‘lishi mumkin."],
  ],
 },
 {
  id: "first30-19", term: ["Drossel signalini foizda ifodalash","Нормирование положения дросселя","Throttle position normalization"], theory: "TPS drossel holatini bildiradi. O‘quv modelida 1 V nol nuqta, M V yuz foiz. Bu chiziqli misol, haqiqiy avtomobildagi maxsus ko‘rsatkich va kanallar turlicha bo‘lishi mumkin.",
  formula: "p = 100 × (U − 1) / (M − 1)", inputs: ["U (V)","M (virtual maksimal V)"], unit: "%",
  cases: [[2,5],[3,5],[3,6],[4,5]], calculate: (a, b) => 100*(a-1)/(b-1),
  questions: [
   ["U=1 V bo‘lsa model natijasi?","0%","1%","100%","Ofset ayriladi."],
   ["Signal turi barcha avtomobilda aynan bir xilmi?","Yo‘q","Ha","Faqat dvigatel katta bo‘lsa","Model va sensor arxitekturasi farq qiladi."],
   ["U=M bo‘lsa ulush?","100%","0%","50%","Surat va maxraj teng."],
  ],
 },
 {
  id: "batch-b-1", term: ["Sug‘urta va virtual yuk toki","Ток нагрузки и предохранитель","Fuse and load current"], theory: "Sug‘urta ortiqcha tokda zanjirni uzishga mo‘ljallangan. Avval virtual yuk tokini Om qonuni bilan hisoblaymiz. Bu hisob sug‘urta nominalini tanlash uchun yetarli emas: yo‘l, ishlab chiqaruvchi talabi va tokning davomiyligi muhim.",
  formula: "I = U / R", inputs: ["U (V)","R (Ω)"], unit: "A",
  cases: [[12,4],[12,6],[12,3],[12,8]], calculate: (a, b) => a/b,
  questions: [
   ["Sug‘urtani oddiy sim bilan almashtirish to‘g‘rimi?","Yo‘q","Ha","Faqat katta tokda","Himoya yo‘qoladi."],
   ["Nominaldan oshgan tokda ochilish vaqti doim bir xilmi?","Yo‘q","Ha","Tok bo‘lmasa ham bir xil","Vaqt-tok xossasi mavjud."],
   ["R ortsa bir xil U da tok?","Kamayadi","Ortadi","Saqlanadi","I=U/R."],
  ],
 },
 {
  id: "batch-b-2", term: ["Kontakt qarshiligini virtual baholash","Сопротивление контакта","Contact resistance"], theory: "Yuklama ishlayotgan virtual modelda kontakt tushuvi va tokdan qarshilik baholanadi. U millivoltda bo‘lsa natija milliohm. Nol tok bilan bu nisbat aniqlanmaydi. Bu faraz kontakt ish nuqtasiga tegishli.",
  formula: "R = U / I", inputs: ["U (mV)","I (A)"], unit: "mΩ",
  cases: [[100,4],[120,6],[80,4],[180,6]], calculate: (a, b) => a/b,
  questions: [
   ["Nol tokda R=U/I qo‘llanadimi?","Yo‘q","Ha","Faqat U katta bo‘lsa","Nolga bo‘lib bo‘lmaydi."],
   ["Bir xil tokda kattaroq tushuv nimaga mos?","Kattaroq qarshilikka","Kichikroq qarshilikka","Bir xil qarshilikka har doim","R=U/I."],
   ["120 mV va 6 A natija?","20 mΩ","20 Ω","720 mΩ","120÷6 milliohm."],
  ],
 },
 {
  id: "batch-b-3", term: ["Yuklamaning ish energiyasi","Энергия нагрузки","Load energy"], theory: "Quvvat J/s bo‘lsa, soatga ko‘paytirish W·h energiya beradi. Bir xil yuklama qancha uzoq ishlasa, shuncha ko‘p energiya sarflaydi. Turli yuklar uchun energiyalar alohida qo‘shiladi.",
  formula: "E = P × t", inputs: ["P (W)","t (h)"], unit: "Wh",
  cases: [[20,3],[60,2],[30,4],[60,1]], calculate: (a, b) => a*b,
  questions: [
   ["Wh nima?","Energiya","Tezlik","Faqat quvvat","Quvvat va vaqt ko‘paytmasi."],
   ["2 Wh necha J?","7200","120","2","1 Wh=3600 J."],
   ["Faoliyat vaqti nol bo‘lsa model energiyasi?","Nol","Quvvatga son jihatidan teng","Cheksiz","E=Pt."],
  ],
 },
 {
  id: "batch-a-1", term: ["DC quvvat","Мощность постоянного тока","DC power"], theory: "Barqaror o‘zgarmas tokda yukning quvvati kuchlanish va tok ko‘paytmasi. Qiymatlar aynan bitta yuk va bir ish holatida olingan bo‘lishi kerak.",
  formula: "P = U × I", inputs: ["U (V)","I (A)"], unit: "W",
  cases: [[12,3],[14,2],[12,4],[14,3]], calculate: (a, b) => a*b,
  questions: [
   ["U va I turli rejimlardan bo‘lsa hisob to‘g‘rimi?","Yo‘q","Har doim","Faqat U=12 bo‘lsa","Bitta ish nuqtasi kerak."],
   ["Tok ikki baravar, U bir xil. P?","Ikki baravar","To‘rt baravar","Yarim","P tokka proporsional."],
   ["W va Wh qanday kattaliklar?","Quvvat va energiya","Ikkalasi kuchlanish","Ikkalasi energiya","Wh ishlash vaqtini ham hisoblaydi."],
  ],
 },
 {
  id: "batch-a-2", term: ["Ketma-ket rezistorlar","Последовательное соединение","Series resistance"], theory: "Ketma-ket ideal elementlardan bir xil tok o‘tadi. Ularning qarshiliklari qo‘shiladi, tushuvlar ham kontur bo‘yicha yig‘iladi. Parallel tarmoqlarga bu formula qo‘llanmaydi.",
  formula: "R = R₁ + R₂", inputs: ["R₁ (Ω)","R₂ (Ω)"], unit: "Ω",
  cases: [[4,6],[3,9],[7,3],[5,8]], calculate: (a, b) => a+b,
  questions: [
   ["Ketma-ket qarshiliklarda tok?","Ikkalasida bir xil","Ikkinchisida doim ikki baravar","Birinchida har doim nol","Tok uchun bitta yo‘l."],
   ["Musbat rezistor qo‘shilsa umumiy R?","Ortadi","Kamayadi","O‘zgarmaydi","R yig‘indi."],
   ["4 Ω va 6 Ω dan 1 A o‘tsa tushuvlar?","4 V va 6 V","1 V va 1 V","10 V va 10 V","Har rezistorda U=IR."],
  ],
 },
 {
  id: "batch-a-3", term: ["Parallel rezistorlar","Параллельное соединение","Parallel resistance"], theory: "Parallel ideal rezistorlarning uchlari ayni ikki tugunga ulanadi, shuning uchun kuchlanish teng. Toklar tarmoqlanadi. Musbat qarshiliklar uchun umumiy qiymat eng kichik tarmoqdan ham kichik.",
  formula: "R = R₁ × R₂ / (R₁ + R₂)", inputs: ["R₁ (Ω)","R₂ (Ω)"], unit: "Ω",
  cases: [[6,6],[4,12],[6,3],[8,8]], calculate: (a, b) => a*b/(a+b),
  questions: [
   ["Parallel tarmoqlarda nima teng?","Kuchlanish","Tok doim","Qarshilik doim","Ikkalasi ayni ikki tugunda."],
   ["Ikki teng R parallel bo‘lsa jami?","R/2","2R","R²","Ko‘paytma yig‘indiga bo‘linadi."],
   ["Yangi musbat tarmoq qo‘shilsa umumiy R?","Kamayadi","Ortadi","Saqlanadi","Tok uchun qo‘shimcha yo‘l."],
  ],
 },
 {
  id: "ohm-01", term: ["Om qonuni","Закон Ома","Ohm’s law"], theory: "Ideal omik elementda ma’lum haroratda I=U/R. U volt, R om, I amper. Bir xil U da qarshilik oshsa tok kamayadi. Haqiqiy element qizisa qarshiligi o‘zgarishi mumkin.",
  formula: "I = U / R", inputs: ["U (V)","R (Ω)"], unit: "A",
  cases: [[12,6],[12,8],[9,3],[15,3]], calculate: (a, b) => a/b,
  questions: [
   ["R ni U va I orqali qanday topamiz?","U/I","UI","I/U","I=U/R tenglama qayta yoziladi."],
   ["U ikki baravar, R saqlansa I?","Ikki baravar","Yarim","O‘zgarmaydi","I kuchlanishga proporsional."],
   ["12 V va 3 A bo‘lsa R?","4 Ω","36 Ω","0.25 Ω","12÷3=4."],
  ],
 },
];

const topicsById = new Map(topics.map(topic => ['auto-' + topic.id, topic]));

export function expandAutoLesson(lesson: Lesson): Lesson {
 return expandFoundationCalculation(lesson, topicsById.get(lesson.id));
}
