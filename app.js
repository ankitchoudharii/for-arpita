// ── sharmeeli (auto-play, with fallback) ──
const song = document.getElementById("song");
const playBtn = document.getElementById("play");
let playing = false;

function setPlaying(state) {
  playing = state;
  playBtn.classList.toggle("on", state);
  playBtn.querySelector(".play-icon").textContent = state ? "❚❚" : "▶";
}

function startSong() {
  song.play().then(() => setPlaying(true)).catch(() => {
    // blocked by browser — will retry on first interaction
  });
}

playBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (!playing) {
    startSong();
  } else {
    song.pause();
    setPlaying(false);
  }
});

// try to auto-play the moment the site opens
startSong();

// most phones block sound until the user touches the screen —
// so the first tap anywhere starts it (except the button itself)
function unlock() {
  if (!playing) startSong();
}
document.addEventListener("touchstart", unlock, { passive: true });
document.addEventListener("click", unlock);

// ── "since you followed back" counter ──
// 20 dec 2026, 9:55 pm
const SINCE = new Date("2026-12-20T21:55:00").getTime();

const daysEl = document.getElementById("hero-days");
if (daysEl) {
  const days = Math.max(1, Math.floor((Date.now() - SINCE) / 86400000));
  daysEl.textContent = `day ${days} of talking to you ♡`;
}

// ── countdown to boards (8 feb 2027) ──
const TARGET = new Date("2027-02-08T00:00:00").getTime();

function tick() {
  const diff = TARGET - Date.now();
  const d = document.getElementById("cd-days");
  if (!d) return;
  if (diff <= 0) {
    d.textContent = "0";
    document.getElementById("cd-hours").textContent = "0";
    document.getElementById("cd-mins").textContent = "0";
    return;
  }
  d.textContent = Math.floor(diff / 86400000);
  document.getElementById("cd-hours").textContent =
    Math.floor((diff % 86400000) / 3600000);
  document.getElementById("cd-mins").textContent =
    Math.floor((diff % 3600000) / 60000);
}
tick();
setInterval(tick, 30000);

// ── cards fade in on scroll ──
const cards = document.querySelectorAll(".card");

const cardIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      cardIO.unobserve(e.target);
    }
  });
}, { threshold: 0.18 });

cards.forEach(c => cardIO.observe(c));

// ── polaroids "develop" as they come into view ──
const polaroids = document.querySelectorAll(".polaroid");

const polIO = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add("developed"), i * 140);
      polIO.unobserve(e.target);
    }
  });
}, { threshold: 0.25 });

polaroids.forEach(p => polIO.observe(p));
