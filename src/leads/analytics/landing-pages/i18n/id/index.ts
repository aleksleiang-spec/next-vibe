import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "prospek",
    analytics: "analitik",
  },
  enums: {
    groupBy: {
      landingPage: "Halaman masuk",
      signupPage: "Halaman pendaftaran",
      firstModel: "Model pertama",
    },
  },
  get: {
    title: "Halaman masuk",
    titleShort: "Halaman masuk",
    description:
      "Pendaftaran dan pembelian pertama per halaman masuk pertama, halaman pendaftaran, atau model pertama dalam rentang tanggal. Awalan bahasa dan query dihapus: /de-DE/story dan /en-US/story dihitung sebagai /story.",
    fields: {
      groupBy: {
        label: "Kelompokkan menurut",
        description:
          "Halaman masuk pertama, halaman tempat pendaftaran terjadi, atau model dari pesan chat pertama.",
      },
      limit: {
        label: "Baris",
        description:
          "Jumlah baris yang ditampilkan, diurutkan menurut pendaftaran (bawaan 30).",
      },
    },
    response: {
      window: "Periode",
      groupByUsed: "Dikelompokkan menurut",
      limitUsed: "Baris",
      kpis: "Total",
      rows: "Baris",
    },
    errors: {
      unauthorized: {
        title: "Tidak diizinkan",
        description: "Masuk sebagai admin.",
      },
      validation: {
        title: "Filter tidak valid",
        description: "Periksa periode, pengelompokan, dan jumlah baris.",
      },
      server: {
        title: "Laporan gagal",
        description: "Laporan halaman masuk tidak dapat dihitung.",
      },
      unknown: {
        title: "Kesalahan tidak dikenal",
        description: "Terjadi kesalahan.",
      },
      network: {
        title: "Kesalahan jaringan",
        description: "Server tidak dapat dijangkau.",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Khusus admin.",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Tidak ada data laporan.",
      },
      unsavedChanges: {
        title: "Perubahan belum diterapkan",
        description: "Terapkan atau buang perubahan filter.",
      },
      conflict: {
        title: "Konflik",
        description: "Data berubah. Muat ulang.",
      },
    },
    success: {
      title: "Laporan siap",
      description: "Laporan halaman masuk dimuat.",
    },
  },
  widget: {
    loading: "Menghitung pendaftaran per halaman...",
    subtitle:
      "Halaman mana yang membawa akun yang mendaftar dan membayar. Satu baris per halaman untuk semua bahasa.",
    dimension: {
      landingPage: "Halaman masuk",
      signupPage: "Halaman pendaftaran",
      firstModel: "Model pertama",
    },
    none: {
      landingPage: "Halaman masuk tidak tercatat",
      signupPage: "Halaman pendaftaran tidak tercatat",
      firstModel: "Model tidak tercatat",
    },
    signups: "Pendaftaran",
    signupsHint: "Akun yang dibuat dalam periode ini",
    paidSignups: "Pendaftar yang membayar",
    paidSignupsHint: "Pendaftaran periode ini yang sudah membayar",
    firstPurchases: "Pembelian pertama",
    firstPurchasesHint:
      "Pembayaran pertama dalam periode, apa pun tanggal pendaftarannya",
    payRate: "Tingkat bayar",
    coverage: "Teratribusi",
    coverageHint: "Pendaftaran dengan halaman tercatat",
    coverageModelHint:
      "Pendaftaran dengan model pertama tercatat. Dicatat sejak 05-12-2026.",
    tableTitle: "Top {{count}} menurut {{dimension}}",
    tableSubtitle:
      "Diurutkan menurut pendaftaran. Tingkat bayar = pendaftar yang membayar / pendaftaran di baris yang sama.",
    empty: "Tidak ada pendaftaran atau pembelian pertama dalam periode ini.",
  },
};
