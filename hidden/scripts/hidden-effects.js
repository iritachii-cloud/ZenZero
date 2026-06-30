/* ============================================================
   HIDDEN-EFFECTS.JS — extra premium atmosphere animations
   ============================================================ */
(() => {
  'use strict';
  let observer = null;
  document.addEventListener('DOMContentLoaded', () => {
    spawnGlyphField();
    setupRevealObserver();
    setupCardTilt();
  });

  function spawnGlyphField() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (document.querySelector('.hidden-glyph-field')) return;
    const field = document.createElement('div');
    field.className = 'hidden-glyph-field';
    field.setAttribute('aria-hidden', 'true');
    const glyphs = ['ॐ','✦','☾','☀','◇','◈','◎','✺','⚔','♛'];
    for (let i = 0; i < 28; i++) {
      const span = document.createElement('span');
      span.textContent = glyphs[i % glyphs.length];
      span.style.setProperty('--x', `${Math.random() * 100}%`);
      span.style.setProperty('--delay', `${Math.random() * -18}s`);
      span.style.setProperty('--dur', `${16 + Math.random() * 18}s`);
      span.style.setProperty('--size', `${0.75 + Math.random() * 1.4}rem`);
      field.appendChild(span);
    }
    document.body.appendChild(field);
  }

  function setupRevealObserver() {
    if (!('IntersectionObserver' in window)) {
      refreshRevealTargets(true);
      return;
    }
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('hidden-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .08, rootMargin: '0px 0px -5% 0px' });
    refreshRevealTargets();
  }

  function refreshRevealTargets(force = false) {
    const targets = document.querySelectorAll('.hidden-panel, .hidden-card, .hidden-realm-card, .hidden-count, .gacha-machine');
    targets.forEach(t => {
      if (t.dataset.revealBound) return;
      t.dataset.revealBound = 'true';
      if (force || !observer) t.classList.add('hidden-visible');
      else observer.observe(t);
    });
  }

  function setupCardTilt() {
    if (window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return;
    document.addEventListener('pointermove', event => {
      const card = event.target.closest('.hidden-card, .hidden-realm-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / Math.max(1, rect.width);
      const y = (event.clientY - rect.top) / Math.max(1, rect.height);
      card.style.setProperty('--tilt-x', `${(y - .5) * -8}deg`);
      card.style.setProperty('--tilt-y', `${(x - .5) * 8}deg`);
      card.style.setProperty('--shine-x', `${x * 100}%`);
      card.style.setProperty('--shine-y', `${y * 100}%`);
    }, { passive: true });
    document.addEventListener('pointerleave', event => {
      const card = event.target.closest?.('.hidden-card, .hidden-realm-card');
      if (!card) return;
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
    }, true);
  }

  window.ZenHiddenEffects = { refresh: () => refreshRevealTargets() };
})();
