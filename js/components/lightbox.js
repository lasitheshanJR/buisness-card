/* ==========================================================================
   COMPONENT: LIGHTBOX — Fullscreen Photo Viewer
   ========================================================================== */

let currentIndex = 0;
let photosRef = [];
let boundKeys = false;

export function openLightbox(photos, index = 0) {
  photosRef = photos || [];
  if (!photosRef.length) return;
  currentIndex = Math.max(0, Math.min(index, photosRef.length - 1));
  ensureModal();
  renderCurrent();
  document.getElementById('photoLightbox')?.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

export function closeLightbox() {
  document.getElementById('photoLightbox')?.classList.remove('is-open');
  document.body.style.overflow = '';
}

function ensureModal() {
  if (document.getElementById('photoLightbox')) return;
  const el = document.createElement('div');
  el.id = 'photoLightbox';
  el.className = 'lightbox';
  el.innerHTML = `
    <button type="button" class="lightbox-btn lightbox-close" aria-label="Close">×</button>
    <button type="button" class="lightbox-btn lightbox-prev" aria-label="Previous">‹</button>
    <div class="lightbox-inner">
      <img class="lightbox-img" id="lbImg" src="" alt="" />
      <div class="lightbox-caption">
        <div class="tag" id="lbDate"></div>
        <div class="title" id="lbCaption"></div>
        <div class="count" id="lbCount"></div>
      </div>
    </div>
    <button type="button" class="lightbox-btn lightbox-next" aria-label="Next">›</button>
  `;
  document.body.appendChild(el);

  el.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  el.querySelector('.lightbox-prev').addEventListener('click', () => step(-1));
  el.querySelector('.lightbox-next').addEventListener('click', () => step(1));
  el.addEventListener('click', (e) => {
    if (e.target === el) closeLightbox();
  });

  if (!boundKeys) {
    boundKeys = true;
    document.addEventListener('keydown', (e) => {
      if (!el.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }
}

function step(delta) {
  if (!photosRef.length) return;
  currentIndex = (currentIndex + delta + photosRef.length) % photosRef.length;
  renderCurrent();
}

function renderCurrent() {
  const item = photosRef[currentIndex];
  if (!item) return;
  document.getElementById('lbImg').src = item.src;
  document.getElementById('lbCaption').textContent = item.caption || '';
  document.getElementById('lbDate').textContent = item.date || 'Memory';
  document.getElementById('lbCount').textContent = `${currentIndex + 1} / ${photosRef.length}`;
}
