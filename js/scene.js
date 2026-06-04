/* ============================================================
   scene.js — scene management, animasi latar (stars, petals, hearts)
   ============================================================ */

const scenes = ['opening', 'map', 'memory', 'wish', 'game', 'secret', 'ending'];
let currentScene = 'opening';

function goToScene(name) {
  startMusic(); // coba play musik saat ada interaksi
  document.getElementById('scene-' + currentScene).classList.remove('active');
  document.getElementById('scene-' + name).classList.add('active');
  currentScene = name;
  document.querySelectorAll('.dot').forEach((dot, i) =>
    dot.classList.toggle('active', scenes[i] === name)
  );
  window.scrollTo(0, 0);

  if (name === 'memory') initMemory();
  if (name === 'secret') startTyping();
  if (name === 'ending') startEnding();
}

/* ── Stars Canvas ── */
function initStars() {
  const c = document.getElementById('stars-canvas');
  const ctx = c.getContext('2d');

  function resize() { c.width = window.innerWidth; c.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  const stars = Array.from({ length: 220 }, () => ({
    x: Math.random() * c.width,
    y: Math.random() * c.height,
    r: Math.random() * 1.5 + 0.3,
    a: Math.random() * Math.PI * 2,
    spd: Math.random() * 0.008 + 0.003
  }));

  function draw() {
    ctx.clearRect(0, 0, c.width, c.height);
    stars.forEach(s => {
      s.a += s.spd;
      const alpha = 0.4 + 0.4 * Math.sin(s.a);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,220,230,${alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
}

/* ── Rose Petals / Sparkles ── */
function initPetals() {
  const container = document.getElementById('petals-container');
  const petals = ['🎊', '⭐', '✨', '🌟', '💫', '🎉'];
  for (let i = 0; i < 20; i++) {
    const el = document.createElement('div');
    el.className = 'petal';
    el.textContent = petals[Math.floor(Math.random() * petals.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.setProperty('--pd', (8 + Math.random() * 10) + 's');
    el.style.setProperty('--pdelay', (Math.random() * 12) + 's');
    el.style.setProperty('--px', (Math.random() * 60 - 30) + 'px');
    el.style.fontSize = (10 + Math.random() * 14) + 'px';
    container.appendChild(el);
  }
}

/* ── Floating Hearts ── */
function initFloatingHearts() {
  const emojis = ['🎂', '🎈', '🎉', '🎁', '✨', '🌟', '💖', '🎊'];
  const container = document.getElementById('floating-hearts');
  for (let i = 0; i < 20; i++) {
    const el = document.createElement('div');
    el.className = 'floating-heart';
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.setProperty('--fh-dur', (6 + Math.random() * 8) + 's');
    el.style.setProperty('--fh-delay', (Math.random() * 12) + 's');
    container.appendChild(el);
  }
}

/* ── Init on load ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loading').classList.add('hidden');
    initFloatingHearts();
    initStars();
    initPetals();
    setTimeout(() => showToast('🎵 Klik 🎵 untuk memutar lagu birthday spesial ♥'), 1000);
  }, 2800);
});
