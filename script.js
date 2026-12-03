// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Theme toggle (dark by default, remembers choice)
const navEl = document.querySelector('.nav');
const themeBtn = document.createElement('button');
themeBtn.className = 'theme-toggle';
themeBtn.setAttribute('aria-label', 'Toggle light/dark theme');
navEl.insertBefore(themeBtn, toggle);

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeBtn.innerHTML = theme === 'dark'
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
}
let saved = 'dark';
try { saved = localStorage.getItem('theme') || 'dark'; } catch (e) {}
applyTheme(saved);
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// Typing effect
const phrases = [
  'Aspiring Cybersecurity Analyst',
  'Linux & Networking Enthusiast',
  'Full-stack Web Developer',
  'Community Builder at JOOUST'
];
const typingEl = document.getElementById('typing');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let p = 0, c = 0, deleting = false;

function type() {
  const word = phrases[p];
  typingEl.textContent = word.slice(0, c);
  if (!deleting && c < word.length) { c++; setTimeout(type, 70); }
  else if (!deleting) { deleting = true; setTimeout(type, 1500); }
  else if (c > 0) { c--; setTimeout(type, 35); }
  else { deleting = false; p = (p + 1) % phrases.length; setTimeout(type, 300); }
}
if (reduceMotion) typingEl.textContent = phrases[0]; else type();

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Highlight active nav link
const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-links a:not(.nav-cta)');
const spy = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => spy.observe(s));

// Back to top button
const toTop = document.getElementById('to-top');
window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 600));
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Contact form: opens the visitor's email app with the message filled in
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = encodeURIComponent('Portfolio message from ' + f.get('name'));
  const body = encodeURIComponent(f.get('message') + '\n\nFrom: ' + f.get('name') + ' (' + f.get('email') + ')');
  window.location.href = 'mailto:sherquidemariz@gmail.com?subject=' + subject + '&body=' + body;
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
