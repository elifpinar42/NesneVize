"use strict";

class Calisan {
  constructor(ad) {
    if (typeof ad !== "string" || ad.trim() === "") {
      throw new Error("Çalışan adı boş olamaz.");
    }
    this.ad = ad.trim();
  }

  // Alt sınıflar bu metodu ezerek (override) kendi maaş hesabını yapar.
  maasHesapla() {
    return 0;
  }

  bilgi() {
    // this.maasHesapla() çağrısı, nesnenin gerçek türüne göre çalışır (çok biçimlilik).
    return `Çalışan: ${this.ad} | Maaş: ${this.maasHesapla()} TL`;
  }
}

module.exports = Calisan;
