/**
 * ─────────────────────────────────────────────────────────────────
 *  KONFIGURASI UTAMA — Undangan Celestial Blue
 *  The Wedding of Maestro & Farida — Sabtu, 10 Juli 2027
 * ─────────────────────────────────────────────────────────────────
 *  Semua yang sering diganti (musik, link maps, rekening hadiah,
 *  posisi overlay) ada di file ini. Ubah → push → Cloudflare Pages
 *  otomatis rebuild.
 */

const CDN =
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/ICHA-SONI-9-MEI-2027";
const RAW =
  "https://raw.githubusercontent.com/Redpannnn/aset-memoraa/main/ICHA-SONI-9-MEI-2027";

const CDN_G = "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main";
const RAW_G = "https://raw.githubusercontent.com/Redpannnn/aset-memoraa/main";

export const ASSET = {
  /** Slide 1 — cover amplop (VIDEO) */
  cover: [`${CDN}/OPENING.mp4`, `${RAW}/OPENING.mp4`],

  /** Slide 2 — video pembuka (otomatis jalan + musik nyala saat OPEN) */
  hero: [`${CDN}/VIDEO.mp4`, `${RAW}/VIDEO.mp4`],

  /** Slide 3 — gambar */
  slide3: [`${CDN}/PRAY.webp`, `${RAW}/PRAY.webp`],

  /** Slide 4 — The Groom & The Bride */
  slide4: [`${CDN}/COUPLE.webp`, `${RAW}/COUPLE.webp`],

  /** Slide 5 — Counting Days (countdown dioverlay di kotak atas) */
  slide5: [`${CDN}/COUNTDOWN.webp`, `${RAW}/COUNTDOWN.webp`],

  /** Slide 6 — The Wedding (akad & resepsi + tombol maps) */
  slide6: [`${CDN}/EVENT.webp`, `${RAW}/EVENT.webp`],

  /** Wallpaper slide Our Story, Galery-Gift & RSVP */
  bg: [`${CDN}/BG.webp`, `${RAW}/BG.webp`],

  /** Slide 10 — penutup */
  closing: [`${CDN}/CLOSING.webp`, `${RAW}/CLOSING.webp`],

  /**
   * GANTI DI SINI — link musik latar (mulai otomatis saat tamu tekan OPEN).
   * Saat ini contoh: ramysabry.mp3 dari repo aset-memoraa.
   * Tinggal tukar dengan link mp3 yang lu mau (jsDelivr / hosting lain).
   */
  music: [
    `${CDN_G}/ARIF-LATHIFA/ramysabry.mp3`,
    `${RAW_G}/ARIF-LATHIFA/ramysabry.mp3`,
  ],

  /** Slide 8 — foto galeri (Maestro-Septi). Tambah/hapus bebas. */
  gallery: [
    [`${CDN_G}/Maestro-Septi/5.jpg`, `${RAW_G}/Maestro-Septi/5.jpg`],
    [`${CDN_G}/Maestro-Septi/6.jpg`, `${RAW_G}/Maestro-Septi/6.jpg`],
    [`${CDN_G}/Maestro-Septi/7.jpg`, `${RAW_G}/Maestro-Septi/7.jpg`],
    [`${CDN_G}/Maestro-Septi/8.jpg`, `${RAW_G}/Maestro-Septi/8.jpg`],
    [`${CDN_G}/Maestro-Septi/9.jpg`, `${RAW_G}/Maestro-Septi/9.jpg`],
  ],
} as const;

export const WEDDING = {
  couple: "Icha & Soni",
  groomFull: "Soni Rahma Mubarok",
  brideFull: "Anis Siti Latipah",

  /** Target countdown (Slide 5) — 10 Juli 2027, pukul 08.00 WIB */
  akad: {
    dateISO: "2027-05-09T08:00:00+07:00",
    dateLabel: "Minggu, 9 Mei 2027",
    timeLabel: "Pukul 08.00 - 09.00",
    venue: "Rumah Mempelai Wanita",
    address:
      "Kp. Panembong Kulon, RT 003 / RW 006, Rajapolah, Tasikmalaya",
    /** GANTI: link Google Maps akad (sementara maps bebas) */
    mapsUrl: "https://maps.google.com/?q=Bojonegoro",
  },
  resepsi: {
    dateLabel: "Minggu, 9 Mei 2027",
    timeLabel: "Pukul 10.00 - Selesai",
    venue: "Rumah Mempelai Wanita",
    address:
      "Kp. Panembong Kulon, RT 003 / RW 006, Rajapolah, Tasikmalaya",
    /** GANTI: link Google Maps resepsi (sementara maps bebas) */
    mapsUrl: "https://maps.google.com/?q=Bojonegoro",
  },
};

/** Alias tanggal countdown */
export const WEDDING_DATE = WEDDING.akad.dateISO;

/**
 * Posisi overlay di Slide 1 (video cover 1080x1920).
 * Semua dalam persen dari TINGGI media yang tampil.
 * Di video: amplop+tassel berakhir ±74.7%, teks "Kepada Yth."
 * "Bapak/ Ibu/ Saudara/i :" di ±84.7%..87.3%.
 *   nameTopPct   → posisi atas nama tamu (di bawah teks "Kepada Yth.")
 *   buttonTopPct → posisi atas tombol OPEN (di bawah gambar amplop)
 */
export const COVER_LAYOUT = {
  natW: 1080,
  natH: 1920,
  nameTopPct: 0.885,
  buttonTopPct: 0.655,
};

/**
 * Posisi kotak countdown (Hari/Jam/Menit/Detik) di dalam
 * frame ornamen bagian ATAS gambar SLIDE5.jpg (1080x1920).
 * Interior bersih frame: y ±17%..34.5%, x ±15%..83%.
 *   bottomPct → jarak kotak dari BAWAH gambar (%)
 *   leftPct   → posisi horizontal (%), 50 = tengah
 *   widthPct  → lebar total deretan 4 kotak (%)
 *   scale     → skala keseluruhan (1 = normal)
 */
export const COUNTDOWN_BOX = {
  bottomPct: 68.4,
  leftPct: 50,
  widthPct: 62,
  scale: 1,
};

/**
 * Tombol Google Maps di Slide 6 — masing-masing acara.
 * Alamat akad berakhir ±40.5% (panel dalam sampai ±46%),
 * alamat resepsi berakhir ±84% (panel dalam sampai ±88.5%).
 *   topPct → posisi ATAS tombol dari atas gambar (%)
 */
export const MAPS_BUTTONS = [
  {
    label: "Lokasi Akad",
    topPct: 41.7,
    leftPct: 50,
    scale: 1,
    mapsUrl: WEDDING.akad.mapsUrl,
  },
  {
    label: "Lokasi Resepsi",
    topPct: 84.7,
    leftPct: 50,
    scale: 1,
    mapsUrl: WEDDING.resepsi.mapsUrl,
  },
];

/**
 * Hadiah — GANTI dengan rekening yang benar.
 * Kalau array dikosongkan [], kartu hadiah otomatis disembunyikan.
 */
export const GIFTS: { bank: string; account: string; holder: string }[] = [
  { bank: "BCA", account: "2080856027", holder: "Anis Siti Latipah" },
  { bank: "BCA", account: "2080674361", holder: "Soni Rahma Mubarok" },
  { bank: "KADO FISIK", account: "Kp. Panembong Kulon, RT 003 / RW 006, Rajapolah, Tasikmalaya", holder: "Anis Siti Latipah" },
];

/** Alamat kirim kado fisik (opsional). Kosongkan "" untuk sembunyikan kartu. */
export const GIFT_ADDRESS = "";

/**
 * Slide 7 — Our Story (wallpaper BG.webp).
 * Linimasa perjalanan cinta: Awal Cerita → Lamaran → Pernikahan.
 *   title / subtitle → judul & subjudul slide (kosongkan "" untuk sembunyikan)
 *   items            → tiap tahap (judul + isi). Tambah/edit bebas;
 *                      kalau dikosongkan [], slide-nya otomatis disembunyikan.
 */
export const STORY: {
  title: string;
  subtitle: string;
  items: { title: string; text: string }[];
} = {
  title: "Our Story",
  subtitle: "Perjalanan cinta kami hingga hari yang bahagia",
  items: [
    {
      title: "Awal Cerita",
      text: "Berawal dari pertemuan sederhana, kami saling mengenal dan mulai berbagi banyak cerita. Tanpa disadari, kebersamaan itu tumbuh menjadi rasa nyaman yang semakin kuat dari hari ke hari.",
    },
    {
      title: "Lamaran",
      text: "Dengan niat yang tulus dan restu keluarga, kami memutuskan untuk melangkah ke tahap yang lebih serius. Momen lamaran menjadi awal dari perjalanan baru yang penuh harapan dan doa baik.",
    },
    {
      title: "Pernikahan",
      text: "Kini kami sampai pada hari yang kami nantikan, hari di mana dua hati dipersatukan dalam ikatan suci pernikahan. Semoga langkah ini menjadi awal kehidupan baru yang penuh cinta, kebahagiaan, dan keberkahan.",
    },
  ],
};
