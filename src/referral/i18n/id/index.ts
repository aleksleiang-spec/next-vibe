import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  // Main referral domain
  category: "Rujukan",

  // Tags
  tags: {
    referral: "rujukan",
    codes: "kode",
    earnings: "komisi",
    get: "ambil",
    create: "buat",
    list: "daftar",
  },

  // GET endpoint (get referral code)
  get: {
    title: "Ambil kode rujukan",
    titleShort: "Ambil kode",
    description: "Ambil detail kode rujukan",
    form: {
      title: "Detail kode rujukan",
      description: "Lihat informasi kode rujukan",
      limit: {
        label: "Batas",
        description: "Jumlah maksimum hasil yang diambil",
      },
      offset: {
        label: "Offset",
        description: "Jumlah hasil yang dilewati",
      },
    },
    response: {
      earnings: {
        id: "ID",
        earnerUserId: "ID pengguna penerima komisi",
        sourceUserId: "ID pengguna sumber",
        transactionId: "ID transaksi",
        level: "Tingkat",
        amountCents: "Jumlah (sen)",
        currency: "Mata uang",
        status: "Status",
        createdAt: "Waktu pembuatan",
      },
      totalCount: "Jumlah total",
    },
  },

  // POST endpoint (create referral code)
  post: {
    title: "Buat kode rujukan",
    titleShort: "Buat kode",
    description: "Buat kode rujukan baru",
    form: {
      title: "Kode rujukan baru",
      description:
        "Pakai satu kode untuk tiap kelompok, misalnya Discord, blog, atau teman. Hasilnya bisa dilacak satu per satu.",
    },
    submit: {
      label: "Buat kode",
      loading: "Membuat...",
    },
  },

  // PUT endpoint (update referral code)
  put: {
    title: "Perbarui kode rujukan",
    description: "Perbarui pengaturan kode rujukan",
    form: {
      title: "Perbarui kode rujukan",
      description: "Ubah detail kode rujukan",
    },
  },

  // DELETE endpoint (deactivate referral code)
  delete: {
    title: "Nonaktifkan kode rujukan",
    description: "Nonaktifkan kode rujukan",
    form: {
      title: "Nonaktifkan kode rujukan",
      description: "Nonaktifkan kode rujukan ini",
    },
  },

  // Link to Lead endpoint
  linkToLead: {
    post: {
      title: "Tautkan rujukan ke prospek",
      titleShort: "Tautkan rujukan",
      description: "Tautkan kode rujukan ke prospek sebelum mendaftar",
      form: {
        title: "Tautkan kode rujukan",
        description: "Tautkan kode rujukan ke sesi Anda",
      },
    },
    success: {
      title: "Rujukan tertaut",
      description: "Kode rujukan sudah tertaut ke sesi Anda",
    },
  },

  // Codes List endpoint
  codes: {
    list: {
      get: {
        title: "Komisi rujukan",
        titleShort: "Komisi rujukan",
        description:
          "Lihat komisi rujukan. Admin platform dapat melihat semua mitra.",
        form: {
          title: "Kode rujukan Anda",
          description: "Lihat dan kelola kode rujukan Anda",
        },
        response: {
          codes: {
            id: "ID",
            code: "Kode",
            label: "Label",
            currentVisitors: "Pengunjung saat ini",
            isActive: "Aktif",
            createdAt: "Waktu pembuatan",
            totalSignups: "Total pendaftaran",
            totalRevenueCents: "Total pendapatan (sen)",
            totalEarningsCents: "Total komisi (sen)",
          },
        },
      },
      success: {
        title: "Kode tersedia",
        description: "Kode rujukan Anda berhasil diambil",
      },
      widget: {
        loading: "Memuat kode Anda...",
        empty: "Anda belum punya kode rujukan",
        emptyHint:
          "Buat kode pertama di bawah ini. Tautannya langsung siap dibagikan.",
        copied: "Tersalin!",
        copy: "Salin tautan",
        visitors: "Pengunjung",
        signups: "Pendaftaran",
        revenue: "Pendapatan",
        earnings: "Komisi",
        inactive: "Kode rujukan ini tidak aktif",
        conversionHint:
          "Setiap pelanggan paket {{examplePrice}} per bulan memberi Anda komisi {{exampleEarning}} setiap bulan",
        linkGen: "Tautan kustom",
        linkGenPlaceholder: "Tempel URL halaman...",
        linkGenHint:
          "Tempel URL halaman mana pun di unbottled untuk membuat tautan rujukan yang bisa dilacak",
        linkGenCopy: "Salin",
        linkGenCopied: "Tersalin!",
      },
    },
  },

  // Stats endpoint
  stats: {
    get: {
      title: "Statistik rujukan",
      titleShort: "Statistik",
      description: "Ambil statistik program rujukan Anda",
      form: {
        title: "Statistik rujukan Anda",
        description: "Lihat kinerja rujukan Anda",
      },
    },
    success: {
      title: "Statistik tersedia",
      description: "Statistik rujukan Anda berhasil diambil",
    },
    widget: {
      emptyAdminMessage:
        "Buka ringkasan untuk melihat aktivitas seluruh program.",
      loading: "Memuat statistik rujukan",
      loadError: "Gagal memuat statistik rujukan",
      retry: "Coba lagi",
      emptyTitle: "Belum ada aktivitas rujukan",
      openCodes: "Buka kode rujukan",
      revenueCoverage:
        "Nilai pembelian awal tercatat untuk {{measured}} dari {{total}} pembelian.",
      revenueUnavailable: "Tidak tersedia",
      walletUnits: "{{amount}} kredit",
      adminNotice:
        "Angka ini mencakup rujukan Anda. Buka ringkasan untuk melihat total program.",
      openOverview: "Buka ringkasan rujukan",
      emptyMessage:
        "Bagikan kode rujukan untuk mulai melacak pendaftaran dan komisi.",
    },
    fields: {
      totalSignups: "Total pendaftaran",
      totalSignupsDescription:
        "Jumlah pengguna yang mendaftar dengan kode rujukan Anda",
      totalRevenue: "Nilai pembelian tercatat",
      totalRevenueDescription:
        "Nilai pembelian awal dalam USD yang terkait dengan komisi Anda.",
      totalEarned: "Total komisi",
      totalEarnedDescription:
        "Kredit yang diperoleh, termasuk yang masih dalam masa pengembalian dana.",
      availableBalance: "Saldo tersedia",
      availableBalanceDescription:
        "Kredit di dompet setelah dikurangi jumlah yang dicadangkan untuk pencairan.",
      availableBalanceDescriptionLow:
        "Kredit di dompet setelah dikurangi jumlah yang dicadangkan untuk pencairan. Minimum pencairan: {{minPayout}} kredit.",
      totalRevenueCredits: "Total pendapatan (kredit)",
      totalEarnedCredits: "Total komisi (kredit)",
      totalPaidOutCredits: "Total yang dicairkan (kredit)",
      availableCredits: "Kredit tersedia",
    },
  },

  // Earnings List endpoint
  earnings: {
    confirm: {
      post: {
        title: "Konfirmasi komisi rujukan",
        titleShort: "Konfirmasi komisi",
        description:
          "Sahkan komisi rujukan yang sudah melewati masa pengembalian dana. Berjalan setiap hari.",
        container: {
          title: "Konfirmasi komisi",
          description:
            "Komisi tertunda yang sudah melewati masa pengembalian dana",
        },
        response: {
          confirmedCount: "Terkonfirmasi",
          failedCount: "Gagal",
        },
        success: {
          title: "Komisi terkonfirmasi",
          description:
            "Komisi rujukan yang sudah jatuh tempo kini bisa dipakai",
        },
      },
      task: {
        description:
          "Ubah komisi rujukan yang sudah melewati masa pengembalian dana menjadi kredit hasil komisi",
      },
    },
    list: {
      get: {
        title: "Komisi rujukan",
        titleShort: "Komisi rujukan",
        description:
          "Lihat komisi rujukan. Admin platform dapat melihat semua mitra.",
        form: {
          title: "Komisi rujukan Anda",
          description: "Lihat komisi dari rujukan Anda",
          targetUserId: "Akun mitra",
          personal: "Hanya komisi saya",
          limit: {
            label: "Baris per halaman",
            description: "Jumlah entri komisi yang tampil per halaman",
          },
          offset: {
            label: "Mulai dari",
            description: "Jumlah entri komisi yang dilewati",
          },
        },
        widget: {
          subtitle:
            "Komisi berasal dari pembayaran pengguna yang Anda rujuk. Setiap komisi baru tersedia setelah masa pengembalian dana berakhir.",
          platformSubtitle:
            "Komisi rujukan semua mitra. Komisi yang tertunda baru tersedia setelah masa pengembalian dana berakhir.",
          platformEmptyHint:
            "Komisi akan muncul di sini saat pelanggan yang dirujuk melakukan pembayaran.",
          direct: "Rujukan langsung",
          level: "Rujukan tingkat {{level}}",
          empty: "Belum ada komisi",
          emptyHint:
            "Saat orang yang Anda rujuk membayar, komisinya muncul di sini.",
          loading: "Memuat komisi…",
          loadFailed: "Gagal memuat komisi",
          retry: "Coba lagi",
          showing: "{{from}} sampai {{to}} dari {{total}}",
          previous: "Sebelumnya",
          next: "Berikutnya",
          pageTotal: "Total di halaman ini ({{currency}})",
          col: {
            partner: "Mitra",
            date: "Tanggal",
            source: "Sumber",
            status: "Status",
            amount: "Komisi",
          },
        },
      },
      success: {
        title: "Komisi tersedia",
        description: "Komisi rujukan Anda berhasil diambil",
      },
    },
  },

  // Form fields
  form: {
    fields: {
      code: {
        label: "Kode",
        description:
          "Kode yang diketik orang atau muncul di tautan Anda. Panjangnya 3-50 karakter.",
        placeholder: "Mis. ALEX10",
      },
      label: {
        label: "Label (hanya Anda yang melihatnya)",
        description: "Tempat Anda akan membagikan tautan.",
        placeholder: "Mis. bio YouTube",
      },
      description: {
        label: "Deskripsi",
        description: "Deskripsi opsional",
        placeholder: "Masukkan deskripsi",
      },
      maxUses: {
        label: "Batas penggunaan",
        description: "Jumlah maksimum pemakaian kode ini",
        placeholder: "Kosongkan jika tanpa batas",
      },
      expiresAt: {
        label: "Tanggal kedaluwarsa",
        description: "Waktu berakhirnya masa berlaku kode ini",
        placeholder: "Pilih tanggal",
      },
      isActive: {
        label: "Aktif",
        description: "Apakah kode ini aktif",
      },
    },
  },

  // Response fields
  response: {
    id: "ID",
    code: "Kode",
    label: "Label",
    description: "Deskripsi",
    ownerUserId: "ID pengguna pemilik",
    maxUses: "Batas penggunaan",
    currentUses: "Jumlah pemakaian saat ini",
    expiresAt: "Tanggal kedaluwarsa",
    isActive: "Aktif",
    createdAt: "Waktu pembuatan",
    updatedAt: "Waktu pembaruan",
    referralCode: "Kode rujukan",
    success:
      "🎉 Kode rujukan Anda siap! Salin tautan di bawah dan dapatkan komisi {{directPct}} dari setiap langganan, ditambah bonus dari rujukan mereka.",
    message: "Pesan",
  },

  // Admin payout management
  admin: {
    payouts: {
      manual: {
        title: "Catat pencairan komisi referral secara manual",
        submit: "Catat pencairan",
        description:
          "Catat pembayaran yang sudah dilakukan. Jumlahnya akan dipotong dari saldo komisi yang tersedia bagi pemberi referral.",
        userId: "ID pengguna yang memberi referral",
        amountCents: "Jumlah dalam sen dolar AS",
        currency: "Metode pembayaran",
        reference: "Referensi eksternal",
        referenceHelp:
          "Masukkan ID transaksi. Jika memakai alamat dompet yang sama lagi, tambahkan penanda unik untuk pembayaran tersebut.",
        paidOn: "Tanggal pembayaran",
        paidOnHelp:
          "Gunakan format YYYY-MM-DD. Kosongkan untuk memakai tanggal hari ini.",
        note: "Catatan internal",
        allowBelowMinimum: "Izinkan pencairan di bawah batas minimum",
        sendEmail: "Kirim email ke penerima",
        payoutId: "ID pencairan",
        recorded: "Pencairan tercatat.",
        alreadyRecorded: "Pencairan ini sudah tercatat.",
        minimum:
          "Aktifkan pengecualian untuk mencatat pencairan di bawah {{minimum}}.",
        futureDate: "Tanggal pembayaran tidak boleh lewat dari hari ini.",
        referenceConflict:
          "Referensi ini sudah dipakai untuk pencairan dengan jumlah atau tanggal yang berbeda.",
        userNotFound: "Tidak ada akun dengan ID pengguna ini.",
        emailTitle: "Komisi referral Anda sudah dibayarkan",
        emailBody:
          "Kami telah mencatat pencairan {{amount}} melalui {{method}}. Anda dapat melihatnya di riwayat pencairan.",
      },
      get: {
        title: "Permintaan pencairan",
        titleShort: "Permintaan pencairan",
        description: "Kelola permintaan pencairan komisi rujukan",
      },
      post: {
        title: "Proses pencairan",
        titleShort: "Proses pencairan",
        description: "Setujui, tolak, atau selesaikan permintaan pencairan",
      },
      fields: {
        search: {
          label: "Email mitra",
          description: "Cari dengan alamat email lengkap atau sebagian.",
        },
        userId: {
          label: "Akun mitra",
        },
        page: {
          label: "Halaman",
        },
        limit: {
          label: "Hasil per halaman",
        },
        status: {
          all: "Semua status",
          label: "Filter status",
          description: "Filter berdasarkan status pencairan",
        },
        currency: {
          label: "Metode pencairan",
          description: "Filter berdasarkan metode pencairan",
          all: "Semua metode",
        },
        requestId: {
          label: "ID permintaan",
          description: "ID permintaan pencairan",
        },
        action: {
          label: "Tindakan",
          description: "Tindakan untuk permintaan pencairan",
        },
        adminNotes: {
          label: "Catatan admin",
          description: "Catatan opsional untuk tindakan ini",
        },
        rejectionReason: {
          label: "Alasan penolakan",
          description: "Alasan menolak permintaan pencairan",
        },
      },
      widget: {
        empty: "Tidak ada permintaan pencairan yang cocok dengan filter",
        emptyHint: "Coba email, status, atau metode lain.",
        results: "{{count}} hasil",
        clear: "Hapus filter",
        refresh: "Muat ulang",
        loading: "Memuat permintaan pencairan…",
        amount: "{{credits}} kredit hasil komisi · senilai {{value}} USD",
        openPartner: "Buka profil mitra",
        actionFor: "{{action}} pencairan untuk {{email}}",
        previous: "Halaman sebelumnya",
        next: "Halaman berikutnya",
        page: "Halaman {{page}} dari {{total}}",
        confirmAction: "Konfirmasi tindakan",
        lookupFailed: "Gagal memuat permintaan pencairan.",
        state: "Status",
        valueLabel: "Nilai yang diminta",
        destinationLabel: "Tujuan pencairan",
        actionSaved: "Tindakan pencairan tersimpan.",
        approveDetail:
          "Persetujuan membuat kredit komisi tetap dicadangkan untuk pencairan ini.",
        rejectDetail:
          "Penolakan melepas kredit komisi yang dicadangkan untuk pencairan ini.",
        completeDetail:
          "Tandai pencairan selesai setelah mengirim transfer. Saldo kredit komisi akan berkurang sesuai jumlah pencairan.",
        approve: "Setujui",
        reject: "Tolak",
        complete: "Selesaikan",
        overBalanceSingle:
          "Permintaan ini sebesar {{amount}}. Saldo terkonfirmasi yang belum dibayarkan hanya {{available}}. Jangan setujui.",
        partnerNoCodes:
          "Tanpa kode sendiri · pengguna yang dirujuk: {{referred}}",
        overBalance:
          "Total {{count}} permintaan terbuka mencapai {{open}}. Saldo terkonfirmasi yang belum dibayarkan hanya {{available}}. Jangan setujui semuanya.",
        possibleDuplicate:
          "Kemungkinan duplikat: ada {{count}} permintaan terbuka lain dengan jumlah dan dompet yang sama.",
        overBalanceShort:
          "Melebihi saldo terkonfirmasi (lihat permintaan pertama mitra ini).",
        approveOverBalance: "Tetap setujui",
        subtitle:
          "Pencairan dana mitra. Setujui, kirim transfer, lalu tandai selesai.",
        tabAll: "Semua",
        searchPlaceholder: "Cari email mitra",
        flagOver: "Melebihi saldo terkonfirmasi",
        flagDuplicate: "Kemungkinan duplikat ({{count}})",
        moreFor: "Tindakan lainnya untuk {{email}}",
        rejectEllipsis: "Tolak…",
        freeLabel: "Tersedia setelah dikurangi permintaan terbuka",
        earnedLabel: "Komisi diperoleh",
        earnedValue: "{{confirmed}} terkonfirmasi · {{pending}} tertahan",
        paidLabel: "Sudah dicairkan",
        codesLabel: "Kode",
        codesValue: "{{codes}} · {{referred}} pengguna yang dirujuk",
        updatedLabel: "Pembaruan terakhir",
        copy: "Salin",
        copied: "Tersalin",
        reference: "Referensi permintaan",
        compactMeta: "{{method}} · {{date}}",
        showDetails: "Detail",
        hideDetails: "Sembunyikan detail",
        partnerScope: "Permintaan dari {{email}}",
        showAllPartners: "Tampilkan semua mitra",
        loadFailed: "Gagal memuat permintaan pencairan",
        retry: "Coba lagi",
        emptyAll: "Belum ada permintaan pencairan",
        emptyAllHint:
          "Mitra mengajukan pencairan dari halaman komisi. Permintaan baru masuk ke sini untuk ditinjau.",
        showing: "{{from}} sampai {{to}} dari {{total}}",
        cancel: "Batal",
        confirmApprove: "Setujui pencairan",
        confirmReject: "Tolak pencairan",
        confirmComplete: "Tandai pencairan selesai",
        col: {
          partner: "Mitra",
          requested: "Diajukan",
          method: "Metode",
          status: "Status",
          amount: "Jumlah",
          actions: "Tindakan",
        },
        nextStep: {
          failed:
            "Transfer gagal dan saldo kredit tetap sama. Mitra dapat mengajukan permintaan baru.",
          processing:
            "Transfer sedang diproses. Hasilnya akan muncul otomatis. Tidak perlu tindakan.",
          credits:
            "Pencairan ke kredit seharusnya langsung diproses saat diminta. Jika masih tertunda, tolak permintaan agar komisi kembali tersedia dan mitra bisa mengajukan ulang.",
        },
        prepareBill: "Siapkan tagihan pemasok",
        codeReport: "Laporan kode",
      },
    },
  },

  // Payout endpoint + errors
  payout: {
    get: {
      title: "Komisi Anda",
      titleShort: "Komisi saya",
      description: "Lihat komisi rujukan dan riwayat pencairan Anda",
    },
    post: {
      title: "Ajukan pencairan",
      titleShort: "Ajukan pencairan",
      description: "Cairkan komisi rujukan Anda",
    },
    fields: {
      amountCents: {
        label: "Jumlah (kredit)",
        description: "Jumlah kredit yang akan dicairkan",
        placeholder: "Mis. 5000",
      },
      currency: {
        label: "Metode pencairan",
        description: "Pilih cara menerima komisi Anda",
      },
      walletAddress: {
        label: "Alamat dompet",
        description: "Wajib untuk pencairan dalam BTC atau USDC",
        placeholder: "Alamat dompet Anda",
      },
    },
    widget: {
      totalEarned: "Total komisi",
      available: "Tersedia",
      locked: "Tertahan",
      credits: "kredit",
      readyForPayout: "siap dicairkan",
      moreToUnlock: "lagi agar bisa dicairkan",
      pendingConfirmation: "menunggu konfirmasi",
      requestPayout: "Ajukan pencairan",
      payoutHistory: "Riwayat pencairan",
      noPayout: "Belum ada permintaan pencairan",
      howItWorksTitle: "Cara kerjanya",
      step1Title: "Buat kode rujukan",
      step1Body:
        "Buat kode tersendiri untuk tiap kelompok, seperti teman, pengikut media sosial, atau peserta kampanye.",
      step2Title: "Bagikan tautan rujukan atau tautan skill",
      step2Body:
        "Tautan rujukan memberi Anda {{directPct}} dari setiap pembayaran pengguna tersebut, selamanya. Jika orang lain membagikan skill Anda, Anda mendapat {{skillBonusPct}} dari setiap pembayaran pengguna yang datang lewat tautan mereka.",
      step3Title: "Terima komisi",
      step3Body:
        "Komisi tersedia {{holdDays}} hari setelah setiap pembayaran, saat masa pengembalian dana berakhir. Pakai sebagai kredit chat atau cairkan dalam kripto.",
      withdrawTitle: "Cairkan komisi Anda",
      withdrawDescription: "Pilih cara menggunakan komisi rujukan Anda",
      useAsCredits: "Pakai sebagai kredit chat",
      useAsCreditsDesc:
        "Langsung ubah komisi menjadi kredit untuk chat dengan AI.",
      cryptoPayout: "Cairkan dalam kripto",
      cryptoPayoutDesc:
        "Ajukan pencairan dalam BTC atau USDC ke alamat dompet Anda.",
      minimumNote:
        "Minimum pencairan: {{minPayout}}. Kami memproses pencairan kripto dalam {{cryptoPayoutHours}} jam setelah persetujuan.",
      progressLabel: "Progres menuju minimum pencairan",
      unlockedOf: "tersedia dari",
      viewHistory: "Lihat riwayat",
      historyEmpty: "Riwayat pencairan Anda akan muncul di sini",
      pendingTitle: "{{amount}} tertunda",
      pendingNote:
        "Komisi tersedia {{holdDays}} hari setelah setiap pembayaran, saat masa pengembalian dana berakhir. Jika pembayaran dikembalikan, komisinya batal.",
    },
    email: {
      user: {
        subjectCrypto: "Permintaan pencairan diterima",
        subjectCredits: "Kredit dikonversi",
        titleCrypto: "Permintaan pencairan Anda",
        titleCredits: "Kredit dikonversi",
        previewCrypto: "Permintaan pencairan Anda sedang diproses",
        previewCredits: "Komisi Anda sudah dikonversi menjadi kredit",
        bodyCrypto:
          "Kami sudah menerima permintaan pencairan Anda. Kami memproses pencairan kripto dalam {{cryptoPayoutHours}} jam setelah admin menyetujui permintaan.",
        bodyCredits:
          "Komisi rujukan Anda sudah langsung dikonversi menjadi kredit chat dan masuk ke akun Anda.",
        followUpCrypto:
          "Kami akan mengirim email lagi setelah pencairan diproses.",
        labelAmount: "Jumlah",
        labelMethod: "Metode",
        labelWallet: "Dompet",
        credits: "kredit",
      },
      admin: {
        subject: "Permintaan pencairan baru",
        title: "Permintaan pencairan baru",
        preview: "Permintaan pencairan diajukan",
        body: "Seorang pengguna mengajukan pencairan.",
        footer: "Tinjau dan proses permintaan ini di panel admin.",
        labelUser: "Pengguna",
        labelAmount: "Jumlah",
        labelCurrency: "Mata uang",
        labelWallet: "Dompet",
        credits: "kredit",
      },
    },
    errors: {
      minimumAmount: "Minimum pencairan adalah {{minPayout}}",
      walletRequired: "Pencairan kripto memerlukan alamat dompet",
      insufficientBalance: "Saldo tidak cukup untuk pencairan",
      conversionFailed:
        "Konversi gagal. Saldo komisi tetap sama. Coba lagi dalam satu menit.",
      notFound: "Permintaan pencairan tidak ditemukan",
      invalidStatus:
        "Status permintaan pencairan tidak valid untuk tindakan ini",
    },
    success: {
      creditsConverted: "Konversi ke kredit berhasil",
      payoutRequested:
        "Permintaan pencairan diajukan. Kami akan memprosesnya dalam {{hours}} jam.",
    },
  },

  // Error types
  errors: {
    validation: {
      title: "Kesalahan validasi",
      description: "Parameter kode rujukan tidak valid",
    },
    network: {
      title: "Kesalahan jaringan",
      description: "Koneksi jaringan bermasalah",
    },
    unauthorized: {
      title: "Perlu masuk",
      description: "Anda perlu masuk",
    },
    forbidden: {
      title: "Akses ditolak",
      description: "Akses ditolak",
    },
    notFound: {
      title: "Tidak ditemukan",
      description: "Kode rujukan tidak ditemukan",
    },
    not_found: "Kode rujukan tidak ditemukan",
    server: {
      title: "Kesalahan server",
      description: "Terjadi kesalahan internal pada server",
    },
    serverError: {
      title: "Kesalahan server",
      description: "Terjadi kesalahan internal pada server",
      detail: "Terjadi masalah di sistem kami: {{error}}",
    },
    unknown: {
      title: "Kesalahan tidak dikenal",
      description: "Terjadi kesalahan yang tidak diketahui",
    },
    unsavedChanges: {
      title: "Perubahan belum tersimpan",
      description: "Ada perubahan yang belum disimpan",
    },
    conflict: {
      title: "Konflik",
      description: "Kode rujukan sudah ada",
    },
    code_exists: "Kode rujukan ini sudah ada",
    code_expired: "Kode rujukan ini sudah kedaluwarsa",
    code_inactive: "Kode rujukan ini tidak aktif",
    max_uses_reached: "Kode rujukan ini sudah mencapai batas pemakaian",
    invalid_code: "Kode rujukan tidak valid",
  },

  // Success types
  success: {
    title: "Berhasil",
    description: "Operasi selesai",
    code_created: "Kode rujukan berhasil dibuat",
    code_updated: "Kode rujukan berhasil diperbarui",
    code_deactivated: "Kode rujukan berhasil dinonaktifkan",
  },

  // Enum translations
  enums: {
    sourceType: {
      subscription: "Langganan",
      creditPack: "Paket kredit",
    },
    earningStatus: {
      pending: "Tertunda",
      confirmed: "Terkonfirmasi",
      canceled: "Dibatalkan",
    },
    payoutCurrency: {
      paypal: "PayPal",
      usdc: "USDC",
      btc: "Bitcoin",
      credits: "Kredit",
    },
    payoutStatus: {
      pending: "Tertunda",
      processing: "Sedang diproses",
      completed: "Selesai",
      failed: "Gagal",
      rejected: "Ditolak",
      approved: "Disetujui",
    },
  },
};
