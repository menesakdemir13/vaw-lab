# Vaw Lab — Dijital Eserler Kataloğu

**Vaw Lab**, İslam iktisadı, muamelât fıkhı ve eğitim alanlarında üretilen dijital projeleri (veri tabanları, hesaplama araçları, öğretim uygulamaları) akademik bir yayınevi kataloğu düzeninde sunan çok dilli (`EN` / `TR` / `AR`) statik web sitesidir.

- **Altyapı:** Astro 7 (tamamen statik HTML/CSS çıktısı, veritabanı veya sunucu gerektirmez)
- **Diller:** İngilizce (`/en`, varsayılan), Türkçe (`/tr`), Arapça (`/ar`, tam `RTL` düzen)
- **Yazı Tipleri:** `@fontsource` ile yerel olarak gömülüdür (Google Fonts CDN veya dış izleme kodu kullanılmaz)
- **Barındırma:** GitHub + Vercel (ücretsiz plan, sıfır ek yapılandırma)

---

## Hızlı Başlangıç (Yerel Geliştirme)

```bash
# Bağımlılıkları kurun
npm install

# Geliştirme sunucusunu başlatın (http://localhost:4321)
npm run dev

# Üretim (production) için statik çıktıyı derleyin (dist/ klasörüne yazar)
npm run build

# Derlenen statik siteyi yerelde önizleyin
npm run preview
```

---

## (a) Yeni Proje Nasıl Eklenir?

Her proje `src/content/projects/` klasörü altında **tek bir Markdown (`.md`) dosyası** olarak tanımlanır. Yeni bir `.md` dosyası eklediğinizde:
1. Ana sayfadaki ve katalog sayfasındaki proje listesine kendiliğinden eklenir,
2. Kategori süzgecine (`database` / `tool` / `education`) otomatik dâhil olur,
3. Üç dilde detay sayfası (`/en/projects/<slug>`, `/tr/projects/<slug>`, `/ar/projects/<slug>`) kendiliğinden üretilir.

### Adım 1: Ana proje dosyasını oluşturun

`src/content/projects/yeni-proje.md` adıyla bir dosya açın ve aşağıdaki şemayı kullanın:

```markdown
---
order: 5
slug: yeni-proje
status: planned
category: database
startDate: 2027-01
url: ""
tone: lapis          # isteğe bağlı: malachite | vermilion | lapis | saffron | sand
title:
  en: "Project Title in English"
  tr: "Projenin Türkçe Başlığı"
  ar: "عنوان المشروع بالعربية"
summary:
  en: "One-sentence summary in English."
  tr: "Türkçe tek cümlelik kısa özet."
  ar: "ملخص قصير للمشروع من جملة واحدة."
---

## Overview

Buraya projenin uzun açıklamasını (varsayılan olarak İngilizce Markdown) yazabilirsiniz.
```

**Alan kuralları (şema doğrulaması `src/content.config.ts` tarafından yapılır):**
- `order`: Katalog sıralama ve numaralandırma sayısı (`1` → `No. 01`, `5` → `No. 05`). Tam sayı olmalıdır.
- `slug`: URL'de görünecek kısa ad (ör. `yeni-proje`). Dosya adıyla aynı tutmanız önerilir.
- `status`: Yalnızca şu üç değerden biri olabilir:
  - `live` (Yayında)
  - `development` (Geliştiriliyor)
  - `planned` (Planlanıyor)
- `category`: Yalnızca şu üç değerden biri olabilir:
  - `database` (Veri Tabanı)
  - `tool` (Araç)
  - `education` (Eğitim)
- `startDate`: `YYYY-AA` biçiminde başlangıç tarihi (ör. `2026-11`).
- `url`: Proje yayındaysa tam web adresi (ör. `"https://ornek.vercel.app"`). Canlı adres henüz yoksa `""` bırakın; boş bırakıldığında detay sayfasında "Siteye Git" düğmesi gösterilmez.
- `tone` *(isteğe bağlı)*: Proje kapağının rengi. `malachite` (yeşil), `vermilion` (kırmızı), `lapis` (lacivert), `saffron` (safran) veya `sand` (kum). Boş bırakılırsa renk, `order` sırasına göre otomatik atanır.
- `title` ve `summary`: `en`, `tr` ve `ar` alanlarının üçü de doldurulmalıdır. **Arapça başlık (`title.ar`) proje kapağında rik'a hattıyla büyük olarak yazılır**; harekeler kapakta otomatik olarak gizlenir.

### Adım 2 (İsteğe Bağlı): Uzun Markdown açıklamasını Türkçe ve Arapça olarak ekleyin

Üstbilgi verilerini (`order`, `status`, `category`, `url` vb.) üç ayrı dosyada tekrarlayıp senkronizasyon hatasına yol açmamak için **hibrit ve temiz bir yapı** seçilmiştir:

- Tüm üstbilgiler ve varsayılan (İngilizce) uzun açıklama yalnızca `src/content/projects/<slug>.md` dosyasında durur. Sadece bu tek dosyayı eklemeniz sitenin üç dilde hatasız çalışması için yeterlidir (çeviri dosyası yoksa `/tr` ve `/ar` sayfaları ana dosyadaki gövde metnini düzgün yönlendirmeyle gösterir).
- Türkçe ve Arapça detay sayfalarında kendi dillerinde uzun Markdown metni göstermek istediğinizde `src/content/projects/translations/` klasörüne **üstbilgisiz (frontmatter olmadan)** düz Markdown dosyaları ekleyin:
  - Türkçe uzun açıklama: `src/content/projects/translations/<slug>.tr.md`
  - Arapça uzun açıklama: `src/content/projects/translations/<slug>.ar.md`

Mevcut örnekleri `src/content/projects/muamalat.md` ve `src/content/projects/translations/muamalat.tr.md` dosyalarında inceleyebilirsiniz.

---

## (b) Yeni Not / Duyuru Nasıl Eklenir?

Kısa duyurular ve çalışma notları `src/content/notes/` klasöründe tutulur ve tarihe göre yeniden eskiye sıralanır.

### Adım 1: Ana not dosyasını oluşturun

`src/content/notes/yeni-duyuru.md` dosyasını oluşturun:

```markdown
---
slug: yeni-duyuru
date: 2027-02-15
title:
  en: "Note Title"
  tr: "Duyuru Başlığı"
  ar: "عنوان المذكرة"
summary:
  en: "Short summary of the announcement."
  tr: "Duyurunun kısa özeti."
  ar: "ملخص موجز للإعلان."
---

Duyurunun uzun Markdown metni buraya yazılır.
```

### Adım 2 (İsteğe Bağlı): Türkçe ve Arapça gövde çevirileri

Projelerde olduğu gibi, notun uzun Markdown gövdesini Türkçeleştirmek ve Arapçalaştırmak için `src/content/notes/translations/` altına üstbilgisiz düz Markdown dosyası ekleyebilirsiniz:
- `src/content/notes/translations/yeni-duyuru.tr.md`
- `src/content/notes/translations/yeni-duyuru.ar.md`

---

## (c) Arayüz Metinleri ve İletişim E-postası Nerede Değiştirilir?

1. **Tüm sabit arayüz metinleri, menüler, SEO başlıkları, "Neden Vaw Lab?", "Hakkında", "Künye" ve 404 metinleri:**
   - Tek bir sözlük dosyasında toplanmıştır: `src/i18n/dictionary.ts`
   - Dosya içinde `en`, `tr` ve `ar` nesneleri aynı anahtar yapısını paylaşır. İlgili metni değiştirdiğinizde tüm sayfalara yansır.

2. **Kontrol edilecek Arapça metinler (`AR: gözden geçirilecek`):**
   - Otomatik üretilen tüm Arapça metinlerin yanına kod içinde `<!-- AR: gözden geçirilecek -->` işareti düşülmüştür.
   - Editörünüzde tüm projede `AR: gözden geçirilecek` araması yaparak gözden geçirilecek bütün Arapça satırlara tek seferde ulaşabilirsiniz.

3. **İletişim e-posta adresi (`hello@example.com`):**
   - Tek bir yerde tanımlıdır: `src/i18n/dictionary.ts` dosyasındaki `contactEmail` sabiti.
   - Bu değeri değiştirdiğinizde iletişim sayfası ve alt bilgi (footer) birlikte güncellenir.

---

## (d) Tasarım: Renkler, Fontlar, Amblem

**Konsept:** Klasik kaynaklar ve dijital araçlar. Her proje, Arapça başlığı rik'a hattıyla yazılmış ve arkasında kategorisine özgü ince bir geometrik çizim bulunan bir **kitap kapağı** olarak sunulur:
- Veri tabanı: sekiz köşeli yıldız (hatem) örgüsü
- Araç: usturlap kadranı
- Eğitim: iç içe sivri kemerler

1. **Renk paleti:** `src/styles/global.css` dosyasının en üstündeki `:root` bloğunda tanımlıdır. Sitenin ana renkleri logodaki laciverte dayanır:
   ```css
   --paper: #f8f9fc;      /* Temiz, hafif soğuk beyaz zemin */
   --ink: #141a2a;        /* Metin (lacivert tonlu siyah) */
   --navy: #101e3a;       /* Logo rengi; düğmeler, koyu bantlar */
   --navy-deep: #0a1428;  /* Alt bilgi (footer) zemini */
   --accent: #2c56d8;     /* Bağlantılar, vurgulu başlık kelimeleri, hover */
   --spark: #ef5a35;      /* Küçük sıcak dokunuşlar (aktif menü noktası, liste imleri) */
   ```
   Proje kapaklarının renkleri (`--malachite`, `--vermilion`, `--lapis`, `--saffron`, `--sand`) ayrıca tanımlıdır ve yalnızca kapaklarda kullanılır.

2. **Yazı tipleri (`@fontsource`, sitenin içine gömülü):** `src/layouts/BaseLayout.astro` dosyasının en üstünde içe aktarılır.
   - Latin başlıklar: **Newsreader** · Latin metin ve arayüz: **Schibsted Grotesk**
   - Arapça başlıklar: **Reem Kufi** · Arapça metin: **Markazi Text** · Kapak hattı: **Aref Ruqaa**

3. **Logo ve görseller:**
   - Resmî logo (simge + "VAW LAB" yazısı) vektör olarak `src/lib/logo.ts` içindedir; sitede `src/components/Emblem.astro` bileşeniyle header, footer ve 404 sayfasında kullanılır. Logo rengi: `--logo-ink: #101e3a`.
   - İndirilebilir logo dosyaları: `public/logo.svg` (tam logo) ve `public/logo-mark.svg` (yalnızca simge).
   - Proje kapağı: `src/components/ProjectCover.astro` · Geometrik çizimler: `src/components/Motif.astro`
   - Sekme ikonu: `public/favicon.svg` ve `public/apple-touch-icon.png`
   - Sosyal medya paylaşım görseli (`1200x630`): `public/og-image.png`

4. **Hareket:** Kaydırınca beliren öğeler (`data-reveal`), ana sayfa başlığının giriş animasyonu ve sayfa geçişleri (View Transitions) yalnızca CSS ve birkaç satır JavaScript ile yapılır. İşletim sisteminde "hareketi azalt" ayarı açık olan kullanıcılar için animasyonlar kapatılır.

---

## (e) GitHub'a Gönderme ve Vercel'e Bağlama

> **Not:** GitHub ve Vercel adımları kendi kullanıcı hesabınıza giriş yapmanızı gerektirir; yerel Git deposu hazır durumdadır.

### 1. GitHub'a Gönderme

1. [GitHub](https://github.com/new) hesabınıza giriş yapın ve örneğin `vaw-lab` adıyla **boş (README/gitignore eklemeden)** yeni bir repository oluşturun.
2. Proje klasöründe (`c:\Projeler\vaw-lab`) terminali açıp şu komutları çalıştırın (`KULLANICI_ADINIZ` kısmını kendi GitHub kullanıcı adınızla değiştirin):

```bash
git add .
git commit -m "Initial commit: Vaw Lab taslak katalog sitesi"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADINIZ/vaw-lab.git
git push -u origin main
```

*(Daha önce bilgisayarınızda Git kimliği tanımlamadıysanız commit öncesinde `git config --global user.name "Adınız"` ve `git config --global user.email "eposta@adresiniz.com"` komutlarını çalıştırın.)*

### 2. Vercel'e Bağlama (Ücretsiz Hobby Planı)

1. [Vercel](https://vercel.com) hesabınıza GitHub ile giriş yapın.
2. **Add New... → Project** düğmesine tıklayın ve az önce gönderdiğiniz `vaw-lab` GitHub deposunu seçip **Import** deyin.
3. **Ek yapılandırma gerekmez:** Vercel projeyi otomatik olarak **Astro** olarak tanır (`Build Command: astro build` / `npm run build`, `Output Directory: dist`). Doğrudan **Deploy** düğmesine basın.
4. *(İsteğe bağlı özel alan adı):* Kendi alan adınızı (ör. `https://vawlab.org`) bağladığınızda, Vercel proje ayarlarından **Environment Variables** bölümüne `SITE_URL=https://vawlab.org` eklerseniz `sitemap` ve `canonical/hreflang` adresleri otomatik olarak özel alan adınızı kullanır. Eklenmezse Vercel üretim adresini kendiliğinden algılar.
5. Bundan sonra `main` dalına gönderdiğiniz (`git push`) her yeni proje veya not dosyası birkaç saniye içinde otomatik olarak yayına alınır.
