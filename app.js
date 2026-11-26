// var ism = "Inomjon";
// var familya = "Ergashev";
// var age = 21;
// var id = 51116;
// var money = 100n;
// var isMerried = false;
// var chontak = null;
// var bilim = 0.0001;
// var stomach;
// var car = "reange rover";
// var name = "reange rover P530 V seria";
// var price = 250000;
// var color = "black";
// var speed = "300 km/h";
// console.log(car, name, price, color, speed);

// let x = 10;
// let a = 120000;
// let natija = a / x;
// console.log(natija, "1kg konfet");
// let y = 20;
// let natija2 = y * natija;
// console.log(natija2, "20 KG konfet narxi");

// vazifa 20 ta masala
// 1. Tug‘ilgan yil (o‘zgarmas qiymat): O‘quvchining tug‘ilgan yilini saqlash uchun o‘zgaruvchi
// yarating. Bu qiymat keyinchalik o‘zgarmasligi kerak. Qaysi kalit so‘zdan ( let , const yoki var )
// foydalanish to‘g‘ri? Sababini izohlang.
//
// const year = 2005;
// var sabab =
//   "chunki constda elon qilingan qiymat o'zgarmas boladi chunki inson 1 marta tugilgani uchun!";
// console.log(year, sabab);
//
// Do‘kondagi mahsulot soni: Do‘konda dastlab 15 ta olma bor edi. Xaridor 4 tasini oldi, keyin
// ombordan yana 10 ta keltirildi. Yakuniy olma sonini o‘zgaruvchida saqlang va qiymatini
// yangilang.
//
// let apple = 15;
// apple = apple - 4;
// apple = apple + 10;
// console.log(apple);
//
// O‘zgartirishga urinish: const pi = 3.14; deb e’lon qiling va keyingi qatorda pi = 3.15;
// deb qiymatini o‘zgartirib ko‘ring. Konsolda qanday xatolik (error) chiqadi?
//
// const pi = 3.14;
// pi = 3.15;
// console.log(pi);
// Javob: app.js:48 Uncaught TypeError: Assignment to constant variable. at app.js:48:4
//
// Eski usul ( var ) va qayta e’lon qilish: var shahar = "Farg‘ona"; deb yozing va pastroqda
// yana var shahar = "Toshkent"; deb yozib ko‘ring. Bu holat let bilan qanday farq qiladi?
//
// var shaxar = "Fergana";
// var shaxar = "Toshkent";
// console.log(shaxar);
// javob: Toshkent
//
// let shaxar = "Fergana";
// let shaxar = "Tashkent";
// console.log(shaxar);
// javob:Uncaught SyntaxError: Identifier 'shaxar' has already been declared (at app.js:61:5)
//
// Profil ma’lumotlari: Foydalanuvchining ismi ( "Aziza" ), yoshi ( 17 ) va o‘qishga kirgankirmagani
// ( true ) uchun mos o‘zgaruvchilar yarating. Qaysi biri o‘zgarishi mumkin, qaysisi
// o‘zgarmas bo‘lishi kerak
//
// const name = "Aziza"; //ism ozgarmidi kop hollarda;
// let age = 17; //yosh osib boradi
// let stady = true; //bu qiymat ham ozgarishi mumkin
// console.log(name, age, stady);
//
// Sonmi yoki matnmi? Quyidagi qiymatlarning ma’lumot turini aniqlang ( typeof orqali tekshiring):
// "2026"
// 2026
// true
// "true"
//
// let yill = "2026";
// console.log(typeof yill);
// let yil = 2026;
// console.log(typeof yil);
// let thisyear = true;
// console.log(typeof thisyear);
// let thisyil = "true";
// console.log(typeof thisyil);
//
// Bo‘sh quti ( null vs undefined ): Bir o‘zgaruvchiga hech qanday qiymat bermay e’lon qiling
// ( let natija; ), ikkinchisiga esa let javob = null; deb yozing. Ikkalasining ma’lumot turi va
// ma’nosidagi farqni tushuntiring.
//
// let natija;
// let javob = null;
// console.log(natija);
// console.log(javob);
// console.log(typeof natija);
// console.log(typeof javob);
// javob:
// undefined
// app.js:96 null
// app.js:97 undefined
// app.js:98 object
//
// Telefon raqami va narx: Telefon raqamini ( "+998901234567" ) va daftar narxini ( 12000 )
// alohida o‘zgaruvchilarga saqlang. Nima uchun telefon raqamini matn ( string ) ko‘rinishida
// saqlash qulayroq?
// let telraqam = "+998901234567";
// let dafnarxi = 12000;
// console.log(telraqam);
// console.log(dafnarxi);
// let telraqami = +998901234567;
// console.log(telraqami);
// javobi:
// +998901234567
// app.js:111 12000
// app.js:114 998901234567 //+ qiymatni olmagan
//
//Mantiqiy holat ( boolean ): Chiroq yoniq yoki o‘chiqligini bildiruvchi chiroqYoniq
// o‘zgaruvchisini yarating. Uning qiymatini avval false , keyin true qilib o‘zgartiring.
//
// let chiroqyoniq = true;
// console.log(chiroqyoniq);
// chiroqyoniq = false;
// console.log(chiroqyoniq);
//
// Yashirin son ( "5" + 3 ): Konsolga "5" + 3 va 5 + 3 natijalarini chiqaring. Nima uchun biri
// "53" bo‘ladi-yu, ikkinchisi 8 chiqadi?
//
// let a = '"5"';
// let b = 3;
// let c = "+";
// console.log(a + c + b);
// a = 5;
// b = 3;
// console.log(a + c + b);
//
//Bozorlik hisobi: Siz 25 000 so‘mga non, 18 000 so‘mga sut va 12 000 so‘mga qatiq
// oldingiz. Jami qancha pul sarflaganingizni + operatori yordamida hisoblang.
//
// var non = 25000;
// var sut = 18000;
// var qatiq = 12000;
// let natija = non + sut + qatiq;
// console.log(natija);
//
// Qaytim olish: Sizda 100 000 so‘m bor. 64 000 so‘mlik mahsulot xarid qildingiz. Sizga qancha
// qaytim qolishini - operatori bilan toping.
//
// let jami = 100000;
// let savdo = 64000;
// let natija = jami - savdo;
// console.log(natija);
//
// Daftarning umumiy narxi: Bitta daftar 4 500 so‘m turadi. 7 ta daftar olsangiz, qancha
// to‘laysiz? ( * operatoridan foydalaning).
//
// let daftar = 4500;
// console.log(daftar * 7);
//
// Pitsani bo‘lish: 8 bo‘lakli pitsani 4 nafar do‘st teng bo‘lib yemoqchi. Har biriga necha bo‘lakdan
// to‘g‘ri keladi? ( / operatori).
//
// let pitsa = 8;
// let dost = 4;
// console.log(pitsa / dost);
//
// Juft yoki toq ( % qoldiq): Biror butun son berilgan (masalan, 17 ). Shu sonni 2 ga bo‘lgandagi
// qoldiqni % operatori yordamida toping. Qoldiq 0 bo‘lsa juft, 1 bo‘lsa toq bo‘lishini tushuntiring.
//
// let a = 16;
// if (a % 2 == 0) {
//   console.log("juft son");
// } else {
//   console.log("toq son");
// }
//
// Kvadrat maydon: Kvadrat shaklidagi xonaning bir tomoni 6 metr. Xonaning yuzasini ( 6 * 6
// yoki ** daraja operatori yordamida) hisoblang.
//
// let a = 6;
// console.log(a ** 2);
//
// Soat va daqiqa: 135 daqiqa necha soat-u necha daqiqa bo‘ladi? Bo‘lish ( / ) va qoldiq ( % )
// operatorlaridan foydalanib toping.
//
// let daqiqaa = 135;
// let soatb = 60;
// let soat = daqiqaa / soatb;
// let daqiqa = daqiqaa % soatb;
// console.log(Math.floor(soat), "soat", daqiqa, "daqiqa");
//
// Chegirma hisobi: 200 000 so‘mlik futbolkaga 15% chegirma berildi. Chegirma summasini va
// yakuniy to‘lov summasini arifmetik operatorlar yordamida hisoblang.
//
// let narx = 200000;
// let chegirma = 0.15;
// console.log(narx - narx * chegirma);
//
// Haftalik yo‘l haqi: Bir kunda avtobusga borish-kelish uchun 4 000 so‘m ketadi. O‘quvchi 5 kun
// o‘qishga borsa, bir haftada jami qancha yo‘l haqi sarflaydi?
//
// let borkel = 4000;
// let kun = 5;
// console.log(borkel * kun);
//
// Konfet ulashish: 23 ta konfetni 5 ta bolaga teng bo‘lib bering. Har bir bolaga nechta konfet
// tegadi va ortiqcha nechta konfet qoladi?
//
// let konfet = 23;
// let bola = 5;
// let tengbolish = Math.floor(konfet / bola);
// let qolkanfeet = konfet % bola;
// console.log(tengbolish, qolkanfeet);
