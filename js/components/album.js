/* ==========================================================================
   COMPONENT: ALBUM — Photos for the birthday person
   ========================================================================== */

export function renderAlbum(person) {
  const container = document.getElementById('cmp-album');
  if (!container) return;

  container.innerHTML = `
    <div class="comp-container">
      <span class="eyebrow">Photo Album</span>
      <h2>Memories in Photos</h2>
      <div class="album-grid" id="albumGrid"></div>
    </div>
  `;

  const grid = document.getElementById('albumGrid');
  if (!grid || !person.gallery) return;

  grid.innerHTML = person.gallery.map((photo, i) => `
    <div class="album-card" style="--reveal-delay:${i * 0.1}s">
      <div class="album-card-media">
        <img src="${photo.src}" alt="${photo.caption}" loading="lazy"/>
      </div>
      <div class="album-card-meta">
        <p class="album-card-caption">${photo.caption}</p>
        <p class="album-card-date">${photo.date}</p>
      </div>
    </div>
  `).join('');
}
