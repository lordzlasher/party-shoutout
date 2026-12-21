import { getStore } from "@netlify/blobs";
const store = getStore("party-shoutout");
const hex = value => typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value);
export default async (request) => {
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const s = await request.json();
    const fonts = ["Arial", "Anton", "Bebas Neue", "Montserrat", "Oswald", "Poppins"];
    if (!hex(s.backgroundColor) || !hex(s.textColor) || !fonts.includes(s.fontFamily)) return json({ error: "Pengaturan warna atau font tidak valid." }, 400);
    const num = (v, min, max) => Number.isFinite(Number(v)) && Number(v) >= min && Number(v) <= max;
    if (!num(s.messageFontSize,32,180) || !num(s.nameFontSize,18,90) || !s.shadow || typeof s.shadow.enabled !== "boolean" || !num(s.shadow.blur,0,40) || !num(s.shadow.opacity,0,100) || !num(s.shadow.distance,0,20) || !num(s.shadow.angle,0,360) || !["none","uppercase","lowercase","capitalize"].includes(s.textCase)) return json({ error: "Nilai pengaturan berada di luar batas." }, 400);
    const settings = { backgroundColor:s.backgroundColor, textColor:s.textColor, fontFamily:s.fontFamily, messageFontSize:Number(s.messageFontSize), nameFontSize:Number(s.nameFontSize), textCase:s.textCase, shadow:{ enabled:s.shadow.enabled, blur:Number(s.shadow.blur), opacity:Number(s.shadow.opacity), distance:Number(s.shadow.distance), angle:Number(s.shadow.angle) } };
    await store.setJSON("display-settings.json", settings);
    return json({ success:true, settings });
  } catch (error) { console.error("update-display-settings:",error); return json({ error:"Gagal menyimpan pengaturan display." },500); }
};
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}})}
