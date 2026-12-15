# USAHAI | Usaha lebih hemat, digerakkan AI.

Situs statis satu halaman untuk USAHAI, didirikan oleh Arif Rudiyanto. Disajikan Nginx non-root di Docker.

## Mulai cepat
```bash
cp .env.example .env
docker compose up -d --build     # http://localhost:8080
curl -fs http://localhost:8080/healthz
```

## Perintah
| Tujuan | Perintah |
|---|---|
| Produksi lokal | `make up` / `make down` |
| Dev (edit lalu refresh) | `make dev` → http://localhost:8081 |
| Lint + smoke test | `make check` |
| Codex di dalam Docker | `make codex` lalu jalankan `codex` |
| Bangun logo dan ikon | `docker compose --profile brand run --rm brand` |
| Log | `make logs` |

## Dokumen
- `PRD.md`: kebutuhan produk
- `AGENTS.md`: aturan untuk Codex
- `docs/BRAND.md`: panduan nama, logo, warna, dan pemakaian merek
- `CODEX_PROMPT.md`: prompt siap tempel
- `docs/TASKS.md`: backlog per milestone
- `docs/CONTENT.md`: inventaris konten dan input yang masih dibutuhkan

## Konfigurasi sebelum publikasi
- Ganti `https://example.com/` pada konstanta `SITE_URL` di `site/assets/js/main.js`, canonical/OG dan JSON-LD di `site/index.html`, serta `site/sitemap.xml` dan `site/robots.txt` setelah domain dipastikan.
- Foto opsional: letakkan `arif-rudiyanto.jpeg` di `site/assets/`; bila belum ada, halaman menampilkan inisial AR.
- Data studi kasus hanya ditampilkan jika `site/assets/data/cases.json` berisi data dengan `izin_publikasi: true`.
- Konten bahasa Inggris disimpan di `site/assets/data/i18n.json` dan dipilih lewat tombol EN.

## Deploy ke Vercel
- Impor repository ini sebagai proyek baru di Vercel.
- Biarkan **Root Directory** di root repository. `vercel.json` mengatur `site/` sebagai **Output Directory**; jangan set `site/` sebagai Root Directory.
- Pilih preset **Other** jika Vercel meminta framework. Tidak ada build command atau dependency install yang diperlukan untuk situs statis ini.
- Header keamanan yang sebelumnya hanya diatur Nginx juga didefinisikan di `vercel.json`.
- Setelah deploy, URL `/` menyajikan situs dan `/404.html` menjadi halaman 404. `/healthz` adalah pemeriksaan lokal Docker, bukan endpoint Vercel.
- Ganti domain placeholder pada canonical, Open Graph, JSON-LD, sitemap, dan robots setelah domain Vercel atau domain khusus ditetapkan.

## Verifikasi Docker
```bash
docker compose up -d --build
curl -fs http://localhost:8080/healthz
docker compose --profile check run --rm check
```

## Struktur
```
site/            isi situs
site/assets/brand/ logo dan ikon USAHAI (SVG sumber, PNG dihasilkan Docker)
nginx.conf       konfigurasi Nginx + header keamanan
Dockerfile       image produksi (nginx-unprivileged)
docker-compose.yml  profil: (default) web, dev, check, codex
tools/           htmlhint, smoke test, Dockerfile Codex
```
# aiconsultant
