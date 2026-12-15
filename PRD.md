# PRD: USAHAI — Usaha lebih hemat, digerakkan AI

Versi 1.0 · Desember 2026 · Status: siap implementasi

## 1. Ringkasan
Landing page satu halaman untuk **USAHAI**, konsultan optimasi bisnis berbasis AI, otomasi, dan ERP (Odoo), didirikan oleh Arif Rudiyanto. Tagline: **Usaha lebih hemat, digerakkan AI.** Target penghematan operasional minimal 10% dinilai dari baseline yang disepakati setelah audit. Gaya dan struktur mengacu ke https://arudiyanto.vercel.app/ (satu halaman, anchor navigation, bahasa Indonesia). Situs berjalan sepenuhnya di Docker.

## 2. Latar belakang dan masalah
- Situs saat ini memposisikan Arif sebagai Product/ERP/AI profesional (cocok untuk rekrutmen), belum untuk menjual jasa konsultasi ke pemilik bisnis.
- Calon klien perlu melihat dengan cepat: masalah apa yang diselesaikan, bagaimana prosesnya, bukti pengalaman, dan cara memulai.

## 3. Tujuan dan non-tujuan
**Tujuan**
1. Menghasilkan permintaan konsultasi/audit awal (klik Email, WhatsApp, LinkedIn).
2. Membangun kredibilitas lewat pengalaman nyata (ERP, otomasi, integrasi, fintech).
3. Memberi alat bantu ringan (simulasi hemat) yang membuat pengunjung terlibat.
4. Dapat dijalankan, diuji, dan dideploy lewat Docker dengan satu perintah.

**Non-tujuan (v1)**
- Backend, database, login, CMS, atau blog.
- Form kontak yang menyimpan data (cukup mailto/WhatsApp/LinkedIn).
- Pembayaran atau booking otomatis.

## 4. Target audiens
| Persona | Kebutuhan |
|---|---|
| Owner/Direktur UKM-menengah (manufaktur, distribusi, ISP, retail) | Biaya operasional naik, proses manual, tidak tahu mulai dari mana |
| COO / Operations Manager | Visibilitas proses, otomasi, integrasi sistem |
| Founder startup/SaaS | Efisiensi tim, otomasi AI yang realistis |

## 5. Value proposition
"USAHAI — Usaha lebih hemat, digerakkan AI." Target penghematan operasional minimal 10% diukur dari **baseline yang disepakati setelah audit**, bukan asumsi.

**Aturan klaim (wajib):** angka 10% selalu dibingkai sebagai *target/komitmen proses*, bukan hasil historis, kecuali ada bukti tertulis (studi kasus dengan data). Dilarang mengarang testimoni, logo klien, atau angka hasil.

## 6. Ruang lingkup v1
**Must have**
- FR-01 Hero: headline, subheadline, dua CTA (konsultasi, hitung potensi hemat), tiga statistik ringkas.
- FR-02 Layanan (5 kartu): audit proses dan biaya, otomasi dan AI workflow, ERP dan integrasi, analitik dan dashboard, adopsi dan pelatihan.
- FR-03 Proses kerja 4 tahap: Discovery, Diagnosis, Implementasi, Ukur dan kunci.
- FR-04 Simulasi hemat: input biaya operasional bulanan (format Rupiah), slider 10-25%, hasil per tahun dan per bulan, disclaimer.
- FR-05 Pengalaman relevan (5 baris) berdasarkan portofolio nyata.
- FR-06 Kontak: Email, WhatsApp, LinkedIn.
- FR-07 Navigasi sticky, anchor smooth scroll, responsif 360px sampai desktop.
- FR-08 Tema terang/gelap otomatis (prefers-color-scheme).

**Should have**
- FR-09 Foto profil dan Open Graph image.
- FR-10 Seksi FAQ (5-6 pertanyaan) dan seksi paket layanan (placeholder harga bisa dikosongkan: "Hubungi untuk penawaran").
- FR-11 Studi kasus (template siap diisi; tampil hanya jika ada data nyata).
- FR-12 Toggle bahasa ID/EN.
- FR-13 SEO: title, description, canonical, JSON-LD `ProfessionalService`, robots.txt, sitemap.xml.

**Could have**
- FR-14 Analitik privasi-friendly (Plausible/Umami), nonaktif secara default.
- FR-15 Pesan WhatsApp prefilled berisi ringkasan hasil simulasi.

## 7. Kebutuhan non-fungsional
- **Performa:** Lighthouse mobile ≥ 90 (Performance, Accessibility, Best Practices, SEO); total transfer awal < 300 KB (di luar foto).
- **Aksesibilitas:** WCAG 2.1 AA (kontras, fokus keyboard, label form, `prefers-reduced-motion`).
- **Keamanan:** header keamanan di Nginx, container non-root, filesystem read-only, tanpa secret di repo.
- **Privasi:** tanpa cookie dan tanpa pelacak pihak ketiga secara default.
- **Dependensi:** tanpa framework untuk v1 (HTML/CSS/JS vanilla). Satu-satunya host eksternal yang diizinkan: Google Fonts.
- **Bahasa:** Indonesia formal-ramah; istilah teknis (ERP, workflow, baseline) boleh Inggris.

## 8. Arsitektur dan Docker
- Situs statis di `site/`, disajikan oleh `nginxinc/nginx-unprivileged` (port 8080).
- `docker compose up -d --build` menjalankan produksi lokal di http://localhost:8080.
- Profil `dev`: mount `site/` langsung (edit lalu refresh, tanpa rebuild) di port 8081.
- Profil `check`: kontainer Node menjalankan htmlhint dan smoke test.
- Profil `codex`: kontainer berisi Codex CLI untuk bekerja di dalam sandbox Docker.
- Healthcheck `/healthz`.

## 9. Metrik keberhasilan
Ditetapkan setelah 30 hari data baseline (tidak ada target angka yang diasumsikan):
- Klik CTA kontak per kunjungan
- Interaksi simulasi per kunjungan
- Kedalaman scroll sampai seksi Kontak
- Jumlah percakapan konsultasi yang masuk

## 10. Acceptance criteria
- [ ] `docker compose up -d --build` sukses; `curl -fs localhost:8080/healthz` mengembalikan `ok`.
- [ ] `docker compose --profile check run --rm check` lulus tanpa error.
- [ ] Semua seksi FR-01 sampai FR-08 tampil benar di 360px, 768px, 1280px, mode terang dan gelap.
- [ ] Simulasi menghitung benar (Rp 200.000.000 × 10% × 12 = Rp 240 juta/tahun).
- [ ] Tidak ada klaim hasil, testimoni, atau logo klien yang tidak diberikan pemilik.
- [ ] Tidak ada request jaringan selain situs sendiri dan Google Fonts.
- [ ] Container berjalan sebagai non-root dengan root filesystem read-only.

## 11. Milestone
Lihat `docs/TASKS.md` (M1 struktur, M2 konten, M3 SEO/a11y/performa, M4 hardening Docker).

## 12. Risiko
| Risiko | Mitigasi |
|---|---|
| Klaim 10% dianggap menjanjikan hasil | Bingkai sebagai target setelah audit baseline; disclaimer di simulasi dan footer |
| Belum ada studi kasus berangka | Gunakan pengalaman berbasis cakupan (jumlah alur kerja), siapkan template studi kasus |
| Positioning ganda (karier vs konsultan) | Halaman ini khusus jasa; tautkan ke situs karier sebagai tautan sekunder |

## 13. Pertanyaan terbuka (diisi pemilik)
1. Domain final dan nama brand jasa (pribadi atau nama usaha)?
2. Ada studi kasus dengan angka hasil yang boleh dipublikasikan?
3. Model harga (paket/retainer/proyek) dan apakah ditampilkan?
4. Industri target prioritas (manufaktur, ISP, distribusi, lainnya)?
5. Foto profil dan logo yang akan dipakai.
