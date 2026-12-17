"use strict";

const Calisan = require("./Calisan");

class SaatlikCalisan extends Calisan {
  constructor(ad, saat, saatUcreti) {
    super(ad);
    if (typeof saat !== "number" || !Number.isFinite(saat) || saat < 0) {
      throw new Error("Çalışılan saat negatif olmayan ve sonlu bir sayı olmalıdır.");
    }
    if (typeof saatUcreti !== "number" || !Number.isFinite(saatUcreti) || saatUcreti < 0) {
      throw new Error("Saat ücreti negatif olmayan ve sonlu bir sayı olmalıdır.");
    }
    this.saat = saat; // 0 saat geçerlidir.
    this.saatUcreti = saatUcreti;
  }

  maasHesapla() {
    return this.saat * this.saatUcreti;
  }
}

module.exports = SaatlikCalisan;
