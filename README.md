# Aqiqah Berkah — landing page aqiqah (Astro)

Website landing page jasa aqiqah siap saji, dibangun dengan Astro statis:
nol JavaScript yang dikirim ke browser, CSS inline, font sistem, dan ikon
SVG inline, supaya ringan dan cepat di HP. Bahasa visualnya diadaptasi dari
template "albedo" milik OpenLandingPage (lisensi MIT, boleh untuk bisnis;
atribusi + teks lisensi ada di `THIRD_PARTY_NOTICES.md`), lalu dibangun
ulang dengan kode Astro/CSS/SVG original — mesin Next.js/React template
aslinya sengaja tidak dipakai demi PageSpeed. Semua alatnya gratis:
Astro + GitHub + Cloudflare Pages.

## Halaman

- `/` — landing page: hero dengan panel paket yang bisa diklik,
  keunggulan, cara pesan 3 tahap, paket & harga transparan, estimator
  kebutuhan box (tanpa JavaScript), menu nasi box, FAQ, panduan,
  CTA WhatsApp.
- `/tentang/`, `/kontak/` — profil dan kontak.
- `/blog/` — 3 artikel panduan (Markdown di `src/content/blog/`, tambah
  artikel = tambah file `.md`).
- `/404/`, `/sitemap.xml`, `/rss.xml`, `/robots.txt` — otomatis dari data.

## Ganti data dulu sebelum publikasi

Semua data contoh terkumpul di dua file:

- `src/data/site.ts` — nama usaha, nomor WhatsApp, email, alamat, kota,
  area antar, harga paket, menu, FAQ. **Semuanya masih placeholder.**
- `src/data/base.mjs` — alamat produksi situs (canonical, sitemap, RSS,
  robots, JSON-LD mengikuti dari sini). Ganti kalau pakai domain sendiri.

Jangan publikasikan dengan nomor WhatsApp dan harga contoh.

## Jalan lokal

```bash
npm install
npm run dev      # pengembangan
npm run build    # hasil statis di dist/
npm run preview  # pratinjau hasil build
```

## Deploy gratis di Cloudflare Pages

1. Di Cloudflare Pages, buat project dari repo GitHub ini.
2. Framework preset: **Astro**.
3. Build command: `npm run build` — output directory: `dist`.
4. Production branch: `main`.
5. Setelah live, pastikan alamatnya sama dengan `src/data/base.mjs`.
   Kalau beda, ubah file itu lalu push ulang.

## SEO yang sudah terpasang

- Title & meta description unik per halaman (kata kunci aqiqah + kota).
- Canonical, sitemap.xml, robots.txt, RSS, Open Graph/Twitter + gambar OG.
- JSON-LD: LocalBusiness, daftar paket (Product/Offer), FAQPage,
  BlogPosting, BreadcrumbList — tanpa rating/testimoni karangan.
- Satu H1 per halaman, heading semantik, internal linking, URL bersih,
  `lang="id"`.

Ranking Google tidak bisa dijamin siapa pun; fondasi teknis di atas yang
bisa dikendalikan dari kode. Langkah gratis berikutnya yang hanya bisa
dilakukan pemilik usaha:

1. **Google Search Console** — verifikasi situs, kirim `sitemap.xml`.
2. **Google Business Profile** — buat profil bisnis dengan nama, alamat,
   nomor WhatsApp, dan jam layanan yang sama persis dengan situs.
3. Ganti semua placeholder dengan data asli, tambahkan foto dokumentasi
   asli (hewan, dapur, nasi box) — foto asli jauh lebih meyakinkan
   daripada ilustrasi.
4. Minta ulasan asli dari pelanggan di Google Business Profile; jangan
   mengarang testimoni di situs.
5. Tes skor resmi di [PageSpeed Insights](https://pagespeed.web.dev/)
   setelah deploy — skor lokal Lighthouse bukan skor resmi.
