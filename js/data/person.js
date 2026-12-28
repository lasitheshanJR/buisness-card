/* ==========================================================================
   DEFAULT STARTER DATA (Used on first load / Demo Mode)
   When connected to Firebase, the Crew Admin assigns the Birthday Person
   directly from the Admin Studio in the browser!
   ========================================================================== */

export const PERSON = {
  person_id: 1,
  first_name: "Lasith",
  last_name: "Eshan",
  display_name: "Father",
  birthday_email: "father@familycrew.com", // Google email of the person who can unlock gifts
  birthday_today: "23 December",
  age: 52,
  tagline: "The quiet strength who turned every ordinary day into home.",

  profile: {
    role: "Father",
    department: "Family Crew",
    branch: "Home",
  },

  hero_photo: "assets/photos/chapter-father.jpg",

  /* Emotional starter wishes from Mom, Father/Family, Sister, Brother */
  wishes: [
    {
      from: "Mom",
      relation: "Wife",
      text: "Happy Birthday to the love of my life. Thank you for every quiet morning, every steady hand, and the warmth you bring into our home every single day.",
    },
    {
      from: "Sister",
      relation: "Daughter",
      text: "Dad, you were my first hero and you still are. Every time life felt too loud, your calm voice made everything feel safe again. Happy Birthday!",
    },
    {
      from: "Brother",
      relation: "Son",
      text: "Happy Birthday Dad! Everything I know about kindness, patience, and standing tall, I learned just by watching you. Forever grateful for you.",
    },
    {
      from: "The Whole Crew",
      relation: "Family",
      text: "Today belongs to you alone. No chores, no worries—just warm memories, laughter, and the secret gifts waiting for you below.",
    },
  ],

  /* Concise starter gallery */
  gallery: [
    { src: "assets/photos/hero.jpg", caption: "Candles lit for you today", date: "Birthday Morning" },
    { src: "assets/photos/chapter-father.jpg", caption: "Quiet coffee & morning light", date: "Your Corner" },
    { src: "assets/photos/gallery-1.jpg", caption: "Table set for the whole crew", date: "Family Dinner" },
    { src: "assets/photos/gallery-2.jpg", caption: "Pages we still keep", date: "Heirloom Album" },
    { src: "assets/photos/gallery-3.jpg", caption: "A sparkler for a new year", date: "Evening Wish" },
  ],

  /* Secret gifts (Only visible when signed in as the Birthday Person!) */
  gifts: [
    {
      name: "Handwritten Family Letter Book",
      description: "Mom, Sister, and Brother each wrote a full letter inside a linen-bound keepsake book—waiting on your bedside table tonight.",
      fromName: "Mom, Sis & Bro",
      link: "",
    },
    {
      name: "Sunday Morning Coffee & Escape",
      description: "A surprise weekend breakfast + scenic drive voucher for just the two of you—pick any Sunday this month!",
      fromName: "Mom",
      link: "",
    },
    {
      name: "The Watch Strap You Mentioned",
      description: "We noticed you looking at that vintage brown leather strap months ago. Look inside the top drawer!",
      fromName: "Sister & Brother",
      link: "",
    },
  ],
};
