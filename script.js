/* ==========================================================
   EDIT THESE LISTS TO MAKE THE SITE YOURS
   ========================================================== */

// Memory lane: add photos to /images and add a line here.
// "when" is optional (e.g. "Our first date, March 2025").
const MEMORIES = [
  {
    img: "butterfly.jpg",
    alt: "Penny with a small, knowing smile",
    caption: "That small, knowing smile.",
    when: "",
  },
  {
    img: "mirror.jpg",
    alt: "Penny dressed up in a mirror selfie",
    caption: "All dressed up, soft and sparkly.",
    when: "",
  },
  {
    img: "thumbsup.jpg",
    alt: "Penny with two thumbs up and a pout",
    caption: "Paint on the shirt, thumbs up, zero worries.",
    when: "",
  },
  {
    img: "laugh.jpg",
    alt: "Penny laughing with a peace sign",
    caption: "Blurry, but iconic.",
    when: "",
  },
];

// Photo-booth strips: one image that holds several poses, shown as a strip of separate frames.
// cols and rows describe how the poses are laid out in the image
// (a 2 by 2 grid is cols: 2, rows: 2; four in a single column is cols: 1, rows: 4).
const STRIPS = [
  {
    img: "sweater-grid.jpg",
    alt: "Four playful poses of Penny",
    caption: "Four poses, zero rehearsal.",
    cols: 2,
    rows: 2,
  },
  {
    img: "hoodie-grid.jpg",
    alt: "Four silly faces of Penny in a hoodie",
    caption: "Four faces in four seconds.",
    cols: 2,
    rows: 2,
  },
];

// Goofy side: tap a photo and the sticky note changes. Add as many captions as you like.
const GOOFY = [
  {
    img: "goofy-eyes.jpg",
    alt: "Penny giving a dramatic side-eye",
    tilt: -3,
    captions: ["Side-eye, activated", "Who, me?", "Caught mid-scheme"],
  },
  {
    img: "goofy-pout.jpg",
    alt: "Penny pouting with her hand on her cheek",
    tilt: 2,
    captions: ["Peak pout", "Serious business", "The kiss face of destiny"],
  },
  {
    img: "goofy-sideeye.jpg",
    alt: "Penny peeking with a sideways glance",
    tilt: -1.5,
    captions: ["Plotting something", "Up to no good", "That look means snacks"],
  },
];

// Exactly 21 reasons. Replace any of these with your own words.
const REASONS = [
  "You're kind in ways nobody asked you to be.",
  "Your voice is soft, and everything feels calmer when you talk.",
  "You can turn a plain day into a favourite one.",
  "The way you smile when you think nobody's watching.",
  "You light up when you dance.",
  "You sing like nobody's listening, and it's my favourite sound.",
  "You love flowers, and you notice the small things.",
  "You're shy at first, then you show the funniest side of you.",
  "A cute date with you beats any fancy plan.",
  "You make people feel safe around you.",
  "Your laugh is contagious.",
  "You care quietly and completely.",
  "Purple looks like it was invented for you.",
  "You're gentle, even when things are hard.",
  "You make me want to be softer too.",
  "Your pouts and your peace signs.",
  "You keep growing into someone wonderful.",
  "You make memories worth keeping.",
  "I can be completely myself around you.",
  "Every day with you is a little brighter.",
  "Because you're you, Penny.",
];

// Things I know about you: short facts, shown as little cards. Make every one true.
const FACTS = [
  {
    label: "Favourite colour",
    value:
      "Purple is just one of them, i've gotten a couple from you overtime, even black actually",
  },
  {
    label: "Loves",
    value:
      "Going outside whether alone or with friends, just having a good time, flowers and hanwritten letters, those are small gestures that usually go along way",
  },
  { label: "Can't resist", value: "Holding or playing with babies, for sure" },
  {
    label: "Her song",
    value:
      "Chai Ya Saa Kumi, was actually one of your top songs on your spotify wrapped this year",
  },
  { label: "Sings", value: "Mschana ako na sauti nyororo" },
  { label: "Signature move", value: "A pout and a peace sign" },
  {
    label: "Best kind of date",
    value: "A cute, simple one, something like a picnic date, you'd love that",
  },
];

// Open when... letters. Each is an envelope she can open. Keep the notes short (2 to 4 sentences).
const OPEN_WHEN = [
  {
    label: "Open when you miss me",
    note: "I'm only a message away, and I'm probably thinking about you right now. Take a breath, smile about something we shared, and remember how much I look forward to the next time I see you.",
  },
  {
    label: "Open when you can't sleep",
    note: "Close your eyes and think of something that makes you smile. Whatever is keeping you up can wait until morning. You're safe, you're loved, and tomorrow is a new day.",
  },
  {
    label: "Open when you doubt yourself",
    note: "Remember what I told you: never doubt how special you are. You're kind, you're beautiful, and you're doing better than you think.",
  },
  {
    label: "Open when you need a laugh",
    note: "Think of the side-eye. The pout. The paint on that shirt. Now try to stay serious. I dare you.",
  },
  {
    label: "Open when the day was too heavy",
    note: "I'm sorry today was hard. You don't have to be strong all the time. Rest, drink some water, and know that I'm on your side, always.",
  },
  {
    label: "Open when you want to feel loved",
    note: "You are. Completely. Today, tomorrow and every day after. Read this again if you need to.",
  },
];

// Messages from the people who love her. Each person gets one card with their name, and either or both of:
//   text:  a few written words
//   video: the file name of their clip, saved in the folder  videos/
// If this list is empty, the whole page is left out. Examples:
//   { name: "Mum",   text: "Happy birthday, my girl. I'm so proud of you." },
//   { name: "Ann",   video: "ann.mp4" },
//   { name: "Brian", text: "Many happy returns, Penny!", video: "brian.mp4" },
const MESSAGES = [
  { name: "Talia", text: "Happy birthday, wishing you a beautiful birthday." },
  {
    name: "Dean",
    text: "Happi bazdeei Penieli. Thanking God today for your life and our friendship, you genuinely are the best, and i love you so much. Praying God blesses you with endless joy and maybe a couple extra inches of height this year. Also praying He adds plenty more years to your life so you can keep admiring my handsome face and appreciating what a cool top tier homeboy you have. Have the best day! ",
  },
  {
    name: "Lewis",
    text: "Happy birthday Estelle, I'm so proud of the person you are becoming and I'm honestly wishing you nothing but the best in your new year. You've been able to finish strong and face all types of obstacles, and that shows how strong you are. May God bless you, keep you and make His face shine upon you.",
  },
  { name: "Chris", text: "Happy birthday Estelle, wishing you more." },
  {
    name: "Nelly",
    text: "Happy birthday to one of the most beautiful souls in my life. i'm so grateful to have met such a wonderful person, and i hope life keeps giving you every beautiful thing your heart desires. As you begin this new chapter, may it bring endless happiness, love, and countless reasons to smile. Never forget how appreciated and loved you are. Do have a blast on your special day",
  },
  {
    name: "Lisa",
    text: "Happy birthday to the friend who keeps me sane and keeps me praying! Still trying to figure out how i got stuck with you, but i'm thanking God for the blessing anyway. Praying this new year brings you huge wins, zero stress, and plenty of cake. Don't worry about lighting all the candles i already gave the fire department a heads up. Have an epic day!",
  },
  { name: "Ray", text: "Happy birthday Estelle. Wishing you more birthdays." },
  {
    name: "Chiwo",
    text: "Happy birthday Estelle. Please pay dowry on time. Kindly no late payments and send me money.",
  },
  {
    name: "Danben",
    text: "Happy birthday to John's diamond in the rough. Wishing you lots of life on this special day",
  },
  {
    name: "Baraka",
    text: "Happy birthday Estelle. I hope that this new chapter will bring forth blessings into your life and i hope that God blesses you abundantly. Cheers to many more.",
  },
  {
    name: "Sarah",
    text: "Happy birthday Estelle you're such a goood soul, and i'm genuinley grateful to have you as a coursemate. May God bless your new age with happiness, favour, growth and endless beautifuk moments. Never stop being the wonderful person you are. Enjoy your day!",
  },
  {
    name: "Sween",
    text: "Happy birthday Estelle, i'm so proud of you for everything you are and everything you do.",
  },
  {
    name: "Bevin",
    text: "Happiest birthday Peniel, wishing you a great day, and a better year ahead. Continue to work hard so that you graduate like me. Cheers g!",
  },
  {
    name: "Kioi",
    text: "Happy birthday Estelle. Here's to a year as wonderful as you are!",
  },
  {
    name: "Daniel",
    text: "My friend couldn't shut up of how you make him feel. Happy birthday shemeji."
  },

  { name: "Anne", video: "WhatsApp_Video_2026-12-17_at_03_17_26.mp4" },
  { name: "Redempta", video: "WhatsApp_Video_2026-12-17_at_03_17_24.mp4" },
];

// The scratch-off card at the end. Choose what is hidden underneath.
const SCRATCH = {
  hint: "Scratch here",
  title: "Your other gift",
  text: "It's waiting for you. Come and find me.",
};

// A secret: she finds it by tapping the red 21 on the cover.
const SECRET = "Psst. You found the secret. I love you the most.";

// The countdown lock. The site stays closed until this moment (Nairobi time).
// Write "" to turn the lock off. To test it yourself, add ?preview to the end of the address.
const UNLOCK_AT = "2026-12-19T00:00:00+03:00";

// The finale: photos arrive one by one, then settle into one big collage.
// Her photos live in the folder images/gallery/ and are named 01_jpg.jpeg, 02_jpg.jpeg and so on
// (plain 01.jpg, 02.jpg also works). Missing numbers are skipped, so you can add more whenever you like.
const GALLERY_FOLDER = "gallery";
const GALLERY_COUNT = 40; // looks for numbers 01 up to this one
const GALLERY_MAX = 30; // how many photos at most appear in the finale
// Photos left out of the finale. 20_jpg.jpeg is the same picture as 03_jpg.jpeg.
// If 23_jpg.jpeg (the GIGI balloons) is not meant for her birthday, add it here.
const GALLERY_SKIP = ["20_jpg.jpeg"];
// Other photos to include (any file in /images), used after the numbered ones.
const GALLERY_EXTRA = [];
// Which part of each photo stays in view when it is cropped to a frame: "left-right up-down".
// "50% 0%" keeps the top (faces), "50% 50%" keeps the middle (good for photo collages).
const GALLERY_FOCUS = {
  "01_jpg.jpeg": "50% 0%",
  "02_jpg.jpeg": "50% 15%",
  "03_jpg.jpeg": "50% 15%",
  "04_jpg.jpeg": "50% 0%",
  "05_jpg.jpeg": "50% 20%",
  "06_jpg.jpeg": "50% 50%",
  "07_jpg.jpeg": "50% 10%",
  "08_jpg.jpeg": "50% 50%",
  "09_jpg.jpeg": "50% 50%",
  "10_jpg.jpeg": "50% 65%",
  "11_jpg.jpeg": "50% 25%",
  "12_jpg.jpeg": "50% 50%",
  "13_jpg.jpeg": "50% 40%",
  "14_jpg.jpeg": "50% 20%",
  "15_jpg.jpeg": "50% 20%",
  "16_jpg.jpeg": "50% 20%",
  "17_jpg.jpeg": "50% 0%",
  "18_jpg.jpeg": "50% 0%",
  "19_jpg.jpeg": "50% 35%",
  "21_jpg.jpeg": "50% 30%",
  "22_jpg.jpeg": "50% 10%",
  "23_jpg.jpeg": "50% 25%",
  "24_jpg.jpeg": "50% 50%",
  "25_jpg.jpeg": "50% 0%",
  "26_jpg.jpeg": "50% 50%",
  "27_jpg.jpeg": "50% 10%",
  "28_jpg.jpeg": "50% 10%",
  "29_jpg.jpeg": "50% 0%",
  "30_jpg.jpeg": "50% 15%",
};
// The message on the big collage.
const FINALE = {
  title: "Happy 21st Birthday, Estelle!",
  lines: [
    "You are loved more than you know, today and every single day.",
    "May this year be gentle with you and full of everything that makes you smile.",
  ],
  sign: "Forever yours, John ❤️",
};

// Music: drop an mp3 into /audio and match the file name here.
const SONG = {
  file: "audio/her-song.mp3",
  title: "Chai Ya Saa Kumi",
  artist: "Ywaya Tajiri",
};

// Your voice message, played from a button under the letter.
// Record it on your phone, save it into /audio, and match the file name here.
// If the file is missing, the button hides itself, so she never sees an error.
const VOICE = { file: "audio/message.m4a" };

// The general song that plays softly while she scrolls. It starts when she taps "Open the scrapbook"
// (browsers only allow sound after a tap), fades out when she plays her song, and fades back if she pauses it.
const AMBIENT = { file: "audio/ambient.mp3" };

// Volume mix, from 0 (silent) to 1 (full).
//   ambient: the general song      song: her song
//   duck:    how quiet the music gets under your voice (a fraction of its normal volume)
//   voice:   your voice message (can go above 1 if the recording is quiet)
//   video:   how quiet the music gets while a friend's video plays (almost silent, so their voice comes through)
const MIX = { ambient: 0.35, song: 0.9, duck: 0.16, voice: 1, video: 0.05 };

// The surprise that appears when she has opened all 21 reasons. Make it yours.
const PRIZE = {
  title: "One date, planned by me",
  text: "You pick the day. I'll sort out everything else.",
  fine: "Valid forever. Show me this screen to redeem it.",
};

/* ==========================================================
   Code below this line can stay as it is
   ========================================================== */

const $ = (s) => document.querySelector(s);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ----- Countdown lock ----- */
(function lockGate() {
  const at = UNLOCK_AT ? new Date(UNLOCK_AT) : null;
  const locked = () =>
    at &&
    !isNaN(at) &&
    !new URLSearchParams(location.search).has("preview") &&
    Date.now() < at.getTime();
  if (!locked()) {
    document.body.classList.remove("is-locked");
    return;
  }
  $("#lockDate").textContent =
    `Opens on ${at.toLocaleDateString(undefined, { day: "numeric", month: "long" })}.`;
  const pad = (n) => String(n).padStart(2, "0");
  const tick = () => {
    const ms = Math.max(0, at.getTime() - Date.now());
    $("#cdD").textContent = Math.floor(ms / 864e5);
    $("#cdH").textContent = pad(Math.floor(ms / 36e5) % 24);
    $("#cdM").textContent = pad(Math.floor(ms / 6e4) % 60);
    $("#cdS").textContent = pad(Math.floor(ms / 1e3) % 60);
    if (!locked()) {
      clearInterval(timer);
      document.body.classList.remove("is-locked");
      window.dispatchEvent(new Event("resize")); // lets everything measure itself now it is visible
      window.dispatchEvent(new Event("siteopened"));
    }
  };
  const timer = setInterval(tick, 1000);
  tick();
})();

/* ----- A burst of little hearts (used by the secret and the scratch card) ----- */
function heartBurst(x, y, n = 14) {
  if (reduceMotion) return;
  const colors = ["#ff8fb5", "#ff5fa8", "#d7321f", "#ffd23f", "#cdb8ef"];
  for (let i = 0; i < n; i++) {
    const h = document.createElement("span");
    const a = Math.random() * Math.PI * 2,
      d = 60 + Math.random() * 90;
    h.className = `hb h${i % 5}`;
    h.style.cssText =
      `--bx:${x}px;--by:${y}px;--s:${14 + Math.random() * 16}px;` +
      `--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 50}px;--rot:${Math.random() * 80 - 40}deg`;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1500);
  }
}

/* ----- Little coloured flowers pinned to the cards ----- */
const BLOOMS = [
  "--petal:#ff8fb5;--core:#ffd23f",
  "--petal:#cdb8ef;--core:#ffd23f",
  "--petal:#fffdf7;--core:#ffd23f",
  "--petal:#ffd23f;--core:#d7321f",
  "--petal:#ff5fa8;--core:#fffdf7",
];
const bloom = (i, cls) =>
  `<svg class="bloom pin ${cls}" viewBox="0 0 80 100" style="${BLOOMS[i % BLOOMS.length]}" aria-hidden="true"><use href="#g-bloom"/></svg>`;

/* ----- Memory lane ----- */
$("#lane").innerHTML = MEMORIES.map(
  (m, i) => `
  <li>
    <figure class="photo" tabindex="0" role="button" aria-label="Open this photo larger">
      <span class="tape" aria-hidden="true"></span>
      <img src="images/${m.img}" alt="${m.alt}" loading="lazy" decoding="async">
      ${bloom(i, "pb")}
      <figcaption>${m.when ? `<small>${m.when}</small>` : ""}${m.caption}</figcaption>
    </figure>
  </li>`,
).join("");

/* ----- Photo-booth strips ----- */
$("#booth").innerHTML = STRIPS.map((s, i) => {
  const frames = [];
  for (let r = 0; r < s.rows; r++) {
    for (let c = 0; c < s.cols; c++) {
      const x = s.cols > 1 ? (c / (s.cols - 1)) * 100 : 0;
      const y = s.rows > 1 ? (r / (s.rows - 1)) * 100 : 0;
      frames.push(
        `<i style="background-image:url('images/${s.img}');background-size:${s.cols * 100}% ${s.rows * 100}%;background-position:${x}% ${y}%"></i>`,
      );
    }
  }
  return `
  <figure class="strip" data-i="${i}" tabindex="0" role="button" aria-label="Open this photo larger">
    <span class="tape" aria-hidden="true"></span>
    ${bloom(i + 1, "sb")}
    <div class="strip-frames" role="img" aria-label="${s.alt}">${frames.join("")}</div>
    <figcaption>${s.caption}</figcaption>
  </figure>`;
}).join("");

// each frame takes the shape of one pose, whatever shape the original image is
document.querySelectorAll(".strip").forEach((fig) => {
  const s = STRIPS[Number(fig.dataset.i)],
    im = new Image();
  im.onload = () =>
    fig.style.setProperty(
      "--ar",
      (im.naturalWidth / s.cols / (im.naturalHeight / s.rows)).toFixed(3),
    );
  im.src = `images/${s.img}`;
});

/* ----- Tap a photo to see it bigger ----- */
const photoDialog = $("#photoDialog");
function openPhoto(src, alt, caption) {
  $("#photoImg").src = src;
  $("#photoImg").alt = alt;
  $("#photoCap").textContent = caption;
  photoDialog.showModal();
}
function photoFrom(el) {
  const strip = el.closest(".strip");
  if (strip) {
    const s = STRIPS[Number(strip.dataset.i)];
    return [`images/${s.img}`, s.alt, s.caption];
  }
  const fig = el.closest(".lane .photo");
  if (!fig) return null;
  const img = fig.querySelector("img");
  return [
    img.getAttribute("src"),
    img.alt,
    fig.querySelector("figcaption").textContent,
  ];
}
["#lane", "#booth"].forEach((sel) => {
  $(sel).addEventListener("click", (e) => {
    const p = photoFrom(e.target);
    if (p) openPhoto(...p);
  });
  $(sel).addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const p = photoFrom(e.target);
    if (p) {
      e.preventDefault();
      openPhoto(...p);
    }
  });
});
photoDialog.addEventListener("click", () => photoDialog.close());

/* ----- Goofy side: tap to change the sticky note ----- */
$("#pile").innerHTML = GOOFY.map(
  (g, i) => `
  <figure class="snap" style="--tilt:${g.tilt}deg" data-i="${i}" data-c="0" tabindex="0" role="button" aria-label="Tap to change the note">
    <img src="images/${g.img}" alt="${g.alt}" loading="lazy" decoding="async">
    ${bloom(i + 3, "gb")}
    <figcaption>${g.captions[0]}</figcaption>
  </figure>`,
).join("");

function cycleCaption(snap) {
  const g = GOOFY[Number(snap.dataset.i)];
  const next = (Number(snap.dataset.c) + 1) % g.captions.length;
  snap.dataset.c = next;
  snap.querySelector("figcaption").textContent = g.captions[next];
  snap.classList.remove("wiggle");
  void snap.offsetWidth;
  snap.classList.add("wiggle");
}
$("#pile").addEventListener("click", (e) => {
  const s = e.target.closest(".snap");
  if (s) cycleCaption(s);
});
$("#pile").addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const s = e.target.closest(".snap");
  if (s) {
    e.preventDefault();
    cycleCaption(s);
  }
});

/* ----- 21 reasons ----- */
const dialog = $("#reasonDialog");
const seen = new Set();
let unlockPending = false;
$("#prizeTitle").textContent = PRIZE.title;
$("#prizeText").textContent = PRIZE.text;
$("#prizeFine").textContent = PRIZE.fine;
$("#reasons").innerHTML = REASONS.map(
  (_, i) =>
    `<button class="sticker" data-i="${i}" aria-label="Reason ${i + 1}">${i + 1}</button>`,
).join("");

$("#reasons").addEventListener("click", (e) => {
  const btn = e.target.closest(".sticker");
  if (!btn) return;
  const i = Number(btn.dataset.i);
  $("#reasonNum").textContent = i + 1;
  $("#reasonText").textContent = REASONS[i];
  btn.classList.add("seen");
  seen.add(i);
  $("#count").textContent =
    seen.size === REASONS.length
      ? "You opened all 21. Happy birthday, Penny."
      : `${seen.size} of ${REASONS.length} opened`;
  if (seen.size === REASONS.length) unlockPending = true;
  dialog.showModal();
});
$("#reasonClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});
// after the 21st note is closed, the surprise slides in
dialog.addEventListener("close", () => {
  if (!unlockPending) return;
  unlockPending = false;
  const p = $("#prize");
  p.hidden = false;
  p.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "center",
  });
});

/* ----- Sound: general song, her song and your voice, mixed softly ----- */
const ambient = new Audio(AMBIENT.file);
ambient.loop = true;
const audio = new Audio(SONG.file);
audio.loop = true;
const voice = new Audio(VOICE.file);
const els = { ambient, song: audio, voice };

$("#songTitle").textContent = SONG.title;
$("#songArtist").textContent = SONG.artist || "";

// All three go through Web Audio gain nodes so volume can fade smoothly (phones ignore element.volume).
let ctx = null;
const gains = {};
function ensureAudio() {
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      Object.entries(els).forEach(([name, el]) => {
        const g = ctx.createGain();
        g.gain.value = 0;
        ctx.createMediaElementSource(el).connect(g);
        g.connect(ctx.destination);
        gains[name] = g;
      });
    } catch (err) {
      ctx = null;
    }
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
}

const ramps = {};
function setGain(name, value, secs) {
  const g = gains[name];
  if (g) {
    const t = ctx.currentTime;
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(g.gain.value, t);
    g.gain.setTargetAtTime(value, t, Math.max(0.05, secs / 3));
    return;
  }
  // fallback when Web Audio is unavailable: step the element volume
  const el = els[name];
  clearInterval(ramps[name]);
  const from = el.volume,
    steps = Math.max(1, Math.round(secs * 20));
  let i = 0;
  ramps[name] = setInterval(() => {
    el.volume = Math.min(1, Math.max(0, from + (value - from) * (++i / steps)));
    if (i >= steps) clearInterval(ramps[name]);
  }, 50);
}
const later = (fn, ms) => setTimeout(fn, ms);
const startPlaying = (el) => {
  if (el.paused) el.play().catch(() => {});
};

let unlocked = false,
  muted = false,
  songOn = false,
  voiceOn = false,
  videoOn = false;
const muteBtn = $("#muteBtn");

// Works out how loud each track should be right now, and fades there over `secs`.
function mix(secs = 2) {
  const level = videoOn ? MIX.video : voiceOn ? MIX.duck : 1; // low under your voice, almost silent under a friend's video
  const wantAmbient = unlocked && !muted && !songOn;
  const wantSong = songOn && !muted;
  if (wantAmbient) startPlaying(ambient);
  setGain("ambient", wantAmbient ? MIX.ambient * level : 0, secs);
  setGain("song", wantSong ? MIX.song * level : 0, secs);
  if (!wantAmbient)
    later(
      () => {
        if (!(unlocked && !muted && !songOn)) ambient.pause();
      },
      secs * 1000 + 300,
    );
  if (!songOn)
    later(
      () => {
        if (!songOn) audio.pause();
      },
      secs * 1000 + 300,
    );
}

function syncMute() {
  muteBtn.classList.toggle("off", muted);
  muteBtn.setAttribute("aria-pressed", muted);
  muteBtn.setAttribute(
    "aria-label",
    muted ? "Turn the music on" : "Turn the music off",
  );
}
let unlockTime = 0;
muteBtn.addEventListener("click", () => {
  if (!unlocked) {
    unlock();
    return;
  } // before the music has begun, this button simply starts it
  if (Date.now() - unlockTime < 700) return; // the same tap that just started the music must not also mute it
  ensureAudio();
  muted = !muted;
  syncMute();
  mix(1.2);
});

// the first tap anywhere (the cover button, usually) lets the general song begin
function unlock() {
  ensureAudio(); // every tap also makes sure the audio engine is awake
  if (unlocked) return;
  unlocked = true;
  unlockTime = Date.now();
  muteBtn.classList.remove("waiting");
  syncMute();
  const tip = $("#muteTip");
  if (tip) tip.remove();
  mix(3);
}
["click", "pointerdown", "pointerup", "touchend", "keydown"].forEach((ev) =>
  addEventListener(ev, unlock),
);

// Browsers only allow sound after a tap, but some phones and browsers let a site start music by itself,
// so try that first. If it is refused, the very first tap anywhere starts the music instead.
function tryAutoStart() {
  if (unlocked || document.body.classList.contains("is-locked")) return;
  ensureAudio();
  if (!ctx) return;
  ctx
    .resume()
    .then(() => {
      if (ctx.state === "running")
        ambient
          .play()
          .then(() => unlock())
          .catch(() => {});
    })
    .catch(() => {});
}
tryAutoStart();
addEventListener("siteopened", tryAutoStart);

/* her song: the record spins, the general song fades out and hers fades in */
function songUI(on) {
  const btn = $("#playBtn");
  $("#music").classList.toggle("playing", on);
  btn.textContent = on ? "Pause" : "Play her song";
  btn.setAttribute("aria-pressed", on);
}
$("#playBtn").addEventListener("click", () => {
  ensureAudio();
  if (!songOn) {
    audio
      .play()
      .then(() => {
        songOn = true;
        muted = false;
        syncMute();
        songUI(true);
        $("#songNote").textContent = "";
        mix(2.6);
      })
      .catch(() => {
        $("#songNote").textContent =
          "Add her song to the audio folder to hear music.";
      });
  } else {
    songOn = false;
    songUI(false);
    mix(2.2); // the general song drifts back in
  }
});

/* your voice: her song (or the general song) drops low underneath, then comes back */
const voiceBtn = $("#voiceBtn");
function voiceUI(on) {
  voiceBtn.textContent = on ? "Pause" : "Hear my voice";
}
voice.addEventListener("ended", () => {
  voiceOn = false;
  voiceUI(false);
  mix(2);
});
voice.addEventListener("error", () => {
  voiceBtn.hidden = true;
});
voiceBtn.addEventListener("click", () => {
  ensureAudio();
  document.querySelectorAll("video").forEach((v) => v.pause()); // one voice at a time
  if (voiceOn) {
    voice.pause();
    voiceOn = false;
    voiceUI(false);
    mix(1.8);
    return;
  }
  voice
    .play()
    .then(() => {
      voiceOn = true;
      voiceUI(true);
      setGain("voice", MIX.voice, 0.2);
      mix(0.8);
    })
    .catch(() => {
      voiceBtn.hidden = true;
    });
});

/* ----- Cake and letter ----- */
function buildCake() {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // a band of icing round the top edge of a tier, with drips hanging from it
  const icing = (cx, cy, rx, ry, thick, fill, step) => {
    let d = `<path d="M${cx - rx} ${cy} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy} L${cx + rx} ${cy + thick} A${rx} ${ry} 0 0 1 ${cx - rx} ${cy + thick} Z" fill="${fill}"/>`;
    for (
      let x = cx - rx + 14;
      x < cx + rx - 12;
      x += step * (0.8 + rnd() * 0.5)
    ) {
      const k = Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2));
      const y = cy + ry * k + thick - 3,
        len = 8 + rnd() * 20,
        w = 10 + rnd() * 4;
      d += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} L${x.toFixed(1)} ${(y + len - w / 2).toFixed(1)} A${w / 2} ${w / 2} 0 0 0 ${(x + w).toFixed(1)} ${(y + len - w / 2).toFixed(1)} L${(x + w).toFixed(1)} ${y.toFixed(1)} Z" fill="${fill}"/>`;
    }
    return d;
  };

  // piped dollops and sprinkles on the lower tier
  let dollops = "";
  for (let i = 0; i < 12; i++) {
    const t = ((8 + i * (164 / 11)) * Math.PI) / 180;
    dollops += `<circle cx="${(180 + 116 * Math.cos(t)).toFixed(1)}" cy="${(193 + 21 * Math.sin(t)).toFixed(1)}" r="8.5" fill="url(#dollop)"/>`;
  }
  const sprinkleColors = [
    "#ffd23f",
    "#f7b2c9",
    "#a8dcc3",
    "#d7321f",
    "#fffdf7",
  ];
  let sprinkles = "";
  for (let i = 0; i < 30; i++) {
    const t = ((5 + rnd() * 170) * Math.PI) / 180,
      f = 0.5 + rnd() * 0.45;
    sprinkles += `<rect x="-2.5" y="-0.9" width="5" height="1.8" rx="0.9" transform="translate(${(180 + 116 * f * Math.cos(t)).toFixed(1)} ${(193 + 21 * f * Math.sin(t)).toFixed(1)}) rotate(${(rnd() * 180).toFixed(0)})" fill="${sprinkleColors[i % 5]}"/>`;
  }
  $("#decoBottom").innerHTML =
    `<g filter="url(#soft)">${icing(180, 196, 130, 26, 11, "#f6f0ff", 20)}</g>` +
    `<g filter="url(#soft)">${dollops}</g>${sprinkles}`;
  $("#decoTop").innerHTML =
    `<g filter="url(#soft)">${icing(180, 128, 85, 17, 9, "#fff5f9", 17)}</g>`;

  // 21 candles on a ring round the top tier, drawn back to front
  const colors = ["#fffdf7", "#f7b2c9", "#cdb8ef", "#a8dcc3", "#ffd23f"];
  const ring = Array.from({ length: 21 }, (_, i) => {
    const t = (i / 21) * Math.PI * 2 + 0.2;
    return { i, t, x: 180 + 62 * Math.cos(t), y: 128 + 10 * Math.sin(t) };
  }).sort((a, b) => a.y - b.y);

  // candles are plain page elements, so their swaying and flickering is drawn by the graphics chip
  $("#candles").innerHTML = ring
    .map((c) => {
      const size = 0.9 + 0.1 * ((Math.sin(c.t) + 1) / 2);
      const sway = (2.6 + rnd() * 1.4).toFixed(2),
        flick = (0.4 + rnd() * 0.35).toFixed(2),
        delay = (-rnd() * 3).toFixed(2);
      return `<div class="cd" style="left:${((c.x / 360) * 100).toFixed(2)}%;top:${(((c.y - 30) / 280) * 100).toFixed(2)}%;width:${(1.78 * size).toFixed(2)}%;--cc:${colors[c.i % 5]};--sd:${sway}s;--fd:${flick}s;--dl:${delay}s">
      <i class="cd-foot"></i>
      <div class="cd-sway">
        <b class="cd-body"></b><u class="cd-wick"></u>
        <div class="cd-flame"><s class="cd-glow"></s></div>
        <em class="cd-smoke"></em>
      </div>
    </div>`;
    })
    .join("");
}
buildCake();

$("#blowBtn").addEventListener("click", (e) => {
  const btn = e.currentTarget;
  btn.disabled = true;
  document
    .querySelectorAll(".cd")
    .forEach((f, i) => setTimeout(() => f.classList.add("out"), i * 70));
  setTimeout(
    () => {
      btn.hidden = true;
      $("#wishLine").hidden = true;
      $("#letter").hidden = false;
      $("#letter").scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    },
    21 * 70 + 500,
  );
});

/* ----- Things I know about you ----- */
if (FACTS.length) {
  $("#facts").innerHTML = FACTS.map(
    (f) => `<div class="fact"><span>${f.label}</span><b>${f.value}</b></div>`,
  ).join("");
} else $("#facts-section").remove();

/* ----- Open when... ----- */
if (OPEN_WHEN.length) {
  const noteDialog = $("#noteDialog");
  const tilts = [-2, 1.5, -1, 2, -1.5, 1];
  $("#envs").innerHTML = OPEN_WHEN.map(
    (o, i) => `
    <button class="env e${i % 6}" data-i="${i}" style="--r:${tilts[i % 6]}deg" aria-label="${o.label}">
      <span class="env-back"></span><span class="env-l"></span><span class="env-r"></span><span class="env-b"></span>
      <span class="env-label">${o.label}</span>
      <span class="env-flap"></span>
      <span class="env-seal"><svg viewBox="0 0 60 56" aria-hidden="true"><use href="#g-heart"/></svg></span>
    </button>`,
  ).join("");
  $("#envs").addEventListener("click", (e) => {
    const b = e.target.closest(".env");
    if (!b) return;
    const o = OPEN_WHEN[Number(b.dataset.i)];
    b.classList.add("open");
    setTimeout(
      () => {
        $("#noteTitle").textContent = o.label;
        $("#noteText").textContent = o.note;
        noteDialog.showModal();
      },
      reduceMotion ? 0 : 450,
    );
  });
  $("#noteClose").addEventListener("click", () => noteDialog.close());
  noteDialog.addEventListener("click", (e) => {
    if (e.target === noteDialog) noteDialog.close();
  });
} else $("#open-section").remove();

/* ----- Messages from the people who love her ----- */
if (MESSAGES.length) {
  const tapes = [
    "rgba(120,200,170,.88)",
    "rgba(244,140,170,.88)",
    "rgba(255,210,63,.9)",
  ];
  $("#notes").innerHTML = MESSAGES.map(
    (m, i) => `
    <figure class="pinned${m.video ? " has-video" : ""}">
      <span class="tape" style="--tape:${tapes[i % 3]}" aria-hidden="true"></span>
      ${m.video ? `<video class="vclip" src="videos/${m.video}" poster="videos/${m.video.replace(/\.[^.]+$/, ".jpg")}" controls playsinline preload="metadata" aria-label="Video message from ${m.name}"></video>` : ""}
      ${m.text ? `<p>${m.text}</p>` : ""}<b>${m.name}</b>
    </figure>`,
  ).join("");

  // playing a video pauses the others and the voice message, and the music steps back so everyone can be heard
  const playing = new Set();
  const notes = $("#notes");
  notes.addEventListener(
    "play",
    (e) => {
      if (e.target.tagName !== "VIDEO") return;
      notes.querySelectorAll("video").forEach((v) => {
        if (v !== e.target) v.pause();
      });
      if (!voice.paused) {
        voice.pause();
        voiceOn = false;
        voiceUI(false);
      }
      playing.add(e.target);
      videoOn = true;
      ensureAudio();
      mix(0.8);
    },
    true,
  );
  ["pause", "ended"].forEach((ev) =>
    notes.addEventListener(
      ev,
      (e) => {
        if (e.target.tagName !== "VIDEO") return;
        playing.delete(e.target);
        videoOn = playing.size > 0;
        mix(1.8);
      },
      true,
    ),
  );
} else $("#from-section").remove();

/* ----- Scratch-off card ----- */
(function scratchCard() {
  const card = $("#scratch"),
    cv = $("#scratchCanvas");
  $("#scratchTitle").textContent = SCRATCH.title;
  $("#scratchText").textContent = SCRATCH.text;
  const ctx = cv.getContext("2d");
  const probe = document.createElement("canvas");
  probe.width = 32;
  probe.height = 20;
  const pctx = probe.getContext("2d");
  let lastW = 0,
    done = false,
    drawing = false,
    last = null,
    moves = 0;

  function paint() {
    const r = card.getBoundingClientRect();
    if (!r.width || Math.round(r.width) === lastW || done) return; // only redraw if the card really changed size
    lastW = Math.round(r.width);
    const dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = r.width * dpr;
    cv.height = r.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#bdb4d6";
    ctx.fillRect(0, 0, r.width, r.height);
    for (let k = 0; k < 110; k++) {
      ctx.fillStyle = k % 3 ? "rgba(255,255,255,.22)" : "rgba(91,74,134,.18)";
      ctx.beginPath();
      ctx.arc(
        Math.random() * r.width,
        Math.random() * r.height,
        2 + Math.random() * 5,
        0,
        7,
      );
      ctx.fill();
    }
    ctx.fillStyle = "#5b4a86";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '30px "Bagel Fat One", system-ui, sans-serif';
    ctx.fillText(SCRATCH.hint, r.width / 2, r.height / 2);
  }
  function reveal() {
    if (done) return;
    done = true;
    card.classList.add("done");
    const r = card.getBoundingClientRect();
    heartBurst(r.left + r.width / 2, r.top + r.height / 2, 18);
  }
  function cleared() {
    pctx.clearRect(0, 0, 32, 20);
    pctx.drawImage(cv, 0, 0, 32, 20);
    const d = pctx.getImageData(0, 0, 32, 20).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] < 128) n++;
    return n / (32 * 20);
  }
  const pos = (e) => {
    const r = cv.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  function scratch(from, to) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 36;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    if (++moves % 6 === 0 && cleared() > 0.5) reveal();
  }
  cv.addEventListener("pointerdown", (e) => {
    drawing = true;
    cv.setPointerCapture(e.pointerId);
    last = pos(e);
    scratch(last, last);
  });
  cv.addEventListener("pointermove", (e) => {
    if (!drawing) return;
    const p = pos(e);
    scratch(last, p);
    last = p;
  });
  ["pointerup", "pointercancel"].forEach((ev) =>
    cv.addEventListener(ev, () => {
      drawing = false;
      if (!done && cleared() > 0.5) reveal();
    }),
  );
  cv.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      reveal();
    }
  });
  paint();
  addEventListener("resize", paint);
})();

/* ----- Hidden surprise: tap the red 21 on the cover ----- */
(function secret() {
  const btn = $("#secretBtn"),
    note = $("#secret");
  let timer;
  btn.addEventListener("click", () => {
    const r = btn.getBoundingClientRect();
    heartBurst(r.left + r.width / 2, r.top + r.height / 2, 16);
    note.textContent = SECRET;
    note.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => note.classList.remove("show"), 4500);
  });
})();

/* ----- Keep the letter: save it as a PDF or print it ----- */
$("#keepBtn").addEventListener("click", () => {
  const copy = $("#letter").cloneNode(true);
  copy.removeAttribute("id");
  copy.hidden = false;
  copy.querySelectorAll(".voice, .keep, .tape").forEach((n) => n.remove());
  const area = document.createElement("div");
  area.id = "printArea";
  area.appendChild(copy);
  document.body.appendChild(area);
  document.body.classList.add("printing");
  window.print();
});
addEventListener("afterprint", () => {
  document.body.classList.remove("printing");
  const a = $("#printArea");
  if (a) a.remove();
});

/* ----- Finale: photos arrive one by one, then settle into a big collage ----- */
(async function finale() {
  const reel = $("#reel");
  const numbered = Array.from({ length: GALLERY_COUNT }, (_, i) => {
    const n = String(i + 1).padStart(2, "0");
    return [`${GALLERY_FOLDER}/${n}_jpg.jpeg`, `${GALLERY_FOLDER}/${n}.jpg`];
  }).flat();
  const candidates = [...new Set([...numbered, ...GALLERY_EXTRA])];
  const found = await Promise.all(
    candidates.map(
      (f) =>
        new Promise((res) => {
          const im = new Image();
          im.onload = () => res(f);
          im.onerror = () => res(null);
          im.src = `images/${f}`;
        }),
    ),
  );
  const files = found
    .filter(Boolean)
    .filter((f) => !GALLERY_SKIP.includes(f.split("/").pop()))
    .slice(0, GALLERY_MAX);
  if (files.length < 3) {
    reel.remove();
    return;
  }

  const N = files.length,
    stage = $("#stage"),
    deck = $("#deck");
  deck.innerHTML = files
    .map(
      (f, i) =>
        `<div class="gp" style="--i:${i}"><img src="images/${f}" decoding="async" alt="" style="object-position:${GALLERY_FOCUS[f.split("/").pop()] || "50% 25%"}"></div>`,
    )
    .join("");
  $("#wishTitle").textContent = FINALE.title;
  $("#wishText").innerHTML = FINALE.lines.map((l) => `<p>${l}</p>`).join("");
  $("#wishSign").textContent = FINALE.sign;
  reel.style.setProperty("--reel-h", `${N * (N > 22 ? 26 : 34) + 140}svh`); // more photos, a little less scrolling each
  reel.hidden = false;

  // hearts drifting down behind everything
  const heartColors = ["#ff8fb5", "#ff5fa8", "#cdb8ef", "#d7321f", "#ffd23f"];
  $("#hearts").innerHTML = Array.from(
    { length: innerWidth < 600 ? 10 : 16 },
    (_, i) =>
      `<span class="fh h${i % 5}" style="--l:${(Math.random() * 96).toFixed(1)}%;--s:${(14 + Math.random() * 22).toFixed(0)}px;` +
      `--d:${(9 + Math.random() * 8).toFixed(1)}s;--dl:${(-Math.random() * 14).toFixed(1)}s;--dx:${(Math.random() * 24 - 12).toFixed(0)}vw;--rot:${(Math.random() * 120 - 60).toFixed(0)}deg"></span>`,
  ).join("");
  // the finale is the last page of the book; its hearts only fall while that page is open
  const leaf = book.addLeaf(reel, "leaf-full");
  leaf.appendChild($(".end"));
  book.onChange((i, el) => stage.classList.toggle("on", el === leaf));

  // where every photo lands, first scattered and then in the collage; flowers go on the collage seams
  function layout() {
    const W = stage.clientWidth,
      H = stage.clientHeight;
    if (!W || !H) return;
    const pw = W < 600 ? Math.min(W * 0.5, 200) : Math.min(W * 0.22, 250),
      ph = pw * 1.25;
    stage.style.setProperty("--pw", pw + "px");
    stage.style.setProperty("--ph", ph + "px");
    // pick the number of columns that leaves the fewest empty cells while keeping the tiles close to photo shape
    const guess = Math.max(1, Math.round(Math.sqrt((N * (W / H)) / 0.8)));
    let cols = guess,
      best = Infinity;
    for (let c = Math.max(1, guess - 1); c <= guess + 1; c++) {
      const r = Math.ceil(N / c),
        empty = r * c - N,
        shape = Math.abs(Math.log(W / c / (H / r) / 0.8));
      if (empty * 0.6 + shape < best) {
        best = empty * 0.6 + shape;
        cols = c;
      }
    }
    const rows = Math.ceil(N / cols);
    const cw = W / cols,
      ch = H / rows,
      lastRow = N - cols * (rows - 1);
    [...deck.children].forEach((el, i) => {
      const u = (0.5 + i * 0.6180339) % 1,
        v = (0.3 + i * 0.7548777) % 1;
      const r = Math.floor(i / cols),
        c = i % cols,
        cwr = r === rows - 1 ? W / lastRow : cw; // a short last row stretches across the screen
      const gs = Math.max(cwr / pw, ch / ph) * 1.12;
      el.style.cssText =
        `--i:${i};--sx:${((u - 0.5) * (W - pw * 0.9)).toFixed(1)}px;--sy:${((v - 0.5) * (H - ph * 0.9)).toFixed(1)}px;--sr:${((i * 37) % 25) - 12}deg;` +
        `--gx:${((c + 0.5) * cwr - W / 2).toFixed(1)}px;--gy:${((r + 0.5) * ch - H / 2).toFixed(1)}px;--gr:${((i * 53) % 9) - 4}deg;--gs:${gs.toFixed(3)}`;
    });
    const spots = [];
    for (let r = 0; r <= rows; r++)
      for (let c = 0; c <= cols; c++)
        spots.push([
          c * cw,
          r * ch,
          (r === 0 || r === rows) && (c === 0 || c === cols),
        ]);
    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    spots.sort(() => rnd() - 0.5);
    const count = Math.min(spots.length, W < 600 ? 12 : 18),
      base = W < 600 ? 54 : 80;
    $("#florals").innerHTML = spots
      .slice(0, count)
      .map(
        ([x, y, corner], k) =>
          `<svg class="bloom fl" viewBox="0 0 80 100" style="--fx:${x.toFixed(0)}px;--fy:${y.toFixed(0)}px;--fr:${(rnd() * 50 - 25).toFixed(0)}deg;--w:${(base * (corner ? 1.5 : 0.8 + rnd() * 0.5)).toFixed(0)}px;--i:${k};${BLOOMS[k % BLOOMS.length]}" aria-hidden="true"><use href="#g-bloom"/></svg>`,
      )
      .join("");
  }

  // scrolling drives it: each photo arrives in turn, then the collage forms, then the message appears
  function update() {
    const vh = leaf.clientHeight,
      range = reel.offsetHeight - vh * 1.6;
    const p = Math.min(1, Math.max(0, leaf.scrollTop / range));
    stage.classList.toggle("started", p > 0.02);
    [...deck.children].forEach((el, i) =>
      el.classList.toggle("in", p >= 0.04 + (0.76 * i) / N),
    );
    stage.classList.toggle("collage", p >= 0.84);
    stage.classList.toggle("msg", p >= 0.92);
  }
  leaf.addEventListener("scroll", () => requestAnimationFrame(update), {
    passive: true,
  });
  addEventListener("resize", () => {
    layout();
    update();
  });
  layout();
  update();
})();

/* ----- The book: one page at a time, turned with Next and Back ----- */
const book = (function makeBook() {
  const FLIP = reduceMotion ? 30 : 1100; // how long a page takes to turn (milliseconds)
  const pager = $("#pager"),
    back = $("#pageBack"),
    next = $("#pageNext"),
    ribbon = $("#ribbon");
  const root = document.createElement("div");
  root.className = "book";
  document.body.appendChild(root);
  document.body.classList.add("has-book");
  const leaves = [],
    listeners = [];
  let idx = 0,
    busy = false;

  function refresh() {
    const last = leaves.length - 1;
    pager.hidden = idx === 0;
    next.hidden = idx === last;
    next.textContent =
      idx === last - 1 && leaves[last].classList.contains("leaf-full")
        ? "One last thing"
        : "Next";
    leaves.forEach((l, i) => l.classList.toggle("warm", i === idx + 1)); // draw the next page in advance so the turn is smooth
    ribbon.classList.toggle("on", idx > 0);
    $("#ribbonNum").textContent = idx;
    $("#ribbonTotal").textContent = `of ${last}`;
  }

  function addLeaf(node, cls = "") {
    const leaf = document.createElement("div");
    leaf.className = `leaf ${cls}`.trim();
    leaf.tabIndex = -1;
    leaf.style.setProperty("--z", 60 - leaves.length); // earlier pages lie on top, like a real book
    leaf.appendChild(node);
    root.appendChild(leaf);
    leaves.push(leaf);
    refresh();
    return leaf;
  }

  function go(n) {
    if (busy || n < 0 || n >= leaves.length || n === idx) return;
    busy = true;
    const from = leaves[idx],
      to = leaves[n],
      forward = n > idx;
    to.scrollTop = 0;
    to.classList.add("show");
    void to.offsetWidth;
    if (forward)
      from.classList.add("turned"); // this page swings away to the left
    else to.classList.remove("turned"); // the earlier page swings back over this one
    from.classList.remove("current");
    to.classList.add("current");
    idx = n;
    refresh();
    to.focus({ preventScroll: true });
    listeners.forEach((cb) => cb(idx, to));
    setTimeout(() => {
      from.classList.remove("show");
      busy = false;
    }, FLIP + 60);
  }

  // the cover, then every page, in order
  addLeaf($(".cover"), "leaf-cover");
  document.querySelectorAll("main > .page").forEach((p) => addLeaf(p));
  leaves[0].classList.add("show", "current");
  leaves[leaves.length - 1].appendChild($(".end"));
  $("main").remove();
  refresh();

  next.addEventListener("click", () => go(idx + 1));
  back.addEventListener("click", () => go(idx - 1));
  const openBtn = document.querySelector('.cover a[href="#memories"]');
  if (openBtn)
    openBtn.addEventListener("click", (e) => {
      e.preventDefault();
      go(1);
    });

  // swipe left for the next page, right to go back (not while scratching, scrubbing a video or reading a pop-up)
  let sx = 0,
    sy = 0,
    tracking = false;
  root.addEventListener(
    "touchstart",
    (e) => {
      tracking = !e.target.closest("video, canvas, dialog, input");
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    },
    { passive: true },
  );
  root.addEventListener(
    "touchend",
    (e) => {
      if (!tracking) return;
      tracking = false;
      const t = e.changedTouches[0],
        dx = t.clientX - sx,
        dy = t.clientY - sy;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2)
        go(idx + (dx < 0 ? 1 : -1));
    },
    { passive: true },
  );
  addEventListener("keydown", (e) => {
    if (
      document.querySelector("dialog[open]") ||
      e.target.closest("video, input, textarea")
    )
      return;
    if (e.key === "ArrowRight") go(idx + 1);
    else if (e.key === "ArrowLeft") go(idx - 1);
  });

  return {
    go,
    addLeaf,
    onChange: (cb) => listeners.push(cb),
    get index() {
      return idx;
    },
  };
})();
