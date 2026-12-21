import { getStore } from "@netlify/blobs";
const store = getStore("party-shoutout");

export default async (request) => {
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const { id } = await request.json();
    if (!id || typeof id !== "string") return json({ error: "ID pesan tidak valid." }, 400);
    const active = await store.get("active-display.json", { type: "json" });
    if (active?.id === id) await store.delete("active-display.json");
    await store.delete(`messages/${id}.json`);
    return json({ success: true });
  } catch (error) {
    console.error("delete-message:", error);
    return json({ error: "Gagal menghapus pesan." }, 500);
  }
};
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
}
