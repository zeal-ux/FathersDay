import './style.css'

// ── Smooth scroll helpers ──────────────────────────────────────────────────
function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ── Button wiring ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btn-message').addEventListener('click', () => scrollTo('message'));
  document.getElementById('btn-learn').addEventListener('click',   () => scrollTo('about'));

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
