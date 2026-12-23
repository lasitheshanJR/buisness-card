/* ==========================================================================
   HEIRLOOM BIRTHDAY STORY — STORY DATA
   Edit names, dates, wishes, and photo lists here.
   All photos live in assets/photos/ — drop your own JPGs/PNGs in that folder
   and add their filenames below.
   ========================================================================== */
const STORY = {
  birthdayPerson: {
    name: "Mom",
    nickname: "My Dearest Mother",
    age: null,
    birthDate: "January 1",
    birthYear: null,
    tagline: "The first love, the forever home.",
  },
  prologue: {
    quote: "A family is a story written in love, read across generations.",
    body: "This is our story. In four chapters. One for each heartbeat that made me who I am. Scroll slowly. Breathe. Remember.",
    signature: "With love,",
  },
  chapters: [    {
      id: "mom",
      title: "Chapter One — Mom",
      subtitle: "My First Home",
      accent: "var(--mom-accent)",
      tint: "var(--mom-tint)",
      isReverse: false,
      date: "A lifetime of mornings",
      mainPhoto: "assets/photos/chapter-mom.jpg",
      mainCaption: "Her hands have held me since before I could hold myself.",
      mainDate: "Every day",
      memorySlip: {
        label: "A quiet truth",
        text: "She never said 'I love you' often — she showed it in the warmth of a meal, the fold of a blanket, the way she stayed awake long after I fell asleep.",
      },
      letter: [
        "To the woman who taught me the shape of love before I had words for it —",
        "You are the quiet architecture behind every good thing in me. The way you hum while stirring a pot. The way you notice when I’m quiet before I’ve even spoken. The way you carry the weight of this family on your shoulders and still turn around to smile.",
        "I remember small hands reaching for yours, small feet learning to walk because you were there to catch me. I remember your voice in the dark when I was afraid, and your lap when the world felt too large. You didn’t just raise me — you held my childhood in your palms and gave it back to me, softer and safer.",
        "Now I see the tiredness behind your eyes, the years you traded so I could have mine. I see the dreams you set aside so I could chase mine. And I want you to know: I see it all. I carry it. I am grateful beyond words.",
        "Happy Birthday, Mom. May this day be as gentle and kind as you have always been to me. You are my first love, my forever home, and my greatest blessing.",
      ],
      signoff: "With all my love, always.",
      signedBy: "Your Child",
      photos: [
        { src: "assets/photos/chapter-mom.jpg", caption: "Her smile, my sunrise.", date: "Always" },
        { src: "assets/photos/gallery-1.jpg", caption: "Kitchen mornings, her kingdom.", date: "Everyday" },
        { src: "assets/photos/gallery-2.jpg", caption: "A walk in the garden.", date: "Spring" },
        { src: "assets/photos/gallery-3.jpg", caption: "Family dinner, her favorite.", date: "Sunday" },
      ],
    },
    {
      id: "father",
      title: "Chapter Two — Father",
      subtitle: "My Quiet Anchor",
      accent: "var(--father-accent)",
      tint: "var(--father-tint)",
      isReverse: true,
      date: "Steady hands, steady heart",
      mainPhoto: "assets/photos/chapter-father.jpg",
      mainCaption: "The strong, silent love that built everything.",
      mainDate: "Every day",
      memorySlip: {
        label: "What he taught me",
        text: "He rarely speaks in poetry. He speaks in actions — fixing what’s broken, showing up early, standing tall when the wind blows hard. That is his love language, and I am fluent in it.",
      },
      letter: [
        "To the man who stood so I could stand taller —",
        "Your love was never loud, but it was always there. Like a tree I didn’t notice until I needed shade. You built this life with hands that knew work and a heart that knew duty. You taught me that a man’s worth is not in what he says, but in what he does — and what he endures.",
        "I remember your shoulder, broad and steady, the first time I felt afraid of the world. I remember the way you looked at Mom — like she was the only light in the room — and I learned what devotion looks like. I remember your silence, not because you had nothing to say, but because you were listening, always listening.",
        "You gave me roots. Firm, deep, unshakable roots. And because of them, I was brave enough to grow branches.",
        "Happy Birthday, Father. Thank you for being my anchor, my example, and my quiet hero. The man I am is the man you were, quietly, every day.",
      ],
      signoff: "Your grateful child.",
      signedBy: "Your Child",
      photos: [
        { src: "assets/photos/chapter-father.jpg", caption: "His strength, my foundation.", date: "Always" },
        { src: "assets/photos/gallery-1.jpg", caption: "Working side by side.", date: "Weekend" },
        { src: "assets/photos/gallery-2.jpg", caption: "Father and child, first steps.", date: "Memory" },
        { src: "assets/photos/gallery-3.jpg", caption: "A quiet moment together.", date: "Evening" },
      ],
    },
