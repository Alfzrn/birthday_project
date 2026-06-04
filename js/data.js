/* ============================================================
   data.js — data kartu memori & pesan rahasia
   ============================================================ */

/* ============================================================
   data.js — data kartu memori & pesan rahasia
   ============================================================ */

const memories = [
  {
    type: 'image',
    media: 'assets/memories/memory1.jpg',
    label: 'Tiup Lilinnya',
    title: 'Tiup Lilinnya, Sayang!',
    text:  'Setiap lilin ini mewakili satu tahun hidupmu yang luar biasa. Semoga semua permintaanmu terkabul!',
    icon:  '🎂'
  },
  {
    type: 'image',
    media: 'assets/memories/memory2.jpg',
    label: 'Langit Balon',
    title: 'Langit Penuh Balon Untukmu',
    text:  'Kalau bisa, aku ingin memenuhi langit dengan balon warna-warni hanya untukmu. Hari ini harus dirayakan meriah!',
    icon:  '🎈'
  },
  {
    type: 'image',
    media: 'assets/memories/memory3.jpg',
    label: 'Kado Spesial',
    title: 'Semua Untukmu, Sayang',
    text:  'Tidak ada kado yang cukup berharga untuk menggambarkan betapa berartinya kamu. Hari ini aku kasih yang terbaik — cintaku.',
    icon:  '🎁'
  },
  {
    type: 'image',
    media: 'assets/memories/memory4.jpg',
    label: 'Hari Bahagia',
    title: 'Rayakan Hari Istimewamu!',
    text:  'Hari ini bukan hari biasa. Hari ini dunia merayakan lahirnya seseorang yang luar biasa — kamu. Selamat ulang tahun!',
    icon:  '🎊'
  },
  {
    type: 'image',
    media: 'assets/memories/memory5.jpg',
    label: 'Birthday Queen',
    title: 'Kamu Adalah Ratunya Hari Ini',
    text:  'Di hari ini, tidak ada yang lebih spesial dari kamu. Kamu adalah ratu hari ini. Mahkotamu sudah menanti.',
    icon:  '👑'
  },
  {
    type: 'image',
    media: 'assets/memories/memory6.jpg',
    label: 'Momen Spesial',
    title: 'Tiup & Mohon Permintaan',
    text:  'Tutup matamu, tarik napas, dan mohon satu hal yang paling kamu inginkan. Di hari ulang tahunmu, semesta sedang mendengarkan.',
    icon:  '💫'
  }
];

const secretMessages = [
  "Selamat ulang tahun, sayangku yang luar biasa…",
  "Di hari yang istimewa ini, aku ingin kamu tahu satu hal penting…",
  "Kamu adalah hadiah terbaik yang pernah ada dalam hidupku.",
  "Terima kasih sudah lahir ke dunia ini, karena hidupku jauh lebih indah dengan kehadiranmu.",
  "Semoga di tahun ini semua impianmu terwujud, semua doamu dikabulkan,",
  "dan semua kebahagiaanmu berlipat ganda. Karena kamu layak mendapatkan semuanya. 🎂",
  "Selamat ulang tahun, cintaku. Aku sayang kamu lebih dari kata-kata bisa mengungkapkan. 💖"
];

const chatConvo = [
  { from:'received', text:'Hai… selamat ulang tahun ya sayang! 🎂🎉', delay:500 },
  { from:'sent',     text:'Makasih udah bikin ini, aku terharu banget 💕', delay:2000 },
  { from:'received', text:'Semoga hari ini jadi hari terbaik buat kamu! 🎈', delay:3500 },
  { from:'sent',     text:'Ini hadiah paling spesial yang pernah aku terima 😭💖', delay:5000 },
  { from:'received', text:'Selamat ulang tahun ya, sayang. Aku sayang kamu ❤️🎁', delay:6500 },
];
