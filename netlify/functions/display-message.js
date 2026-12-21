import { getStore } from "@netlify/blobs";
const store = getStore("party-shoutout");

export default async (request) => {
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const { id } = await request.json();
    if (!id || typeof id !== "string") return json({ error: "ID pesan tidak valid." }, 400);
    const key = `messages/${id}.json`;
    const message = await store.get(key, { type: "json" });
    if (!message) return json({ error: "Pesan tidak ditemukan." }, 404);
    message.displayed = true;
    message.displayedAt = new Date().toISOString();
    await store.setJSON(key, message);
    await store.setJSON("active-display.json", { id: message.id, name: message.name, message: message.message, displayedAt: message.displayedAt });
    return json({ success: true });
  } catch (error) {
    console.error("display-message:", error);
    return json({ error: "Gagal menampilkan pesan." }, 500);
  }
};
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
}
