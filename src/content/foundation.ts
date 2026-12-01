import type { Lesson } from './model';
export const foundationLessons: Lesson[] = [
  {
    "id": "it-foundation-01",
    "subject": "it",
    "level": 1,
    "module": "Kompyuter asoslari",
    "title": "Kompyuter qanday ishlaydi?",
    "minutes": 15,
    "review": "draft",
    "objectives": [
      "Kompyuter qanday ishlaydi? mavzusini tushunish",
      "RAM va SSD farqini tushuntiring."
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Dastur — kompyuter bajaradigan ko‘rsatmalar. CPU ko‘rsatmalarni bajaradi, RAM ishlayotgan ma’lumotni vaqtincha saqlaydi, SSD esa fayllarni uzoq muddat saqlaydi."
      },
      {
        "type": "diagram",
        "title": "Tushuncha modeli",
        "alt": "SSD Dastur fayli RAM Dastur yuklanadi CPU Ko‘rsatmalar bajariladi",
        "caption": "Matn muharririni ochish",
        "nodes": [
          {
            "label": "SSD",
            "detail": "Dastur fayli"
          },
          {
            "label": "RAM",
            "detail": "Dastur yuklanadi"
          },
          {
            "label": "CPU",
            "detail": "Ko‘rsatmalar bajariladi"
          }
        ]
      },
      {
        "type": "example",
        "title": "Amaliy misol",
        "steps": [
          "Matn muharririni ochish",
          "RAM va SSD farqini tushuntiring."
        ]
      },
      {
        "type": "text",
        "title": "Mustaqil mashq",
        "body": "RAM va SSD farqini tushuntiring. Javobingizni konspektga yozing."
      }
    ],
    "quiz": [
      {
        "question": "Elektr uzilganda odatiy RAM ma’lumoti nima bo‘ladi?",
        "choices": [
          "Doim saqlanadi",
          "Yo‘qoladi",
          "CPUga aylanadi"
        ],
        "correct": 1,
        "explanation": "RAM odatda energiyaga bog‘liq xotira."
      }
    ]
  },
  {
    "id": "ecu-foundation-01",
    "subject": "ecu",
    "level": 1,
    "module": "Dvigatel asoslari",
    "title": "ECU nima?",
    "minutes": 15,
    "review": "reviewed",
    "objectives": [
      "ECU nima? mavzusini tushunish",
      "Virtual modelda signal yo‘lini izohlang."
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "ECU datchiklardan ma’lumot oladigan va boshqaruv algoritmlari asosida aktuatorlarga buyruq beradigan elektron boshqaruv blokidir. Diagnostikada avval ma’lumot o‘qiladi; xato kodi yakka o‘zi detal nosozligini isbotlamaydi."
      },
      {
        "type": "diagram",
        "title": "Tushuncha modeli",
        "alt": "Datchik Harorat signali ECU Signalni qayta ishlash Aktuator Boshqaruv buyrug‘i",
        "caption": "Harorat ma’lumotini kuzatish",
        "nodes": [
          {
            "label": "Datchik",
            "detail": "Harorat signali"
          },
          {
            "label": "ECU",
            "detail": "Signalni qayta ishlash"
          },
          {
            "label": "Aktuator",
            "detail": "Boshqaruv buyrug‘i"
          }
        ]
      },
      {
        "type": "example",
        "title": "Amaliy misol",
        "steps": [
          "Harorat ma’lumotini kuzatish",
          "Virtual modelda signal yo‘lini izohlang."
        ]
      },
      {
        "type": "text",
        "title": "Mustaqil mashq",
        "body": "Virtual modelda signal yo‘lini izohlang. Javobingizni konspektga yozing."
      }
    ],
    "quiz": [
      {
        "question": "Xato kodi nimani bildiradi?",
        "choices": [
          "Detal albatta buzilganini",
          "Tekshirilishi kerak bo‘lgan holatni",
          "Kalibrovka tayyorligini"
        ],
        "correct": 1,
        "explanation": "Kod diagnostika uchun dalil, yakuniy tashxis emas."
      }
    ]
  },
  {
    "id": "physics-foundation-01",
    "subject": "physics",
    "level": 1,
    "module": "O‘lchov birliklari",
    "title": "Masofa, vaqt va tezlik",
    "minutes": 15,
    "review": "reviewed",
    "objectives": [
      "Masofa, vaqt va tezlik mavzusini tushunish",
      "120 metrni 20 sekundda bosib o‘tish tezligini hisoblang."
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "O‘rtacha tezlik bosib o‘tilgan yo‘lning sarflangan vaqtga nisbatidir. SI tizimida yo‘l metr, vaqt sekund, tezlik metr/sekund bilan ifodalanadi."
      },
      {
        "type": "diagram",
        "title": "Tushuncha modeli",
        "alt": "Yo‘l 60 m Vaqt 10 s Tezlik 6 m/s",
        "caption": "60 metrni 10 sekundda bosib o‘tish",
        "nodes": [
          {
            "label": "Yo‘l",
            "detail": "60 m"
          },
          {
            "label": "Vaqt",
            "detail": "10 s"
          },
          {
            "label": "Tezlik",
            "detail": "6 m/s"
          }
        ]
      },
      {
        "type": "example",
        "title": "Amaliy misol",
        "steps": [
          "60 metrni 10 sekundda bosib o‘tish",
          "120 metrni 20 sekundda bosib o‘tish tezligini hisoblang."
        ]
      },
      {
        "type": "formula",
        "expression": "v = s / t",
        "explanation": "O‘rtacha tezlik — yo‘l / vaqt."
      },
      {
        "type": "practice",
        "title": "Hisoblash",
        "question": "120 metrni 20 sekundda bosib o‘tish tezligini hisoblang.",
        "unit": "m/s",
        "answer": 6,
        "tolerance": 0.001,
        "hint": "120 / 20",
        "explanation": "6 m/s"
      }
    ],
    "quiz": [
      {
        "question": "100 m yo‘l 20 s davom etsa, o‘rtacha tezlik qancha?",
        "choices": [
          "20 m/s",
          "5 m/s",
          "2000 m/s"
        ],
        "correct": 1,
        "explanation": "100 / 20 = 5 m/s."
      }
    ]
  },
  {
    "id": "math-foundation-01",
    "subject": "math",
    "level": 1,
    "module": "Arifmetika",
    "title": "Foiz nima?",
    "minutes": 15,
    "review": "reviewed",
    "objectives": [
      "Foiz nima? mavzusini tushunish",
      "400 ning 25 foizini hisoblang."
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Foiz sonning yuzdan bir ulushini ifodalaydi. p foizni topish uchun sonni p/100 ga ko‘paytiramiz. Foiz hisobida asosiy miqdorni aniqlash muhim."
      },
      {
        "type": "diagram",
        "title": "Tushuncha modeli",
        "alt": "Asosiy son 200 Ulush 15/100 Natija 30",
        "caption": "200 ning 15 foizi",
        "nodes": [
          {
            "label": "Asosiy son",
            "detail": "200"
          },
          {
            "label": "Ulush",
            "detail": "15/100"
          },
          {
            "label": "Natija",
            "detail": "30"
          }
        ]
      },
      {
        "type": "example",
        "title": "Amaliy misol",
        "steps": [
          "200 ning 15 foizi",
          "400 ning 25 foizini hisoblang."
        ]
      },
      {
        "type": "formula",
        "expression": "A × p / 100",
        "explanation": "A — asosiy son, p — foiz."
      },
      {
        "type": "practice",
        "title": "Hisoblash",
        "question": "400 ning 25 foizini hisoblang.",
        "unit": "",
        "answer": 100,
        "tolerance": 0.001,
        "hint": "400 × 25 / 100",
        "explanation": "100"
      }
    ],
    "quiz": [
      {
        "question": "80 ning 25 foizi qancha?",
        "choices": [
          "25",
          "20",
          "40"
        ],
        "correct": 1,
        "explanation": "80 × 25 / 100 = 20."
      }
    ]
  },
  {
    "id": "english-foundation-01",
    "subject": "english",
    "level": 1,
    "module": "A1: Asosiy so‘zlar",
    "title": "I am, you are, he is",
    "minutes": 15,
    "review": "reviewed",
    "objectives": [
      "I am, you are, he is mavzusini tushunish",
      "O‘zingiz haqingizda uchta sodda gap tuzing."
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Nazariya",
        "body": "Ingliz tilida to be fe’li shaxsga qarab o‘zgaradi: I am, you are, he/she/it is, we/they are. Bu shakllar ism, holat yoki kasbni ifodalashda ishlatiladi."
      },
      {
        "type": "diagram",
        "title": "Tushuncha modeli",
        "alt": "Subject I Verb am Complement a student",
        "caption": "I am a student — Men o‘quvchiman",
        "nodes": [
          {
            "label": "Subject",
            "detail": "I"
          },
          {
            "label": "Verb",
            "detail": "am"
          },
          {
            "label": "Complement",
            "detail": "a student"
          }
        ]
      },
      {
        "type": "example",
        "title": "Amaliy misol",
        "steps": [
          "I am a student — Men o‘quvchiman",
          "O‘zingiz haqingizda uchta sodda gap tuzing."
        ]
      },
      {
        "type": "text",
        "title": "Mustaqil mashq",
        "body": "O‘zingiz haqingizda uchta sodda gap tuzing. Javobingizni konspektga yozing."
      }
    ],
    "quiz": [
      {
        "question": "She ___ a student.",
        "choices": [
          "am",
          "is",
          "are"
        ],
        "correct": 1,
        "explanation": "She bilan is ishlatiladi."
      }
    ]
  }
];
