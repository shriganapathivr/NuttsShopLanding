/* ------------------------------------------------------------------
   NUTTY — interactions
------------------------------------------------------------------- */

// Sticky nav shadow on scroll
const nav = document.getElementById('nav');
const onScroll = () => {
  if (window.scrollY > 20) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal-on-scroll with IntersectionObserver
const items = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      // tiny stagger when several reveal at once
      setTimeout(() => e.target.classList.add('in'), i * 60);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
items.forEach(el => io.observe(el));

// Subtle parallax on hero floating nuts
const floats = document.querySelectorAll('.float, .blob');
window.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;
  floats.forEach((el, i) => {
    const depth = (i + 1) * 6;
    el.style.translate = `${x * depth}px ${y * depth}px`;
  });
});

// Cart bump animation when clicking +
document.querySelectorAll('.add').forEach(btn => {
  btn.addEventListener('click', () => {
    const cart = document.querySelector('.cart');
    const badge = cart.querySelector('.badge');
    badge.textContent = (parseInt(badge.textContent, 10) || 0) + 1;
    cart.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(1.25) rotate(-8deg)' },
      { transform: 'scale(1)' }
    ], { duration: 380, easing: 'cubic-bezier(.2,.7,.2,1)' });
    btn.animate([
      { transform: 'scale(1) rotate(0)' },
      { transform: 'scale(0.9) rotate(180deg)' },
      { transform: 'scale(1) rotate(0)' }
    ], { duration: 420, easing: 'ease-out' });
  });
});

// Smooth-scroll for in-page nav links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length > 1 && document.querySelector(id)) {
      e.preventDefault();
      document.querySelector(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
