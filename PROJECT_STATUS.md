# IlmIzlab holati

Ilovada mahalliy profil, fanlar bo‘yicha o‘quv yo‘li, dars va mashq qidiruvi, testlar, virtual laboratoriyalar, o‘qish vaqti va SQLite zaxira nusxasi mavjud.

## 650 ta dars maqsadi

| Fan | Yakuniy maqsad | Dasturga ulangan | Mazmuni tekshirilgan | To‘liq dars | Yangi mavzu kerak |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| IT | 100 | 70 | 70 | 50 | 30 |
| Avtoelektrika | 100 | 50 | 50 | 50 | 50 |
| Chip Tuning | 100 | 50 | 50 | 50 | 50 |
| Fizika | 100 | 50 | 50 | 50 | 50 |
| Matematika | 100 | 50 | 50 | 50 | 50 |
| Ingliz tili | 150 | 50 | 50 | 50 | 100 |
| Jami | 650 | 320 | 320 | 300 | 330 |

Ilovadagi 20 ta qo‘shimcha mustahkamlash mashqining mazmuni ham tekshirildi. `reviewed` dars mazmuni tekshiruvdan o‘tganini bildiradi.

1. Har bir fanda [o‘quv yo‘li](docs/CURRICULUM.md) bo‘yicha bittadan namunaviy darsni tekshirish. Fizikadagi «Tekis harakat» va IT’dagi `unknown` mavzusi tahrirga tayyor.
2. Qisqa darslarni nazariya, ishlangan misol, mustaqil topshiriq, vizual tushuntirish va izohli savollar bilan kengaytirish. [Dars sifati talablari](docs/LESSON_QUALITY.md)
3. Har bir fan bo‘yicha qolgan mavzularni modul tartibida yozish, yakuniy loyiha va modul baholashlarini qo‘shish. Yangi mavzu avvalgi dars va qo‘shimcha mashqlar bilan takrorlanmasligini tekshirish.
4. Android qurilmasida internetsiz dars ochish, test natijalari, faol o‘qish vaqti, zaxira nusxasi va simulyatsiyalarni sinash. Shundan keyin sinov APK yig‘ish.

`npm run content:audit -- --review` katalogdagi barcha dars va mashqning mazmun holatini hamda ma’lumot tuzilishini tekshiradi. `-- --milestone` har bir fanda kamida 50 ta to‘liq dars borligini, `-- --release` esa yakuniy maqsadni tekshiradi.

Avtomatik audit darsga savollar, ishlangan misol, mustaqil topshiriq yoki vizual tushuntirish qo‘shish zarurligini ko‘rsatadi. Audit mazmunning ilmiy to‘g‘riligini yoki qurilmadagi ishlashini tasdiqlamaydi.

Fan sahifasida darajalar bo‘yicha darslar, o‘zlashtirish belgilari va qo‘shimcha materiallar ochiladi. Dars ekranida javob berilgan savollar soni, qolgan savollar va natijadan so‘ng keyingi dars tugmasi mavjud. TypeScript va Android JavaScript eksporti tekshirildi. Qurilmada vizual sinov hali bajarilmadi.

English’dagi Personal pronouns, Object pronouns, This and that, These and those mavzulari kengaytirildi. «Tushunmaganda yordam so‘rash» yangi muloqot darsi qo‘shildi. Ushbu beshta darsda o‘ntadan izohli savol, vizual tushuntirish va yozma mashq bor. Yozma mashqlar oldindan berilgan javoblar bilan solishtiriladi. Harf registri, ortiqcha bo‘shliq, turli apostroflar va gap oxiridagi belgi hisobga olinadi. Erkin matnning grammatikasi va talaffuz avtomatik baholanmaydi.

## Har fanda kamida 50 ta dars bosqichi

Olti fanning har birida 50 ta to‘liq dars bor. Ushbu 300 ta darsda ishlangan misol, mustaqil topshiriq, chizma yoki simulyatsiya hamda 10–15 ta izohli test savoli mavjud. Katalogda IT bo‘yicha mazmuni tekshirilgan yana 20 ta qisqa dars bor. Ular keyingi bosqichda kengaytiriladi.

English uchun 19 ta yangi kundalik muloqot va yozish darsi qo‘shildi. Matematikaga o‘lchovlar, kasrlar, algebra, geometriya, statistika va ehtimollikdan 20 ta yangi dars qo‘shildi. Har yangi darsda o‘ntadan izohli savol, ishlangan misol, vizual tushuntirish va mustaqil topshiriq bor.
