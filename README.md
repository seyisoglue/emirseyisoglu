# Emir Seyisoğlu — Portfolyo

Next.js ile yapılmış kişisel portfolyo sitesi. Vercel'de yayınlanır; GitHub'a her push'ta site otomatik güncellenir.

## Neyi nereden değiştirirsin?

| Ne | Dosya |
|---|---|
| İsim, başlık, hakkımda, yetkinlikler, deneyim, eğitim, e-posta, LinkedIn, CV | `content/site.ts` |
| Case study / projeler | `content/case-studies/*.md` |
| Renkler ve yazı tipleri | `app/globals.css` (en üstteki `:root` bölümü) |

`content/site.ts` içinde boş bıraktığın alanlar (`""`) sitede otomatik gizlenir.

## Yeni case study eklemek

1. `content/case-studies/_template.md` dosyasını kopyala, yeni bir isim ver (ör. `funnel-yeniden-tasarim.md`). Dosya adı sayfanın adresi olur.
2. Üstteki bilgileri (başlık, özet, etiketler, rakamlar) ve altındaki metni doldur.
3. `draft: false` olduğunda kart tıklanabilir olur ve sayfası açılır. `draft: true` iken sitede "Case study coming soon" kartı olarak görünür.
4. Görsel eklemek için resmi `public/` klasörüne koy ve metinde `![Açıklama](/resim-adi.png)` yaz.

Mevcut üç taslak (`enrollment-funnel`, `field-marketing`, `channel-partnerships`) doldurulmayı bekliyor; istersen silebilir veya yeniden adlandırabilirsin.

GitHub'da dosyaları doğrudan tarayıcıdan düzenleyebilirsin (dosyayı aç → kalem simgesi → Commit). Vercel birkaç dakika içinde yeni sürümü yayına alır.

## Bilgisayarında çalıştırmak (isteğe bağlı)

```bash
npm install
npm run dev   # http://localhost:3000
```
