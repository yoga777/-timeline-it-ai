# TimelineIT — Timeline Update IT & AI

Web timeline update teknologi informasi, terutama AI: rilis model, tools/agent, framework developer, chip & hardware, cloud, security, dan gadget. Bahasa Indonesia, dikurasi.

## Fitur
- Timeline vertikal di `/` — search, chip filter kategori, dropdown perusahaan & tahun, tema gelap (default) / terang, warna titik per kategori.
- Detail event di `/event/[slug]`.
- **Otomatis + Kurasi:** RSS dari OpenAI, Google AI/DeepMind, Anthropic, Hugging Face, Microsoft, TechCrunch, The Verge, GitHub Blog, Next.js Blog ditarik harian (Vercel Cron 01:00 UTC) atau manual dari dashboard. Semua hasil RSS masuk status `pending` — tidak tayang sebelum disetujui admin. Dedup berdasarkan URL sumber, judul, dan slug; kategori & perusahaan ditebak dari keyword.
- Dashboard kurasi di `/admin`: statistik, tombol Tarik RSS Sekarang, Setujui/Tolak/Hapus item pending, kelola item terbit, form tambah event manual.
- Seed 44 event terbit (2022–2025): ChatGPT, GPT-4 s.d. GPT-5.1, Claude 1 s.d. Opus 4.5, Gemini 1.0 s.d. 3 Pro, Llama, DeepSeek R1, Grok 4, React 19, Next.js 15, NVIDIA Blackwell, CrowdStrike outage, dll — masing-masing dengan ringkasan & dampak buat developer dalam Bahasa Indonesia + link sumber.

## Logo & SEO
- Logo resmi: kotak rounded biru `#2563EB` + garis timeline putih dengan 3 titik (dulu, kini, nanti). File: `public/logo.svg` (lockup), `public/favicon.svg` + `app/icon.svg` (ikon tab), `app/apple-icon.tsx` (PNG 180×180 digenerate runtime), `public/site.webmanifest`.
- Gambar pratinjau medsos: `app/opengraph-image.tsx` & `app/twitter-image.tsx` membangkitkan PNG 1200×630 saat runtime via `next/og` (tidak ada file biner di repo); cadangan statis `public/og-image.svg`.
- SEO: metadata lengkap di `app/layout.tsx` (title template, deskripsi, keywords, canonical, OG/Twitter `summary_large_image`, theme-color, verifikasi Google via env `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`), JSON-LD `@graph` WebSite+Organization+CollectionPage, `app/sitemap.ts` dinamis (beranda + semua event terbit, revalidate 1 jam), `app/robots.ts` (melarang `/admin` `/login` `/api/`), metadata OG per event di `/event/[slug]`, dan `noindex` untuk halaman login & admin.

## Akun Demo (hanya untuk lokal/demo — ganti di produksi)
- Admin: `admin@demo.id` / `admin123` (akses dashboard kurasi)
- User: `user@demo.id` / `user123`

Akun demo TIDAK ditampilkan di halaman login.

## Stack
Next.js 15 (App Router) + React 19 + TypeScript. Parser RSS ditulis manual. Sesi login = cookie bertanda tangan HMAC-SHA256 (stateless, aman di serverless). State aplikasi = 1 baris JSONB tabel `app_state`. Backend dipilih otomatis berurutan: **Neon Postgres** (bila `DATABASE_URL` terisi, driver `@neondatabase/serverless`) → Supabase via REST (bila env Supabase terisi) → fallback file `data/db.json` (dev lokal).

## Deploy Vercel + Neon
1. Buat repo GitHub dari folder ini, lalu push.
2. Di Vercel: **Add New → Project → Import** repo tersebut → Framework Next.js terdeteksi otomatis → Deploy.
3. Hubungkan Neon: cara termudah lewat Vercel **Storage → Create Database → Neon** pada project ini (env `DATABASE_URL` terisi otomatis), atau buat database di Neon Console lalu salin connection string-nya. **Tabel `app_state` dibuat otomatis oleh aplikasi** saat pertama berjalan — tidak wajib menjalankan SQL manual (file `neon/schema.sql` tersedia bila ingin menyiapkan lebih dulu).
4. Di Vercel project: **Settings → Environment Variables** (Production), pastikan terisi:
   - `DATABASE_URL` — connection string Neon (otomatis bila memakai integrasi Vercel Storage; nama `POSTGRES_URL` dari integrasi juga dikenali)
   - `SESSION_SECRET` — string acak panjang untuk tanda tangan sesi
   - `CRON_SECRET` — string acak panjang; Vercel Cron mengirimnya otomatis sebagai header `Authorization: Bearer <CRON_SECRET>` ke `/api/fetch-rss`
   - `NEXT_PUBLIC_SITE_URL` — contoh `https://timeline.yogalab.my.id`
5. **Redeploy** (Deployments → ⋯ → Redeploy) agar env terbaca.
6. (Opsional) Pasang domain kustom `timeline.yogalab.my.id` di Settings → Domains.

Alternatif Supabase tetap didukung: kosongkan `DATABASE_URL`, jalankan `supabase/schema.sql` di SQL Editor Supabase, lalu isi `NEXT_PUBLIC_SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`.

Verifikasi mode database aktif: buat/setujui event di admin, buka di request/incognito terpisah — event harus tetap ada (bukti state tersimpan di DB, bukan file lokal).

## Cara Kurasi
1. Login di `/login` sebagai admin → diarahkan ke `/admin`.
2. Klik **Tarik RSS Sekarang** (atau tunggu cron harian) → item baru muncul di *Menunggu Kurasi*.
3. Periksa judul, ringkasan, dan sumbernya. Klik **Setujui** untuk menerbitkan, **Tolak** untuk menolak, **Hapus** untuk membuang permanen.
4. Event manual: isi form *Tambah Event Manual* → langsung terbit.

## Pengembangan Lokal
```bash
npm install
npm run dev   # http://localhost:3000 — tanpa env database memakai data/db.json
npm run build
```
