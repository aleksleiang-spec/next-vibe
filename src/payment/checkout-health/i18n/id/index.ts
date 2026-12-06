import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  post: {
    title: "Kesehatan checkout",
    titleShort: "Kesehatan checkout",
    description:
      "Mengirim email ke hi@ dan thea@ saat checkout dibuka tetapi tidak ada yang membayar: 5 atau lebih dalam 12 jam tanpa satu pun dibayar, atau 24 jam tanpa checkout yang dibayar. Paling banyak satu email per 12 jam.",
    tag: "Pembayaran",
    container: {
      title: "Kesehatan checkout",
      description: "Checkout yang dimulai dan dibayar, tanpa perpanjangan",
    },
    fields: {
      dryRun: {
        label: "Uji coba",
        description: "Tampilkan yang akan dikirim, tanpa email",
      },
    },
    response: {
      checkoutsStarted: "Checkout dimulai (12 jam)",
      checkoutsPaid: "Checkout dibayar (12 jam)",
      hoursSinceLastPaid: "Jam sejak checkout terakhir dibayar",
      alertDelivery: "Peringatan",
    },
    errors: {
      unauthorized: {
        title: "Belum masuk",
        description: "Masuk sebagai admin untuk menjalankannya",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Hanya admin yang bisa menjalankan pemeriksaan checkout",
      },
      server: {
        title: "Kesalahan server",
        description: "Pemeriksaan tidak bisa membaca pembayaran",
      },
      unknown: {
        title: "Kesalahan tidak dikenal",
        description: "Terjadi kesalahan",
      },
      validation: {
        title: "Input tidak valid",
        description: "Periksa nilai uji coba",
      },
    },
    success: {
      title: "Checkout diperiksa",
      description: "Checkout yang dimulai dan dibayar dibandingkan",
    },
  },
  task: {
    name: "Kesehatan checkout",
    description: "Setiap 30 menit: peringatan saat checkout berhenti dibayar",
  },
};
