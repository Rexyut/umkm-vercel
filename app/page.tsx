import { sql, ensureTable } from "@/lib/db";
import { addProduct } from "./actions";

export const dynamic = "force-dynamic";

// Ubah konstanta ini sesuai UMKM pilihan Anda.
const UMKM = {
  nama: "Dapur Pamulang",
  tagline: "Kue tradisional dan jajanan pasar buatan rumah, dari Pamulang.",
};
const MAHASISWA = { nama: "Ezy Arya Putra", nim: "241011701053" };

type Product = { id: number; name: string; price: number; description: string };

const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");

export default async function Home() {
  let products: Product[] = [];
  let error = false;
  try {
    await ensureTable();
    products = await sql<Product[]>`
      select id, name, price, description from products order by id desc
    `;
  } catch {
    error = true;
  }

  return (
    <div className="page">
      <header>
        <p className="kicker">Katalog produk</p>
        <h1>{UMKM.nama}</h1>
        <p className="tagline">{UMKM.tagline}</p>
      </header>

      <main>
        <section className="card form-card">
          <h2>Tambah produk</h2>
          <p className="hint">Data disimpan ke database Postgres.</p>
          <form action={addProduct}>
            <label htmlFor="name">Nama produk</label>
            <input id="name" name="name" placeholder="Contoh: Kue Lapis Legit" required />

            <label htmlFor="price">Harga (Rp)</label>
            <input id="price" name="price" type="number" min="0" placeholder="15000" required />

            <label htmlFor="description">Deskripsi</label>
            <textarea id="description" name="description" rows={3} placeholder="Keterangan singkat produk" />

            <button type="submit">Simpan produk</button>
          </form>
        </section>

        <section className="list">
          <div className="list-head">
            <h2>Daftar produk</h2>
            <span className="count">{products.length} produk</span>
          </div>

          {error ? (
            <p className="empty">Database belum terhubung. Periksa environment variable di Vercel.</p>
          ) : products.length === 0 ? (
            <p className="empty">Belum ada produk. Tambahkan produk pertama lewat formulir.</p>
          ) : (
            <ul className="card items">
              {products.map((p) => (
                <li key={p.id}>
                  <div>
                    <strong>{p.name}</strong>
                    {p.description && <span>{p.description}</span>}
                  </div>
                  <b>{rupiah(p.price)}</b>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer>
        <span>
          Dibuat oleh {MAHASISWA.nama}, NIM {MAHASISWA.nim}
        </span>
        <span>Tugas Cloud Computing, di-deploy di Vercel</span>
      </footer>
    </div>
  );
}
