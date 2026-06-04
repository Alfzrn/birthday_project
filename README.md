# 🎂 Happy Birthday, My Love

Proyek birthday game interaktif yang sudah dipisah rapi per format file.

## 📁 Struktur Folder

```
birthday_project/
│
├── index.html          ← Halaman utama (HTML murni, tanpa style/script inline)
│
├── css/
│   └── style.css       ← Semua styling (variabel, animasi, layout, tiap scene)
│
├── js/
│   ├── data.js         ← Data: kartu memori, pesan rahasia, chat
│   ├── music.js        ← YouTube player & SFX (Web Audio API)
│   ├── scene.js        ← Scene manager, bintang, petal, floating hearts
│   └── app.js          ← Fitur utama: cursor, game, envelope, typing, ending
│
└── assets/             ← (opsional) untuk gambar atau file lokal
    └── music.mp3       ← Taruh file lagu di sini jika ingin offline
```

## 🔗 Urutan Load Script

Script di-load dalam urutan yang benar di akhir `index.html`:
1. `data.js`   — harus paling pertama (menyediakan data global)
2. `music.js`  — menyediakan fungsi `onYouTubeIframeAPIReady`
3. `scene.js`  — menyediakan `goToScene`, `showToast`
4. `app.js`    — menggunakan semua fungsi di atas
5. YouTube API — dipanggil terakhir, akan trigger `onYouTubeIframeAPIReady`

## 🚀 Cara Jalankan

Cukup buka `index.html` di browser.
> **Musik:** Sekarang menggunakan file MP3 lokal (`song.mp3`) - tidak perlu koneksi internet!

## ✨ Fitur

| Scene         | Deskripsi                                     |
|---------------|-----------------------------------------------|
| Opening       | Animasi bintang + kartu hero pembuka          |
| Map           | Pilih ruangan yang ingin dijelajahi           |
| Memory Lane   | 6 kartu flip dengan ilustrasi SVG             |
| Wish Room     | Amplop interaktif + surat cinta               |
| Love Catch    | Mini game: tangkap 15 hati dalam 30 detik     |
| Secret Corner | Pesan rahasia dengan efek ketik otomatis      |
| Ending        | Kembang api + tombol "Aku Sayang Kamu"        |

---

## 📸 Cara Menambahkan Foto di Secret Scene

1. **Siapkan foto kenangan** (format: JPG, PNG, atau WebP)
2. **Letakkan foto** di folder `assets/` dengan nama misalnya `photo.jpg`
3. **Edit `index.html`**, cari bagian `SCENE 6 — SECRET MESSAGE`
4. **Hapus atau comment** bagian `<div class="photo-placeholder">...</div>`
5. **Uncomment** baris berikut dan sesuaikan nama file:
   ```html
   <img src="assets/photo.jpg" alt="Special Memory" class="secret-photo">
   ```

### Contoh Perubahan:

**SEBELUM (placeholder):**
```html
<div class="photo-placeholder">
  <span style="font-size: 4rem;">📸</span>
  <p>Foto kenangan kita bersama</p>
</div>
```

**SESUDAH (dengan foto asli):**
```html
<img src="assets/photo.jpg" alt="Special Memory" class="secret-photo">
```

---

## 🐛 Bug Fixes & Updates

### ✅ Update Terbaru:

**1. Mempercepat Typing Effect di Secret Scene**
- Delay per karakter: **20-35ms** (sebelumnya: 40-70ms) → 2x lebih cepat!
- Delay antar baris: **300ms** (sebelumnya: 700ms) → lebih responsif!
- Total waktu tunggu berkurang drastis dari ~30 detik menjadi ~12 detik

**2. Menambahkan Photo Card**
- Added dedicated photo section di Secret Scene
- Styling dengan border gradient dan hover effect
- Photo caption dengan font italic yang romantis
- Responsive untuk mobile dan desktop


---

## 📸 Scene Baru: Photo Gallery (12 Foto)

Scene baru telah ditambahkan dengan fitur-fitur:

### ✨ Fitur Gallery:
- **12 Photo Cards** dalam grid layout 4×3 yang cantik
- **Fullscreen Modal** untuk melihat foto lebih detail
- **Navigasi Arrow** untuk berpindah antar foto
- **Keyboard Support** (← → untuk navigasi, ESC untuk keluar)
- **Hover Effects** dengan shadow & glow
- **Staggered Animation** saat page load
- **Responsive** untuk mobile (2 kolom) & desktop (4 kolom)

### 📁 Struktur Folder:
```
assets/
└── gallery/
    ├── photo1.jpg
    ├── photo2.jpg
    ├── photo3.jpg
    ├── photo4.jpg
    ├── photo5.jpg
    ├── photo6.jpg
    ├── photo7.jpg
    ├── photo8.jpg
    ├── photo9.jpg
    ├── photo10.jpg
    ├── photo11.jpg
    └── photo12.jpg
```

### 🎯 Cara Menggunakan Gallery:

1. **Siapkan 12 foto** (format: JPG, PNG, WebP)
2. **Rename** foto menjadi `photo1.jpg` sampai `photo12.jpg`
3. **Taruh** semua foto di folder `assets/gallery/`
4. **Edit** `index.html`, cari "SCENE 6 — PHOTO GALLERY"
5. Untuk setiap photo card, **hapus** placeholder dan **uncomment**:
   ```html
   <img src="assets/gallery/photo1.jpg" alt="Moment 1" class="gallery-photo">
   ```
6. **(Opsional)** Edit caption di `<div class="photo-card-caption">...</div>`

### 📖 Panduan Lengkap:
Buka file **`GALLERY_GUIDE.html`** di browser untuk panduan visual interaktif lengkap!

### ⌨️ Keyboard Shortcuts:
| Tombol | Fungsi |
|--------|--------|
| `←` | Foto sebelumnya |
| `→` | Foto selanjutnya |
| `ESC` | Keluar dari fullscreen |
| Click area gelap | Keluar dari fullscreen |


---

## 🎵 Musik Lokal (MP3)

Website sekarang menggunakan **file MP3 lokal** untuk musik, bukan YouTube!

### ✅ Keuntungan:
- ✅ **Offline mode** - tidak perlu internet
- ✅ **Faster loading** - tidak load YouTube API
- ✅ **No ads** - tanpa iklan
- ✅ **Better control** - volume & playback penuh
- ✅ **Privacy** - no tracking

### 📁 File Musik:
Taruh file musik dengan nama `song.mp3` di root folder:
```
birthday_project/
├── song.mp3          ← File musik di sini
├── index.html
└── ...
```

### 🎼 Cara Ganti Musik:
1. Siapkan file MP3 (recommend: 192kbps, 5-10MB)
2. Rename jadi `song.mp3`
3. Replace file di root folder
4. Refresh browser (Ctrl+F5)

### 📖 Panduan Lengkap:
Buka **`MUSIC_GUIDE.md`** untuk:
- Format audio support
- Settings volume & loop
- Troubleshooting
- Tips compress MP3
- Multiple songs (playlist)
