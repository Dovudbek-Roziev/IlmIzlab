import type { Lesson } from './model';
export const itApplied: Lesson[] = [
  {
    "id": "it-applied-1",
    "subject": "it",
    "level": 2,
    "module": "TypeScript",
    "title": "TypeScript turlari",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "TypeScript turlari tushunchasini izohlash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "TypeScript statik tur tekshiruvini JavaScriptga qo‘shadi. Turlar odatda bajarilish vaqtida mavjud emas."
      },
      {
        "type": "example",
        "title": "Misol va tahlil",
        "steps": [
          "let n: number = 5; n = \"a\" mumkinmi?",
          "Yo‘q",
          "TypeScript statik tur tekshiruvini JavaScriptga qo‘shadi. Turlar odatda bajarilish vaqtida mavjud emas."
        ]
      }
    ],
    "quiz": [
      {
        "question": "let n: number = 5; n = \"a\" mumkinmi?",
        "choices": [
          "Ha",
          "Faqat Reactda",
          "Yo‘q"
        ],
        "correct": 2,
        "explanation": "TypeScript statik tur tekshiruvini JavaScriptga qo‘shadi. Turlar odatda bajarilish vaqtida mavjud emas."
      }
    ]
  },
  {
    "id": "it-applied-2",
    "subject": "it",
    "level": 2,
    "module": "TypeScript",
    "title": "Union types",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Union types tushunchasini izohlash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Union qiymat bir nechta ruxsat etilgan turdan biri bo‘lishini bildiradi."
      },
      {
        "type": "example",
        "title": "Misol va tahlil",
        "steps": [
          "string yoki number qanday yoziladi?",
          "string | number",
          "Union qiymat bir nechta ruxsat etilgan turdan biri bo‘lishini bildiradi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "string yoki number qanday yoziladi?",
        "choices": [
          "string & number",
          "boolean",
          "string | number"
        ],
        "correct": 2,
        "explanation": "Union qiymat bir nechta ruxsat etilgan turdan biri bo‘lishini bildiradi."
      }
    ]
  },
  {
    "id": "it-applied-3",
    "subject": "it",
    "level": 2,
    "module": "TypeScript",
    "title": "Interface",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Interface tushunchasini izohlash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Interface obyektning kutilgan tuzilishini tasvirlaydi."
      },
      {
        "type": "example",
        "title": "Misol va tahlil",
        "steps": [
          "TypeScript interface yordamida nimani tekshiradi?",
          "Xossalar tuzilishini",
          "Interface obyektning kutilgan tuzilishini tasvirlaydi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "TypeScript interface yordamida nimani tekshiradi?",
        "choices": [
          "Internet tezligini",
          "Disk hajmini",
          "Xossalar tuzilishini"
        ],
        "correct": 2,
        "explanation": "Interface obyektning kutilgan tuzilishini tasvirlaydi."
      }
    ]
  },
  {
    "id": "it-applied-4",
    "subject": "it",
    "level": 2,
    "module": "TypeScript",
    "title": "Generics",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Generics tushunchasini izohlash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Generic tur parametrini qabul qilib, tur xavfsizligini saqlagan holda qayta foydalanishni ta’minlaydi."
      },
      {
        "type": "example",
        "title": "Misol va tahlil",
        "steps": [
          "Generic vazifasi?",
          "Turga mos qayta foydalanish",
          "Generic tur parametrini qabul qilib, tur xavfsizligini saqlagan holda qayta foydalanishni ta’minlaydi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Generic vazifasi?",
        "choices": [
          "CSS ranglash",
          "Fayl o‘chirish",
          "Turga mos qayta foydalanish"
        ],
        "correct": 2,
        "explanation": "Generic tur parametrini qabul qilib, tur xavfsizligini saqlagan holda qayta foydalanishni ta’minlaydi."
      }
    ]
  },
  {
    "id": "it-applied-5",
    "subject": "it",
    "level": 2,
    "module": "React Native",
    "title": "React Native View",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "React Native View tushunchasini izohlash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "View mobil interfeys uchun konteyner komponentidir."
      },
      {
        "type": "example",
        "title": "Misol va tahlil",
        "steps": [
          "Konteyner komponenti?",
          "View",
          "View mobil interfeys uchun konteyner komponentidir."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Konteyner komponenti?",
        "choices": [
          "TextInput",
          "Image",
          "View"
        ],
        "correct": 2,
        "explanation": "View mobil interfeys uchun konteyner komponentidir."
      }
    ]
  },
  {
    "id": "it-applied-6",
    "subject": "it",
    "level": 2,
    "module": "React Native",
    "title": "React Native Text",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "React Native Text tushunchasini izohlash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Text matn ko‘rsatish uchun ishlatiladi. Oddiy matn View ichida Text bilan o‘raladi."
      },
      {
        "type": "example",
        "title": "Misol va tahlil",
        "steps": [
          "Matn komponenti?",
          "Text",
          "Text matn ko‘rsatish uchun ishlatiladi. Oddiy matn View ichida Text bilan o‘raladi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Matn komponenti?",
        "choices": [
          "View",
          "ScrollView",
          "Text"
        ],
        "correct": 2,
        "explanation": "Text matn ko‘rsatish uchun ishlatiladi. Oddiy matn View ichida Text bilan o‘raladi."
      }
    ]
  },
  {
    "id": "it-applied-7",
    "subject": "it",
    "level": 2,
    "module": "React Native",
    "title": "FlatList",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "FlatList tushunchasini izohlash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "FlatList katta ro‘yxatlarni virtualizatsiya orqali samarali ko‘rsatishga yordam beradi."
      },
      {
        "type": "example",
        "title": "Misol va tahlil",
        "steps": [
          "Ro‘yxat elementi chizish prop’i?",
          "renderItem",
          "FlatList katta ro‘yxatlarni virtualizatsiya orqali samarali ko‘rsatishga yordam beradi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Ro‘yxat elementi chizish prop’i?",
        "choices": [
          "onChangeText",
          "source",
          "renderItem"
        ],
        "correct": 2,
        "explanation": "FlatList katta ro‘yxatlarni virtualizatsiya orqali samarali ko‘rsatishga yordam beradi."
      }
    ]
  },
  {
    "id": "it-applied-8",
    "subject": "it",
    "level": 2,
    "module": "React Native",
    "title": "TextInput",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "TextInput tushunchasini izohlash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "TextInput foydalanuvchi matn kiritishini qabul qiladi."
      },
      {
        "type": "example",
        "title": "Misol va tahlil",
        "steps": [
          "Matn o‘zgarishi callback’i?",
          "onChangeText",
          "TextInput foydalanuvchi matn kiritishini qabul qiladi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Matn o‘zgarishi callback’i?",
        "choices": [
          "renderItem",
          "resizeMode",
          "onChangeText"
        ],
        "correct": 2,
        "explanation": "TextInput foydalanuvchi matn kiritishini qabul qiladi."
      }
    ]
  },
  {
    "id": "it-applied-9",
    "subject": "it",
    "level": 2,
    "module": "React Native",
    "title": "Navigation",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Navigation tushunchasini izohlash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Navigatsiya ekranlar orasidagi o‘tish va tarixni boshqaradi."
      },
      {
        "type": "example",
        "title": "Misol va tahlil",
        "steps": [
          "Orqaga o‘tish nimaga bog‘liq?",
          "Navigatsiya tarixiga",
          "Navigatsiya ekranlar orasidagi o‘tish va tarixni boshqaradi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Orqaga o‘tish nimaga bog‘liq?",
        "choices": [
          "CSS rangiga",
          "RAM turiga",
          "Navigatsiya tarixiga"
        ],
        "correct": 2,
        "explanation": "Navigatsiya ekranlar orasidagi o‘tish va tarixni boshqaradi."
      }
    ]
  },
  {
    "id": "it-applied-10",
    "subject": "it",
    "level": 2,
    "module": "Backend",
    "title": "HTTP",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "HTTP tushunchasini izohlash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "HTTP so‘rov va javob orqali resurslar bilan ishlash protokolidir."
      },
      {
        "type": "example",
        "title": "Misol va tahlil",
        "steps": [
          "Resursni o‘qish uchun odatiy metod?",
          "GET",
          "HTTP so‘rov va javob orqali resurslar bilan ishlash protokolidir."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Resursni o‘qish uchun odatiy metod?",
        "choices": [
          "DELETE",
          "PATCH",
          "GET"
        ],
        "correct": 2,
        "explanation": "HTTP so‘rov va javob orqali resurslar bilan ishlash protokolidir."
      }
    ]
  },
  {
    "id": "it-applied-11",
    "subject": "it",
    "level": 2,
    "module": "Backend",
    "title": "REST API",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "REST API tushunchasini izohlash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "REST resurslarga yo‘naltirilgan interfeys va stateless aloqa kabi tamoyillarga asoslanadi."
      },
      {
        "type": "example",
        "title": "Misol va tahlil",
        "steps": [
          "Muvaffaqiyatli resurs yaratish statusi?",
          "201",
          "REST resurslarga yo‘naltirilgan interfeys va stateless aloqa kabi tamoyillarga asoslanadi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Muvaffaqiyatli resurs yaratish statusi?",
        "choices": [
          "404",
          "500",
          "201"
        ],
        "correct": 2,
        "explanation": "REST resurslarga yo‘naltirilgan interfeys va stateless aloqa kabi tamoyillarga asoslanadi."
      }
    ]
  },
  {
    "id": "it-applied-12",
    "subject": "it",
    "level": 2,
    "module": "Backend",
    "title": "Express routing",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Express routing tushunchasini izohlash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Express marshrut HTTP metod va yo‘lga mos handlerni ishga tushiradi."
      },
      {
        "type": "example",
        "title": "Misol va tahlil",
        "steps": [
          "GET marshrut metodi?",
          "app.get",
          "Express marshrut HTTP metod va yo‘lga mos handlerni ishga tushiradi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "GET marshrut metodi?",
        "choices": [
          "app.color",
          "app.array",
          "app.get"
        ],
        "correct": 2,
        "explanation": "Express marshrut HTTP metod va yo‘lga mos handlerni ishga tushiradi."
      }
    ]
  },
  {
    "id": "it-applied-13",
    "subject": "it",
    "level": 2,
    "module": "Backend",
    "title": "Middleware",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Middleware tushunchasini izohlash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Express middleware so‘rov va javob jarayonida ishlaydi. next keyingi bosqichga o‘tkazishi mumkin."
      },
      {
        "type": "example",
        "title": "Misol va tahlil",
        "steps": [
          "Keyingi middleware chaqiruvi?",
          "next()",
          "Express middleware so‘rov va javob jarayonida ishlaydi. next keyingi bosqichga o‘tkazishi mumkin."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Keyingi middleware chaqiruvi?",
        "choices": [
          "return CSS",
          "JSON.parse()",
          "next()"
        ],
        "correct": 2,
        "explanation": "Express middleware so‘rov va javob jarayonida ishlaydi. next keyingi bosqichga o‘tkazishi mumkin."
      }
    ]
  },
  {
    "id": "it-applied-14",
    "subject": "it",
    "level": 2,
    "module": "Backend",
    "title": "SQL SELECT",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "SQL SELECT tushunchasini izohlash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "SELECT jadvaldan ma’lumot o‘qiydi. WHERE shart bo‘yicha filtrlaydi."
      },
      {
        "type": "example",
        "title": "Misol va tahlil",
        "steps": [
          "Qatorlarni filtrlash kaliti?",
          "WHERE",
          "SELECT jadvaldan ma’lumot o‘qiydi. WHERE shart bo‘yicha filtrlaydi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Qatorlarni filtrlash kaliti?",
        "choices": [
          "DROP",
          "CREATE",
          "WHERE"
        ],
        "correct": 2,
        "explanation": "SELECT jadvaldan ma’lumot o‘qiydi. WHERE shart bo‘yicha filtrlaydi."
      }
    ]
  },
  {
    "id": "it-applied-15",
    "subject": "it",
    "level": 2,
    "module": "Backend",
    "title": "SQL parametrlar",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "SQL parametrlar tushunchasini izohlash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Parametrlangan so‘rov foydalanuvchi qiymatini SQL kodidan ajratadi va injection xavfini kamaytiradi."
      },
      {
        "type": "example",
        "title": "Misol va tahlil",
        "steps": [
          "Xavfsiz usul?",
          "Parametrlangan so‘rov",
          "Parametrlangan so‘rov foydalanuvchi qiymatini SQL kodidan ajratadi va injection xavfini kamaytiradi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Xavfsiz usul?",
        "choices": [
          "Matnlarni bevosita birlashtirish",
          "Parolni kodga yozish",
          "Parametrlangan so‘rov"
        ],
        "correct": 2,
        "explanation": "Parametrlangan so‘rov foydalanuvchi qiymatini SQL kodidan ajratadi va injection xavfini kamaytiradi."
      }
    ]
  }
];
