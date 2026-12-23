/* ==========================================================================
   HEIRLOOM BIRTHDAY STORY — FAMILY WISHES
   Renders component-wise wish cards and handles the wish composer form
   ========================================================================== */

export function initWishes(STORY) {
  const { wishes } = STORY;
  const grid = document.getElementById('wishesGrid');
  const form = document.getElementById('wishForm');

  // Render pre-written wishes
  if (grid && wishes) {
    grid.innerHTML = wishes.map((w, i) => `
      <div class="wish-card" data-reveal data-reveal-delay="${i * 0.1}s">
        <div class="wish-card-text">${w.text}</div>
        <div class="wish-card-footer">
          <div>
            <p class="wish-card-author">${w.author}</p>
            <p class="wish-card-relation">${w.relation}</p>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Wish composer form
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const author = document.getElementById('wishAuthor').value.trim();
      const relation = document.getElementById('wishRelation').value.trim();
      const text = document.getElementById('wishText').value.trim();

      if (!author || !relation || !text) return;

      const card = document.createElement('div');
      card.className = 'wish-card';
      card.setAttribute('data-reveal', '');
      card.innerHTML = `
        <div class="wish-card-text">${text}</div>
        <div class="wish-card-footer">
          <div>
            <p class="wish-card-author">${author}</p>
            <p class="wish-card-relation">${relation}</p>
          </div>
        </div>
      `;
      grid.prepend(card);

      // Re-observe for reveal animation
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
      observer.observe(card);

      form.reset();
      showToast('Your wish has been added to the wall 💌');
    });
  }
}

function showToast(msg) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast show';
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 350);
  }, 3000);
}