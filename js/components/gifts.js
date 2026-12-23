/* ==========================================================================
   COMPONENT: GIFTS — Gift ideas for the birthday person
   ========================================================================== */

export function renderGifts(person) {
  const container = document.getElementById('cmp-gifts');
  if (!container) return;

  container.innerHTML = `
    <div class="comp-container" id="gifts">
      <span class="eyebrow">Gift Ideas</span>
      <h2>What to Give ${person.display_name}</h2>
      <div class="gifts-grid" id="giftsGrid"></div>
    </div>
  `;

  const grid = document.getElementById('giftsGrid');
  if (!grid || !person.gifts) return;

  grid.innerHTML = person.gifts.map((g, i) => `
    <div class="gift-card" style="--reveal-delay:${i * 0.1}s">
      <h3>${g.name}</h3>
      <p>${g.description}</p>
    </div>
  `).join('');
}
