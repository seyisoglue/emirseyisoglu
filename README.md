# Emir Seyisoğlu — Personal Brand & Strategy Hub

Next.js 16 ile yapılmış, iki dilli (EN/TR), açık/koyu temalı kişisel marka sitesi. Vercel'de yayınlanır. GitHub'a yapılan her değişiklik siteye otomatik olarak yansır.

## İçerik nerede?

Kod bilmeden düzenleyebilirsin: GitHub'da dosyayı aç, kalem simgesine tıkla, değiştir, **Commit** de. Vercel birkaç dakika içinde yeni sürümü yayına alır.

| Ne | Dosya |
|---|---|
| İsim, başlık, tanıtım, e-posta, LinkedIn, CV, portre, form | `content/profile.ts` (üst kısım) |
| Hakkımda bölümleri, envanterler (kişilik · değerler · meslek), vizyon, manifesto | `content/profile.ts` |
| Deneyimler, eğitim, yetkinlikler ve kanıtları | `content/career.ts` |
| Kitaplar (Okuma Odası), sertifikalar | `content/library.ts` |
| Vaka çalışmaları | `content/case-studies/en/*.md` ve `content/case-studies/tr/*.md` |
| Arayüz metinleri (menü, butonlar) | `lib/i18n.ts` |
| Renkler ve tipografi | `app/globals.css` (en üstteki değişkenler) |

### Temel kurallar
- **İki dil:** Metinler `{ en: "...", tr: "..." }` şeklinde yazılır. `tr` boşsa İngilizcesi gösterilir.
- **Boş alanlar gizlenir:** `""` veya `[]` bırakılan her şey (kurum adı, tarih, araçlar, sonuçlar…) sitede görünmez.
- **Taslaklar:** `draft: true` olan kayıtlar canlı sitede **görünmez**. Bilgisayarda `npm run dev` ile çalışırken veya `SHOW_DRAFTS=1` ortam değişkeni tanımlıyken "Draft" etiketiyle görünür. Vercel'de bu değişkeni yalnızca **Preview** ortamına eklersen, taslakları canlı siteyi etkilemeden önizleyebilirsin.
- **İçeriği olmayan sayfalar menüden gizlenir:** Okuma Odası ve Sertifikalar, ilk yayınlanmış kayıt eklenene kadar menüde görünmez.

## Yeni vaka çalışması

1. `content/case-studies/en/_template.md` dosyasını kopyala ve yeniden adlandır. Dosya adı sayfa adresi olur.
2. `type` alanını doğru seç: `real-company` · `academic` · `personal` · `hypothetical`. Sitede her vaka türüyle etiketlenir. Gerçek şirket vakalarında yalnızca **kamuya açık kaynakları** kullan.
3. Kullandığın çerçeveleri (SWOT, PESTLE, STP, 4P, Porter) `frameworks` altında doldur. Görünmesini istediğin yere metinde `<!-- framework:swot -->` gibi bir işaret koy.
4. Kaynakları `sources` altına yaz.
5. Hazır olduğunda `draft: false` yap. `featured: true` olanlar ana sayfada görünür.
6. Türkçe sürüm için aynı dosya adıyla `tr/` klasörüne bir kopya koy.

`sample-specialty-coffee.md` dosyası yalnızca sayfa düzenini göstermek için hazırlanmış **hipotetik bir örnektir** (taslak, canlıda görünmez). İşin bitince silebilirsin.

## Dosyalar
- **Portre:** `public/portrait.jpg` → `profile.portrait: "/portrait.jpg"`
- **CV:** `public/cv/emir-seyisoglu-cv.pdf` → `profile.cvUrl: "/cv/emir-seyisoglu-cv.pdf"`. Boşsa "View Résumé" butonu Deneyim sayfasına gider.
- **Sertifika PDF:** `public/certificates/...` → sertifika kaydında `file`

## İletişim formu
`profile.formEndpoint` alanına [Formspree](https://formspree.io) gibi bir servisten alınan form adresini yaz. Mesajlar e-postana gelir. Bu alan boşsa ve `profile.email` doluysa, form ziyaretçinin e-posta uygulamasını hazır mesajla açar. Formda spam koruması (honeypot) vardır.

## Teknik
- Next.js App Router, tamamı statik üretilir, hızlı yüklenir.
- Fontlar (Cormorant Garamond + Hanken Grotesk) dış servise bağlanmadan siteyle birlikte sunulur.
- SEO: sayfa bazlı başlık ve açıklama, Open Graph görseli, `hreflang`, `sitemap.xml`, `robots.txt`, JSON-LD (Person).
- Erişilebilirlik: içeriğe atla bağlantısı, klavye odak stilleri, `prefers-reduced-motion` desteği, yeterli kontrast.
- Alan adı bağlayınca `content/profile.ts` içindeki `siteUrl` alanını doldur.

```bash
npm install
npm run dev     # http://localhost:3000  (taslaklar görünür)
npm run build   # canlı sürümle aynı
```
