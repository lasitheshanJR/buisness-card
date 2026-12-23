/* ==========================================================================
   COMPONENT: MEMORY — Timeline of memories
   ========================================================================== */

export function renderMemory(person) {
  const container = document.getElementById('cmp-memory');
  if (!container) return;

  container.innerHTML = `
    <div class="comp-container" id="memory">
      <span class="eyebrow">Memories</span>
      <h2>Our Journey Together</h2>
      <div class="timeline-list" id="timelineList"></div>
    </div>
  `;

  const list = document.getElementById('timelineList');
  if (!list || !person.memories) return;

  list.innerHTML = person.memories.map((m, i) => `
    <div class="timeline-item" style="--reveal-delay:${i * 0.15}s">
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <p class="timeline-year">${m.year}</p>
        <h3 class="timeline-heading">${m.title}</h3>
        <p>${m.text}</p>
      </div>
      <div class="timeline-photo">
        <img src="${m.photo}" alt="${m.title}" loading="lazy"/>
      </div>
    </div>
  `).join('');
}
