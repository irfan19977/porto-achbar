// Tambahkan objek baru ke daftar ini untuk menampilkan kartu di halaman Projects.
// filter: 'video', 'design', atau 'content'. Gunakan youtube, gdrive, video, ATAU image.
// YouTube: youtube: 'https://www.youtube.com/watch?v=ID_VIDEO'
// Drive: gdrive: 'https://drive.google.com/file/d/ID_FILE/view'
// thumbnail: 'assets/thumbnail.jpg' opsional (YouTube otomatis; Drive memakai placeholder).
// Ganti properti video lokal dengan youtube/gdrive setelah video diunggah.
// home: opsional, menampilkan proyek di Home. featured: opsional, satu proyek unggulan.
const portfolioItems = {
  editing: {
    title: 'Hasil Editing Video',
    category: 'Video Editing',
    filter: 'video',
    video: 'assets/video/editing%20video.mp4',
    summary: 'Karya editing video dengan pengolahan visual, penyusunan alur, dan ritme konten.',
    description: 'Karya editing video dalam portofolio saya, dengan fokus pada pengolahan visual, penyusunan alur, dan ritme konten.',
    tags: ['Video editing', 'Portofolio video'],
    home: { order: 1, title: 'EDITING VIDEO', subtitle: 'CAPCUT & PRODUKSI VIDEO' },
    featured: {
      description: 'Dari footage menjadi cerita visual. Lihat hasil pengolahan video dalam portofolio saya.',
      highlights: ['Penyusunan alur visual', 'Pengolahan ritme dan transisi', 'Video karya asli'],
    },
  },
  tahfiz: {
    title: 'EL-Tahfiz',
    category: 'Desain Grafis / Promosi Aplikasi',
    filter: 'design',
    image: 'assets/projek%20design/design-el-tahfiz.png',
    alt: 'Desain promosi EL-Tahfiz bernuansa hijau dan emas untuk aplikasi hafalan Al-Qur’an',
    summary: 'Desain promosi aplikasi hafalan Al-Qur’an dengan visual hijau-emas dan informasi fitur pembelajaran.',
    description: 'Desain promosi aplikasi hafalan Al-Qur’an dengan palet hijau dan emas. Komposisi menggabungkan tampilan aplikasi, visual anak, informasi fitur, dan penawaran produk dalam satu materi promosi.',
    tags: ['Desain promosi', 'Aplikasi edukasi', 'Layout & tipografi'],
    home: { order: 2, title: 'DESAIN GRAFIS', subtitle: 'CANVA & KONTEN PROMOSI' },
  },
  creator: {
    title: 'Konten Kreatif · 01',
    category: 'Content Creator',
    filter: 'content',
    video: 'assets/video/content%20creator.mp4',
    summary: 'Karya konten video yang menampilkan peran saya sebagai content creator.',
    description: 'Karya video yang menampilkan peran saya sebagai content creator dalam produksi konten kreatif.',
    tags: ['Content creator', 'Produksi konten'],
    home: { order: 3, title: 'KONTEN KREATIF', subtitle: 'PERENCANAAN & STORYTELLING' },
  },
  mathIndonesia: {
    title: 'EL Math Merdeka · Jelajah Indonesia',
    category: 'Desain Grafis / Promosi Aplikasi',
    filter: 'design',
    image: 'assets/projek%20design/design-el-math-indonesia.png',
    alt: 'Desain promosi EL Math Merdeka bertema jelajah Indonesia dengan ilustrasi anak dan peta',
    summary: 'Visual promosi pembelajaran matematika dengan tema petualangan dan keberagaman Indonesia.',
    description: 'Desain promosi aplikasi belajar matematika Kurikulum Merdeka dengan tema menjelajah Indonesia. Ilustrasi petualangan dipadukan dengan tampilan aplikasi serta susunan informasi materi, permainan, dan manfaat pembelajaran.',
    tags: ['Desain promosi', 'Edukasi anak', 'Ilustrasi & komposisi'],
  },
  toefl: {
    title: 'TOEFL Tricks',
    category: 'Desain Grafis / Promosi E-book',
    filter: 'design',
    image: 'assets/projek%20design/design-toefl-trick.png',
    alt: 'Desain promosi e-book TOEFL Tricks bernuansa biru dengan informasi materi dan penawaran',
    summary: 'Desain promosi e-book persiapan TOEFL dengan penekanan pada manfaat, materi, dan penawaran produk.',
    description: 'Desain promosi e-book persiapan TOEFL ITP dengan palet biru cerah. Hierarki teks menonjolkan judul, manfaat materi, mockup produk, dan ajakan bertindak agar informasi penawaran mudah dipahami.',
    tags: ['Desain promosi', 'E-book', 'Hierarki visual'],
  },
  mathBerlayar: {
    title: 'EL Math Merdeka · Belajar Sambil Berlayar',
    cardTitle: 'EL Math Merdeka · Berlayar',
    category: 'Desain Grafis / Promosi Aplikasi',
    filter: 'design',
    image: 'assets/projek%20design/design-el-math-berlayar.png',
    alt: 'Desain EL Math Merdeka dengan ilustrasi anak di kapal dan fitur belajar interaktif',
    summary: 'Desain bertema pelayaran yang memperkenalkan materi, latihan, games, dan pemantauan progres belajar.',
    description: 'Desain promosi bertema pelayaran untuk memperkenalkan pengalaman belajar matematika interaktif. Visual kapal, karakter anak, dan elemen matematika mendukung informasi materi bertahap, latihan, games, dan progres belajar.',
    tags: ['Desain promosi', 'Edukasi anak', 'Visual storytelling'],
  },
  creatorTwo: {
    title: 'Konten Kreatif · 02',
    category: 'Content Creator',
    filter: 'content',
    video: 'assets/video/content%20creator%202.mp4',
    summary: 'Karya video lainnya dalam portofolio produksi konten kreatif saya.',
    description: 'Karya video kedua dalam portofolio content creator saya. Putar video untuk melihat hasil lengkapnya.',
    tags: ['Content creator', 'Konten video'],
  },
};
