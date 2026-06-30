/* ============================================================
   HIDDEN-AUTH.JS — premium realm unlock checks
   Static project note: data is fetched only after unlock in the UI. For real paid access, protect these routes/data on a server too.
   ============================================================ */
(() => {
  'use strict';
  const REALM_HASHES = {
    swnargah: '077a7c1d1a27c969cbe4f46ca25ad2516dc5cdfe3ef754e46085a79ce4c14d1a',
    hidden5: 'ebf52630d46ff2f6a5868e3adabf9a509f4beed77d8ca8dd854888b06cdf977c'
  };
  const REALM_LABELS = {
    swnargah: 'Swnargah Heaven-Hell Veil',
    hidden5: 'Five Hidden Continents'
  };
  const STORAGE_PREFIX = 'zz-premium-unlocked:';

  async function sha256(text) {
    const bytes = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  function isUnlocked(realm) {
    return sessionStorage.getItem(`${STORAGE_PREFIX}${realm}`) === 'true';
  }

  function lock(realm) {
    sessionStorage.removeItem(`${STORAGE_PREFIX}${realm}`);
  }

  async function unlock(realm, password) {
    const expected = REALM_HASHES[realm];
    if (!expected) return false;
    const given = await sha256(String(password || '').trim());
    const ok = given === expected;
    if (ok) sessionStorage.setItem(`${STORAGE_PREFIX}${realm}`, 'true');
    return ok;
  }

  function setupBasicMobileNav() {
    const btn = document.getElementById('hamburgerBtn');
    const panel = document.getElementById('mobilePanel');
    if (!btn || !panel) return;
    const close = () => {
      btn.setAttribute('aria-expanded', 'false');
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('nav-open');
    };
    const open = () => {
      btn.setAttribute('aria-expanded', 'true');
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      document.body.classList.add('nav-open');
    };
    btn.addEventListener('click', () => btn.getAttribute('aria-expanded') === 'true' ? close() : open());
    panel.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  window.ZenHiddenAuth = { REALM_LABELS, isUnlocked, unlock, lock, setupBasicMobileNav };
})();
