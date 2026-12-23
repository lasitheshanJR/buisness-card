/* ==========================================================================
   BIRTHDAY PERSON — SINGLE PERSON DATA
   Edit this file to change who the birthday is for.
   ========================================================================== */

export const PERSON = {
  /* Basic details (like your INSERT INTO PERSON) */
  person_id: 1,
  first_name: "Lasith",
  last_name: "Eshan",
  dob: "2000-01-01",
  nic: "200012345678",
  phone_number: "0771234567",
  address: "Katubedda, Moratuwa",
  postal_code: "10400",

  /* Birthday display */
  display_name: "Father",          /* shown on the site */
  birthday_today: "23 December",   /* the day to celebrate */
  age: 26,                         /* calculated or set manually */
  tagline: "My hero. My father. My everything.",

  /* Staff-style profile (like your STAFF_PROFILE insert) */
  profile: {
    role: "Father",
    department: "Family",
    branch: "Home",
  },

  /* Photos */
  hero_photo: "assets/photos/chapter-father.jpg",
  profile_photo: "assets/photos/chapter-father.jpg",

  /* Wishes from family */
  wishes: [
    { from: "Mother", text: "Happy Birthday to the love of my life and the best father to our children." },
    { from: "Sister", text: "Dad, you're my first hero. Wishing you the happiest birthday!" },
    { from: "Brother", text: "Happy Birthday Dad! Thank you for everything you do for us." },
    { from: "Child", text: "I love you, Dad. Have the best day ever!" },
  ],

  /* Memories / timeline */
  memories: [
    { year: "2000", title: "Born", text: "Lasith Eshan was born on 1st January 2000.", photo: "assets/photos/chapter-father.jpg" },
    { year: "2010", title: "School Days", text: "Hardworking student, always helping others.", photo: "assets/photos/gallery-1.jpg" },
    { year: "2020", title: "Fatherhood", text: "Became a wonderful father and pillar of the family.", photo: "assets/photos/gallery-2.jpg" },
    { year: "2026", title: "Today", text: "Celebrating your birthday on 23 December.", photo: "assets/photos/chapter-father.jpg" },
  ],

  /* Gallery photos for album */
  gallery: [
    { src: "assets/photos/chapter-father.jpg", caption: "Father's portrait", date: "Always" },
    { src: "assets/photos/gallery-1.jpg", caption: "Family moment", date: "Memory" },
    { src: "assets/photos/gallery-2.jpg", caption: "Together", date: "Everyday" },
    { src: "assets/photos/gallery-3.jpg", caption: "Smile", date: "Today" },
    { src: "assets/photos/hero.jpg", caption: "Birthday banner", date: "23 December" },
  ],

  /* Gift ideas */
  gifts: [
    { name: "A heartfelt letter", description: "Write down all the things you appreciate about him." },
    { name: "Family photo album", description: "Collect all your favorite photos together." },
    { name: "His favorite meal", description: "Cook the food he loves most." },
    { name: "Quality time", description: "Spend the day together, just you and him." },
  ],
};