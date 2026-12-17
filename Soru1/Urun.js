"use strict";

class Urun {
  // Özel alanlar: sınıfın dışından doğrudan erişilemez (kapsülleme).
  #fiyat;
  #stok;

  constructor(ad, fiyat, stok) {
    if (typeof ad !== "string" || ad.trim() === "") {
      throw new Error("Ürün adı boş olmayan bir metin olmalıdır.");
    }
    if (typeof fiyat !== "number" || !Number.isFinite(fiyat) || fiyat <= 0) {
      throw new Error("Fiyat pozitif ve sonlu bir sayı olmalıdır.");
    }
    if (!Number.isInteger(stok) || stok < 0) {
      throw new Error("Stok sıfır veya daha büyük bir tam sayı olmalıdır.");
    }

    this.ad = ad.trim(); // Ürün adı normal nesne alanıdır.
    this.#fiyat = fiyat;
    this.#stok = stok;
  }

  // Yalnızca getter var; setter olmadığı için dışarıdan atama yapılamaz.
  get fiyat() {
    return this.#fiyat;
  }

  get stok() {
    return this.#stok;
  }

  stokEkle(adet) {
    if (!Number.isInteger(adet) || adet <= 0) {
      throw new Error("Eklenecek stok adedi pozitif bir tam sayı olmalıdır.");
    }
    this.#stok += adet;
  }

  satisYap(adet) {
    if (!Number.isInteger(adet) || adet <= 0) {
      throw new Error("Satış adedi pozitif bir tam sayı olmalıdır.");
    }
    if (adet > this.#stok) {
      throw new Error(
        `Yetersiz stok: ${adet} adet istendi, stokta ${this.#stok} adet var.`
      );
    }
    // Tüm kontroller geçtikten sonra stok azaltılır; başarısız satış stoku değiştirmez.
    this.#stok -= adet;
    return adet * this.#fiyat;
  }

  bilgi() {
    return `Ürün: ${this.ad} | Fiyat: ${this.#fiyat} TL | Stok: ${this.#stok}`;
  }
}

module.exports = Urun;
