# Emir Seyisoğlu — kişisel site

Next.js 16 ile yapılmış, iki dilli (EN/TR), açık/koyu temalı kişisel marka sitesi. Vercel'de yayınlanır. GitHub'a yapılan her değişiklik siteye otomatik olarak yansır.

## İçerik nerede?

Kod bilmeden düzenleyebilirsin: GitHub'da dosyayı aç, kalem simgesine tıkla, değiştir ve **Commit** de. Vercel birkaç dakika içinde yeni sürümü yayına alır.

| Ne | Dosya |
|---|---|
| İsim, tanıtım, iletişim, öne çıkan rakamlar, güçlü yönler, Hakkımda, envanterler, hedefler | `content/profile.ts` |
| Deneyim, eğitim, sertifikalar, etkinlikler, beceriler | `content/career.ts` |
| Vaka çalışmaları | `content/case-studies/en/*.md` (Türkçe sürüm için `tr/` klasörü) |
| Vaka görselleri, film ve PDF'ler | `public/cases/<vaka>/` |
| CV | `public/cv/Emir-Seyisoglu-CV.pdf` (aynı adla değiştirirsen bütün linkler güncel kalır) |
| Arayüz metinleri | `lib/i18n.ts` |

Metinler `{ en: "...", tr: "..." }` şeklindedir. `tr` boş bırakılırsa İngilizcesi gösterilir.

## Sayfalar ve kısa linkler

- `/en` ana sayfa · `/en/case-studies` çalışmalar · `/en/about` hakkımda · `/en/resume` özgeçmiş. Türkçesi için `/tr/...`
- CV'de kullanmak için kısa linkler:
  - `/brand-x` → Brand X vakası
  - `/kahve-dunyasi` → Kahve Dünyası UK vakası
  - `/cv` → CV PDF

## Yeni vaka çalışması

1. `content/case-studies/en/_template.md` dosyasını kopyala ve yeniden adlandır. Dosya adı sayfa adresi olur.
2. Türü (`type`) seç ve `disclaimer` alanına vakanın bağlamını yaz. Gerçek şirket vakalarında yalnızca kamuya açık kaynakları kullan.
3. Görselleri, filmi ve PDF'i `public/cases/<vaka>/` klasörüne koy ve frontmatter'da adreslerini yaz.
4. `featured: true` olan vakalar ana sayfada görünür. Kısa link istersen `next.config.ts` dosyasına bir satır ekle.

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
