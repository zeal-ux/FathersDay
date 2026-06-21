import './style.css'

// ── Typewriter ─────────────────────────────────────────────────────────────
function typewriter(el, text, speed = 90) {
  let i = 0;
  const cursor = document.createElement('span');
  cursor.className = 'tw-cursor';
  el.appendChild(cursor);
  const tick = setInterval(() => {
    if (i < text.length) {
      cursor.insertAdjacentText('beforebegin', text[i++]);
    } else {
      clearInterval(tick);
    }
  }, speed);
}

// ── Smooth scroll helpers ──────────────────────────────────────────────────
function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ── Button wiring ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  typewriter(document.getElementById('typewriter'), "I'm Zeal!");

  document.getElementById('btn-message').addEventListener('click', () => scrollTo('message'));
  document.getElementById('btn-learn').addEventListener('click',   () => scrollTo('about'));
  document.getElementById('btn-scroll').addEventListener('click',  () => scrollTo('about'));

  // ── Nav shrink on scroll ─────────────────────────────────────────────────
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('nav-scrolled', window.scrollY > 40);
  });

  // ── Fade-in cards on scroll (IntersectionObserver) ───────────────────────
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    }),
    { threshold: 0.15 }
  );
  document.querySelectorAll('.card').forEach(card => observer.observe(card));
});
