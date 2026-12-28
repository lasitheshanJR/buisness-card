/* ==========================================================================
   COMPONENT: HERO — Main Photo + Birthday Person Spotlight + Emotional Wish
   ========================================================================== */

export function renderHero(state) {
  const container = document.getElementById('cmp-hero');
  if (!container) return;

  const { celebration, giftTeasers, isBirthdayPerson } = state;
  const name = celebration.birthdayName || 'Someone Special';
  const giftCount = giftTeasers.length;

  container.innerHTML = `
    <section id="hero" class="hero">
      <div class="hero-media">
        <img src="${escapeAttr(celebration.heroPhoto || 'assets/photos/hero.jpg')}" alt="${escapeAttr(name)}" />
      </div>
      <div class="hero-overlay"></div>
      <div class="hero-inner">
        <div class="hero-date-pill">${escapeHtml(celebration.birthdayDate || 'Today')} · ${escapeHtml(celebration.role || 'Family Crew')}</div>
        <div class="hero-eyebrow">Today belongs only to</div>
        <h1 class="hero-title">${escapeHtml(name)} ${celebration.age ? `<em>· ${escapeHtml(String(celebration.age))}</em>` : ''}</h1>
        <p class="hero-subtitle">${escapeHtml(celebration.tagline || 'A collection of our favorite memories, wishes, and secret gifts.')}</p>
        <div class="hero-actions">
          <a href="#wishes" class="btn btn-gold">Read Family Wishes</a>
          <a href="#gifts" class="btn btn-outline-light">
            ${isBirthdayPerson ? `Unwrap Your ${giftCount} Gift${giftCount === 1 ? '' : 's'}` : `${giftCount} Secret Gift${giftCount === 1 ? '' : 's'} Locked`}
          </a>
        </div>
      </div>
    </section>
  `;

  document.title = `Happy Birthday, ${name}`;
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
