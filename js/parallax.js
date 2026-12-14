/* ============================================================
   TruckGo — Parallax & Scroll Animations (GSAP)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Wait for GSAP ─────────────────────────────────────── */
  const initGSAP = () => {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      setTimeout(initGSAP, 100); return;
    }

    gsap.registerPlugin(ScrollTrigger);

    /* ════════════════════════════════════════════════════════
       CINEMATIC ZOOM-INTO-CONTAINER SCROLL EFFECT
       ────────────────────────────────────────────────────────
       How it works:
       1. Hero section is pinned at the top for 3 viewport scrolls
       2. Phase 1 (0–30%):  Hero headline & UI fade out ↑
       3. Phase 2 (15–75%): Hero image zooms into truck container
                            transform-origin → 65% 58% (trailer area)
       4. Phase 3 (50–100%):Philosophy overlay fades in with stagger
       5. Unpin → page resumes normal scroll flow
    ═══════════════════════════════════════════════════════════ */

    const wrapper      = document.getElementById('zoom-wrapper');
    const heroBgImg    = document.querySelector('.hero-bg img');
    const heroContent  = document.querySelector('.hero-content');
    const heroStats    = document.querySelector('.hero-stats');
    const heroHint     = document.querySelector('.hero-scroll-hint');
    const heroBadge    = document.querySelector('.hero-badge');
    const philOverlay  = document.getElementById('philosophyOverlay');
    const philEyebrow  = document.querySelector('.phil-eyebrow');
    const philTitle    = document.querySelector('.phil-title');
    const philBody     = document.querySelector('.phil-body');
    const philCta      = document.querySelector('.phil-cta');
    const philPillars  = document.querySelectorAll('.phil-pillar');

    if (!wrapper || !heroBgImg || !philOverlay) {
      console.warn('[TruckGo] Zoom wrapper elements not found');
      return;
    }

    /* ── Set hero-bg img initial transform-origin ──────────
       The truck container/trailer is roughly at 65% X, 58% Y
       in the hero photograph.
    ────────────────────────────────────────────────────────── */
    gsap.set(heroBgImg, {
      transformOrigin: '65% 58%',
      scale: 1
    });

    /* Pre-hide philosophy overlay children (initial state) */
    gsap.set([philEyebrow, philTitle, philBody, philCta, ...philPillars], {
      opacity: 0,
      y: 0,
      x: 0
    });
    gsap.set(philOverlay, { opacity: 0 });

    /* ── Master Timeline with Pin ──────────────────────────── */
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger:  wrapper,
        start:    'top top',
        end:      '+=280%',       /* pin for 2.8x viewport height of scroll */
        pin:      true,
        scrub:    1.8,            /* smooth lag for cinematic feel */
        anticipatePin: 1,
        onUpdate: (self) => {
          /* Make overlay interactive once past halfway */
          if (self.progress > 0.55) {
            philOverlay.classList.add('is-visible');
          } else {
            philOverlay.classList.remove('is-visible');
          }
        }
      }
    });

    /* ── Phase 1: Hero UI fades out (progress 0 → 0.28) ───── */
    tl.to([heroContent, heroStats, heroHint, heroBadge], {
      opacity:   0,
      y:         -50,
      ease:      'power2.in',
      duration:  0.28
    }, 0);

    /* ── Phase 2: Image zooms into truck container ─────────── */
    /* Slow cinematic build starting right away */
    tl.to(heroBgImg, {
      scale:           2.6,
      transformOrigin: '65% 58%',
      ease:            'power2.inOut',
      duration:        0.85
    }, 0.08);

    /* ── Phase 3: Vignette brightens then darkens ──────────── */
    tl.to('.phil-vignette', {
      opacity:  1,
      ease:     'power1.inOut',
      duration: 0.5
    }, 0.25);

    /* ── Phase 4: Philosophy overlay container fades in ───── */
    tl.to(philOverlay, {
      opacity:  1,
      ease:     'power2.out',
      duration: 0.25
    }, 0.52);

    /* ── Phase 5: Staggered philosophy content reveals ──────── */
    tl.to(philEyebrow, {
      opacity: 1, y: 0,
      ease: 'power3.out',
      duration: 0.14
    }, 0.56);

    tl.to(philTitle, {
      opacity: 1, y: 0,
      ease: 'power3.out',
      duration: 0.18
    }, 0.62);

    tl.to(philBody, {
      opacity: 1, y: 0,
      ease: 'power3.out',
      duration: 0.14
    }, 0.72);

    tl.to(philCta, {
      opacity: 1, y: 0,
      ease: 'back.out(1.4)',
      duration: 0.14
    }, 0.80);

    /* Pillars stagger in from right */
    philPillars.forEach((p, i) => {
      tl.to(p, {
        opacity: 1,
        x:       0,
        ease:    'power3.out',
        duration: 0.12
      }, 0.70 + i * 0.07);
    });

    console.log('[TruckGo] Zoom-into-container ScrollTrigger initialized ✓');

    /* ════════════════════════════════════════════════════════
       AERIAL PARALLAX SCENE
    ═══════════════════════════════════════════════════════════ */
    const parallaxBg = document.querySelector('.parallax-bg img');
    if (parallaxBg) {
      gsap.fromTo(parallaxBg,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.parallax-scene',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2
          }
        }
      );
    }

    /* ════════════════════════════════════════════════════════
       BRAND STORY IMAGE PARALLAX
    ═══════════════════════════════════════════════════════════ */
    const storyImg = document.querySelector('.story-image-main img');
    if (storyImg) {
      gsap.fromTo(storyImg,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: '.brand-story',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2
          }
        }
      );
    }

    /* ════════════════════════════════════════════════════════
       SECTION HEADLINE REVEALS
    ═══════════════════════════════════════════════════════════ */
    const headings = document.querySelectorAll('.section-title, .story-title, .contact-title');
    headings.forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    /* ════════════════════════════════════════════════════════
       SPEC BARS (scroll-triggered width fill)
    ═══════════════════════════════════════════════════════════ */
    document.querySelectorAll('.spec-hud-fill').forEach(bar => {
      const targetWidth = bar.dataset.width || '75%';
      ScrollTrigger.create({
        trigger: bar,
        start: 'top 85%',
        onEnter: () => {
          gsap.to(bar, { width: targetWidth, duration: 1.5, ease: 'power2.out' });
        }
      });
    });

    /* ════════════════════════════════════════════════════════
       STATS COUNTER ANIMATION
    ═══════════════════════════════════════════════════════════ */
    document.querySelectorAll('.stat-number[data-count]').forEach(el => {
      const end    = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      ScrollTrigger.create({
        trigger: el,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo({ val: 0 },
            { val: end },
            {
              val: end,
              duration: 2,
              ease: 'power2.out',
              onUpdate: function() {
                el.textContent = Math.round(this.targets()[0].val).toLocaleString() + suffix;
              }
            }
          );
        }
      });
    });

    /* ════════════════════════════════════════════════════════
       CARD STAGGER REVEALS
    ═══════════════════════════════════════════════════════════ */
    gsap.fromTo('.truck-card',
      { opacity: 0, y: 60 },
      {
        opacity: 1, y: 0,
        duration: 0.8, stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.fleet-track', start: 'top 80%' }
      }
    );

    gsap.fromTo('.part-card',
      { opacity: 0, scale: 0.95 },
      {
        opacity: 1, scale: 1,
        duration: 0.8, stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.parts-bento', start: 'top 80%' }
      }
    );

    gsap.fromTo('.stat-card',
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: 0.7, stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.stats-grid', start: 'top 85%' }
      }
    );

    gsap.fromTo('.testimonial-card',
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: 0.8, stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.testimonials-grid', start: 'top 80%' }
      }
    );

    gsap.fromTo('.spec-hud-item',
      { opacity: 0, x: 30 },
      {
        opacity: 1, x: 0,
        duration: 0.7, stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.specs-hud', start: 'top 80%' }
      }
    );

    /* ════════════════════════════════════════════════════════
       PARALLAX QUOTE TEXT
    ═══════════════════════════════════════════════════════════ */
    gsap.fromTo('.parallax-quote',
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.parallax-scene', start: 'top 70%' }
      }
    );

    /* ════════════════════════════════════════════════════════
       STORY FLOAT CARD + PILLAR STAGGER
    ═══════════════════════════════════════════════════════════ */
    gsap.fromTo('.story-float-card',
      { opacity: 0, x: -30 },
      {
        opacity: 1, x: 0,
        duration: 1,
        ease: 'back.out(1.7)',
        scrollTrigger: { trigger: '.brand-story-grid', start: 'top 65%' }
      }
    );

    console.log('[TruckGo] All GSAP animations initialized ✓');
  };

  initGSAP();
});
