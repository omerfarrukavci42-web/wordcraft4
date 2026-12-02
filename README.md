# WordCraft – İngilizce Çalışma

İngilizce çalışma sitesi: aralıklı tekrar kartları (PDF'teki 1000 kelime), quiz, konuşma (mikrofon), yazma ve **arkadaş liderlik tablosu**.

## Dosyalar
- `index.html` + `app.js` + `words.js` (1000 kelime) + `sents.js` (1000 cümle) – ana uygulama
- `api/progress.js` – arkadaşların ilerlemesini kaydeden/gösteren Vercel fonksiyonu

## GitHub'a yükle
```bash
git init && git add . && git commit -m "WordCraft"
git branch -M main
git remote add origin https://github.com/KULLANICI/wordcraft.git
git push -u origin main
```

## Vercel'e yayınla
1. vercel.com → **Add New → Project** → GitHub reposunu seç → **Deploy** (ayar gerekmez).
2. Arkadaş tablosu için: projede **Storage / Marketplace → Upstash Redis** ekle ve projeye bağla (ücretsiz plan yeter). `KV_REST_API_URL` ve `KV_REST_API_TOKEN` otomatik eklenir.
3. **Redeploy** yap. Linki arkadaşlarına gönder; herkes açılışta takma ad girer ve XP'leri tabloda görünür.

## Notlar
- Veritabanı bağlanmazsa site yine çalışır; sadece kendi ilerlemen görünür.
- İlerleme tarayıcıda (localStorage) saklanır. Şifre yoktur: aynı takma adı yazan aynı kayda yazar.
- Konuşma tanıma Chrome/Edge'de çalışır; mikrofon izni gerekir.
