import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Kotak surat platform",
  tag: "Kotak surat platform",

  task: {
    description:
      "Susun laporan status internal harian dan kirim dari kotak surat platform.",
  },

  send: {
    title: "Kirim email platform",
    titleShort: "Kirim email",
    description:
      "Kirim satu email transaksional dari kotak surat platform dan simpan di folder Terkirim.",
    container: {
      title: "Kirim email platform",
      description:
        "Satu pesan untuk satu penerima. Setelah terkirim, pesan masuk ke folder Terkirim.",
    },
    fields: {
      to: {
        label: "Penerima",
        description: "Satu alamat email",
        placeholder: "name@example.com",
      },
      subject: {
        label: "Subjek",
        description: "Subjek email",
        placeholder: "Apa isi pesannya?",
      },
      body: {
        label: "Pesan",
        description: "Isi pesan dalam teks biasa",
        placeholder: "Tulis pesan...",
      },
      html: {
        label: "Isi pesan dalam HTML",
        description: "Versi HTML sederhana (opsional)",
        placeholder: "<p>HTML opsional</p>",
      },
    },
    response: {
      messageId: "ID pesan",
      from: "Dari",
      to: "Sampai",
      storedInSent: "Disimpan di Terkirim",
      sentFolder: "Folder Terkirim",
      sentLastHour: "Terkirim dalam satu jam terakhir",
      rateLimitPerHour: "Batas per jam",
    },
    widget: {
      submit: "Kirim email",
      submitting: "Mengirim...",
      sent: "Email terkirim",
      filed: "Tersimpan di Terkirim",
      notFiled: "Email terkirim, tetapi gagal disimpan di Terkirim.",
      yes: "Ya",
      no: "Tidak",
    },
    success: {
      title: "Email terkirim",
      description: "Server email telah menerima pesan.",
    },
  },

  inbox: {
    title: "Kotak masuk platform",
    titleShort: "Kotak masuk platform",
    description:
      "Tampilkan pesan terbaru dalam folder INBOX kotak surat platform.",
    container: {
      title: "Kotak masuk platform",
      description:
        "Pesan terbaru tampil lebih dulu. Membuka pesan tidak mengubah statusnya menjadi dibaca.",
    },
    fields: {
      limit: {
        label: "Batas",
        description: "Jumlah pesan yang ditampilkan (1-200)",
        placeholder: "20",
      },
      unreadOnly: {
        label: "Hanya yang belum dibaca",
        description: "Tampilkan hanya pesan yang belum dibaca.",
      },
    },
    response: {
      address: "Kotak surat",
      messages: {
        title: "Pesan",
        uid: "UID",
        from: "Dari",
        subject: "Subjek",
        date: "Tanggal",
        snippet: "Cuplikan",
        unread: "Belum dibaca",
      },
    },
    widget: {
      submit: "Muat ulang kotak masuk",
      submitting: "Memuat...",
      empty: "Tidak ada pesan",
      emptyDescription: "Tidak ada pesan yang cocok dengan filter ini.",
      unread: "Belum dibaca",
      noSubject: "(tanpa subjek)",
      open: "Dibuka",
    },
    success: {
      title: "Kotak masuk dimuat",
      description: "Pesan dari kotak surat platform berhasil dimuat.",
    },
  },

  message: {
    title: "Baca email platform",
    titleShort: "Baca email",
    description:
      "Ambil satu pesan dari folder INBOX kotak surat platform berdasarkan UID.",
    container: {
      title: "Baca email platform",
      description: "Lihat isi lengkap sebuah pesan. Status dibaca tetap sama.",
    },
    fields: {
      uid: {
        label: "UID",
        description: "UID pesan dari daftar kotak masuk",
        placeholder: "42",
      },
    },
    response: {
      uid: "UID",
      from: "Dari",
      to: "Sampai",
      subject: "Subjek",
      date: "Tanggal",
      messageId: "ID pesan",
      unread: "Belum dibaca",
      bodyText: "Isi pesan",
    },
    widget: {
      submit: "Baca pesan",
      submitting: "Memuat...",
      unread: "Belum dibaca",
      noSubject: "(tanpa subjek)",
    },
    success: {
      title: "Pesan dimuat",
      description: "Pesan dari kotak surat platform berhasil diambil.",
    },
  },

  report: {
    title: "Laporan status harian",
    titleShort: "Laporan harian",
    description:
      "Susun laporan platform untuk 24 jam terakhir dan kirim dari kotak surat platform.",
    container: {
      title: "Laporan status harian",
      description:
        "Pendaftaran, langganan, pemakaian kredit, corong konversi, insiden tugas, dan kesalahan. Format teks biasa.",
    },
    fields: {
      to: {
        label: "Penerima",
        description:
          "Kosongkan untuk memakai alamat laporan yang sudah ditetapkan.",
        placeholder: "name@example.com",
      },
      dryRun: {
        label: "Pratinjau saja",
        description: "Susun laporan tanpa mengirimnya.",
      },
    },
    response: {
      subject: "Subjek",
      body: "Laporan",
      recipient: "Penerima",
      sent: "Terkirim",
      sections: "Bagian yang disertakan",
      skippedSections: "Bagian yang dilewati",
    },
    widget: {
      submit: "Kirim laporan",
      submitting: "Menyusun...",
      sent: "Laporan terkirim",
      preview: "Pratinjau",
    },
    success: {
      title: "Laporan siap",
      description: "Laporan status harian selesai disusun.",
    },
  },

  ops: {
    unreadCount: "Belum dibaca",
    matchingCount: "Pesan yang cocok",
    uidValidity: {
      label: "Nilai UIDVALIDITY kotak masuk",
      description: "Salin nilai UIDVALIDITY dari daftar kotak masuk.",
    },
    body: {
      label: "Pesan Markdown",
      description:
        "Gunakan judul, daftar, dan tabel. Email juga memuat salinan teks biasa.",
    },
    tagLinks: {
      label: "Beri tag pada tautan penjangkauan",
      description:
        "Tambahkan parameter UTM pada tautan unbottled.ai. Biarkan nonaktif untuk backlink dan artikel.",
    },
    utmCampaign: "Kampanye UTM (opsional)",
    utmContent: "Konten UTM (opsional)",
    markSeen: {
      title: "Tandai email sudah dibaca",
      description:
        "Tandai pesan tertentu di kotak masuk sebagai sudah dibaca berdasarkan UID IMAP.",
      uids: "UID pesan",
      uidDescription: "Salin setiap UID dari daftar kotak masuk.",
      marked: "Sudah ditandai sebagai dibaca",
      missing: "UID yang tidak ditemukan di kotak masuk",
      none: "Tidak ada",
      submit: "Tandai sudah dibaca",
      submitting: "Memperbarui…",
      done: "Status email diperbarui",
      doneDescription:
        "Lihat UID yang berhasil ditandai dan yang tidak ditemukan.",
    },
    suppression: {
      title: "Impor aturan larangan kontak",
      description:
        "Tambahkan aturan alamat dan domain ke daftar larangan kontak bersama.",
      digests: "Sidik jari aturan",
      digestDescription:
        "Masukkan hash SHA-256 dalam huruf kecil untuk aturan yang telah dinormalisasi.",
      accepted: "Aturan diterima",
      added: "Aturan baru ditambahkan",
      submit: "Impor aturan",
      importing: "Mengimpor…",
      done: "Aturan larangan kontak diimpor",
      doneDescription:
        "Aturan yang diterima kini berlaku untuk balasan dari kotak surat dan pengiriman Markdown.",
    },
    reply: {
      title: "Balas email",
      description:
        "Kirim balasan Markdown dalam percakapan pesan yang dipilih dari kotak masuk.",
      submit: "Kirim balasan",
    },
    send: {
      title: "Kirim email Markdown",
      description: "Kirim pesan dari kotak surat Thea kepada satu penerima.",
      recipient:
        "Kosongkan untuk memakai alamat laporan yang sudah ditetapkan.",
    },
  },

  errors: {
    mailDeliveryFailed: "Server email gagal menerima pesan.",
    mailConnectionFailed: "Gagal terhubung ke kotak surat.",
    cannotReply:
      "Pesan ini memerlukan Message-ID yang valid dan satu alamat balasan.",
    staleInbox:
      "ID kotak masuk telah berubah. Muat ulang kotak masuk, lalu gunakan ID terbaru.",
    suppressionUnavailable: "Daftar larangan kontak bersama tidak tersedia.",
    suppressedRecipient: "Penerima ada dalam daftar larangan kontak.",
    unauthorized: {
      title: "Perlu masuk",
      description: "Perlu autentikasi",
    },
    forbidden: {
      title: "Akses ditolak",
      description: "Hanya admin yang dapat memakai kotak surat platform.",
    },
    server: {
      title: "Kesalahan server",
      description: "Permintaan ke kotak surat platform gagal.",
    },
    unknown: {
      title: "Kesalahan tak dikenal",
      description: "Terjadi kesalahan tak dikenal.",
    },
    validation: {
      title: "Kesalahan validasi",
      description: "Parameter permintaan tidak valid",
    },
    notConfigured:
      "Kotak surat platform belum dikonfigurasi. Tetapkan THEA_MAIL_ADDRESS, THEA_MAIL_HOST, dan THEA_MAIL_PASSWORD.",
    invalidRecipient: "Penerima harus berupa satu alamat email yang valid.",
    noRecipient:
      "Belum ada penerima. Masukkan satu alamat atau tetapkan THEA_MAIL_REPORT_TO.",
    rateLimited:
      "Batas pengiriman per jam tercapai ({{sent}} dari {{limit}}). Coba lagi nanti.",
    smtpFailed: "Server email menolak pesan: {{error}}",
    imapFailed: "Gagal menjangkau kotak surat: {{error}}",
    messageNotFound: "Tidak ada pesan dengan UID tersebut di kotak masuk.",
    reportFailed: "Gagal menyusun laporan: {{error}}",
  },
};
