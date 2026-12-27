const reasons = [
  "Your laugh — it could brighten up my worst day.",
  "How kind you are to everyone around you.",
  "The way you get excited about the little things.",
  "You make me want to be a better person.",
  "Your smile is honestly my favorite view.",
  "How you always know exactly what to say.",
  "You're beautiful inside and out, Arpita.",
  "The way we can talk about anything and everything.",
  "You make ordinary moments feel special.",
  "Just… everything about you.",
];

const notes = document.querySelectorAll('.note');
const noteReveal = document.getElementById('note-reveal');

// Love notes: click to reveal
notes.forEach(note => {
  note.addEventListener('click', () => {
    notes.forEach(n => n.classList.remove('slideIn'));
    note.classList.add('slideIn');
    noteReveal.textContent = note.dataset.msg;
    noteReveal.classList.remove('hidden');
    noteReveal.classList.add('slideIn');
  });
});

// Reveal one reason at a time
let shown = new Set();
const revealBtn = document.getElementById('reveal-btn');
const reasonDisplay = document.getElementById('reason-display');

revealBtn.addEventListener('click', () => {
  const remaining = reasons.filter((_, i) => !shown.has(i));
  if (remaining.length === 0) {
    shown.clear();
    reasonDisplay.textContent = "I could go on forever, but I'll stop here for now. ❤️";
    revealBtn.textContent = "Start over ↻";
    return;
  }
  const idx = Math.floor(Math.random() * remaining.length);
  const realIdx = reasons.indexOf(remaining[idx]);
  shown.add(realIdx);
  reasonDisplay.textContent = remaining[idx];
  reasonDisplay.classList.remove('slideIn');
  void reasonDisplay.offsetWidth; // trigger reflow
  reasonDisplay.classList.add('slideIn');
});

// Blush button + confetti
const blushBtn = document.getElementById('blush-btn');
const blushMsg = document.getElementById('blush-msg');
const card = blushBtn.closest('.card');
const canvas = document.createElement('canvas');
document.getElementById('confetti').appendChild(canvas);

let confettiActive = false;

function startConfetti() {
  if (confettiActive) return;
  confettiActive = true;
  const c = canvas;
  const ctx = c.getContext('2d');
  let width, height;
  function resize() {
    width = c.width = window.innerWidth;
    height = c.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const pieces = Array.from({ length: 60 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height - height,
    w: 6 + Math.random() * 8,
    h: 6 + Math.random() * 8,
    color: `hsl(${320 + Math.random() * 40}, 80%, 65%)`,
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

blushBtn.addEventListener('click', () => {
  card.classList.add('blushed');
  blushBtn.classList.add('hidden');
  blushMsg.classList.remove('hidden');
  startConfetti();
});

// Save message (localStorage — just between the two of you)
const textarea = document.getElementById('user-message');
const saveBtn = document.getElementById('save-msg');
const msgSaved = document.getElementById('msg-saved');

const saved = localStorage.getItem('arpita-msg');
if (saved) {
  textarea.value = saved;
  msgSaved.classList.remove('hidden');
}

textarea.addEventListener('input', () => {
  msgSaved.classList.add('hidden');
});

saveBtn.addEventListener('click', () => {
  const val = textarea.value.trim();
  if (!val) return;
  localStorage.setItem('arpita-msg', val);
  msgSaved.classList.remove('hidden');
  textarea.blur();
});

// Background music toggle
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');
let audioStarted = false;

musicBtn.addEventListener('click', () => {
  if (!audioStarted) {
    music.play().catch(() => {});
    audioStarted = true;
    musicBtn.textContent = '♫';
    musicBtn.title = 'Pause music';
  } else {
    if (music.paused) {
      music.play();
      musicBtn.textContent = '♫';
    } else {
      music.pause();
      musicBtn.textContent = '♪';
    }
  }
});
