/**
 * ──────────────────────────────────────────────────────────────
 *  ISSUE 23 · SAMEEKSHYA — Easy Customization Config
 * ──────────────────────────────────────────────────────────────
 *  Edit anything inside BIRTHDAY_CONFIG below to personalize
 *  names, notes, letters, polaroid captions, and the date ticket.
 *  To use your own real photos permanently when sharing, simply
 *  replace the image files inside the "assets/" folder (keep the
 *  same filenames) OR update the "image" paths below.
 */

const BIRTHDAY_CONFIG = {
  recipientName: "Sameekshya",
  nickname: "Sameekshya",
  age: 23,
  // JavaScript month is 0-indexed: 11 = December
  birthdayDate: {
    year: 2026,
    month: 11,
    day: 27,
  },
  issueLabel: "VOL. XXIII · 27.12.2026",
  locationStamp: "DECEMBER EDITION",
  senderSignOff: "Always yours",
  senderName: "", // Optional: add your name here (e.g., "Rahul")

  // Hero starring portrait (Sameekshya's bougainvillea smile)
  heroPhoto: "assets/sameekshya-1.jpg",
  heroPhotoAlt: "Sameekshya smiling warmly in a lavender embroidered kurta with a bougainvillea flower",
  heroPhotoFocus: "50% 18%",

  // 3D Cinema Reel Frames (swipe, tilt, or play slideshow on phone)
  polaroids: [
    {
      id: "mem-1",
      image: "assets/sameekshya-1.jpg",
      focus: "50% 18%",
      date: "SCENE 01 · RADIANCE",
      caption: "A flower behind her ear and a smile that steals the whole frame.",
      note: "The kind of glow you never need a filter for.",
    },
    {
      id: "mem-2",
      image: "assets/sameekshya-2.jpg",
      focus: "50% 24%",
      date: "SCENE 02 · WARMTH",
      caption: "Crimson suits you almost as effortlessly as being yourself.",
      note: "Calm confidence, bright eyes, favorite smile.",
    },
    {
      id: "mem-3",
      image: "assets/sameekshya-3.jpg",
      focus: "50% 24%",
      date: "SCENE 03 · CANDID",
      caption: "My favorite shots are always the ones where you're just living in the moment.",
      note: "Every golden hour looks better with you in it.",
    },
    {
      id: "mem-4",
      image: "assets/hero-cake.jpg",
      focus: "50% 50%",
      date: "SCENE 04 · 27 · 12 · 2026",
      caption: "Here's to soft candlelight, sweet cake, and turning twenty-three.",
      note: "May 23 be your brightest chapter yet.",
    },
  ],

  // 23 Keepsake Cards ("23 Things About You")
  // Categories: "habits" | "heart" | "dreams"
  twentyThreeNotes: [
    { num: "01", category: "heart", title: "The warmth you carry", body: "You have a quiet way of making any room feel lighter just by walking into it." },
    { num: "02", category: "habits", title: "Your unfiltered laugh", body: "The kind of laugh that starts small and suddenly makes everyone nearby forget what they were worried about." },
    { num: "03", category: "heart", title: "How deeply you notice", body: "You remember the tiny details people mention in passing — the kind of attention that makes someone feel truly seen." },
    { num: "04", category: "dreams", title: "Fearless at 23", body: "I hope this year gives you the courage to take up space and chase the things that scare you in the best way." },
    { num: "05", category: "habits", title: "Late-night conversations", body: "How ten minutes of talking with you effortlessly turns into an hour that feels like five seconds." },
    { num: "06", category: "heart", title: "Your gentle stubbornness", body: "When you care about something or someone, you show up completely and honestly — never halfway." },
    { num: "07", category: "habits", title: "That little smile", body: "The one you try to hide right before you say something you already know is funny." },
    { num: "08", category: "dreams", title: "Slow mornings ahead", body: "Wishing you unhurried Sundays, warm sunlight through curtains, and mornings where no alarm matters." },
    { num: "09", category: "heart", title: "Softness as strength", body: "You prove every day that being kind in a rushed world isn't fragile — it's quietly brave." },
    { num: "10", category: "habits", title: "Your sense of wonder", body: "The way you still get genuinely happy over good food, nice skies, pretty light, and small surprises." },
    { num: "11", category: "heart", title: "Home isn't a place", body: "Somewhere along the way, talking to you stopped feeling like a habit and started feeling like coming home." },
    { num: "12", category: "dreams", title: "New stamps & horizons", body: "May 23 carry you to new cafés, unfamiliar roads, songs you replay a hundred times, and cities that surprise you." },
    { num: "13", category: "habits", title: "The way you listen", body: "Not just waiting for your turn to speak, but actually holding space for what someone is trying to say." },
    { num: "14", category: "heart", title: "Unapologetically you", body: "The most magnetic version of you is never trying too hard — it's just you being completely yourself." },
    { num: "15", category: "dreams", title: "Peace of mind", body: "May this year protect your energy, quiet your overthinking, and keep only genuine people close to your heart." },
    { num: "16", category: "habits", title: "Turning errands into stories", body: "Somehow even the most ordinary afternoon ends up having a favorite moment when I share it with you." },
    { num: "17", category: "heart", title: "Your quiet resilience", body: "Even on heavy days, you keep moving forward with grace that most people never even realize takes strength." },
    { num: "18", category: "dreams", title: "Unforgettable celebrations", body: "I hope you never stop celebrating yourself — loudly, softly, and on days that aren't even your birthday." },
    { num: "19", category: "habits", title: "The sound of your voice", body: "It fixes bad days faster than any pep talk or playlist ever could." },
    { num: "20", category: "heart", title: "Better because of you", body: "Loving you makes me want to slow down, pay closer attention, and be kinder to the world." },
    { num: "21", category: "dreams", title: "Every wish you whisper", body: "Even the ones you keep folded quietly in the back of your mind — I'm silently rooting for every single one." },
    { num: "22", category: "habits", title: "December suits you", body: "There's something poetic about a person this warm being born at the very end of the year." },
    { num: "23", category: "dreams", title: "Here's to twenty-three", body: "No matter how fast time moves, I hope you always feel cherished, understood, and deeply proud of who you are becoming." },
  ],

  // "Open When..." Sealed Envelopes
  openWhenLetters: [
    {
      id: "miss-me",
      tag: "ENVELOPE I",
      title: "Open when you miss me",
      subtitle: "For quiet evenings & long distances",
      greeting: "Hey Sameekshya,",
      paragraphs: [
        "Take one slow breath and close your eyes for a second. Even when we aren't sitting in the same room, you're still the person my mind wanders to when something small makes me smile.",
        "Look up at the sky tonight — we're under the same one. Text me a random thought, send me a song, or just tell me what you ate today. Distance is temporary; caring about you isn't.",
      ],
      closing: "Right here, closer than you think.",
    },
    {
      id: "need-smile",
      tag: "ENVELOPE II",
      title: "Open when you need a smile",
      subtitle: "For heavy or overthinking days",
      greeting: "My favorite person,",
      paragraphs: [
        "Whatever made today feel heavy doesn't get to define your week — or you. You've survived every single difficult day that came before this one, and you still came out with a kind heart.",
        "Drink a glass of water, drop your shoulders away from your ears, put on a song that feels like sunlight, and remember: you are doing so much better than your overthinking gives you credit for.",
      ],
      closing: "Proud of you, especially on the hard days.",
    },
    {
      id: "sunday-morning",
      tag: "ENVELOPE III",
      title: "Open on a quiet Sunday",
      subtitle: "When time slows down for a bit",
      greeting: "Good morning, 23,",
      paragraphs: [
        "This is your official permission slip to move slowly today. No rushing, no guilt about resting, no checking off every single box.",
        "Enjoy the warmth of your cup, let the morning light stay on your face a little longer, and remember that life isn't only made of milestones — the quiet Sunday hours count too.",
      ],
      closing: "Save me a seat next to you.",
    },
  ],

  // Main Editorial Birthday Letter
  mainLetter: {
    salutation: "Dearest Sameekshya,",
    dateLine: "Written for December 27, 2026",
    paragraphs: [
      "I didn't want to send you a quick message that disappears inside a hundred notifications by noon. You deserve something that feels a little slower — something you can open on your phone in the quiet, tap through at your own pace, and revisit whenever you forget how deeply you're appreciated.",
      "Turning twenty-three is such a strangely beautiful doorway. You're no longer just figuring out who you were — you're quietly shaping the woman you're becoming. Watching your warmth, your honesty, your laughter, and your grace up close is genuinely one of the luckiest things in my life.",
      "So today, on December 27th, my only real wish for you is this: may 23 be impossibly kind to you. May it bring mornings that feel calm, laughs that leave you breathless, dreams that finally catch up to your effort, and a quiet certainty that you are loved — not just on birthdays, and not just when everything is easy, but in all the ordinary days in between.",
      "Happy 23rd birthday, Sameekshya. Here's to making this your favorite chapter yet.",
    ],
  },

  // Original Music Box / Piano Tracks (synthesized cleanly via Web Audio API)
  // No broken external MP3 links! Optional spotifyUrl lets you link your real song.
  playlist: [
    {
      id: "track-1",
      title: "Happy Birthday (Music Box)",
      artist: "Arranged for Sameekshya · 23",
      duration: "0:32 loop",
      bpm: 108,
      notes: "For the moment the candles are lit.",
    },
    {
      id: "track-2",
      title: "December Midnight Lullaby",
      artist: "Warm Rhodes & Chimes",
      duration: "0:28 loop",
      bpm: 76,
      notes: "For slow scrolls and late-night thoughts.",
    },
    {
      id: "track-3",
      title: "Slow Morning Waltz",
      artist: "Soft Keys · Winter Edition",
      duration: "0:26 loop",
      bpm: 92,
      notes: "For quiet Sundays and golden light.",
    },
  ],

  // Redeemable Vintage Date Ticket
  dateTicket: {
    number: "NO. 0023 · DEC 27",
    headline: "One Unforgettable 23rd Date",
    details: "Your choice of dinner, warm dessert, a slow walk or midnight drive, and zero checking the clock.",
    validity: "VALID DEC 27, 2026 & ANYTIME",
    redeemText: "Tap to Tear & Claim",
    redeemedStamp: "CLAIMED ♥",
  },
};
