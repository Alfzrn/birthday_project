/* ============================================================
   music.js — Local MP3 music player & SFX
   ============================================================ */

let audioPlayer = null, musicPlaying = false, musicReady = false;

/* ── Initialize Audio Player ── */
function initAudioPlayer() {
  if (!audioPlayer) {
    audioPlayer = new Audio('song.mp3');
    audioPlayer.loop = true;
    audioPlayer.volume = 0.55; // 55% volume
    
    // Event listeners
    audioPlayer.addEventListener('canplaythrough', () => {
      musicReady = true;
      console.log('✅ Musik berhasil dimuat!');
    });
    
    audioPlayer.addEventListener('error', (e) => {
      console.error('❌ Error loading music:', e);
      musicReady = false;
      
      // Show helpful error message
      const errorMsg = `
⚠️ FILE MUSIK TIDAK DITEMUKAN!

Untuk menambahkan musik:
1. Siapkan file MP3 musik birthday
2. Rename file jadi "song.mp3"
3. Taruh file di folder: d:\\birthday_project\\song.mp3
4. Refresh browser (Ctrl+F5)

File harus sejajar dengan index.html!

Struktur folder yang benar:
birthday_project/
├── song.mp3       ← File musik di sini
├── index.html
├── css/
└── js/

Untuk sekarang, website tetap bisa digunakan tanpa musik.
      `;
      console.warn(errorMsg);
      
      // Optional: Show user-friendly toast
      setTimeout(() => {
        showToast('🎵 Musik belum tersedia. Tambahkan file song.mp3');
      }, 1000);
    });
    
    audioPlayer.addEventListener('ended', () => {
      if (audioPlayer.loop) {
        audioPlayer.play();
      }
    });
    
    // Load the audio
    audioPlayer.load();
  }
}

// Initialize player on page load
window.addEventListener('load', initAudioPlayer);

function startMusic() {
  if (!audioPlayer) initAudioPlayer();
  
  if (musicReady && audioPlayer) {
    audioPlayer.play()
      .then(() => {
        musicPlaying = true;
        updateMusicBtn();
      })
      .catch(err => {
        console.log('Autoplay prevented:', err);
        // Browser might block autoplay, user needs to interact first
      });
  } else if (audioPlayer && !musicReady) {
    // Music file not loaded, show helpful message
    showToast('🎵 Tambahkan file song.mp3 untuk musik');
  }
}

function toggleMusic() {
  if (!audioPlayer) initAudioPlayer();
  
  if (!musicReady) { 
    showToast('🎵 File musik belum tersedia. Tambahkan song.mp3'); 
    console.warn('⚠️ Taruh file song.mp3 di folder root (sejajar dengan index.html)');
    return; 
  }
  
  if (musicPlaying) { 
    audioPlayer.pause(); 
    musicPlaying = false; 
  } else { 
    audioPlayer.play()
      .then(() => {
        musicPlaying = true;
        showToast('🎵 Musik dimulai!');
      })
      .catch(err => {
        console.error('Play error:', err);
        showToast('❌ Tidak bisa memutar musik');
      });
  }
  updateMusicBtn();
}

function updateMusicBtn() {
  const btn = document.getElementById('music-btn');
  if (btn) {
    btn.textContent = musicPlaying ? '🎵' : '🔇';
  }
  const lbl = document.getElementById('music-label');
  if (lbl) {
    lbl.textContent = musicReady 
      ? (musicPlaying ? '🎵 Musik Dimainkan' : '🔇 Musik Dipause')
      : '🎵 Tambahkan song.mp3';
    lbl.classList.add('show');
    setTimeout(() => lbl.classList.remove('show'), 3000);
  }
}

/* ── SFX via Web Audio API ── */
let audioCtx;
function getCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function playSFX(type) {
  const ctx = getCtx();
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.connect(g); g.connect(ctx.destination);

  if (type === 'pop') {
    o.frequency.setValueAtTime(800, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.15);
    g.gain.setValueAtTime(0.3, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
  }
  if (type === 'unlock') {
    o.frequency.setValueAtTime(400, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 0.4);
    g.gain.setValueAtTime(0.2, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
  }
  if (type === 'win') {
    [600, 800, 1000, 1200].forEach((f, i) => {
      const oo = ctx.createOscillator(), gg = ctx.createGain();
      oo.connect(gg); gg.connect(ctx.destination);
      oo.frequency.value = f;
      gg.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.1);
      gg.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.1 + 0.3);
      oo.start(ctx.currentTime + i * 0.1);
      oo.stop(ctx.currentTime + i * 0.1 + 0.3);
    });
  }
  o.start(ctx.currentTime);
  o.stop(ctx.currentTime + 0.5);
}
