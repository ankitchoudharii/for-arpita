// ── sharmeeli ──
const song = document.getElementById("song");
const playBtn = document.getElementById("play");
let playing = false;

playBtn.addEventListener("click", () => {
  if (!playing) {
    song.play().catch(() => {});
    playBtn.classList.add("on");
    playBtn.querySelector(".play-icon").textContent = "❚❚";
    playing = true;
  } else {
    song.pause();
    playBtn.classList.remove("on");
    playBtn.querySelector(".play-icon").textContent = "▶";
    playing = false;
  }
});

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
      // small stagger so they don't all pop at once
      setTimeout(() => e.target.classList.add("developed"), i * 140);
      polIO.unobserve(e.target);
    }
  });
}, { threshold: 0.25 });

polaroids.forEach(p => polIO.observe(p));
