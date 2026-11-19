# W. Dwi Achbar Prastya — Portfolio

Website portofolio responsif dengan HTML, CSS, dan JavaScript murni, mengikuti referensi hitam-merah yang diberikan.

## Menjalankan

Buka `index.html` langsung di browser. Bisa juga menjalankan server lokal dari folder ini:

```sh
python3 -m http.server 8000
```

Lalu buka http://localhost:8000.

## Mengubah konten

- `index.html`: nama, deskripsi, pendidikan, keahlian, statistik, dan kontak.
- `css/style.css`: warna, layout, tipografi, dan breakpoint responsif.
- `js/script.js`: navigasi mobile, animasi masuk, dan detail proyek.
- `about.html` dan `css/about.css`: halaman About dengan biodata, cerita, timeline pendidikan/pengalaman, dan prinsip kerja.
- `projects.html`, `css/projects.css`, dan `js/projects.js`: halaman Projects dengan filter kategori, enam proyek contoh, detail modal, dan proyek unggulan. Ubah data detail di `js/projects.js`; gambar menggunakan foto ilustrasi. Video asli dan URL profil media sosial pribadi perlu ditambahkan sebelum publikasi.
- `skills.html` dan `css/skills.css`: technical skills, pengalaman, soft skills, tools/platform, dan pendidikan, yang bisa diubah langsung di HTML.
- `css/page-hero.css`: pengaturan hero bersama untuk About, Projects, Skills, dan Contact agar proporsi dan tampilan atas tetap konsisten.
- `css/motion.css` dan `js/motion.js`: reveal perspektif 3D, tilt kartu dengan kursor, parallax hero berbasis CSS scroll timeline, dan progres baca. Efek parallax/progres memakai progressive enhancement; reduced motion menonaktifkan gerakan dan tampilan mobile menggunakan gerakan yang lebih ringan.
- `contact.html`, `css/contact.css`, dan `js/contact.js`: halaman kontak dengan hero bersama, validasi formulir, informasi kontak, Google Maps, dan ajakan kolaborasi. Formulir menyiapkan tautan `mailto:`; pengiriman dilakukan dari aplikasi email pengguna, tanpa backend. Email, nomor WhatsApp, website, dan lokasi mengikuti referensi. Nomor WhatsApp serta URL media sosial perlu diganti dengan data pribadi yang benar.
- `assets/achbar-prastya-cv.txt`: CV contoh yang diunduh melalui tombol Download CV. Ganti tautannya di `about.html` jika menggunakan CV PDF pribadi.
- `assets/`: foto, font lokal, dan ikon SVG.

Kontak dan sebagian informasi proyek menggunakan contoh dari referensi; ganti dengan data pribadi sebelum dipublikasikan. Deskripsi proyek tersedia di `js/projects.js`.

## Aset

- Foto pengganti model: pngimg.com (`man_PNG6531.png`).
- Foto sepeda, kursi, fashion, dan laptop: Unsplash.
- Font: Bebas Neue, Barlow Condensed, DM Sans, dan Mrs Saint Delafield (Google Fonts), disimpan lokal.
- Ikon: Phosphor Icons, disimpan lokal.

Periksa ketentuan lisensi sumber foto sebelum penggunaan komersial. Semua aset yang diperlukan untuk tampilan disimpan di folder `assets`, sehingga halaman tidak memerlukan CDN saat dibuka.
