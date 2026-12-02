import type { Lesson } from './model';

type Concept = [term: string, definition: string, question: string, reason: string];
const topics: Record<string, { assignment: string; language: string; code: string; concepts: Concept[] }> = {
  "it-next-11": {
    language: "JavaScript",
    code: "const data = JSON.parse('{\"scores\":[75,90]}');\nconsole.log(data.scores.length); // 2",
    assignment: "JSON faylidan ballarni o‘qib, ro‘yxat uzunligini chiqaring. Buzilgan fayl uchun xabar va bo‘sh ro‘yxat uchun nol ko‘rsating.",
    concepts: [
      ["JSON.parse","Matnni JavaScript qiymatiga aylantiradi","'{\"ball\":80}' satridan obyekt olish kerak","Matn tahlil qilingach ball xossasini o‘qish mumkin"],
      ["JSON.stringify","Qiymatni JSON matniga aylantiradi","Ballar massivini faylga yozishga tayyorlang","Faylga uzatiladigan matn serializatsiya orqali olinadi"],
      ["SyntaxError","JSON sintaksisi buzilganda tashlanadigan xato","JSON.parse('[') nimaga olib keladi","Massiv yopilmagan"],
      ["Array.isArray","Qiymatning massivligini tekshiradi","Tahlildan keyin ro‘yxat kelganini qanday bilasiz","To‘g‘ri JSON son yoki obyekt ham bo‘lishi mumkin"],
      ["null","JSON da ataylab bo‘sh qiymatni bildiradi","Qiymatsiz maydonni JSON ichida aniq ifodalang","JSON null qiymatini qo‘llaydi"],
    ],
  },
  "it-next-12": {
    language: "JSX",
    code: "function Fan() {\n  return <Text>Fizika</Text>;\n}\n// <Fan /> ekranga Fizika matnini chiqaradi.",
    assignment: "Fan kartasi va uni ishlatadigan ekran yozing. Ikki xil sarlavha bilan bir komponentni chizing.",
    concepts: [
      ["JSX","Interfeys tuzilishini ifodalovchi sintaksis","Komponentdan <Text>IT</Text> qaytarildi. Bu qanday yozuv","Tegga o‘xshash ifoda UI daraxtini tasvirlaydi"],
      ["Komponent","Qayta ishlatiladigan interfeys qismi","O‘nta fan uchun bir xil ko‘rinish kerak. Nimani ajratasiz","Bitta karta tuzilishi har fan uchun qayta ishlatiladi"],
      ["Fragment","Ortiqcha konteynersiz elementlarni guruhlaydi","Ikki qo‘shni elementni <> bilan o‘radingiz. Bu nima","Fragment elementlarga umumiy guruh beradi"],
      ["null","Komponent hech narsa chizmasligini bildiruvchi natija","Ko‘rsatish sharti yolg‘on bo‘lsa nima qaytarish mumkin","React null ni ekranga chizmaydi"],
      ["Bosh harf","JSX da foydalanuvchi komponenti nomini boshlaydi","LessonCard nomining birinchi harfi qanday yoziladi","JSX katta harfli nomni koddagi komponent deb oladi"],
    ],
  },
  "it-next-13": {
    language: "JSX",
    code: "function Fan({ title }) {\n  return <Text>{title}</Text>;\n}\n// <Fan title=\"IT\" /> ekranga IT yozadi.",
    assignment: "Fan kartasiga title, count va onOpen uzating. Ikki karta turli qiymat ko‘rsatsin.",
    concepts: [
      ["props","Komponentga tashqaridan kelgan parametrlar","Kartaga title=\"Fizika\" berildi. title qayerdan olinadi","Ota komponent qiymatni chaqiruvda uzatadi"],
      ["children","Ochuvchi va yopuvchi teg orasidagi mazmun","<Card>Salom</Card> ichki matni qaysi propda","React ichki mazmunni children sifatida beradi"],
      ["callback","Hodisani ota komponentga yetkazuvchi funksiya","Bola tugma bosilganini otaga bildirsin. Nima uzatiladi","Ota bergan funksiya hodisa paytida chaqiriladi"],
      ["standart qiymat","Prop undefined bo‘lganda olinadigan zaxira","title berilmaganda Fan deb chiqishi kerak. Nima belgilanadi","Parametrni ajratishda boshlang‘ich qiymat berish mumkin"],
      ["bir yo‘nalishli oqim","Ma’lumotning otadan bolaga uzatilishi","Ota ballni yangiladi, bola yangi ball oldi. Qaysi tamoyil ishladi","Yangi render yangilangan propni beradi"],
    ],
  },
  "it-next-14": {
    language: "JSX",
    code: "const [count, setCount] = useState(0);\nfunction addTwo() {\n  setCount(n => n + 1);\n  setCount(n => n + 1);\n}\n// Birinchi bosishdan keyingi renderda count = 2.",
    assignment: "Bosishlar sanagichini yarating. Ketma-ket ikki oshirish va nolga qaytarishni tekshiring.",
    concepts: [
      ["useState","Qiymat va yangilash funksiyasini beruvchi hook","Komponent sanoqni renderlar orasida saqlashi kerak. Qaysi hook kerak","Oddiy mahalliy o‘zgaruvchi renderda qayta yaratiladi"],
      ["setter","Holat yangilanishini rejalashtiradigan funksiya","setCount(0) chaqirig‘idagi setCount vazifasi nima","Keyingi render uchun qiymat belgilanadi"],
      ["funksional yangilash","Keyingi qiymatni avvalgi qiymatdan hisoblash","Ikki marta bittadan oshirish uchun setCount(n => n+1) ishlatildi. Bu qaysi usul","Har yangilash navbatdagi qiymatni oladi"],
      ["boshlang‘ich holat","Komponent ilk yaratilganda olinadigan qiymat","useState(5) birinchi renderda qanday vazifada 5 ni ishlatadi","5 birinchi ko‘rsatiladigan qiymatdir"],
      ["render nusxasi","Joriy renderga tegishli holat qiymati","Setterdan darhol keyin eski count o‘qildi. Sababi nima","Shu chaqiruvdagi count avvalgi render qiymatini tutadi"],
    ],
  },
  "it-next-15": {
    language: "JSX",
    code: "useEffect(() => {\n  const id = setInterval(() => setSeconds(n => n + 1), 1000);\n  return () => clearInterval(id);\n}, []);\n// Komponent yopilganda taymer to‘xtaydi.",
    assignment: "Taymer komponentini yozing. Ekrandan chiqilganda interval bekor qilinsin.",
    concepts: [
      ["useEffect","Komponentni tashqi tizim bilan sinxronlaydigan hook","Ekran ochilgach obuna boshlash uchun qaysi hook ishlatiladi","Obuna renderdan tashqaridagi resursdir"],
      ["cleanup","Oldingi effekt resursini bo‘shatuvchi funksiya","Komponent yopilganda intervalni qayerda to‘xtatasiz","Effektdan qaytarilgan funksiya resursni bo‘shatadi"],
      ["bog‘liqliklar","Effekt qayta ishlashiga ta’sir qiladigan reaktiv qiymatlar","Obuna roomId ga bog‘liq. roomId qaysi ro‘yxatga kiradi","Xona o‘zgarsa oldingi obuna yopilib yangisi ochiladi"],
      ["clearInterval","Ishlayotgan intervalni identifikatori orqali to‘xtatadi","setInterval qaytargan id bilan qaysi amal bajariladi","Bekor qilingach davriy chaqiruvlar tugaydi"],
      ["renderda hisoblash","Tashqi tizimsiz qiymatni bevosita hosil qilish","Familiya va ismni birlashtirish uchun qaysi usul sodda","Ikki propdan satr olish sinxron hisobdir"],
    ],
  },
  "it-applied-1": {
    language: "TypeScript",
    code: "const title: string = \"IT\";\nconst score: number = 82;\nconst passed: boolean = score >= 80; // true",
    assignment: "Dars nomi, bali va yakunlangan holatini alohida turlarda yozing. Har biriga noto‘g‘ri qiymat berib kompilyator natijasini kuzating.",
    concepts: [
      ["number","Son qiymatlari turi","12.5 ball qaysi turga mos","Kasr son ham number"],
      ["string","Matn qiymatlari turi","\"007\" kodida bosh nollar saqlanishi kerak. Qaysi tur mos","Matn ko‘rinishi raqamlarning yozilishini saqlaydi"],
      ["boolean","Rost yoki yolg‘on qiymat turi","Dars tugaganligini bitta belgi bilan saqlang","Tugagan yoki tugamagan ikkita holat bor"],
      ["tur inferensiyasi","Kompilyatorning turni qiymatdan chiqarishi","let n = 3 satrida tur qanday topildi","Boshlang‘ich son number turini belgilaydi"],
      ["statik tekshiruv","Kodni ishga tushirmasdan tur mosligini tahlil qilish","tsc mos kelmagan tayinlashni qachon aniqlaydi","Turlar kompilyatsiya vaqtida solishtiriladi"],
    ],
  },
  "it-applied-2": {
    language: "TypeScript",
    code: "function label(id: number | string) {\n  return typeof id === \"number\" ? String(id) : id.trim();\n}\n// label(\" 01 \") → \"01\"",
    assignment: "string yoki number keladigan dars kodini qabul qiling. Sonni va matnni turiga mos qayta ishlang.",
    concepts: [
      ["union","Bir nechta turdan biriga ruxsat beruvchi tur","Id ham matn, ham son bo‘lishi mumkin. Qaysi tur shakli mos","Ikkala ko‘rinish ham qonuniy"],
      ["typeof","Sodda qiymatning bajarilish vaqtidagi turini tekshiradi","Qiymat string ekanini qaysi operator bilan tekshirasiz","Operator matn uchun string qaytaradi"],
      ["narrowing","Shart orqali mumkin bo‘lgan turlarni toraytirish","Tekshiruvdan so‘ng trim chaqirish mumkin bo‘ldi. Nima sodir bo‘ldi","Shu tarmoqda qiymat string ekani ma’lum"],
      ["literal tur","Muayyan qiymatning o‘zini tur sifatida cheklash","Holat faqat \"ready\" bo‘lishi kerak. Qaysi tur mos","Boshqa satrlar ruxsat doirasiga kirmaydi"],
      ["null","Ataylab yo‘q qiymat","string yoki bo‘sh qiymatga ruxsat uchun union ga nima qo‘shiladi","strictNullChecks rejimida null alohida tur"],
    ],
  },
  "it-applied-3": {
    language: "TypeScript",
    code: "interface Lesson { readonly id: number; title: string; note?: string }\nconst lesson: Lesson = { id: 1, title: \"IT\" };\n// note ixtiyoriy, lesson.id ga qayta tayinlash cheklangan.",
    assignment: "Lesson interfeysida id, title va ixtiyoriy izohni belgilang. Izohsiz obyekt ham qabul qilinsin.",
    concepts: [
      ["interface","Obyektning kutilgan tuzilishini nomlaydi","Bir xil dars shaklini bir nechta funksiyada ishlating. Nimani e’lon qilasiz","Umumiy shartnoma maydonlarni bir joyda belgilaydi"],
      ["ixtiyoriy xossa","Berilmasligi mumkin bo‘lgan maydon","note?: string qanday xossa","Savol belgisi maydonni tashlab ketishga ruxsat beradi"],
      ["readonly","Xossaga shu tur orqali qayta tayinlashni cheklaydi","Id ni yozilgach kod orqali o‘zgartirish cheklansin. Qaysi belgi mos","TypeScript qayta tayinlashni tekshiradi"],
      ["extends","Interfeysni avvalgi interfeys bilan kengaytiradi","ScoredLesson avvalgi Lesson maydonlarini ham olsin. Qaysi kalit so‘z kerak","Yangi tur eski tuzilishga ball qo‘shadi"],
      ["strukturaviy moslik","Obyektning talab etilgan maydonlari bo‘yicha tekshiruv","Boshqa nomdagi obyekt ham kerakli maydonlarga ega. Nega parametrga mos","Moslik kerakli tuzilish asosida baholanadi"],
    ],
  },
  "it-applied-4": {
    language: "TypeScript",
    code: "function first<T>(items: T[]): T | undefined {\n  return items[0];\n}\n// first([8,9]) → 8; first([]) → undefined",
    assignment: "first<T> funksiyasini yozing. Bo‘sh massiv uchun undefined qaytishini turda ifodalang.",
    concepts: [
      ["tur parametri","Chaqirilganda aniqlanadigan tur o‘rni","function first<T> da T nima","T turga berilgan mahalliy nom"],
      ["T[]","Elementlari T turidagi massiv","first funksiyasida ro‘yxat parametrining turi qaysi","Barcha elementlar umumiy parametr bilan bog‘langan"],
      ["T yoki undefined","Element yo‘qligini ham ifodalovchi natija turi","Bo‘sh ro‘yxatdan birinchi qiymat olinadi. Natija turi nimani qamrashi kerak","Element topilmasa undefined chiqadi"],
      ["constraint","Tur parametriga qo‘yiladigan talab","T da length xossasi bo‘lishini talab qilasiz. Bu nima","extends orqali ruxsat berilgan tuzilish cheklanadi"],
      ["inferensiya","Tur argumentini kirish qiymatidan topish","first([2,3]) da T ni qo‘lda bermadingiz. Nima yordam berdi","Kompilyator sonli elementlardan T ni chiqaradi"],
    ],
  },
  "it-applied-5": {
    language: "JSX",
    code: "<View style={{ flexDirection: \"row\", padding: 12 }}>\n  <Text>Fan</Text><Text>IT</Text>\n</View>\n// Ikki matn bir qatorda joylashadi.",
    assignment: "View ichida sarlavha va ikkita tugma joylashtiring. Tugmalarni bir qatorda sinang.",
    concepts: [
      ["View","Mobil ekran qismlarini guruhlovchi konteyner","Kartani va ichidagi matnni qaysi element bilan o‘raysiz","Konteyner bolalar joylashuvini boshqaradi"],
      ["flexDirection","Bolalarning asosiy joylashuv yo‘nalishi","Tugmalar yonma-yon bo‘lishi uchun row qaysi xossaga beriladi","row asosiy o‘q bo‘ylab qator hosil qiladi"],
      ["padding","Konteyner cheti bilan ichki mazmun orasidagi masofa","Matn karta chegarasiga yopishib qoldi. Nimani oshirasiz","Ichki bo‘shliq mazmunni chetdan uzoqlashtiradi"],
      ["margin","Element tashqarisidagi masofa","Kartani tashqi qo‘shnisidan uzoqlashtirish uchun nimani bering","Tashqi oraliq ikki elementni ajratadi"],
      ["alignItems","Bolalarni ko‘ndalang o‘qda tekislaydi","Vertikal ustundagi bolalarni en bo‘yicha markazlash kerak. Qaysi xossa mos","Ustunda ko‘ndalang o‘q gorizontal"],
    ],
  },
  "it-applied-6": {
    language: "JSX",
    code: "<Text selectable style={{fontSize: 18, lineHeight: 26}}>\n  Darsdagi kodni belgilang\n</Text>",
    assignment: "Uzun sarlavha va izohli karta tuzing. Katta shrift hamda ikki qatorli ko‘rinishda o‘qing.",
    concepts: [
      ["Text","Ekranda matn chiqaruvchi komponent","View ichida oddiy salom so‘zini nima bilan o‘raysiz","React Native matn tuguniga matn konteyneri kerak"],
      ["fontSize","Matn belgilarining o‘lchami","Sarlavha shriftini kattalashtirish uchun nimani o‘zgartirasiz","Uslubdagi son yozuv hajmini belgilaydi"],
      ["lineHeight","Matn satrining vertikal balandligi","Ikki satr juda zich chiqdi. Qaysi xossa yordam beradi","Satr balandligi qatorlar orasidagi masofaga ta’sir qiladi"],
      ["numberOfLines","Ko‘rinadigan satrlar chegarasi","Kartada sarlavhaga ko‘pi bilan ikki satr ajrating","Qiymat 2 bo‘lsa uzun matn cheklanadi"],
      ["selectable","Matnni tanlash imkoniyati","O‘quvchi misoldagi kodni belgilab nusxalashtirsin. Nima yoqiladi","Matnning tanlanishi nusxalashga yordam beradi"],
    ],
  },
  "it-applied-7": {
    language: "JSX",
    code: "<FlatList data={[{id:\"42\",title:\"Fizika\"}]}\n  keyExtractor={item => item.id}\n  renderItem={({item}) => <Text>{item.title}</Text>} />",
    assignment: "Darslar ro‘yxatini FlatList bilan ko‘rsating. Tartib o‘zgarganda element id si saqlansin.",
    concepts: [
      ["data","Ro‘yxat chizadigan qiymatlar massivi","Darslar massivini qaysi propga berasiz","Ro‘yxat shu manbadan element oladi"],
      ["renderItem","Bitta elementning ko‘rinishini yasovchi funksiya","item.title ni kartaga chiqarish qaysi propda yoziladi","Har satrga alohida render chaqiriladi"],
      ["keyExtractor","Barqaror satr kalitini ajratadigan funksiya","Tartiblashda komponent shaxsini saqlash uchun id ni qayerdan qaytarasiz","Barqaror kalit o‘ringa bog‘lanmaydi"],
      ["ListEmptyComponent","Ro‘yxat bo‘sh paytdagi ko‘rinish","Qidiruvda hech narsa topilmasa qayerda xabar chizasiz","Bo‘sh data uchun maxsus komponent chiqadi"],
      ["extraData","Ro‘yxatga tashqi holat o‘zgarganini bildiradigan prop","Tanlangan id data tashqarisida saqlanadi. Yangilanish uchun qaysi prop mos","FlatList tashqi qiymat o‘zgarishini ham ko‘radi"],
    ],
  },
  "it-applied-8": {
    language: "JSX",
    code: "const [note, setNote] = useState(\"\");\nreturn <TextInput value={note} onChangeText={setNote}\n  multiline maxLength={200} />;",
    assignment: "Izoh maydonini yarating. Matn, tozalash va bo‘sh izohni saqlash holatlarini sinang.",
    concepts: [
      ["value","Maydonda aks etadigan boshqariladigan qiymat","Saqlangan izoh matnini TextInput ga qanday prop orqali berasiz","Holatdagi matn maydonda ko‘rinadi"],
      ["onChangeText","Yangi matn bilan chaqiriladigan callback","Har harf bosilganda holatni qayerda yangilaysiz","Callback tayyor satrni beradi"],
      ["placeholder","Bo‘sh maydondagi qisqa namuna","Ism kiritilmaguncha namuna qanday ko‘rsatiladi","Namuna foydalanuvchi kiritgan qiymatga aylanmaydi"],
      ["multiline","Bir nechta satrga ruxsat beruvchi prop","Uzun konspekt yangi qatorda davom etsin. Nima yoqiladi","Maydon ko‘p satrli tahrir uchun ochiladi"],
      ["maxLength","Kiritiladigan matn uzunligi chegarasi","Izohni 200 belgi bilan cheklash uchun qaysi prop mos","Cheklov kiritish vaqtida ishlaydi"],
    ],
  },
  "it-applied-9": {
    language: "TypeScript",
    code: "router.push({ pathname: \"/lesson\", params: { id: \"it-next-11\" } });\n// Darsdan qaytish tugmasining ishlovchisida:\nif (router.canGoBack()) router.back();\nelse router.replace(\"/subjects\");",
    assignment: "Fan va dars ekranlari orasida o‘ting. To‘g‘ridan-to‘g‘ri ochilgan darsdan qaytish yo‘lini ham tekshiring.",
    concepts: [
      ["push","Tarixga yangi ekran qo‘shadi","Fan sahifasini saqlab darsni oching. Qaysi amal mos","Orqaga qaytganda fan ekrani mavjud"],
      ["replace","Hozirgi ekran yozuvini almashtiradi","Tugagan kirish ekranini tarixda qoldirmang. Nima ishlatiladi","Oldingi yozuv yangi manzilga almashadi"],
      ["back","Tarixdagi oldingi ekranga qaytadi","Darsdan u ochilgan fanga qaytish uchun qaysi amal kerak","Tarix oldingi manzilni saqlagan"],
      ["canGoBack","Orqaga qaytish imkoni borligini tekshiradi","Tashqi havoladan ochilganda tarix bo‘shmi. Buni nima bildiradi","Qaytishdan avval tarix mavjudligi tekshiriladi"],
      ["marshrut parametri","Ekranga manzilda uzatiladigan qiymat","Bitta lesson ekranida turli darslarni id bilan tanlash uchun nima kerak","Ekran id orqali to‘g‘ri yozuvni topadi"],
    ],
  },
  "it-applied-10": {
    language: "HTTP",
    code: "GET /lessons/42 HTTP/1.1\nHost: example.test\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"id\":42,\"title\":\"IT\"}",
    assignment: "Mahalliy darslar xizmati uchun o‘qish, yaratish va topilmagan manzil javoblarini jadvalga yozing.",
    concepts: [
      ["GET","Resursni o‘qish uchun ishlatiladigan metod","Fanlar katalogini olish kerak. Qaysi metodni tanlaysiz","So‘rov faqat joriy tasvirni oladi"],
      ["POST","Resursga ma’lumotni qayta ishlash uchun yuboradigan metod","Server yangi izoh yaratsin. Qaysi metod odatiy","Kolleksiyaga yangi yozuv yuboriladi"],
      ["404","Resurs topilmaganini bildiruvchi status","Mavjud bo‘lmagan dars id si so‘raldi. Qaysi status mos","Server shu manzilda resurs topmadi"],
      ["200","So‘rov muvaffaqiyatli bajarilganini bildiruvchi status","Katalog matni muvaffaqiyatli qaytdi. Qaysi status odatiy","Javob tanasida so‘ralgan ma’lumot bor"],
      ["Content-Type","Tana media turini bildiruvchi sarlavha","Javob JSON ekanini qayerda bildirasiz","application/json tana qanday talqin qilinishini ko‘rsatadi"],
    ],
  },
  "it-applied-11": {
    language: "HTTP",
    code: "POST /lessons HTTP/1.1\nHost: example.test\nContent-Type: application/json\nContent-Length: 14\n\n{\"title\":\"IT\"}\n\nHTTP/1.1 201 Created\nLocation: /lessons/42",
    assignment: "Darslar kolleksiyasiga yangi izoh qo‘shish va uni qayta o‘qish uchun resurs manzillarini loyihalang.",
    concepts: [
      ["kolleksiya","Bir turdagi resurslar to‘plami","/lessons manzili barcha darslarga tegishli. U nimani ifodalaydi","Yo‘l bitta yozuvga toraytirilmagan"],
      ["resurs identifikatori","Bitta yozuvni ajratadigan barqaror qiymat","/lessons/42 dagi 42 nima","Qiymat qaysi dars so‘ralganini bildiradi"],
      ["201 Created","Yangi resurs yaratilganini bildiruvchi javob","Yangi dars muvaffaqiyatli yaratildi. Qaysi javob mos","Server yangi resurs hosil qilgan"],
      ["Location","Yangi resurs manzili berilishi mumkin bo‘lgan javob sarlavhasi","Yaratilgan izohni qayerdan olishni qaysi sarlavhada bildirasiz","Mijoz aniq manzilni shu qiymatdan biladi"],
      ["stateless","Har bir so‘rov o‘zini qayta ishlash uchun zarur kontekstni olib kelishi","Ikkinchi so‘rov avvalgi suhbat bosqichiga bog‘lanmasin. Qaysi tamoyil mos","Server aynan joriy so‘rovdan zarur kontekstni oladi"],
    ],
  },
  "it-applied-12": {
    language: "JavaScript",
    code: "app.get(\"/lessons/:id\", (req, res) => {\n  const item = lessons.find(x => String(x.id) === req.params.id);\n  if (!item) return res.status(404).end();\n  return res.json(item);\n});",
    assignment: "Express uchun dars ro‘yxati va bitta dars yo‘lini yozing. Mavjud va mavjud bo‘lmagan id ni sinang.",
    concepts: [
      ["app.get","GET yo‘lini ro‘yxatdan o‘tkazadi","Katalogni o‘qish marshrutini qaysi funksiya bilan e’lon qilasiz","Metod va yo‘l handler bilan bog‘lanadi"],
      ["req.params","Yo‘l ichidagi nomlangan qiymatlar","Route /lessons/:id uchun so‘ralgan id qayerda","Yo‘ldagi bo‘lak id nomiga moslanadi"],
      ["req.query","Manzildagi so‘rov parametrlarini beradi","/lessons?level=2 da level qayerdan o‘qiladi","Savol belgisidan keyingi qism query hisoblanadi"],
      ["res.json","Qiymatni JSON javobi qilib yuboradi","Darslar massivini JSON ko‘rinishida qaytarish uchun nima ishlatasiz","Metod javob turini belgilab tanani yuboradi"],
      ["res.status","Javobning HTTP kodini belgilaydi","Topilmagan darsga javob yuborish oldidan 404 ni qayerda berasiz","Status javob tanasidan avval o‘rnatiladi"],
    ],
  },
  "it-applied-13": {
    language: "JavaScript",
    code: "app.use((req, res, next) => {\n  console.log(req.method, req.path);\n  next();\n});\napp.get(\"/lessons\", (req, res) => res.json([]));",
    assignment: "So‘rov vaqtini yozadigan middleware va yakuniy handler tuzing. Jurnaldagi ketma-ketlikni tekshiring.",
    concepts: [
      ["app.use","Middleware ni oqimga ulaydi","Barcha mos so‘rovlarga vaqt yozuvchisini qayerda ro‘yxatdan o‘tkazasiz","U keyingi handlerlardan oldin ishga tushishi mumkin"],
      ["next()","Boshqaruvni keyingi mos ishlovchiga beradi","Jurnalga yozib bo‘lgach so‘rov davom etsin. Nima chaqirasiz","Javob hali yuborilmagan"],
      ["next(error)","Xatoni xato ishlovchisiga uzatadi","Faylni o‘qish xatosini markaziy ishlovchiga qanday yuborasiz","Xato argumenti maxsus yo‘lni tanlaydi"],
      ["res.end()","Javob oqimini yakunlaydi","Tanasiz javobni yakunlash kerak. Qaysi amal mos","So‘rovga boshqa javob yozish kerak bo‘lmaydi"],
      ["ro‘yxatdan o‘tish tartibi","Middleware ketma-ketligini belgilovchi omil","Jurnal handlerdan keyin qo‘yilgani sabab ishlamadi. Nimani tekshirasiz","Javobni yakunlagan handler oqimni davom ettirmasligi mumkin"],
    ],
  },
  "it-applied-14": {
    language: "SQL",
    code: "SELECT title, score FROM lessons\nWHERE score >= 80\nORDER BY score DESC, id ASC\nLIMIT 2;",
    assignment: "SQLite da title va score ustunli jadvaldan eng yuqori ikkita ballni tanlang. Teng ballga ikkinchi tartib kaliti qo‘shing.",
    concepts: [
      ["SELECT","Natija ustunlarini tanlaydi","Faqat title va score ko‘rinsin. Ularni qaysi bandda yozasiz","Natijaga aynan sanalgan ustunlar kiradi"],
      ["FROM","O‘qiladigan jadvalni belgilaydi","lessons jadvali manba bo‘lsin. Qaysi band kerak","So‘rov qatorlarni shu manbadan oladi"],
      ["WHERE","Qatorni shart asosida tanlaydi","80 dan past ballar chiqmasin. Shart qayerga yoziladi","Filtr mos kelmagan qatorlarni olib tashlaydi"],
      ["ORDER BY","Natija qatorlari tartibini belgilaydi","Eng yuqori ball boshida ko‘rinsin. Qaysi bandga score DESC yozasiz","Kamayish tartibi katta qiymatlarni oldinga chiqaradi"],
      ["LIMIT","Qaytadigan qatorlar sonini cheklaydi","Faqat dastlabki ikki natija kerak. Qaysi bandni ishlatasiz","Tartiblangan natijadan ikkita qator olinadi"],
    ],
  },
  "it-applied-15": {
    language: "TypeScript",
    code: "const title = \"O'Brien\";\nconst rows = await db.getAllAsync(\n  \"SELECT id FROM lessons WHERE title = ?\", [title]\n);",
    assignment: "SQLite da WHERE title = ? so‘rovini yozing. O‘tkir va O'Brien nomlarini parametr bilan qidiring.",
    concepts: [
      ["placeholder","SQL ichida qiymat uchun ajratilgan o‘rin","WHERE id = ? ifodasidagi savol belgisi nima","Qiymat so‘rov matnidan alohida uzatiladi"],
      ["parametr bog‘lash","Qiymatni tayyor so‘rov o‘rniga uzatish","Apostrofli ismni qidirishda qaysi usul mos","Drayver ismni matn qiymati sifatida oladi"],
      ["ruxsat etilgan ustunlar ro‘yxati","Dinamik tartiblash nomlarini tekshirish usuli","Foydalanuvchi title yoki score bo‘yicha saralay olsin. Tanlovni qanday cheklaysiz","Identifikator oldindan ma’lum variantdan olinadi"],
      ["IS NULL","SQL da yo‘q qiymatni tekshirish sharti","Izoh maydoni bo‘sh qiymat NULL bo‘lgan qatorlar kerak. Nima yoziladi","NULL bilan oddiy tenglik rost natija bermaydi"],
      ["argumentlar tartibi","Raqamsiz savol belgilariga qiymatlar mosligini belgilaydi","WHERE a = ? AND b = ? uchun ikkita qiymat uzatildi. Moslik nimaga bog‘liq","Birinchi qiymat birinchi o‘ringa boradi"],
    ],
  },
};

export function completeAppliedLesson(lesson: Lesson): Lesson {
  const topic = topics[lesson.id];
  if (!topic) return lesson;
  const { concepts, assignment } = topic;
  const quiz = concepts.flatMap(([answer, definition, question, reason], i) =>
    [definition + '. Qaysi tushuncha mos?', question + '?'].map((prompt, j) => {
      const choices = [concepts[(i + 1 + j) % concepts.length][0], concepts[(i + 3 + j) % concepts.length][0]];
      const correct = (i + j) % 3;
      choices.splice(correct, 0, answer);
      return {question: prompt, choices, correct, explanation: answer + ' — ' + definition + '. ' + reason + '.'};
    })
  );
  const nodes = concepts.slice(0, 3).map(([label, detail]) => ({label, detail}));
  return {
    ...lesson, minutes: 22, review: 'reviewed',
    objectives: [...lesson.objectives, assignment],
    blocks: [
      ...lesson.blocks,
      {type:'code', language: topic.language, code: topic.code},
      {type:'diagram', title: lesson.title + ' bo‘yicha tushunchalar', nodes, alt: nodes.map(n => n.label + ': ' + n.detail).join('. '), caption: lesson.title},
      {type:'example', title:'Amalda qo‘llash', steps: concepts.map(([term,, problem, reason]) => problem + '? ' + term + '. ' + reason + '.')},
      {type:'text', title:'Mustaqil topshiriq', body: assignment},
    ],
    quiz,
  };
}
