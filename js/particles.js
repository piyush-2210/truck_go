/* ============================================================
   TruckGo — Particles Configuration (tsParticles)
   ============================================================ */

window.initParticles = () => {
  if (typeof tsParticles === 'undefined') {
    setTimeout(window.initParticles, 200); return;
  }

  tsParticles.load('particles-hero', {
    fullScreen: { enable: false },
    background: { color: { value: 'transparent' } },
    fpsLimit: 60,
    particles: {
      number: { value: 55, density: { enable: true, area: 900 } },
      color: { value: ['#c8a96e', '#e5c487', '#ffffff', '#4fc3f7'] },
      shape: { type: 'circle' },
      opacity: {
        value: 0.25,
        random: { enable: true, minimumValue: 0.05 },
        animation: { enable: true, speed: 0.8, minimumValue: 0.05, sync: false }
      },
      size: {
        value: { min: 0.5, max: 2.5 },
        random: true,
        animation: { enable: true, speed: 2, minimumValue: 0.3, sync: false }
      },
      links: {
        enable: true,
        distance: 160,
        color: '#c8a96e',
        opacity: 0.06,
        width: 1
      },
      move: {
        enable: true,
        speed: 0.6,
        direction: 'none',
        random: true,
        straight: false,
        out_mode: 'out',
        bounce: false
      }
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'grab' },
        onClick: { enable: false }
      },
      modes: {
        grab: { distance: 120, links: { opacity: 0.2, color: '#e5c487' } }
      }
    },
    detectRetina: true
  }).then(() => {
    console.log('[TruckGo] Particles initialized ✓');
  }).catch(e => {
    console.warn('[TruckGo] Particles error:', e);
  });
};
