// RANTAI KATA — the Indonesian word list.
// Every word is a common Indonesian word, 3-9 letters, A-Z only, no proper names.
// The list is curated so the chain can never dead-end: no word ends in J, W, Y, F,
// V, C, Q, X or Z, and every letter a word can end with has many words starting
// with it. `validateWords` (run by the build checks) proves this.
export const WORDS = [
  // A
  'ABANG', 'ABU', 'ADA', 'ADAT', 'ADIL', 'AGAMA', 'AGEN', 'AHLI', 'AJAIB',
  'AKAN', 'AKAR', 'AKHIR', 'AKTIF', 'AKU', 'ALAM', 'ALAS', 'ALAT', 'ALIR',
  'AMAN', 'AMAL', 'AMBIL', 'AMAT', 'ANAK', 'ANDA', 'ANDIL', 'ANGIN', 'ANGKA',
  'ANGKAT', 'ANGGUR', 'ANTAR', 'ANTARA', 'APEL', 'API', 'APIK', 'APOTEK',
  'ARAH', 'ARENA', 'ASAL', 'ASAM', 'ASLI', 'ASAP', 'ASUH', 'ATAP', 'ATAS',
  'ATLET', 'ATUR', 'AWAL', 'AWAN', 'AYAH', 'AYAM', 'AYUN', 'AZAN',
  // B
  'BACA', 'BADAN', 'BAGI', 'BAJU', 'BAKSO', 'BAN', 'BANG', 'BARU', 'BATAS',
  'BATU', 'BAU', 'BAYAR', 'BAYI', 'BEBAS', 'BEBEK', 'BEKAS', 'BELAJAR',
  'BELI', 'BENAR', 'BERANI', 'BERAS', 'BERITA', 'BESAR', 'BESI', 'BESOK',
  'BIASA', 'BIBIR', 'BIJI', 'BILIK', 'BINTANG', 'BIRU', 'BISA', 'BODOH',
  'BOKS', 'BOLA', 'BOM', 'BONUS', 'BOR', 'BOROS', 'BOS', 'BOTOL', 'BUAH',
  'BUKU', 'BUKTI', 'BULAN', 'BULU', 'BUMI', 'BUNGA', 'BUNYI', 'BURUNG',
  'BURU', 'BUS', 'BUSUR', 'BUTA', 'BUTUH',
  // C
  'CABAI', 'CACING', 'CAHAYA', 'CAIR', 'CAKAP', 'CAMAT', 'CANGKIR', 'CANTIK',
  'CAP', 'CAPAI', 'CARA', 'CARI', 'CAT', 'CATAT', 'CEGAH', 'CELAH', 'CELANA',
  'CEMAS', 'CEMBURU', 'CEPAT', 'CERAH', 'CERDAS', 'CERITA', 'CERMIN', 'CIDUK',
  'CINCIN', 'CINTA', 'CIPTA', 'CITA', 'CITRA', 'COBA', 'COCOK', 'COKLAT',
  'CUACA', 'CUCI', 'CUKUP', 'CUKUR', 'CUMA', 'CUPU', 'CURAM', 'CURI',
  // D
  'DADA', 'DAFTAR', 'DAGING', 'DAHAN', 'DAMAI', 'DANAU', 'DANGKAL', 'DAPAT',
  'DAPUR', 'DARAH', 'DARAT', 'DARI', 'DASAR', 'DATANG', 'DATAR', 'DAUN',
  'DAYA', 'DEBAT', 'DEKAT', 'DEKOR', 'DELAPAN', 'DEMAM', 'DEMI', 'DENGAN',
  'DENGAR', 'DEPAN', 'DESA', 'DESAIN', 'DEWA', 'DEWASA', 'DIAM', 'DIDIK',
  'DINAS', 'DINGIN', 'DOA', 'DOK', 'DOKTER', 'DOLAR', 'DOMPET', 'DONA',
  'DONASI', 'DORONG', 'DOSA', 'DUA', 'DUDA', 'DUDUK', 'DUIT', 'DUKUNG',
  'DUNIA', 'DURI', 'DURIAN',
  // E
  'EJA', 'EJAAN', 'EKOR', 'EKONOMI', 'ELANG', 'ELOK', 'EMAS', 'EMBUN',
  'EMOSI', 'EMPAT', 'ENAK', 'ENAM', 'ENERGI', 'ENGGAN', 'ENJIN', 'ENTAH',
  'ERA', 'ESOK', 'ETIKA',
  // F
  'FAKTA', 'FASIH', 'FATWA', 'FERI', 'FIKIR', 'FILM', 'FIRMAN', 'FISIK',
  'FLORA', 'FOKUS', 'FORMAL', 'FORUM', 'FOTO', 'FUNGSI',
  // G
  'GAGAH', 'GAGAS', 'GAJI', 'GALI', 'GALON', 'GAMBAR', 'GAMIS', 'GANDUM',
  'GANTI', 'GARASI', 'GARAM', 'GARIS', 'GATAL', 'GAUN', 'GAYA', 'GEDUNG',
  'GELAP', 'GELAS', 'GEMAR', 'GEMBIRA', 'GEMPA', 'GENANG', 'GENAP', 'GENIUS',
  'GERAK', 'GEREJA', 'GERHANA', 'GETAR', 'GIGI', 'GIGIT', 'GILA', 'GILAS',
  'GILING', 'GODA', 'GOLF', 'GOLONG', 'GOSIP', 'GOSONG', 'GOT', 'GOTONG',
  'GOYANG', 'GRATIS', 'GUBUK', 'GUGUR', 'GULA', 'GULUNG', 'GUNUNG', 'GURU',
  'GUSAR',
  // H
  'HADAP', 'HADIAH', 'HAJI', 'HAL', 'HALAMAN', 'HALO', 'HALUS', 'HAMBA',
  'HAMPA', 'HAMPIR', 'HANCUR', 'HANGAT', 'HANGUS', 'HANYA', 'HARAP', 'HARGA',
  'HARI', 'HARIMAU', 'HARUM', 'HARUS', 'HASIL', 'HATI', 'HAUS', 'HEBAT',
  'HELM', 'HEMAT', 'HENDAK', 'HERAN', 'HEWAN', 'HIDUP', 'HIDUNG', 'HIJAU',
  'HILANG', 'HINDAR', 'HITAM', 'HITUNG', 'HOBI', 'HONOR', 'HORMAT', 'HOROR',
  'HOTEL', 'HUBUNG', 'HUJAN', 'HUKUM', 'HUTAN', 'HUTANG',
  // I
  'IBU', 'IKAN', 'IKAT', 'IKLAN', 'IKUT', 'ILMU', 'IMAN', 'IMPIAN', 'INDAH',
  'INGAT', 'INGIN', 'INJAK', 'INTAN', 'IRI', 'ISI', 'ISTANA', 'ISTRI', 'ISU',
  'ITU', 'IZIN',
  // J
  'JADI', 'JADWAL', 'JAGA', 'JAGUNG', 'JAHAT', 'JAJA', 'JAJAN', 'JALAN',
  'JALUR', 'JAM', 'JAMBU', 'JAMUR', 'JANDA', 'JANGAN', 'JANGKA', 'JANJI',
  'JANTAN', 'JANTUNG', 'JARI', 'JARING', 'JARAK', 'JASA', 'JATUH', 'JAWAB',
  'JAYA', 'JEJAK', 'JELAS', 'JENDELA', 'JENIS', 'JERNIH', 'JERUK', 'JET',
  'JIKA', 'JILID', 'JIWA', 'JODOH', 'JOGING', 'JONGKOK', 'JUAL', 'JUARA',
  'JUJUR', 'JUMAT', 'JUMLAH', 'JUMPA', 'JUNI', 'JURU', 'JUS', 'JUTA',
  // K
  'KACA', 'KACANG', 'KADO', 'KAIN', 'KAKAK', 'KAKI', 'KALAU', 'KALENG',
  'KALI', 'KAMAR', 'KAMI', 'KAMPUNG', 'KAMU', 'KANAN', 'KANDANG', 'KAPAL',
  'KAPAS', 'KARENA', 'KARTU', 'KASIH', 'KASUR', 'KATA', 'KATAK', 'KAWAN',
  'KAYA', 'KAYU', 'KECIL', 'KEJU', 'KELAPA', 'KELAS', 'KEMBALI', 'KENAL',
  'KEPALA', 'KERETA', 'KERJA', 'KERTAS', 'KETIK', 'KETUA', 'KHUSUS', 'KILAU',
  'KINI', 'KIRIM', 'KIRI', 'KISAH', 'KITA', 'KOPI', 'KORAN', 'KOTA', 'KOTAK',
  'KRIM', 'KUAT', 'KUDA', 'KUE', 'KULIT', 'KUNCI', 'KUNING', 'KURANG',
  'KURSI', 'KURSUS', 'KUTU',
  // L
  'LADA', 'LAGI', 'LAGU', 'LAHAN', 'LAHIR', 'LAIN', 'LAKI', 'LAMA', 'LAMPIR',
  'LAMPU', 'LANGIT', 'LANJUT', 'LAPANG', 'LAPAR', 'LARANG', 'LARI', 'LARUT',
  'LAS', 'LATIH', 'LAUT', 'LAWAN', 'LAYAR', 'LEBAR', 'LEBIH', 'LEGA',
  'LEHER', 'LELAH', 'LEMAK', 'LEMBAR', 'LEMBUT', 'LENGKAP', 'LENSA', 'LESU',
  'LETAK', 'LETIH', 'LIBUR', 'LICIN', 'LIDAH', 'LIHAT', 'LILIN', 'LIMA',
  'LINCAH', 'LINGKAR', 'LIRIK', 'LOKAL', 'LOKET', 'LOLOS', 'LOMBA', 'LOMPAT',
  'LONTAR', 'LUAR', 'LUAS', 'LUCU', 'LUKA', 'LULUS', 'LUMBA', 'LUMPUH',
  'LUPA',
  // M
  'MAAF', 'MADU', 'MAHAL', 'MAJU', 'MAKAN', 'MAKNA', 'MALAM', 'MALAS',
  'MALU', 'MAMA', 'MAMPIR', 'MANDI', 'MANFAAT', 'MANGSA', 'MANIS', 'MANJA',
  'MANTAP', 'MANUSIA', 'MARAH', 'MASAK', 'MASIH', 'MASUK', 'MATA', 'MATAHARI',
  'MATI', 'MAUT', 'MAYA', 'MAYOR', 'MEJA', 'MEKAR', 'MELATI', 'MENANG',
  'MENTAH', 'MERAH', 'MERDEKA', 'MESIN', 'MESRA', 'MINAT', 'MINTA', 'MINUM',
  'MINYAK', 'MISTERI', 'MOBIL', 'MODAL', 'MOHON', 'MONYET', 'MOTIF', 'MUAL',
  'MUDA', 'MUDAH', 'MUARA', 'MULAI', 'MULIA', 'MULUT', 'MUNCUL', 'MUNTAH',
  'MURAH', 'MUSIK', 'MUSIM', 'MUSUH', 'MUTIARA',
  // N
  'NADA', 'NAFAS', 'NAFSU', 'NAH', 'NAIK', 'NAKAL', 'NAMA', 'NANTI', 'NAPAS',
  'NARASI', 'NASEHAT', 'NASI', 'NASIB', 'NASIONAL', 'NEKAD', 'NENEK', 'NEON',
  'NIKMAT', 'NIKAH', 'NILAI', 'NODA', 'NOL', 'NOMOR', 'NONA', 'NORMA',
  'NUSA', 'NYALA', 'NYAMUK', 'NYANYI', 'NYATA',
  // O
  'OBAT', 'OBOR', 'OBROL', 'OJEK', 'OLAH', 'OLEH', 'OMBAK', 'OPERA', 'OPINI',
  'OPTIK', 'ORANG', 'OTAK', 'OTOT', 'OVAL',
  // P
  'PADI', 'PAGI', 'PAHIT', 'PAHLAWAN', 'PAJAK', 'PAKAI', 'PAKET', 'PALSU',
  'PANAS', 'PANDAI', 'PANDANG', 'PANGGIL', 'PANJANG', 'PANTAI', 'PAPAN',
  'PARU', 'PASAR', 'PASIR', 'PASOK', 'PASTI', 'PATUH', 'PAUD', 'PAUS',
  'PAYUNG', 'PECAH', 'PEDAS', 'PEGANG', 'PEKERJA', 'PELAJAR', 'PELAN',
  'PELANGI', 'PELITA', 'PELUK', 'PEMUDA', 'PENA', 'PENGARUH', 'PENJUAL',
  'PENTING', 'PERAHU', 'PERGI', 'PERINTAH', 'PERLU', 'PERNAH', 'PESAN',
  'PESTA', 'PETANI', 'PIKIR', 'PILIH', 'PINTAR', 'PINTU', 'PIPA', 'PISANG',
  'PISAU', 'POHON', 'POKOK', 'POLISI', 'POMPA', 'PONDOK', 'PORSI', 'POS',
  'POTONG', 'PRIA', 'PULANG', 'PULAU', 'PUNYA', 'PUPUK', 'PUSAT', 'PUTIH',
  'PUTRA',
  // R
  'RABU', 'RAGU', 'RAJA', 'RAJIN', 'RAKYAT', 'RAMAH', 'RAMAI', 'RAMBUT',
  'RANJANG', 'RAPAT', 'RASA', 'RATA', 'RATU', 'RAWA', 'RAYA', 'RAYAP',
  'RAYU', 'REBAH', 'REDA', 'REJEKI', 'RELA', 'RENCANA', 'RENDAH', 'RESMI',
  'RIBUAN', 'RIBUT', 'RINDU', 'RINGAN', 'RISIKO', 'ROBEK', 'RODA', 'ROH',
  'ROKOK', 'ROMBONG', 'RUMAH', 'RUMPUT', 'RUSA', 'RUTIN',
  // S
  'SAAT', 'SABAR', 'SAHABAT', 'SAKIT', 'SALAH', 'SAMA', 'SAMPAH', 'SANA',
  'SANTAI', 'SAPA', 'SARAPAN', 'SATE', 'SATU', 'SAUDARA', 'SAYANG', 'SAYUR',
  'SEBAB', 'SEBELAS', 'SEBELUM', 'SEDANG', 'SEDIKIT', 'SEHAT', 'SEJAK',
  'SEKOLAH', 'SELALU', 'SELAMAT', 'SENANG', 'SENI', 'SENTUH', 'SEPATU',
  'SERU', 'SETIAP', 'SIANG', 'SIKAP', 'SILA', 'SIMPAN', 'SINI', 'SIPUT',
  'SIRAM', 'SISA', 'SISTEM', 'SITUS', 'SOAL', 'SOBAT', 'SORE', 'SUAMI',
  'SUARA', 'SUKA', 'SULIT', 'SUMBER', 'SUNYI', 'SURAT',
  // T
  'TADI', 'TAHAN', 'TAHU', 'TAJAM', 'TAKUT', 'TALI', 'TAMAN', 'TAMBAH',
  'TANAH', 'TANGAN', 'TANGIS', 'TANPA', 'TANYA', 'TAPAK', 'TAPI', 'TARI',
  'TARIK', 'TAU', 'TEH', 'TELITI', 'TEMAN', 'TEMPAT', 'TENANG', 'TENGAH',
  'TENTANG', 'TENTU', 'TEPAT', 'TERANG', 'TIBA', 'TIDAK', 'TIDUR', 'TIGA',
  'TIM', 'TINGGI', 'TIPIS', 'TITIK', 'TOKO', 'TOLONG', 'TONG', 'TUA',
  'TUGAS', 'TULIS', 'TUNGGU', 'TURUN', 'TUTUP',
  // U
  'UANG', 'UBI', 'UDANG', 'UDARA', 'UJI', 'UJUNG', 'ULAR', 'ULANG', 'UMAT',
  'UMUM', 'UMUR', 'UNDANG', 'UNGU', 'UNTUK', 'UNTUNG', 'URAT', 'USAHA',
  'USIA', 'UTAMA', 'UTARA', 'UTUH',
  // V
  'VERSI', 'VIDEO', 'VILLA', 'VIRUS', 'VISA', 'VISI', 'VITAMIN', 'VOKAL',
  'VOLUME',
  // W
  'WAJAH', 'WAJIB', 'WAKTU', 'WANITA', 'WARGA', 'WARIS', 'WARNA', 'WARUNG',
  'WASPADA', 'WATAK', 'WAYANG',
  // Y
  'YAKIN', 'YANG', 'YATIM', 'YAYASAN', 'YOGA',
];

export const WORD_SET = new Set(WORDS);

/** True when `word` (any case, surrounding space ignored) is in the list. */
export function isWord(word) {
  return WORD_SET.has(String(word).trim().toUpperCase());
}

/** All unused words starting with `letter`, in list order. */
export function wordsStartingWith(letter, used) {
  const out = [];
  for (const w of WORDS) {
    if (w[0] === letter && !(used && used.has(w))) out.push(w);
  }
  return out;
}

/** One unused word starting with `letter`, picked by calling `pick()` in [0, 1). */
export function pickWord(letter, used, pick) {
  const candidates = wordsStartingWith(letter, used);
  if (candidates.length === 0) return null;
  return candidates[Math.floor(pick() * candidates.length)];
}
