import postgres from "postgres";

// Vercel Marketplace (Supabase/Neon) mengisi salah satu variabel ini otomatis.
const raw =
  process.env.POSTGRES_URL ||
  process.env.DATABASE_URL ||
  process.env.POSTGRES_PRISMA_URL;

if (!raw) {
  throw new Error(
    "Variabel database tidak ditemukan. Hubungkan database di Vercel (Storage) atau isi POSTGRES_URL di .env.local."
  );
}

// Buang query-string tambahan (mis. ?supa=base-pooler) agar tidak dikirim sebagai parameter server.
const url = new URL(raw);
url.search = "";

const globalForDb = globalThis as unknown as { sql?: ReturnType<typeof postgres> };

export const sql =
  globalForDb.sql ??
  postgres(url.toString(), {
    ssl: "require",
    prepare: false, // wajib untuk connection pooler (pgbouncer)
    max: 1,
  });

if (process.env.NODE_ENV !== "production") globalForDb.sql = sql;

export async function ensureTable() {
  await sql`
    create table if not exists products (
      id serial primary key,
      name text not null,
      price integer not null check (price >= 0),
      description text not null default '',
      created_at timestamptz not null default now()
    )
  `;
}
