-- ============================================================
-- TimelineIT — Skema Supabase
-- Jalankan file ini di Supabase Dashboard → SQL Editor → Run.
-- Pola yang sama seperti UndanganKita & Web Code Playground:
-- seluruh state aplikasi disimpan sebagai SATU baris JSONB
-- di tabel app_state (id = 1).
-- ============================================================
create table if not exists public.app_state (
  id int primary key,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
-- Baris tunggal dibuat otomatis oleh aplikasi saat pertama berjalan.
alter table public.app_state enable row level security;
-- Aplikasi mengakses lewat REST memakai SERVICE ROLE KEY dari server,
-- jadi tidak perlu policy publik. Selesai — redeploy di Vercel.
