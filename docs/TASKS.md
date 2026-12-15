# Backlog implementasi

Centang setelah selesai dan lulus `docker compose --profile check run --rm check`.

## M1: Struktur & CSP
- [x] Pecah `site/index.html` menjadi HTML + `assets/css/style.css` + `assets/js/main.js`
- [x] Perilaku simulasi tidak berubah (Rp 200.000.000 × 10% → Rp 240 juta/tahun)
- [x] CSP diperketat (tanpa `unsafe-inline` bila memungkinkan) dan halaman tetap berfungsi
- DoD: tampilan identik di 360/768/1280px, terang dan gelap

## M2: Konten
- [x] Seksi FAQ (5-6 pertanyaan, tanpa klaim tak terbukti)
- [x] Seksi Paket Layanan (tanpa harga, CTA "Hubungi untuk penawaran")
- [x] Komponen Studi Kasus data-driven (`assets/data/cases.json`, tersembunyi jika kosong)
- [x] Tautan sekunder ke situs karier
- DoD: tidak ada fakta/angka baru yang tidak bersumber dari `docs/CONTENT.md`

## M3: SEO, aksesibilitas, performa
- [x] Meta lengkap, Open Graph, Twitter card, canonical
- [x] JSON-LD `ProfessionalService`, `sitemap.xml`, `robots.txt`
- [x] Skip-link, fokus terlihat, `prefers-reduced-motion`, kontras AA
- [x] Toggle bahasa ID/EN (JSON, tanpa library)
- [x] Slot foto profil dengan fallback inisial
- DoD: Lighthouse mobile ≥ 90 untuk keempat kategori (jalankan manual bila belum otomatis)

## M4: Hardening Docker & kualitas
- [x] Container non-root, read-only, `no-new-privileges`, healthcheck hijau
- [x] Smoke test diperluas (JSON-LD, anchor internal, host eksternal, ukuran halaman)
- [x] README diperbarui
- DoD: seluruh acceptance criteria di `PRD.md` §10 terpenuhi

## Backlog opsional
- [ ] Analitik privasi-friendly (nonaktif default)
- [ ] Pesan WhatsApp prefilled dari hasil simulasi

## Rebrand USAHAI
- [x] Identitas visual path-only, varian logo, favicon, dan PNG terbangun otomatis
- [x] Situs, metadata, manifest, halaman 404, serta atribusi pendiri memakai USAHAI
- [x] Docker, MIME manifest, dan smoke test disesuaikan
- DoD: logo diperiksa pada 16/32/64/512 px; build brand dan pemeriksaan Docker lulus
