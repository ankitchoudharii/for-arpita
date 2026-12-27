// ============ MUSIC ============
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
let playing = false;

musicBtn.addEventListener("click", () => {
  if (!playing) {
    music.play().catch(() => {});
    musicBtn.textContent = "❚❚";
    musicBtn.classList.add("playing");
    playing = true;
  } else {
    music.pause();
    musicBtn.textContent = "♪";
    musicBtn.classList.remove("playing");
    playing = false;
  }
});

// ============ COUNTDOWN (boards 8 feb) ============
const TARGET = new Date("2027-02-08T00:00:00").getTime();

function tick() {
  const diff = TARGET - Date.now();
  if (diff <= 0) {
    document.getElementById("cd-days").textContent = "0";
    document.getElementById("cd-hours").textContent = "0";
    document.getElementById("cd-mins").textContent = "0";
    return;
  }
  document.getElementById("cd-days").textContent =
    Math.floor(diff / 86400000);
  document.getElementById("cd-hours").textContent =
    Math.floor((diff % 86400000) / 3600000);
  document.getElementById("cd-mins").textContent =
    Math.floor((diff % 3600000) / 60000);
}
tick();
setInterval(tick, 30000);

// ============ FADE IN ON SCROLL ============
const pages = document.querySelectorAll(".page");

const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("shown");
  });
}, { threshold: 0.18 });

pages.forEach(p => {
  p.classList.add("reveal");
  io.observe(p);
});
