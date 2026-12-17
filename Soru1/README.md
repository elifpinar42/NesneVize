# Soru 1 – Ürün ve Stok Yönetimi

**Öğrenci Adı Soyadı:** [BURAYA YAZILACAK]
**Öğrenci Numarası:** [BURAYA YAZILACAK]
**Teslim Tarihi:** [BURAYA YAZILACAK]

## Açıklama

Program bu klasörde `node index.js` komutuyla çalıştırılır. Testler, 3 adet satıştan sonra stoğun 17, 5 adet eklemeden sonra 22 olduğunu, 30 adetlik satışın hata verip stoğu 22'de bıraktığını ve negatif fiyat, negatif stok ile 0 adet satışın hata olarak yakalandığını gösterir. Kapsülleme sayesinde `#fiyat` ve `#stok` alanlarına yalnızca sınıfın kendi metotları ulaşır; dışarıdan yalnızca getter ile okunabilir ve `kalem.stok = 999` denemesi hata verir. Bu sayede stok sadece `stokEkle()` ve `satisYap()` gibi doğrulama yapan metotlarla değişir. `index.js` içindeki `kalem` ve `silgi` ayrı `Urun` nesneleridir ve her birinin kendi `#stok` alanı vardır. Bu yüzden `silgi.satisYap(10)` sonrasında silginin stoğu 40 olurken kalemin stoğu 22 olarak kalır.

## Yapay Zekâ Desteği Beyanı

Bu ödevin hazırlanmasında yapay zekâ aracından (Claude) destek alınmıştır: [BURAYA YAZILACAK – örn. kodun taslağının oluşturulması, açıklamaların hazırlanması]. Kodun tamamını inceledim, çalıştırdım ve açıklayabilecek durumdayım. Yapay zekâ dışında kullandığım kaynaklar: [VARSA YAZILACAK, yoksa "yoktur"].
