import postgres from "postgres";

let client: ReturnType<typeof postgres> | undefined;

// Koneksi dibuat saat pertama dipakai, bukan saat build,
// sehingga deploy tetap berhasil walaupun database belum terhubung.
function getClient() {
  if (client) return client;

  // Vercel Marketplace (Supabase/Neon) mengisi salah satu variabel ini otomatis.
  const raw =
    process.env.POSTGRES_URL ||
    process.env.DATABASE_URL ||
    process.env.POSTGRES_PRISMA_URL;

  if (!raw) {
    throw new Error("Database belum terhubung: variabel POSTGRES_URL tidak ditemukan.");
  }

  // Buang query-string tambahan (mis. ?supa=base-pooler) agar tidak dikirim sebagai parameter server.
  const url = new URL(raw);
  url.search = "";

  client = postgres(url.toString(), {
    ssl: "require",
    prepare: false, // wajib untuk connection pooler (pgbouncer)
    max: 1,
  });
  return client;
}

export const sql = ((strings: TemplateStringsArray, ...values: unknown[]) =>
  (getClient() as any)(strings, ...values)) as unknown as ReturnType<typeof postgres>;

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