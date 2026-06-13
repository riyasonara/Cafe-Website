import { mkdir, createWriteStream, access } from "node:fs";
import { pipeline } from "node:stream/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const accessAsync = promisify(access);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "..", "public", "images", "photos");
const BASE = "https://images.unsplash.com/photo-";

/** [filename, unsplash-id, width, height] — IDs verified via HTTP 200 */
const IMAGES = [
  ["hero", "1495474472287-4d71bcdd2085", 1600, 1000],
  ["interior", "1554118811-1e0d58224f24", 1600, 800],
  ["lounge", "1453614512568-c4024d13c247", 1600, 800],
  ["roasting", "1497935586351-b67a49e012bf", 1600, 800],
  ["barista", "1514432324607-a09d9b4aefdd", 1600, 800],
  ["espresso", "1514432324607-a09d9b4aefdd", 800, 600],
  ["americano", "1514432324607-a09d9b4aefdd", 800, 600],
  ["cappuccino", "1572442388796-11668a67e53d", 800, 600],
  ["latte", "1504754524776-8f4f37790ca0", 800, 600],
  ["mocha", "1578314675249-a6910f80cc4e", 800, 600],
  ["iced-latte", "1517701604599-bb29b565090c", 800, 600],
  ["cold-brew", "1461023058943-07fcbe16d735", 800, 600],
  ["affogato", "1606313564200-e75d5e30476c", 800, 600],
  ["green-tea", "1576092768241-dec231879fc3", 800, 600],
  ["masala-chai", "1576092762791-dd9e2220abd1", 800, 600],
  ["earl-grey", "1597481499750-3e6b22637e12", 800, 600],
  ["croissant", "1558618666-fcd25c85cd64", 800, 600],
  ["pancakes", "1528207776546-365bb710ee93", 800, 600],
  ["avocado-toast", "1541532713592-79a0317b6b77", 800, 600],
  ["cheesecake", "1533134242443-d4fd215305ad", 800, 600],
  ["brownie", "1606313564200-e75d5e30476c", 800, 600],
  ["tiramisu", "1571877227200-a0d98ea607e9", 800, 600],
  ["club-sandwich", "1525351484163-7529414344d8", 800, 600],
  ["veggie-sandwich", "1551782450-a2132b4ba21d", 800, 600],
  ["signature-velvet", "1504754524776-8f4f37790ca0", 800, 600],
  ["signature-cold", "1541167760496-1628856ab772", 800, 600],
  ["signature-mocha", "1578314675249-a6910f80cc4e", 800, 600],
  ["signature-espresso", "1514432324607-a09d9b4aefdd", 800, 600],
  ["gallery-01", "1554118811-1e0d58224f24", 800, 1200],
  ["gallery-02", "1514432324607-a09d9b4aefdd", 800, 800],
  ["gallery-03", "1558618666-fcd25c85cd64", 800, 600],
  ["gallery-04", "1572442388796-11668a67e53d", 800, 1000],
  ["gallery-05", "1453614512568-c4024d13c247", 800, 533],
  ["gallery-06", "1541532713592-79a0317b6b77", 800, 1200],
  ["gallery-07", "1461023058943-07fcbe16d735", 800, 800],
  ["gallery-08", "1495474472287-4d71bcdd2085", 800, 533],
  ["gallery-09", "1504754524776-8f4f37790ca0", 800, 1000],
  ["gallery-10", "1571877227200-a0d98ea607e9", 800, 800],
  ["gallery-11", "1497935586351-b67a49e012bf", 800, 1200],
  ["event-latte-art", "1514432324607-a09d9b4aefdd", 600, 400],
  ["event-cupping", "1572442388796-11668a67e53d", 600, 400],
  ["event-live-music", "1453614512568-c4024d13c247", 600, 400],
  ["event-brunch", "1495474472287-4d71bcdd2085", 600, 400],
  ["blog-espresso", "1514432324607-a09d9b4aefdd", 1200, 800],
  ["blog-origin", "1514432324607-a09d9b4aefdd", 1200, 800],
  ["blog-morning", "1497935586351-b67a49e012bf", 1200, 800],
  ["blog-sustainable", "1453614512568-c4024d13c247", 1200, 800],
  ["avatar-01", "1494790108377-be9c29b29330", 400, 500],
  ["avatar-02", "1507003211169-0a1dd7228f2d", 400, 500],
  ["avatar-03", "1438761681033-6461ffad8d80", 400, 500],
  ["avatar-04", "1472099645785-5658abf4ff4e", 400, 500],
  ["avatar-05", "1517841905240-472988babdf9", 150, 150],
  ["avatar-06", "1500648767791-00dcc994a43e", 150, 150],
  ["avatar-07", "1534528741775-53994a69daeb", 150, 150],
  ["avatar-08", "1539571696357-5a69c17a67c6", 150, 150],
  ["hero-menu", "1504754524776-8f4f37790ca0", 1600, 600],
  ["hero-testimonials", "1517701604599-bb29b565090c", 1600, 600],
  ["hero-signature", "1541167760496-1628856ab772", 1600, 600],
  ["hero-blog", "1514432324607-a09d9b4aefdd", 1600, 600],
  ["hero-gallery", "1554118811-1e0d58224f24", 1600, 600],
  ["hero-contact", "1554118811-1e0d58224f24", 1600, 600],
  ["hero-faq", "1495474472287-4d71bcdd2085", 1600, 600],
  ["og-share", "1495474472287-4d71bcdd2085", 1200, 630],
];

async function download(name, id, w, h) {
  const dest = path.join(OUT_DIR, `${name}.jpg`);
  try {
    await accessAsync(dest);
    console.log(`• ${name}.jpg`);
    return;
  } catch {
    /* continue */
  }

  const url = `${BASE}${id}?w=${w}&h=${h}&fit=crop&auto=format&q=85`;
  const res = await fetch(url, { headers: { "User-Agent": "VelvetRoast/1.0" } });
  if (!res.ok) throw new Error(`Failed ${name}: ${res.status}`);
  await pipeline(res.body, createWriteStream(dest));
  console.log(`✓ ${name}.jpg`);
}

mkdir(OUT_DIR, { recursive: true }, async (err) => {
  if (err) throw err;
  for (const [name, id, w, h] of IMAGES) {
    await download(name, id, w, h);
  }
  console.log(`\nDone — ${IMAGES.length} photos in public/images/photos/`);
});
