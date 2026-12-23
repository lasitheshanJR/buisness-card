/* ==========================================================================
   COMPONENT: WISHES — Birthday wishes from family
   ========================================================================== */

export function renderWishes(person) {
  const container = document.getElementById('cmp-wishes');
  if (!container) return;

  container.innerHTML = `
    <div class="comp-container" id="wishes">
      <span class="eyebrow">Family Wishes</span>
      <h2>Messages for ${person.display_name}</h2>
      <div class="wishes-grid" id="wishesGrid"></div>
    </div>
  `;

  const grid = document.getElementById('wishesGrid');
  if (!grid || !person.wishes) return;

  grid.innerHTML = person.wishes.map((w, i) => `
    <div class="wish-card" style="--reveal-delay:${i * 0.1}s">
      <div class="wish-card-text">“${w.text}”</div>
      <div class="wish-card-footer">
        <p class="wish-card-author">${w.from}</p>
      </div>
    </div>
  `).join('');
}
