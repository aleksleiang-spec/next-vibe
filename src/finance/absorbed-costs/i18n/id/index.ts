import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Biaya penyedia yang kami tanggung",
  titleShort: "Kami tanggung",
  description:
    "Tagihan penyedia untuk percobaan generasi yang tidak dibebankan ke pengguna mana pun, per hari UTC dan penyedia.",
  tag: "Keuangan",
  fields: {
    days: {
      label: "Hari",
      description: "Hari UTC yang ditampilkan, termasuk hari ini (1 sampai 90)",
    },
  },
  response: {
    windowFrom: "Dari (UTC)",
    windowTo: "Sampai (UTC)",
    totalAbsorbedUsd: "Kami tanggung",
    totalAttempts: "Percobaan tak ditagih",
    sharePct: "Porsi dari biaya percobaan",
    unsettledAttempts: "Menunggu cek buku besar",
    days: "Per hari dan penyedia",
    models: "Model terkait",
  },
  widget: {
    range: "{{days}} hari",
    loading: "Memuat biaya yang kami tanggung",
    window: "{{from}} sampai {{to}} (UTC)",
    shareHint:
      "Biaya yang kami tanggung dibagi biaya semua percobaan yang sudah dicek",
    unsettledHint:
      "Tugas penyelesaian mengeceknya sekitar 2 jam setelah selesai",
    columns: {
      day: "Hari (UTC)",
      provider: "Penyedia",
      model: "Model",
      absorbed: "Kami tanggung",
      attempts: "Percobaan",
      share: "Porsi",
    },
    compactDay: "{{day}} · {{provider}}",
    compactAttempts: "Percobaan: {{attempts}} · porsi: {{share}}",
    empty: {
      title: "Tidak ada biaya yang kami tanggung di rentang ini",
      message:
        "Setiap percobaan yang dicek masuk ke buku besar pengguna, atau belum ada yang tercatat.",
    },
    scope:
      "Kami tanggung: penyedia menagih percobaan itu, tetapi tidak ada baris buku besar yang membebankannya. Termasuk penghentian sebelum chunk pertama, kirim ulang oleh guard, job media yang gagal, dan embedding yang tidak ditagih. Nilai dalam USD penyedia sebelum markup kami. Peringatan keuangan dan penjaga margin menghitungnya di samping buku besar.",
  },
  success: {
    title: "Biaya yang kami tanggung dimuat",
    description: "Percobaan penyedia tak ditagih per hari dan penyedia",
  },
  errors: {
    validation: {
      title: "Periksa rentang hari",
      description: "Pilih 1 sampai 90 hari.",
    },
    forbidden: {
      title: "Perlu akses admin",
      description: "Hanya admin yang bisa melihat biaya penyedia.",
    },
    server: {
      title: "Biaya penyedia yang kami tanggung tidak dapat dimuat",
      description: "Muat ulang laporannya.",
    },
  },
};
