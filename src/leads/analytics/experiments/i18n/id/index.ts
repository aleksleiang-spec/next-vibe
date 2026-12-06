import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "prospek",
    analytics: "analitik",
    experiments: "eksperimen",
  },
  enums: {
    experiment: {
      all: "Semua eksperimen",
      modelStarterV1: "Prompt pembuka model (v1)",
      pricingGuestSignupV1: "Kartu pendaftaran tamu di halaman harga (v1)",
      lowCreditPackNudgeV1: "Pengingat paket saat saldo menipis (v1)",
      guestCreditWallV1: "Bantuan saat batas kredit tamu habis (v1)",
    },
    gateStatus: {
      underpowered: "Sampel belum memadai",
      instrumentationAlert: "Peringatan pelacakan",
      winner: "Pemenang",
      retire: "Hentikan",
      keepRunning: "Lanjutkan",
    },
  },
  get: {
    title: "Eksperimen pertumbuhan",
    titleShort: "Eksperimen",
    description:
      "Ringkasan harian dan kumulatif eksperimen pertumbuhan yang aktif, mencakup tayangan kepada pengguna manusia, klik CTA, hasil setelah masa pengamatan lengkap, pemeriksaan rasio sampel, dan interval peningkatan 95%.",
    fields: {
      experiment: {
        label: "Eksperimen",
        description: "Lihat satu uji coba atau bandingkan keduanya.",
      },
      startedAt: {
        label: "Waktu mulai (UTC)",
        description:
          "Waktu mulai dalam format ISO-8601 UTC. Jika kosong, sistem memakai waktu deploy 2026-11-28 01:19 UTC.",
      },
    },
    response: {
      startedAt: "Waktu mulai (UTC)",
      queriedAt: "Waktu kueri (UTC)",
      experiments: "Ringkasan eksperimen",
      daily: "Rekap harian (UTC)",
    },
    errors: {
      unauthorized: {
        title: "Akses ditolak",
        description: "Masuk sebagai admin untuk melihat metrik eksperimen.",
      },
      validation: {
        title: "Parameter tidak valid",
        description:
          "Masukkan filter eksperimen yang valid dan waktu mulai dalam format ISO-8601.",
      },
      server: {
        title: "Gagal membuat laporan",
        description: "Laporan eksperimen pertumbuhan tidak dapat dihitung.",
      },
      unknown: {
        title: "Kesalahan tidak dikenal",
        description:
          "Terjadi kesalahan tak terduga saat memuat hasil eksperimen.",
      },
      network: {
        title: "Kesalahan jaringan",
        description: "Server tidak dapat dijangkau.",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Perlu akses admin.",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Tidak ada data eksperimen yang cocok dengan kueri.",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Terapkan atau buang perubahan filter.",
      },
      conflict: {
        title: "Konflik",
        description: "Data eksperimen telah berubah. Muat ulang laporan.",
      },
    },
    success: {
      title: "Eksperimen berhasil dimuat",
      description: "Metrik eksperimen pertumbuhan sudah dihitung.",
    },
  },
  widget: {
    loading: "Memuat metrik eksperimen...",
    empty: "Belum ada tayangan tercatat sejak {{startedAt}}.",
    summaryTitle: "Ringkasan per kelompok",
    dailyTitle: "Rincian harian (UTC)",
    colExperiment: "Eksperimen",
    colArm: "Kelompok",
    colDay: "Hari (UTC)",
    colRaw: "Semua tayangan",
    colHuman: "Pengguna manusia",
    colCrossovers: "Pindah kelompok",
    colClicks: "Klik CTA",
    colMature24h: "Pengamatan lengkap 24 jam",
    colModelUse24h: "Pemakaian model dalam 24 jam",
    colChat24h: "Obrolan pertama dalam 24 jam",
    colMature7d: "Pengamatan lengkap 7 hari",
    colSignups7d: "Pendaftaran (7 hari / teramati)",
    colPaidObs: "Pembayaran (teramati)",
    colPackBuyers: "Pembeli paket (7 hari / teramati)",
    colPackNetUsd: "Paket bersih USD",
    colPackRefunds: "Pengembalian dana paket",
    srmLabel: "SRM p={{p}}",
    liftLabel: "Peningkatan {{lift}} (IK 95% {{low}} hingga {{high}})",
    noLiftYet: "Masa pengamatan belum cukup untuk menghitung peningkatan",
  },
};
