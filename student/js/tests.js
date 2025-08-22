const testdata = [
  {
    question: "3D modellashtirishning asosiy maqsadi nima?",
    options: [
      "Matematik formulalarni yechish",
      "Uch o‘lchamli obyektlar yaratish",
      "Matnlarni tahrirlash",
      "Kompyuter tezligini oshirish",
    ],
    answer: "Uch o‘lchamli obyektlar yaratish",
  },
  {
    question: "Bo‘lajak muhandislar uchun grafik kompetentlik nimani anglatadi?",
    options: [
      "Fikrni grafik shaklda ifodalash qobiliyati",
      "Faqat matnli hujjatlarni tayyorlash",
      "Kompyuter o‘yinlari yaratish",
      "Oddiy rasm chizish",
    ],
    answer: "Fikrni grafik shaklda ifodalash qobiliyati",
  },
  {
    question: "AutoCAD dasturi asosan qaysi sohada ishlatiladi?",
    options: [
      "Video montaj qilish",
      "3D modellashtirish va chizmalar yaratish",
      "Matn yozish",
      "Ma’lumotlar bazasi yaratish",
    ],
    answer: "3D modellashtirish va chizmalar yaratish",
  },
  {
    question: "SolidWorks dasturi qaysi yo‘nalishda qo‘llaniladi?",
    options: [
      "Arxitektura va mexanika",
      "Ingliz tilini o‘rganish",
      "Hisob-kitoblarni avtomatlashtirish",
      "Audio yozish",
    ],
    answer: "Arxitektura va mexanika",
  },
  {
    question: "Grafik kompetentlikni rivojlantirishning eng samarali usuli nima?",
    options: [
      "Nazariy kitob o‘qish",
      "3D dasturlarida amaliy mashqlar bajarish",
      "Fakat video ko‘rish",
      "Darslikni yodlash",
    ],
    answer: "3D dasturlarida amaliy mashqlar bajarish",
  },
  {
    question: "3D modellashtirish jarayonida 'render' atamasi nimani bildiradi?",
    options: [
      "Obyektni siljitish",
      "Obyektni hisoblash va real ko‘rinishda chiqarish",
      "Ranglarni o‘chirish",
      "Geometriyani soddalashtirish",
    ],
    answer: "Obyektni hisoblash va real ko‘rinishda chiqarish",
  },
  {
    question: "Kompyuter grafikasi nechta asosiy turga bo‘linadi?",
    options: [
      "2 tur: 2D va 3D grafika",
      "3 tur: 1D, 2D, 3D",
      "4 tur: Matn, grafika, audio, video",
      "Faqat 3D grafika",
    ],
    answer: "2 tur: 2D va 3D grafika",
  },
  {
    question: "Bo‘lajak muhandislar uchun 3D modellashtirishni o‘rganishning afzalligi nima?",
    options: [
      "Yangi texnologiyalarni tushunish",
      "Professional chizmalar yaratish",
      "Murakkab konstruktsiyalarni loyihalash",
      "Barchasi to‘g‘ri",
    ],
    answer: "Barchasi to‘g‘ri",
  },
  {
    question: "AutoCAD dasturida chiziq chizish uchun qaysi buyruq ishlatiladi?",
    options: ["CIRCLE", "POLYLINE", "LINE", "ARC"],
    answer: "LINE",
  },
  {

    question: "3D model yaratishda qaysi bosqich oxirida tayyor vizual natija olinadi?",
    options: [
      "Modeling",
      "Texturing",
      "Rendering",
      "Drafting",
    ],
    answer: "Rendering",
  },
  {

    question: "‘Extrude’ amali 3D modellashtirishda nima uchun kerak?",
    options: [
      "Obyektni ranglash",
      "2D shaklni hajmli shaklga aylantirish",
      "Obyektni kesish",
      "Obyektni siljitish",
    ],
    answer: "2D shaklni hajmli shaklga aylantirish",
  },
  {

    question: "Kompyuter grafikasi fanida 'mesh' atamasi nimani bildiradi?",
    options: [
      "3D obyektning sirtini tashkil etuvchi poligonlar to‘plami",
      "Rang sxemasi",
      "Chizma masshtabi",
      "Koordinata tizimi",
    ],
    answer: "3D obyektning sirtini tashkil etuvchi poligonlar to‘plami",
  },
  {
    
    question: "Grafik kompetentligini rivojlantirish jarayonida muhandis qanday ko‘nikmaga ega bo‘ladi?",
    options: [
      "Matn yozish tezligi",
      "Rasmiy hujjat tuzish",
      "Chizma va modellarni yaratish qobiliyati",
      "Fizika formulalarini yodlash",
    ],
    answer: "Chizma va modellarni yaratish qobiliyati",
  },
  {
    
    question: "3D modellashtirishda qaysi dastur faqatgina bepul va ochiq manbali hisoblanadi?",
    options: ["3ds Max", "Maya", "Blender", "SolidWorks"],
    answer: "Blender",
  },
  {
    
    question: "Bo‘lajak muhandislar 3D modellashtirishni o‘rganganida nimalarga erishadi?",
    options: [
      "Amaliy loyihalash qobiliyati",
      "Texnik tafakkurni rivojlantirish",
      "Innovatsion yondashuvni shakllantirish",
      "Barchasi to‘g‘ri",
    ],
    answer: "Barchasi to‘g‘ri",
  },
  {
    
    question: "AutoCAD dasturi asosan qaysi maqsadda yaratilgan?",
    options: [
      "Matn yozish",
      "Chizmalar va loyihalar yaratish",
      "Video montaj qilish",
      "Internetda ishlash",
    ],
    answer: "Chizmalar va loyihalar yaratish",
  },
  {
    
    question: "AutoCAD dasturida yangi fayl yaratish uchun qaysi buyruq ishlatiladi?",
    options: ["OPEN", "NEW", "SAVE", "START"],
    answer: "NEW",
  },
  {
    
    question: "AutoCAD dasturida chiziq chizish uchun asosiy buyruq qaysi?",
    options: ["LINE", "ARC", "CIRCLE", "RECTANGLE"],
    answer: "LINE",
  },
  {
    
    question: "AutoCAD dasturida CIRCLE buyrug‘i nima uchun ishlatiladi?",
    options: [
      "To‘g‘ri chiziq chizish",
      "Doira chizish",
      "Poligon chizish",
      "Masshtab o‘zgartirish",
    ],
    answer: "Doira chizish",
  },
  {
    
    question: "AutoCAD interfeysida asosan nechta asosiy ishchi maydon mavjud?",
    options: ["1", "2", "3", "4"],
    answer: "2",
  },
  {
    
    question: "AutoCAD dasturida REC buyrug‘i qanday obyektni yaratadi?",
    options: ["Aylana", "To‘rtburchak", "Poligon", "Ellips"],
    answer: "To‘rtburchak",
  },
  {
    
    question: "AutoCAD dasturida OFFSET buyrug‘i nima qiladi?",
    options: [
      "Obyektni aylantiradi",
      "Obyektni nusxalab parallel qilib chizadi",
      "Obyektni o‘chiradi",
      "Obyektni kesadi",
    ],
    answer: "Obyektni nusxalab parallel qilib chizadi",
  },
  {
    
    question: "AutoCAD dasturida ERASE buyrug‘i nima uchun ishlatiladi?",
    options: [
      "Obyektni aylantirish",
      "Obyektni o‘chirish",
      "Obyektni masshtablash",
      "Obyektni nusxalash",
    ],
    answer: "Obyektni o‘chirish",
  },
  {
    
    question: "AutoCAD dasturida ZOOM buyrug‘i vazifasi nima?",
    options: [
      "Obyektni aylantirish",
      "Ko‘rishni kattalashtirish yoki kichraytirish",
      "Chiziq chizish",
      "Obyektni ko‘chirish",
    ],
    answer: "Ko‘rishni kattalashtirish yoki kichraytirish",
  },
  {
    
    question: "AutoCAD dasturida TRIM buyrug‘i nima qiladi?",
    options: [
      "Chiziqlarni qisqartirish",
      "Chiziqlarni uzaytirish",
      "Obyektni aylantirish",
      "Obyektni bo‘yash",
    ],
    answer: "Chiziqlarni qisqartirish",
  },
  {
    
    question: "AutoCAD dasturida EXTEND buyrug‘i nima uchun ishlatiladi?",
    options: [
      "Chiziqlarni uzaytirish",
      "Obyektni nusxalash",
      "Obyektni o‘chirish",
      "Obyektni aylantirish",
    ],
    answer: "Chiziqlarni uzaytirish",
  },
  {
    
    question: "AutoCAD dasturida COPY buyrug‘i qanday vazifani bajaradi?",
    options: [
      "Obyektni nusxalash",
      "Obyektni bo‘yash",
      "Obyektni masshtablash",
      "Obyektni kesish",
    ],
    answer: "Obyektni nusxalash",
  },
  {
    
    question: "AutoCAD dasturida MOVE buyrug‘i qanday amalni bajaradi?",
    options: [
      "Obyektni nusxalash",
      "Obyektni o‘chirish",
      "Obyektni joyidan ko‘chirish",
      "Obyektni bo‘yash",
    ],
    answer: "Obyektni joyidan ko‘chirish",
  },
  {
    
    question: "AutoCAD dasturida MIRROR buyrug‘i nima uchun ishlatiladi?",
    options: [
      "Obyektni ko‘paytirish",
      "Obyektni oynadagi aksini yaratish",
      "Obyektni kesish",
      "Obyektni bo‘yash",
    ],
    answer: "Obyektni oynadagi aksini yaratish",
  },
  {
    
    question: "AutoCAD dasturida ARRAY buyrug‘i vazifasi nima?",
    options: [
      "Obyektni ko‘p nusxada tartibli joylashtirish",
      "Obyektni o‘chirish",
      "Obyektni bo‘yash",
      "Obyektni aylantirish",
    ],
    answer: "Obyektni ko‘p nusxada tartibli joylashtirish",
  }
];