/* ============================================================
   TruckGo — Custom Cursor (Obsidian Assembly-inspired)
   ============================================================ */

(function () {
  const cursor    = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');
  if (!cursor || !cursorRing) return;

  // Smooth cursor position tracking
  let mouseX = -100, mouseY = -100;
  let ringX  = -100, ringY  = -100;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.transform = `translate(calc(${mouseX}px - 50%), calc(${mouseY}px - 50%))`;
  });

  // Smooth ring follow with lerp
  let rafId;
  const lerp = (a, b, n) => a + (b - a) * n;
  const tick = () => {
    ringX = lerp(ringX, mouseX, 0.12);
    ringY = lerp(ringY, mouseY, 0.12);
    cursorRing.style.transform = `translate(calc(${ringX}px - 50%), calc(${ringY}px - 50%))`;
    rafId = requestAnimationFrame(tick);
  };
  tick();

  // Interactive expand on hoverable elements
  const interactiveSelectors = [
    'a', 'button', '.btn-primary', '.btn-secondary', '.btn-card',
    '.truck-card', '.part-card', '.nav-pill', '.hamburger',
    '.obsidian-nav-link', '.gallery-item', '.social-btn',
    '.fleet-nav-btn', '.contact-submit', '.obsidian-close'
  ].join(', ');

  document.querySelectorAll(interactiveSelectors).forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('expanded');
      cursorRing.classList.add('expanded');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('expanded');
      cursorRing.classList.remove('expanded');
    });
  });

  // Hide when leaving window
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    cursorRing.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    cursorRing.style.opacity = '1';
  });

  console.log('[TruckGo] Custom cursor initialized ✓');
})();
