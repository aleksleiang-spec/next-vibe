import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  list: {
    title: "Arsip dokumen asli",
    description: "Temukan dokumen asli yang terhubung ke tagihan pemasok.",
    empty: "Dokumen asli tidak ditemukan.",
  },
  register: {
    title: "Arsipkan dokumen asli",
    description:
      "Pilih berkas asli PDF, XML, JPG, atau PNG berukuran maksimal 2 MiB.",
  },
  original: {
    title: "Verifikasi dokumen asli",
    description: "Periksa integritas berkas sebelum mengunduhnya.",
    provenance: "Rincian pengarsipan",
  },
  export: {
    title: "Ekspor arsip tahunan",
    description:
      "Unduh bagian ZIP berisi dokumen asli, indeks, dan checksum SHA-256.",
    more: "Simpan bagian ini, lalu lanjutkan ke bagian berikutnya.",
    complete: "Ini bagian terakhir.",
  },
  hold: {
    title: "Retensi dan penahanan hukum",
    description: "Catat alasan perubahan dan nomor perkara jika ada.",
    clear: "Tidak ada penahanan hukum aktif",
  },
  retention: {
    jurisdiction:
      "Pastikan yurisdiksi dan aturan retensi yang berlaku. Simpan dokumen asli sampai peninjauan selesai.",
    date: "Periksa aturan yang berlaku pada tanggal dokumen. Simpan dokumen asli sampai peninjauan selesai.",
    category:
      "Minta akuntan mengonfirmasi kategori dan periode pembukuan. Simpan dokumen asli sampai peninjauan selesai.",
    extensions:
      "Minta akuntan memeriksa apakah PPN, audit, atau aturan lain memperpanjang masa retensi minimum.",
    vatAct: "Undang-Undang PPN Slovakia, Pasal 76",
  },
  actions: {
    back: "Kembali",
    search: "Cari dokumen asli",
    first: "Halaman pertama",
    next: "Lanjutkan",
    saved: "Disimpan di arsip",
    reused: "Berkas ini sudah terdaftar pada tagihan ini.",
    download: "Unduh berkas",
    openBill: "Buka tagihan pemasok",
    place: "Terapkan penahanan hukum",
    release: "Cabut penahanan hukum",
    browserFiles:
      "Gunakan ruang kerja web untuk mengunggah atau mengunduh dokumen asli.",
  },
  fields: {
    company: "Perusahaan",
    bill: "Tagihan pemasok",
    id: "ID dokumen asli",
    sequence: "Nomor urut arsip",
    date: "Tanggal tagihan",
    year: "Tahun kalender",
    supplier: "Pemasok",
    amount: "Jumlah",
    currency: "Mata uang",
    filename: "Nama berkas",
    file: "Berkas asli",
    format: "Format terdeteksi",
    bytes: "Ukuran dalam bita",
    digest: "Checksum SHA-256",
    country: "Negara pendaftaran perusahaan",
    profile: "Profil retensi",
    act: "Dasar hukum",
    minimumThrough: "Simpan sekurang-kurangnya hingga",
    review: "Peninjauan retensi",
    held: "Penahanan hukum aktif",
    recordedAt: "Waktu pencatatan basis data (UTC)",
    actor: "ID pengguna yang mencatat",
    platform: "Platform pencatatan",
    search: "Pemasok, nomor tagihan, tanggal, jumlah, atau nama berkas",
    accountingDocument:
      "Dokumen asli ini merupakan bukti pembukuan untuk tagihan yang sudah dicatat.",
    reused: "Dokumen asli sudah diarsipkan",
    count: "Dokumen asli dalam bagian ini",
    reason: "Alasan atau nomor perkara",
  },
  errors: {
    forbidden: "Peran Anda di perusahaan tidak mengizinkan tindakan ini.",
    missing: "Catatan atau dokumen asli yang sesuai tidak tersedia.",
    invalid:
      "Periksa isian dan gunakan format berkas yang didukung hingga 2 MiB.",
    conflict:
      "Penahanan berubah. Buka kembali dokumen asli dan periksa status terbarunya.",
    integrity: "Berkas tersimpan gagal diverifikasi. Hubungi pengelola arsip.",
    server: "Arsip tidak dapat menyelesaikan tindakan ini.",
    unsaved: "Perubahan Anda belum disimpan.",
  },
};
