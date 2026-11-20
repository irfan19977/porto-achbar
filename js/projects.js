const portfolioItems = {
  editing: {title:'Hasil Editing Video',category:'Video Editing',video:'assets/video/editing%20video.mp4',description:'Karya editing video dalam portofolio saya, dengan fokus pada pengolahan visual, penyusunan alur, dan ritme konten.',tags:['Video editing','Portofolio video']},
  creator: {title:'Konten Kreatif · 01',category:'Content Creator',video:'assets/video/content%20creator.mp4',description:'Karya video yang menampilkan peran saya sebagai content creator dalam produksi konten kreatif.',tags:['Content creator','Produksi konten']},
  creatorTwo: {title:'Konten Kreatif · 02',category:'Content Creator',video:'assets/video/content%20creator%202.mp4',description:'Karya video kedua dalam portofolio content creator saya. Putar video untuk melihat hasil lengkapnya.',tags:['Content creator','Konten video']},
  tahfiz: {title:'EL-Tahfiz',category:'Desain Grafis / Promosi Aplikasi',image:'assets/projek%20design/design-el-tahfiz.png',description:'Desain promosi aplikasi hafalan Al-Qur’an dengan palet hijau dan emas. Komposisi menggabungkan tampilan aplikasi, visual anak, informasi fitur, dan penawaran produk dalam satu materi promosi.',tags:['Desain promosi','Aplikasi edukasi','Layout & tipografi'],design:true},
  mathIndonesia: {title:'EL Math Merdeka · Jelajah Indonesia',category:'Desain Grafis / Promosi Aplikasi',image:'assets/projek%20design/design-el-math-indonesia.png',description:'Desain promosi aplikasi belajar matematika Kurikulum Merdeka dengan tema menjelajah Indonesia. Ilustrasi petualangan dipadukan dengan tampilan aplikasi serta susunan informasi materi, permainan, dan manfaat pembelajaran.',tags:['Desain promosi','Edukasi anak','Ilustrasi & komposisi'],design:true},
  toefl: {title:'TOEFL Tricks',category:'Desain Grafis / Promosi E-book',image:'assets/projek%20design/design-toefl-trick.png',description:'Desain promosi e-book persiapan TOEFL ITP dengan palet biru cerah. Hierarki teks menonjolkan judul, manfaat materi, mockup produk, dan ajakan bertindak agar informasi penawaran mudah dipahami.',tags:['Desain promosi','E-book','Hierarki visual'],design:true},
  mathBerlayar: {title:'EL Math Merdeka · Belajar Sambil Berlayar',category:'Desain Grafis / Promosi Aplikasi',image:'assets/projek%20design/design-el-math-berlayar.png',description:'Desain promosi bertema pelayaran untuk memperkenalkan pengalaman belajar matematika interaktif. Visual kapal, karakter anak, dan elemen matematika mendukung informasi materi bertahap, latihan, games, dan progres belajar.',tags:['Desain promosi','Edukasi anak','Visual storytelling'],design:true},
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
  button.addEventListener('click', event => {
    if (button instanceof HTMLAnchorElement) event.preventDefault();
    const item = portfolioItems[button.dataset.detail];
    document.querySelector('#dialog-title').textContent = item.title;
    document.querySelector('.dialog-category').textContent = item.category;
    document.querySelector('.dialog-description').textContent = item.description;
    const image = document.querySelector('#dialog-image');
    const projectDialog = document.querySelector('.project-dialog');
    image.hidden = Boolean(item.video);
    if (item.image) {
      image.src = item.image;
      image.alt = `Hasil desain ${item.title}`;
    }
    let player = document.querySelector('.dialog-video');
    if (!player) {
      player = document.createElement('video');
      player.className = 'dialog-video';
      player.controls = true;
      player.playsInline = true;
      player.preload = 'metadata';
      image.after(player);
      player.addEventListener('error', () => {
        const notice = document.querySelector('.video-notice');
        notice.textContent = 'Video tidak dapat diputar di browser ini. Gunakan tautan Buka video asli untuk menontonnya.';
        notice.hidden = false;
      });
    }
    player.pause();
    player.hidden = !item.video;
    if (item.video) {
      player.src = item.video;
      player.setAttribute('aria-label', item.title);
    } else {
      player.removeAttribute('src');
      player.load();
    }
    projectDialog.classList.toggle('design-dialog', Boolean(item.design));
    let fullImageLink = document.querySelector('.full-image-link');
    if (!fullImageLink) {
      fullImageLink = document.createElement('a');
      fullImageLink.className = 'full-image-link outline-button';
      fullImageLink.target = '_blank';
      fullImageLink.rel = 'noopener noreferrer';
      fullImageLink.addEventListener('click', () => {
        document.querySelector('.dialog-video')?.pause();
      });
      document.querySelector('.dialog-tags').after(fullImageLink);
    }
    fullImageLink.hidden = false;
    fullImageLink.textContent = item.video ? 'Buka video asli ↗' : 'Buka gambar ukuran penuh ↗';
    fullImageLink.href = item.video || item.image;
    document.querySelector('.video-notice').hidden = true;
    document.querySelector('.dialog-tags').replaceChildren(...item.tags.map(tag => {
      const span = document.createElement('span');
      span.textContent = tag;
      return span;
    }));
    projectDialog.showModal();
    projectDialog.scrollTop = 0;
    if (item.video) player.play().catch(() => {});
  });
});
document.querySelector('.project-dialog').addEventListener('close', () => {
  const player = document.querySelector('.dialog-video');
  if (player) {
    player.pause();
    player.removeAttribute('src');
    player.load();
  }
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
    element.style.setProperty('--reveal-delay', `${element.classList.contains('portfolio-card') ? index % 3 * 80 : 0}ms`);
    observer.observe(element);
  });
}
