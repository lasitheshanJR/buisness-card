/* ==========================================================================
   COMPONENT: PRIVATE GIFT VAULT
   - Crew / Family members can wrap & leave secret gifts.
   - ONLY the assigned Birthday Person (verified by Google Sign-In email)
     can unlock and view what is inside the gifts!
   ========================================================================== */

import { addSecretGift, unwrapGift } from '../services/store.js';

export function renderGifts(state, { onRequireSignIn, onToast }) {
  const container = document.getElementById('cmp-gifts');
  if (!container) return;

  const { celebration, user, isBirthdayPerson, visibleGifts, giftTeasers } = state;
  const bdayName = celebration.birthdayName || 'Birthday Star';

  let vaultContentHtml = '';

  if (isBirthdayPerson) {
    // UNLOCKED VIEW — ONLY visible to the Birthday Person!
    vaultContentHtml = `
      <div class="vault-status-banner is-unlocked">
        <div class="vault-status-icon">✨</div>
        <div>
          <h3>Your Private Gift Vault is Unlocked, ${escapeHtml(bdayName)}!</h3>
          <p>Only you can see what's inside these boxes. Tap any sealed gift below to unwrap it.</p>
        </div>
      </div>

      ${visibleGifts.length === 0 ? `
        <div class="vault-empty">No gifts have been dropped in yet — check back soon!</div>
      ` : `
        <div class="gifts-grid">
          ${visibleGifts.map((gift) => `
            <article class="gift-card ${gift.unwrapped ? 'is-unwrapped' : 'is-sealed-for-bday'}">
              ${gift.unwrapped ? `
                <div class="gift-ribbon-tag">Unwrapped · From ${escapeHtml(gift.fromName)}</div>
                <h3>${escapeHtml(gift.title)}</h3>
                <p>${escapeHtml(gift.description)}</p>
                ${gift.link ? `<a class="gift-link-btn" href="${escapeAttr(gift.link)}" target="_blank" rel="noopener noreferrer">Open Gift Link →</a>` : ''}
              ` : `
                <div class="gift-box-closed">
                  <div class="gift-wax-seal">🎁</div>
                  <p class="gift-from-teaser">Wrapped with love by <strong>${escapeHtml(gift.fromName)}</strong></p>
                  <button type="button" class="btn btn-gold unwrap-btn" data-gift-id="${escapeAttr(gift.id)}">Tap to Unwrap</button>
                </div>
              `}
            </article>
          `).join('')}
        </div>
      `}
    `;
  } else {
    // LOCKED VIEW — Everyone else sees only sealed mystery boxes (no contents!)
    vaultContentHtml = `
      <div class="vault-status-banner is-locked">
        <div class="vault-status-icon">🔒</div>
        <div>
          <h3>Secret Gift Vault — Locked for ${escapeHtml(bdayName)} Only</h3>
          <p>
            ${user
              ? `You are signed in as <strong>${escapeHtml(user.email)}</strong>. Only <strong>${escapeHtml(bdayName)}</strong> can open and read these gifts.`
              : `Only <strong>${escapeHtml(bdayName)}</strong> can unlock this vault after signing in with Google.`}
          </p>
        </div>
        ${!user ? `<button type="button" class="btn btn-outline-light" id="vaultSignInBtn">Sign in</button>` : ''}
      </div>

      <div class="gifts-grid">
        ${giftTeasers.length === 0 ? `
          <div class="vault-empty">No secret gifts wrapped yet. Be the first crew member to leave one below!</div>
        ` : giftTeasers.map((teaser) => `
          <div class="gift-card is-locked-teaser">
            <div class="gift-ribbon-vertical"></div>
            <div class="gift-ribbon-horizontal"></div>
            <div class="gift-lock-badge">🔒</div>
            <p class="gift-teaser-label">${escapeHtml(teaser.wrappedLabel || 'Wrapped with love')}</p>
            <p class="gift-teaser-from">From <strong>${escapeHtml(teaser.fromName)}</strong></p>
          </div>
        `).join('')}
      </div>
    `;
  }

  container.innerHTML = `
    <section id="gifts" class="vault-section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Private Keepsake Vault</span>
          <h2 class="section-title">Secret Gifts for <em>${escapeHtml(bdayName)}</em></h2>
          <p class="section-desc">
            The crew can wrap and drop gifts here anytime—but only <strong>${escapeHtml(bdayName)}</strong> can open them on their birthday.
          </p>
        </div>

        ${vaultContentHtml}

        <div class="gift-drop-box">
          <h3>Wrap & Keep a Secret Gift</h3>
          <p>Once you wrap it, it locks immediately—not even other crew members can peek inside.</p>

          ${user ? `
            <form id="giftForm">
              <div class="form-row">
                <div class="form-field">
                  <label for="giftTitle">Gift Title</label>
                  <input id="giftTitle" type="text" required maxlength="120" placeholder="e.g. Surprise Dinner Voucher" />
                </div>
                <div class="form-field">
                  <label for="giftFrom">From</label>
                  <input id="giftFrom" type="text" required maxlength="80" value="${escapeAttr(user.displayName || '')}" placeholder="e.g. Sister, Brother, Mom" />
                </div>
              </div>
              <div class="form-field">
                <label for="giftDesc">Secret Gift Message / Clue / Voucher Code</label>
                <textarea id="giftDesc" required maxlength="1500" placeholder="Describe the gift or write where to find it..."></textarea>
              </div>
              <div class="form-field">
                <label for="giftLink">Optional Gift Link (e-card, playlist, photo folder)</label>
                <input id="giftLink" type="url" maxlength="500" placeholder="https://..." />
              </div>
              <div class="composer-actions">
                <button type="submit" class="btn btn-gold">Lock & Wrap Gift</button>
              </div>
            </form>
          ` : `
            <div class="composer-actions">
              <button type="button" class="btn btn-gold" id="giftSignInBtn">Sign in with Google to Leave a Gift</button>
            </div>
          `}
        </div>
      </div>
    </section>
  `;

  document.getElementById('vaultSignInBtn')?.addEventListener('click', onRequireSignIn);
  document.getElementById('giftSignInBtn')?.addEventListener('click', onRequireSignIn);

  document.querySelectorAll('.unwrap-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await unwrapGift(btn.dataset.giftId);
        onToast('Gift unwrapped! Happy Birthday!');
      } catch (err) {
        alert(err.message);
      }
    });
  });

  document.getElementById('giftForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('giftTitle').value;
    const fromName = document.getElementById('giftFrom').value;
    const description = document.getElementById('giftDesc').value;
    const link = document.getElementById('giftLink').value;
    if (!title.trim() || !description.trim() || !fromName.trim()) return;

    try {
      await addSecretGift({ title, description, fromName, link });
      onToast(`Gift wrapped & locked for ${bdayName}!`);
    } catch (err) {
      alert(err.message);
    }
  });
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(str) {
  return escapeHtml(str);
}
