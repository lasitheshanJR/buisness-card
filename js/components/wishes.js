/* ==========================================================================
   COMPONENT: WISHES — Emotional Family & Crew Birthday Wishes
   ========================================================================== */

import { addWish } from '../services/store.js';

export function renderWishes(state, { onRequireSignIn, onToast }) {
  const container = document.getElementById('cmp-wishes');
  if (!container) return;

  const { celebration, wishes, user } = state;
  const name = celebration.birthdayName || 'You';

  container.innerHTML = `
    <section id="wishes" class="wishes-section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Heartfelt Letters</span>
          <h2 class="section-title">Birthday Wishes for <em>${escapeHtml(name)}</em></h2>
          <p class="section-desc">Words from Mom, Father, Sister, Brother & the people who love you most.</p>
        </div>

        <div class="wishes-grid" id="wishesGrid">
          ${wishes.map((w) => `
            <article class="wish-card">
              <p class="wish-card-text">${escapeHtml(w.text)}</p>
              <div class="wish-card-footer">
                <span class="wish-card-author">${escapeHtml(w.from)}</span>
                <span class="wish-card-relation">${escapeHtml(w.relation || 'Family')}</span>
              </div>
            </article>
          `).join('')}
        </div>

        <div class="wish-composer">
          <h3>Leave a Birthday Wish</h3>
          <p>${user ? `Signed in as <strong>${escapeHtml(user.displayName)}</strong> — your wish will stay on ${escapeHtml(name)}'s wall.` : 'Sign in with Google to add your personal birthday wish to the wall.'}</p>

          ${user ? `
            <form id="wishForm">
              <div class="form-row">
                <div class="form-field">
                  <label for="wishFrom">Your Name</label>
                  <input id="wishFrom" type="text" required maxlength="80" value="${escapeAttr(user.displayName || '')}" placeholder="e.g. Mom, Sister, Alex" />
                </div>
                <div class="form-field">
                  <label for="wishRelation">Relation / Crew Role</label>
                  <select id="wishRelation">
                    <option value="Mom">Mom</option>
                    <option value="Father">Father</option>
                    <option value="Sister">Sister</option>
                    <option value="Brother">Brother</option>
                    <option value="Family">Family</option>
                    <option value="Crew">Crew Friend</option>
                  </select>
                </div>
              </div>
              <div class="form-field">
                <label for="wishText">Your Emotional Wish</label>
                <textarea id="wishText" required maxlength="1500" placeholder="Write something they will remember forever..."></textarea>
              </div>
              <div class="composer-actions">
                <button type="submit" class="btn btn-primary">Post Birthday Wish</button>
              </div>
            </form>
          ` : `
            <div class="composer-actions">
              <button type="button" class="btn btn-primary" id="wishSignInBtn">Sign in with Google to Write a Wish</button>
            </div>
          `}
        </div>
      </div>
    </section>
  `;

  document.getElementById('wishSignInBtn')?.addEventListener('click', onRequireSignIn);

  document.getElementById('wishForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const from = document.getElementById('wishFrom').value;
    const relation = document.getElementById('wishRelation').value;
    const text = document.getElementById('wishText').value;
    if (!from.trim() || !text.trim()) return;

    try {
      await addWish({ from, relation, text });
      onToast('Your birthday wish has been posted!');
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
