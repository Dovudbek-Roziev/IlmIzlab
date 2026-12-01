import type { Lesson } from './model';
export const itNext: Lesson[] = [
  {
    "id": "it-next-1",
    "subject": "it",
    "level": 2,
    "module": "JavaScript va React",
    "title": "Scope",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Scope tushunchasini qo‘llash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Blok doirasi let va const bilan e’lon qilingan o‘zgaruvchilarning qayerda ko‘rinishini belgilaydi."
      },
      {
        "type": "example",
        "title": "Tahlil",
        "steps": [
          "Blok ichidagi let tashqarida ko‘rinadimi?",
          "Yo‘q",
          "Blok doirasi let va const bilan e’lon qilingan o‘zgaruvchilarning qayerda ko‘rinishini belgilaydi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Blok ichidagi let tashqarida ko‘rinadimi?",
        "choices": [
          "Yo‘q",
          "Har doim",
          "Ha"
        ],
        "correct": 0,
        "explanation": "Blok doirasi let va const bilan e’lon qilingan o‘zgaruvchilarning qayerda ko‘rinishini belgilaydi."
      }
    ]
  },
  {
    "id": "it-next-2",
    "subject": "it",
    "level": 2,
    "module": "JavaScript va React",
    "title": "Closure",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Closure tushunchasini qo‘llash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Funksiya o‘zining tashqi leksik muhitidagi o‘zgaruvchilarga murojaat qilish imkonini saqlaydi."
      },
      {
        "type": "example",
        "title": "Tahlil",
        "steps": [
          "Closure nimani saqlaydi?",
          "Leksik muhitga murojaatni",
          "Funksiya o‘zining tashqi leksik muhitidagi o‘zgaruvchilarga murojaat qilish imkonini saqlaydi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Closure nimani saqlaydi?",
        "choices": [
          "HTML faylni",
          "Leksik muhitga murojaatni",
          "Tarmoq ulanishini"
        ],
        "correct": 1,
        "explanation": "Funksiya o‘zining tashqi leksik muhitidagi o‘zgaruvchilarga murojaat qilish imkonini saqlaydi."
      }
    ]
  },
  {
    "id": "it-next-3",
    "subject": "it",
    "level": 2,
    "module": "JavaScript va React",
    "title": "Array map",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Array map tushunchasini qo‘llash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "map har bir element uchun callback natijasidan yangi massiv yaratadi."
      },
      {
        "type": "example",
        "title": "Tahlil",
        "steps": [
          "[1,2].map(x=>x*2) natijasi?",
          "[2,4]",
          "map har bir element uchun callback natijasidan yangi massiv yaratadi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "[1,2].map(x=>x*2) natijasi?",
        "choices": [
          "[2,4]",
          "[3]",
          "[1,2]"
        ],
        "correct": 0,
        "explanation": "map har bir element uchun callback natijasidan yangi massiv yaratadi."
      }
    ]
  },
  {
    "id": "it-next-4",
    "subject": "it",
    "level": 2,
    "module": "JavaScript va React",
    "title": "Array filter",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Array filter tushunchasini qo‘llash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "filter shartga mos elementlardan yangi massiv yaratadi."
      },
      {
        "type": "example",
        "title": "Tahlil",
        "steps": [
          "[1,2,3].filter(x=>x>1) natijasi?",
          "[2,3]",
          "filter shartga mos elementlardan yangi massiv yaratadi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "[1,2,3].filter(x=>x>1) natijasi?",
        "choices": [
          "[1]",
          "[2,3]",
          "[3]"
        ],
        "correct": 1,
        "explanation": "filter shartga mos elementlardan yangi massiv yaratadi."
      }
    ]
  },
  {
    "id": "it-next-5",
    "subject": "it",
    "level": 2,
    "module": "JavaScript va React",
    "title": "Array reduce",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Array reduce tushunchasini qo‘llash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "reduce elementlarni akkumulyator yordamida bitta natijaga yig‘adi."
      },
      {
        "type": "example",
        "title": "Tahlil",
        "steps": [
          "[1,2,3].reduce((a,b)=>a+b,0)?",
          "6",
          "reduce elementlarni akkumulyator yordamida bitta natijaga yig‘adi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "[1,2,3].reduce((a,b)=>a+b,0)?",
        "choices": [
          "6",
          "0",
          "3"
        ],
        "correct": 0,
        "explanation": "reduce elementlarni akkumulyator yordamida bitta natijaga yig‘adi."
      }
    ]
  },
  {
    "id": "it-next-6",
    "subject": "it",
    "level": 2,
    "module": "JavaScript va React",
    "title": "Destructuring",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Destructuring tushunchasini qo‘llash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Destructuring obyekt xossalari yoki massiv elementlarini alohida o‘zgaruvchilarga ajratadi."
      },
      {
        "type": "example",
        "title": "Tahlil",
        "steps": [
          "const {x}={x:5}; x qiymati?",
          "5",
          "Destructuring obyekt xossalari yoki massiv elementlarini alohida o‘zgaruvchilarga ajratadi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "const {x}={x:5}; x qiymati?",
        "choices": [
          "0",
          "5",
          "undefined"
        ],
        "correct": 1,
        "explanation": "Destructuring obyekt xossalari yoki massiv elementlarini alohida o‘zgaruvchilarga ajratadi."
      }
    ]
  },
  {
    "id": "it-next-7",
    "subject": "it",
    "level": 2,
    "module": "JavaScript va React",
    "title": "Spread",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Spread tushunchasini qo‘llash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Spread massiv yoki obyekt elementlarini yangi ifodaga yoyadi. Nusxa sayoz bo‘ladi."
      },
      {
        "type": "example",
        "title": "Tahlil",
        "steps": [
          "[... [1,2],3] natijasi?",
          "[1,2,3]",
          "Spread massiv yoki obyekt elementlarini yangi ifodaga yoyadi. Nusxa sayoz bo‘ladi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "[... [1,2],3] natijasi?",
        "choices": [
          "[1,2,3]",
          "[1,2]",
          "[3]"
        ],
        "correct": 0,
        "explanation": "Spread massiv yoki obyekt elementlarini yangi ifodaga yoyadi. Nusxa sayoz bo‘ladi."
      }
    ]
  },
  {
    "id": "it-next-8",
    "subject": "it",
    "level": 2,
    "module": "JavaScript va React",
    "title": "Promise",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Promise tushunchasini qo‘llash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Promise asinxron amalning kelajakdagi muvaffaqiyatli yoki xato natijasini ifodalaydi."
      },
      {
        "type": "example",
        "title": "Tahlil",
        "steps": [
          "Muvaffaqiyatli yakun holati?",
          "fulfilled",
          "Promise asinxron amalning kelajakdagi muvaffaqiyatli yoki xato natijasini ifodalaydi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Muvaffaqiyatli yakun holati?",
        "choices": [
          "pending",
          "fulfilled",
          "rejected"
        ],
        "correct": 1,
        "explanation": "Promise asinxron amalning kelajakdagi muvaffaqiyatli yoki xato natijasini ifodalaydi."
      }
    ]
  },
  {
    "id": "it-next-9",
    "subject": "it",
    "level": 2,
    "module": "JavaScript va React",
    "title": "Async await",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Async await tushunchasini qo‘llash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "await async funksiyaning davom etishini qiymat tayyor bo‘lguncha to‘xtatadi. JavaScript boshqa vazifalarni bajarishda davom etishi mumkin."
      },
      {
        "type": "example",
        "title": "Tahlil",
        "steps": [
          "async funksiya nima qaytaradi?",
          "Promise",
          "await async funksiyaning davom etishini qiymat tayyor bo‘lguncha to‘xtatadi. JavaScript boshqa vazifalarni bajarishda davom etishi mumkin."
        ]
      }
    ],
    "quiz": [
      {
        "question": "async funksiya nima qaytaradi?",
        "choices": [
          "Promise",
          "HTML",
          "Har doim string"
        ],
        "correct": 0,
        "explanation": "await async funksiyaning davom etishini qiymat tayyor bo‘lguncha to‘xtatadi. JavaScript boshqa vazifalarni bajarishda davom etishi mumkin."
      }
    ]
  },
  {
    "id": "it-next-10",
    "subject": "it",
    "level": 2,
    "module": "JavaScript va React",
    "title": "Try catch",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "Try catch tushunchasini qo‘llash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "try blokidagi tashlangan xatoni catch bloki ushlashi mumkin."
      },
      {
        "type": "example",
        "title": "Tahlil",
        "steps": [
          "Xatoni ushlovchi blok?",
          "catch",
          "try blokidagi tashlangan xatoni catch bloki ushlashi mumkin."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Xatoni ushlovchi blok?",
        "choices": [
          "return",
          "catch",
          "const"
        ],
        "correct": 1,
        "explanation": "try blokidagi tashlangan xatoni catch bloki ushlashi mumkin."
      }
    ]
  },
  {
    "id": "it-next-11",
    "subject": "it",
    "level": 2,
    "module": "JavaScript va React",
    "title": "JSON",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "JSON tushunchasini qo‘llash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "JSON matnli ma’lumot almashish formatidir. JSON.parse matnni qiymatga aylantiradi."
      },
      {
        "type": "example",
        "title": "Tahlil",
        "steps": [
          "JSON matnini o‘qish metodi?",
          "JSON.parse",
          "JSON matnli ma’lumot almashish formatidir. JSON.parse matnni qiymatga aylantiradi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "JSON matnini o‘qish metodi?",
        "choices": [
          "JSON.parse",
          "Math.floor",
          "JSON.stringify"
        ],
        "correct": 0,
        "explanation": "JSON matnli ma’lumot almashish formatidir. JSON.parse matnni qiymatga aylantiradi."
      }
    ]
  },
  {
    "id": "it-next-12",
    "subject": "it",
    "level": 2,
    "module": "JavaScript va React",
    "title": "React komponent",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "React komponent tushunchasini qo‘llash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Komponent UI qismini ifodalaydi. Funksional komponent JSX qaytarishi mumkin."
      },
      {
        "type": "example",
        "title": "Tahlil",
        "steps": [
          "Komponent vazifasi?",
          "UI qismini yaratish",
          "Komponent UI qismini ifodalaydi. Funksional komponent JSX qaytarishi mumkin."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Komponent vazifasi?",
        "choices": [
          "Disk formatlash",
          "UI qismini yaratish",
          "SQL server ochish"
        ],
        "correct": 1,
        "explanation": "Komponent UI qismini ifodalaydi. Funksional komponent JSX qaytarishi mumkin."
      }
    ]
  },
  {
    "id": "it-next-13",
    "subject": "it",
    "level": 2,
    "module": "JavaScript va React",
    "title": "React props",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "React props tushunchasini qo‘llash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Props ota komponentdan uzatiladigan kirish qiymatlaridir. Ularni bevosita o‘zgartirmaslik kerak."
      },
      {
        "type": "example",
        "title": "Tahlil",
        "steps": [
          "Props qayerdan keladi?",
          "Ota komponentdan",
          "Props ota komponentdan uzatiladigan kirish qiymatlaridir. Ularni bevosita o‘zgartirmaslik kerak."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Props qayerdan keladi?",
        "choices": [
          "Ota komponentdan",
          "CSS selektoridan",
          "Faqat diskdan"
        ],
        "correct": 0,
        "explanation": "Props ota komponentdan uzatiladigan kirish qiymatlaridir. Ularni bevosita o‘zgartirmaslik kerak."
      }
    ]
  },
  {
    "id": "it-next-14",
    "subject": "it",
    "level": 2,
    "module": "JavaScript va React",
    "title": "React state",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "React state tushunchasini qo‘llash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "State komponentning o‘zgaruvchan holatini ifodalaydi. useState setter orqali yangilanadi."
      },
      {
        "type": "example",
        "title": "Tahlil",
        "steps": [
          "State yangilash usuli?",
          "Setter",
          "State komponentning o‘zgaruvchan holatini ifodalaydi. useState setter orqali yangilanadi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "State yangilash usuli?",
        "choices": [
          "Props mutatsiyasi",
          "Setter",
          "DOM faylini o‘chirish"
        ],
        "correct": 1,
        "explanation": "State komponentning o‘zgaruvchan holatini ifodalaydi. useState setter orqali yangilanadi."
      }
    ]
  },
  {
    "id": "it-next-15",
    "subject": "it",
    "level": 2,
    "module": "JavaScript va React",
    "title": "React effect",
    "minutes": 12,
    "review": "reviewed",
    "objectives": [
      "React effect tushunchasini qo‘llash"
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "useEffect komponentni tashqi tizim bilan sinxronlash uchun ishlatiladi. Zarur bo‘lsa cleanup qaytaradi."
      },
      {
        "type": "example",
        "title": "Tahlil",
        "steps": [
          "Obunani tozalash qayerda?",
          "Cleanup funksiyasida",
          "useEffect komponentni tashqi tizim bilan sinxronlash uchun ishlatiladi. Zarur bo‘lsa cleanup qaytaradi."
        ]
      }
    ],
    "quiz": [
      {
        "question": "Obunani tozalash qayerda?",
        "choices": [
          "Cleanup funksiyasida",
          "CSS rangida",
          "JSX matnida"
        ],
        "correct": 0,
        "explanation": "useEffect komponentni tashqi tizim bilan sinxronlash uchun ishlatiladi. Zarur bo‘lsa cleanup qaytaradi."
      }
    ]
  }
];
