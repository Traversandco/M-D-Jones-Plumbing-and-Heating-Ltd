// Multipage script — guarded so it runs safely on every page
// (elements like the contact form only exist on some pages).

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => nav.classList.toggle('nav--mobile-open'));
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('nav--mobile-open'));
  });
}

// Header shadow on scroll
const header = document.getElementById('header');
if (header) {
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(8,20,38,0.08)' : 'none';
  });
}

// Scroll reveal — subtle rise + fade, staggered within each group.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const groups = ['.grid--services .card', '.gallery__item', '.review-card', '.why__list li', '.about__stats div'];
  groups.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${Math.min(i * 70, 350)}ms`;
    });
  });
  ['.section__title', '.section__lede', '.eyebrow'].forEach(sel => {
    document.querySelectorAll(sel).forEach(el => el.classList.add('reveal'));
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

// Contact form (only on contact page)
const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
if (form && formNote) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const service = document.getElementById('service').value;
    const about = service && service !== 'Other' ? ` about ${service.toLowerCase()}` : '';
    formNote.textContent = `Thanks — we've noted your enquiry${about}. For a faster response, call us on the number at the top of the page.`;
    form.reset();
  });
}
