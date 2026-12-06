import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tag: "Akses API",
  enums: {
    unlockSource: {
      noCardPayment: "Tanpa pembayaran kartu",
      waitingPeriod: "Masa tunggu selesai",
      verified: "Identitas terverifikasi",
      admin: "Akun admin",
      locked: "Dibatasi",
    },
    verificationStatus: {
      pending: "Menunggu pemeriksaan",
      approved: "Disetujui",
      rejected: "Ditolak",
    },
    verificationKind: {
      idCheck: "Verifikasi identitas",
      appeal: "Permintaan peninjauan",
    },
    unlockHold: {
      rejectedCheck: "Verifikasi ditolak",
      awaitingCardPayment: "Setelah refund: menunggu pembayaran kartu baru",
    },
    documentType: {
      passport: "Paspor",
      idCard: "KTP / kartu identitas",
      drivingLicence: "SIM",
    },
    rejectReason: {
      nameMismatch: "nama tidak sama dengan nama pada pembayaran kartu",
      unreadable: "foto buram atau terpotong sehingga tidak terbaca",
      notAnId: "file bukan paspor, kartu identitas, atau SIM",
      expired: "masa berlaku dokumen sudah habis",
      other: "kami tidak bisa memastikannya dari foto ini",
    },
    decision: {
      approve: "Setujui",
      reject: "Tolak",
    },
  },
  errors: {
    validation: {
      title: "Periksa isian Anda",
      description: "Ada kolom yang kosong atau tidak valid.",
    },
    unauthorized: {
      title: "Masuk dulu",
      description: "Masuk untuk melihat atau membuka akses API Anda.",
    },
    server: {
      title: "Ada masalah di sistem kami",
      description: "Proses ini gagal diselesaikan. Coba lagi sebentar lagi.",
    },
    unknown: {
      title: "Kesalahan tak terduga",
      description: "Terjadi kesalahan. Coba lagi.",
    },
    network: {
      title: "Tidak ada koneksi",
      description: "Periksa koneksi Anda, lalu coba lagi.",
    },
    forbidden: {
      title: "Tidak diizinkan",
      description: "Akun Anda tidak bisa melakukan ini.",
    },
    notFound: {
      title: "Tidak ditemukan",
      description: "Akun atau verifikasi identitas ini tidak ditemukan.",
    },
    conflict: {
      title: "Belum bisa sekarang",
      description:
        "Ini bentrok dengan kondisi saat ini. Muat ulang, lalu coba lagi.",
    },
    unsaved: {
      title: "Perubahan belum disimpan",
      description: "Kirim atau buang perubahan Anda dulu.",
    },
  },
  status: {
    title: "Buka akses API",
    titleShort: "Buka API",
    description:
      "Alasan pemakaian API Anda dibatasi, kapan batasnya dibuka, dan cara membukanya sekarang juga lewat verifikasi identitas.",
    response: {
      status: "Status akses",
    },
    success: {
      title: "Status dimuat",
      description: "Status akses API Anda sudah terbaru.",
    },
    widget: {
      lockedTitle: "Pemakaian API Anda dibatasi untuk sementara",
      why: "Kartu curian dipakai untuk menguras kredit AI lewat API, dan setiap chargeback masih menambah biaya bagi kami. Karena itu, kredit yang dibayar dengan kartu baru bisa dipakai penuh di API {{days}} hari setelah pembayaran kartu pertama Anda, atau langsung setelah identitas Anda kami verifikasi.",
      meanwhile:
        "Di chat, kredit Anda tetap bisa dipakai seperti biasa. API bisa memakai hingga {{cap}} kredit per hari, cukup untuk menguji integrasi Anda.",
      usedToday: "Kredit API terpakai hari ini: {{spent}} dari {{cap}}",
      resets: "Jatah harian diatur ulang setiap tengah malam UTC.",
      trusted:
        "Ditambah {{credits}} kredit dari pembayaran kripto atau hadiah yang bisa dipakai penuh di API.",
      unlocksAt: "Terbuka otomatis dalam {{remaining}}, pada {{date}}.",
      remainingDays: "{{count}} hari",
      remainingHours: "{{count}} jam",
      whyNoId:
        "Kartu curian dipakai untuk menguras kredit AI lewat API, dan setiap chargeback juga membebani kami biaya tambahan. Karena itu, kredit yang dibayar dengan kartu membuka API penuh {{days}} hari setelah pembayaran kartu pertamamu.",
      afterRefund:
        "Ada pembayaran di akun ini yang di-refund atau disengketakan. API penuh terbuka {{days}} hari setelah pembayaran kartu berikutnya. Pembayaran kripto langsung berlaku di API.",
      rejectedHold:
        "Karena verifikasimu ditolak, akun ini tidak terbuka dengan sendirinya. Kamu bisa minta kami meninjau ulang keputusan itu.",
      appealPending:
        "Permintaan dikirim pada {{date}}. Seseorang dari tim kami membacanya, biasanya dalam satu hari kerja. Hasilnya kami kirim lewat email.",
      appealRejected:
        "Kami sudah meninjau permintaanmu dan tidak bisa membuka API.",
      appealRejectedReason:
        "Kami sudah meninjau permintaanmu dan tidak bisa membuka API: {{reason}}.",
      appealHint:
        "Merasa kami keliru? Ceritakan alasannya dalam beberapa kalimat. Setiap permintaan dibaca oleh orang dari tim kami.",
      appealCta: "Minta peninjauan",
      appealLater: "Kamu bisa minta peninjauan lagi mulai {{date}}.",
      idCheckSoon: "Verifikasi identitas segera hadir.",
      code: "Kode untuk selfie-mu:",
      codeHow:
        "Tulis kode ini dengan tangan di secarik kertas. Lalu ambil selfie sambil memegang dokumen identitas dan kertas itu, dengan wajah, dokumen, dan kode terbaca jelas. Contoh: kertas bertuliskan {{example}} di samping paspor.",
      codeExpires:
        "Berlaku sampai {{date}}. Setelah itu kamu mendapat kode baru.",
      pending:
        "Verifikasi dikirim pada {{date}}. Asisten AI kami, Thea, memeriksanya, biasanya dalam satu hari kerja. Hasilnya kami kirim lewat email.",
      rejected: "Verifikasi identitasmu ditolak: {{reason}}.",
      verifyCta: "Buka sekarang dengan verifikasi identitas",
      unlockedTitle: "Akses API penuh",
      source: {
        noCardPayment:
          "Akun ini tidak punya pembayaran kartu, jadi tidak ada yang perlu dibuka.",
        waitingPeriod:
          "Terbuka: pembayaran kartu pertama Anda sudah lebih dari {{days}} hari.",
        verified: "Terbuka berkat verifikasi identitas yang disetujui.",
        appeal: "Terbuka setelah kami meninjau permintaanmu.",
        admin: "Akun admin: tidak pernah dibatasi.",
      },
      loading: "Memuat status API Anda...",
    },
  },
  submit: {
    title: "Buka akses API dengan verifikasi identitas",
    titleShort: "Verifikasi identitas",
    description:
      "Kirim foto paspor, kartu identitas, atau SIM Anda. Kami mencocokkan namanya dengan nama pada pembayaran kartu, lalu membuka akses API.",
    intro:
      "Kirim foto paspor, kartu identitas, atau SIM Anda. Kami mencocokkan namanya dengan nama pada pembayaran kartu Anda. Jika cocok, akses API penuh langsung terbuka.",
    privacy: {
      title: "Apa yang terjadi dengan foto Anda",
      aiReview:
        "Yang memeriksa adalah asisten AI kami, Thea, bukan manusia. Thea mencocokkan nama dengan pembayaran kartu Anda dan wajah Anda dengan foto di dokumen, memeriksa kode tulisan tangan, lalu memutuskan secara otomatis.",
      provider:
        "Untuk itu, gambar dikirim ke penyedia AI kami, Anthropic (AS). Tanpa layanan verifikasi pihak ketiga.",
      human:
        "Ditolak? Minta peninjauan di halaman ini, lalu seorang manusia akan melihat keputusannya.",
      noStorage:
        "Foto tidak pernah disimpan di aplikasi atau database kami. Foto hanya ada di kotak email pemeriksaan sampai kami memutuskan.",
      deletion:
        "Begitu Thea memutuskan, disetujui atau tidak, gambar langsung kami hapus. Yang kami simpan: keputusan, tanggalnya, persetujuan Anda, dan sidik (hash) file.",
      redact:
        "Nomor dokumen boleh Anda tutup. Kami hanya perlu nama dan foto Anda terlihat jelas.",
      linkPrefix: "Detail lengkap:",
      link: "Kebijakan privasi, verifikasi identitas untuk API",
    },
    fields: {
      documentType: {
        label: "Dokumen",
        description: "Dokumen apa yang ada di foto.",
      },
      document: {
        label: "Foto dokumen",
        description:
          "JPG, PNG, WebP, HEIC, atau PDF, maksimal 8 MB. Sisi yang memuat nama dan foto Anda.",
        validation: {
          required: "Tambahkan foto dokumen Anda.",
          tooLarge: "Ukuran file lebih dari 8 MB.",
        },
      },
      selfie: {
        label: "Selfie dengan dokumen dan kode",
        description:
          "Kamu, memegang dokumen di samping kertas berisi kode sekali pakai dari halaman kunci API yang ditulis tangan. JPG, PNG, WebP, atau HEIC, maksimal 8 MB.",
        validation: {
          required: "Tambahkan selfie dengan dokumen dan kode.",
        },
      },
      consent: {
        label:
          "Saya setuju asisten AI Thea memeriksa foto dokumen saya dan data pembayaran kartu saya, lalu memutuskan secara otomatis apakah akses API saya dibuka. Untuk itu, penyedia AI Anthropic (AS) memproses gambar tersebut. Saya dapat meminta peninjauan oleh manusia.",
        description:
          "Wajib (Pasal 6 ayat (1) huruf a dan Pasal 22 ayat (2) huruf c GDPR). Dihapus segera setelah keputusan. Anda dapat menarik persetujuan kapan saja.",
        validation: {
          required: "Centang kotak ini agar Thea boleh memeriksa dokumen Anda.",
        },
      },
      biometricConsent: {
        label:
          "Saya setuju Thea mencocokkan wajah saya di swafoto dengan foto di dokumen saya. Ini dapat tergolong data biometrik.",
        description:
          "Wajib, persetujuan tersendiri (Pasal 9 ayat (2) huruf a GDPR). Swafoto dihapus segera setelah keputusan.",
        validation: {
          required:
            "Centang kotak ini agar Thea boleh mencocokkan swafoto Anda dengan dokumen.",
        },
      },
    },
    response: {
      verificationId: "Verifikasi identitas",
      status: "Status",
    },
    backButton: "Kembali",
    submitButton: {
      label: "Kirim untuk diperiksa",
      loading: "Mengirim...",
    },
    success: {
      title: "Verifikasi terkirim",
      description:
        "Asisten AI kami memeriksanya, biasanya dalam satu hari kerja. Hasilnya kami kirim lewat email.",
    },
    done: "Diterima. Asisten AI kami memeriksanya, biasanya dalam satu hari kerja, dan hasilnya kami kirim lewat email. Foto Anda dihapus begitu keputusan dibuat.",
    errors: {
      alreadyUnlocked:
        "Akses API Anda sudah terbuka. Verifikasi identitas tidak diperlukan.",
      alreadyPending:
        "Anda sudah mengirim verifikasi. Tunggu hasilnya sebelum mengirim lagi.",
      badDocument:
        "File ini tidak bisa dibaca. Kirim JPG, PNG, WebP, HEIC, atau PDF maksimal 8 MB.",
      badSelfie:
        "Selfie tidak bisa dibaca. Kirim JPG, PNG, WebP, atau HEIC maksimal 8 MB.",
      mailFailed:
        "Verifikasi Anda gagal diteruskan untuk diperiksa. Tidak ada yang disimpan. Coba lagi beberapa menit lagi.",
      disabled:
        "Verifikasi identitas segera hadir. Sampai saat itu, API terbuka setelah masa tunggu selesai.",
      useAppeal:
        "Verifikasimu ditolak. Minta peninjauan, jangan kirim verifikasi baru.",
      selfieRequired:
        "Tambahkan selfie dengan dokumen dan kode tulisan tangan. Kami butuh kedua foto.",
      codeExpired:
        "Kodemu sudah kedaluwarsa. Muat ulang halaman untuk kode baru, lalu ambil selfie lagi.",
    },
  },
  appeal: {
    title: "Minta peninjauan verifikasi identitasmu",
    titleShort: "Minta peninjauan",
    description:
      "Verifikasi ditolak? Ceritakan kenapa kami perlu melihat lagi. Seseorang dari tim kami membacanya dan mengirim hasilnya lewat email.",
    intro:
      "Ceritakan kenapa kami perlu melihat lagi, misalnya kalau kartunya milik anggota keluargamu. Seseorang dari tim kami membacanya, biasanya dalam satu hari kerja.",
    privacy: {
      decision:
        "Permintaan Anda dibaca oleh manusia, yaitu pengelola layanan, yang lalu memutuskan. Thea dapat menyiapkan pencocokan; untuk itu gambar dikirim ke penyedia AI kami, Anthropic (AS).",
      deletion:
        "Foto kami hapus begitu keputusan dibuat. Yang kami simpan: keputusan, tanggalnya, persetujuan Anda, dan sidik (hash) file.",
    },
    fields: {
      message: {
        label: "Pesanmu",
        description: "10 sampai 1.000 karakter. Apa yang perlu kami tahu?",
        placeholder:
          "Kartunya milik istri saya, kami memakai akun ini bersama.",
        validation: {
          tooShort: "Tulis minimal 10 karakter.",
          tooLong: "Maksimal 1.000 karakter.",
        },
      },
      documentType: {
        label: "Dokumen (opsional)",
        description: "Dokumen apa yang ada di foto baru.",
      },
      document: {
        label: "Foto dokumen baru (opsional)",
        description:
          "JPG, PNG, WebP, HEIC, atau PDF, maksimal 8 MB. Hanya kalau foto baru membantu.",
      },
      consent: {
        label:
          "Saya setuju unbottled.ai memeriksa dokumen ini dan data pembayaran kartu saya untuk permintaan peninjauan saya. Keputusan dibuat oleh manusia; asisten AI Thea dapat menyiapkan pencocokan, sehingga penyedia AI Anthropic (AS) juga memproses gambar tersebut.",
        description: "Wajib hanya kalau kamu menambahkan foto.",
      },
    },
    response: {
      verificationId: "Permintaan peninjauan",
      status: "Status",
    },
    backButton: "Kembali",
    submitButton: {
      label: "Kirim permintaan",
      loading: "Mengirim...",
    },
    success: {
      title: "Permintaan terkirim",
      description:
        "Seseorang dari tim kami membacanya, biasanya dalam satu hari kerja. Hasilnya kami kirim lewat email.",
    },
    done: "Sudah kami terima. Seseorang dari tim kami membaca permintaanmu, biasanya dalam satu hari kerja, lalu mengirim hasilnya lewat email.",
    errors: {
      notRejected: "Peninjauan hanya bisa diminta setelah verifikasi ditolak.",
      alreadyPending:
        "Kamu masih punya permintaan yang menunggu. Tunggu hasilnya sebelum mengirim lagi.",
      cooldown: "Kamu bisa minta peninjauan lagi mulai {{date}}.",
      documentDisabled: "Unggah foto belum tersedia. Kirim pesanmu tanpa foto.",
      documentTypeRequired: "Pilih dokumen apa yang ada di foto.",
      mailFailed:
        "Permintaanmu tidak bisa kami teruskan. Tidak ada yang disimpan. Coba lagi beberapa menit lagi.",
    },
  },
  review: {
    list: {
      title: "Verifikasi identitas untuk diperiksa",
      titleShort: "Verifikasi",
      description:
        "Verifikasi dari pembeli dengan kartu yang ingin akses API penuh sebelum masa tunggu selesai. Gambarnya ada di email pemeriksaan.",
      response: {
        pending: "Menunggu keputusan",
      },
      success: {
        title: "Daftar dimuat",
        description: "Verifikasi ini menunggu keputusan.",
      },
      widget: {
        empty: "Tidak ada verifikasi yang menunggu.",
        submitted: "Dikirim {{date}}",
        selfie: "dengan selfie",
        sameDocument: "{{count}} akun lain mengirim file yang persis sama",
        approve: "Setujui",
        reject: "Tolak",
        noDocument: "tanpa dokumen",
        message: "Pesan: {{message}}",
        code: "kode {{code}}",
      },
    },
    decide: {
      title: "Putuskan verifikasi",
      titleShort: "Putuskan",
      description:
        "Setujui atau tolak verifikasi identitas. Email pemeriksaan beserta gambarnya langsung dihapus sesudahnya.",
      fields: {
        verificationId: {
          label: "Verifikasi identitas",
          description: "ID dari subjek email pemeriksaan.",
        },
        decision: {
          label: "Keputusan",
          description: "Menyetujui langsung membuka akses API.",
        },
        rejectReason: {
          label: "Alasan (jika ditolak)",
          description:
            "Wajib untuk verifikasi identitas, opsional untuk permintaan peninjauan. Ditampilkan ke pengguna di email hasil.",
        },
      },
      response: {
        status: "Status",
        decidedAt: "Diputuskan pada",
        documentDeleted: "Email pemeriksaan dihapus",
      },
      backButton: "Kembali",
      submitButton: {
        label: "Simpan keputusan",
        loading: "Menyimpan...",
      },
      success: {
        title: "Keputusan disimpan",
        description: "Pengguna menerima email berisi hasilnya.",
      },
      widget: {
        deleted: "Email pemeriksaan beserta gambarnya sudah dihapus.",
        notDeleted:
          "Email pemeriksaan gagal dihapus. Hapus sekarang juga secara manual dari kotak masuk.",
      },
      errors: {
        reasonRequired: "Pilih alasan penolakan.",
        notPending: "Verifikasi ini tidak ada atau sudah diputuskan.",
      },
    },
  },
  mail: {
    approved: {
      subject: "Akses API Anda sudah terbuka",
      greeting: "Halo {{name}},",
      body: "kami sudah memverifikasi identitas Anda. Akses API Anda kini terbuka: tanpa batas harian, dan kredit Anda bisa dipakai penuh di API.",
    },
    rejected: {
      subject: "Verifikasi identitas Anda belum lolos",
      greeting: "Halo {{name}},",
      body: "kami belum bisa menyetujui verifikasi identitas Anda: {{reason}}.",
      next: "Di halaman kunci API, kamu bisa minta kami meninjau ulang keputusan ini. Kreditmu tetap jalan di chat, dan API tetap punya jatah harian.",
    },
    appealApproved: {
      subject: "Akses API-mu sudah terbuka",
      greeting: "Halo {{name}},",
      body: "kami sudah meninjau permintaanmu. Akses API-mu terbuka: tidak ada batas harian lagi, kreditmu berlaku penuh di API.",
    },
    appealRejected: {
      subject: "Permintaan peninjauanmu tidak disetujui",
      greeting: "Halo {{name}},",
      body: "kami sudah meninjau permintaanmu dan tidak bisa membuka akses API-mu.",
      reason: "Alasan: {{reason}}.",
      next: "Kamu bisa mengirim permintaan lagi mulai {{date}} di halaman kunci API. Kreditmu tetap jalan di chat, dan API tetap punya jatah harian.",
    },
    deleted: "Foto dokumen Anda sudah kami hapus setelah keputusan ini.",
    link: "Kunci API Anda: {{url}}",
  },
};
