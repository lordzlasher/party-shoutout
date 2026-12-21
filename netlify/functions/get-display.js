import { getStore } from "@netlify/blobs";
const store = getStore("party-shoutout");
const DEFAULT_SETTINGS = { backgroundColor: "#00ff00", textColor: "#ffffff", fontFamily: "Arial", messageFontSize: 100, nameFontSize: 42, textCase: "none", shadow: { enabled: true, blur: 10, opacity: 50, distance: 3, angle: 135 } };
export default async (request) => {
  if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
  try {
    const [message, savedSettings] = await Promise.all([
      store.get("active-display.json", { type: "json" }),
      store.get("display-settings.json", { type: "json" })
    ]);
    return json({ message: message || null, settings: { ...DEFAULT_SETTINGS, ...(savedSettings || {}), shadow: { ...DEFAULT_SETTINGS.shadow, ...(savedSettings?.shadow || {}) } } });
  } catch (error) { console.error("get-display:", error); return json({ error: "Gagal mengambil display." }, 500); }
};
function json(data, status = 200) { return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } }); }
