import { getStore } from "@netlify/blobs";
const store = getStore("party-shoutout");

export default async (request) => {
  if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
  try {
    const { blobs = [] } = await store.list({ prefix: "messages/" });
    const messages = await Promise.all(blobs.map(async blob => {
      try { return await store.get(blob.key, { type: "json" }); } catch { return null; }
    }));
    messages.sort((a, b) => new Date(b?.createdAt || 0) - new Date(a?.createdAt || 0));
    return json({ messages: messages.filter(Boolean) });
  } catch (error) {
    console.error("get-messages:", error);
    return json({ error: "Gagal mengambil pesan." }, 500);
  }
};
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
}
