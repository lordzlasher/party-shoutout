import { getStore } from "@netlify/blobs";
const store = getStore("party-shoutout");

export default async (request) => {
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const { blobs = [] } = await store.list({ prefix: "messages/" });
    await Promise.all(blobs.map(blob => store.delete(blob.key)));
    await store.delete("active-display.json");
    return json({ success: true, deleted: blobs.length });
  } catch (error) {
    console.error("clear-all:", error);
    return json({ error: "Gagal menghapus seluruh pesan." }, 500);
  }
};
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
}
