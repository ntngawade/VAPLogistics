(() => {
  const slides = Array.from(document.querySelectorAll('.home-slide'));
  const slider = document.querySelector('.home-slider');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let timer;
  let hovered = false;
  let focused = false;
  function schedule() {
    window.clearInterval(timer);
    if (!reducedMotion.matches && !document.hidden && !hovered && !focused) {
      timer = window.setInterval(() => {
        current = (current + 1) % slides.length;
        slides.forEach((slide, i) => { slide.hidden = i !== current; });
      }, 3000);
    }
  }
  document.querySelectorAll('[data-photo-nav]').forEach(button => button.addEventListener('click', () => {
    current = (current + (button.dataset.photoNav === 'next' ? 1 : -1) + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    // Keep keyboard focus on the equivalent control in the newly visible slide.
    if (document.activeElement === button && button.matches(':focus-visible')) {
      slides[current].querySelector('[data-photo-nav="' + button.dataset.photoNav + '"]').focus();
    }
    schedule();
  }));
  slider.addEventListener('mouseenter', () => { hovered = true; schedule(); });
  slider.addEventListener('mouseleave', () => { hovered = false; schedule(); });
  slider.addEventListener('focusin', () => { focused = true; schedule(); });
  slider.addEventListener('focusout', event => { focused = slider.contains(event.relatedTarget); schedule(); });
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', schedule);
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
  function fitBannerToScreen() {
    const chrome = Array.from(document.querySelectorAll('.topbar, body > header, .service-intro'));
    const occupied = chrome.reduce((sum, element) => sum + element.getBoundingClientRect().height, 0);
    const available = Math.max(160, Math.min(560, window.innerHeight - occupied - 16));
    slider.style.setProperty('--banner-height', available + 'px');
  }
  window.addEventListener('resize', fitBannerToScreen);
  if ('ResizeObserver' in window) {
    const observer = new window.ResizeObserver(fitBannerToScreen);
    document.querySelectorAll('.topbar, body > header, .service-intro').forEach(element => observer.observe(element));
  }
  fitBannerToScreen();
})();
