<!-- source-sha256: 9ff0059ca52753f8c6da58862fe71b8b8814cc68bd4053238ee621260e70589a -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCOF" width="100%"></p>

# aGoldenCOF

Cry of Fear eşli oyununu kendi Windows bilgisayarınızda kurar: bir harita seçin, oyunu başlatın, hileleri açın veya kapatın ve her özgün dosyayı tek düğmeyle yerine koyun.

Ücretsiz ve açık kaynaklıdır. İndirmeler, bu depodaki koddan GitHub tarafından derlenir ve bunu kendiniz de kontrol edebilirsiniz (bkz. [Kendiniz kontrol edin](#checking-it-yourself)).

**Cry of Fear, Team Psykskallar tarafından yapılmıştır.** Bu bir hayran aracıdır. Onlar tarafından yapılmamıştır, onlarla bağlantısı yoktur ve oyunun hiçbir dosyasını içermez: Cry of Fear'ın kendisini [Steam](https://store.steampowered.com/app/223710/Cry_of_Fear/) üzerinden ücretsiz edinin.

> [!WARNING]
> **Hileler, oyunun size ait kopyasındaki dosyaları değiştirir.** Her özgün dosya önce kopyalanır ve kontrol edilir; **Özgün dosyaları geri yükle** hepsini yerine koyar. Uygulama oyunu her zaman `-insecure` ile başlatır, bu yüzden oyun Valve Anti-Cheat ile korunan sunuculara katılamaz. Değiştirilmiş dosyaları korumalı sunuculara katılmak için kullanmayın: önce özgün dosyaları geri yükleyin.

## Diller

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

İngilizce dışındakilerin hepsi bir yapay zeka (Claude) ile çevrildi, sonra ana dili konuşanlar tarafından değil, bir betikle kontrol edildi: birkaç satır biraz yapay gelebilir. Düzeltmelere açığız (bir sorun kaydı açın).

Uygulama, cihazınızın diline sahipse o dilde, yoksa İngilizce olarak açılır. **Ayarlar → Dil** bunu her zaman değiştirir. Tüm metinler uygulamanın kendisindedir (`web/lang/`): hiçbir şey çevrimiçi çevrilmez. Harita adları ve oyunun kendi değer adları İngilizce kalır.

## Özel teşekkürler

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): insan beyni, test ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, test ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, test ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, test ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-coop-dark.png"><img src="docs/screenshots/cof-coop-dark.png" width="420" alt="Eşli oyun"></a><br><b>Eşli oyun</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-cheats-dark.png"><img src="docs/screenshots/cof-cheats-dark.png" width="420" alt="Hileler"></a><br><b>Hileler</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-settings-dark.png"><img src="docs/screenshots/cof-settings-dark.png" width="420" alt="Ayarlar"></a><br><b>Ayarlar</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-coop-light.png"><img src="docs/screenshots/cof-coop-light.png" width="420" alt="Açık tema"></a><br><b>Açık tema</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/cof-join-dark.png"><img src="docs/screenshots/cof-join-dark.png" width="640" alt="Katıl"></a><br><b>Katıl</b></td></tr>
</table>

## Ne işe yarar

- **Eşli oyun:** birinci ve ikinci senaryodan 42 harita, arama kutusuyla birlikte. **Haritayı kur**, oyunu seçtiğiniz haritada en fazla 4 oyuncu için başlatır.
- **Katıl:** bir arkadaşınızın davet kodunu yapıştırın ve **Oyuna katıl** düğmesine basın. Oyun dosyalarınızda hiçbir şey değişmez. **Son oyuna yeniden katıl** sizi geri götürür.
- **Tek oyunculu:** oyunun ana menüsünü açar.
- **Hileler, hepsi kapalı:**
  - sınırsız dayanıklılık
  - sınırsız cephane ve şırınga
  - daha iyi başlangıç silahları (eşli oyun haritaları)
  - açılış diyaloğunu atlama (eşli oyun)
  - oyunun daha fazla bellek kullanmasını sağlayan 4 GB bellek ayarı
  - kurduğunuz oyunlarda konsol komutları
- **Oyun değerleri:** her zorluk için hız, iyileşme, silah hasarı ve düşmanlar. Değiştirilen değerler altın rengi çerçeve alır ve tek bir düğme hepsini geri döndürür.
- **Oyun dosyaları:** neyin değiştirildiğini gösterir ve özgün dosyaları yerine koyar.
- **Görünümünüz:** Açık, Koyu ve AMOLED temaları, metin boyutu, hareket (başta kapalı) ve sistem tepsisi seçenekleri.

**Başlangıçta her şey kapalıdır.** Uygulamayı ilk açtığınızda her anahtar kapalıdır ve siz bir şeyi açana kadar oyunda hiçbir şey değişmez.

## Arkadaşlarla oynama

Arkadaşlarınızın bilgisayarınıza ulaşması için bir yol gerekir. [playit.gg](https://playit.gg) gibi bir tünel (bu uygulamanın parçası olmayan ayrı bir hizmet) size bir adres verir, böylece kendi IP adresiniz gizli kalır.

1. Bilgisayarınızda 27015 numaralı porta bir UDP tüneli kurun.
2. Uygulamada **Ayarlar → Katılma adresi** bölümünü açın, tünelin verdiği adresi ve portu yazın ve **Kaydet** düğmesine basın. Yalın bir IP adresi kabul edilmez, böylece kendi adresiniz yanlışlıkla paylaşılmaz.
3. Bir harita seçip **Haritayı kur** düğmesine basın. Haritaya girene kadar bekleyin.
4. **Katılma satırını kopyala** düğmesine basın ve satırı arkadaşınıza gönderin; arkadaşınız bunu oyunun konsoluna yapıştırır (~ tuşu). Bu uygulamaya sahip bir arkadaşınız bunun yerine davet kodu kullanabilir: **Daveti kopyala** düğmesine basın, o da kodu **Katıl** bölümüne yapıştırsın. Kod; katılma adresinizi, haritayı ve açık hileleri içerir, IP adresinizi asla içermez.

Arkadaşlarınızın da Cry of Fear'a ihtiyacı vardır, ama bu uygulamaya yoktur. Oyun `sv_lan 1` ile başlatılır, bu da onu herkese açık sunucu listesinin dışında tutar.

## İndir ve çalıştır

1. Steam'de [Cry of Fear](https://store.steampowered.com/app/223710/Cry_of_Fear/) oyununu yükleyin ve bir kez açın.
2. **`aGoldenCOF.exe`** dosyasını [en son sürümden](https://github.com/SirGoldenTaco/agoldencof-public/releases/latest) indirin.
3. Çalıştırın. Yüklenecek bir şey yok.
4. Dosya kod imzalı değildir (bu her yıl para tutar), bu nedenle Windows *"Windows kişisel bilgisayarınızı korudu"* diyebilir: **Ek bilgi → Yine de çalıştır** seçeneğine tıklayın. Dosyanın gerçekten bu koddan derlendiğinden emin olmak için [Kendiniz kontrol edin](#checking-it-yourself) bölümüne bakın.

Oyun, hangi kitaplık klasöründe olursa olsun Steam üzerinden bulunur. Bulunamazsa klasörünü **Ayarlar → Oyun klasörü** bölümünde seçin.

## Bilgisayarınızda neleri etkiler

| | |
|---|---|
| **Okur** | Steam'in nerede olduğu (tek bir kayıt defteri değeri), Steam'in kitaplık klasörleri listesi, aşağıda listelenen oyun dosyaları ve `cof.exe` ile `steam.exe` programlarının çalışıp çalışmadığı. |
| **Oyunda değiştirir** | Yalnızca açtıklarınız için: `hl.dll` (dayanıklılık, cephane), `skill.cfg` (oyun değerleri), 45 harita ayar dosyası (silahlar), 2 harita (diyalog), `cof.exe` (bellek ayarı), `autoexec.cfg` ve `listenserver.cfg` (konsol komutları). Tanımadığı bir dosyaya dokunmaz. |
| **Kendi klasörü** | `C:\Users\<you>\aGolden\aGoldenCOF`: `Settings` ve özgün oyun dosyalarınızın kopyalarını tutan `Originals`. |
| **Oyunu kapatır** | Yalnızca oyun zaten çalışırken başlattığınızda evet derseniz. |
| **aGoldenHub'dan notlar** | Çalışırken kendi `Settings` klasöründe iki küçük not dosyası arar: `quit.txt` (kapan) ve `raise.txt` (öne gel). İçlerinden hiçbir şey okumaz ve onları siler. Hiçbir şey çevrimiçi gitmez. |
| **Başlat menüsü girdisi** | Windows uygulama için bir tane oluşturabilir. Uygulama her başlangıçta bunun sakladığınız `.exe` dosyasını açtığını kontrol eder. |
| **Windows'taki değişiklikler** | Yalnızca *Windows ile birlikte başlat* seçeneğini açarsanız: başlangıç listenizde tek bir girdi; kapattığınızda kaldırılır. |
| **Yönetici hakları** | İstenmez, tek bir istisna dışında: ikinci bir kopya yönetici olarak açıksa ve **Zorla kapatıp bunu aç** seçeneğini seçerseniz, önce uygulama bunu söyler, sonra Windows sorar. |

## İnternet üzerinden ne gönderir

**Kendiliğinden: hiçbir şey.** Hesap yok, reklam yok, analiz yok ve günlük sunucusu yok.

- **Güncelleme kontrol et:** `github.com` adresine bu deponun en yeni sürümünün nerede olduğunu sorar.
- **Güncelleme yükleme:** dosyayı `github.com` adresinden indirir, SHA-256 değerini `api.github.com` adresinden okur ve yalnızca eşleşirlerse yükler. Gizli bir Windows komut istemi uygulamanın kapanmasını bekler, `.exe` dosyasını değiştirir ve yeniden açar.

*Güncelleme kontrol ettiğimde hemen yükle* başlangıçta kapalıdır. Steam ve oyunun, bu uygulamanın denetlemediği kendi bağlantıları vardır.

<a id="checking-it-yourself"></a>

## Kendiniz kontrol edin

- **Kod:** uygulamanın çalıştırdığı her şey `desktop/` ve `web/` içindedir. Her değişikliğin kuralları [`desktop/patches.js`](desktop/patches.js) dosyasındadır.
- **GitHub tarafından derlenir:** her sürüm, GitHub Actions tarafından bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)) GitHub'ın kendi makinelerinde yapılır.
- **İmzalı doğrulama kayıtları:** [GitHub CLI](https://cli.github.com) ile:
  ```
  gh attestation verify aGoldenCOF.exe -R SirGoldenTaco/agoldencof-public
  ```
- **SHA-256 ve VirusTotal:** her sürüm, dosyanın SHA-256 değerini ve VirusTotal taramasının bağlantısını verir.
- **Kendiniz derleyin** (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Kaldırma

1. Oyunu kapatın. Uygulamada **Oyun dosyaları** bölümünü açın ve **Özgün dosyaları geri yükle** düğmesine basın.
2. **Ayarlar → Tehlike alanı → Kaldır** bölümünü açın ve düğmeye 3 kez basın. Uygulama neyin gideceğini ve neyin kalacağını gösterir ve siz evet demedikçe hiçbir şey yapmaz.

**Kaldır**, `Originals` klasörünü tutar, böylece oyun dosyalarınız asla kaybolmaz. Oyun geri yüklendikten sonra `C:\Users\<you>\aGolden\aGoldenCOF` klasörünü kendiniz silin. Uygulamayı önce kaldırdıysanız, Steam oyunun dosyalarını yerine koyabilir: oyuna sağ tıklayın → Özellikler → Yüklü Dosyalar → **Oyun dosyalarının bütünlüğünü doğrula**.

**Uygulamayı sıfırla** yalnızca kendi `Settings` klasörünü boşaltır.

## Notlar

- Windows 10 / 11 (64-bit). Uygulamanın Linux veya Android sürümü yoktur.
- Oyun, eşli oyunda `god` ve `noclip` komutlarını engeller.
- Bir hobi projesidir, olduğu gibi ve garantisiz sunulur.
- Bir hata mı buldunuz? [Bir sorun kaydı açın](../../issues/new/choose) (kişisel bilgileri eklemeyin). Bir güvenlik sorunu mu var? [SECURITY.md](.github/SECURITY.md) dosyasına bakın. Uygulamada: **Ayarlar → Fikir öner veya hata bildir** (bu sayfayı açar; uygulamanın kendisi hiçbir şey göndermez).

## Ne değişti

[CHANGELOG.md](CHANGELOG.md) dosyasına bakın.

## Lisans

[MIT](LICENSE). Yalnızca bu uygulamanın kodunu kapsar, Cry of Fear'ı kapsamaz.
