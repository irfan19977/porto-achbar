const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  menuButton.querySelector('img').src = 'assets/list.svg';
}

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuButton.querySelector('img').src = `assets/${isOpen ? 'x' : 'list'}.svg`;
});
navigation.querySelectorAll('a').forEach((link, index) => {
  link.style.setProperty('--nav-index', index);
  link.addEventListener('click', closeMenu);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
window.matchMedia('(min-width: 768px)').addEventListener('change', event => {
  if (event.matches) closeMenu();
});

const projects = {
  veloce: { title: 'Veloce Bikes', category: '01 / E-COMMERCE WEBSITE', image: 'assets/bicycle.jpg', alt: 'Black road bicycle', description: 'A concept storefront for a premium cycling brand. A bold, product-first direction pairs immersive photography with a clear shopping journey, from finding the right bike to checking out.', tags: ['Web design', 'E-commerce', 'UI/UX', 'Concept project'] },
  woodcraft: { title: 'Woodcraft', category: '02 / FURNITURE WEBSITE', image: 'assets/chair.jpg', alt: 'Modern crafted lounge chair', description: 'A furniture website concept built around timeless shapes and considered details. The calm visual direction lets the collection take the spotlight, with intuitive browsing and a responsive product experience.', tags: ['Art direction', 'Web design', 'UI/UX', 'Concept project'] },
  urbanic: { title: 'Urbanic', category: '03 / FASHION MAGAZINE', image: 'assets/fashion.jpg', alt: 'Streetwear fashion editorial', description: 'An editorial fashion concept with expressive typography and a confident visual identity. Designed to connect new collections, inspiring stories, and a style-conscious audience across every screen.', tags: ['Editorial design', 'Web design', 'Responsive', 'Concept project'] }
};
const dialog = document.querySelector('.project-dialog');
function openProject(key) {
  const project = projects[key];
  if (!project) return;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('.dialog-category').textContent = project.category;
  document.querySelector('.dialog-description').textContent = project.description;
  const image = document.querySelector('#dialog-image');
  image.src = project.image;
  image.alt = project.alt;
  const tags = document.querySelector('.dialog-tags');
  tags.replaceChildren(...project.tags.map(tag => {
    const element = document.createElement('span');
    element.textContent = tag;
    return element;
  }));
  dialog.showModal();
}
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => openProject(button.dataset.project)));
let closingDialog = false;
function closeProject() {
  if (closingDialog || !dialog.open) return;
  dialog.querySelectorAll('video').forEach(video => video.pause());
  dialog.querySelector('.dialog-embed')?.remove();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    dialog.close();
    return;
  }
  closingDialog = true;
  dialog.classList.add('is-closing');
  window.setTimeout(() => {
    dialog.close();
    dialog.classList.remove('is-closing');
    closingDialog = false;
  }, 220);
}
document.querySelector('.dialog-close')?.addEventListener('click', closeProject);
dialog?.addEventListener('cancel', event => {
  event.preventDefault();
  closeProject();
});
dialog?.addEventListener('click', event => {
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeProject();
});
document.querySelector('#view-projects')?.addEventListener('click', () => {
  window.location.href = 'projects.html';
});

if ('IntersectionObserver' in window) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.section-heading, .project, .education, .process, .quote-panel, .contact-copy, .contact-details, .contact-visual, .bio-column, .story-column, .timeline-column, .value-card, .values-section > h2, .skill-tile, .experience-column, .support-column, .education-copy, .education-visual, .message-column, .contact-sidebar, .location-card, .collaboration-card').forEach(element => {
      element.classList.add('reveal');
      revealObserver.observe(element);
    });
    document.querySelectorAll('.project-grid, .values-grid, .technical-grid, .soft-grid').forEach(grid => {
      [...grid.children].forEach((element, index) => {
        element.style.setProperty('--reveal-delay', `${index * 110}ms`);
      });
    });
    document.querySelectorAll('.process li').forEach((element, index) => {
      element.classList.add('reveal');
      element.style.setProperty('--reveal-delay', `${index * 65}ms`);
      revealObserver.observe(element);
    });
  }
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navigation.querySelectorAll('a[href^="#"]').forEach(link => {
          const active = link.hash === `#${entry.target.id}`;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    });
  }, { rootMargin: '-10% 0px -65% 0px', threshold: 0 });
  document.querySelectorAll('#home, #projects, #about, #skills, #contact').forEach(section => navObserver.observe(section));
}
