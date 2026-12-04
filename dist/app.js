const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Open navigation'); }
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); } });
document.getElementById('year').textContent = new Date().getFullYear();
const enquiry = document.getElementById('enquiry');
if (enquiry) enquiry.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(enquiry);
  const body = ['Business enquiry: ' + d.get('subject'), 'Service: ' + d.get('service'), 'Name: ' + d.get('first') + ' ' + d.get('last'), 'Email: ' + d.get('email'), '', d.get('message')].join('\n');
  window.location.href = 'https://wa.me/918600333148?text=' + encodeURIComponent(body);
  document.getElementById('form-status').textContent = 'Open WhatsApp and tap Send to deliver your enquiry to Vikram Vaje.';
});
