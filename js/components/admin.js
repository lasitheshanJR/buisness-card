/* ==========================================================================
   COMPONENT: CREW ADMIN STUDIO + DEMO SIGN-IN MODAL
   - Admin assigns who the Birthday Person is (Name, Google Email, Date, Photo).
   - Only that assigned email can unlock the Secret Gift Vault!
   ========================================================================== */

import { updateCelebration, signInWithGoogle, resetDemoData } from '../services/store.js';

export function renderModals(state, { onToast }) {
  ensureContainers();
  renderAdminDrawer(state, { onToast });
  renderDemoSignInModal(state, { onToast });
}

export function openAdminDrawer() {
  document.getElementById('adminBackdrop')?.classList.add('is-open');
  document.getElementById('adminDrawer')?.classList.add('is-open');
}

export function closeAdminDrawer() {
  document.getElementById('adminBackdrop')?.classList.remove('is-open');
  document.getElementById('adminDrawer')?.classList.remove('is-open');
}

export function openDemoSignInModal() {
  document.getElementById('demoSignInModal')?.classList.add('is-open');
}

export function closeDemoSignInModal() {
  document.getElementById('demoSignInModal')?.classList.remove('is-open');
}

function ensureContainers() {
  if (!document.getElementById('adminBackdrop')) {
    const backdrop = document.createElement('div');
    backdrop.id = 'adminBackdrop';
    backdrop.className = 'drawer-backdrop';
    backdrop.addEventListener('click', closeAdminDrawer);
    document.body.appendChild(backdrop);
  }
  if (!document.getElementById('adminDrawer')) {
    const drawer = document.createElement('aside');
    drawer.id = 'adminDrawer';
    drawer.className = 'drawer';
    document.body.appendChild(drawer);
  }
  if (!document.getElementById('demoSignInModal')) {
    const modal = document.createElement('div');
    modal.id = 'demoSignInModal';
    modal.className = 'demo-modal';
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeDemoSignInModal();
    });
    document.body.appendChild(modal);
  }
}

function renderAdminDrawer(state, { onToast }) {
  const drawer = document.getElementById('adminDrawer');
  if (!drawer) return;

  const { celebration, isAdmin, mode } = state;
  if (!isAdmin) {
    drawer.innerHTML = '';
    return;
  }

  drawer.innerHTML = `
    <div class="drawer-header">
      <h2>Crew Admin Studio</h2>
      <button type="button" class="drawer-close" id="closeAdminBtn" aria-label="Close">×</button>
    </div>

    <div class="drawer-body">
      <div class="drawer-note">
        Assign today's Birthday Person below. <strong>Only the Google email you assign</strong> will be able to unlock and view the Secret Gift Vault.
      </div>

      <form id="adminAssignForm">
        <div class="form-field">
          <label for="admName">Birthday Person's Name</label>
          <input id="admName" type="text" required value="${escapeAttr(celebration.birthdayName)}" placeholder="e.g. Mom, Father, Maya" />
        </div>

        <div class="form-field">
          <label for="admEmail">Birthday Person's Google Email (Unlocks Gifts)</label>
          <input id="admEmail" type="email" required value="${escapeAttr(celebration.birthdayEmail)}" placeholder="person@gmail.com" />
        </div>

        <div class="form-row">
          <div class="form-field">
            <label for="admDate">Birthday Date</label>
            <input id="admDate" type="text" value="${escapeAttr(celebration.birthdayDate)}" placeholder="e.g. 23 December" />
          </div>
          <div class="form-field">
            <label for="admRole">Role in Crew</label>
            <input id="admRole" type="text" value="${escapeAttr(celebration.role)}" placeholder="e.g. Father, Mom, Sister" />
          </div>
        </div>

        <div class="form-field">
          <label for="admAge">Turning Age (optional)</label>
          <input id="admAge" type="text" value="${escapeAttr(celebration.age)}" placeholder="e.g. 52" />
        </div>

        <div class="form-field">
          <label for="admTagline">Emotional Headline / Tagline</label>
          <textarea id="admTagline" rows="2">${escapeHtml(celebration.tagline)}</textarea>
        </div>

        <div class="form-field">
          <label for="admPhoto">Main Hero Photo Path or URL</label>
          <input id="admPhoto" type="text" value="${escapeAttr(celebration.heroPhoto)}" placeholder="assets/photos/chapter-mom.jpg" />
        </div>

        <div class="form-field">
          <label for="admPhotoUpload">Or Upload New Main Photo</label>
          <input id="admPhotoUpload" type="file" accept="image/*" />
        </div>

        <div class="drawer-footer" style="padding: 12px 0 0; border: none; background: transparent;">
          <button type="submit" class="btn btn-primary">Save & Assign Birthday</button>
          ${mode === 'demo' ? `<button type="button" class="btn btn-outline" id="resetDemoBtn">Reset Demo</button>` : ''}
        </div>
      </form>
    </div>
  `;

  document.getElementById('closeAdminBtn')?.addEventListener('click', closeAdminDrawer);

  document.getElementById('admPhotoUpload')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 1400 / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        document.getElementById('admPhoto').value = canvas.toDataURL('image/jpeg', 0.82);
        onToast('Main photo ready — click Save & Assign!');
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('adminAssignForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await updateCelebration({
        birthdayName: document.getElementById('admName').value.trim(),
        birthdayEmail: document.getElementById('admEmail').value.trim().toLowerCase(),
        birthdayDate: document.getElementById('admDate').value.trim(),
        role: document.getElementById('admRole').value.trim(),
        age: document.getElementById('admAge').value.trim(),
        tagline: document.getElementById('admTagline').value.trim(),
        heroPhoto: document.getElementById('admPhoto').value.trim(),
      });
      closeAdminDrawer();
      onToast('Birthday Person updated!');
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById('resetDemoBtn')?.addEventListener('click', () => {
    resetDemoData();
    closeAdminDrawer();
    onToast('Demo data reset to defaults.');
  });
}

function renderDemoSignInModal(state, { onToast }) {
  const modal = document.getElementById('demoSignInModal');
  if (!modal) return;

  const { celebration } = state;

  modal.innerHTML = `
    <div class="demo-modal-card">
      <button type="button" class="drawer-close demo-modal-close" id="closeDemoModalBtn">×</button>
      <span class="eyebrow left">Preview Sign-In</span>
      <h3>Choose a Role to Test</h3>
      <p>
        Firebase keys aren't pasted yet, so you can preview all 3 Google Sign-In roles right here.
        (See <code>FIREBASE_SETUP.md</code> to connect real Google accounts.)
      </p>
      <div class="demo-role-list">
        <button type="button" class="demo-role-btn" data-role="birthday">
          <strong>🎁 ${escapeHtml(celebration.birthdayName)} (Birthday Person)</strong>
          <span>${escapeHtml(celebration.birthdayEmail)} — Unlocks & unwraps secret gifts!</span>
        </button>
        <button type="button" class="demo-role-btn" data-role="admin">
          <strong>👑 Crew Admin</strong>
          <span>${escapeHtml(celebration.adminEmails[0])} — Assigns who the birthday person is</span>
        </button>
        <button type="button" class="demo-role-btn" data-role="crew">
          <strong>💌 Sister / Family Crew</strong>
          <span>sister@familycrew.com — Can post wishes & wrap gifts (cannot peek inside gifts!)</span>
        </button>
      </div>
    </div>
  `;

  document.getElementById('closeDemoModalBtn')?.addEventListener('click', closeDemoSignInModal);
  modal.querySelectorAll('.demo-role-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await signInWithGoogle(btn.dataset.role);
      closeDemoSignInModal();
      onToast('Signed in (Preview Mode)');
    });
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
