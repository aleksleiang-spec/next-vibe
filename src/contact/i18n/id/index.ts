/**
 * Contact API translations (Indonesian)
 */

import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Bicara langsung dengan tim bantuan",
  titleShort: "Hubungi kami",
  description:
    "Ada kendala atau sekadar ingin bicara langsung? Ceritakan apa yang terjadi kepada tim bantuan kami.",
  category: "Sistem",
  summary: "Proses kiriman formulir kontak dan lacak calon pelanggan",
  tags: {
    contactForm: "Formulir kontak",
    contactUs: "Hubungi kami",
    contactSubmission: "Kiriman formulir kontak",
    helpSupport: "Bantuan dan dukungan",
  },

  form: {
    label: "Hubungi kami",
    description: "Kirim pesan ke tim bantuan kami.",
    fields: {
      name: {
        label: "Nama Anda",
        description:
          "Nama lengkap pengirim formulir kontak. Minimal 2 karakter.",
        placeholder: "John Doe",
      },
      email: {
        label: "Alamat email (opsional)",
        description:
          "Ingin mendapat balasan? Cantumkan alamat email agar kami bisa menghubungi Anda.",
        placeholder: "john.doe@example.com",
      },
      company: {
        label: "Perusahaan",
        description: "Nama perusahaan atau organisasi terkait, jika ada.",
        placeholder: "Acme Corp",
      },
      subject: {
        label: "Subjek",
        description:
          "Kategori pertanyaan untuk meneruskan pesan ke tim yang tepat.",
        placeholder: "Pertanyaan umum tentang layanan",
      },
      message: {
        label: "Pesan",
        description:
          "Tulis pertanyaan Anda secara lengkap, minimal 10 karakter. Jelaskan apa yang Anda butuhkan.",
        placeholder: "Apa yang Anda butuhkan? Cukup tulis beberapa kalimat.",
      },
      priority: {
        label: "Prioritas",
        description:
          "Seberapa mendesak pesan ini? Prioritas Tinggi atau Mendesak mendapat tanggapan lebih cepat.",
        placeholder: "Pilih tingkat prioritas",
      },
      leadId: {
        label: "ID calon pelanggan",
        description:
          "ID internal untuk melacak calon pelanggan (terisi otomatis)",
        placeholder: "lead_123",
      },
      threadId: {
        label: "Percakapan",
        description:
          "Percakapan chat yang dilampirkan ke permintaan ini (opsional)",
      },
      threadRootFolderId: {
        label: "Folder percakapan",
        description: "Folder utama percakapan yang dilampirkan",
      },
      threadExport: {
        label: "Ekspor percakapan",
        description:
          "Ekspor percakapan penyamaran, diunggah dari browser tempat percakapan itu tersimpan",
      },
      shareThread: {
        label: "Bagikan percakapan ini ke tim dukungan",
        description:
          "Lampirkan seluruh chat supaya kami melihat persis apa yang Anda lihat.",
      },
    },
    submitButton: {
      label: "Kirim pesan",
      loadingText: "Mengirim…",
    },
  },

  subject: {
    helpSupport: "Bantuan dan dukungan",
    generalInquiry: "Pertanyaan umum",
    technicalSupport: "Bantuan teknis",
    accountQuestion: "Pertanyaan seputar akun",
    billingQuestion: "Pertanyaan seputar tagihan",
    salesInquiry: "Pertanyaan seputar penjualan",
    featureRequest: "Usulan fitur",
    bugReport: "Laporan bug",
    feedback: "Masukan",
    complaint: "Keluhan",
    partnership: "Kemitraan",
    other: "Lainnya",
  },

  priority: {
    low: "Rendah",
    medium: "Sedang",
    high: "Tinggi",
    urgent: "Mendesak",
  },

  status: {
    new: "Baru",
    inProgress: "Sedang diproses",
    resolved: "Terselesaikan",
    closed: "Ditutup",
  },

  response: {
    label: "Respons pengiriman formulir kontak",
    description: "Perkembangan status pesan Anda",
    success: "Tim bantuan kami sudah menerima pesan Anda.",
    messageId: "ID untuk melacak pesan",
    status: "Status pesan saat ini",
  },

  examples: {
    requests: {
      general: {
        title: "Pertanyaan umum melalui formulir kontak",
        description:
          "Contoh pengiriman pertanyaan umum melalui formulir kontak",
      },
    },
    responses: {
      success: {
        title: "Pengiriman berhasil",
        description: "Contoh respons saat formulir kontak berhasil dikirim",
      },
    },
  },

  errors: {
    createFailed: {
      title: "Pesan gagal dikirim",
      description: "Formulir kontak belum bisa diproses. Coba lagi nanti.",
    },
    repositoryCreateFailed: "Gagal membuat permintaan kontak: {{error}}",
    repositoryCreateFailedForEmail:
      "Gagal membuat permintaan kontak untuk {{email}}",
    repositoryCreateFailedWithDetails:
      "Gagal membuat permintaan kontak: {{error}}. {{details}}",
    repositoryCreateDetails:
      "Formulir kontak belum bisa diproses. Coba lagi nanti.",
    noContactReturned:
      "Sistem tidak mengembalikan catatan kontak setelah dibuat",
    validation: {
      messageEmpty: "Isi pesan sebelum mengirim.",
      title: "Kesalahan validasi",
      description: "Periksa isian Anda dan coba lagi",
      nameMinLength: "Nama harus memiliki minimal 2 karakter",
      emailInvalid: "Masukkan alamat email yang valid",
      emailRequired: "Cantumkan alamat email agar kami bisa membalas",
      subjectRequired: "Subjek wajib diisi",
      messageMinLength: "Pesan harus memiliki minimal 10 karakter",
      priorityInvalid: "Pilih tingkat prioritas yang valid",
      statusInvalid: "Nilai status tidak valid",
    },
    network: {
      title: "Gangguan jaringan",
      description: "Permintaan Anda mengalami gangguan jaringan saat diproses",
    },
    unauthorized: {
      title: "Tidak memiliki izin",
      description: "Anda tidak punya izin untuk melakukan tindakan ini",
    },
    forbidden: {
      title: "Akses ditolak",
      description: "Tindakan ini tidak diizinkan",
    },
    notFound: {
      title: "Tidak ditemukan",
      description: "Sumber daya yang diminta tidak ditemukan",
    },
    serverError: {
      title: "Kesalahan server",
      description: "Terjadi kesalahan internal pada server",
    },
    unknown: {
      title: "Kesalahan tidak diketahui",
      description: "Terjadi kesalahan yang tidak diketahui",
    },
    unsavedChanges: {
      title: "Perubahan belum disimpan",
      description: "Perubahan Anda belum disimpan",
    },
    conflict: {
      title: "Konflik",
      description: "Terjadi konflik saat memproses permintaan Anda",
    },
    email_generation_failed: "Gagal membuat email",
  },

  sms: {
    admin: {
      notification: "Pertanyaan baru: {name} ({email}), {subject}",
      phone: {
        missing:
          "Nomor telepon admin untuk notifikasi kontak belum dikonfigurasi",
      },
      send: {
        start:
          "Mengirim SMS pemberitahuan ke admin untuk kiriman formulir kontak",
        error: "Gagal mengirim SMS pemberitahuan kontak ke admin",
      },
    },
    confirmation: {
      message:
        "Terima kasih atas pesannya, {name}! Kami akan segera menghubungi Anda.",
      phone: {
        missing:
          "Nomor telepon pengguna tidak tersedia untuk SMS konfirmasi kontak",
      },
      send: {
        start: "Mengirim SMS konfirmasi ke pengirim formulir kontak",
        error: "Gagal mengirim SMS konfirmasi kontak",
      },
    },
  },

  repository: {
    create: {
      start: "Mulai memproses kiriman formulir kontak",
      success: "Formulir kontak berhasil dikirim",
      error: "Gagal mencatat kiriman formulir kontak",
    },
    lead: {
      conversion: {
        start: "Mulai memproses konversi calon pelanggan untuk pesan kontak",
        error: "Gagal memproses konversi calon pelanggan untuk pesan kontak",
      },
      provided: "Kiriman formulir kontak menyertakan ID calon pelanggan",
    },
    seed: {
      create: {
        start: "Mulai membuat data awal kontak",
        error: "Gagal membuat data awal kontak",
      },
    },
  },

  route: {
    sms: {
      admin: {
        failed:
          "SMS pemberitahuan ke admin gagal dikirim untuk kiriman formulir kontak",
      },
      confirmation: {
        failed: "SMS konfirmasi gagal dikirim untuk kiriman formulir kontak",
      },
    },
  },

  seeds: {
    dev: {
      start: "Mulai mengisi data awal kontak di lingkungan pengembangan",
      submission: {
        created: "Kiriman formulir kontak dibuat dalam data awal pengembangan",
        failed:
          "Gagal membuat kiriman formulir kontak dalam data awal pengembangan",
        error:
          "Terjadi kesalahan saat membuat kiriman formulir kontak dalam data awal pengembangan",
      },
      complete: "Pengisian data awal kontak untuk pengembangan selesai",
      error: "Gagal mengisi data awal kontak untuk pengembangan",
    },
    test: {
      start: "Mulai mengisi data awal kontak di lingkungan pengujian",
      submission: {
        created: "Kiriman formulir kontak dibuat dalam data awal pengujian",
        failed:
          "Gagal membuat kiriman formulir kontak dalam data awal pengujian",
      },
      error: "Gagal mengisi data awal kontak untuk pengujian",
    },
    prod: {
      start: "Mulai mengisi data awal kontak di lingkungan produksi",
      ready: "Lingkungan produksi untuk kontak siap",
      error: "Gagal mengisi data awal kontak untuk produksi",
    },
  },

  threadAttachment: {
    privacy:
      "Percakapan yang Anda bagikan hanya dibaca oleh Thea, asisten dukungan kami, dan hanya untuk menemukan bug. Percakapan dihapus begitu kasus Anda ditutup, paling lambat setelah 30 hari.",
    errors: {
      invalidUpload: "Percakapan yang dilampirkan tidak bisa dibaca.",
      tooLarge: "Percakapan terlalu besar untuk dilampirkan.",
      saveFailed: "Percakapan tidak bisa dilampirkan.",
      notFound:
        "Tidak ada percakapan yang dilampirkan ke permintaan ini, atau sudah dihapus.",
      corrupt: "Percakapan yang dilampirkan rusak dan tidak bisa dibuka.",
      readFailed: "Percakapan yang dilampirkan tidak bisa dimuat.",
      cleanupFailed:
        "Gagal menghapus percakapan dukungan yang sudah kedaluwarsa.",
    },
    get: {
      title: "Percakapan dukungan",
      titleShort: "Percakapan dukungan",
      description:
        "Buka percakapan yang dilampirkan pengguna ke permintaan kontak: ringkasan, ekspor JSON, dan transkrip yang mudah dibaca.",
      contactId: {
        label: "ID permintaan kontak",
        description: "ID permintaan kontak (tercantum di email dukungan)",
      },
      response: {
        attachmentId: "ID lampiran",
        threadId: "ID percakapan",
        rootFolderId: "Folder",
        title: "Judul",
        messageCount: "Pesan",
        createdAt: "Dilampirkan",
        expiresAt: "Dihapus pada",
        json: "Ekspor JSON",
        jsonFilename: "Nama file JSON",
        markdown: "Transkrip",
        markdownFilename: "Nama file Markdown",
      },
      success: {
        title: "Percakapan dimuat",
        description: "Percakapan yang dilampirkan siap dibaca",
      },
    },
    cleanup: {
      title: "Hapus percakapan dukungan yang kedaluwarsa",
      titleShort: "Pembersihan percakapan dukungan",
      description:
        "Menghapus percakapan yang dilampirkan ke permintaan kontak setelah 30 hari atau begitu permintaan selesai atau ditutup.",
      dryRun: {
        label: "Uji coba",
        description: "Hanya hitung yang akan dihapus",
      },
      deleted: "Dihapus",
      due: "Perlu dihapus",
      success: {
        title: "Pembersihan selesai",
        description: "Percakapan dukungan yang kedaluwarsa sudah dihapus",
      },
      taskName: "Pembersihan percakapan dukungan",
      taskDescription:
        "Menghapus percakapan yang dilampirkan ke permintaan dukungan setelah kasus ditutup atau setelah 30 hari",
    },
    widget: {
      summary: "{{count}} pesan · dihapus pada {{expires}}",
      downloadJson: "Unduh JSON",
      downloadMarkdown: "Unduh Markdown",
      open: "Buka percakapan",
    },
  },

  noEmail: {
    warning: {
      title: "Belum ada alamat untuk balasan",
      description:
        "Kami tetap bisa membaca pesan Anda. Jika tidak perlu balasan, langsung kirim saja. Jika ingin dibalas, tambahkan alamat email.",
      addEmail: "Tambahkan email",
      sendAnyway: "Tetap kirim",
    },
  },

  success: {
    title: "Pesan terkirim",
    description: "Tim bantuan kami sudah menerima pesan Anda.",
  },

  aiPrompt: {
    confirmBeforeSend:
      "Selalu minta konfirmasi pengguna sebelum mengirim formulir kontak atas nama mereka.",
    humanHelp:
      "Jika pengguna terlihat kesal, tertekan, atau menemui jalan buntu, tawarkan untuk menghubungkan mereka dengan anggota tim bantuan lewat formulir kontak.",
    emailFallback:
      "Jika pengguna sudah masuk, alamat emailnya sudah tercatat. Pengguna tidak perlu mengisinya lagi.",
  },

  email: {
    // Legacy keys for existing email template compatibility
    partner: {
      greeting: "Halo",
      thankYou: "Terima kasih sudah menghubungi kami!",
      message: "Pesan",
      additionalInfo:
        "Kami sudah menerima pertanyaan Anda dan akan segera membalasnya.",
      subject: "Kiriman formulir kontak",
    },
    company: {
      contactDetails: "Detail kontak",
      name: "Nama",
      email: "Email",
      company: "Perusahaan",
      contactSubject: "Subjek",
      viewDetails: "Lihat di panel admin",
    },
    // User confirmation email
    user_confirmation: {
      title: "Pesan Anda sudah kami terima",
      subject: "Terima kasih sudah menghubungi {{appName}}",
      previewText: "Pesan Anda sudah kami terima dan akan segera kami balas.",
      greeting: "Halo {{name}},",
      thankYou: "Terima kasih sudah menghubungi {{appName}}!",
      confirmation:
        "Pesan Anda sudah sampai. Tim kami membaca setiap pesan dan akan membalas secepat mungkin.",
      yourMessage: "Pesan Anda",
      subject_label: "Subjek",
      message_label: "Pesan",
      whatHappensNext: "Apa yang terjadi selanjutnya?",
      step1: "Anggota tim kami membaca pesan Anda",
      step2: "Kami membalas secepat mungkin",
      step3:
        "Kami akan membantu mencari solusi yang sesuai dengan kebutuhan Anda",
      needUrgentHelp: "Butuh bantuan segera?",
      urgentHelpInfo: "Banyak pertanyaan sudah terjawab di pusat bantuan kami.",
      helpCenterButton: "Buka pusat bantuan",
      signoff:
        "Terima kasih sudah memilih {{appName}}.\nTim Bantuan {{appName}}",
      footer: "Konfirmasi ini dikirim otomatis oleh {{appName}}",
    },
    // Admin notification email
    admin_notification: {
      reviewBeforeReply:
        "Tinjau pesan sebelum membalas. Untuk topik NSFW, keluhan tentang konten, atau permintaan moderasi, siapkan draf untuk Max.",
      title: "Kiriman baru dari formulir kontak",
      subject: "Pesan baru dari {{name}}: {{subject}}",
      previewText: "Pesan baru dari {{name}} ({{email}})",
      message: "Ada kiriman baru dari formulir kontak.",
      contactDetails: "Detail kontak",
      name: "Nama",
      email: "Email",
      noEmail: "Alamat email tidak dicantumkan",
      userId: "ID pengguna",
      guest: "Tamu",
      locale: "Bahasa dan wilayah",
      page: "Halaman",
      pageUnavailable: "Halaman tidak tersedia",
      company: "Perusahaan",
      subject_label: "Subjek",
      priority: "Prioritas",
      message_label: "Pesan",
      submittedAt: "Waktu pengiriman",
      leadInfo: "Informasi calon pelanggan",
      leadId: "ID calon pelanggan",
      status: "Status",
      actionRequired: "Perlu ditindaklanjuti",
      actionInfo: "Tinjau pertanyaan ini dan balas secepatnya.",
      viewInAdmin: "Lihat di panel admin",
      replyToContact: "Balas pesan",
      footer: "Pemberitahuan ini dikirim otomatis oleh {{appName}}",
      thread: {
        title: "Percakapan terlampir",
        summary: '"{{title}}", {{count}} pesan',
        threadId: "ID percakapan",
        attachmentId: "ID lampiran",
        open: "Buka dengan:",
        retention:
          "Dihapus otomatis pada {{date}} atau saat kasus ini ditutup.",
        failed:
          "Pengguna membagikan percakapan, tetapi tidak bisa dilampirkan: {{error}}",
      },
    },
  },

  error: {
    general: {
      internal_server_error: "Terjadi kesalahan internal pada server",
    },
  },

  emailTemplates: {
    contactForm: {
      meta: {
        name: "Konfirmasi pesan kontak",
        description: "Dikirim kepada pengirim formulir kontak.",
        category: "contact",
      },
      preview: {
        name: {
          label: "Nama pengirim",
          description: "Nama lengkap pengirim formulir kontak",
        },
        email: {
          label: "Email pengirim",
          description: "Alamat email pengirim formulir",
        },
        company: {
          label: "Nama perusahaan",
          description: "Nama perusahaan pengirim, jika ada",
        },
        subject: {
          label: "Subjek pesan",
          description: "Baris subjek pada pesan kontak",
        },
        priority: {
          label: "Tingkat prioritas",
          description: "Seberapa mendesak pertanyaannya",
        },
        message: {
          label: "Isi pesan",
          description: "Isi utama pesan dari formulir kontak",
        },
        isForCompany: {
          label: "Penanda email untuk perusahaan",
          description:
            "Menentukan apakah email ditujukan ke perusahaan (admin) atau ke pengirim (konfirmasi)",
        },
        userId: {
          label: "ID pengguna",
          description: "ID pengguna untuk pelacakan, jika ada",
        },
        leadId: {
          label: "ID calon pelanggan",
          description: "ID calon pelanggan untuk pelacakan di CRM, jika ada",
        },
      },
    },
    adminContact: {
      meta: {
        name: "Pemberitahuan kontak untuk admin",
        description:
          "Email internal untuk admin saat ada kiriman baru dari formulir kontak",
        category: "admin",
      },
      preview: {
        name: {
          label: "Nama pengirim",
        },
        email: {
          label: "Email pengirim",
        },
        subject: {
          label: "Subjek pesan",
        },
        priority: {
          label: "Tingkat prioritas",
        },
        message: {
          label: "Isi pesan",
        },
        company: {
          label: "Nama perusahaan",
        },
        userId: {
          label: "ID pengguna",
        },
        leadId: {
          label: "ID calon pelanggan",
        },
      },
    },
  },
};
