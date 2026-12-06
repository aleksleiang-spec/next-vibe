import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  receiveBill: "Tandai tagihan diterima",
  supplierDocument: {
    confirmMissing: "Konfirmasi tidak ada dokumen pemasok",
    confirmSeparate: "Konfirmasi ini biaya terpisah",
    missingHelp:
      "Periksa bukti bank. Persetujuan akan mencatat biaya bruto tanpa PPN yang dapat dikreditkan.",
    required:
      "Tautkan dokumen pemasok atau konfirmasi bahwa dokumen tidak tersedia. Persetujuan hanya dari bukti bank memerlukan nominal bruto terverifikasi dan tanpa entri PPN.",
    possibleDuplicate:
      "Ada draf bank atau dokumen pemasok dengan rincian yang cocok. Tautkan dokumennya atau konfirmasi bahwa ini biaya terpisah.",
  },
  reverseCharge: {
    automatic:
      "Pemasok ini diatur untuk pungut sendiri PPN Jerman 19%. Periksa tanggal pajak dan dasar dalam EUR jika diperlukan.",
    eurBase: "Dasar pengenaan pajak dalam EUR sesuai kurs § 16 ayat 6 UStG",
    taxDate:
      "Tanggal pelaporan PPN menurut § 13b jika berbeda dari tanggal tagihan",
    review:
      "Periksa negara pemasok. Jika faktur mencantumkan pajak, masukkan dasar pengenaan dan tarif yang sudah diperiksa.",
    title: "Reverse charge (opsional)",
    base: "Dasar pengenaan pajak dalam mata uang tagihan",
    rate: "Tarif PPN (%)",
    help: "Untuk tagihan usaha kecil Jerman yang diterima, isi kedua nilai ini hanya setelah memastikan reverse charge berlaku. Biaya akan dibukukan sebagai beban dan utang PPN.",
    invalid:
      "Masukkan dasar pengenaan dan tarif yang sudah dipastikan pada tagihan yang diterima di bawah skema usaha kecil Jerman.",
    cost: "PPN reverse-charge yang tidak dapat dikreditkan",
  },
  tags: { payment: "pembayaran", bill: "tagihan", ap: "utang-usaha" },
  enums: {
    billStatus: {
      DRAFT: "Draf",
      RECEIVED: "Diterima",
      APPROVED: "Disetujui",
      PAID: "Lunas",
      DISPUTED: "Disengketakan",
    },
  },
  post: {
    title: "Tinjau status tagihan",
    titleShort: "Tinjau status tagihan",
    description:
      "Memperbarui status tagihan pemasok yang masih draf atau sudah diterima.",
    billId: { label: "ID tagihan", description: "Tagihan yang akan disetujui" },
    errors: {
      existingPosting:
        "Rekonsiliasi posting yang sudah ada untuk tagihan ini sebelum menyetujuinya.",
      lineTotalsReview:
        "Baris tagihan berbeda dari total neto, PPN, atau bruto yang tercatat. Tinjau dokumen pemasok asli sebelum menyetujui.",
      billLines:
        "Tambahkan baris tagihan dengan total positif dan gunakan akun beban aktif dari perusahaan ini.",
      posting:
        "Periksa total tagihan, mata uang perusahaan, periode akuntansi, dan akun posting.",
      validation: {
        title: "Kesalahan validasi",
        description: "ID tagihan tidak valid",
      },
      unauthorized: {
        title: "Belum masuk",
        description: "Masuk untuk menyetujui tagihan",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Perlu peran Akuntan atau Admin",
      },
      conflict: {
        title: "Sudah disetujui",
        description: "Tagihan ini sudah disetujui atau lunas",
      },
      server: {
        title: "Kesalahan server",
        description: "Gagal menyetujui tagihan",
      },
      unknown: {
        title: "Kesalahan tak dikenal",
        description: "Terjadi kesalahan yang tidak terduga",
      },
      network: {
        title: "Gangguan jaringan",
        description: "Periksa koneksi Anda",
      },
      notFound: {
        title: "Tagihan tidak ditemukan",
        description: "Tagihan ini tidak ada",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Masih ada perubahan yang belum disimpan",
      },
    },
    success: {
      title: "Tagihan disetujui",
      description: "Status tagihan berhasil diperbarui",
    },
    response: {
      status: "Status baru",
      journalEntryId: "ID entri jurnal",
    },
    widget: {
      back: "Kembali",
      submit: "Konfirmasi perubahan status",
      confirmTitle: "Setujui tagihan ini?",
      confirmDescription:
        "Draf akan berpindah ke Diterima. Menyetujui tagihan yang sudah diterima akan memposting entri jurnal.",
      confirmButton: "Ya, setujui",
      cancelButton: "Batal",
      approved: "Status tagihan diperbarui",
    },
  },
};
