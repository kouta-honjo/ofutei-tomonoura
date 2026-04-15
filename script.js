(() => {
  'use strict';

  // ---------- Header scroll ----------
  const header = document.getElementById('header');
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Hero slideshow ----------
  const slides = document.querySelectorAll('.hero-slides .slide');
  const slideCounter = document.getElementById('slide-no');
  let current = 0;
  const total = slides.length;
  if (total > 1) {
    setInterval(() => {
      slides[current].classList.remove('is-active');
      current = (current + 1) % total;
      slides[current].classList.add('is-active');
      if (slideCounter) {
        slideCounter.textContent = String(current + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
      }
    }, 5200);
  }

  // ---------- Tide (simple placeholder) ----------
  const tideEl = document.getElementById('tide');
  if (tideEl) {
    const hour = new Date().getHours();
    const phases = [
      { t: '満潮 / 凪', h: [5, 6, 17, 18] },
      { t: '上げ潮', h: [7, 8, 9, 19, 20] },
      { t: '干潮 / 静謐', h: [10, 11, 12, 22, 23, 0, 1] },
      { t: '下げ潮', h: [13, 14, 15, 16, 2, 3, 4] },
    ];
    const match = phases.find(p => p.h.includes(hour));
    if (match) tideEl.textContent = match.t;
  }

  // ---------- Reveal on scroll ----------
  const fadeEls = document.querySelectorAll(
    '.section-head, .concept-text, .concept-figure, .pillar, .room-card, .spa-specs, .spa-gallery figure, .menu-card, .story-block, .access-card, .reserve-inner'
  );
  fadeEls.forEach(el => el.setAttribute('data-fade', ''));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -80px 0px' });
    fadeEls.forEach(el => io.observe(el));
  } else {
    fadeEls.forEach(el => el.classList.add('is-in'));
  }

  // ---------- Mobile menu ----------
  const toggle = document.querySelector('.menu-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      document.body.classList.toggle('menu-open');
      const open = document.body.classList.contains('menu-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('.nav a').forEach(a => {
      a.addEventListener('click', () => {
        document.body.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Smooth anchor with header offset ----------
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
})();
