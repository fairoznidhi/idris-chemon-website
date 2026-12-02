import './style.css';

const body = document.body;

// Language toggle (remembered)
function setLang(l) {
  body.classList.toggle('lang-bn', l === 'bn');
  body.classList.toggle('lang-en', l === 'en');
  document.documentElement.lang = l;
  localStorage.setItem('lang', l);
  renderYear();
}
const year = String(new Date().getFullYear());
const yearEl = document.getElementById('year');
function renderYear() {
  yearEl.textContent = body.classList.contains('lang-bn')
    ? year.replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d])
    : year;
}
setLang(localStorage.getItem('lang') || 'bn');
document.getElementById('langToggle').addEventListener('click', () =>
  setLang(body.classList.contains('lang-bn') ? 'en' : 'bn'));

// Mobile menu
const menu = document.getElementById('menu');
const btn = document.querySelector('.menu-btn');
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// Highlight the menu item for the section currently on screen
const navLinks = [...menu.querySelectorAll('a[href^="#"]')];
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const setActive = id => navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => sectionObs.observe(s));
// Clear the highlight when scrolled back up to the hero
window.addEventListener('scroll', () => {
  if (window.scrollY < sections[0].offsetTop - window.innerHeight / 2) setActive(null);
}, { passive: true });

// Lightbox
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
document.querySelectorAll('.g-item').forEach(i => i.addEventListener('click', () => {
  lbImg.src = i.dataset.src; lb.hidden = false;
}));
lb.addEventListener('click', () => lb.hidden = true);
document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.hidden = true; });

// Contact form → Google Sheet (via Apps Script web app)
const SHEET_URL = import.meta.env.VITE_SHEET_URL;
const form = document.getElementById('contactForm');
const ok = document.getElementById('formOk');
const err = document.getElementById('formErr');
form.addEventListener('submit', async e => {
  e.preventDefault();
  ok.hidden = err.hidden = true;
  const submit = form.querySelector('[type=submit]');
  submit.disabled = true;
  const data = new URLSearchParams(new FormData(form));
  data.append('lang', body.classList.contains('lang-en') ? 'English' : 'বাংলা');
  try {
    if (!SHEET_URL) throw new Error('VITE_SHEET_URL is not set in .env');
    // no-cors: Apps Script doesn't send CORS headers; the row is still saved
    await fetch(SHEET_URL, { method: 'POST', mode: 'no-cors', body: data });
    ok.hidden = false;
    form.reset();
  } catch (ex) {
    console.error(ex);
    err.hidden = false;
  } finally {
    submit.disabled = false;
  }
});
