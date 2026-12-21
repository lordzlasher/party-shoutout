import { getStore } from "@netlify/blobs";
import { randomUUID } from "node:crypto";

const store = getStore("party-shoutout");

export default async (request) => {
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!name || !message) return json({ error: "Nama dan ucapan wajib diisi." }, 400);
    if (name.length > 100) return json({ error: "Nama maksimal 100 karakter." }, 400);
    if (message.length > 5000) return json({ error: "Ucapan maksimal 5000 karakter." }, 400);

    const item = {
      id: randomUUID(),
      name,
      message,
      createdAt: new Date().toISOString(),
      displayed: false,
      displayedAt: null
    };
    await store.setJSON(`messages/${item.id}.json`, item);
    return json({ success: true, id: item.id }, 201);
  } catch (error) {
    console.error("submit-message:", error);
    return json({ error: "Tidak dapat menyimpan pesan saat ini." }, 500);
  }
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
}
