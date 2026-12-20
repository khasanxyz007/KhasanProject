# Website Digital Studio

Website katalog layanan website personal dan undangan digital. Dibuat dengan HTML, CSS, dan JavaScript murni.

## Struktur
- `index.html` — halaman utama
- `style.css` — desain dan responsive layout
- `script.js` — interaksi dan pengaturan WhatsApp

## Sebelum dipublikasikan
1. Buka `script.js`.
2. Ubah `brandName` menjadi nama brand final.
3. Ubah `whatsappNumber` menjadi nomor WhatsApp aktif, format internasional tanpa `+`.
   Contoh: `6281234567890`.
4. Ubah judul, deskripsi, paket, harga, dan contoh produk di `index.html` sesuai layanan sebenarnya.
5. Uji semua tombol dan tampilan mobile.

## Deploy ke Cloudflare Pages
1. Buat repository GitHub (boleh private) dan unggah tiga file website ini ke root repository.
2. Masuk ke Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Pilih repository.
4. Framework preset: `None`.
5. Build command: kosongkan.
6. Build output directory: `/` atau root sesuai instruksi dashboard.
7. Deploy.
8. Cloudflare akan memberikan alamat `*.pages.dev`.

Alternatif: gunakan Direct Upload jika tersedia di dashboard akun. Untuk update berikutnya, unggah perubahan melalui metode deployment yang dipilih.

## Catatan
- Website ini statis dan tidak memerlukan database.
- Tombol pemesanan membuka WhatsApp dengan pesan otomatis.
- Kode frontend yang dikirim ke browser dapat dilihat pengunjung. Repository privat melindungi source repository, bukan source yang sudah dipublikasikan.
- Foto dan aset demo saat ini dibuat dengan CSS; font memerlukan koneksi internet ke Google Fonts.
