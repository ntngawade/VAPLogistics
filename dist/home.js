(() => {
  const slides = Array.from(document.querySelectorAll('.home-slide'));
  const tabs = Array.from(document.querySelectorAll('[data-slide-index]'));
  let current = 0;
  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === current)));
  }
  document.querySelectorAll('[data-slide]').forEach(button => button.addEventListener('click', () => showSlide(current + (button.dataset.slide === 'next' ? 1 : -1))));
  tabs.forEach(button => button.addEventListener('click', () => showSlide(Number(button.dataset.slideIndex))));
  const track = document.querySelector('.service-track');
  const previous = document.querySelector('[data-services="prev"]');
  const next = document.querySelector('[data-services="next"]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function updateControls() { previous.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2; }
  document.querySelectorAll('[data-services]').forEach(button => button.addEventListener('click', () => {
    track.scrollBy({ left: (button.dataset.services === 'next' ? 1 : -1) * track.clientWidth, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }));
  track.addEventListener('scroll', updateControls, { passive: true });
  window.addEventListener('resize', updateControls);
  updateControls();
})();
