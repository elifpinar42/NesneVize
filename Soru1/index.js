"use strict";

const Urun = require("./Urun");

// 1. Ürünü oluştur
const kalem = new Urun("Kalem", 10, 20);
console.log("1) Oluşturuldu ->", kalem.bilgi());

// 2. 3 adet sat
const tutar = kalem.satisYap(3);
console.log(`2) 3 adet satıldı. Satış tutarı: ${tutar} TL, kalan stok: ${kalem.stok}`);

// 3. 5 adet stok ekle
kalem.stokEkle(5);
console.log(`3) 5 adet stok eklendi. Güncel stok: ${kalem.stok}`);

// 4. Stoktan fazla satış denemesi
try {
  kalem.satisYap(30);
  console.log("4) Beklenmeyen: satış başarılı oldu!");
} catch (hata) {
  console.log(`4) Hata yakalandı: ${hata.message}`);
  console.log(`   Başarısız satıştan sonra stok: ${kalem.stok}`);
}

// 5. Ek hata testleri (her biri ayrı try/catch ile, biri diğerini durdurmaz)
const ekTestler = [
  ["Negatif fiyat", () => new Urun("Defter", -5, 10)],
  ["Negatif stok", () => new Urun("Defter", 5, -10)],
  ["0 adet satış", () => kalem.satisYap(0)],
];

for (const [ad, test] of ekTestler) {
  try {
    test();
    console.log(`5) ${ad}: Beklenmeyen şekilde hata oluşmadı!`);
  } catch (hata) {
    console.log(`5) ${ad} -> Hata yakalandı: ${hata.message}`);
  }
}

// Kapsülleme kanıtı: stok dışarıdan değiştirilemez (getter var, setter yok)
try {
  kalem.stok = 999;
} catch (hata) {
  console.log(`   Stok doğrudan atanamaz: ${hata.message}`);
}

// İki nesnenin stoğu birbirinden bağımsızdır
const silgi = new Urun("Silgi", 4, 50);
silgi.satisYap(10);
console.log(`   Bağımsızlık -> Kalem stok: ${kalem.stok}, Silgi stok: ${silgi.stok}`);

// 6. Son durum
console.log("6) Son durum ->", kalem.bilgi());
