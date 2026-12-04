# Tama Andrea Studio

Website resmi Tama Andrea Studio, studio independen yang berfokus pada desain grafis.

## Arsitektur

- Frontend: HTML, CSS, JavaScript statis.
- Hosting dan API: Vercel + Vercel Functions.
- Database: Supabase PostgreSQL.
- Autentikasi admin: Supabase Auth password login + OTP Telegram berumur pendek.
- Backup pesan/masukan: Supabase sebagai penyimpanan utama, Formspree sebagai salinan tambahan, Telegram sebagai notifikasi operasional.
- Migrasi database: `supabase/migrations/`.

## Struktur repositori

- Halaman publik berada di root (`*.html`), aset di `assets/`, gaya di `css/`, dan controller di `js/`.
- `api/` berisi Vercel Functions; `supabase/migrations/` berisi migrasi database.
- `docs/`, `supabase/`, dan `tests/` adalah materi internal pengembangan. `vercel.json` mengalihkan path tersebut ke beranda agar tidak tersaji sebagai halaman publik.

## Fitur aktif dalam implementasi

- Katalog layanan desain grafis dari tabel `studio_services`.
- Media library: file gambar berada di Supabase Storage; PostgreSQL menyimpan metadata dan relasi.
- Portofolio terhubung ke layanan, dapat difilter berdasarkan kategori/layanan, dan ditampilkan sebagai referensi pada halaman pemesanan.
- CMS prestasi/sertifikat serta berita/kegiatan dengan status draft, published, dan archived.
- Upload PNG/JPG/WebP dikonversi di browser ke WebP, dibatasi 8 MB per file hasil, dengan bucket publik dan privat.
- Formulir pemesanan dan pelacakan order.
- Nomor order dan referensi nota dari backend.
- Formulir ulasan pelanggan dengan status pending; hanya ulasan yang diterbitkan admin tampil di website.
- Inbox masukan website, backup Formspree, notifikasi Telegram, dan status pengiriman.
- Panel admin untuk pesanan, pelanggan, jadwal, inbox, katalog layanan, moderasi ulasan, notifikasi, audit log, dan error log.
- Rate limiting server-side, validasi input, idempotensi order, RLS, dan pengarsipan non-destruktif.

## Setup

1. Pastikan proyek Supabase yang digunakan adalah `tama-design` dengan ref `oimpglrxjgdifzmmdogz`.
2. Terapkan migrasi berdasarkan timestamp yang belum tercatat pada Supabase.
3. Atur environment variables Vercel sesuai `.env.example` dan `docs/ENVIRONMENT_VARIABLES.md`.
4. Buat akun admin di Supabase Authentication, lalu masukkan UUID akun tersebut ke `ADMIN_USER_IDS` di Vercel.
5. Pastikan bot Telegram berada di grup privat admin dan memiliki izin mengirim pesan.
6. Uji endpoint, formulir pesanan, backup Formspree, Telegram OTP, dan panel admin sebelum menganggap rilis siap.

## Pemeriksaan kualitas

Jalankan pemeriksaan dasar berikut sebelum mengusulkan perubahan:

```bash
node --check js/site.js
node --check js/admin.js
node --test tests/environment-contract.test.js
python tests/frontend_integrity.py
```

Workflow GitHub Actions menjalankan pemeriksaan frontend dan kontrak backend secara otomatis pada pull request menuju `main`.

## Keamanan

- `SUPABASE_SECRET_KEY`, token Telegram, dan password tidak boleh masuk ke browser atau Git.
- Upload media memakai token unggah bertanda tangan yang dibuat API admin dan hanya berlaku sementara.
- Bucket publik hanya untuk aset yang memang disetujui tampil pada website; bucket privat tidak diberi URL publik.
- Periksa dan samarkan nomor identitas, alamat, tanda tangan, atau data pribadi pada sertifikat sebelum memilih visibilitas publik.
- RLS dan revoke grant browser dipertahankan pada tabel metadata CMS.
- OTP admin dikirim ke grup Telegram, berlaku lima menit, dibatasi percobaannya, dan diverifikasi server-side.
- Sesi OTP admin terikat ke Supabase Auth session dan berlaku maksimal 12 jam.
- Ulasan publik dimoderasi; review pelanggan tidak otomatis diterbitkan.
- Data pelanggan hanya ditampilkan sesuai kebutuhan operasional dan tidak boleh masuk ke log/debug publik.

## Dokumentasi

- `docs/SUPABASE_SETUP.md` — database, autentikasi, dan konfigurasi.
- `docs/ENVIRONMENT_VARIABLES.md` — kontrak variabel environment.
- `docs/OPERATIONS.md` — runbook operasional.
- `docs/RELEASE_READINESS.md` — gerbang rilis dan pengujian produksi.
- Migrasi media, prestasi, dan berita: `supabase/migrations/20261123170100_studio_media_news_achievements.sql`.
