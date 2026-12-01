// Escape data before placing it into card markup (including HTML attributes).
function escapeProjectText(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

const projectCategories = {
  video: { label: 'Video Editing', meta: 'Video Editing' },
  design: { label: 'Desain Grafis', meta: 'Desain Promosi' },
  content: { label: 'Content Creator', meta: 'Content Creator' },
};

function projectVideoSource(item) {
  const link = item.youtube || item.gdrive || item.video;
  if (!link) return null;
  let url;
  try { url = new URL(link); } catch {
    return { type: item.youtube || item.gdrive ? 'invalid' : 'local', url: link };
  }
  const host = url.hostname.toLowerCase();
  if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com', 'youtu.be'].includes(host)) {
    const parts = url.pathname.split('/').filter(Boolean);
    const id = host === 'youtu.be' ? parts[0] : url.searchParams.get('v') || (['embed', 'shorts', 'live'].includes(parts[0]) ? parts[1] : null);
    if (!id || !/^[\w-]{11}$/.test(id)) return { type: 'invalid', url: link };
    return {
      type: 'youtube',
      url: `https://www.youtube.com/watch?v=${id}`,
      embed: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`,
      thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    };
  }
  if (host === 'drive.google.com') {
    const id = url.pathname.match(/\/file\/d\/([\w-]+)/)?.[1] || url.searchParams.get('id');
    if (!id || !/^[\w-]+$/.test(id)) return { type: 'invalid', url: link };
    const resourceKey = url.searchParams.get('resourcekey');
    const query = resourceKey ? `?resourcekey=${encodeURIComponent(resourceKey)}` : '';
    return {
      type: 'drive',
      url: `https://drive.google.com/file/d/${id}/view${query}`,
      embed: `https://drive.google.com/file/d/${id}/preview${query}`,
    };
  }
  return { type: item.youtube || item.gdrive ? 'invalid' : 'local', url: link };
}

function isProjectVideo(item) {
  return Boolean(item.youtube || item.gdrive || item.video);
}

function projectMedia(item) {
  const source = projectVideoSource(item);
  if (source && source.type !== 'local') {
    const thumbnail = item.thumbnail || source.thumbnail;
    return thumbnail
      ? `<img src="${escapeProjectText(thumbnail)}" alt="${escapeProjectText(item.alt || item.title)}" width="480" height="360" loading="lazy">`
      : '<span class="video-placeholder" aria-hidden="true"><img src="assets/film-slate.svg" alt=""></span>';
  }
  return source
    ? `<video src="${escapeProjectText(item.video)}#t=0.1" muted playsinline preload="metadata" aria-hidden="true" tabindex="-1"></video>`
    : `<img src="${escapeProjectText(item.image)}" alt="${escapeProjectText(item.alt || item.title)}" width="1080" height="1080" loading="lazy">`;
}

function renderPortfolioCard(key, item) {
  const category = projectCategories[item.filter];
  const detail = `data-detail="${escapeProjectText(key)}"`;
  return `<article class="portfolio-card${item.filter === 'design' ? ' design-card' : ''}" data-category="${escapeProjectText(item.filter)}" data-key="${escapeProjectText(key)}">
    <button type="button" class="portfolio-image${isProjectVideo(item) ? ' video-thumbnail' : ''}" ${detail} aria-label="${isProjectVideo(item) ? 'Putar' : 'Lihat'} ${escapeProjectText(item.title)}">
      ${projectMedia(item)}<span class="category-badge">${category.label}</span>
      ${isProjectVideo(item) ? '<span class="video-play" aria-hidden="true"><img src="assets/play.svg" alt=""></span>' : ''}
    </button>
    <div class="portfolio-body"><h2>${escapeProjectText(item.cardTitle || item.title)}</h2><p>${escapeProjectText(item.summary || item.description)}</p>
      <div class="portfolio-meta"><span>${category.meta}</span><button type="button" ${detail}>${isProjectVideo(item) ? 'Tonton Video' : 'Lihat Detail'} <img src="assets/arrow-right.svg" alt=""></button></div>
    </div>
  </article>`;
}

function renderHomeProject(key, item, index) {
  const category = projectCategories[item.filter];
  return `<a class="project" href="projects.html" data-detail="${escapeProjectText(key)}" aria-label="Lihat ${escapeProjectText(item.title)}">
    <span class="project-image ${isProjectVideo(item) ? 'video-preview' : 'design-preview'}">${projectMedia(item)}<span class="category-badge">${category.label}</span>
      ${isProjectVideo(item) ? '<span class="video-play" aria-hidden="true"><img src="assets/play.svg" alt=""></span>' : ''}
    </span>
    <span class="project-caption"><span class="project-number">${String(index + 1).padStart(2, '0')}</span><span class="project-name"><strong>${escapeProjectText(item.home.title || item.title)}</strong><small>${escapeProjectText(item.home.subtitle || item.category)}</small></span><img class="icon" src="assets/arrow-right.svg" alt=""></span>
  </a>`;
}

const projectEntries = Object.entries(portfolioItems);
const portfolioGrid = document.querySelector('[data-projects-grid]');
if (portfolioGrid) {
  portfolioGrid.innerHTML = projectEntries.map(([key, item]) => renderPortfolioCard(key, item)).join('');
  document.querySelector('.filter-status').textContent = `Menampilkan ${projectEntries.length} proyek`;
}
const homeProjects = document.querySelector('[data-home-projects]');
if (homeProjects) {
  homeProjects.innerHTML = projectEntries.filter(([, item]) => item.home)
    .sort((a, b) => a[1].home.order - b[1].home.order)
    .map(([key, item], index) => renderHomeProject(key, item, index)).join('');
}
const featuredProject = document.querySelector('[data-featured-project]');
if (featuredProject) {
  const featured = projectEntries.find(([, item]) => item.featured);
  if (featured) {
    featuredProject.hidden = false;
    const [key, item] = featured;
    const detail = `data-detail="${escapeProjectText(key)}"`;
    featuredProject.innerHTML = `<div class="featured-copy"><span class="category-badge">Proyek Unggulan</span><h2 id="featured-title">${escapeProjectText(item.title)}</h2><p>${escapeProjectText(item.featured.description || item.description)}</p>
      <ul>${(item.featured.highlights || []).map(text => `<li><img src="assets/check-circle.svg" alt="">${escapeProjectText(text)}</li>`).join('')}</ul>
      <div class="featured-actions"><button type="button" class="hire-button" ${detail}><img class="icon" src="assets/${isProjectVideo(item) ? 'play' : 'arrow-right'}.svg" alt="">${isProjectVideo(item) ? 'Tonton Video' : 'Lihat Detail'}</button><button type="button" class="outline-button" ${detail}>Lihat Detail <img class="icon" src="assets/arrow-right.svg" alt=""></button></div></div>
      <button type="button" class="featured-image${isProjectVideo(item) ? ' featured-video' : ''}" ${detail} aria-label="Lihat ${escapeProjectText(item.title)}">${projectMedia(item)}${isProjectVideo(item) ? '<span class="featured-play" aria-hidden="true"><img src="assets/play.svg" alt=""></span>' : ''}</button>`;
  } else {
    featuredProject.hidden = true;
  }
}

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
    const source = projectVideoSource(item);
    document.querySelector('#dialog-title').textContent = item.title;
    document.querySelector('.dialog-category').textContent = item.category;
    document.querySelector('.dialog-description').textContent = item.description;
    const image = document.querySelector('#dialog-image');
    const projectDialog = document.querySelector('.project-dialog');
    image.hidden = Boolean(source);
    if (item.image) {
      image.src = item.image;
      image.alt = item.alt || item.title;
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
        if (player.hidden || !player.getAttribute('src')) return;
        const notice = document.querySelector('.video-notice');
        notice.textContent = 'Video tidak dapat diputar di browser ini. Gunakan tautan Buka video asli untuk menontonnya.';
        notice.hidden = false;
      });
    }
    player.pause();
    player.hidden = source?.type !== 'local';
    if (source?.type === 'local') {
      player.src = source.url;
      player.setAttribute('aria-label', item.title);
    } else {
      player.removeAttribute('src');
      player.load();
    }
    // Recreate the embed only when a visitor opens a project. Removing it stops playback.
    document.querySelector('.dialog-embed')?.remove();
    if (source?.embed) {
      const embed = document.createElement('iframe');
      embed.className = 'dialog-embed';
      embed.title = `Video ${item.title}`;
      embed.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      embed.allowFullscreen = true;
      embed.referrerPolicy = 'strict-origin-when-cross-origin';
      embed.src = source.embed;
      image.after(embed);
    }
    projectDialog.classList.toggle('design-dialog', item.filter === 'design');
    let fullImageLink = document.querySelector('.full-image-link');
    if (!fullImageLink) {
      fullImageLink = document.createElement('a');
      fullImageLink.className = 'full-image-link outline-button';
      fullImageLink.target = '_blank';
      fullImageLink.rel = 'noopener noreferrer';
      fullImageLink.addEventListener('click', () => {
        document.querySelector('.dialog-video')?.pause();
        document.querySelector('.dialog-embed')?.remove();
      });
      document.querySelector('.dialog-tags').after(fullImageLink);
    }
    fullImageLink.hidden = false;
    fullImageLink.textContent = source ? 'Buka video asli ↗' : 'Buka gambar ukuran penuh ↗';
    const originalUrl = source?.url || item.image;
    fullImageLink.hidden = !originalUrl || /^(?:javascript|data):/i.test(originalUrl);
    if (!fullImageLink.hidden) fullImageLink.href = originalUrl;
    const notice = document.querySelector('.video-notice');
    notice.hidden = source?.type !== 'invalid';
    if (!notice.hidden) notice.textContent = 'Link video belum valid. Periksa link YouTube atau Google Drive di data proyek.';
    document.querySelector('.dialog-tags').replaceChildren(...item.tags.map(tag => {
      const span = document.createElement('span');
      span.textContent = tag;
      return span;
    }));
    projectDialog.showModal();
    projectDialog.scrollTop = 0;
    if (source?.type === 'local') player.play().catch(() => {});
  });
});
document.querySelector('.project-dialog').addEventListener('close', () => {
  document.querySelector('.dialog-embed')?.remove();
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
