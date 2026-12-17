"use strict";

const Calisan = require("./Calisan");

class TamZamanliCalisan extends Calisan {
  constructor(ad, aylikMaas) {
    super(ad); // Ad doğrulaması üst sınıfta yapılır.
    if (typeof aylikMaas !== "number" || !Number.isFinite(aylikMaas) || aylikMaas < 0) {
      throw new Error("Aylık maaş negatif olmayan ve sonlu bir sayı olmalıdır.");
    }
    this.aylikMaas = aylikMaas;
  }

  maasHesapla() {
    return this.aylikMaas;
  }
}

module.exports = TamZamanliCalisan;
