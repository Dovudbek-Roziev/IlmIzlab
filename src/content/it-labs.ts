import type { Lesson } from './model';

type Lab = {
  id: string; level: Lesson['level']; title: string; scenario: string;
  expression: string; theory: string; assignment: string;
  check: [question: string, answer: string, first: string, second: string];
  cases: [input: string, output: string][];
};

const labs: Lab[] = [
  {
    id: "it-lab-1", level: 2, title: "Matndan chekka bo‘shliqlarni olib tashlash", scenario: "Matnni tozalash",
    expression: "value.trim()",
    check: ["trim matn o‘rtasidagi ikki bo‘shliqqa nima qiladi?","Ikkalasini saqlaydi","Bittaga qisqartiradi","Ikkalasini olib tashlaydi"],
    theory: "trim ikki chetdagi bo‘shliq va tablarni olib tashlaydi. So‘zlar orasidagi bo‘shliqlar saqlanadi.",
    assignment: "Profil ismini saqlash oldidan tozalang. Faqat bo‘shliqlardan iborat ism uchun alohida xabar chiqaring.",
    cases: [["\" IT \"","\"IT\""], ["\"IT\"","\"IT\""], ["\"  \"","\"\""], ["\"\"","\"\""], ["\"a b\"","\"a b\""], ["\" it\"","\"it\""], ["\"\\tOK\\n\"","\"OK\""], ["\" IT  kurs \"","\"IT  kurs\""], ["\"A\"","\"A\""], ["\" 0 \"","\"0\""]],
  },
  {
    id: "it-lab-2", level: 2, title: "So‘zlarni ajratish", scenario: "So‘zlar ro‘yxati",
    expression: "value.trim().split(/\\s+/).filter(Boolean)",
    check: ["Bo‘sh kiritishdan nega bo‘sh massiv chiqadi?","Bo‘sh bo‘lak filtrlanadi","split doim bo‘sh massiv beradi","trim null qaytaradi"],
    theory: "Avval chetlar tozalanadi. Bir yoki bir nechta bo‘shliq ajratuvchi hisoblanadi. Bo‘sh satrdan qolgan bo‘sh bo‘lak filtrlanadi.",
    assignment: "Dars sarlavhasini so‘zlarga ajrating. Ikki bo‘shliq va tab bir xil natija berishini tekshiring.",
    cases: [["\"\"","[]"], ["\"bir\"","[\"bir\"]"], ["\"ikki so‘z\"","[\"ikki\",\"so‘z\"]"], ["\" a  b \"","[\"a\",\"b\"]"], ["\"x\\ty\"","[\"x\",\"y\"]"], ["\"A B C\"","[\"A\",\"B\",\"C\"]"], ["\"   \"","[]"], ["\" test \"","[\"test\"]"], ["\"0 1\"","[\"0\",\"1\"]"], ["\"a\\nb\"","[\"a\",\"b\"]"]],
  },
  {
    id: "it-lab-3", level: 2, title: "Satr prefiksini aniqlash", scenario: "IT kodi",
    expression: "value.startsWith(\"IT\")",
    check: ["Prefiksni registrga bog‘lamaslik uchun qanday o‘zgarish kerak?","Matn va prefiks registrini birxillashtirish","Matnni teskari yozish","Faqat uzunlikni solishtirish"],
    theory: "Prefiks satrning aynan boshida bo‘lishi kerak. Katta va kichik harflar farqlanadi.",
    assignment: "Kurs kodlarini IT prefiksi bo‘yicha ajrating. Oldida bo‘shliq keladigan kod uchun alohida sinov yozing.",
    cases: [["\"IT\"","true"], ["\"it\"","false"], ["\"IT-01\"","true"], ["\"XIT\"","false"], ["\" IT\"","false"], ["\"I\"","false"], ["\"IT2026\"","true"], ["\"\"","false"], ["\"It\"","false"], ["\"IT kurs\"","true"]],
  },
  {
    id: "it-lab-4", level: 2, title: "Fayl kengaytmasini tanish", scenario: "Fayl nomi",
    expression: "value.toLowerCase().endsWith(\".pdf\")",
    check: [".pdf bilan tugagan nom nimani tasdiqlaydi?","Nomning oxirgi belgilarini","Fayl mazmunining yaroqliligini","Fayl albatta ochilishini"],
    theory: "Nom kichik harfga o‘tkazilgach, oxirgi to‘rtta belgi tekshiriladi. Bu faqat fayl nomiga oid qoida.",
    assignment: "Materiallar ro‘yxatidan PDF nomlarini tanlang. Ikki kengaytmali nomni ham sinang.",
    cases: [["\"a.pdf\"","true"], ["\"A.PDF\"","true"], ["\"a.pdf.txt\"","false"], ["\"pdf\"","false"], ["\"x.PdF\"","true"], ["\"\"","false"], ["\"xpdf\"","false"], ["\"a.txt\"","false"], ["\".pdf\"","true"], ["\"a.pdf \"","false"]],
  },
  {
    id: "it-lab-5", level: 2, title: "Satr ichidagi bo‘lakni qidirish", scenario: "Qidiruv",
    expression: "value.toLowerCase().includes(\"it\")",
    check: ["Nega kitob so‘zi mos keladi?","it ketma-ket joylashgan","i va t istalgan o‘rinda bo‘lishi yetarli","Faqat to‘liq so‘z tekshiriladi"],
    theory: "includes bo‘lakning satr ichida uzluksiz uchrashini tekshiradi. Qidiruvdan oldin registr birxillashtiriladi.",
    assignment: "Fan qidiruvini yozing. Moslik satrning boshida, o‘rtasida va oxirida kelgan uchta misol tuzing.",
    cases: [["\"IT\"","true"], ["\"kitob\"","true"], ["\"it\"","true"], ["\"fan\"","false"], ["\"I T\"","false"], ["\"\"","false"], ["\"Git\"","true"], ["\"tI\"","false"], ["\"It kurs\"","true"], ["\"til\"","false"]],
  },
  {
    id: "it-lab-6", level: 2, title: "Unicode kod nuqtalarini sanash", scenario: "Belgilar hisobi",
    expression: "Array.from(value).length",
    check: ["Bitta ko‘rinadigan bayroq nega 2 chiqishi mumkin?","Ikki kod nuqtasidan tuziladi","Bo‘shliq qo‘shiladi","Array.from har doim ikkiga ko‘paytiradi"],
    theory: "Satr iteratori kod nuqtalari bo‘yicha yuradi. Bitta emoji bir nechta kod nuqtasidan ham tuzilishi mumkin.",
    assignment: "A, 😀 va A😀 satrlarida length hamda iterator hisobini solishtiring.",
    cases: [["\"A\"","1"], ["\"😀\"","1"], ["\"A😀\"","2"], ["\"\"","0"], ["\"ab\"","2"], ["\"👍🏽\"","2"], ["\"🇺🇿\"","2"], ["\"abc\"","3"], ["\"é\"","2"], ["\"🙂🙂\"","2"]],
  },
  {
    id: "it-lab-7", level: 2, title: "Satrni belgilangan engacha to‘ldirish", scenario: "Dars kodi",
    expression: "value.padStart(4, \"0\")",
    check: ["Qiymat nega satr sifatida saqlanadi?","Boshidagi nollar yozuvda saqlanishi uchun","Nolni qo‘shish tezlashishi uchun","padStart son qaytarishi uchun"],
    theory: "To‘rt belgidan qisqa kod boshiga nol oladi. Uzun kod qisqartirilmaydi.",
    assignment: "Dars raqamlarini kamida to‘rt xonali matn ko‘rinishida chiqaring. Uzun identifikatorni ham tekshiring.",
    cases: [["\"1\"","\"0001\""], ["\"12\"","\"0012\""], ["\"123\"","\"0123\""], ["\"1234\"","\"1234\""], ["\"12345\"","\"12345\""], ["\"\"","\"0000\""], ["\"0\"","\"0000\""], ["\"01\"","\"0001\""], ["\"AB\"","\"00AB\""], ["\"IT7\"","\"0IT7\""]],
  },
  {
    id: "it-lab-8", level: 2, title: "Belgini barcha o‘rinlarda almashtirish", scenario: "Sarlavha manzili",
    expression: "value.replaceAll(\" \", \"-\")",
    check: ["Tab nega chiziqqa almashtirilmaydi?","Qidirilayotgan belgi oddiy bo‘shliq","Tab satrni tugatadi","replaceAll faqat bir marta ishlaydi"],
    theory: "Har bir oddiy bo‘shliq alohida almashtiriladi. Ketma-ket ikki bo‘shliq ikkita chiziq beradi.",
    assignment: "Sarlavhada bo‘shliqlarni chiziq bilan almashtiring. Tab va oddiy bo‘shliq farqini kuzating.",
    cases: [["\"a b\"","\"a-b\""], ["\" a\"","\"-a\""], ["\"a  b\"","\"a--b\""], ["\"a\"","\"a\""], ["\"a \"","\"a-\""], ["\"\"","\"\""], ["\" x y \"","\"-x-y-\""], ["\"a\\tb\"","\"a\\tb\""], ["\"1 2 3\"","\"1-2-3\""], ["\" \"","\"-\""]],
  },
  {
    id: "it-lab-9", level: 2, title: "Massivdan oxirgi ikkita qiymat", scenario: "Oxirgi urinishlar",
    expression: "value.slice(-2)",
    check: ["Asl tarixga nima bo‘ladi?","slice yangi massiv beradi","Oxirgi ikkita yozuv o‘chadi","Tartibi teskari bo‘ladi"],
    theory: "Manfiy boshlanish oxirdan sanaladi. Ikki elementdan qisqa massiv to‘liq nusxalanadi.",
    assignment: "Oxirgi ikki ballni ko‘rsating. Asl ballar ro‘yxatining uzunligi saqlanishini tekshiring.",
    cases: [["[]","[]"], ["[0]","[0]"], ["[2,0]","[2,0]"], ["[0,2,0]","[2,0]"], ["[-2,1,4]","[1,4]"], ["[1,1,2]","[1,2]"], ["[3,2,1]","[2,1]"], ["[4,0,0,3]","[0,3]"], ["[1,-2]","[1,-2]"], ["[7,8,10]","[8,10]"]],
  },
  {
    id: "it-lab-10", level: 2, title: "Massivni matnga birlashtirish", scenario: "Fan teglari",
    expression: "value.join(\" / \")",
    check: ["Bitta tegda ajratuvchi nega ko‘rinmaydi?","Qo‘shni elementlar jufti yo‘q","Element son bo‘lgani uchun","join birinchi tegni tashlaydi"],
    theory: "Ajratuvchi faqat qo‘shni elementlar orasida yoziladi. Bo‘sh massiv bo‘sh satr beradi.",
    assignment: "Natijalar qatorini yarating. Oxirida ortiqcha ajratuvchi yo‘qligini tekshiring.",
    cases: [["[]","\"\""], ["[0]","\"0\""], ["[2,0]","\"2 / 0\""], ["[0,2,0]","\"0 / 2 / 0\""], ["[-2,1,4]","\"-2 / 1 / 4\""], ["[1,1,2]","\"1 / 1 / 2\""], ["[3,2,1]","\"3 / 2 / 1\""], ["[4,0,0,3]","\"4 / 0 / 0 / 3\""], ["[1,-2]","\"1 / -2\""], ["[7,8,10]","\"7 / 8 / 10\""]],
  },
  {
    id: "it-lab-11", level: 2, title: "Birinchi mos indeks", scenario: "Nolning o‘rni",
    expression: "value.indexOf(0)",
    check: ["Indeksni if (index) bilan tekshirishda qaysi moslik yo‘qoladi?","Birinchi o‘rindagi moslik","Oxirgi o‘rindagi har qanday moslik","Har bir musbat indeks"],
    theory: "indexOf birinchi mos indeksni qaytaradi. Moslik topilmasa natija −1 bo‘ladi. Indeks 0 ham haqiqiy natijadir.",
    assignment: "Birinchi nol ball qayerda turganini chiqaring. Nol topilmagan holat uchun matn belgilang.",
    cases: [["[]","-1"], ["[0]","0"], ["[2,0]","1"], ["[0,2,0]","0"], ["[-2,1,4]","-1"], ["[1,1,2]","-1"], ["[3,2,1]","-1"], ["[4,0,0,3]","1"], ["[1,-2]","-1"], ["[7,8,10]","-1"]],
  },
  {
    id: "it-lab-12", level: 2, title: "Oxirgi mos indeks", scenario: "Oxirgi nol",
    expression: "value.lastIndexOf(0)",
    check: ["lastIndexOf qaytargan indeks qayerdan sanaladi?","Massiv boshidan noldan","Oxiridan birdan","Boshidan birdan"],
    theory: "Qidiruv oxirdan boshlanadi, qaytgan indeks boshidan sanaladi. Bir nechta moslikda eng katta indeks olinadi.",
    assignment: "Oxirgi nol ballning indeksini toping. Natijani birinchi nol indeksi bilan taqqoslang.",
    cases: [["[]","-1"], ["[0]","0"], ["[2,0]","1"], ["[0,2,0]","2"], ["[-2,1,4]","-1"], ["[1,1,2]","-1"], ["[3,2,1]","-1"], ["[4,0,0,3]","2"], ["[1,-2]","-1"], ["[7,8,10]","-1"]],
  },
  {
    id: "it-lab-13", level: 2, title: "Massivni bir qavat tekislash", scenario: "Modul ballari",
    expression: "value.flat(1)",
    check: ["flat(1) ichma-ich uch qatlamda nechta qatlamni yoyadi?","Bitta","Ikkita","Barchasini"],
    theory: "flat(1) ichki massivning bir qatlamini tashqi ro‘yxatga yoyadi. Chuqurroq qatlam saqlanadi.",
    assignment: "Modullar bo‘yicha ajratilgan ballarni bitta ro‘yxatga yig‘ing. Uch qavatli misol kiriting.",
    cases: [["[]","[]"], ["[[1]]","[1]"], ["[[2,3],[4]]","[2,3,4]"], ["[1,[2,[3]]]","[1,2,[3]]"], ["[[0],[]]","[0]"], ["[[1,2],3]","[1,2,3]"], ["[[[5]]]","[[5]]"], ["[1,2]","[1,2]"], ["[[3],[4],[5]]","[3,4,5]"], ["[[],7]","[7]"]],
  },
  {
    id: "it-lab-14", level: 2, title: "Nusxani teskari tartiblash", scenario: "Teskari tarix",
    expression: "[...value].reverse()",
    check: ["Asl tartibni saqlash uchun qaysi amal avval bajariladi?","Tashqi massivni nusxalash","Asl massivni reverse qilish","Oxirgi elementni o‘chirish"],
    theory: "Spread yangi tashqi massiv yaratadi. reverse shu nusxa tartibini o‘zgartiradi.",
    assignment: "Faoliyat tarixini eng yangisidan ko‘rsating. Asl massiv o‘sha tartibda qolishini tekshiring.",
    cases: [["[]","[]"], ["[0]","[0]"], ["[2,0]","[0,2]"], ["[0,2,0]","[0,2,0]"], ["[-2,1,4]","[4,1,-2]"], ["[1,1,2]","[2,1,1]"], ["[3,2,1]","[1,2,3]"], ["[4,0,0,3]","[3,0,0,4]"], ["[1,-2]","[-2,1]"], ["[7,8,10]","[10,8,7]"]],
  },
  {
    id: "it-lab-15", level: 2, title: "Juft qiymatlarni sanash", scenario: "Juftlar soni",
    expression: "value.filter(n => n % 2 === 0).length",
    check: ["Manfiy juft son nima uchun hisobga kiradi?","2 ga bo‘lganda qoldiq nol","Manfiy ishora avtomatik o‘chiriladi","Har bir manfiy son juft"],
    theory: "Juft son 2 ga qoldiqsiz bo‘linadi. Nol va manfiy juft son ham hisobga kiradi.",
    assignment: "Berilgan o‘lchovlarda juft qiymatlar nechta ekanini toping va qo‘lda sanang.",
    cases: [["[]","0"], ["[0]","1"], ["[2,0]","2"], ["[0,2,0]","3"], ["[-2,1,4]","2"], ["[1,1,2]","1"], ["[3,2,1]","1"], ["[4,0,0,3]","3"], ["[1,-2]","1"], ["[7,8,10]","2"]],
  },
  {
    id: "it-lab-16", level: 3, title: "Ketma-ket yig‘indilar", scenario: "Jamlangan ball",
    expression: "value.map((_, i) => value.slice(0, i + 1).reduce((a, b) => a + b, 0))",
    check: ["Uzun ro‘yxatda takroriy yig‘indini qanday kamaytirasiz?","Bitta yurishda joriy yig‘indini yangilash","Har safar hammasini saralash","Har qiymatni ikki marta ko‘rish"],
    theory: "Har o‘rinda boshidan shu o‘ringacha yig‘indi olinadi. Bu sodda variant oldingi bo‘laklarni qayta hisoblaydi.",
    assignment: "Kunlik ballardan jami ball tarixini tuzing. Keyin bitta sikl bilan o‘sha natijani oling.",
    cases: [["[]","[]"], ["[0]","[0]"], ["[2,0]","[2,2]"], ["[0,2,0]","[0,2,2]"], ["[-2,1,4]","[-2,-1,3]"], ["[1,1,2]","[1,2,4]"], ["[3,2,1]","[3,5,6]"], ["[4,0,0,3]","[4,4,4,7]"], ["[1,-2]","[1,-1]"], ["[7,8,10]","[7,15,25]"]],
  },
  {
    id: "it-lab-17", level: 3, title: "Qo‘shni qiymatlar farqi", scenario: "Kunlik o‘zgarish",
    expression: "value.slice(1).map((n, i) => n - value[i])",
    check: ["Farq manfiy chiqsa, bu nimani bildiradi?","Keyingi qiymat oldingisidan kichik","Kirish noto‘g‘ri","Ikkala qiymat teng"],
    theory: "Ikkinchi elementdan boshlab har qiymatdan oldingisi ayiriladi. Bitta elementda solishtirish uchun juftlik yo‘q.",
    assignment: "Haroratlar ro‘yxatidan kunlik o‘zgarishlarni chiqaring. Sovigan kunda ishora qanday bo‘lishini tekshiring.",
    cases: [["[]","[]"], ["[0]","[]"], ["[2,0]","[-2]"], ["[0,2,0]","[2,-2]"], ["[-2,1,4]","[3,3]"], ["[1,1,2]","[0,1]"], ["[3,2,1]","[-1,-1]"], ["[4,0,0,3]","[-4,0,3]"], ["[1,-2]","[-3]"], ["[7,8,10]","[1,2]"]],
  },
  {
    id: "it-lab-18", level: 3, title: "Qiymatni oraliqqa cheklash", scenario: "Ball chegarasi",
    expression: "Math.min(100, Math.max(0, value))",
    check: ["Ichki max(0, value) qaysi chegarani tekshiradi?","Pastki","Yuqori","Ikkalasini"],
    theory: "Ichki max pastki chegarani, tashqi min yuqori chegarani saqlaydi. Oraliqdagi qiymat o‘zgarishsiz chiqadi.",
    assignment: "Ballni 0 dan 100 gacha cheklang. Chegaralarning ikki tomonida sinang.",
    cases: [["-10","0"], ["-1","0"], ["0","0"], ["1","1"], ["30","30"], ["99","99"], ["100","100"], ["101","100"], ["120","100"], ["55","55"]],
  },
  {
    id: "it-lab-19", level: 3, title: "Butun sahifalar sonini hisoblash", scenario: "Sahifalash",
    expression: "Math.ceil(value / 5)",
    check: ["Oxirida bitta element ortsa qaysi yaxlitlash kerak?","Yuqoriga","Pastga","Eng yaqin songa"],
    theory: "Har sahifaga beshtadan element joylanadi. To‘liq bo‘lmagan oxirgi sahifa ham sanaladi. Kirish manfiy bo‘lmagan butun son.",
    assignment: "Beshtalik sahifalar uchun 0, 5 va 6 elementli ro‘yxatni tekshiring.",
    cases: [["0","0"], ["1","1"], ["4","1"], ["5","1"], ["6","2"], ["9","2"], ["10","2"], ["11","3"], ["21","5"], ["25","5"]],
  },
  {
    id: "it-lab-20", level: 3, title: "Qoldiq bilan davriy tanlash", scenario: "Navbat",
    expression: "((value % 3) + 3) % 3",
    check: ["−1 indeks uch elementli navbatda qayerga tushadi?","Oxirgi o‘ringa","Birinchi o‘ringa","Ro‘yxatdan tashqariga"],
    theory: "JavaScript qoldig‘i manfiy bo‘lishi mumkin. Uch qo‘shib qayta qoldiq olish indeksni 0–2 oralig‘iga keltiradi.",
    assignment: "Uch rangli navbat yarating. Orqaga yurganda ham haqiqiy indeks olinishini tekshiring.",
    cases: [["-7","2"], ["-3","0"], ["-1","2"], ["0","0"], ["1","1"], ["2","2"], ["3","0"], ["4","1"], ["8","2"], ["12","0"]],
  },
  {
    id: "it-lab-21", level: 3, title: "Sekundlarni daqiqa va sekundga ajratish", scenario: "Vaqt ko‘rsatkichi",
    expression: "[Math.floor(value / 60), value % 60]",
    check: ["Sekund qismi nima uchun 60 dan kichik?","U 60 ga bo‘lish qoldig‘i","Math.floor doim 59 beradi","Kirish 60 dan kichik bo‘lishi shart"],
    theory: "Butun bo‘linma to‘liq daqiqalar, qoldiq esa ortgan sekundlar soni. Kirish manfiy bo‘lmagan butun son.",
    assignment: "Taymer uchun daqiqa va sekund juftini chiqaring. 59 dan 60 ga o‘tishni tekshiring.",
    cases: [["0","[0,0]"], ["1","[0,1]"], ["59","[0,59]"], ["60","[1,0]"], ["61","[1,1]"], ["119","[1,59]"], ["120","[2,0]"], ["180","[3,0]"], ["3599","[59,59]"], ["3600","[60,0]"]],
  },
  {
    id: "it-lab-22", level: 3, title: "Stekda oxirgi amalni qaytarish", scenario: "Bekor qilish tarixi",
    expression: "value.slice(0, -1)",
    check: ["Stekdan qaysi yozuv birinchi olinadi?","Eng oxirgi qo‘shilgan","Eng oldin qo‘shilgan","Eng kichik qiymat"],
    theory: "Stek oxiridan olinadi. Oxirgi yozuvsiz nusxa avvalgi holatlar tarixini beradi.",
    assignment: "Matn tahrirlari tarixidan oxirgi tahrirni olib tashlang. Bo‘sh tarix va bitta tahrirni sinang.",
    cases: [["[]","[]"], ["[0]","[]"], ["[2,0]","[2]"], ["[0,2,0]","[0,2]"], ["[-2,1,4]","[-2,1]"], ["[1,1,2]","[1,1]"], ["[3,2,1]","[3,2]"], ["[4,0,0,3]","[4,0,0]"], ["[1,-2]","[1]"], ["[7,8,10]","[7,8]"]],
  },
  {
    id: "it-lab-23", level: 3, title: "Navbatda birinchi vazifani chiqarish", scenario: "Vazifalar navbati",
    expression: "value.slice(1)",
    check: ["FIFO da yangi vazifa qayerga qo‘shiladi?","Navbat oxiriga","Navbat boshiga","Har safar o‘rtaga"],
    theory: "FIFO navbatida birinchi kelgan vazifa birinchi bajariladi. Indeks 1 dan boshlangan nusxa qolgan navbatni saqlaydi.",
    assignment: "Bosma navbatidan bitta buyurtmani bajaring va qolganlar tartibini tekshiring.",
    cases: [["[]","[]"], ["[0]","[]"], ["[2,0]","[0]"], ["[0,2,0]","[2,0]"], ["[-2,1,4]","[1,4]"], ["[1,1,2]","[1,2]"], ["[3,2,1]","[2,1]"], ["[4,0,0,3]","[0,0,3]"], ["[1,-2]","[-2]"], ["[7,8,10]","[8,10]"]],
  },
  {
    id: "it-lab-24", level: 3, title: "Ketma-ket takrorlarni siqish", scenario: "Signal yozuvi",
    expression: "value.filter((n, i) => i === 0 || n !== value[i - 1])",
    check: ["Nega [1,2,1] dagi oxirgi 1 saqlanadi?","Oldingi qo‘shnisi boshqa","Birinchi 1 o‘chirilgan","Faqat indeks juft bo‘lgani uchun"],
    theory: "Har ketma-ket guruhning birinchi qiymati saqlanadi. Keyinroq qayta kelgan qiymat yangi guruh hisoblanadi.",
    assignment: "Datchik qaydlarida o‘zgarmagan qo‘shni qiymatlarni qisqartiring. A, B, A ketma-ketligi saqlansin.",
    cases: [["[]","[]"], ["[0]","[0]"], ["[2,0]","[2,0]"], ["[0,2,0]","[0,2,0]"], ["[-2,1,4]","[-2,1,4]"], ["[1,1,2]","[1,2]"], ["[3,2,1]","[3,2,1]"], ["[4,0,0,3]","[4,0,3]"], ["[1,-2]","[1,-2]"], ["[7,8,10]","[7,8,10]"]],
  },
  {
    id: "it-lab-25", level: 3, title: "O‘sish tartibini tekshirish", scenario: "Tartib nazorati",
    expression: "value.every((n, i) => i === 0 || value[i - 1] <= n)",
    check: ["Qaysi qo‘shni juftlik kamaymaslik qoidasini buzadi?","7 dan 6 ga o‘tish","6 dan 7 ga o‘tish","7 dan 7 ga o‘tish"],
    theory: "Har qiymat oldingisidan kichik bo‘lmasligi kerak. Teng qo‘shnilar ruxsat etilgan. Bo‘sh massivda qarshi misol yo‘q.",
    assignment: "Saralashdan oldin ballar allaqachon tartiblanganini tekshiring. Takroriy qiymatli holatni kiriting.",
    cases: [["[]","true"], ["[0]","true"], ["[2,0]","false"], ["[0,2,0]","false"], ["[-2,1,4]","true"], ["[1,1,2]","true"], ["[3,2,1]","false"], ["[4,0,0,3]","false"], ["[1,-2]","false"], ["[7,8,10]","true"]],
  },
  {
    id: "it-lab-26", level: 3, title: "Ketma-ket juftlarni yaratish", scenario: "Qo‘shni juftlik",
    expression: "value.slice(1).map((n, i) => [value[i], n])",
    check: ["Beshta bekat orasida nechta qo‘shni bo‘lak bor?","4","5","6"],
    theory: "Har bir keyingi element avvalgi qo‘shnisi bilan juftlanadi. To‘rtta qiymat uchta juft beradi.",
    assignment: "Yo‘nalishdagi bekatlardan boshi va oxiri ma’lum bo‘lgan yo‘l bo‘laklarini tuzing.",
    cases: [["[]","[]"], ["[0]","[]"], ["[2,0]","[[2,0]]"], ["[0,2,0]","[[0,2],[2,0]]"], ["[-2,1,4]","[[-2,1],[1,4]]"], ["[1,1,2]","[[1,1],[1,2]]"], ["[3,2,1]","[[3,2],[2,1]]"], ["[4,0,0,3]","[[4,0],[0,0],[0,3]]"], ["[1,-2]","[[1,-2]]"], ["[7,8,10]","[[7,8],[8,10]]"]],
  },
  {
    id: "it-lab-27", level: 3, title: "Chastota jadvalida nolni hisoblash", scenario: "Natijalar soni",
    expression: "value.reduce((count, n) => count + Number(n === 0), 0)",
    check: ["Moslik false bo‘lganda sanagichga nechta qo‘shiladi?","0","1","−1"],
    theory: "Sanagich noldan boshlanadi. Moslik true bo‘lganda sonli qiymati 1 va hisob bittaga ortadi.",
    assignment: "Nol natijalar sonini toping, so‘ng funksiyani istalgan qidiriladigan songa moslang.",
    cases: [["[]","0"], ["[0]","1"], ["[2,0]","1"], ["[0,2,0]","2"], ["[-2,1,4]","0"], ["[1,1,2]","0"], ["[3,2,1]","0"], ["[4,0,0,3]","2"], ["[1,-2]","0"], ["[7,8,10]","0"]],
  },
  {
    id: "it-lab-28", level: 3, title: "Medianani hisoblash", scenario: "Markaziy ball",
    expression: "(()=>{ const a = [...value].sort((x,y) => x-y); const m = Math.floor(a.length/2); return !a.length ? null : a.length%2 ? a[m] : (a[m-1]+a[m])/2; })()",
    check: ["Juft uzunlikda medianani qanday topasiz?","Ikki markaziy sonning o‘rtachasi","Birinchi va oxirgi yig‘indisi","Faqat katta markaziy son"],
    theory: "Sonlar tartiblanadi. Toq uzunlikda o‘rtadagi son, juft uzunlikda ikki markaziy sonning o‘rtachasi olinadi. Bo‘sh to‘plamga null beramiz.",
    assignment: "Guruh ballari medianasini hisoblang. Juda katta bitta ball qo‘shib o‘rtacha va medianani solishtiring.",
    cases: [["[]","null"], ["[0]","0"], ["[2,0]","1"], ["[0,2,0]","0"], ["[-2,1,4]","1"], ["[1,1,2]","1"], ["[3,2,1]","2"], ["[4,0,0,3]","1.5"], ["[1,-2]","-0.5"], ["[7,8,10]","8"]],
  },
  {
    id: "it-lab-29", level: 4, title: "Loyiha uchun ballar hisobotini tuzish", scenario: "Baholash hisoboti",
    expression: "({jami:value.length, otdi:value.filter(n => n >= 80).length})",
    check: ["79 va 80 ball orasida qaysi biri o‘tadi?","Faqat 80","Ikkalasi","Faqat 79"],
    theory: "Hisobotda barcha urinishlar soni va 80 ballga yetganlar soni alohida saqlanadi. 80 ning o‘zi muvaffaqiyatga kiradi.",
    assignment: "Ballar ro‘yxati uchun hisobot funksiyasini yarating. Bo‘sh ro‘yxat va aynan 80 ballga alohida test yozing.",
    cases: [["[]","{\"jami\":0,\"otdi\":0}"], ["[79]","{\"jami\":1,\"otdi\":0}"], ["[80]","{\"jami\":1,\"otdi\":1}"], ["[81,70]","{\"jami\":2,\"otdi\":1}"], ["[100,80]","{\"jami\":2,\"otdi\":2}"], ["[0,1,2]","{\"jami\":3,\"otdi\":0}"], ["[90,80,70]","{\"jami\":3,\"otdi\":2}"], ["[79,80,81,82]","{\"jami\":4,\"otdi\":3}"], ["[100,100,100]","{\"jami\":3,\"otdi\":3}"], ["[40,60,80,100]","{\"jami\":4,\"otdi\":2}"]],
  },
  {
    id: "it-lab-30", level: 4, title: "Loyihada davom etish nuqtasi", scenario: "Keyingi dars",
    expression: "value.findIndex(done => !done)",
    check: ["Qaytgan −1 ni ekran qanday talqin qiladi?","Davom ettiriladigan dars qolmagan","Oxirgi darsni qayta ochish kerak","Birinchi dars ochilmagan"],
    theory: "Holatlar o‘quv tartibida keladi. Birinchi tugallanmagan darsning indeksi olinadi. −1 qaytsa kurs yakunini ko‘rsating.",
    assignment: "Dars holatlaridan davom etish tugmasini yarating. Hammasi tugaganida tugma o‘rniga natija chiqsin.",
    cases: [["[]","-1"], ["[true]","-1"], ["[false]","0"], ["[true,false]","1"], ["[false,true]","0"], ["[true,true]","-1"], ["[true,true,false]","2"], ["[false,false]","0"], ["[true,false,true]","1"], ["[true,true,true,false]","3"]],
  },
];

export const itLabs: Lesson[] = labs.map(lab => {
  const [input, output] = lab.cases[3];
  const code = 'const run = value => (' + lab.expression + ');';
  const outputs = [...new Set(lab.cases.map(pair => pair[1]))];
  const [question, answer, first, second] = lab.check;
  const choices = [first, second];
  const correct = lab.title.length % 3;
  choices.splice(correct, 0, answer);
  return {
    id: lab.id, subject: 'it', level: lab.level, title: lab.title, module: 'JavaScript amaliyoti',
    minutes: 22, review: 'reviewed', objectives: [lab.assignment],
    blocks: [
      { type: 'text', title: lab.scenario, body: lab.theory },
      { type: 'code', language: 'JavaScript', code },
      { type: 'diagram', title: 'Qiymatning o‘zgarishi', alt: input + ' → ' + lab.expression + ' → ' + output, caption: lab.scenario,
        nodes: [{label:'Kirish',detail:input},{label:'Hisoblash',detail:lab.expression},{label:'Chiqish',detail:output}] },
      { type: 'example', title: 'Funksiyani sinash', steps: ['run(' + input + ') chaqiriladi.', lab.theory, 'Natija: ' + output] },
      { type: 'text', title: 'Mustaqil topshiriq', body: lab.assignment },
    ],
    quiz: [...lab.cases.map(([argument, result], index) => {
      const other = outputs.filter(value => value !== result);
      const choices = [other[index % other.length]];
      if (other.length > 1) choices.push(other[(index+1) % other.length]);
      const correct = index % (choices.length + 1);
      choices.splice(correct, 0, result);
      return {question: 'run(' + argument + ') qanday natija beradi?', choices, correct,
        explanation: lab.theory + ' Bu kirishda natija ' + result + '.'};
    }), {question, choices, correct, explanation: answer + '. ' + lab.theory}],
  };
});
