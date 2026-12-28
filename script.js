/* =========================================================
   EDIT HERE: name, age, message and photos 💖
   Put photos in the "photos" folder with these exact names.
   ========================================================= */
const CONFIG = {
  name: "Cutie",
  age: 15,
  from: "Hamyal",
  letter: [
    "Happy birthday! I couldn't be there to give you a gift in person, so I made you this little corner of the internet instead 🌸",
    "Fifteen looks so good on you. You're kind, funny, smart and honestly one of the sweetest people I know.",
    "I hope this year brings you lots of laughs, good friends, big dreams and everything that makes you smile.",
    "Never stop being you. 💕",
  ],
  photos: [
    { src: "photos/1.jpg", caption: "this smile 🥹" },
    { src: "photos/2.jpg", caption: "best memories" },
    { src: "photos/3.jpg", caption: "so pretty 🌷" },
    { src: "photos/4.jpg", caption: "forever fav 💕" },
  ],
  finalMessage:
    "You're growing into such an amazing person. Stay kind, stay happy and keep shining, today and always. 🌸✨",
};

/* ---------- helpers ---------- */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const screens = ["s-intro", "s-cake", "s-letter", "s-photos", "s-gift"];
let current = 0;

function fillText() {
  $$(".name").forEach((el) => (el.textContent = CONFIG.name));
  $$(".age").forEach((el) => (el.textContent = CONFIG.age));
  $("#letter-sign").textContent = `with love, ${CONFIG.from} 💌`;
  $("#final-sign").textContent = `— with love, ${CONFIG.from} 💖`;
  $("#final-text").textContent = CONFIG.finalMessage;
}

function buildProgress() {
  $("#progress").innerHTML = screens.map(() => "<span></span>").join("");
  updateProgress();
}
function updateProgress() {
  $$("#progress span").forEach((d, i) => d.classList.toggle("on", i === current));
}

function go(index) {
  $(`#${screens[current]}`).classList.remove("active");
  current = index;
  $(`#${screens[current]}`).classList.add("active");
  updateProgress();
  if (screens[current] === "s-letter") typeLetter();
  if (screens[current] === "s-photos") buildGallery();
}

/* ---------- floating flowers & bubbles ---------- */
const FLOWERS = ["🌸", "🌷", "🌼", "💮", "🌺", "💗", "🦋"];
function spawnFloat() {
  const el = document.createElement("span");
  const isBubble = Math.random() < 0.45;
  el.className = "float " + (isBubble ? "bubble" : "flower");
  const size = isBubble ? 14 + Math.random() * 38 : 16 + Math.random() * 20;
  if (isBubble) {
    el.style.width = el.style.height = size + "px";
  } else {
    el.textContent = FLOWERS[Math.floor(Math.random() * FLOWERS.length)];
    el.style.fontSize = size + "px";
  }
  el.style.left = Math.random() * 100 + "vw";
  const dur = 9 + Math.random() * 9;
  el.style.animationDuration = dur + "s";
  $("#sky").appendChild(el);
  setTimeout(() => el.remove(), dur * 1000);
}

/* ---------- 1. envelope ---------- */
$("#envelope").addEventListener("click", async (e) => {
  const env = e.currentTarget;
  if (env.classList.contains("open")) return;
  env.classList.add("open");
  burst(window.innerWidth / 2, window.innerHeight / 2, 40);
  await wait(1500);
  go(1);
});

/* ---------- 2. cake ---------- */
function buildCandles() {
  const box = $("#candles");
  box.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const c = document.createElement("button");
    c.className = "candle";
    c.setAttribute("aria-label", "Blow out candle");
    c.innerHTML = '<span class="flame"></span>';
    c.addEventListener("click", () => blowOut(c));
    box.appendChild(c);
  }
}
function blowOut(candle) {
  if (candle.classList.contains("out")) return;
  candle.classList.add("out");
  const smoke = document.createElement("span");
  smoke.className = "smoke";
  candle.appendChild(smoke);
  if ($$(".candle:not(.out)").length === 0) {
    $("#cake-text").textContent = "Yaaay! Your wish is on its way ✨🎉";
    const r = $(".cake").getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + 40, 70);
    $("#to-letter").classList.remove("hidden");
  }
}
$("#to-letter").addEventListener("click", () => go(2));

/* ---------- 3. letter (typewriter) ---------- */
let typed = false;
async function typeLetter() {
  if (typed) return;
  typed = true;
  const box = $("#letter-text");
  box.innerHTML = "";
  for (const line of CONFIG.letter) {
    const p = document.createElement("p");
    const caret = document.createElement("span");
    caret.className = "caret";
    box.appendChild(p);
    const chars = Array.from(line); // keeps emojis whole
    for (const ch of chars) {
      p.textContent += ch;
      p.appendChild(caret);
      await wait(ch === "." || ch === "," ? 140 : 32);
    }
    caret.remove();
    await wait(300);
  }
  $("#letter-sign").classList.remove("hidden");
  $("#to-photos").classList.remove("hidden");
}
$("#to-photos").addEventListener("click", () => go(3));

/* ---------- 4. photos ---------- */
let galleryBuilt = false;
function buildGallery() {
  if (galleryBuilt) return;
  galleryBuilt = true;
  const g = $("#gallery");
  CONFIG.photos.forEach((p, i) => {
    const fig = document.createElement("figure");
    fig.className = "polaroid";
    fig.style.setProperty("--r", `${(i % 2 ? 1 : -1) * (2 + Math.random() * 5)}deg`);
    fig.style.animationDelay = i * 0.15 + "s";
    const img = new Image();
    img.alt = p.caption;
    img.src = p.src;
    img.onerror = () => {
      const ph = document.createElement("div");
      ph.className = "ph";
      ph.textContent = ["🌸", "💖", "🌷", "✨"][i % 4];
      img.replaceWith(ph);
    };
    const cap = document.createElement("figcaption");
    cap.textContent = p.caption;
    fig.append(img, cap);
    fig.addEventListener("click", () => {
      const on = fig.classList.contains("zoom");
      $$(".polaroid").forEach((x) => x.classList.remove("zoom"));
      if (!on) fig.classList.add("zoom");
    });
    g.appendChild(fig);
  });
}
$("#to-gift").addEventListener("click", () => go(4));

/* ---------- 5. gift + final ---------- */
$("#gift").addEventListener("click", async (e) => {
  const gift = e.currentTarget;
  if (gift.classList.contains("open")) return;
  gift.classList.add("open");
  $("#gift-hint").classList.add("hidden");
  const r = gift.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + 40, 160);
  for (let i = 0; i < 25; i++) setTimeout(spawnFloat, i * 60);
  await wait(700);
  gift.classList.add("hidden");
  $("#gift-title").classList.add("hidden");
  $("#final").classList.remove("hidden");
  rain(4500);
});

$("#replay").addEventListener("click", () => {
  typed = false;
  $("#envelope").classList.remove("open");
  $("#gift").classList.remove("open", "hidden");
  $("#gift-title").classList.remove("hidden");
  $("#gift-hint").classList.remove("hidden");
  $("#final").classList.add("hidden");
  $("#to-letter").classList.add("hidden");
  $("#to-photos").classList.add("hidden");
  $("#letter-sign").classList.add("hidden");
  $("#cake-text").textContent = "Close your eyes, make a wish, then tap each candle to blow it out 🎂";
  buildCandles();
  go(0);
});

/* ---------- confetti ---------- */
const canvas = $("#confetti");
const ctx = canvas.getContext("2d");
let parts = [];
const COLORS = ["#ff8fb8", "#ffd1e1", "#c9b6ff", "#ffe08a", "#ffb38a", "#9fe3d0", "#ffffff"];

function resize() {
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
window.addEventListener("resize", resize);

function makePart(x, y, vx, vy) {
  return {
    x, y, vx, vy,
    size: 6 + Math.random() * 8,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.3,
    heart: Math.random() < 0.3,
    life: 0,
  };
}
function burst(x, y, n) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = 4 + Math.random() * 8;
    parts.push(makePart(x, y, Math.cos(a) * s, Math.sin(a) * s - 4));
  }
}
function rain(ms) {
  const end = Date.now() + ms;
  (function drop() {
    for (let i = 0; i < 4; i++) parts.push(makePart(Math.random() * window.innerWidth, -20, (Math.random() - 0.5) * 2, 2 + Math.random() * 3));
    if (Date.now() < end) requestAnimationFrame(drop);
  })();
}
function drawHeart(s) {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.3);
  ctx.bezierCurveTo(0, 0, -s * 0.5, 0, -s * 0.5, s * 0.3);
  ctx.bezierCurveTo(-s * 0.5, s * 0.6, 0, s * 0.8, 0, s);
  ctx.bezierCurveTo(0, s * 0.8, s * 0.5, s * 0.6, s * 0.5, s * 0.3);
  ctx.bezierCurveTo(s * 0.5, 0, 0, 0, 0, s * 0.3);
  ctx.fill();
}
function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  parts = parts.filter((p) => p.y < window.innerHeight + 40 && p.life < 600);
  for (const p of parts) {
    p.vy += 0.15;
    p.vx *= 0.99;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life++;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    if (p.heart) drawHeart(p.size * 1.4);
    else ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    ctx.restore();
  }
  requestAnimationFrame(tick);
}

/* ---------- start ---------- */
fillText();
buildProgress();
buildCandles();
resize();
tick();
for (let i = 0; i < 12; i++) setTimeout(spawnFloat, i * 400);
setInterval(spawnFloat, 900);
