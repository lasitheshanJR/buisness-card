/* ==========================================================================
   COMPONENT: NAVBAR + GOOGLE SIGN-IN & ROLE STATUS
   ========================================================================== */

import { signInWithGoogle, signOutUser } from '../services/store.js';

export function renderNav(state, { onOpenAdmin, onOpenSignInModal }) {
  const container = document.getElementById('cmp-nav');
  if (!container) return;

  const { user, celebration, isAdmin, isBirthdayPerson, mode } = state;

  const roleBadge = isBirthdayPerson
    ? `<span class="nav-role-badge is-bday">Birthday Star</span>`
    : isAdmin
      ? `<span class="nav-role-badge is-admin">Crew Admin</span>`
      : '';

  const authHtml = user
    ? `
      <div class="nav-user-pill">
        ${user.photoURL ? `<img src="${user.photoURL}" alt="" class="nav-avatar"/>` : `<span class="nav-avatar-dot">${(user.displayName || 'U')[0]}</span>`}
        <span class="nav-user-name">${escapeHtml(user.displayName || user.email)}</span>
        ${roleBadge}
        ${isAdmin ? `<button type="button" class="icon-pill-btn nav-admin-btn" id="openAdminBtn">Assign</button>` : ''}
        <button type="button" class="nav-signout-btn" id="signOutBtn" title="Sign out">Out</button>
      </div>
    `
    : `
      <button type="button" class="icon-pill-btn" id="signInBtn">
        <span>Sign in with Google</span>
      </button>
    `;

  container.innerHTML = `
    <nav class="site-nav" id="siteNav">
      <div class="nav-brand">
        <span class="nav-brand-dot"></span>
        <span>${escapeHtml(celebration.birthdayName || 'Birthday')}</span>
        ${mode === 'demo' ? `<span class="demo-chip" title="Running locally until Firebase keys are added">Preview</span>` : ''}
      </div>
      <div class="nav-links">
        <a href="#hero">Home</a>
        <a href="#wishes">Wishes</a>
        <a href="#album">Gallery</a>
        <a href="#gifts">Gifts</a>
      </div>
      <div class="nav-actions">
        ${authHtml}
      </div>
    </nav>
  `;

  document.getElementById('signInBtn')?.addEventListener('click', () => {
    if (mode === 'demo') {
      onOpenSignInModal();
    } else {
      signInWithGoogle().catch((err) => alert(err.message));
    }
  });

  document.getElementById('signOutBtn')?.addEventListener('click', () => {
    signOutUser().catch((err) => alert(err.message));
  });

  document.getElementById('openAdminBtn')?.addEventListener('click', () => {
    onOpenAdmin();
  });

  // Scroll glass effect
  const nav = document.getElementById('siteNav');
  const syncScroll = () => {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 60);
  };
  syncScroll();
  window.addEventListener('scroll', syncScroll, { passive: true });
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}


function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}