import { getStore } from "@netlify/blobs";
const store = getStore("party-shoutout");

export default async (request) => {
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    await store.delete("active-display.json");
    return json({ success: true });
  } catch (error) {
    console.error("clear-display:", error);
    return json({ error: "Gagal membersihkan display." }, 500);
  }
};
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
}
