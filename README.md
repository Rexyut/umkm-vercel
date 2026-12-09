# Katalog Produk UMKM — Tugas Cloud Computing (Vercel PaaS)

Dibuat oleh Ezy Arya Putra, NIM 241011701053.

Stack: Next.js (App Router) + Postgres dari Vercel Marketplace (Supabase), deploy di Vercel.

## Menjalankan lokal
```bash
npm install
cp .env.example .env.local   # isi POSTGRES_URL
npm run dev
```

## Endpoint
- `/` — katalog produk, formulir tambah produk
- `/health` — memeriksa koneksi database (`select 1`)

Kredensial database hanya disimpan sebagai environment variable di Vercel.
