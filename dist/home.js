(() => {
  const slides = Array.from(document.querySelectorAll('.home-slide'));
  const tabs = Array.from(document.querySelectorAll('[data-slide-index]'));
  const slider = document.querySelector('.home-slider');
  const toggle = document.querySelector('[data-slideshow-toggle]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMotion.matches;
  let timer;
  let current = 0;
  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === current)));
  }
  function schedule() {
    window.clearInterval(timer);
    if (!paused && !document.hidden) timer = window.setInterval(() => showSlide(current + 1), 5000);
  }
  function updateToggle() {
    const label = paused ? 'Play slideshow' : 'Pause slideshow';
    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('title', label);
    toggle.setAttribute('data-state', paused ? 'paused' : 'playing');
  }
  toggle.addEventListener('click', () => { paused = !paused; updateToggle(); schedule(); });
  // Stop rotation while a keyboard user reads or operates the banner.
  slider.addEventListener('focusin', event => { if (event.target !== toggle) { paused = true; updateToggle(); schedule(); } });
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) { paused = true; updateToggle(); schedule(); } });
  document.querySelectorAll('[data-slide]').forEach(button => button.addEventListener('click', () => { showSlide(current + (button.dataset.slide === 'next' ? 1 : -1)); schedule(); }));
  tabs.forEach(button => button.addEventListener('click', () => { showSlide(Number(button.dataset.slideIndex)); schedule(); }));
  updateToggle();
  schedule();
  const track = document.querySelector('.service-track');
  const previous = document.querySelector('[data-services="prev"]');
  const next = document.querySelector('[data-services="next"]');
  function updateControls() { previous.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2; }
  document.querySelectorAll('[data-services]').forEach(button => button.addEventListener('click', () => {
    track.scrollBy({ left: (button.dataset.services === 'next' ? 1 : -1) * track.clientWidth, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }));
  track.addEventListener('scroll', updateControls, { passive: true });
  window.addEventListener('resize', updateControls);
  updateControls();
})();
