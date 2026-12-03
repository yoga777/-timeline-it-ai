# TimelineIT — Timeline Update IT & AI

Web timeline update teknologi informasi, terutama AI: rilis model, tools/agent, framework developer, chip & hardware, cloud, security, dan gadget. Bahasa Indonesia, dikurasi.

## Fitur
- Timeline vertikal di `/` — search, chip filter kategori, dropdown perusahaan & tahun, tema gelap (default) / terang, warna titik per kategori.
- Detail event di `/event/[slug]`.
- **Otomatis + Kurasi:** RSS dari OpenAI, Google AI/DeepMind, Anthropic, Hugging Face, Microsoft, TechCrunch, The Verge, GitHub Blog, Next.js Blog ditarik harian (Vercel Cron 01:00 UTC) atau manual dari dashboard. Semua hasil RSS masuk status `pending` — tidak tayang sebelum disetujui admin. Dedup berdasarkan URL sumber, judul, dan slug; kategori & perusahaan ditebak dari keyword.
- Dashboard kurasi di `/admin`: statistik, tombol Tarik RSS Sekarang, Setujui/Tolak/Hapus item pending, kelola item terbit, form tambah event manual.
- Seed 44 event terbit (2022–2025): ChatGPT, GPT-4 s.d. GPT-5.1, Claude 1 s.d. Opus 4.5, Gemini 1.0 s.d. 3 Pro, Llama, DeepSeek R1, Grok 4, React 19, Next.js 15, NVIDIA Blackwell, CrowdStrike outage, dll — masing-masing dengan ringkasan & dampak buat developer dalam Bahasa Indonesia + link sumber.

## Akun Demo (hanya untuk lokal/demo — ganti di produksi)
- Admin: `admin@demo.id` / `admin123` (akses dashboard kurasi)
- User: `user@demo.id` / `user123`

Akun demo TIDAK ditampilkan di halaman login.

## Stack
Next.js 15 (App Router) + React 19 + TypeScript, tanpa dependency selain next/react/react-dom. Parser RSS ditulis manual. Sesi login = cookie bertanda tangan HMAC-SHA256 (stateless, aman di serverless). State aplikasi = 1 baris JSONB tabel `app_state` di Supabase via REST; bila env Supabase kosong, fallback ke file `data/db.json` (dev lokal).

## Deploy Vercel + Supabase
1. Buat repo GitHub dari folder ini, lalu push.
2. Di Vercel: **Add New → Project → Import** repo tersebut → Framework Next.js terdeteksi otomatis → Deploy.
3. Buat project di Supabase (gratis) → **SQL Editor** → tempel isi `supabase/schema.sql` → **Run**.
4. Di Vercel project: **Settings → Environment Variables** (Production), isi:
   - `NEXT_PUBLIC_SUPABASE_URL` — URL project Supabase
   - `SUPABASE_SERVICE_ROLE_KEY` — service role key Supabase (rahasia, hanya server)
   - `SESSION_SECRET` — string acak panjang untuk tanda tangan sesi
   - `CRON_SECRET` — string acak panjang; Vercel Cron mengirimnya otomatis sebagai header `Authorization: Bearer <CRON_SECRET>` ke `/api/fetch-rss`
   - `NEXT_PUBLIC_SITE_URL` — contoh `https://timeline.yogalab.my.id`
5. **Redeploy** (Deployments → ⋯ → Redeploy) agar env terbaca.
6. (Opsional) Pasang domain kustom `timeline.yogalab.my.id` di Settings → Domains.

Verifikasi mode Supabase aktif: buat/setujui event di admin, buka di request/incognito terpisah — event harus tetap ada (bukti state tersimpan di DB, bukan file lokal).

## Cara Kurasi
1. Login di `/login` sebagai admin → diarahkan ke `/admin`.
2. Klik **Tarik RSS Sekarang** (atau tunggu cron harian) → item baru muncul di *Menunggu Kurasi*.
3. Periksa judul, ringkasan, dan sumbernya. Klik **Setujui** untuk menerbitkan, **Tolak** untuk menolak, **Hapus** untuk membuang permanen.
4. Event manual: isi form *Tambah Event Manual* → langsung terbit.

## Pengembangan Lokal
```bash
npm install
npm run dev   # http://localhost:3000 — tanpa env Supabase memakai data/db.json
npm run build
```
