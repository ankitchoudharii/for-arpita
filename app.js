// ============ MUSIC ============
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
let playing = false;

musicBtn.addEventListener("click", () => {
  if (!playing) {
    music.play().catch(() => {});
    musicBtn.textContent = "❚❚ Sharmeeli";
    musicBtn.classList.add("playing");
    playing = true;
  } else {
    music.pause();
    musicBtn.textContent = "♪ Sharmeeli";
    musicBtn.classList.remove("playing");
    playing = false;
  }
});

// ============ CHAT ============
const chat = document.getElementById("chat");
const typing = document.getElementById("type-in");
const typingText = document.getElementById("typing-text");

const chatLog = localStorage.getItem("januu-chat");
if (chatLog) {
  const saved = JSON.parse(chatLog);
  saved.forEach(m => {
    const el = document.createElement("div");
    el.className = "msg " + m.side;
    el.innerHTML = `<div class="bubble">${escapeHtml(m.text)}</div>`;
    chat.insertBefore(el, typing);
  });
}

function escapeHtml(s) {
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}

function addMsg(text, side) {
  const el = document.createElement("div");
  el.className = "msg " + side;
  el.innerHTML = `<div class="bubble">${escapeHtml(text)}</div>`;
  chat.insertBefore(el, typing);
  saveChat(text, side);
  chat.scrollTop = chat.scrollHeight;
}

function saveChat(text, side) {
  const all = JSON.parse(localStorage.getItem("januu-chat") || "[]");
  all.push({ text, side });
  localStorage.setItem("januu-chat", JSON.stringify(all.slice(-100)));
}

// auto scroll to bottom on load
setTimeout(() => { chat.scrollTop = chat.scrollHeight; }, 100);

// ============ REPLY ============
const reply = document.getElementById("reply");
const send = document.getElementById("send");

const replies = [
  "😴",
  "hehe",
  "🙈",
  "ok cutu",
  "❤️",
  "tu bhi",
  "sona jaana hai abhi",
  "hmm",
];

function sendReply() {
  const val = reply.value.trim();
  if (!val) return;
  addMsg(val, "right");
  reply.value = "";

  // januu types back
  setTimeout(() => {
    const r = replies[Math.floor(Math.random() * replies.length)];
    typeThenSend(r);
  }, 900);
}

send.addEventListener("click", sendReply);
reply.addEventListener("keydown", e => {
  if (e.key === "Enter") sendReply();
});

function typeThenSend(text) {
  typing.classList.add("on");
  typingText.textContent = "";
  chat.scrollTop = chat.scrollHeight;

  let i = 0;
  const iv = setInterval(() => {
    typingText.textContent = text.slice(0, ++i);
    chat.scrollTop = chat.scrollHeight;
    if (i >= text.length) {
      clearInterval(iv);
      setTimeout(() => {
        typing.classList.remove("on");
        addMsg(text, "left");
      }, 500);
    }
  }, 65);
}
