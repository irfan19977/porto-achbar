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
- `js/script.js`: navigasi mobile, animasi masuk, dan penutupan modal.
- `about.html` dan `css/about.css`: halaman About dengan biodata, cerita, timeline pendidikan/pengalaman, dan prinsip kerja.
- `js/projects-data.js`: satu sumber data untuk kartu Home, daftar Projects, proyek unggulan, dan detail modal. Tambahkan atau ubah proyek di sini.
- `projects.html`, `css/projects.css`, dan `js/projects.js`: wadah, tampilan, render kartu, filter kategori, serta modal gambar/video. Jumlah proyek dihitung otomatis dari data.
- `skills.html` dan `css/skills.css`: technical skills, pengalaman, soft skills, tools/platform, dan pendidikan, yang bisa diubah langsung di HTML.
- `css/page-hero.css`: pengaturan hero bersama untuk About, Projects, Skills, dan Contact agar proporsi dan tampilan atas tetap konsisten.
- `css/motion.css` dan `js/motion.js`: reveal perspektif 3D, tilt kartu dengan kursor, parallax hero berbasis CSS scroll timeline, dan progres baca. Efek parallax/progres memakai progressive enhancement; reduced motion menonaktifkan gerakan dan tampilan mobile menggunakan gerakan yang lebih ringan.
- `contact.html`, `css/contact.css`, dan `js/contact.js`: halaman kontak dengan hero bersama, validasi formulir, informasi kontak, Google Maps, dan ajakan kolaborasi. Formulir menyiapkan tautan `mailto:`; pengiriman dilakukan dari aplikasi email pengguna, tanpa backend. Email, nomor WhatsApp, lokasi, dan tautan Instagram/TikTok telah disesuaikan dengan data pemilik portofolio.
- `CV ACHBAR - BARU.pdf`: CV PDF yang diunduh melalui tombol Download CV di halaman About.
- `assets/`: foto, font lokal, dan ikon SVG.

### Menambahkan proyek

1. Simpan gambar atau video di folder `assets/`.
2. Buka `js/projects-data.js`, lalu tambahkan objek dengan nama unik di dalam `portfolioItems`, sebelum penutup `};`:

```js
  posterBaru: {
    title: 'Poster Promosi Baru',
    category: 'Desain Grafis / Poster',
    filter: 'design',
    image: 'assets/projek%20design/poster-baru.png',
    alt: 'Deskripsi tampilan poster',
    summary: 'Ringkasan singkat yang tampil pada kartu.',
    description: 'Penjelasan lengkap yang tampil ketika detail dibuka.',
    tags: ['Canva', 'Desain promosi'],
  },
```

3. Simpan lalu refresh browser. Kartu, filter, jumlah proyek, dan detail otomatis mengikuti data baru.

- Pilihan `filter`: `video`, `design`, atau `content`.
- Untuk video, ganti `image` dan `alt` dengan `video: 'assets/video/nama-video.mp4'`.
- Untuk streaming YouTube atau Google Drive, lihat panduan berikut.
- Urutan objek menentukan urutan kartu di halaman Projects.
- `cardTitle` opsional untuk judul kartu yang lebih pendek daripada judul detail.
- Tambahkan `home: { order: 4, title: 'JUDUL HOME', subtitle: 'KETERANGAN' }` jika proyek juga ingin ditampilkan di Home. `order` menentukan urutannya; nomor kartu otomatis.
- Untuk mengganti proyek unggulan, pindahkan properti `featured` ke proyek pilihan. Gunakan satu `featured` saja, dengan `description` dan `highlights` seperti contoh data yang tersedia.

### Video streaming YouTube / Google Drive

Upload video terlebih dahulu, lalu di `js/projects-data.js` ganti baris `video` milik proyek dengan salah satu pilihan ini:

```js
// YouTube: link watch, youtu.be, Shorts, live, atau embed.
youtube: 'https://www.youtube.com/watch?v=ID_VIDEO',

// ATAU Google Drive: link berbagi file.
gdrive: 'https://drive.google.com/file/d/ID_FILE/view',
thumbnail: 'assets/thumbnail-video.jpg', // Opsional, disarankan untuk Drive.
```

- Gunakan satu sumber: `youtube`, `gdrive`, atau `video` lokal. Link YouTube/Drive juga dikenali jika ditempel pada properti `video`.
- YouTube: pilih visibilitas **Unlisted / Tidak publik** atau **Public**, lalu izinkan penyematan video. Thumbnail diambil otomatis; properti `thumbnail` dapat menggantinya.
- Google Drive: ubah akses menjadi **Siapa saja yang memiliki link**, dengan izin melihat. Jika tidak mengisi `thumbnail`, kartu menampilkan placeholder video.
- Kartu Home, Projects, dan proyek unggulan memakai thumbnail; iframe pemutar baru dimuat ketika detail dibuka. Pemutaran berhenti ketika pop-up ditutup.
- Video Drive bisa memerlukan klik tombol play dan dapat terkena batas pemutaran dari Drive. YouTube direkomendasikan untuk streaming publik.
- Link unggahan asli belum tersedia, sehingga data video yang ada tetap menggunakan file lokal sampai Anda menggantinya.

## Aset

- Foto pengganti model: pngimg.com (`man_PNG6531.png`).
- Foto sepeda, kursi, fashion, dan laptop: Unsplash.
- Font: Bebas Neue, Barlow Condensed, DM Sans, dan Mrs Saint Delafield (Google Fonts), disimpan lokal.
- Ikon: Phosphor Icons, disimpan lokal.

Periksa ketentuan lisensi sumber foto sebelum penggunaan komersial. Semua aset yang diperlukan untuk tampilan disimpan di folder `assets`, sehingga halaman tidak memerlukan CDN saat dibuka.
