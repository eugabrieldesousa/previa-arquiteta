/* ============================================
   ANA ARBIGAUS — Scripts
   ============================================ */

(function () {
  'use strict';

  // --- NAV SCROLL ---
  const nav = document.getElementById('main-nav');
  let lastScroll = 0;

  function handleNavScroll() {
    const y = window.scrollY;
    if (y > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = y;
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // --- MOBILE MENU ---
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  menuToggle.addEventListener('click', function () {
    menuToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menuToggle.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // --- REVEAL ON SCROLL ---
  const reveals = document.querySelectorAll('.reveal');

  function checkReveal() {
    const windowHeight = window.innerHeight;
    reveals.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      const triggerPoint = windowHeight * 0.88;
      if (rect.top < triggerPoint) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', checkReveal, { passive: true });
  window.addEventListener('resize', checkReveal, { passive: true });
  // Initial check after load
  window.addEventListener('load', function () {
    setTimeout(checkReveal, 100);
  });

  // --- SMOOTH SCROLL (nav links) ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = nav.offsetHeight + 16;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // --- FORM ---
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Mensagem enviada ✓';
      btn.style.borderColor = '#5c8a5c';
      btn.style.color = '#5c8a5c';
      btn.disabled = true;

      setTimeout(function () {
        btn.textContent = originalText;
        btn.style.borderColor = '';
        btn.style.color = '';
        btn.disabled = false;
        form.reset();
      }, 3000);
    });
  }

  // --- STAGGERED REVEAL for grid children ---
  const staggerContainers = document.querySelectorAll('.metodo-steps, .servicos-grid, .portfolio-grid');

  staggerContainers.forEach(function (container) {
    const children = container.querySelectorAll('.reveal');
    children.forEach(function (child, index) {
      child.style.transitionDelay = (index * 0.12) + 's';
    });
  });

})();
