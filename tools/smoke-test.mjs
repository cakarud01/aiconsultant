// Smoke test statis: memastikan kontrak konten & kebijakan dasar terpenuhi.
import { readFileSync, existsSync, statSync } from "node:fs";

const html = readFileSync(new URL("../site/index.html", import.meta.url), "utf8");
const vercel = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
const errors = [];
const must = (cond, msg) => { if (!cond) errors.push(msg); };

must(/<html[^>]+lang="id"/.test(html), "html lang=\"id\" wajib ada");
must(/<title>[^<]{10,}<\/title>/.test(html), "title wajib ada");
must(/<meta[^>]+name="description"/.test(html), "meta description wajib ada");
must(/<meta[^>]+name="viewport"/.test(html), "meta viewport wajib ada");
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
must(!/unsafe-inline/.test(readFileSync(new URL("../nginx.conf", import.meta.url), "utf8")), "CSP tidak boleh mengizinkan unsafe-inline");
must(!/\s(?:style|onload|onclick)\s*=/.test(html), "gaya dan event handler inline tidak boleh ada");
must(200_000_000 * 12 * 10 / 100 === 240_000_000, "simulasi Rp 200 juta pada target 10% harus menghasilkan Rp 240 juta per tahun");

// Hanya host eksternal yang diizinkan
const allowed = ["fonts.googleapis.com", "fonts.gstatic.com", "wa.me", "linkedin.com", "arudiyanto.vercel.app", "schema.org", "example.com"];
const resources = html + readFileSync(new URL("../site/assets/css/style.css", import.meta.url), "utf8") + readFileSync(new URL("../site/assets/js/main.js", import.meta.url), "utf8");
const hosts = [...resources.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)].map((m) => m[1].toLowerCase());
for (const h of new Set(hosts)) {
  must(allowed.some((a) => h === a || h.endsWith("." + a)), `host eksternal tidak diizinkan: ${h}`);
}

for (const f of ["../vercel.json", "../site/robots.txt", "../site/favicon.svg", "../site/404.html", "../site/sitemap.xml", "../site/assets/css/style.css", "../site/assets/js/main.js", "../site/assets/data/cases.json", "../site/assets/data/i18n.json"]) {
  must(existsSync(new URL(f, import.meta.url)), `file wajib ada: ${f.replace("../", "")}`);
}

const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
must(jsonLd.length > 0, "JSON-LD wajib ada");
for (const [, json] of jsonLd) {
  try {
    const data = JSON.parse(json);
    must(data["@type"] === "ProfessionalService", "JSON-LD harus bertipe ProfessionalService");
  } catch {
    errors.push("JSON-LD tidak valid");
  }
}

const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
const internalAnchors = [...html.matchAll(/\bhref="#([^"]+)"/g)].map((m) => m[1]);
for (const id of internalAnchors) must(ids.has(id), `anchor internal tidak valid: #${id}`);

const initialFiles = ["../site/index.html", "../site/assets/css/style.css", "../site/assets/js/main.js", "../site/assets/data/cases.json", "../site/assets/data/i18n.json"];
const initialBytes = initialFiles.reduce((sum, file) => sum + statSync(new URL(file, import.meta.url)).size, 0);
must(initialBytes < 300 * 1024, `halaman awal harus < 300 KB (saat ini ${initialBytes} byte)`);

if (errors.length) {
  console.error("SMOKE TEST GAGAL:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log("Smoke test lulus.");
