const testdata = [
  {
    id: 1,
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
    id: 2,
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
    id: 3,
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
    id: 4,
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
    id: 5,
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
    id: 6,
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
    id: 7,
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
    id: 8,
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
    id: 9,
    question: "AutoCAD dasturida chiziq chizish uchun qaysi buyruq ishlatiladi?",
    options: ["CIRCLE", "POLYLINE", "LINE", "ARC"],
    answer: "LINE",
  },
  {
    id: 10,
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
    id: 11,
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
    id: 12,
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
    id: 13,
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
    id: 14,
    question: "3D modellashtirishda qaysi dastur faqatgina bepul va ochiq manbali hisoblanadi?",
    options: ["3ds Max", "Maya", "Blender", "SolidWorks"],
    answer: "Blender",
  },
  {
    id: 15,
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
    id: 16,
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
    id: 17,
    question: "AutoCAD dasturida yangi fayl yaratish uchun qaysi buyruq ishlatiladi?",
    options: ["OPEN", "NEW", "SAVE", "START"],
    answer: "NEW",
  },
  {
    id: 18,
    question: "AutoCAD dasturida chiziq chizish uchun asosiy buyruq qaysi?",
    options: ["LINE", "ARC", "CIRCLE", "RECTANGLE"],
    answer: "LINE",
  },
  {
    id: 19,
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
    id: 20,
    question: "AutoCAD interfeysida asosan nechta asosiy ishchi maydon mavjud?",
    options: ["1", "2", "3", "4"],
    answer: "2",
  },
  {
    id: 21,
    question: "AutoCAD dasturida REC buyrug‘i qanday obyektni yaratadi?",
    options: ["Aylana", "To‘rtburchak", "Poligon", "Ellips"],
    answer: "To‘rtburchak",
  },
  {
    id: 22,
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
    id: 23,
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
    id: 24,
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
    id: 25,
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
    id: 26,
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
    id: 27,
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
    id: 28,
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
    id: 29,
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
    id: 30,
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



const user_answer = new Array(25).fill(null);
const select_answer = new Array(25).fill(null);

// console.log(user_answer)
let ansverId;
let arrayTest = [];
let arrOption = [];
var k = 1;
let fine=0;
let attemp=5;

$(document).ready(() => {
  arrayTest = massivTuzish(testdata.length, 25);
  for (var k = 1; k <= arrayTest.length; k++) {
    arrOption.push(massivTuzish(4, 4));
    testbtnlist.innerHTML += `
      <li>
        <a class="done" id="que_${k}" onclick="clickbtn(${k})" href="#">${k}</a>
      </li>
    `;
  }
  setValue(1);
  timer1();
});

function massivTuzish(m, n) {
  let massiv = [];
  let i = 0;

  while (i < n) {
    var k = Math.floor(Math.random() * m);
    if (!massiv.includes(k)) {
      massiv.push(k);
      i++;
    }
  }
  return massiv;
}



function toggleParentClass(radio) {
  var parent = radio.parentNode;

  // Remove 'checked' class from all answer-items
  var answerItems = document.querySelectorAll(".answer-item");

  for (var i = 0; i < answerItems.length; i++) {
    if (answerItems[i] == parent) {
      select_answer[ansverId - 1] = i;
      user_answer[ansverId - 1] = parent.querySelector("span").innerHTML;
    }

    if (answerItems[i] !== parent) {
      answerItems[i].classList.remove("checked");
      answerItems[i].querySelector('input[type="radio"]').checked = false;
    }
  }

  if (radio.checked) {
    parent.classList.add("checked");
    // console.log(testdata[ansverId].answer)
  } else {
    parent.classList.remove("checked");
  }

  // alert(k);
  let cur = document.querySelector(`#que_${ansverId}`);
  cur.style.background = "rgb(0, 156, 255)";
}

function checked_ansver() {
  var answerItems = document.querySelectorAll(".answer-item");

  for (var i = 0; i < answerItems.length; i++) {
    answerItems[i].classList.remove("checked");
    answerItems[i].querySelector('input[type="radio"]').checked = false;
  }

  if (user_answer[ansverId - 1] != null) {
    for (var i = 0; i < answerItems.length; i++) {
      if (i == select_answer[ansverId - 1]) {
        answerItems[i].classList.add("checked");
        answerItems[i].querySelector('input[type="radio"]').checked = true;
      }
    }
  }
}

const el = (e) => document.querySelector(e);

const testbtnlist = el("#questionbtn");
const count_question = el("#count_question");
const number_question = el("#question-num");
const question_text = el(".question-text");
const timer_teg = el("#timer");

const option1 = el("#op1");
const option2 = el("#op2");
const option3 = el("#op3");
const option4 = el("#op4");

let n,
  a = 1;

function setValue(k) {
  n = arrayTest.length;
  ansverId = k;
  number_question.innerHTML = k;
  count_question.innerHTML = k + "/" + n;
  question_text.innerHTML = testdata[arrayTest[k - 1]].question;

  option1.innerHTML = testdata[arrayTest[k - 1]].options[arrOption[k - 1][0]];
  option2.innerHTML = testdata[arrayTest[k - 1]].options[arrOption[k - 1][1]];
  option3.innerHTML = testdata[arrayTest[k - 1]].options[arrOption[k - 1][2]];
  option4.innerHTML = testdata[arrayTest[k - 1]].options[arrOption[k - 1][3]];

  checked_ansver();
}

function clickbtn(id) {
  k = document.getElementById(`que_${id}`).innerHTML;
  setValue(k);
}

function pClick() {
  var b = parseInt(number_question.innerHTML);

  if (b > 1) {
    b -= 1;
    setValue(b);
  }
}

function nClick() {
  var b = parseInt(number_question.innerHTML);
  if (b < n) {
    b += 1;
    setValue(b);
  }
}

function timer1() {
  var timeLimitInMinutes = 50;
  var timeLimitInSeconds = timeLimitInMinutes * 60;
  var timerElement = document.getElementById("timer");

  function startTimer() {
    timeLimitInSeconds--;

    var minutes = Math.floor(timeLimitInSeconds / 60);
    var seconds = timeLimitInSeconds % 60;

    if (timeLimitInSeconds < 0) {
      timerElement.textContent = "00:00";
      clearInterval(timerInterval);
      return;
    }

    if (minutes < 10) minutes = "0" + minutes;
    if (seconds < 10) seconds = "0" + seconds;

    timerElement.innerHTML = minutes + ":" + seconds;
  }

  var timerInterval = setInterval(startTimer, 1000);
}

let ansverId1=document.querySelector("#answerId")
function getAnsver(){
  fine++;
  q=number_question.innerHTML;
  ansverId1.textContent=testdata[arrayTest[q - 1]].answer;
}
function endTest() {
  var c = 0, inc = 0, usc = 0;
  
  for (var i = 0; i < arrayTest.length; i++) {
      if (user_answer[i] != null) {
          if (user_answer[i] == testdata[arrayTest[i]].answer) {
              c++;
          } else {
              inc++;
          }
      } else {
          usc++;
      }
  }

  // Natijalarni ekranga chiqarish
  document.querySelector("#cans").textContent = `To'g'ri: ${c}`;
  document.querySelector("#icans").textContent = `Noto'g'ri: ${inc}`;
  document.querySelector("#fine").textContent = `Jarima: ${fine}`;
  document.querySelector("#fullball").textContent = `Umumiy ball: ${(c - fine)*4}`;
  document.querySelector("#noselect").textContent = `Belgilanmagan: ${usc}`;

  // Vaqtni olish
  const now = new Date();
  const timestamp = now.toLocaleString("uz-UZ"); // O'zbek formati
  const email1 = localStorage.getItem("userEmail");

  // Telegram bot ma'lumotlari
  const botToken = "8447592761:AAHrT8CFk-af8IIiSWGvQjZxPQGiPuZ9kPY"; // Bot tokenini o'zgartiring
  const chatId = "7438762563"; // O'zingizning chat ID ni kiriting

  // Xabar matni
  const message = `
🕒 Test tugallangan vaqt: ${timestamp}
📧 Email address: ${email1}
📊 *Test natijasi:*
✅ To'g'ri javoblar: ${c}
❌ Noto'g'ri javoblar: ${inc}
⚪ Belgilanmagan javoblar: ${usc}
🏆 Umumiy ball: ${(c - fine)*4}`;

  // Telegram API-ga so‘rov yuborish
  fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
          chat_id: chatId,
          text: message
      })
  })
  .then(response => response.json())
  .then(data => {
      console.log("Xabar yuborildi:", data);
      
      // 1.5 soniya kutish va keyin sahifani o‘zgartirish
      setTimeout(() => {
          window.location = "studentindex.html";
      }, 20000);
  })
  .catch(error => {
      console.error("Xatolik yuz berdi:", error);
  });
}
