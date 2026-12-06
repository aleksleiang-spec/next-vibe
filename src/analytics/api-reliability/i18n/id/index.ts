import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "API",
  tags: {
    api: "API",
    reliability: "Keandalan",
  },

  get: {
    title: "Keandalan API",
    titleShort: "Keandalan API",
    description:
      "Tingkat keberhasilan, latensi, dan jenis kegagalan permintaan /v1, per model dan per kunci API.",
    hours: "Rentang (jam)",
    since: "Sejak",
    empty: "Tidak ada permintaan /v1 dalam rentang ini.",
    successRateHint:
      "Tingkat keberhasilan tidak menghitung error dari sisi klien (permintaan salah, kunci tidak ada, kredit habis).",
    totals: {
      requests: "Permintaan",
      ok: "Berhasil",
      successRate: "Tingkat keberhasilan",
      p50Ms: "p50 total",
      p95Ms: "p95 total",
      ttftP50Ms: "p50 token pertama",
      ttftP95Ms: "p95 token pertama",
      latency: "p50 / p95 total",
      firstToken: "p50 / p95 token pertama",
      credits: "Kredit ditagih",
    },
    sections: {
      models: "Per model",
      keys: "Per kunci API",
      errors: "Kegagalan per jenis",
    },
    columns: {
      model: "Model",
      provider: "Penyedia",
      key: "Kunci API",
      user: "Akun",
      requests: "Permintaan",
      successRate: "Berhasil",
      p50Ms: "p50",
      p95Ms: "p95",
      ttftP50Ms: "p50 token pertama",
      ttftP95Ms: "p95 token pertama",
      retries: "Coba ulang",
      topErrorClass: "Kegagalan terbanyak",
      status: "Status",
      errorClass: "Jenis",
      errorCode: "Kode",
      count: "Jumlah",
      credits: "Kredit",
    },
    success: {
      title: "Laporan dimuat",
      description: "Hasil /v1 untuk rentang yang dipilih.",
    },
  },

  cleanup: {
    title: "Hapus baris hasil /v1 lama",
    titleShort: "Pembersihan hasil",
    description:
      "Menghapus baris hasil permintaan /v1 yang lebih lama dari masa simpan.",
    taskName: "Pembersihan hasil /v1",
    taskDescription:
      "Setiap hari: menghapus baris hasil /v1 yang sudah melewati masa simpan.",
    deleted: "Baris dihapus",
    retentionDays: "Masa simpan (hari)",
    success: {
      title: "Pembersihan selesai",
      description: "Baris hasil lama sudah dihapus.",
    },
  },

  capAlert: {
    title: "Peringatan batas harian penyedia",
    titleShort: "Peringatan batas",
    description:
      "Mengirim email ke tim ops saat kunci penyedia mencapai 80% atau 100% dari batas belanja hariannya. Satu email per penyedia, ambang, dan hari UTC.",
    taskName: "Peringatan batas harian penyedia",
    taskDescription:
      "Setiap 15 menit: membandingkan belanja hari ini di ledger untuk tiap penyedia dengan batas harian kuncinya.",
    alertsSent: "Peringatan terkirim",
    providersChecked: "Penyedia diperiksa",
    success: {
      title: "Batas diperiksa",
      description: "Belanja penyedia sudah dibandingkan dengan batas harian.",
    },
  },

  errors: {
    validation: {
      title: "Input tidak valid",
      description: "Periksa nilainya lalu coba lagi.",
    },
    network: {
      title: "Error jaringan",
      description: "Permintaan tidak sampai ke server.",
    },
    unauthorized: {
      title: "Perlu masuk",
      description: "Masuk sebagai admin untuk melanjutkan.",
    },
    forbidden: {
      title: "Tidak ada akses",
      description: "Khusus admin.",
    },
    notFound: {
      title: "Tidak ditemukan",
      description: "Tidak ada yang ditemukan.",
    },
    server: {
      title: "Error server",
      description: "Data hasil tidak bisa dimuat atau diubah.",
    },
    unknown: {
      title: "Error tidak dikenal",
      description: "Terjadi sesuatu yang tidak terduga.",
    },
    unsavedChanges: {
      title: "Perubahan belum disimpan",
      description: "Simpan atau buang perubahan Anda dulu.",
    },
    conflict: {
      title: "Konflik",
      description: "Datanya sudah berubah sementara itu.",
    },
  },
};
