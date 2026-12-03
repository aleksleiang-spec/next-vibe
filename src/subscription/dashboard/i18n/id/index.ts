import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  get: {
    title: "Ringkasan langganan",
    titleShort: "Dasbor",
    description: "Lihat status langganan Anda",
    errors: {
      unauthorized: {
        title: "Perlu masuk",
        description: "Masuk untuk melihat langganan Anda",
      },
      validation: {
        title: "Kesalahan validasi",
        description: "Parameter tidak valid",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda tidak memiliki izin untuk melihat data ini",
      },
      server: {
        title: "Kesalahan server",
        description: "Gagal memuat data langganan",
        detail: "Gagal memuat langganan Anda: {{error}}",
      },
      unknown: {
        title: "Kesalahan tidak diketahui",
        description: "Terjadi kesalahan tak terduga",
      },
      conflict: { title: "Konflik", description: "Konflik data" },
      network: {
        title: "Gangguan koneksi",
        description: "Periksa koneksi internet Anda",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Langganan tidak ditemukan",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Ada perubahan yang belum disimpan",
      },
    },
    success: {
      title: "Sudah dimuat",
      description: "Data langganan berhasil dimuat",
    },
    response: {
      activeCount: "Aktif",
      cancelingCount: "Akan dibatalkan",
      trialCount: "Masa uji coba",
      totalCount: "Total",
    },
  },
  widget: {
    answer: "Ada {{active}} langganan aktif dari total {{total}}.",
    platformScope: "Langganan saat ini di seluruh platform",
    selfScope: "Langganan saat ini di akun Anda",
    loading: "Memuat langganan",
    renewalDiagnostics: "Perpanjangan dan pembayaran gagal",
    actions: "Tindakan cepat",
    mySubscription: "Langganan saya",
    manage: "Kelola",
    refresh: "Muat ulang",
    noData: "Belum ada data langganan",
  },
};
