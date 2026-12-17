# Ay & Güneş Tarot PWA

Rider–Waite–Smith (1909, kamu malı 78 kart) tabanlı, **Alacakaranlık Kadifesi** (Karanlık) ve **Göksel İkilik** (Açık) çift temalı, iOS Safari ve Android uyumlu mobil öncelikli Tarot PWA uygulaması.

## Özellikler

- **Çift Tema ("Alacakaranlık Kadifesi" & "Göksel İkilik"):** Karanlık, Açık ve Sistem tema seçimi + üst çubukta tek dokunuşlu geçiş.
- **Fotoğraftan Çoklu Kart & Düzen Algılama (`/api/detect-cards`):** Masaya dizilen Rider–Waite–Smith kartlarını istemci tarafında sıkıştırır, Gemini Vision ile kartları, sıralamayı ve düz/ters yönleri tanır ve yorum öncesi Onay & Düzenleme Ekranı sunar.
- **Dijital Kart Çekimi:** Kaydırılabilir yelpaze (fan) desteden sezgisel seçim veya tek tıkla otomatik çekim. Ayarlardan ters kartlar açılıp kapatılabilir.
- **Tüm Klasik Açılımlar:** Tek Kart, Üç Kart (Geçmiş–Şimdi–Gelecek), Kelt Haçı (10 kart), Aşk & İlişki, Karar / İki Seçenek, Haftalık, Aylık, Zihin–Beden–Ruh, Kariyer & Yön ve At Nalı.
- **Modern Psikolojik Yorum & Devam Sohbeti (`/api/interpret`):** Ağdalı klişelerden uzak, modern ve rehberlik odaklı Türkçe yorum + açılım bağlamını koruyan devam soruları.
- **Günün Kartı & Hibrit Bildirimler:** Offline çalışan 3D çevirme animasyonlu günlük kart ekranı; VAPID + Upstash Redis ile arka plan Web Push + Vercel Cron veya sıfır kurulumlu yerel bildirim + `.ics` takvim hatırlatıcısı.
- **Sıfır Kayıt Politikası:** Geçmiş açılım kaydı veya veritabanı tutulmaz.

## Kurulum ve Yerel Çalıştırma

1. `.env.example` dosyasını `.env.local` olarak kopyalayıp `GEMINI_API_KEY` değerini ekleyin:

```bash
cp .env.example .env.local
```

2. Bağımlılıkları yükleyip geliştirme sunucusunu başlatın:

```bash
npm install
npm run dev
```

## Vercel'e Dağıtım (Deploy)

1. Projeyi GitHub'a yükleyip Vercel'de **Import Project** ile bağlayın.
2. **Environment Variables** bölümüne `GEMINI_API_KEY` ekleyin.
3. **(Opsiyonel) Arkadaş/Aile Davet Kodu:** `ACCESS_CODE` tanımlarsanız uygulama açılışında tek seferlik davet kodu ekranı otomatik devreye girer.

---

## 4. (Opsiyonel) Arka Plan Web Push Bildirimleri Kurulum Rehberi

### Buna gerçekten ihtiyacın var mı?

**Hayır, zorunlu değil.** Bu adımı hiç yapmasan da uygulamanın tüm tarot, fotoğraf tanıma, AI yorum ve **Ayarlar → Takvime Ekle (.ics)** günlük alarm özellikleri %100 çalışır.

Bu bölüm **yalnızca** şunu istersen gereklidir: *"Uygulama telefonda tamamen kapalıyken ve ekran kilitliyken bile her sabah telefonun kilit ekranına otomatik 'Günün Kartı' bildirimi düşsün."*

---

### Adım A — VAPID Anahtarları Nedir ve Nasıl Üretilir?

Tarayıcıların (Chrome, Safari) sunucundan gelen bildirimlerin gerçekten senin uygulamana ait olduğunu doğrulaması için bir **Açık (Public)** ve bir **Gizli (Private)** dijital anahtar çiftine ihtiyacı vardır.

1. Proje klasöründe terminali (PowerShell veya CMD) açıp şu komutu çalıştırın:
   - Windows PowerShell'de:
     ```powershell
     npx.cmd web-push generate-vapid-keys
     ```
   - Mac/Linux veya CMD'de:
     ```bash
     npx web-push generate-vapid-keys
     ```
2. Ekrana şu şekilde iki satır uzun metin çıkacaktır:
   - `Public Key: BEl62i...`
   - `Private Key: 9xK3a...`
3. Vercel projenin **Settings → Environment Variables** ekranına gidip şu 3 değişkeni ekle:
   - `NEXT_PUBLIC_VAPID_PUBLIC_KEY` = Ekrandaki **Public Key**
   - `VAPID_PRIVATE_KEY` = Ekrandaki **Private Key**
   - `VAPID_SUBJECT` = `mailto:seninmailin@gmail.com` (bildirim sunucusunun iletişim etiketi olarak herhangi bir e-postan)

---

### Adım B — Ücretsiz Upstash Redis Kurulumu (Neden Gerekli?)

Sunucunun sabahları kime bildirim göndereceğini bilmesi için telefonların anonim "bildirim adresi"ni (push subscription token) bir yerde tutması gerekir. **Burada hiçbir tarot açılımı, soru veya isim tutulmaz**; yalnızca anonim bildirim adresi saklanır.

1. [console.upstash.com](https://console.upstash.com/) adresine girip ücretsiz hesap oluştur (GitHub ile tek tıkla giriş yapabilirsin).
2. **Create Database** butonuna bas:
   - İsim: örn. `tarot-push`
   - Type: **Redis** (ücretsiz katman)
   - Region: Türkiye'ye en yakın Avrupa bölgesi (ör. `eu-central-1` Frankfurt)
3. Oluşan veritabanının sayfasında biraz aşağı inip **REST API** sekmesini bul.
4. Oradaki iki değeri kopyalayıp Vercel **Environment Variables** bölümüne ekle:
   - `UPSTASH_REDIS_REST_URL` = (`https://....upstash.io` şeklindeki adres)
   - `UPSTASH_REDIS_REST_TOKEN` = (uzun token metni)

---

### Adım C — `CRON_SECRET` ve Vercel Redeploy

1. Vercel'de `vercel.json` dosyası her gün sabah **UTC 06:00**'da (Türkiye saatiyle **09:00**) `/api/push/cron` adresini otomatik çağırır.
2. Bu adresin dışarıdan rastgele kişilerce tetiklenmemesi için Vercel **Environment Variables** kısmına kendi uydurduğun rastgele bir şifre ekle:
   - `CRON_SECRET` = örn. `benim_gizli_cron_sifrem_2026`
3. Tüm değişkenleri ekledikten sonra Vercel → **Deployments** sekmesinden son dağıtımın yanındaki menüden **Redeploy** butonuna bas (yeni ortam değişkenlerinin aktif olması için şarttır).

---

### Adım D — Telefonda Açma ve Test Etme (iPhone & Android)

- **iPhone (iOS 16.4+):**
  1. Siteyi **Safari** ile aç.
  2. Alt ortadaki **Paylaş** (yukarı ok) simgesine dokun → **Ana Ekrana Ekle** seç.
  3. Uygulamayı mutlaka **ana ekrandaki yeni ikondan** aç (Safari içinden değil).
  4. Uygulamada **Ayarlar → Günün Kartı Hatırlatması** anahtarını aç ve bildirim izni ver.
  5. **Test Bildirimi** butonuna dokun — 1-2 saniye içinde kilit ekranı bildirimi gelecektir!
- **Android (Chrome):**
  1. Siteyi Chrome ile aç → Menüden **Uygulamayı yükle / Ana ekrana ekle** (veya doğrudan Chrome üzerinden de bildirim izni çalışır).
  2. **Ayarlar → Günün Kartı Hatırlatması**'nı açıp **Test Bildirimi** ile doğrula.
