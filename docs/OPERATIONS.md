# Operations Runbook — Tama Andrea

## Arsitektur produksi

- Frontend statis: Vercel CDN.
- API: Vercel Node.js Functions (Node.js 22.x), region Tokyo (hnd1).
- Database utama: Supabase PostgreSQL, region Tokyo (ap-northeast-1).
- Admin: Supabase Auth email/password + OTP Telegram yang diverifikasi server.
- Pesan/keluhan: disimpan di Supabase, dikirim sebagai backup ke Formspree, dan dinotifikasikan ke grup Telegram.
- Pesanan: disimpan di Supabase dan notifikasi operasional dikirim ke Telegram.

## Pemeriksaan rutin

1. Periksa GitHub Actions workflow Site integrity.
2. Periksa deployment Vercel terbaru pada branch main.
3. Uji halaman beranda, halaman artikel, navigasi, dan aset statis.
4. Uji endpoint katalog yang hanya membaca data publik.
5. Periksa status Formspree/Telegram dari dashboard operasional tanpa menampilkan token atau isi pesan sensitif.
6. Periksa error Vercel dan Supabase dalam rentang waktu yang tersedia pada paket aktif.
7. Periksa bahwa fungsi tetap berada di region hnd1 dan deployment memakai Node.js 22.x.

## Akses admin

- /admin dan /admin.html bukan lagi pintu login; keduanya diarahkan ke homepage.
- Gunakan private workspace URL yang disimpan secara rahasia oleh pemilik situs. Jangan menaruh private URL atau nilai ADMIN_ROUTE_KEY di chat publik, dokumentasi publik, atau source code.
- Login tetap menggunakan akun Supabase Auth yang sudah ada, lalu Telegram OTP.
- Pastikan UUID akun admin telah terdaftar pada ADMIN_USER_IDS di environment Vercel.
- Pastikan TELEGRAM_BOT_TOKEN dan TELEGRAM_CHAT_ID menunjuk ke grup privat yang benar.
- OTP berlaku lima menit; minta kode baru bila kedaluwarsa.
- Jangan meminta atau menyalin OTP/password pelanggan atau admin ke log.
- Jangan menghapus atau membuat ulang akun admin untuk menyelesaikan masalah akses tanpa persetujuan khusus.

## Jika Formspree gagal

Supabase tetap menjadi penyimpanan utama. Periksa formspree_status dan formspree_sent_at pada website_messages, lalu periksa endpoint FORMSPREE_ENDPOINT dan dashboard Formspree. Kegagalan backup tidak boleh menghapus pesan utama.

## Jika Telegram gagal

Pesanan dan pesan utama tetap disimpan di Supabase. Periksa tabel notifications atau kolom status Telegram pada website_messages. Pastikan bot memiliki akses ke grup privat. Untuk OTP admin, pengiriman Telegram harus berhasil sebelum proses verifikasi dapat dilanjutkan.

## Perubahan database

- Buat migrasi baru yang additive dan backward-compatible.
- Terapkan migrasi ke Supabase, lalu commit file migrasi dengan timestamp yang sama ke GitHub.
- Jangan menghapus tabel atau kolom berisi data sebelum ekspor backup dan rekonsiliasi.
- Tabel operasional dan OTP harus tetap memakai RLS; jangan memberikan grant browser langsung.

## Compute dan performa

- Pertahankan arsitektur static-first dan single-region hnd1 selama database tetap di Tokyo.
- Jangan mengaktifkan CPU performance tier, multi-region, atau paket berbayar sebagai tindakan rutin.
- Jangan memperpanjang batas durasi fungsi tanpa bukti ada tugas sah yang membutuhkan waktu lebih lama.
- Periksa durasi, error, dan latensi sebelum optimasi berikutnya; jangan menganggap peningkatan resource otomatis membuat situs lebih cepat.
- Cache katalog publik harus tetap singkat. Endpoint admin, autentikasi, dan operasi tulis harus tetap no-store.

## Rilis

1. Periksa SHA branch main.
2. Jalankan GitHub Actions.
3. Periksa Preview Vercel dan verifikasi route yang berubah.
4. Periksa status deployment production setelah merge.
5. Uji API baca dan halaman publik; uji login/OTP hanya melalui admin yang berwenang.
6. Jika ada regresi, gunakan deployment Vercel terakhir yang diketahui baik; jangan menonaktifkan proteksi admin atau RLS sebagai workaround.
