# AGENTS.md: panduan Codex untuk USAHAI

## Konteks proyek
Landing page **USAHAI** (dibaca "Usaha AI"), konsultasi optimasi bisnis yang didirikan oleh Arif Rudiyanto. Situs satu halaman berbahasa Indonesia, statis di Nginx dalam Docker. Sumber kebenaran: `PRD.md`. Daftar tugas: `docs/TASKS.md`. Inventaris konten: `docs/CONTENT.md`.

## Struktur
- `site/`: seluruh isi situs (HTML/CSS/JS vanilla). `site/index.html` adalah baseline yang sudah berjalan.
- `nginx.conf`, `Dockerfile`, `docker-compose.yml`: runtime.
- `tools/`: lint (htmlhint) dan `smoke-test.mjs`.

## Perintah (jalankan semuanya di Docker, jangan install tool di host)
- Bangun & jalankan: `docker compose up -d --build` → http://localhost:8080
- Mode dev (tanpa rebuild): `docker compose --profile dev up dev` → http://localhost:8081
- Cek kualitas: `docker compose --profile check run --rm check`
- Health: `curl -fs http://localhost:8080/healthz`

## Aturan wajib
1. Bahasa konten: Indonesia. Atribut `lang="id"`.
2. **Dilarang mengarang** testimoni, logo klien, angka hasil, atau nama perusahaan. Klaim "hemat minimal 10%" selalu berupa *target setelah audit baseline*. Konten yang butuh data dari pemilik ditandai di `docs/CONTENT.md`, jangan ditulis sebagai fakta.
3. Tanpa framework/bundler/dependensi runtime baru tanpa persetujuan. Vanilla HTML/CSS/JS.
4. Hanya host eksternal yang diizinkan: Google Fonts. Tidak ada CDN script, tidak ada pelacak.
5. Aksesibilitas WCAG 2.1 AA: semantik HTML, fokus terlihat, kontras, `prefers-reduced-motion`, alt text.
6. Tema terang/gelap lewat CSS variables dan `prefers-color-scheme`.
7. Jangan menghapus atau melemahkan header keamanan di `nginx.conf`; boleh diperketat.
8. Container produksi harus tetap non-root, read-only, dan lolos healthcheck.
9. Data kontak yang boleh dipakai: arif.rudiyanto@live.com, +62 811-1333-030 (wa.me/628111333030), linkedin.com/in/arudiyanto, Malang, East Java.
10. Perubahan kecil dan terfokus; satu commit per milestone (Conventional Commits, mis. `feat: ...`). Jangan `git push`.

## Definition of done (setiap milestone)
- `docker compose up -d --build` sukses dan `/healthz` mengembalikan `ok`.
- `docker compose --profile check run --rm check` lulus.
- Tampilan dicek di 360px, 768px, 1280px, terang dan gelap.
- `docs/TASKS.md` diperbarui (centang tugas selesai) dan ringkasan perubahan ditulis di akhir jawaban.
