# Soru 2 – Çalışan Maaş Hesaplama

**Öğrenci Adı Soyadı:** [BURAYA YAZILACAK]
**Öğrenci Numarası:** [BURAYA YAZILACAK]
**Teslim Tarihi:** [BURAYA YAZILACAK]

## Açıklama

Program bu klasörde `node index.js` komutuyla çalıştırılır. `TamZamanliCalisan` ve `SaatlikCalisan` sınıflarının constructor'larındaki `super(ad)` çağrısı, ad doğrulamasını üst sınıf `Calisan`'a bırakır ve böylece aynı kontrol iki yerde tekrar yazılmaz. `Calisan` içindeki `maasHesapla()` 0 döndürür; `TamZamanliCalisan` bu metodu ezerek (overriding) `aylikMaas` değerini, `SaatlikCalisan` ise `saat * saatUcreti` sonucunu döndürür. `bilgi()` metodu yalnızca `Calisan` içinde yazılmıştır ve `this.maasHesapla()` çağırdığı için her nesnede o nesnenin kendi hesabını gösterir. Çok biçimlilik, `index.js` içindeki tek döngüde görülür: dizideki her nesne için `calisan.bilgi()` ve `calisan.maasHesapla()` çağrılır, tür adına bakan `if` veya `switch` yoktur ve doğru metot çalışma zamanında nesnenin gerçek sınıfına göre seçilir. Böylece Ali için 30000 TL, Ayşe için 80 × 200 = 16000 TL ve toplam olarak 46000 TL bulunur. Yeni bir çalışan türü eklendiğinde `index.js` döngüsünün değişmesi gerekmez.

## Yapay Zekâ Desteği Beyanı

Bu ödevin hazırlanmasında yapay zekâ aracından (Claude) destek alınmıştır: [BURAYA YAZILACAK – örn. kodun taslağının oluşturulması, açıklamaların hazırlanması]. Kodun tamamını inceledim, çalıştırdım ve açıklayabilecek durumdayım. Yapay zekâ dışında kullandığım kaynaklar: [VARSA YAZILACAK, yoksa "yoktur"].
