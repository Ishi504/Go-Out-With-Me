// ── No-button messages ────────────────────────────
const noMessages = [
  "Are you sure? 🥺",
  "Please reconsider... 😢",
  "My heart is breaking...",
  "Come on, just say yes!",
  "I'll buy you ice cream 🍦",
  "I'll cry... 😭",
  "Wrong button!! 😤",
  "You misclicked, right? 😅",
  "Try again... pretty please 🙏",
  "I made a whole website for you!!",
  "This button is haunted 👻",
  "Nooooooo 💔",
  "My dog says yes for me 🐶",
  "Even the stars say yes ✨",
  "I'll learn guitar for you 🎸",
  "I promise I'm fun! 🎉",
  "Last chance... 😬",
  "The no button is shrinking 👀",
  "Ok fine... JK NEVER GIVING UP 😤💕",
  "You're really testing me 😭💔",
];

const emojis = ["🌹","💐","🥺","😍","💘","🌸","💌","🫶","✨","💕","🎀","🍓"];

let noCount = 0;

// ── Spawn floating background hearts ──────────────
(function spawnHearts() {
  const container = document.getElementById('hearts');
  const heartEmojis = ['💕','💗','💓','💞','✨','🌸','🌹','💖'];
  for (let i = 0; i < 12; i++) {
    const h = document.createElement('div');
    h.className = 'heart-float';
    h.style.left              = (Math.random() * 100) + '%';
    h.style.animationDuration = (5 + Math.random() * 8) + 's';
    h.style.animationDelay    = (Math.random() * 7) + 's';
    h.style.fontSize          = (12 + Math.random() * 16) + 'px';
    h.textContent             = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    container.appendChild(h);
  }
})();

// ── Handle NO click ────────────────────────────────
function sayNo() {
  noCount++;

  const noBtn   = document.getElementById('btn-no');
  const btnArea = document.getElementById('btn-area');
  const popup   = document.getElementById('popup-msg');
  const emoji   = document.getElementById('main-emoji');
  const sub     = document.getElementById('subtitle');

  // Shrink the no button gradually
  const scale      = Math.max(0.45, 1 - noCount * 0.055);
  const newSize    = Math.max(9,  15 * scale);
  const padV       = Math.max(5,  10 * scale);
  const padH       = Math.max(12, 28 * scale);
  noBtn.style.fontSize = newSize + 'px';
  noBtn.style.padding  = padV + 'px ' + padH + 'px';

  // Move button to a random position inside btn-area
  const areaW = btnArea.offsetWidth;
  const areaH = btnArea.offsetHeight;
  const btnW  = noBtn.offsetWidth  || 80;
  const btnH  = noBtn.offsetHeight || 40;
  const maxX  = Math.max(0, areaW - btnW);
  const maxY  = Math.max(0, areaH - btnH);
  noBtn.style.position  = 'absolute';
  noBtn.style.left      = Math.floor(Math.random() * maxX) + 'px';
  noBtn.style.top       = Math.floor(Math.random() * maxY) + 'px';
  noBtn.style.transform = 'none';

  // Show popup message
  const msg = noMessages[(noCount - 1) % noMessages.length];
  popup.textContent = msg;
  popup.style.animation = 'none';
  void popup.offsetWidth; // reflow
  popup.style.animation = 'popIn 0.35s ease';

  // Cycle emoji
  emoji.textContent = emojis[noCount % emojis.length];

  // Update subtitle based on no count
  if (noCount >= 15) {
    sub.textContent = "Ok... you win. JK, never giving up 😤💕";
  } else if (noCount >= 10) {
    sub.textContent = "You're really making me work for this 😤";
  } else if (noCount >= 5) {
    sub.textContent = "The yes button is getting lonely... 💔";
  }
}

// ── Handle YES click ───────────────────────────────
function sayYes() {
  document.getElementById('main-screen').classList.add('hidden');
  document.getElementById('yes-screen').classList.remove('hidden');
  launchConfetti();
}

// ── Confetti burst ─────────────────────────────────
function launchConfetti() {
  const confettiEmojis = ['💖','🌹','✨','💌','🎉','💐','🥰','💘','🎊','🌸','🎀'];
  for (let i = 0; i < 22; i++) {
    const el = document.createElement('div');
    el.className    = 'confetti-particle';
    el.textContent  = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];
    el.style.left   = (Math.random() * 100) + 'vw';
    el.style.bottom = '0';
    el.style.fontSize          = (16 + Math.random() * 20) + 'px';
    el.style.animationDuration = (2.5 + Math.random() * 3) + 's';
    el.style.animationDelay    = (Math.random() * 1.8) + 's';
    document.body.appendChild(el);
    // Clean up after animation
    setTimeout(() => el.remove(), 7000);
  }
}