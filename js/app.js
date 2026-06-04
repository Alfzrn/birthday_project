/* ============================================================
   app.js — fitur utama: memory cards, envelope, game, typing, ending
   ============================================================ */

/* ── Custom Cursor ── */
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursor-trail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
});
setInterval(() => {
  tx += (mx - tx) * 0.2; ty += (my - ty) * 0.2;
  trail.style.left = tx + 'px'; trail.style.top = ty + 'px';
}, 16);

/* ── Music button binding ── */
document.getElementById('music-btn').onclick = toggleMusic;
document.addEventListener('keydown', e => { if (e.key === 'm') toggleMusic(); });

/* ── Memory Cards ── */
function initMemory() {
  const grid = document.getElementById('memory-grid');
  if (grid.children.length) return;
  
  memories.forEach((m, index) => {
    // Create media content (image or video)
    let mediaHTML = '';
    if (m.type === 'video') {
      // Video card
      mediaHTML = `
        <video class="memory-media" playsinline loop muted>
          <source src="${m.media}" type="video/mp4">
          Your browser doesn't support video.
        </video>
        <div class="play-icon">▶️</div>
      `;
    } else {
      // Image card (with placeholder fallback)
      mediaHTML = `
        <div class="memory-media-wrapper">
          <img src="${m.media}" alt="${m.label}" class="memory-media" 
               onerror="this.parentElement.innerHTML='<div class=memory-placeholder><span>📷</span><p>${m.label}</p></div>'">
        </div>
      `;
    }
    
    grid.innerHTML += `
    <div class="flip-card" data-index="${index}">
      <div class="flip-card-inner">
        <div class="flip-front">
          ${mediaHTML}
          <div class="card-front-label">${m.label}</div>
        </div>
        <div class="flip-back">
          <div class="flip-back-icon">${m.icon}</div>
          <div class="memory-title">${m.title}</div>
          <p>${m.text}</p>
        </div>
      </div>
    </div>`;
  });
  
  // Add click handler untuk flip cards
  document.querySelectorAll('.flip-card').forEach(card => {
    card.addEventListener('click', function() {
      this.classList.toggle('flipped');
      
      // Play/pause video if it's a video card
      const video = this.querySelector('video');
      if (video) {
        if (this.classList.contains('flipped')) {
          video.pause();
        } else {
          video.play().catch(e => console.log('Video autoplay prevented'));
        }
      }
    });
  });
}

/* ── Envelope ── */
function openEnvelope() {
  const env    = document.getElementById('envelope');
  const letter = document.getElementById('wish-letter');
  const hint   = document.getElementById('env-hint');
  if (!env.classList.contains('open')) {
    env.classList.add('open');
    hint.textContent = '';
    playSFX('unlock');
    setTimeout(() => {
      letter.classList.add('show');
      showToast('💌 Surat cinta untukmu terbuka!');
    }, 500);
  }
}

/* ── Mini Game ── */
let score = 0, gameActive = false, gameTimer = 30, spawnInterval, timerInterval;
const GOAL       = 15;
const heartEmojis = ['❤️','💗','💕','💖','💓','💞','🌹'];

function startGame() {
  score = 0; gameTimer = 30; gameActive = true;
  document.getElementById('score').textContent      = 0;
  document.getElementById('timer').textContent      = 30;
  document.getElementById('timer-fill').style.width = '100%';
  document.getElementById('game-start-btn').style.display = 'none';
  document.getElementById('game-result').style.display    = 'none';
  document.getElementById('game-arena').innerHTML         = '';
  playSFX('pop');

  spawnInterval = setInterval(spawnHeart, 600);
  timerInterval = setInterval(() => {
    gameTimer--;
    document.getElementById('timer').textContent      = gameTimer;
    document.getElementById('timer-fill').style.width = (gameTimer / 30 * 100) + '%';
    if (gameTimer <= 0) endGame();
  }, 1000);
}

function spawnHeart() {
  if (!gameActive) return;
  const arena = document.getElementById('game-arena');
  const el    = document.createElement('div');
  el.className  = 'heart-balloon';
  el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  el.style.left = Math.random() * 85 + '%';
  el.style.bottom = '0';
  const dur = 2 + Math.random() * 2;
  el.style.setProperty('--dur', dur + 's');

  el.onclick = e => {
    if (!gameActive) return;
    e.stopPropagation();
    score++;
    document.getElementById('score').textContent = score;

    const burst = document.createElement('div');
    burst.className  = 'pop-burst';
    burst.textContent = '💥';
    burst.style.left = (e.clientX - arena.getBoundingClientRect().left) + 'px';
    burst.style.top  = (e.clientY - arena.getBoundingClientRect().top)  + 'px';
    arena.appendChild(burst);
    setTimeout(() => burst.remove(), 500);

    el.remove();
    playSFX('pop');
    if (score >= GOAL) endGame(true);
  };

  arena.appendChild(el);
  setTimeout(() => { if (el.parentNode) el.remove(); }, dur * 1000 + 200);
}

function endGame(won) {
  gameActive = false;
  clearInterval(spawnInterval); clearInterval(timerInterval);
  document.getElementById('game-arena').innerHTML = '';

  const resDiv  = document.getElementById('game-result');
  const resText = document.getElementById('game-result-text');
  const resBtn  = document.getElementById('game-action-btn');
  resDiv.style.display = 'block';

  if (won || score >= GOAL) {
    resText.textContent = `Luar biasa! Kamu mengumpulkan ${score} hati 💖`;
    resBtn.textContent  = '🔓 Buka Secret Corner →';
    resBtn.onclick = () => { unlockSecret(); goToScene('secret'); };
    playSFX('win'); spawnConfetti(); showToast('🎉 Secret Corner terbuka!');
  } else {
    resText.textContent = `Kamu dapat ${score} hati. Butuh 15 untuk membuka rahasia!`;
    resBtn.textContent  = 'Coba Lagi 💪';
    resBtn.onclick = () => {
      document.getElementById('game-start-btn').style.display = '';
      resDiv.style.display = 'none';
    };
  }
}

function unlockSecret() {
  const card = document.getElementById('secret-card');
  card.classList.remove('locked');
  card.onclick = () => goToScene('secret');
  card.querySelector('.room-locked').textContent = '🔓';
  card.querySelector('.room-desc').textContent   = 'Pesan rahasia untukmu sudah menanti di sini… 💖';
}

/* ── Typing Effect (Secret Scene) ── */
let typingIndex = 0, charIndex = 0, typingActive = false;

function startTyping() {
  typingIndex = 0; charIndex = 0; typingActive = true;
  document.getElementById('typed-message').innerHTML = '<span class="cursor-blink"></span>';
  document.getElementById('ending-btn').style.display = 'none';
  typeNext();
}

function typeNext() {
  if (!typingActive) return;
  if (typingIndex >= secretMessages.length) {
    document.getElementById('ending-btn').style.display = 'inline-block';
    return;
  }
  const msg       = secretMessages[typingIndex];
  const container = document.getElementById('typed-message');
  container.innerHTML = container.innerHTML.replace('<span class="cursor-blink"></span>', '');

  const line = document.createElement('p');
  line.style.marginBottom = '12px';
  container.appendChild(line);
  container.innerHTML += '<span class="cursor-blink"></span>';

  let ci = 0;
  const typeChar = () => {
    if (ci < msg.length) {
      line.textContent += msg[ci]; ci++;
      setTimeout(typeChar, 20 + Math.random() * 15); // Lebih cepat: 20-35ms (sebelumnya 40-70ms)
    } else {
      typingIndex++;
      setTimeout(typeNext, 300); // Lebih cepat: 300ms (sebelumnya 700ms)
    }
  };
  typeChar();
}

/* ── Ending Scene ── */
let fwCtx, fwAnimId, loveCount = 0;

function startEnding() {
  spawnConfetti(80);
  const canvas = document.getElementById('fireworks-canvas');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  fwCtx = canvas.getContext('2d');

  const particles = [];
  function launchFW() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.6;
    const colors = ['#ff6b8a','#c084fc','#fbbfd0','#fff','#f5c842','#ff3d6e'];
    for (let i = 0; i < 60; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 4;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1, r: 2 + Math.random() * 2
      });
    }
  }
  setInterval(launchFW, 900); launchFW();

  function drawFW() {
    fwCtx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.07; p.vx *= 0.98; p.vy *= 0.98; p.life -= 0.018;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      fwCtx.beginPath(); fwCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      fwCtx.fillStyle = p.color; fwCtx.globalAlpha = p.life; fwCtx.fill(); fwCtx.globalAlpha = 1;
    }
    fwAnimId = requestAnimationFrame(drawFW);
  }
  drawFW(); playSFX('win');
}

function loveBtnClick() {
  loveCount++;
  document.getElementById('love-counter').textContent = `Kamu sudah bilang I lovv u ${loveCount} kali 💕`;
  playSFX('pop'); spawnConfetti(20);
  const btn = event.target;
  btn.style.transform = 'scale(1.3)';
  setTimeout(() => btn.style.transform = '', 200);
}

function replay() {
  if (fwAnimId) cancelAnimationFrame(fwAnimId);
  goToScene('opening');
}

/* ── Confetti ── */
function spawnConfetti(n = 40) {
  const colors = ['#ff6b8a','#c084fc','#fbbfd0','#f5c842','#6bffdb','#fff','#ff3d6e'];
  for (let i = 0; i < n; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.left       = Math.random() * 100 + 'vw';
    el.style.top        = '-10px';
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.setProperty('--cf-dur',   (3 + Math.random() * 3) + 's');
    el.style.setProperty('--cf-delay', (Math.random() * 1.5) + 's');
    el.style.transform  = `rotate(${Math.random() * 360}deg)`;
    el.style.width      = (6 + Math.random() * 6) + 'px';
    el.style.height     = (6 + Math.random() * 10) + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 7000);
  }
}

/* ── Toast ── */
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

/* ── Chat ── */
function openChat() {
  const overlay = document.getElementById('chat-overlay');
  const msgs    = document.getElementById('chat-messages');
  overlay.classList.add('show'); msgs.innerHTML = '';
  chatConvo.forEach(c => {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className  = `chat-msg ${c.from}`;
      el.textContent = c.text;
      msgs.appendChild(el);
      msgs.scrollTop = msgs.scrollHeight;
    }, c.delay);
  });
}
function closeChat() { document.getElementById('chat-overlay').classList.remove('show'); }

/* ── Easter egg: klik judul 3x untuk buka chat ── */
let titleClicks = 0;
document.querySelector('.opening-title')?.addEventListener('click', () => {
  titleClicks++;
  if (titleClicks >= 3) openChat();
});
setTimeout(() => {
  if (currentScene === 'opening') showToast('🎉 Klik judul 3x untuk kejutan birthday!');
}, 9000);
