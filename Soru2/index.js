"use strict";

const TamZamanliCalisan = require("./TamZamanliCalisan");
const SaatlikCalisan = require("./SaatlikCalisan");

// Farklı türler aynı dizide tutulur.
const calisanlar = [
  new TamZamanliCalisan("Ali", 30000),
  new SaatlikCalisan("Ayşe", 80, 200),
];

// Tek döngü: tür kontrolü yok, her nesne kendi maasHesapla() metodunu çalıştırır.
let toplam = 0;
for (const calisan of calisanlar) {
  console.log(calisan.bilgi());
  toplam += calisan.maasHesapla();
}
console.log(`Toplam maaş: ${toplam} TL`);

// Ek testler: her biri ayrı try/catch içinde, biri diğerini durdurmaz.
console.log("\n--- Ek testler ---");

try {
  const sifirSaat = new SaatlikCalisan("Veli", 0, 200);
  console.log(`0 saat çalışan -> ${sifirSaat.bilgi()}`);
} catch (hata) {
  console.log(`0 saat testi beklenmeyen hata verdi: ${hata.message}`);
}

try {
  new SaatlikCalisan("Can", -5, 200);
  console.log("Negatif saat: Beklenmeyen şekilde hata oluşmadı!");
} catch (hata) {
  console.log(`Negatif saat -> Hata yakalandı: ${hata.message}`);
}

try {
  new TamZamanliCalisan("   ", 25000);
  console.log("Boş ad: Beklenmeyen şekilde hata oluşmadı!");
} catch (hata) {
  console.log(`Boş ad -> Hata yakalandı: ${hata.message}`);
}
