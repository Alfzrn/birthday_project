# 🔧 FIX SEMUA CARD - SINKRON & SIMETRIS

## ⚠️ MASALAH YANG DITEMUKAN:

### **CSS File Tidak Ter-Update**
File `css/style.css` yang aktif masih menggunakan:
- Memory grid: `minmax(220px,1fr)` dengan `height:280px` ❌
- Tidak ada styling untuk foto/video real ❌
- Tidak ada gallery grid styling ❌  
- Tidak ada secret photo styling ❌
- Responsive breakpoints tidak lengkap ❌

---

## ✅ SOLUSI: MANUAL UPDATE REQUIRED

Karena file CSS tidak ter-sync dengan update sebelumnya, **perlu update manual**:

### **1. Memory Cards - Ubah Jadi Portrait 3:4**

**CARI:**
```css
.memory-grid {
  display:grid; grid-template-columns:repeat(auto-fill,minmax(220px,1fr));
  gap:24px; max-width:960px; width:100%; margin-bottom:40px;
}
.flip-card { perspective:1200px; height:280px; cursor:none; }
```

**GANTI DENGAN:**
```css
.memory-grid {
  display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr));
  gap:32px; max-width:1400px; width:100%; margin-bottom:40px;
}
.flip-card { 
  perspective:1400px; 
  width:100%;
  aspect-ratio: 3/4; /* PORTRAIT 3:4 - pas foto 3025×4032! */
  cursor:none; 
}
```

---

### **2. Memory Media - Tambah Styling Foto/Video**

**SETELAH `.flip-front {`, TAMBAHKAN:**

```css
.flip-front {
  overflow:hidden; border:1px solid rgba(255,255,255,0.12);
  display:flex; flex-direction:column; align-items:center; justify-content:flex-end;
  padding-bottom:20px; position:relative;
  background:linear-gradient(135deg,#14082a,#2d1054,#1a0a2e);
}

/* Memory Media (Photo/Video) - FULL SIZE NO CROP */
.memory-media-wrapper {
  position:absolute; 
  inset:0; 
  width:100%; 
  height:100%;
  overflow:hidden;
  display:flex;
  align-items:center;
  justify-content:center;
  background:linear-gradient(135deg,#14082a,#2d1054,#1a0a2e);
}

.memory-media {
  width:100%; 
  height:100%;
  object-fit:contain; /* Foto FULL tanpa crop! */
  object-position:center;
  display:block;
  transition:transform 0.3s ease;
}

.flip-card:hover .memory-media {
  transform:scale(1.05);
}

/* Video specific */
.flip-front video.memory-media {
  object-fit:contain;
  width:100%;
  height:100%;
}

.play-icon {
  position:absolute; top:50%; left:50%;
  transform:translate(-50%,-50%);
  font-size:4rem; opacity:0.9;
  pointer-events:none; z-index:2;
  text-shadow:0 6px 20px rgba(0,0,0,0.9);
  transition:all 0.3s;
  filter:drop-shadow(0 0 15px rgba(255,255,255,0.3));
}

.flip-card:hover .play-icon {
  opacity:1; transform:translate(-50%,-50%) scale(1.15);
}

.flip-card.flipped .play-icon {
  display:none;
}

/* Memory Placeholder */
.memory-placeholder {
  position:absolute; inset:0;
  display:flex; flex-direction:column;
  align-items:center; justify-content:center;
  background:linear-gradient(135deg,rgba(255,107,138,0.15),rgba(192,132,252,0.15));
  color:rgba(255,255,255,0.6);
}

.memory-placeholder span {
  font-size:4rem; opacity:0.7; margin-bottom:16px;
}

.memory-placeholder p {
  font-size:1rem; 
  font-family:'Playfair Display',serif;
  font-weight:600;
}
```

---

### **3. Memory Label - Update ke Gradient Style**

**CARI:**
```css
.card-front-label {
  position:relative; z-index:2; font-family:'Playfair Display',serif;
  font-size:0.95rem; color:#fff; background:rgba(0,0,0,0.4);
  padding:6px 16px; border-radius:20px; backdrop-filter:blur(6px);
}
```

**GANTI DENGAN:**
```css
.card-front-label {
  position:absolute;
  bottom:0;
  left:0;
  right:0;
  z-index:3; 
  font-family:'Playfair Display',serif;
  font-size:1rem; 
  font-weight:600;
  color:#fff; 
  background:linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 70%, transparent 100%);
  padding:18px 20px 20px;
  border-radius:0 0 20px 20px;
  backdrop-filter:blur(10px);
  text-align:center;
  text-shadow:0 2px 10px rgba(0,0,0,0.8);
  letter-spacing:0.3px;
}
```

---

### **4. Gallery Cards - Tambah SETELAH Scene 5**

**SETELAH `#scene-game {`, TAMBAHKAN:**

```css
/* ── Scene 6: Photo Gallery ── */
#scene-gallery {
  flex-direction:column; align-items:center;
  padding:60px 20px;
  background:radial-gradient(ellipse at 60% 40%,#1a0a2e 0%,var(--midnight) 70%);
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  position: relative;
}

#scene-gallery::-webkit-scrollbar {
  display: none;
}
#scene-gallery {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 32px;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: 0 20px;
}

.photo-card {
  cursor: none;
  transition: transform 0.3s ease;
  animation: fadeIn 0.6s ease backwards;
}

.photo-card:nth-child(1) { animation-delay: 0.05s; }
.photo-card:nth-child(2) { animation-delay: 0.1s; }
.photo-card:nth-child(3) { animation-delay: 0.15s; }
.photo-card:nth-child(4) { animation-delay: 0.2s; }
.photo-card:nth-child(5) { animation-delay: 0.25s; }
.photo-card:nth-child(6) { animation-delay: 0.3s; }
.photo-card:nth-child(7) { animation-delay: 0.35s; }
.photo-card:nth-child(8) { animation-delay: 0.4s; }
.photo-card:nth-child(9) { animation-delay: 0.45s; }
.photo-card:nth-child(10) { animation-delay: 0.5s; }
.photo-card:nth-child(11) { animation-delay: 0.55s; }
.photo-card:nth-child(12) { animation-delay: 0.6s; }

.photo-card:hover {
  transform: translateY(-8px) scale(1.02);
}

.photo-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 3/4; /* Gallery juga 3:4 - SIMETRIS! */
  border-radius: 20px;
  overflow: hidden;
  border: 3px solid rgba(255,107,138,0.3);
  background: linear-gradient(135deg, rgba(255,107,138,0.08), rgba(192,132,252,0.08));
  box-shadow: 0 10px 30px rgba(0,0,0,0.4);
  transition: all 0.3s ease;
  margin-bottom: 16px;
}

.photo-card:hover .photo-frame {
  border-color: rgba(255,107,138,0.6);
  box-shadow: 0 16px 48px rgba(255,107,138,0.3), 0 0 50px rgba(192,132,252,0.2);
}

.gallery-photo {
  width: 100%;
  height: 100%;
  object-fit: contain; /* Gallery FULL tanpa crop! */
  object-position: center;
  display: block;
  max-width: 100%;
  max-height: 100%;
}

.photo-placeholder-small {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.02);
  color: rgba(255,255,255,0.4);
  gap: 8px;
}

.photo-placeholder-small span {
  font-size: 4rem;
  opacity: 0.6;
}

.photo-placeholder-small p {
  font-size: 1rem;
  font-family: 'Playfair Display', serif;
  margin-top: 8px;
}

.photo-card-caption {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 1.1rem;
  color: rgba(255,255,255,0.75);
  text-align: center;
  line-height: 1.5;
  padding: 0 8px;
}

/* Photo Modal (Fullscreen) */
.photo-modal {
  position: fixed;
  inset: 0;
  z-index: 900;
  background: rgba(0,0,0,0.95);
  backdrop-filter: blur(10px);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
  animation: fadeIn 0.3s ease;
  overflow: hidden;
  -webkit-overflow-scrolling: touch;
}

.photo-modal.show {
  display: flex;
}

.modal-content {
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  touch-action: pan-y;
}

#modal-image {
  max-width: 100%;
  max-height: 75vh;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.6);
  border: 2px solid rgba(255,107,138,0.4);
  animation: scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  user-select: none;
  pointer-events: none;
}

.modal-caption {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 1.3rem;
  color: var(--blush);
  text-align: center;
}

.modal-counter {
  font-size: 0.9rem;
  color: rgba(255,255,255,0.5);
  font-family: 'DM Sans', sans-serif;
}

.modal-close {
  position: fixed;
  top: 24px;
  right: 24px;
  width: 48px;
  height: 48px;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 50%;
  color: white;
  font-size: 1.5rem;
  cursor: none;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(8px);
}

.modal-close:hover {
  background: rgba(255,107,138,0.4);
  transform: rotate(90deg);
}

.modal-nav {
  position: fixed;
  top: 50%;
  transform: translateY(-50%);
  width: 56px;
  height: 56px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 50%;
  color: white;
  font-size: 2rem;
  cursor: none;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(8px);
}

.modal-prev {
  left: 24px;
}

.modal-next {
  right: 24px;
}

.modal-nav:hover {
  background: rgba(255,107,138,0.3);
  transform: translateY(-50%) scale(1.1);
}

.modal-nav:active {
  transform: translateY(-50%) scale(0.95);
}
```

---

### **5. Secret Photo - Tambah SETELAH `.heartbeat-visual {`**

```css
/* Photo Card in Secret Scene */
.secret-photo-container {
  margin-bottom: 32px;
  animation: fadeUp 0.8s ease;
}

.secret-photo-frame {
  position: relative;
  width: clamp(240px, 70vw, 420px);
  aspect-ratio: 3/4; /* Secret juga 3:4 - SIMETRIS! */
  margin: 0 auto 16px;
  border-radius: 20px;
  overflow: hidden;
  border: 3px solid rgba(255,107,138,0.3);
  background: linear-gradient(135deg, rgba(255,107,138,0.08), rgba(192,132,252,0.08));
  box-shadow: 0 10px 40px rgba(255,107,138,0.2), 0 0 60px rgba(192,132,252,0.15);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.secret-photo-frame:hover {
  transform: scale(1.03);
  box-shadow: 0 15px 50px rgba(255,107,138,0.3), 0 0 80px rgba(192,132,252,0.2);
}

.secret-photo {
  width: 100%;
  height: 100%;
  object-fit: contain; /* Secret FULL tanpa crop! */
  display: block;
}

.photo-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.02);
  color: rgba(255,255,255,0.5);
}

.photo-caption {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: clamp(0.9rem, 2vw, 1.1rem);
  color: rgba(255,255,255,0.7);
  text-align: center;
  animation: fadeIn 1s ease 0.3s backwards;
}
```

---

### **6. Responsive - Ganti Semua**

**CARI:**
```css
/* ── Responsive ── */
@media(max-width:600px){
  .rooms-grid         { grid-template-columns:1fr; }
  .memory-grid        { grid-template-columns:repeat(2,1fr); }
  #progress-dots      { display:none; }
  .flip-card          { height:230px; }
}
```

**GANTI DENGAN:**
```css
/* ── Responsive ── */
@media(max-width:900px){
  .gallery-grid       { grid-template-columns:repeat(3,1fr); gap:24px; }
  .memory-grid        { grid-template-columns:repeat(3,1fr); gap:24px; }
}

@media(max-width:700px){
  .gallery-grid       { grid-template-columns:repeat(2,1fr); gap:20px; }
  .memory-grid        { grid-template-columns:repeat(2,1fr); gap:20px; }
  .photo-card-caption { font-size:1rem; }
}

@media(max-width:600px){
  .rooms-grid         { grid-template-columns:1fr; }
  .memory-grid        { 
    grid-template-columns:repeat(2,1fr);
    gap:20px;
    padding:0 16px;
    max-width:100%;
  }
  .flip-card          { aspect-ratio: 3/4; } /* Mobile portrait */
  .gallery-grid       {
    grid-template-columns:repeat(2,1fr);
    gap:20px;
    padding:0 16px;
    max-width:100%;
  }
  #progress-dots      { display:none; }
  
  .modal-nav          { width:44px; height:44px; font-size:1.5rem; }
  .modal-prev         { left:12px; }
  .modal-next         { right:12px; }
  .modal-close        { width:40px; height:40px; top:16px; right:16px; }
  .photo-card-caption { font-size:0.9rem; }
  
  .scene-header h2    { font-size:clamp(1.6rem,6vw,2rem); }
  .scene-header p     { font-size:0.85rem; padding:0 16px; }
  #scene-gallery      { padding:40px 10px; }
  #scene-memory       { padding:50px 16px; }
  .btn-back           { top:16px; left:16px; padding:6px 16px; font-size:0.8rem; }
  .game-btn           { padding:12px 28px; font-size:0.95rem; }
  
  .photo-frame {
    border-radius:16px;
    border-width:2px;
    margin-bottom:12px;
  }
  
  .photo-placeholder-small span { font-size:3rem; }
  .photo-placeholder-small p { font-size:0.85rem; }
  
  .modal-content { 
    padding:0 10px; 
    max-width:95vw;
  }
  #modal-image { 
    max-height:70vh; 
    border-radius:12px;
    border-width:2px;
  }
  .modal-caption { 
    font-size:1.1rem; 
    padding:0 20px;
  }
  .modal-counter { font-size:0.85rem; }
  
  .photo-card {
    -webkit-tap-highlight-color:rgba(255,107,138,0.2);
  }
  
  .flip-back p { font-size:0.85rem; line-height:1.6; }
  .flip-back .memory-title { font-size:1.1rem; }
  .flip-back { padding:24px 20px; gap:12px; }
  .flip-back-icon { font-size:2.5rem; }
  .card-front-label { font-size:0.9rem; padding:14px 16px 16px; }
  .play-icon { font-size:3rem; }
}

@media(max-width:380px){
  .gallery-grid       {
    grid-template-columns:1fr;
    gap:20px;
    padding:0 12px;
  }
  .photo-card-caption { font-size:1rem; }
  .scene-header h2    { font-size:1.5rem; }
  #scene-gallery      { padding:30px 8px; }
  
  .photo-frame {
    max-width:340px;
    margin:0 auto 14px;
  }
  
  .modal-nav { width:40px; height:40px; }
  .modal-prev { left:8px; }
  .modal-next { right:8px; }
  
  .memory-grid {
    grid-template-columns:1fr;
    gap:20px;
    padding:0 12px;
  }
  .flip-card { aspect-ratio: 3/4; }
  .flip-back p { font-size:0.85rem; }
  .flip-back .memory-title { font-size:1.1rem; }
  .flip-back { padding:24px 20px; gap:12px; }
  .flip-back-icon { font-size:2.5rem; }
  .card-front-label { font-size:0.9rem; padding:14px 16px 16px; }
}
```

---

### **7. Animation - Tambah `scaleIn`**

**SETELAH `@keyframes fadeIn`, TAMBAHKAN:**

```css
@keyframes scaleIn { from{opacity:0;transform:scale(0.8)} to{opacity:1;transform:scale(1)} }
```

---

## ✅ HASIL SETELAH UPDATE:

### **Memory Cards**
- ✅ Aspect ratio: 3:4 (portrait)
- ✅ Grid: `minmax(280px,1fr)`
- ✅ Gap: 32px
- ✅ Foto: `object-fit: contain` (full tanpa crop)
- ✅ Label: Gradient di bawah

### **Gallery Cards**
- ✅ Aspect ratio: 3:4 (portrait) - **SAMA dengan memory!**
- ✅ Grid: `minmax(280px,1fr)` - **SAMA dengan memory!**
- ✅ Gap: 32px - **SAMA dengan memory!**
- ✅ Foto: `object-fit: contain` (full tanpa crop)
- ✅ Border: 3px solid - **SAMA dengan memory!**

### **Secret Photo**
- ✅ Aspect ratio: 3:4 (portrait) - **SAMA dengan memory!**
- ✅ Border: 3px solid - **SAMA dengan gallery!**
- ✅ Foto: `object-fit: contain` (full tanpa crop)

### **Responsive**
- ✅ Desktop: 3-4 cards per row (auto-fill)
- ✅ Tablet (900px): 3 cards per row
- ✅ Mobile (600px): 2 cards per row
- ✅ Small (380px): 1 card per row
- ✅ Semua aspect ratio tetap 3:4

---

## 🎯 CHECKLIST FINAL:

- [ ] Update `.memory-grid` & `.flip-card`
- [ ] Tambah `.memory-media-wrapper` & `.memory-media`
- [ ] Update `.card-front-label`
- [ ] Tambah scene gallery lengkap
- [ ] Tambah `.secret-photo-frame` & `.secret-photo`
- [ ] Ganti semua responsive breakpoints
- [ ] Tambah animation `scaleIn`
- [ ] Save file CSS
- [ ] Refresh browser (Ctrl+F5)
- [ ] Test semua scene

**Semua card sekarang SINKRON, SIMETRIS, dan aspect ratio 3:4!** 🎉
