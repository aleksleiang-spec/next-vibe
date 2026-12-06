/**
 * English translations for credits endpoints
 */

import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Kredit",
  tags: {
    credits: "kredit",
    balance: "saldo",
  },
  repository: {
    bonusCreditsAdded: "{{amount}} kredit bonus ditambahkan",
    tts: "Teks ke suara",
    stt: "Suara ke teks",
    search: "Cari",
    sttHotkey: "Suara ke teks (pintasan)",
  },
  enums: {
    freeStatus: {
      active: "Kredit gratis aktif",
      verifyEmail: "Verifikasi email untuk mendapatkan kredit akun",
      subnetLimit: "Kredit gratis bersama",
    },
    creditType: {
      userSubscription: "Kredit langganan pengguna",
      leadFree: "Kredit paket gratis prospek",
    },
    creditFeature: {
      textToSpeech: "Teks ke suara",
      speechToText: "Suara ke teks",
      memoryWrite: "Simpan memori",
      memoryEdit: "Edit memori",
      memorySearch: "Cari memori",
      memoryEmbedding: "Embedding memori",
    },
    transactionType: {
      purchase: "Pembelian",
      subscription: "Langganan",
      usage: "Pemakaian",
      expiry: "Kedaluwarsa",
      freeTier: "Paket gratis",
      monthlyReset: "Reset bulanan",
      freeGrant: "Pemberian kredit gratis",
      freeReset: "Reset kredit gratis",
      refund: "Pengembalian dana",
      transfer: "Transfer",
      otherDevices: "Terpakai di perangkat lain",
      referralEarning: "Penghasilan rujukan",
      referralPayout: "Pencairan komisi rujukan",
    },
    grantReason: {
      giftCreator: "Hadiah atau kerja sama kreator",
      tester: "Kredit penguji",
      compensation: "Kompensasi atau pengembalian dana",
      goodwill: "Kompensasi sukarela",
      feedback: "Hadiah untuk masukan",
    },
    grantSurface: {
      web: "Aplikasi web",
      cli: "CLI",
      mcp: "MCP",
      remote: "Instans jarak jauh",
      aiTool: "Alat AI",
      cron: "Tugas terjadwal",
      other: "Lainnya",
    },
    fundingType: {
      freeAllowance: "Kuota gratis bulanan",
      freeBonus: "Bonus pendaftaran atau buletin",
      referral: "Kredit rujukan",
      purchased: "Paket yang dibeli",
      subscription: "Kredit langganan",
      adminGrant: "Pemberian kredit oleh admin",
      freeUnknown: "Gratis, jenis paket tidak tercatat",
      packUnknown: "Paket, asal tidak tercatat",
    },
    packType: {
      subscription: "Langganan",
      permanent: "Tanpa kedaluwarsa",
      bonus: "Bonus",
      earned: "Hasil komisi",
    },
  },
  historyLabels: {
    signupCarryover: "Terpakai sebagai tamu sebelum mendaftar",
    sharedLimit: "Perangkat tertaut berbagi satu kuota bulanan",
    monthly: "Kredit gratis bulanan",
    monthlyGuest: "Kredit gratis bulanan (tanpa akun)",
    monthlyAccount: "Kredit gratis bulanan (akun gratis)",
    monthlyAccountNewsletter: "Kredit gratis bulanan (akun dan buletin)",
    freeGuest: "Kredit gratis (tanpa akun)",
    accountUpgrade: "Bonus akun gratis",
    newsletterBonus: "Bonus buletin",
    otherDevices: "Terpakai di perangkat lain",
    linkedAccount: "Terpakai di akun tertaut",
  },
  expire: {
    post: {
      title: "Hapus kredit kedaluwarsa",
      titleShort: "Hapus kredit kedaluwarsa",
      description:
        "Hapus kredit langganan yang melewati tanggal kedaluwarsa. Proses berjalan otomatis setiap hari. Jika dijalankan manual, hanya kredit yang sudah jatuh tempo yang dihapus.",
      tag: "kedaluwarsa",
      container: {
        title: "Hapus kredit kedaluwarsa",
        description:
          "Hanya paket langganan yang sudah melewati tanggal kedaluwarsa yang berakhir. Paket yang dibeli dan kredit bonus tetap tersedia.",
      },
      response: {
        expiredCount: "Paket kedaluwarsa",
      },
      success: {
        title: "Kredit kedaluwarsa",
        description: "Kredit langganan yang kedaluwarsa berhasil dihapus",
      },
      errors: {
        unauthorized: {
          title: "Perlu masuk",
          description: "Anda perlu masuk",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Akses ditolak",
        },
        server: {
          title: "Kesalahan server",
          description: "Gagal menghapus kredit kedaluwarsa",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        validation: {
          title: "Kesalahan validasi",
          description: "Parameter permintaan tidak valid",
        },
      },
    },
    task: {
      description: "Hapus kredit langganan yang kedaluwarsa setiap hari",
      error: "Gagal menghapus kredit kedaluwarsa",
    },
  },
  cleanup: {
    task: {
      description: "Bersihkan dompet prospek tanpa pemilik setiap minggu",
      error: "Gagal membersihkan dompet tanpa pemilik",
    },
  },
  errors: {
    purchasedModel:
      "Model ini memerlukan kredit berbayar. Tambah kredit di {{path}} atau pilih model gratis.",
    clusterLimit:
      "Kuota gratis bersama sudah habis. Gunakan kredit berbayar atau coba lagi saat kuota diperbarui.",
    getBalanceFailed: "Gagal mengambil saldo kredit",
    getLeadBalanceFailed: "Gagal mengambil saldo kredit prospek",
    getOrCreateLeadFailed: "Gagal mengambil atau membuat prospek",
    addCreditsFailed: "Gagal menambahkan kredit",
    deductCreditsFailed: "Gagal mengurangi kredit",
    insufficientCredits:
      "Kredit tidak cukup. Anda memerlukan {{cost}} kredit untuk memakai fitur ini.",
    deductionFailed: "Gagal mengurangi {{cost}} kredit. Coba lagi.",
    getTransactionsFailed: "Gagal mengambil transaksi kredit",
    invalidIdentifier: "ID pengguna atau prospek tidak valid",
    userNotFound: "Pengguna tidak ditemukan",
    noLeadFound: "Tidak ada prospek untuk pengguna ini",
    getCreditIdentifierFailed: "Gagal mengambil ID kredit",
    noCreditSource: "Tidak ada sumber kredit yang tersedia",
    stripeCustomerFailed: "Gagal membuat pelanggan di Stripe",
    checkoutFailed: "Gagal membuat sesi pembayaran",
    mergeFailed: "Gagal menggabungkan kredit prospek",
    mergeLeadWalletsFailed:
      "Gagal menggabungkan dompet prospek ke akun pengguna",
    cleanupOrphanedFailed: "Gagal membersihkan dompet prospek tanpa pemilik",
    monthlyResetFailed: "Gagal mereset kredit bulanan",
    noLeadsToMerge: "Tidak ada prospek untuk digabungkan",
    oldestLeadNotFound: "Prospek terlama di grup tidak ditemukan",
    transactionFailed: "Gagal membuat catatan transaksi",
    not_implemented_on_native:
      "{{method}} belum tersedia di aplikasi native. Gunakan versi web untuk operasi ini.",
    expireCreditsFailed: "Gagal menghapus kredit kedaluwarsa",
    invalidAmount: "Jumlah kredit harus berupa angka positif",
    walletNotFound: "Dompet tidak ditemukan",
    walletCreationFailed: "Gagal membuat dompet",
    addEarnedCreditsFailed: "Gagal menambahkan kredit hasil komisi",
    getEarnedBalanceFailed: "Gagal mengambil saldo kredit hasil komisi",
    insufficientEarnedCredits:
      "Kredit hasil komisi tidak cukup untuk operasi ini",
    deductEarnedCreditsFailed: "Gagal mengurangi kredit hasil komisi",
    getReferralTransactionsFailed: "Gagal mengambil transaksi rujukan",
  },
  get: {
    title: "Ambil saldo kredit",
    titleShort: "Saldo",
    description: "Ambil saldo kredit pengguna saat ini beserta rinciannya",
    response: {
      title: "Saldo kredit",
      description: "Saldo kredit Anda saat ini beserta rinciannya",
    },
    balance: {
      subscribe: "Lihat paket",
      freePlanHint:
        "{{count}} kredit gratis per bulan, atau {{max}} jika berlangganan buletin. Paket mulai dari {{planPrice}} untuk {{subCredits}} kredit per bulan.",
      lowBalance: {
        title: "Tersisa {{count}} kredit",
        emptyTitle: "Kredit Anda habis",
        hint: "Isi ulang di bawah: {{packCredits}} kredit seharga {{packPrice}}, tanpa kedaluwarsa.",
        hintPlans:
          "Pilih paket di bawah. Kredit langsung masuk setelah pembayaran.",
        offersHint:
          "Isi ulang kredit dan lanjutkan dalam hitungan detik. Kredit dari paket isi ulang tidak kedaluwarsa.",
        offersHintPlans: "Pilih paket dan lanjutkan dalam hitungan detik.",
      },
      packNudge: {
        title: "Saldo menipis: tersisa {{count}} kredit",
        description:
          "Tambahkan paket sekali beli berisi {{packCredits}} kredit permanen seharga {{packPrice}}. Tidak kedaluwarsa dan tanpa pembelian otomatis.",
        buyTabDescription:
          "Tambahkan paket sekali beli di bawah: {{packCredits}} kredit permanen seharga {{packPrice}}. Tidak kedaluwarsa dan tanpa pembelian otomatis.",
      },
      freePlan: "Anda memakai paket gratis",
      guestPlan: "Saldo tamu",
      signUp: "Buat akun gratis",
      loadFailed: "Gagal memuat saldo.",
      retry: "Coba lagi",
      title: "Kredit Anda",
      adminTitle: "Batas pengeluaran",
      description: "Satu saldo untuk semua {{modelCount}} model.",
      adminDescription:
        "Kredit membatasi pengeluaran. Atur jatah penggunaan AI bagi semua pengguna.",
      credit: "{{count}} kredit",
      credits: "{{count}} kredit",
      expiring: {
        title: "Kredit dengan masa berlaku",
        description: "Kredit langganan terisi kembali setiap siklus tagihan",
        adminDescription: "Kredit dengan masa berlaku sesuai siklus langganan",
      },
      permanent: {
        title: "Kredit tanpa kedaluwarsa",
        description: "Kredit ini milik Anda dan tidak kedaluwarsa",
        adminDescription: "Kredit tetap berlaku tanpa batas waktu",
      },
      free: {
        title: "Kredit gratis",
        description:
          "{{count}} gratis per bulan, atau {{max}} jika berlangganan buletin",
        descriptionGuest:
          "{{guest}} gratis per bulan. Buat akun untuk mendapat {{signedIn}} kredit, atau {{max}} jika berlangganan buletin.",
        adminDescription:
          "Kuota gratis bulanan per kelompok (dipakai bersama lintas perangkat): {{guest}} untuk tamu, {{signedIn}} dengan akun, {{max}} dengan akun dan buletin",
      },
      earned: {
        title: "Kredit hasil komisi",
        description: "Kredit dari rujukan. Klik untuk mengundang teman",
      },
      spending: {
        title: "Kredit hasil komisi Anda",
        adminDescription:
          "Penghasilan rujukan pribadi Anda, di luar saldo instans",
      },
    },
    total: {
      content: "Total kredit",
    },
    expiring: {
      content: "Kredit dengan masa berlaku (langganan)",
    },
    permanent: {
      content: "Kredit tanpa kedaluwarsa (paket isi ulang)",
    },
    free: {
      content: "Kredit paket gratis",
    },
    earned: {
      content: "Kredit hasil komisi (rujukan)",
    },
    expiresAt: {
      content: "Tanggal kedaluwarsa",
    },
    capacity: {
      content: "Kapasitas total",
    },
    freeStatus: {
      content: "Status kredit gratis",
      subnetLimit:
        "Kuota ini dipakai bersama akun atau kunjungan terkait. Kredit berbayar tetap di akun Anda.",
    },
    success: {
      title: "Saldo tersedia",
      description: "Saldo kredit berhasil diambil",
    },
    errors: {
      validation: {
        title: "Kesalahan validasi",
        description: "Parameter permintaan tidak valid",
      },
      network: {
        title: "Kesalahan jaringan",
        description: "Koneksi jaringan gagal",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Masuk untuk melihat saldo kredit Anda",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda tidak memiliki izin untuk mengakses resource ini",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Resource tidak ditemukan",
      },
      server: {
        title: "Kesalahan server",
        description: "Gagal mengambil saldo kredit",
      },
      unknown: {
        title: "Kesalahan tidak dikenal",
        description: "Terjadi kesalahan tak terduga",
      },
      noActiveSubscription: {
        title: "Perlu langganan aktif",
        description: "Aktifkan langganan untuk membeli paket kredit",
      },
      unsavedChanges: {
        title: "Perubahan belum tersimpan",
        description: "Ada perubahan yang belum disimpan",
      },
      conflict: {
        title: "Konflik",
        description: "Terjadi konflik resource",
      },
      no_active_subscription: {
        title: "Perlu langganan aktif",
        description: "Aktifkan langganan untuk membeli paket kredit",
      },
    },
  },
  history: {
    get: {
      packId: "Paket kredit",
      showFilters: "Tampilkan filter",
      hideFilters: "Sembunyikan filter",
      guestGrantsHidden: "Pemberian kredit gratis untuk tamu disembunyikan",
      recent: "Aktivitas terkini",
      payment: "Pembayaran",
      recentTitle: "Aktivitas buku besar terbaru",
      guestDevice: "Perangkat tamu",
      kindAccount: "Akun",
      kindLead: "Prospek tanpa akun",
      openPayment: "Buka pembayaran",
      grantedBy: "{{actor}} memberikan kredit melalui {{surface}}",
      grantedByRemote:
        "{{actor}} memberikan kredit melalui {{surface}} dari {{instance}}",
      grantedByUnknown: "akun tidak dikenal",
      currentBalance: "Saldo saat ini",
      currentBalanceHint: "{{paid}} dari paket · {{free}} gratis",
      showingRange: "Menampilkan {{from}} sampai {{to}} dari {{total}}",
      from: "Dari",
      to: "Sampai",
      totals: "Total",
      allTypes: "Semua jenis",
      filteredBy: "Filter aktif",
      clearFilters: "Hapus semua",
      removeFilter: "Hapus filter",
      spent: "Kredit keluar",
      granted: "Kredit masuk",
      entries: "Entri",
      periodHint: "Dalam periode pilihan",
      emptyFiltered: "Tidak ada entri yang cocok dengan filter ini.",
      typeFilter: {
        label: "Jenis",
      },
      target: {
        label: "Pelanggan",
        description: "Email akun, ID pengguna, atau ID prospek",
        placeholder: "customer@example.com atau ID",
      },
      resolvedTarget: "Buku besar untuk",
      detail: "Model atau fitur",
      targetNotFound:
        "Tidak ada akun atau prospek yang cocok dengan {{target}}.",
      lookupTitle: "Buku besar pelanggan",
      lookupHint:
        "Cari akun atau prospek lewat email, ID pengguna, atau ID prospek untuk melihat semua kredit masuk dan keluar.",
      openLedger: "Buka buku besar",
      changeTarget: "Cari yang lain",
      colDate: "Tanggal",
      colType: "Jenis",
      colDetail: "Model atau fitur",
      colAmount: "Jumlah",
      colBalance: "Saldo setelah transaksi",
      showing: "Buku besar {{who}}",
      bonusGrant: "Pemberian kredit bonus",
      relatedRecords: "Catatan terkait",
      account: "Pelanggan",
      lead: "Prospek",
      openAccount: "Buka pelanggan",
      openLead: "Buka prospek",
      openPayouts: "Lihat pencairan komisi mitra",
      loading: "Memuat riwayat kredit…",
      delta: "{{amount}} kredit",
      entryBalance: "Saldo setelah transaksi: {{count}} kredit",
      emptyHint: "Semua kredit masuk dan keluar tercatat di sini.",
      title: "Ambil riwayat kredit",
      titleShort: "Riwayat kredit",
      description: "Ambil riwayat transaksi kredit per halaman",
      container: {
        title: "Riwayat kredit",
        description: "Lihat riwayat transaksi kredit Anda",
      },
      emptyState: "Belum ada transaksi",
      balance: "Saldo setelah transaksi: {{count}}",
      limit: {
        label: "Batas",
        description: "Jumlah maksimum transaksi yang diambil (1-100)",
      },
      offset: {
        label: "Offset",
        description:
          "Jumlah transaksi yang dilewati saat membagi hasil per halaman",
      },
      targetUserId: {
        label: "ID pengguna tujuan",
      },
      targetLeadId: {
        label: "ID prospek tujuan",
      },
      id: "ID transaksi",
      amount: "Jumlah",
      type: "Jenis",
      modelId: "Model",
      messageId: "ID pesan",
      createdAt: "Tanggal",
      transactions: {
        title: "Transaksi",
        description: "Daftar transaksi kredit",
      },
      paginationInfo: {
        total: "Total transaksi",
        totalPages: "Total halaman",
      },
      totalCount: {
        content: "Jumlah total",
      },
      transaction: {
        id: {
          content: "ID transaksi",
        },
        amount: {
          content: "Jumlah",
        },
        balanceAfter: {
          content: "Saldo setelah transaksi",
        },
        type: {
          content: "Jenis",
        },
        modelId: {
          content: "Model",
        },
        messageId: {
          content: "ID pesan",
        },
        createdAt: {
          content: "Tanggal",
        },
      },
      success: {
        title: "Riwayat tersedia",
        description: "Riwayat kredit berhasil diambil",
      },
      errors: {
        validation: {
          title: "Kesalahan validasi",
          description: "Parameter permintaan tidak valid",
        },
        network: {
          title: "Kesalahan jaringan",
          description: "Koneksi jaringan gagal",
        },
        unauthorized: {
          title: "Perlu masuk",
          description: "Masuk untuk melihat riwayat kredit Anda",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki izin untuk mengakses resource ini",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Resource tidak ditemukan",
        },
        server: {
          title: "Kesalahan server",
          description: "Gagal mengambil riwayat kredit",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        unsavedChanges: {
          title: "Perubahan belum tersimpan",
          description: "Ada perubahan yang belum disimpan",
        },
        conflict: {
          title: "Konflik",
          description: "Terjadi konflik resource",
        },
      },
    },
  },
  purchase: {
    post: {
      title: "Beli kredit",
      description: "Buat sesi pembayaran Stripe untuk membeli paket kredit",
      container: {
        title: "Beli kredit",
        description: "Beli paket kredit untuk memakai fitur AI",
      },
      quantity: {
        label: "Jumlah paket",
        description: "Jumlah paket kredit yang akan dibeli (1-10)",
        placeholder: "Masukkan jumlah paket (1-10)",
      },
      provider: {
        label: "Penyedia pembayaran",
        description: "Pilih cara pembayaran",
        placeholder: "Pilih penyedia pembayaran",
      },
      checkoutUrl: {
        content: "URL pembayaran",
      },
      sessionId: {
        content: "ID sesi",
      },
      totalAmount: {
        content: "Jumlah total (sen)",
      },
      totalCredits: {
        content: "Total kredit",
      },
      success: {
        title: "Sesi pembayaran dibuat",
        description: "Sesi pembayaran Stripe berhasil dibuat",
      },
      errors: {
        validation: {
          title: "Kesalahan validasi",
          description: "Jumlah paket tidak valid",
        },
        network: {
          title: "Kesalahan jaringan",
          description: "Koneksi jaringan gagal",
        },
        unauthorized: {
          title: "Perlu masuk",
          description: "Masuk untuk membeli kredit",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki izin untuk membeli kredit",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Resource tidak ditemukan",
        },
        server: {
          title: "Kesalahan server",
          description: "Gagal membuat sesi pembayaran",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        unsavedChanges: {
          title: "Perubahan belum tersimpan",
          description: "Ada perubahan yang belum disimpan",
        },
        conflict: {
          title: "Konflik",
          description: "Terjadi konflik resource",
        },
        noActiveSubscription: {
          title: "Perlu langganan aktif",
          description: "Aktifkan langganan untuk membeli paket kredit",
        },
      },
    },
  },
  adminAdd: {
    recipient: {
      details: "Detail penerima",
      lookup: "Email atau ID akun",
      lookupDescription: "Masukkan email akun atau ID pengguna yang tepat.",
      renewsOn: "Diperpanjang {{date}}",
      endsOn: "Berakhir {{date}}",
      packBalance: "Kredit dari paket",
      freeBalance: "Kredit gratis",
      balanceSplit: "{{total}} total · {{paid}} dari paket · {{free}} gratis",
      stepHint:
        "Langkah 1: pastikan penerima kredit. Langkah 2: tentukan jumlah kredit.",
      verified: "Penerima terverifikasi",
      kind: "Jenis penerima",
      kindAccount: "Akun · perangkat tertaut: {{count}}",
      subscription: "Langganan",
      noSubscription: "Tanpa langganan",
      linkedDevices: "Perangkat tertaut",
      recentGrants: "Pemberian bonus terbaru",
      noGrants: "Belum ada pemberian bonus",
      grantLine: "{{count}} kredit pada {{date}}",
      nextStep: "Berikutnya: berikan kredit ke akun ini",
      grant: "Berikan kredit",
      openLedger: "Buka buku besar",
      name: "Nama",
      balance: "Saldo saat ini",
      joinedAt: "Bergabung",
      noName: "Nama belum diatur",
      credits: "{{count}} kredit",
      balanceLine: "Saldo {{count}} kredit",
      joinedLine: "Bergabung {{date}}",
      title: "Verifikasi penerima kredit",
      description: "Temukan akun yang berhak menerima kredit bonus.",
      accountId: "ID akun",
      email: "Email penerima",
      noLinkedDevice: "Akun ini tidak memiliki perangkat tertaut.",
      loadFailed: "Gagal memverifikasi penerima.",
      loading: "Memverifikasi penerima…",
      retry: "Coba lagi",
      openAccount: "Buka pelanggan",
      change: "Pilih penerima lain",
      verify: "Verifikasi",
    },
    post: {
      stepTwo: "Langkah 2 dari 2: jumlah",
      testerPreset: "Gunakan {{amount}} kredit",
      preview: "Saldo {{before}} → {{after}} (+{{amount}})",
      title: "Tambah kredit",
      titleShort: "Tambah kredit",
      description: "Tambahkan paket kredit ke akun pengguna (khusus admin)",
      tag: "admin",
      container: {
        title: "Berikan kredit bonus",
        description:
          "Pilih penerima dan masukkan jumlah kredit yang akan ditambahkan ke dompetnya.",
        selfTitle: "Tambah kredit ke akun Anda",
        selfDescription: "Berikan kredit bonus ke akun sendiri",
      },
      targetUserId: {
        label: "Penerima",
        description: "Pilih pelanggan dari direktori akun.",
      },
      amount: {
        label: "Jumlah kredit",
        description: "Masukkan minimal 1 kredit. Gunakan bilangan bulat.",
        placeholder: "Mis. 25",
      },
      reason: {
        label: "Alasan",
        description:
          "Alasan pemberian kredit. Laporan memakai alasan ini untuk membedakan pengembalian dana dan kompensasi dari hadiah.",
      },
      packType: {
        label: "Jenis paket",
        description: "Jenis paket kredit yang akan ditambahkan",
      },
      response: {
        message: {
          content: "Hasil",
        },
      },
      backButton: {
        label: "Kembali",
      },
      submitButton: {
        label: "Berikan kredit bonus",
        loadingText: "Memberikan kredit…",
      },
      success: {
        title: "Kredit ditambahkan",
        description: "Kredit sudah masuk ke akun pengguna",
      },
      errors: {
        validation: {
          title: "Periksa formulir",
          description: "Parameter permintaan tidak valid",
        },
        network: {
          title: "Kesalahan jaringan",
          description: "Koneksi jaringan gagal",
        },
        unauthorized: {
          title: "Perlu masuk",
          description: "Anda perlu masuk",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Perlu akses admin",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Pengguna tidak ditemukan",
        },
        server: {
          title: "Kesalahan server",
          description: "Gagal menambahkan kredit",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        unsavedChanges: {
          title: "Perubahan belum tersimpan",
          description: "Ada perubahan yang belum disimpan",
        },
        conflict: {
          title: "Konflik",
          description: "Terjadi konflik resource",
        },
      },
    },
  },
  email: {
    creditPack: {
      user: {
        subject: "Paket kredit {{appName}} Anda siap",
        title: "Kredit sudah masuk ke akun Anda",
        previewText: "{{credits}} kredit sudah masuk ke akun Anda",
        greeting: "Halo {{privateName}},",
        body: "Pembelian paket kredit berhasil. {{credits}} kredit tanpa kedaluwarsa sudah masuk ke akun Anda dan siap dipakai.",
        cta: "Gunakan kredit",
        signoff: "Terima kasih atas pembelian Anda!\n\nTim {{appName}}",
      },
      admin: {
        labelUser: "Pengguna",
        labelCredits: "Kredit",
        offer: "{{credits}} kredit",
      },
    },
  },
};
