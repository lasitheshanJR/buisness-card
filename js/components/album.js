/* ==========================================================================
   COMPONENT: ALBUM — Curated Little Photo Gallery + Lightbox + Upload
   ========================================================================== */

import { addGalleryPhoto } from '../services/store.js';
import { openLightbox } from './lightbox.js';

export function renderAlbum(state, { onRequireSignIn, onToast }) {
  const container = document.getElementById('cmp-album');
  if (!container) return;

  const { gallery, user, celebration } = state;

  container.innerHTML = `
    <section id="album" class="album-section">
      <div class="container">
        <div class="album-header-row">
          <div>
            <span class="eyebrow left">Little Gallery</span>
            <h2 class="section-title">Captured Moments with <em>${escapeHtml(celebration.birthdayName || 'You')}</em></h2>
          </div>
          <div class="album-header-actions">
            ${user ? `
              <label class="add-photo-label" title="Add a photo to the gallery">
                <span>+ Add Photo</span>
                <input type="file" id="albumUploadInput" accept="image/*" />
              </label>
            ` : `
              <button type="button" class="btn btn-outline" id="albumSignInBtn">Sign in to Add Photo</button>
            `}
          </div>
        </div>

        <div class="album-grid is-polaroid" id="albumGrid">
          ${gallery.map((photo, idx) => `
            <button type="button" class="album-card" data-idx="${idx}" aria-label="View photo ${escapeAttr(photo.caption)}">
              <div class="album-card-media">
                <img src="${escapeAttr(photo.src)}" alt="${escapeAttr(photo.caption)}" loading="lazy" />
              </div>
              <div class="album-card-meta">
                <p class="album-card-caption">${escapeHtml(photo.caption || 'Sweet memory')}</p>
                <p class="album-card-date">${escapeHtml(photo.date || 'Always')}</p>
              </div>
            </button>
          `).join('')}
        </div>
      </div>
    </section>
  `;

  document.getElementById('albumSignInBtn')?.addEventListener('click', onRequireSignIn);

  document.querySelectorAll('#albumGrid .album-card').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.idx);
      openLightbox(gallery, idx);
    });
  });

  document.getElementById('albumUploadInput')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImage(file, 1100, 0.8);
      const caption = prompt('Add a short caption for this photo:', file.name.replace(/\.[^/.]+$/, '')) || 'Family Moment';
      const date = prompt('When was this taken? (optional)', 'Memory') || 'Memory';
      await addGalleryPhoto({ src: compressed, caption, date });
      onToast('Photo added to the gallery!');
    } catch (err) {
      alert(err.message || 'Could not add photo.');
    } finally {
      e.target.value = '';
    }
  });
}

function compressImage(file, maxDim = 1100, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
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
