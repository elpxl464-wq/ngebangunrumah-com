# Website MAZID KONTRAKTOR

Website jasa kontraktor rumah untuk **MAZID KONTRAKTOR** (`085888888`), dilengkapi halaman multi-rute dan **Panel Admin** untuk menambah, mengedit, menghapus, dan menandai proyek unggulan.

## Halaman yang Tersedia

- `/` dan `/jasa-kontraktor-rumah/` — Beranda (Hero, Statistik, Layanan, Keunggulan, Portofolio Unggulan, Kalkulator Konstruksi, Testimoni, Tahapan Kerja)
- `/tentang-kami/` — Profil perusahaan, visi & misi, tim, mitra material
- `/layanan-kami/` — Detail layanan Bangun Rumah, Design Arsitek, Renovasi Rumah, tahapan kerja, dan kalkulator harga
- `/portofolio/` — Daftar lengkap proyek dengan filter kategori, pencarian, dan modal detail proyek
- `/faq/` — Tanya jawab seputar survei gratis, gambar 3D, RAB, SPK, pembayaran, hingga masa garansi
- `/admin/` — **Panel Admin Proyek** (Password demo: `admin123`)

## Cara Menjalankan & Build

1. Masuk ke folder `app/`:
   ```bash
   cd app
   ```
2. Pasang dependensi:
   ```bash
   npm install
   ```
3. Build file statis ke folder `dist/`:
   ```bash
   npm run build
   ```
4. Jalankan menggunakan static web server (membuka `index.html` langsung dari disk tidak disarankan):
   ```bash
   npx serve dist
   ```
   Lalu buka alamat yang ditampilkan (misalnya `http://localhost:3000`).

## Catatan Panel Admin

- Password demo default: `admin123`
- Proyek baru yang ditambahkan (termasuk unggahan foto yang dikompres otomatis) disimpan di `localStorage` browser dan langsung tampil di halaman **Beranda** (jika dicentang sebagai *Unggulan*) serta halaman **Portofolio**.
- Tersedia tombol **Ekspor JSON**, **Impor JSON**, dan **Reset** untuk mencadangkan atau memindahkan daftar proyek antar perangkat.
- Karena website ini berjalan sebagai file statis tanpa backend server, autentikasi dan penyimpanan data proyek bersifat lokal di sisi browser. Untuk penggunaan tim multi-perangkat di internet, data proyek dapat dihubungkan ke database/API (seperti Supabase atau Firebase).
