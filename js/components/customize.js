/* ==========================================================================
   HEIRLOOM BIRTHDAY STORY — CUSTOMIZE DRAWER
   Live edit names/dates/wishes and export story.js
   ========================================================================== */

export function initCustomize(STORY) {
  const btn = document.getElementById('customizeBtn');
  const backdrop = document.getElementById('drawerBackdrop');
  const drawer = document.getElementById('customizeDrawer');
  const closeBtn = document.getElementById('drawerClose');
  const cancelBtn = document.getElementById('drawerCancel');
  const saveBtn = document.getElementById('drawerSave');
  const exportBtn = document.getElementById('exportStoryBtn');
  const tabs = document.querySelectorAll('.drawer-tab');
  const panels = document.querySelectorAll('.drawer-tab-panel');

  const fName = document.getElementById('editBirthdayName');
  const fDate = document.getElementById('editBirthDate');
  const fTagline = document.getElementById('editTagline');
  const wishList = document.getElementById('wishEditList');

  if (!btn || !drawer) return;

  function openDrawer() {
    backdrop.classList.add('is-open');
    drawer.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    populateFields();
  }

  function closeDrawer() {
    backdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  btn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  cancelBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeDrawer();
  });

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('is-active'));
      panels.forEach(p => p.classList.remove('is-active'));
      tab.classList.add('is-active');
      const panel = document.getElementById(`panel${tab.dataset.tab.charAt(0).toUpperCase() + tab.dataset.tab.slice(1)}`);
      if (panel) panel.classList.add('is-active');
    });
  });

  function populateFields() {
    if (fName) fName.value = STORY.birthdayPerson.name || '';
    if (fDate) fDate.value = STORY.birthdayPerson.birthDate || '';
    if (fTagline) fTagline.value = STORY.birthdayPerson.tagline || '';
    if (wishList && STORY.wishes) {
      wishList.innerHTML = STORY.wishes.map((w, i) => `
        <div class="form-field">
          <label>Wish from ${w.author}</label>
          <textarea data-wish-index="${i}" rows="3">${w.text}</textarea>
        </div>
      `).join('');
    }
  }

  saveBtn.addEventListener('click', () => {
    if (fName) STORY.birthdayPerson.name = fName.value.trim() || STORY.birthdayPerson.name;
    if (fDate) STORY.birthdayPerson.birthDate = fDate.value.trim() || STORY.birthdayPerson.birthDate;
    if (fTagline) STORY.birthdayPerson.tagline = fTagline.value.trim() || STORY.birthdayPerson.tagline;
    wishList.querySelectorAll('textarea').forEach(ta => {
      const idx = parseInt(ta.dataset.wishIndex, 10);
      if (STORY.wishes[idx]) STORY.wishes[idx].text = ta.value.trim();
    });
    window.location.reload();
    showToast('Changes saved — page will refresh');
    closeDrawer();
  });

  exportBtn.addEventListener('click', () => {
    const storyStr = buildStoryString(STORY);
    const blob = new Blob([storyStr], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'story.js';
    a.click();
    URL.revokeObjectURL(url);
    showToast('story.js downloaded — replace js/data/story.js to keep changes');
  });
}
function buildStoryString(story) {
  const indent = '  ';
  let out = `/* ==========================================================================\n   HEIRLOOM BIRTHDAY STORY — STORY DATA (customized)\n   ========================================================================== */\n\nconst STORY = {\n`;

  out += `${indent}birthdayPerson: {\n`;
  out += `${indent}${indent}name: ${JSON.stringify(story.birthdayPerson.name)},\n`;
  out += `${indent}${indent}nickname: ${JSON.stringify(story.birthdayPerson.nickname)},\n`;
  out += `${indent}${indent}age: ${story.birthdayPerson.age},\n`;
  out += `${indent}${indent}birthDate: ${JSON.stringify(story.birthdayPerson.birthDate)},\n`;
  out += `${indent}${indent}birthYear: ${story.birthdayPerson.birthYear},\n`;
  out += `${indent}${indent}tagline: ${JSON.stringify(story.birthdayPerson.tagline)},\n`;
  out += `${indent}},\n`;

  out += `${indent}prologue: {\n`;
  out += `${indent}${indent}quote: ${JSON.stringify(story.prologue.quote)},\n`;
  out += `${indent}${indent}body: ${JSON.stringify(story.prologue.body)},\n`;
  out += `${indent}${indent}signature: ${JSON.stringify(story.prologue.signature)},\n`;
  out += `${indent}},\n`;

  out += `${indent}chapters: [\n`;
  story.chapters.forEach((ch, i) => {
    out += `${indent}${indent}{\n`;
    out += `${indent}${indent}${indent}id: ${JSON.stringify(ch.id)},\n`;
    out += `${indent}${indent}${indent}title: ${JSON.stringify(ch.title)},\n`;
    out += `${indent}${indent}${indent}subtitle: ${JSON.stringify(ch.subtitle)},\n`;
    out += `${indent}${indent}${indent}accent: ${ch.accent},\n`;
    out += `${indent}${indent}${indent}tint: ${ch.tint},\n`;
    out += `${indent}${indent}${indent}isReverse: ${ch.isReverse},\n`;
    out += `${indent}${indent}${indent}date: ${JSON.stringify(ch.date)},\n`;
    out += `${indent}${indent}${indent}mainPhoto: ${JSON.stringify(ch.mainPhoto)},\n`;
    out += `${indent}${indent}${indent}mainCaption: ${JSON.stringify(ch.mainCaption)},\n`;
    out += `${indent}${indent}${indent}mainDate: ${JSON.stringify(ch.mainDate)},\n`;
    out += `${indent}${indent}${indent}memorySlip: {\n`;
    out += `${indent}${indent}${indent}${indent}label: ${JSON.stringify(ch.memorySlip.label)},\n`;
    out += `${indent}${indent}${indent}${indent}text: ${JSON.stringify(ch.memorySlip.text)},\n`;
    out += `${indent}${indent}${indent}},\n`;
    out += `${indent}${indent}${indent}letter: [\n`;
    ch.letter.forEach((l, li) => {
      out += `${indent}${indent}${indent}${indent}${JSON.stringify(l)}${li < ch.letter.length - 1 ? ',' : ''}\n`;
    });
    out += `${indent}${indent}${indent}],\n`;
    out += `${indent}${indent}${indent}signoff: ${JSON.stringify(ch.signoff)},\n`;
    out += `${indent}${indent}${indent}signedBy: ${JSON.stringify(ch.signedBy)},\n`;
    out += `${indent}${indent}${indent}photos: [\n`;
    ch.photos.forEach((ph, pi) => {
      out += `${indent}${indent}${indent}${indent}{ src: ${JSON.stringify(ph.src)}, caption: ${JSON.stringify(ph.caption)}, date: ${JSON.stringify(ph.date)} }${pi < ch.photos.length - 1 ? ',' : ''}\n`;
    });
    out += `${indent}${indent}${indent}]\n`;
    out += `${indent}${indent}}${i < story.chapters.length - 1 ? ',' : ''}\n`;
  });
  out += `${indent}],\n`;

  out += `${indent}wishes: [\n`;
  story.wishes.forEach((w, i) => {
    out += `${indent}${indent}{\n`;
    out += `${indent}${indent}${indent}author: ${JSON.stringify(w.author)},\n`;
    out += `${indent}${indent}${indent}relation: ${JSON.stringify(w.relation)},\n`;
    out += `${indent}${indent}${indent}text: ${JSON.stringify(w.text)},\n`;
    out += `${indent}${indent}}${i < story.wishes.length - 1 ? ',' : ''}\n`;
  });
  out += `${indent}],\n`;

  out += `${indent}timeline: [\n`;
  story.timeline.forEach((t, i) => {
    out += `${indent}${indent}{ year: ${JSON.stringify(t.year)}, heading: ${JSON.stringify(t.heading)}, photo: ${JSON.stringify(t.photo)}, text: ${JSON.stringify(t.text)} }${i < story.timeline.length - 1 ? ',' : ''}\n`;
  });
  out += `${indent}],\n`;

  out += `${indent}gallery: [\n`;
  story.gallery.forEach((g, i) => {
    out += `${indent}${indent}{ id: ${JSON.stringify(g.id)}, src: ${JSON.stringify(g.src)}, tag: ${JSON.stringify(g.tag)}, caption: ${JSON.stringify(g.caption)}, date: ${JSON.stringify(g.date)}, family: ${JSON.stringify(g.family)} }${i < story.gallery.length - 1 ? ',' : ''}\n`;
  });
  out += `${indent}],\n`;

  out += `${indent}candle: {\n`;
  out += `${indent}${indent}eyebrow: ${JSON.stringify(story.candle.eyebrow)},\n`;
  out += `${indent}${indent}title: ${JSON.stringify(story.candle.title)},\n`;
  out += `${indent}${indent}subtitle: ${JSON.stringify(story.candle.subtitle)},\n`;
  out += `${indent}${indent}hint: ${JSON.stringify(story.candle.hint)},\n`;
  out += `${indent}${indent}blessing: ${JSON.stringify(story.candle.blessing)},\n`;
  out += `${indent}${indent}blessingSign: ${JSON.stringify(story.candle.blessingSign)},\n`;
  out += `${indent}},\n`;

  out += `${indent}meta: {\n`;
  out += `${indent}${indent}siteTitle: ${JSON.stringify(story.meta.siteTitle)},\n`;
  out += `${indent}${indent}familyNames: ${JSON.stringify(story.meta.familyNames)},\n`;
  out += `${indent}},\n`;

  out += `};\n\nexport default STORY;\n`;
  return out;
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
