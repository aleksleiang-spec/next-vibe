import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Pengguna",

  post: {
    title: "Pengingat pendaftaran",
    titleShort: "Pengingat daftar",
    description:
      "Kirim satu pengingat ke pengguna yang mulai membuat akun tetapi belum mengonfirmasi emailnya. Pengingat berisi kode baru dan tautan yang berlaku 24 jam.",
    tag: "Pengingat pendaftaran",
    container: {
      title: "Pengingat pendaftaran",
      description:
        "Pendaftaran tertunda yang terakhir dikirimi email 40 menit hingga 24 jam lalu dan belum dikonfirmasi",
    },
    fields: {
      batchSize: {
        label: "Ukuran batch",
        description: "Jumlah maksimum pengingat per eksekusi",
      },
      dryRun: {
        label: "Uji coba",
        description: "Hitung calon penerima pengingat tanpa mengirim email",
      },
    },
    response: {
      candidates: "Pendaftaran belum dikonfirmasi dalam rentang",
      sent: "Pengingat terkirim",
      skipped: "Dilewati",
      failed: "Gagal",
    },
    errors: {
      unauthorized: {
        title: "Belum terautentikasi",
        description:
          "Anda harus menjadi admin untuk mengirim pengingat pendaftaran",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Akses ditolak",
      },
      server: {
        title: "Kesalahan server",
        description: "Pengiriman pengingat pendaftaran gagal",
      },
      unknown: {
        title: "Kesalahan tidak dikenal",
        description: "Terjadi kesalahan tidak dikenal",
      },
      validation: {
        title: "Kesalahan validasi",
        description: "Pengaturan pengingat tidak valid",
      },
    },
    success: {
      title: "Pengingat diproses",
      description: "Pengingat pendaftaran telah diproses",
    },
  },
  task: {
    name: "Pengingat pendaftaran",
    description:
      "Setiap 30 menit: kirim satu pengingat untuk pendaftaran yang belum dikonfirmasi 40 menit setelah email terakhir",
  },
};
