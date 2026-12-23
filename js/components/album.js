/* ==========================================================================
   HEIRLOOM BIRTHDAY STORY — MEMORY ALBUM
   Filter pills, grid/polaroid toggle, drag-drop add, lightbox navigation
   ========================================================================== */

export function initAlbum(STORY) {
  const { gallery } = STORY;
  const grid = document.getElementById('albumGrid');
  const empty = document.getElementById('albumEmpty');
  const pills = document.querySelectorAll('.filter-pill');
  const viewBtns = document.querySelectorAll('.view-toggle-btn');
  const dropzone = document.getElementById('albumDropzone');
  const fileInput = document.getElementById('addPhotoInput');

  let currentFilter = 'all';
  let currentView = 'grid';
  let items = [...gallery];

  function render() {
    const filtered = currentFilter === 'all'
      ? items
      : items.filter(i => i.tag === currentFilter || i.family === currentFilter);

    if (!grid) return;
    grid.className = `album-grid${currentView === 'polaroid' ? ' is-polaroid' : ''}`;

    if (filtered.length === 0) {
      grid.innerHTML = '';
      if (empty) empty.style.display = 'block';
      return;
    }
    if (empty) empty.style.display = 'none';

    grid.innerHTML = filtered.map((photo, i) => `
      <div class="album-card" data-reveal data-reveal-delay="${(i % 4) * 0.08}s" role="button" tabindex="0">
        <div class="album-card-media">
          <img src="${photo.src}" alt="${photo.caption}" loading="lazy"/>
        </div>
        <div class="album-card-meta">
          <p class="album-card-tag">${photo.family}</p>
          <p class="album-card-caption">${photo.caption}</p>
          <p class="album-card-date">${photo.date}</p>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.album-card').forEach((card, i) => {
      card.addEventListener('click', () => openAlbumLightbox(filtered, i));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') openAlbumLightbox(filtered, i);
      });
    });
  }

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      currentFilter = pill.dataset.filter;
      render();
    });
  });

  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      viewBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      currentView = btn.dataset.view;
      render();
    });
  });
  if (dropzone) {
    ['dragenter', 'dragover'].forEach(evt => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach(evt => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
      });
    });
    dropzone.addEventListener('drop', (e) => {
      const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
      addUserPhotos(files);
    });
  }

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      addUserPhotos(Array.from(e.target.files));
    });
  }

  function addUserPhotos(files) {
    files.forEach((file, i) => {
      const url = URL.createObjectURL(file);
      const id = `user-${Date.now()}-${i}`;
      items.push({ id, src: url, tag: 'family', caption: file.name, date: 'Added today', family: 'Family' });
    });
    render();
    showToast(`${files.length} photo${files.length > 1 ? 's' : ''} added to album`);
  }

  function openAlbumLightbox(list, index) {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    const tagEl = document.getElementById('lightboxTag');
    const titleEl = document.getElementById('lightboxTitle');
    const countEl = document.getElementById('lightboxCount');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    if (!lightbox || !img) return;

    let pos = index;
    function update() {
      const p = list[pos];
      img.src = p.src;
      img.alt = p.caption || '';
      if (tagEl) tagEl.textContent = p.family || '';
      if (titleEl) titleEl.textContent = p.caption || '';
      if (countEl) countEl.textContent = `${pos + 1} / ${list.length}`;
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
    update();

    const onPrev = () => { pos = (pos - 1 + list.length) % list.length; update(); };
    const onNext = () => { pos = (pos + 1) % list.length; update(); };
    const onClose = () => {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
      prevBtn.removeEventListener('click', onPrev);
      nextBtn.removeEventListener('click', onNext);
    };
    prevBtn.addEventListener('click', onPrev);
    nextBtn.addEventListener('click', onNext);
    const lbClose = document.getElementById('lightboxClose');
    lbClose.addEventListener('click', onClose, { once: true });
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) onClose();
    }, { once: true });
  }

  render();
}

function showToast(msg) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast show';
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 350);
  }, 3000);
}
