"use server";

import { revalidatePath } from "next/cache";
import { sql, ensureTable } from "@/lib/db";

export async function addProduct(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const price = Number(formData.get("price"));
  const description = String(formData.get("description") ?? "").trim();

  if (!name || !Number.isFinite(price) || price < 0) return;

  await ensureTable();
  await sql`
    insert into products (name, price, description)
    values (${name}, ${Math.round(price)}, ${description})
  `;
  revalidatePath("/");
}
