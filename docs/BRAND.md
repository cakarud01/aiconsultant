# Panduan Merek: USAHAI

## Nama
**USAHAI** dibaca "Usaha AI": usaha (bisnis) yang digerakkan AI. Ditulis kapital penuh di logo dan judul; di kalimat boleh "USAHAI". Penulisan "Usahai" atau "UsahAI" tidak dipakai.

## Posisi
Konsultan optimasi bisnis berbasis AI dan sistem (otomasi, ERP/Odoo, analitik) yang menargetkan penghematan operasional **minimal 10%**, diukur dari baseline yang disepakati. Didirikan dan dipimpin oleh Arif Rudiyanto ("oleh Arif Rudiyanto" tampil sebagai penanda kredibilitas, bukan brand utama).

## Tagline
- Utama: **Usaha lebih hemat, digerakkan AI.**
- Alternatif: "Efisiensi operasional, dengan AI yang bekerja." · "Hemat biaya, tumbuh lebih cepat."

## Suara dan nada
Jelas, konkret, tenang. Hindari hype ("revolusioner", "ajaib"). Setiap janji berupa target dan proses, bukan jaminan hasil.

## Konsep logo
Huruf **U** tebal dengan ujung membulat (usaha yang kokoh dan ramah) dengan **percikan empat arah** di ujung lengan kanan (AI/insight). Wordmark **USAH** gelap + **AI** aksen teal agar pembacaan "Usaha AI" langsung terlihat.

## Warna
| Token | Hex | Pakai untuk |
|---|---|---|
| `--brand-ink` | `#0E2B27` | Latar tile logo, hero gelap |
| `--brand-teal` | `#0F766E` | Aksen utama di latar terang, tombol |
| `--brand-mint` | `#7FE3D4` | Aksen di latar gelap, huruf U |
| `--brand-spark` | `#F5B83D` | Percikan AI (hanya aksen kecil, maks. 5% area) |
| `--brand-text` | `#14201C` | Teks di latar terang |
| `--brand-paper` | `#F7F6F2` | Latar terang |

Kontras teks harus lolos WCAG AA. Amber tidak untuk teks kecil di latar terang.

## Tipografi
- Wordmark: sans geometris tebal (Inter 700 sebagai acuan; versi final dikonversi ke outline).
- Judul situs: Fraunces (serif). Isi: Inter.

## Aturan pakai logo
- Ruang bebas minimum = tinggi percikan di semua sisi.
- Ukuran minimum: mark 16 px, logo horizontal 96 px lebar.
- Latar terang → `usahai-logo.svg`; latar gelap → `usahai-logo-dark.svg`; ikon/favicon → `usahai-mark.svg`.
- Jangan: memutar, meregangkan, mengganti warna di luar palet, memberi bayangan/gradien, menaruh di atas foto ramai.

## Berkas
Semua glyph wordmark dibuat sebagai geometri `<path>` SVG, bukan teks yang bergantung pada font terpasang. Percikan memiliki empat ujung simetris; lebar U dan ketebalan garisnya diselaraskan dengan bobot huruf.

| Berkas | Pemakaian | Latar |
|---|---|---|
| `usahai-mark.svg` | Ikon mandiri | Tile ink |
| `usahai-logo.svg` | Logo horizontal utama | Terang/transparan |
| `usahai-logo-dark.svg` | Logo horizontal | Gelap/transparan |
| `usahai-logo-stacked.svg` | Komposisi vertikal | Terang/transparan |
| `usahai-logo-mono-dark.svg` | Satu warna ink | Terang |
| `usahai-logo-mono-light.svg` | Satu warna paper | Gelap |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Ikon browser/perangkat | Tile ink |
| `og-image.svg`, `og-image.png` | Kartu berbagi sosial | Ink berpola |

`docker compose --profile brand run --rm brand` membangun ulang PNG dari SVG sumber. Jangan mengedit PNG keluaran secara manual. Ukuran OG tetap 1200×630 px.
