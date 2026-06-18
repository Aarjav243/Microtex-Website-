/* ════════════════════════════════════════════════
   MICROTEX — GSAP ANIMATIONS
   Lenis smooth scroll · Hero entrance · ScrollTrigger reveals
   taste-skill: MOTION_INTENSITY 6 | no linear easing
════════════════════════════════════════════════ */

(function () {
  'use strict';

  if (typeof gsap === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  const ease = 'power3.out';

  /* ── 0. LENIS SMOOTH SCROLL ──────────────────── */
  if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    window.lenisInstance = lenis;
  }

  /* ── 1. LOADER EXIT + HERO ENTRANCE ─────────── */
  function runHeroEntrance(slideEl) {
    if (!slideEl) return;
    const q = gsap.utils.selector(slideEl);

    gsap.set(q('.hero__eyebrow, .hero__headline, .hero__sub, .btn-circle'), {
      opacity: 0,
      y: 28,
    });

    // Hero body pans in from the right — arvind.com style
    gsap.from(slideEl.querySelector('.hero__body'), {
      x: 24,
      duration: 1.0,
      ease: 'power2.out',
      delay: 0.08,
    });

    gsap.timeline({ delay: 0.15 })
      .to(q('.hero__eyebrow'),  { opacity: 1, y: 0, duration: 0.55, ease })
      .to(q('.hero__headline'), { opacity: 1, y: 0, duration: 0.70, ease }, '-=0.3')
      .to(q('.hero__sub'),      { opacity: 1, y: 0, duration: 0.55, ease }, '-=0.3')
      .to(q('.btn-circle'),     { opacity: 1, y: 0, duration: 0.45, ease }, '-=0.25');
  }

  runHeroEntrance(document.querySelector('.hero__slide.is-active'));

  window.onSlideChange = (index) => {
    const slide = document.querySelectorAll('.hero__slide')[index];
    if (slide) runHeroEntrance(slide);
  };

  /* ── 2. HEADER SCROLL ────────────────────────── */
  ScrollTrigger.create({
    start: 'top -72px',
    onEnter:     () => document.getElementById('header')?.classList.add('scrolled'),
    onLeaveBack: () => document.getElementById('header')?.classList.remove('scrolled'),
  });

  /* ── 3. WATERMARK PARALLAX ───────────────────── */
  const watermark = document.querySelector('.brand-stmt__watermark');
  if (watermark) {
    gsap.fromTo(watermark,
      { opacity: 0, x: 40 },
      {
        opacity: 1, x: 0,
        duration: 1.2, ease,
        scrollTrigger: {
          trigger: '.brand-stmt',
          start: 'top 80%',
          once: true,
        },
      }
    );

    gsap.to(watermark, {
      y: -80,
      ease: 'none',
      scrollTrigger: {
        trigger: '.brand-stmt',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2,
      },
    });
  }

  /* ── 4. SECTION STAGGER REVEALS ─────────────── */
  // Group every .js-reveal element by its containing section or footer,
  // then fire them as one coordinated stagger — eyebrow first, title next,
  // body copy after, exactly like arvind.com's text-anim-top pattern.
  const sectionMap = new Map();
  document.querySelectorAll('.js-reveal').forEach((el) => {
    const container = el.closest('section, footer');
    if (!container) return;
    if (!sectionMap.has(container)) sectionMap.set(container, []);
    sectionMap.get(container).push(el);
  });

  sectionMap.forEach((elements, container) => {
    gsap.from(elements, {
      opacity: 0,
      y: 50,
      duration: 0.85,
      ease,
      stagger: 0.08,
      scrollTrigger: {
        trigger: container,
        start: 'top 82%',
        once: true,
      },
    });
  });

  /* ── 5. CAPABILITY CARDS stagger ────────────── */
  const capCards = document.querySelectorAll('.cap-grid .js-reveal-card');
  if (capCards.length) {
    gsap.from(capCards, {
      opacity: 0,
      y: 40,
      scale: 0.97,
      duration: 0.65,
      ease,
      stagger: 0.08,
      scrollTrigger: {
        trigger: '.cap-grid',
        start: 'top 82%',
        once: true,
      },
    });
  }

  /* ── 6. STAT COUNTER ANIMATION ───────────────── */
  document.querySelectorAll('.js-reveal-stat').forEach((statEl) => {
    gsap.from(statEl, {
      opacity: 0,
      y: 24,
      duration: 0.6,
      ease,
      scrollTrigger: {
        trigger: statEl,
        start: 'top 88%',
        once: true,
      },
    });

    const numEl = statEl.querySelector('[data-target]');
    if (numEl) {
      const target = +numEl.dataset.target;
      ScrollTrigger.create({
        trigger: statEl,
        start: 'top 85%',
        once: true,
        onEnter() {
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.6,
            ease: 'power2.out',
            onUpdate() {
              numEl.textContent = Math.round(obj.val);
            },
          });
        },
      });
    }
  });

  /* ── 7. MACHINERY GRID stagger ───────────────── */
  const machItems = document.querySelectorAll('.machinery .js-reveal-card');
  if (machItems.length) {
    gsap.from(machItems, {
      opacity: 0,
      y: 40,
      duration: 0.65,
      ease,
      stagger: 0.07,
      scrollTrigger: {
        trigger: '.machinery__grid',
        start: 'top 84%',
        once: true,
      },
    });
  }

  /* ── 8. CTA BANNER PARALLAX ──────────────────── */
  const ctaBg = document.querySelector('.cta-banner__bg');
  if (ctaBg) {
    gsap.to(ctaBg, {
      y: -60,
      ease: 'none',
      scrollTrigger: {
        trigger: '.cta-banner',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.8,
      },
    });
  }

  /* ── RESIZE REFRESH ──────────────────────────── */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 200);
  });

})();
