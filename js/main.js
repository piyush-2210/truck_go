/* ============================================================
   TruckGo — Main JS (Navbar, Loader, Cards, Drag Scroll)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Page Loader ────────────────────────────────────────── */
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 2200);
    document.body.style.overflow = 'hidden';
  }

  /* ── Navbar Scroll Effect ───────────────────────────────── */
  const navbar = document.querySelector('.navbar');
  const onScroll = () => {
    if (window.scrollY > 80) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── Lenis Smooth Scroll ─────────────────────────────────── */
  const initLenis = () => {
    if (typeof Lenis === 'undefined') { setTimeout(initLenis, 200); return; }
    const lenis = new Lenis({
      duration: 1.4,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true
    });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  };
  initLenis();

  /* ── Obsidian Overlay Toggle ─────────────────────────────── */
  const hamburger   = document.getElementById('hamburger');
  const overlay     = document.getElementById('obsidianOverlay');
  const closeBtn    = document.getElementById('obsidianClose');
  const overlayLinks = document.querySelectorAll('.obsidian-nav-link');
  const overlayCta  = document.getElementById('ovCta');

  const openOverlay = () => {
    overlay.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    // Reset animation state for links so they replay
    overlayLinks.forEach(link => {
      link.style.animation = 'none';
      link.style.opacity = '0';
      link.style.transform = 'translateY(60px)';
    });
    // Force reflow then re-enable
    overlay.offsetHeight;
    overlayLinks.forEach(link => { link.style.animation = ''; });
  };

  const closeOverlay = () => {
    overlay.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (hamburger && overlay) {
    hamburger.addEventListener('click', openOverlay);
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', closeOverlay);
  }
  // Close when clicking backdrop
  if (overlay) {
    overlay.addEventListener('click', e => {
      if (e.target === overlay || e.target.classList.contains('obsidian-overlay-bg')) closeOverlay();
    });
  }
  // Close on nav link / cta click
  overlayLinks.forEach(link => link.addEventListener('click', closeOverlay));
  if (overlayCta) overlayCta.addEventListener('click', closeOverlay);
  // Close on Escape
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeOverlay(); });

  /* ── Fleet Drag-to-Scroll ───────────────────────────────── */
  const track = document.getElementById('fleetTrack');
  if (track) {
    let isDown = false, startX, scrollLeft;
    track.addEventListener('mousedown', e => {
      isDown = true; track.classList.add('grabbing');
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });
    track.addEventListener('mouseleave', () => { isDown = false; track.classList.remove('grabbing'); });
    track.addEventListener('mouseup', () => { isDown = false; track.classList.remove('grabbing'); });
    track.addEventListener('mousemove', e => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5;
      track.scrollLeft = scrollLeft - walk;
    });

    /* Arrow Nav Buttons */
    const btnPrev = document.getElementById('fleetPrev');
    const btnNext = document.getElementById('fleetNext');
    if (btnPrev) btnPrev.addEventListener('click', () => {
      track.scrollBy({ left: -440, behavior: 'smooth' });
    });
    if (btnNext) btnNext.addEventListener('click', () => {
      track.scrollBy({ left: 440, behavior: 'smooth' });
    });
  }

  /* ── 3D Tilt on Truck Cards ─────────────────────────────── */
  const tiltCards = document.querySelectorAll('.truck-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `translateY(-8px) rotateY(${dx * 6}deg) rotateX(${-dy * 4}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s var(--ease-premium)';
      setTimeout(() => { card.style.transition = ''; }, 500);
    });
  });

  /* ── Scroll Reveal Observer ─────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ── Contact Form ───────────────────────────────────────── */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('.contact-submit');
      btn.textContent = 'Sending...';
      btn.style.opacity = '0.7';
      setTimeout(() => {
        btn.textContent = 'Message Sent ✓';
        btn.style.opacity = '1';
        btn.style.background = 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)';
        form.reset();
        setTimeout(() => {
          btn.textContent = 'Send Enquiry';
          btn.style.background = '';
        }, 3000);
      }, 1500);
    });
  }

  /* ── Active Nav Link on Scroll ──────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const activateNav = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const h   = sec.offsetHeight;
      if (scrollY >= top && scrollY < top + h) {
        const id = sec.getAttribute('id');
        navLinks.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--gold)' : '';
        });
      }
    });
  };
  window.addEventListener('scroll', activateNav, { passive: true });

  /* ── Init Particles ─────────────────────────────────────── */
  if (typeof window.initParticles === 'function') {
    window.initParticles();
  } else {
    const check = setInterval(() => {
      if (typeof window.initParticles === 'function') {
        window.initParticles();
        clearInterval(check);
      }
    }, 200);
  }

  console.log('[TruckGo] Main JS initialized ✓');
});
