// ── Sharmeeli ──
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

// ── countdown to 8 feb ──
const TARGET = new Date("2027-02-08T00:00:00").getTime();

function tick() {
  const diff = TARGET - Date.now();
  const d = document.getElementById("cd-days");
  const h = document.getElementById("cd-hours");
  const m = document.getElementById("cd-mins");
  if (!d) return;
  if (diff <= 0) { d.textContent = "0"; h.textContent = "0"; m.textContent = "0"; return; }
  d.textContent = Math.floor(diff / 86400000);
  h.textContent = Math.floor((diff % 86400000) / 3600000);
  m.textContent = Math.floor((diff % 3600000) / 60000);
}
tick();
setInterval(tick, 30000);

// ── scroll reveal ──
const inner = document.querySelectorAll(".chapter-inner");

const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.22 });

inner.forEach(el => io.observe(el));

// ── photo gallery ──
// Add your photo filenames here once you extract them from the zip
const PHOTOS = [
  // "images/photo1.jpg",
  // "images/photo2.jpg",
];

const gallery = document.getElementById("gallery");

if (PHOTOS.length > 0 && gallery) {
  gallery.innerHTML = "";
  PHOTOS.forEach(src => {
    const card = document.createElement("div");
    card.className = "photo-card";
    card.innerHTML = `<img src="${src}" alt="memory" loading="lazy" />`;
    gallery.appendChild(card);
  });
}
