# Prompt untuk Codex

Tempel isi blok di bawah ini ke Codex (di root repo ini). Cara menjalankan Codex di dalam Docker:

```bash
cp .env.example .env          # isi OPENAI_API_KEY, atau login lewat `codex` di dalam kontainer
docker compose --profile codex run --rm codex
# di dalam kontainer:
codex                         # mode interaktif, lalu tempel prompt
# atau non-interaktif: codex exec "$(sed -n '/^---PROMPT---$/,/^---END---$/p' CODEX_PROMPT.md | sed '1d;$d')"
```

Cek opsi terbaru dengan `codex --help` karena flag dapat berubah antar versi.

---PROMPT---
Kamu adalah senior front-end engineer sekaligus DevOps. Kerjakan proyek ini di repo saat ini.

## Langkah 0: baca dulu
Baca berurutan: `AGENTS.md`, `PRD.md`, `docs/TASKS.md`, `docs/CONTENT.md`, lalu `site/index.html` (baseline yang sudah jalan). Patuhi semua aturan di `AGENTS.md`, terutama: jangan mengarang testimoni/angka hasil/logo klien, klaim 10% hanya sebagai target setelah audit baseline, tanpa framework baru, dan semua perintah dijalankan lewat Docker.

## Tujuan
Menyelesaikan landing page "AI Business Consultant" milik Arif Rudiyanto sesuai PRD: situs statis berbahasa Indonesia yang meyakinkan pemilik bisnis/COO untuk memesan audit awal, berjalan di Docker (Nginx non-root).

## Pekerjaan (kerjakan berurutan, satu commit per milestone)
1. **M1 Struktur & CSP:** pecah `site/index.html` menjadi `index.html` + `assets/css/style.css` + `assets/js/main.js` (simulasi hemat). Pertahankan tampilan dan perilaku. Ketatkan CSP di `nginx.conf` (hapus `'unsafe-inline'` untuk script dan style bila memungkinkan).
2. **M2 Konten:** tambahkan seksi FAQ dan seksi Paket Layanan (tanpa harga; CTA "Hubungi untuk penawaran"). Siapkan komponen Studi Kasus yang **hanya tampil jika datanya ada** (data di `site/assets/data/cases.json`, awalnya kosong). Perbaiki copywriting agar singkat, konkret, dan bebas klaim tak terbukti. Tambahkan tautan sekunder ke https://arudiyanto.vercel.app/ ("Profil karier").
3. **M3 SEO, a11y, performa:** meta lengkap (canonical placeholder via variabel yang mudah diganti, Open Graph, Twitter card), JSON-LD `ProfessionalService`, `sitemap.xml`, skip-link, fokus terlihat, `prefers-reduced-motion`, kontras AA, toggle bahasa ID/EN tanpa library (konten EN di `assets/data/i18n.json`). Slot foto profil di `site/assets/` dengan fallback inisial "AR" jika file belum ada (jangan mengunduh gambar dari internet).
4. **M4 Hardening Docker:** pastikan container non-root, read-only, healthcheck hijau; perluas `tools/smoke-test.mjs` (cek JSON-LD valid, tidak ada host eksternal terlarang, semua anchor internal valid, ukuran halaman awal < 300 KB di luar foto); tambahkan target `make` bila perlu; perbarui `README.md`.

## Verifikasi (wajib sebelum selesai tiap milestone)
```bash
docker compose up -d --build && curl -fs http://localhost:8080/healthz
docker compose --profile check run --rm check
```
Perbaiki semua error sebelum lanjut. Jika sebuah perintah tidak bisa dijalankan di lingkunganmu, katakan dengan jelas dan jangan mengklaim sudah lulus.

## Batasan
- Jangan `git push`, jangan mengubah `PRD.md` kecuali memperbaiki typo, jangan menambah dependensi runtime.
- Jika butuh keputusan pemilik (domain, harga, studi kasus, foto), jangan menebak: tinggalkan placeholder yang aman dan catat di `docs/CONTENT.md`.

## Format laporan akhir
Ringkas per milestone: file yang diubah, hasil perintah verifikasi, daftar hal yang menunggu input pemilik, dan saran langkah berikutnya.
---END---
