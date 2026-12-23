/* ==========================================================================
   COMPONENT: NAVIGATION (simple, minimal)
   ========================================================================== */

export function renderNav() {
  const container = document.getElementById('cmp-nav');
  if (!container) return;

  container.innerHTML = `
    <nav class="site-nav">
      <div class="nav-brand">
        <span class="nav-brand-dot"></span>
        <span id="navBrandName">Birthday</span>
      </div>
      <div class="nav-links">
        <a href="#hero">Home</a>
        <a href="#album">Album</a>
        <a href="#memory">Memories</a>
        <a href="#wishes">Wishes</a>
        <a href="#gifts">Gifts</a>
      </div>
    </nav>
  `;

  const brand = document.getElementById('navBrandName');
  if (brand) brand.textContent = document.getElementById('pageTitle')?.textContent || 'Birthday';
}