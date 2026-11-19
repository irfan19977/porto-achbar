const portfolioItems = {
  school: {title:'Video Profile Sekolah',category:'Video Editing / November 2024',image:'assets/editing.jpg',description:'Konsep video profil sekolah untuk memperkenalkan lingkungan belajar, fasilitas, dan kegiatan siswa. Alur disusun dari pengenalan, keunggulan sekolah, hingga penutup promosi yang informatif.',tags:['CapCut','Canva','Durasi 2–3 menit','Contoh proyek'],video:true},
  instagram: {title:'Desain Feed Instagram',category:'Desain Grafis / 2024',image:'assets/creative.jpg',description:'Konsep visual feed Instagram dengan tata letak, palet warna, dan tipografi yang konsisten. Materi dirancang agar pesan mudah dipahami sekaligus memperkuat identitas visual akun.',tags:['Canva','Social media design','Contoh proyek']},
  social: {title:'Konten Kreatif Media Sosial',category:'Content Creator / 2024',image:'assets/camera.jpg',description:'Konsep produksi konten untuk TikTok dan YouTube, mulai dari riset ide, penyusunan alur, pengambilan gambar, hingga editing yang disesuaikan dengan karakter masing-masing platform.',tags:['Content planning','Produksi video','Media sosial','Contoh proyek'],video:true},
  packaging: {title:'Desain Kemasan Produk',category:'Grafis & Branding / 2024',image:'assets/coffee.jpg',description:'Konsep identitas dan kemasan produk kopi dengan fokus pada hierarki informasi, karakter merek, dan daya tarik visual. Foto yang ditampilkan merupakan ilustrasi tema produk.',tags:['Branding','Packaging design','Canva','Contoh proyek']},
  script: {title:'Penulisan Naskah Konten',category:'Script Writing / 2024',image:'assets/writing.jpg',description:'Konsep naskah video yang menghubungkan pembuka, pesan utama, dan ajakan bertindak. Struktur dirancang agar konten lebih terarah, mudah diproduksi, dan relevan bagi audiens.',tags:['Copywriting','Storytelling','Content planning','Contoh proyek']},
  event: {title:'Editing Video Event',category:'Multimedia / 2024',image:'assets/editing.jpg',description:'Konsep editing dokumentasi acara dengan pemilihan momen utama, penataan ritme, transisi, dan musik pendukung. Hasil akhir ditujukan untuk merangkum suasana acara secara dinamis.',tags:['Video editing','Dokumentasi','CapCut','Contoh proyek'],video:true}
};

const portfolioCards = [...document.querySelectorAll('.portfolio-card')];
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(filter => {
      const selected = filter === button;
      filter.classList.toggle('selected', selected);
      filter.setAttribute('aria-pressed', String(selected));
    });
    let count = 0;
    portfolioCards.forEach(card => {
      const visible = button.dataset.filter === 'all' || card.dataset.category.split(' ').includes(button.dataset.filter);
      card.hidden = !visible;
      card.classList.remove('filter-enter');
      if (visible) {
        card.style.setProperty('--filter-delay', `${count * 65}ms`);
        count++;
      }
    });
    // Restart the entry transition only in response to a filter change.
    void document.querySelector('.portfolio-grid').offsetWidth;
    portfolioCards.filter(card => !card.hidden).forEach(card => card.classList.add('filter-enter'));
    document.querySelector('.filter-status').textContent = `Menampilkan ${count} proyek${button.dataset.filter === 'all' ? '' : ` kategori ${button.textContent.trim()}`}`;
  });
});

document.querySelectorAll('[data-detail]').forEach(button => {
  button.addEventListener('click', () => {
    const item = portfolioItems[button.dataset.detail];
    document.querySelector('#dialog-title').textContent = item.title;
    document.querySelector('.dialog-category').textContent = item.category;
    document.querySelector('.dialog-description').textContent = item.description;
    const image = document.querySelector('#dialog-image');
    image.src = item.image;
    image.alt = `Ilustrasi proyek ${item.title}`;
    document.querySelector('.video-notice').hidden = !item.video;
    document.querySelector('.dialog-tags').replaceChildren(...item.tags.map(tag => {
      const span = document.createElement('span');
      span.textContent = tag;
      return span;
    }));
    document.querySelector('.project-dialog').showModal();
  });
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:.06});
  document.querySelectorAll('.portfolio-card, .featured-project, .projects-footer').forEach((element, index) => {
    element.classList.add('reveal');
    element.style.setProperty('--reveal-delay', `${index < 6 ? index % 3 * 80 : 0}ms`);
    observer.observe(element);
  });
}
