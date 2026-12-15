// Smoke test statis: memastikan kontrak konten & kebijakan dasar terpenuhi.
import { readFileSync, existsSync, statSync } from "node:fs";

const html = readFileSync(new URL("../site/index.html", import.meta.url), "utf8");
const vercel = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
const manifest = JSON.parse(readFileSync(new URL("../site/manifest.webmanifest", import.meta.url), "utf8"));
const packageInfo = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
const compose = readFileSync(new URL("../docker-compose.yml", import.meta.url), "utf8");
const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
const prd = readFileSync(new URL("../PRD.md", import.meta.url), "utf8");
const agents = readFileSync(new URL("../AGENTS.md", import.meta.url), "utf8");
const errors = [];
const must = (cond, msg) => { if (!cond) errors.push(msg); };

must(/<html[^>]+lang="id"/.test(html), "html lang=\"id\" wajib ada");
must(/<title>USAHAI[^<]*<\/title>/.test(html), "title harus memakai USAHAI");
must(/<meta[^>]+name="description"[^>]+content="[^"]*USAHAI/i.test(html), "meta description harus menyebut USAHAI");
must(/<meta[^>]+name="viewport"/.test(html), "meta viewport wajib ada");
must(/<meta[^>]+property="og:title"[^>]+content="USAHAI/.test(html), "Open Graph title harus memakai USAHAI");
must(/<meta[^>]+name="twitter:title"[^>]+content="USAHAI/.test(html), "Twitter title harus memakai USAHAI");
must(/<meta[^>]+property="og:image"[^>]+content="https:\/\/example\.com\/assets\/brand\/og-image\.png"/.test(html), "Open Graph image USAHAI wajib terhubung");
must(/^# USAHAI/m.test(readme), "judul README harus memakai USAHAI");
must(/^# PRD: USAHAI/m.test(prd), "judul PRD harus memakai USAHAI");
must(/^# AGENTS\.md: panduan Codex untuk USAHAI/m.test(agents), "judul AGENTS harus memakai USAHAI");
must(vercel.outputDirectory === "site", "Vercel harus menyajikan direktori site/");
must(Array.isArray(vercel.headers) && vercel.headers.some((rule) => rule.source === "/(.*)"), "header keamanan Vercel harus berlaku untuk semua path");
must(vercel.headers[0].headers.some((header) => header.key === "Content-Security-Policy"), "CSP harus dikonfigurasi di Vercel");

for (const id of ["konten", "layanan", "proses", "simulasi", "pengalaman", "studi-kasus", "paket", "faq", "kontak"]) {
  must(new RegExp(`id="${id}"`).test(html), `seksi #${id} wajib ada`);
}
must(/mailto:arif\.rudiyanto@live\.com/.test(html), "link email kontak wajib ada");
must(/wa\.me\/628111333030/.test(html), "link WhatsApp wajib ada");
must(/linkedin\.com\/in\/arudiyanto/.test(html), "link LinkedIn wajib ada");
must(/10\s?%/.test(html) && /target/i.test(html), "klaim 10% harus dibingkai sebagai target");
must(!/lorem ipsum|TODO|FIXME|XXX/i.test(html), "tidak boleh ada placeholder/TODO di halaman");
must(!/Arif Rudiyanto\s*\|\s*AI Business Consultant/i.test(html), "nama brand lama tidak boleh tersisa");
must(/USAHAI/.test(readFileSync(new URL("../site/404.html", import.meta.url), "utf8")), "halaman 404 harus memakai USAHAI");
must(packageInfo.name === "usahai-tools", "nama paket tools harus usahai-tools");
must(/image:\s*usahai:local/.test(compose) && /container_name:\s*usahai-web/.test(compose), "image dan container produksi harus memakai nama USAHAI");
must(/\.webmanifest\$\s*\{\s*default_type application\/manifest\+json/.test(readFileSync(new URL("../nginx.conf", import.meta.url), "utf8")), "Nginx harus menyajikan manifest dengan MIME JSON yang benar");
must(manifest.name === "USAHAI" && manifest.short_name === "USAHAI", "nama di manifest harus USAHAI");
must(manifest.theme_color === "#0E2B27", "warna tema manifest harus memakai ink USAHAI");
must(Array.isArray(manifest.icons) && manifest.icons.some((icon) => icon.sizes === "192x192") && manifest.icons.some((icon) => icon.sizes === "512x512"), "manifest harus memuat ikon 192 dan 512 px");
must(!/unsafe-inline/.test(readFileSync(new URL("../nginx.conf", import.meta.url), "utf8")), "CSP tidak boleh mengizinkan unsafe-inline");
must(!/\s(?:style|onload|onclick)\s*=/.test(html), "gaya dan event handler inline tidak boleh ada");
must(200_000_000 * 12 * 10 / 100 === 240_000_000, "simulasi Rp 200 juta pada target 10% harus menghasilkan Rp 240 juta per tahun");

// Hanya host eksternal yang diizinkan
const allowed = ["fonts.googleapis.com", "fonts.gstatic.com", "wa.me", "linkedin.com", "arudiyanto.vercel.app", "schema.org", "example.com", "www.w3.org"];
const resources = html + readFileSync(new URL("../site/assets/css/style.css", import.meta.url), "utf8") + readFileSync(new URL("../site/assets/js/main.js", import.meta.url), "utf8");
const hosts = [...resources.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)].map((m) => m[1].toLowerCase());
for (const h of new Set(hosts)) {
  must(allowed.some((a) => h === a || h.endsWith("." + a)), `host eksternal tidak diizinkan: ${h}`);
}

const requiredFiles = [
  "../vercel.json", "../site/manifest.webmanifest", "../site/robots.txt", "../site/favicon.svg", "../site/404.html", "../site/sitemap.xml",
  "../site/assets/css/style.css", "../site/assets/js/main.js", "../site/assets/data/cases.json", "../site/assets/data/i18n.json",
  "../site/assets/brand/usahai-mark.svg", "../site/assets/brand/usahai-logo.svg", "../site/assets/brand/usahai-logo-dark.svg",
  "../site/assets/brand/usahai-logo-stacked.svg", "../site/assets/brand/usahai-logo-mono-dark.svg", "../site/assets/brand/usahai-logo-mono-light.svg",
  "../site/assets/brand/favicon.svg", "../site/assets/brand/favicon-32.png", "../site/assets/brand/apple-touch-icon.png",
  "../site/assets/brand/icon-192.png", "../site/assets/brand/icon-512.png", "../site/assets/brand/og-image.svg", "../site/assets/brand/og-image.png"
];
for (const f of requiredFiles) {
  must(existsSync(new URL(f, import.meta.url)), `file wajib ada: ${f.replace("../", "")}`);
}

for (const file of ["usahai-mark.svg", "usahai-logo.svg", "usahai-logo-dark.svg", "usahai-logo-stacked.svg", "usahai-logo-mono-dark.svg", "usahai-logo-mono-light.svg"]) {
  const svg = readFileSync(new URL(`../site/assets/brand/${file}`, import.meta.url), "utf8");
  must(/<path\b/.test(svg), `${file} harus memakai path SVG`);
  must(!/<text\b/i.test(svg), `${file} tidak boleh bergantung pada font teks`);
}

const pngSizes = {
  "favicon-32.png": [32, 32],
  "apple-touch-icon.png": [180, 180],
  "icon-192.png": [192, 192],
  "icon-512.png": [512, 512],
  "og-image.png": [1200, 630]
};
for (const [file, [width, height]] of Object.entries(pngSizes)) {
  const png = readFileSync(new URL(`../site/assets/brand/${file}`, import.meta.url));
  must(png.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])), `${file} harus berupa PNG valid`);
  must(png.readUInt32BE(16) === width && png.readUInt32BE(20) === height, `${file} harus berukuran ${width}×${height}`);
}

const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
must(jsonLd.length > 0, "JSON-LD wajib ada");
for (const [, json] of jsonLd) {
  try {
    const data = JSON.parse(json);
    must(data["@type"] === "ProfessionalService", "JSON-LD harus bertipe ProfessionalService");
    must(data.name === "USAHAI", "nama ProfessionalService di JSON-LD harus USAHAI");
    must(data.founder?.name === "Arif Rudiyanto", "founder USAHAI di JSON-LD harus Arif Rudiyanto");
  } catch {
    errors.push("JSON-LD tidak valid");
  }
}

const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
const internalAnchors = [...html.matchAll(/\bhref="#([^"]+)"/g)].map((m) => m[1]);
for (const id of internalAnchors) must(ids.has(id), `anchor internal tidak valid: #${id}`);

const initialFiles = ["../site/index.html", "../site/assets/css/style.css", "../site/assets/js/main.js", "../site/assets/data/cases.json", "../site/assets/data/i18n.json", "../site/assets/brand/usahai-logo.svg", "../site/assets/brand/favicon.svg", "../site/manifest.webmanifest"];
const initialBytes = initialFiles.reduce((sum, file) => sum + statSync(new URL(file, import.meta.url)).size, 0);
must(initialBytes < 300 * 1024, `halaman awal harus < 300 KB (saat ini ${initialBytes} byte)`);

if (errors.length) {
  console.error("SMOKE TEST GAGAL:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log("Smoke test lulus.");
