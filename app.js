// ============ CONFIG ============
// Her birthday: January 10. Next occurrence after today.
const TARGET_DATE = new Date("2027-01-10T00:00:00").getTime();

// Image filenames to look for in the images/ folder. Add your photos here.
const GALLERY_IMAGES = [
  "images/photo1.jpg",
  "images/photo2.jpg",
  "images/photo3.jpg",
];

const reasons = [
  "You love your sona — sleep is sacred and I respect that.",
  "Maroon is your colour — bold, deep, unforgettable.",
  "Pink suits you, but black suits you best.",
  "White makes you look dull — you said it yourself, and I agree.",
  "You love eating — a lot. That's one of my favourite things about you.",
  "You're honest about what you like and don't like.",
  "You told me your favourites on January 10. I remember.",
  "The way you are — completely yourself, no filter.",
  "You make me want to remember every little thing.",
  "Just… everything about you, Arpita.",
];

// ============ COUNTDOWN ============
function updateCountdown() {
  const now = Date.now();
  const diff = TARGET_DATE - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");

  const note = document.getElementById("countdown-note");
  if (diff <= 0) {
    note.textContent = "Happy birthday, Arpita. 🎂";
    note.style.color = "var(--maroon)";
  } else if (days > 0) {
    note.textContent = "January 10 — counting down.";
  } else {
    note.textContent = "Almost there…";
  }
}
setInterval(updateCountdown, 1000);
updateCountdown();

// ============ THINGS I LOVE ============
let shown = new Set();
const revealBtn = document.getElementById("reveal-btn");
const reasonDisplay = document.getElementById("reason-display");

revealBtn.addEventListener("click", () => {
  const remaining = reasons.filter((_, i) => !shown.has(i));
  if (remaining.length === 0) {
    shown.clear();
    reasonDisplay.textContent = "I could go on forever, but I'll stop here for now. ❤️";
    revealBtn.textContent = "Start over ↻";
    triggerConfetti();
    return;
  }
  const idx = Math.floor(Math.random() * remaining.length);
  const realIdx = reasons.indexOf(remaining[idx]);
  shown.add(realIdx);
  reasonDisplay.textContent = remaining[idx];
  reasonDisplay.classList.remove("slideIn");
  void reasonDisplay.offsetWidth;
  reasonDisplay.classList.add("slideIn");
  triggerConfetti();
});

// ============ ENVELOPES ============
const envelopes = document.querySelectorAll(".envelope");
envelopes.forEach(env => {
  const front = env.querySelector(".envelope-front");
  const closeBtn = env.querySelector(".close-btn");

  front.addEventListener("click", () => {
    envelopes.forEach(e => e.classList.remove("open"));
    env.classList.add("open");
  });

  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    env.classList.remove("open");
  });
});

// ============ PHOTO GALLERY ============
const gallery = document.getElementById("gallery");
let loadedCount = 0;

GALLERY_IMAGES.forEach(src => {
  const img = new Image();
  img.onload = () => {
    loadedCount++;
    const item = document.createElement("div");
    item.className = "gallery-item";
    item.innerHTML = `<img src="${src}" alt="Memory" loading="lazy" />`;
    gallery.appendChild(item);
    if (loadedCount === GALLERY_IMAGES.length && gallery.children.length === 0) {
      showEmptyGallery();
    }
  };
  img.onerror = () => {
    loadedCount++;
    if (loadedCount === GALLERY_IMAGES.length && gallery.children.length === 0) {
      showEmptyGallery();
    }
  };
});

function showEmptyGallery() {
  gallery.innerHTML = `
    <div class="gallery-empty">
      Add your photos to the <code>images/</code> folder and list them in app.js (GALLERY_IMAGES).
    </div>
  `;
}

// ============ MESSAGE SAVE ============
const textarea = document.getElementById("user-message");
const saveBtn = document.getElementById("save-msg");
const msgSaved = document.getElementById("msg-saved");

const saved = localStorage.getItem("arpita-msg");
if (saved) {
  textarea.value = saved;
  msgSaved.classList.remove("hidden");
}

textarea.addEventListener("input", () => {
  msgSaved.classList.add("hidden");
});

saveBtn.addEventListener("click", () => {
  const val = textarea.value.trim();
  if (!val) return;
  localStorage.setItem("arpita-msg", val);
  msgSaved.classList.remove("hidden");
  textarea.blur();
  triggerConfetti();
});

// ============ MUSIC PLAYER ============
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
const musicHint = document.getElementById("music-hint");
let audioStarted = false;

musicBtn.addEventListener("click", () => {
  if (!audioStarted) {
    music.play().catch(() => {
      musicHint.textContent = "Tap again to play 🎵";
    });
    audioStarted = true;
  }

  if (music.paused) {
    music.play();
    musicBtn.classList.add("playing");
    musicBtn.textContent = "♫";
    musicHint.textContent = "Music playing 🎵";
    setTimeout(() => { musicHint.classList.add("hidden"); }, 2000);
  } else {
    music.pause();
    musicBtn.classList.remove("playing");
    musicBtn.textContent = "♪";
    musicHint.classList.remove("hidden");
    musicHint.textContent = "Paused 🎵";
  }
});

// ============ CONFETTI ============
const canvas = document.createElement("canvas");
document.getElementById("confetti").appendChild(canvas);

let confettiActive = false;

function triggerConfetti() {
  if (confettiActive) return;
  confettiActive = true;
  const c = canvas;
  const ctx = c.getContext("2d");
  let width, height;
  function resize() {
    width = c.width = window.innerWidth;
    height = c.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const colors = ["#800020", "#ff9aa2", "#ffe5ec", "#1a1a1a", "#ffdac1"];
  const pieces = Array.from({ length: 50 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height - height,
    w: 5 + Math.random() * 7,
    h: 5 + Math.random() * 7,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: (Math.random() - 0.5) * 2,
    vy: 2 + Math.random() * 3,
    rot: Math.random() * 360,
    vrot: (Math.random() - 0.5) * 4,
  }));

  function draw() {
    ctx.clearRect(0, 0, width, height);
    let done = true;
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
      if (p.y < height + 20) done = false;
    });
    if (!done) requestAnimationFrame(draw);
    else confettiActive = false;
  }
  draw();
}

// ============ FLOATING MOONS (for sona / sleep) ============
const moonsBg = document.getElementById("hearts-bg");

function spawnMoon() {
  const moon = document.createElement("div");
  moon.className = "moon";
  moon.textContent = ["🌙", "🌚", "🌜", "💤"][Math.floor(Math.random() * 4)];
  moon.style.left = Math.random() * 100 + "vw";
  moon.style.fontSize = (1 + Math.random() * 2) + "rem";
  moon.style.animationDuration = (4 + Math.random() * 4) + "s";
  moon.style.animationDelay = Math.random() * 3 + "s";
  moonsBg.appendChild(moon);
  setTimeout(() => moon.remove(), 7000);
}

setInterval(spawnMoon, 500);
