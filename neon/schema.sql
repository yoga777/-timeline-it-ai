-- ============================================================
-- TimelineIT — Skema Neon Postgres
-- Jalankan di Neon Console → SQL Editor → Run.
-- Sebenarnya tabel ini DIBUAT OTOMATIS oleh aplikasi saat
-- pertama berjalan (create table if not exists), jadi langkah
-- ini opsional — berguna bila ingin menyiapkan tabel lebih dulu.
-- Seluruh state aplikasi = SATU baris JSONB di app_state (id = 1).
-- ============================================================
create table if not exists app_state (
  id int primary key,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
