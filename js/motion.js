(() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  const root = document.documentElement;
  const surfaces = [...document.querySelectorAll('.project, .portfolio-card, .value-card, .skill-tile, .tool-tile, .biodata-card, .availability-card, .contact-socials a')];
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.append(progress);

  const reset = element => {
    element.classList.remove('is-tilting');
    element.style.setProperty('--tilt-angle', '0deg');
  };

  surfaces.forEach(element => {
    element.classList.add('depth-card');
    let frame = 0;
    element.addEventListener('pointermove', event => {
      if (preference.matches || !pointer.matches || event.pointerType === 'touch') return;
      const {clientX, clientY} = event;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = element.getBoundingClientRect();
        const x = (clientX - bounds.left) / bounds.width - .5;
        const y = (clientY - bounds.top) / bounds.height - .5;
        const magnitude = Math.hypot(x, y);
        element.style.setProperty('--tilt-axis-x', String(-y || .001));
        element.style.setProperty('--tilt-axis-y', String(x));
        element.style.setProperty('--tilt-angle', `${Math.min(magnitude * 8, 4.5)}deg`);
        element.classList.add('is-tilting');
      });
    }, {passive:true});
    const leave = () => {
      cancelAnimationFrame(frame);
      reset(element);
    };
    element.addEventListener('pointerleave', leave);
    element.addEventListener('pointercancel', leave);
    element.addEventListener('blur', leave, true);
  });

  // Existing reveal observers own visibility; this layer adds depth to that state.
  function syncPreference() {
    root.classList.toggle('motion-ready', !preference.matches);
    if (preference.matches) {
      surfaces.forEach(reset);
      document.querySelectorAll('.reveal').forEach(element => element.classList.add('visible'));
    }
  }
  syncPreference();
  preference.addEventListener('change', syncPreference);
  pointer.addEventListener('change', () => surfaces.forEach(reset));
})();
