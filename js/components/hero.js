/* ==========================================================================
   COMPONENT: HERO — One birthday person
   ========================================================================== */

export function renderHero(person) {
  const container = document.getElementById('cmp-hero');
  if (!container) return;

  const name = person.display_name || `${person.first_name} ${person.last_name}`;
  const dob = person.dob ? new Date(person.dob) : null;
  const age = person.age || (dob ? Math.floor((Date.now() - dob) / (365.25 * 24 * 60 * 60 * 1000)) : null);

  container.innerHTML = `
    <section id="hero" class="hero">
      <div class="hero-media">
        <img src="${person.hero_photo}" alt="Birthday hero" loading="lazy"/>
      </div>
      <div class="hero-overlay"></div>
      <div class="hero-inner">
        <div class="hero-date-pill">${person.birthday_today}</div>
        <div class="hero-eyebrow">Happy Birthday</div>
        <h1 class="hero-title">${name} <em>${age ? `— turning ${age}` : ''}</em></h1>
        <p class="hero-subtitle">${person.tagline}</p>
        <div class="hero-family-strip">
          <span>${person.profile.role}</span>
          <span>·</span>
          <span>${person.profile.department}</span>
        </div>
      </div>
    </section>
  `;
}