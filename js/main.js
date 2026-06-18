/* ════════════════════════════════════════════════
   MICROTEX — MAIN JS
   Loader · Header · Nav · Hero carousel
════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── HEADER SCROLL ───────────────────────────── */
  const header = document.getElementById('header');
  const backTop = document.getElementById('backTop');

  let scrollTicking = false;

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        header.classList.toggle('scrolled', y > 72);
        backTop.classList.toggle('is-visible', y > 320);
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  backTop.addEventListener('click', () => {
    if (window.lenisInstance) {
      window.lenisInstance.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  /* ── NAV OVERLAY ─────────────────────────────── */
  const menuBtn     = document.getElementById('menuBtn');
  const navOverlay  = document.getElementById('navOverlay');

  function openNav() {
    navOverlay.classList.add('is-open');
    navOverlay.setAttribute('aria-hidden', 'false');
    menuBtn.classList.add('is-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    navOverlay.classList.remove('is-open');
    navOverlay.setAttribute('aria-hidden', 'true');
    menuBtn.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  menuBtn.addEventListener('click', () =>
    navOverlay.classList.contains('is-open') ? closeNav() : openNav()
  );

  navOverlay.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeNav();
  });

  /* ── HERO CAROUSEL ───────────────────────────── */
  const slides   = Array.from(document.querySelectorAll('.hero__slide'));
  const dots     = Array.from(document.querySelectorAll('.hero__dot'));
  const prevBtn  = document.getElementById('heroPrev');
  const nextBtn  = document.getElementById('heroNext');
  const INTERVAL = 5500;

  let current   = 0;
  let autoTimer = null;

  function goTo(n) {
    const total = slides.length;
    const next  = ((n % total) + total) % total;
    slides[current].classList.remove('is-active');
    dots[current].classList.remove('is-active');
    slides[next].classList.add('is-active');
    dots[next].classList.add('is-active');
    current = next;

    // Trigger hero text entrance via animation.js hook
    if (window.onSlideChange) window.onSlideChange(next);
  }

  function tick() { goTo(current + 1); }
  function start() { autoTimer = setInterval(tick, INTERVAL); }
  function stop()  { clearInterval(autoTimer); }

  dots.forEach(d =>
    d.addEventListener('click', () => { goTo(+d.dataset.index); stop(); start(); })
  );

  prevBtn.addEventListener('click', () => { goTo(current - 1); stop(); start(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); stop(); start(); });

  /* Swipe */
  let touchX = 0;
  const heroEl = document.getElementById('hero');
  heroEl.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  heroEl.addEventListener('touchend', e => {
    const dx = touchX - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 48) { dx > 0 ? goTo(current + 1) : goTo(current - 1); stop(); start(); }
  }, { passive: true });

  heroEl.addEventListener('mouseenter', stop);
  heroEl.addEventListener('mouseleave', start);

  start();

  /* ── SMOOTH SCROLL ANCHORS ───────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = header.offsetHeight;
      if (window.lenisInstance) {
        window.lenisInstance.scrollTo(target, { offset: -offset });
      } else {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - offset,
          behavior: 'smooth',
        });
      }
    });
  });

})();
