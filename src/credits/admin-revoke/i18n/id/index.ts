import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    credits: "kredit",
    admin: "admin",
  },
  enums: {
    revokeReason: {
      fraudRefund: "Pembelian curang yang sudah direfund",
      chargeback: "Chargeback",
      duplicateGrant: "Kredit tercatat ganda",
      correction: "Koreksi",
    },
  },
  post: {
    title: "Tarik Kredit",
    titleShort: "Tarik kredit",
    description:
      "Ambil kembali kredit dari sebuah akun: seluruh sisa satu paket, atau jumlah tertentu yang dipotong dari paket terbaru lebih dulu. Saldo tidak pernah turun di bawah 0. Setiap penarikan tercatat di buku besar dan log audit.",
    fields: {
      userId: {
        label: "ID akun",
        description: "Akun yang kreditnya ditarik",
        placeholder: "123e4567-e89b-12d3-a456-426614174000",
      },
      packId: {
        label: "ID paket",
        description:
          "Menarik semua sisa di paket ini. Kosongkan jika ingin menarik jumlah tertentu.",
        placeholder: "4f00f796-dcdd-40ce-a8da-623322c78696",
      },
      amount: {
        label: "Jumlah",
        description:
          "Kredit yang ditarik, mulai dari paket terbaru. Kosongkan jika Anda mengisi ID paket.",
        placeholder: "500",
      },
      reason: {
        label: "Alasan",
        description: "Disimpan di catatan buku besar dan log audit",
      },
      note: {
        label: "Catatan",
        description:
          "Konteks opsional untuk audit, misalnya ID refund atau tiket",
        placeholder: "Refund Whop r_123",
      },
    },
    response: {
      revokedCredits: "Ditarik",
      requestedCredits: "Diminta",
      unrecoveredCredits: "Sudah terpakai",
      balanceAfter: "Saldo akhir",
      packs: "Paket yang dikosongkan",
      packId: "Paket",
      revoked: "Ditarik",
      remaining: "Sisa di paket",
      message: "Hasil",
    },
    widget: {
      hint: "Isi ID paket untuk mengosongkan paket itu, atau jumlah untuk memotong dari paket terbaru lebih dulu. Komisi referral hanya tersentuh jika Anda menyebut paketnya.",
      submit: "Tarik kredit",
      back: "Kembali",
      done: "{{revoked}} dari {{requested}} kredit ditarik. Saldo sekarang {{balance}}.",
      partial:
        "{{unrecovered}} kredit sudah terpakai dan tidak bisa ditarik kembali.",
      nothing: "Tidak ada yang bisa ditarik: paketnya sudah kosong.",
    },
  },
  errors: {
    validation: {
      title: "Input tidak valid",
      description: "Periksa ID akun, ID paket, dan jumlahnya",
    },
    unauthorized: {
      title: "Belum masuk",
      description: "Masuk sebagai admin untuk menarik kredit",
    },
    forbidden: {
      title: "Khusus admin",
      description: "Hanya admin yang bisa menarik kredit",
    },
    notFound: {
      title: "Tidak ditemukan",
      description: "Akun atau paket tidak ada",
    },
    conflict: {
      title: "Konflik",
      description: "Saldo baru saja berubah. Coba lagi.",
    },
    server: {
      title: "Kesalahan server",
      description: "Kredit tidak dapat ditarik",
    },
    network: {
      title: "Kesalahan jaringan",
      description: "Permintaan tidak sampai ke server",
    },
    unknown: {
      title: "Kesalahan tak dikenal",
      description: "Terjadi masalah yang tidak terduga",
    },
    unsavedChanges: {
      title: "Perubahan belum disimpan",
      description: "Simpan atau buang perubahan Anda dulu",
    },
    chooseOne: "Isi ID paket atau jumlah, jangan keduanya",
    userNotFound: "Akun {{userId}} tidak ada",
    packNotFound: "Paket {{packId}} bukan milik akun ini",
    noActor: "Penarikan ini tidak dilakukan oleh admin yang sedang masuk",
  },
  success: {
    title: "Kredit ditarik",
    description: "Buku besar dan saldo sudah diperbarui",
  },
};
