/* ==========================================================================
   HEIRLOOM BIRTHDAY STORY — MAIN INTERACTIONS
   Scroll reveal, reading progress, nav state, mobile menu, chapter rendering
   ========================================================================== */

export function initMain(STORY) {
  const { birthdayPerson, prologue, chapters, meta } = STORY;

  const el = (id) => document.getElementById(id);

  // Hero
  if (el('heroName')) el('heroName').textContent = birthdayPerson.name;
  if (el('heroSubtitle')) el('heroSubtitle').textContent = birthdayPerson.tagline;
  if (el('navBrandName')) el('navBrandName').textContent = meta.siteTitle;
  if (el('heroDatePill')) {
    const parts = [];
    if (birthdayPerson.birthDate) parts.push(birthdayPerson.birthDate);
    if (birthdayPerson.birthYear) parts.push(birthdayPerson.birthYear);
    el('heroDatePill').textContent = parts.length ? parts.join(' · ') : 'Celebrating a Beautiful Life';
  }

  const familyStrip = el('heroFamilyStrip');
  if (familyStrip && meta.familyNames) {
    familyStrip.innerHTML = meta.familyNames.map(n => `<span>${n}</span>`).join('');
  }

  // Prologue
  if (el('prologueQuote')) el('prologueQuote').textContent = prologue.quote;
  if (el('prologueBody')) el('prologueBody').textContent = prologue.body;
  if (el('prologueSignature')) el('prologueSignature').textContent = prologue.signature;

  const chapterIndexGrid = el('chapterIndexGrid');
  if (chapterIndexGrid && chapters) {
    chapterIndexGrid.innerHTML = chapters.map((ch, i) => `
      <article class="chapter-index-card" style="--chapter-accent:${ch.accent}">
        <div class="chapter-index-thumb">
          <img src="${ch.mainPhoto}" alt="${ch.title}" loading="lazy"/>
        </div>
        <p class="chapter-index-num">0${i + 1}</p>
        <h3 class="chapter-index-title">${ch.title}</h3>
        <p class="chapter-index-sub">${ch.subtitle}</p>
        <a href="#chapter-${ch.id}" class="chapter-index-arrow">Open chapter <span>→</span></a>
      </article>
    `).join('');
  }

  renderChapters(chapters);
  renderTimeline(STORY.timeline);

  if (el('footerName')) el('footerName').textContent = birthdayPerson.name;
  /* --------------------------------------------------------------
     Scroll reveal observer
     -------------------------------------------------------------- */
  const observerOptions = { threshold: 0.12, rootMargin: '0px 0px -60px 0px' };
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

  /* --------------------------------------------------------------
     Reading progress bar
     -------------------------------------------------------------- */
  const progress = document.getElementById('readingProgress');
  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height ? (winScroll / height) * 100 : 0;
    if (progress) progress.style.width = `${scrolled}%`;
  });

  /* --------------------------------------------------------------
     Nav scroll state + active link highlight
     -------------------------------------------------------------- */
  const nav = document.getElementById('siteNav');
  const navLinks = document.getElementById('navLinks');
  window.addEventListener('scroll', () => {
    if (nav) {
      if (window.scrollY > 60) nav.classList.add('is-scrolled');
      else nav.classList.remove('is-scrolled');
    }
    if (navLinks) {
      const sections = ['hero', 'prologue', 'chapters', 'timeline', 'album', 'wishes', 'candle'];
      let current = 'hero';
      sections.forEach(sec => {
        const section = document.getElementById(sec);
        if (section && window.scrollY >= section.offsetTop - 150) current = sec;
      });
      navLinks.querySelectorAll('a').forEach(a => {
        a.classList.toggle('is-active', a.getAttribute('href') === `#${current}`);
      });
    }
  });

  /* --------------------------------------------------------------
     Mobile menu toggle
     -------------------------------------------------------------- */
  const mobileToggle = document.getElementById('navMobileToggle');
  const mobileMenu = document.getElementById('navMobileMenu');
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileMenu.classList.remove('is-open'));
    });
  }

  /* --------------------------------------------------------------
     Wax-seal letter toggle
     -------------------------------------------------------------- */
  document.querySelectorAll('.wax-seal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const sheet = btn.closest('.letter-sheet');
      const isSealed = sheet.classList.toggle('is-sealed');
      btn.textContent = isSealed ? 'Show less' : 'Read the full letter';
      btn.setAttribute('aria-expanded', String(!isSealed));
    });
  });

  /* --------------------------------------------------------------
     Chapter hero frame click -> lightbox
     -------------------------------------------------------------- */
  document.querySelectorAll('.chapter-hero-frame').forEach(frame => {
    frame.addEventListener('click', () => {
      const img = frame.querySelector('img');
      if (img) openLightbox(img.src, img.alt);
    });
  });

  function renderChapters(chapters) {
    chapters.forEach((ch, i) => {
      const p = `chap${i + 1}`;
      const set = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
      const setHTML = (id, val) => { const e = document.getElementById(id); if (e) e.innerHTML = val; };

      const mainImg = document.getElementById(`${p}MainPhoto`);
      const mainCap = document.getElementById(`${p}MainCaption`);
      const mainDate = document.getElementById(`${p}MainDate`);
      if (mainImg && ch.mainPhoto) mainImg.src = ch.mainPhoto;
      if (mainCap) mainCap.textContent = ch.mainCaption;
      if (mainDate) mainDate.textContent = ch.mainDate;

      set(`${p}Title`, ch.title);
      set(`${p}Subtitle`, ch.subtitle);
      set(`${p}Date`, ch.date);
      set(`${p}OpeningQuote`, '"');
      setHTML(`${p}LetterBody`, ch.letter.map(t => `<p>${t}</p>`).join(''));
      set(`${p}SignoffClosing`, ch.signoff);
      set(`${p}SignoffName`, ch.signedBy);
      set(`${p}SlipLabel`, ch.memorySlip.label);
      set(`${p}SlipText`, ch.memorySlip.text);

      const miniGallery = document.getElementById(`${p}MiniGallery`);
      if (miniGallery && ch.photos) {
        miniGallery.innerHTML = ch.photos.map((photo, pi) => `
          <div class="mini-polaroid" role="button" tabindex="0">
            <img src="${photo.src}" alt="${photo.caption}" loading="lazy"/>
            <span>${photo.caption}</span>
          </div>
        `).join('');
        miniGallery.querySelectorAll('.mini-polaroid').forEach(polaroid => {
          polaroid.addEventListener('click', () => {
            const img = polaroid.querySelector('img');
            if (img) openLightbox(img.src, img.alt);
          });
          polaroid.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
              const img = polaroid.querySelector('img');
              if (img) openLightbox(img.src, img.alt);
            }
          });
        });
      }
    });
  }

  function renderTimeline(events) {
    const list = document.getElementById('timelineList');
    if (!list || !events) return;
    list.innerHTML = events.map((ev, i) => `
      <div class="timeline-item" data-reveal data-reveal-delay="${i * 0.1}s">
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <p class="timeline-year">${ev.year}</p>
          <h3 class="timeline-heading">${ev.heading}</h3>
          <p>${ev.text}</p>
        </div>
        <div class="timeline-photo">
          <img src="${ev.photo}" alt="${ev.heading}" loading="lazy"/>
          <figcaption>${ev.year}</figcaption>
        </div>
      </div>
    `).join('');
  }

  /* --------------------------------------------------------------
     Lightbox
     -------------------------------------------------------------- */
  window.openLightbox = (src, alt) => {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    if (!lightbox || !img) return;
    img.src = src;
    img.alt = alt || '';
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const lbClose = document.getElementById('lightboxClose');
  const lightbox = document.getElementById('lightbox');
  if (lbClose && lightbox) {
    lbClose.addEventListener('click', () => {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    });
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });
  };
}
