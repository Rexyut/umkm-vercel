-- Opsional: tabel dibuat otomatis oleh aplikasi saat pertama kali dibuka.
create table if not exists products (
  id serial primary key,
  name text not null,
  price integer not null check (price >= 0),
  description text not null default '',
  created_at timestamptz not null default now()
);
