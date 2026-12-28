/* ==========================================================================
   UNIFIED DATA & AUTH STORE (Firebase Google Sign-In + Firestore + Demo Mode)
   Automatically uses real Firebase when configured in firebase-config.js,
   and falls back to an interactive Demo Mode (localStorage) otherwise.
   ========================================================================== */

import { FIREBASE_CONFIG, ADMIN_EMAILS, isFirebaseConfigured } from '../data/firebase-config.js';
import { PERSON } from '../data/person.js';

const DEMO_STORAGE_KEY = 'birthday_crew_demo_v1';

const listeners = new Set();

const state = {
  mode: isFirebaseConfigured() ? 'firebase' : 'demo',
  ready: false,
  user: null, // { uid, displayName, email, photoURL }
  celebration: {
    birthdayName: PERSON.display_name || `${PERSON.first_name} ${PERSON.last_name}`,
    birthdayEmail: PERSON.birthday_email || 'father@familycrew.com',
    birthdayDate: PERSON.birthday_today || '23 December',
    age: PERSON.age || '',
    role: PERSON.profile?.role || 'Father',
    tagline: PERSON.tagline || '',
    heroPhoto: PERSON.hero_photo || 'assets/photos/chapter-father.jpg',
    adminEmails: ADMIN_EMAILS.map((e) => e.toLowerCase()),
  },
  wishes: [],
  gallery: [],
  gifts: [],       // Full gift objects (only populated if current user IS the birthday person!)
  giftTeasers: [], // Public wrapped-gift count/sender metadata (safe for everyone to see)
};

function notify() {
  listeners.forEach((fn) => fn(getSnapshot()));
}

export function subscribe(fn) {
  listeners.add(fn);
  fn(getSnapshot());
  return () => listeners.delete(fn);
}

export function getSnapshot() {
  const email = (state.user?.email || '').toLowerCase();
  const bdayEmail = (state.celebration.birthdayEmail || '').toLowerCase();
  const admins = (state.celebration.adminEmails || ADMIN_EMAILS).map((e) => e.toLowerCase());

  const isBirthdayPerson = Boolean(email && bdayEmail && email === bdayEmail);
  const isAdmin = Boolean(email && admins.includes(email));

  return {
    ...state,
    isBirthdayPerson,
    isAdmin,
    visibleGifts: isBirthdayPerson ? state.gifts : [],
  };
}

/* ==========================================================================
   DEMO MODE (Runs locally until Firebase keys are added)
   ========================================================================== */
function loadDemoState() {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state.user = parsed.user || null;
      if (parsed.celebration) state.celebration = parsed.celebration;
      state.wishes = parsed.wishes || [];
      state.gallery = parsed.gallery || [];
      state.gifts = parsed.gifts || [];
      state.giftTeasers = parsed.giftTeasers || [];
      return;
    }
  } catch (_) {
    // Ignore corrupt localStorage
  }

  // Seed starter data from person.js
  state.wishes = (PERSON.wishes || []).map((w, idx) => ({
    id: `seed-wish-${idx}`,
    from: w.from,
    relation: w.relation || 'Family',
    text: w.text,
    authorEmail: '',
  }));

  state.gallery = (PERSON.gallery || []).map((g, idx) => ({
    id: `seed-photo-${idx}`,
    src: g.src,
    caption: g.caption,
    date: g.date || 'Memory',
  }));

  state.gifts = (PERSON.gifts || []).map((g, idx) => ({
    id: `seed-gift-${idx}`,
    title: g.name,
    description: g.description,
    fromName: g.fromName || 'Family Crew',
    link: g.link || '',
    unwrapped: false,
  }));

  state.giftTeasers = state.gifts.map((g) => ({
    id: g.id,
    fromName: g.fromName,
    wrappedLabel: 'Wrapped with love',
  }));

  saveDemoState();
}

function saveDemoState() {
  if (state.mode !== 'demo') return;
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify({
      user: state.user,
      celebration: state.celebration,
      wishes: state.wishes,
      gallery: state.gallery,
      gifts: state.gifts,
      giftTeasers: state.giftTeasers,
    }));
  } catch (_) {
    // Ignore quota errors on large local uploads
  }
}

/* ==========================================================================
   FIREBASE MODE (Dynamic CDN import — zero build step required)
   ========================================================================== */
let fb = null;
let unsubGifts = null;

async function initFirebase() {
  const [appMod, authMod, fsMod] = await Promise.all([
    import('https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js'),
    import('https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js'),
  ]);

  const app = appMod.initializeApp(FIREBASE_CONFIG);
  const auth = authMod.getAuth(app);
  const db = fsMod.getFirestore(app);
  const provider = new authMod.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  fb = { app, auth, db, provider, authMod, fsMod };

  // Listen to public celebration config
  fsMod.onSnapshot(fsMod.doc(db, 'config', 'celebration'), (snap) => {
    if (snap.exists()) {
      state.celebration = { ...state.celebration, ...snap.data() };
      syncPrivateGiftsListener();
      notify();
    }
  });

  // Listen to public wishes
  const wishesQ = fsMod.query(fsMod.collection(db, 'wishes'), fsMod.orderBy('createdAt', 'desc'));
  fsMod.onSnapshot(wishesQ, (snap) => {
    state.wishes = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    notify();
  });

  // Listen to public gallery
  const galleryQ = fsMod.query(fsMod.collection(db, 'gallery'), fsMod.orderBy('createdAt', 'desc'));
  fsMod.onSnapshot(galleryQ, (snap) => {
    state.gallery = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    notify();
  });

  // Listen to public wrapped-gift teasers (no secret contents!)
  const teaserQ = fsMod.query(fsMod.collection(db, 'giftTeasers'), fsMod.orderBy('createdAt', 'desc'));
  fsMod.onSnapshot(teaserQ, (snap) => {
    state.giftTeasers = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    notify();
  });

  // Auth listener
  authMod.onAuthStateChanged(auth, (user) => {
    state.user = user
      ? {
          uid: user.uid,
          displayName: user.displayName || 'Crew Member',
          email: user.email || '',
          photoURL: user.photoURL || '',
        }
      : null;
    syncPrivateGiftsListener();
    state.ready = true;
    notify();
  });
}

function syncPrivateGiftsListener() {
  if (!fb || state.mode !== 'firebase') return;
  if (unsubGifts) {
    unsubGifts();
    unsubGifts = null;
  }

  const email = (state.user?.email || '').toLowerCase();
  const bdayEmail = (state.celebration.birthdayEmail || '').toLowerCase();

  // Only subscribe to private `gifts` if signed in as the assigned birthday person!
  if (email && bdayEmail && email === bdayEmail) {
    const { db, fsMod } = fb;
    const giftsQ = fsMod.query(fsMod.collection(db, 'gifts'), fsMod.orderBy('createdAt', 'desc'));
    unsubGifts = fsMod.onSnapshot(
      giftsQ,
      (snap) => {
        state.gifts = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        notify();
      },
      () => {
        state.gifts = [];
        notify();
      }
    );
  } else {
    state.gifts = [];
  }
}

/* ==========================================================================
   PUBLIC ACTIONS
   ========================================================================== */
export async function initStore() {
  if (state.mode === 'firebase') {
    try {
      await initFirebase();
    } catch (err) {
      console.warn('Firebase init failed, falling back to Demo Mode:', err);
      state.mode = 'demo';
      loadDemoState();
      state.ready = true;
      notify();
    }
  } else {
    loadDemoState();
    state.ready = true;
    notify();
  }
}

export async function signInWithGoogle(demoRole = null) {
  if (state.mode === 'firebase' && fb) {
    await fb.authMod.signInWithPopup(fb.auth, fb.provider);
    return;
  }

  // Demo Mode quick role switcher
  if (demoRole === 'admin') {
    state.user = {
      uid: 'demo-admin',
      displayName: 'Crew Admin',
      email: state.celebration.adminEmails[0] || ADMIN_EMAILS[0],
      photoURL: '',
    };
  } else if (demoRole === 'birthday') {
    state.user = {
      uid: 'demo-birthday-person',
      displayName: state.celebration.birthdayName,
      email: state.celebration.birthdayEmail,
      photoURL: '',
    };
  } else {
    state.user = {
      uid: 'demo-crew',
      displayName: 'Sister / Crew',
      email: 'sister@familycrew.com',
      photoURL: '',
    };
  }
  saveDemoState();
  notify();
}

export async function signOutUser() {
  if (state.mode === 'firebase' && fb) {
    await fb.authMod.signOut(fb.auth);
    return;
  }
  state.user = null;
  saveDemoState();
  notify();
}

export async function updateCelebration(updates) {
  const clean = {
    ...state.celebration,
    ...updates,
    birthdayEmail: (updates.birthdayEmail ?? state.celebration.birthdayEmail).trim().toLowerCase(),
  };

  if (state.mode === 'firebase' && fb) {
    const { db, fsMod } = fb;
    await fsMod.setDoc(
      fsMod.doc(db, 'config', 'celebration'),
      {
        ...clean,
        updatedAt: fsMod.serverTimestamp(),
        updatedBy: state.user?.email || '',
      },
      { merge: true }
    );
    return;
  }

  state.celebration = clean;
  saveDemoState();
  notify();
}

export async function addWish({ from, relation, text }) {
  if (state.mode === 'firebase' && fb) {
    if (!state.user) throw new Error('Please sign in with Google first.');
    const { db, fsMod } = fb;
    await fsMod.addDoc(fsMod.collection(db, 'wishes'), {
      from: from.trim(),
      relation: relation.trim(),
      text: text.trim(),
      authorEmail: state.user.email,
      authorUid: state.user.uid,
      createdAt: fsMod.serverTimestamp(),
    });
    return;
  }

  state.wishes.unshift({
    id: `wish-${Date.now()}`,
    from: from.trim(),
    relation: relation.trim(),
    text: text.trim(),
    authorEmail: state.user?.email || 'guest@demo',
  });
  saveDemoState();
  notify();
}

export async function addGalleryPhoto({ src, caption, date }) {
  if (state.mode === 'firebase' && fb) {
    if (!state.user) throw new Error('Please sign in with Google first.');
    const { db, fsMod } = fb;
    await fsMod.addDoc(fsMod.collection(db, 'gallery'), {
      src,
      caption: caption.trim(),
      date: (date || 'Memory').trim(),
      uploadedBy: state.user.displayName,
      authorUid: state.user.uid,
      createdAt: fsMod.serverTimestamp(),
    });
    return;
  }

  state.gallery.unshift({
    id: `photo-${Date.now()}`,
    src,
    caption: caption.trim(),
    date: (date || 'Memory').trim(),
  });
  saveDemoState();
  notify();
}

export async function addSecretGift({ title, description, fromName, link }) {
  if (state.mode === 'firebase' && fb) {
    if (!state.user) throw new Error('Please sign in with Google first.');
    const { db, fsMod } = fb;
    const giftId = `gift-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    await Promise.all([
      fsMod.setDoc(fsMod.doc(db, 'gifts', giftId), {
        title: title.trim(),
        description: description.trim(),
        fromName: fromName.trim(),
        link: (link || '').trim(),
        unwrapped: false,
        senderUid: state.user.uid,
        senderEmail: state.user.email,
        createdAt: fsMod.serverTimestamp(),
      }),
      fsMod.setDoc(fsMod.doc(db, 'giftTeasers', giftId), {
        fromName: fromName.trim(),
        wrappedLabel: 'Wrapped with love',
        senderUid: state.user.uid,
        createdAt: fsMod.serverTimestamp(),
      }),
    ]);
    return;
  }

  const giftId = `gift-${Date.now()}`;
  state.gifts.unshift({
    id: giftId,
    title: title.trim(),
    description: description.trim(),
    fromName: fromName.trim(),
    link: (link || '').trim(),
    unwrapped: false,
  });
  state.giftTeasers.unshift({
    id: giftId,
    fromName: fromName.trim(),
    wrappedLabel: 'Wrapped with love',
  });
  saveDemoState();
  notify();
}

export async function unwrapGift(giftId) {
  if (state.mode === 'firebase' && fb) {
    const { db, fsMod } = fb;
    await fsMod.updateDoc(fsMod.doc(db, 'gifts', giftId), { unwrapped: true });
    return;
  }

  state.gifts = state.gifts.map((g) => (g.id === giftId ? { ...g, unwrapped: true } : g));
  saveDemoState();
  notify();
}

export function resetDemoData() {
  localStorage.removeItem(DEMO_STORAGE_KEY);
  loadDemoState();
  notify();
}
