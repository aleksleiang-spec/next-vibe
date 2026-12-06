import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  // Import checkout translations
  checkout: {
    // Main checkout titles and descriptions
    title: "Buat sesi pembayaran langganan",
    description: "Buat sesi pembayaran langganan melalui Stripe",
    category: "Langganan",

    // Tags
    tags: {
      subscription: "langganan",
      checkout: "pembayaran",
      stripe: "stripe",
    },

    // Form configuration
    form: {
      title: "Pengaturan pembayaran",
      description: "Atur parameter sesi pembayaran",
      fields: {
        planId: {
          label: "Paket langganan",
          description: "Pilih paket langganan",
          placeholder: "Pilih paket",
        },
        billingInterval: {
          label: "Periode tagihan",
          description: "Pilih frekuensi penagihan",
          placeholder: "Pilih periode tagihan",
        },
        provider: {
          label: "Penyedia pembayaran",
          description: "Pilih cara bayar",
          placeholder: "Pilih penyedia pembayaran",
        },
        metadata: {
          label: "Metadata",
          description: "Metadata tambahan untuk sesi pembayaran",
          placeholder: "Masukkan metadata dalam format JSON",
        },
      },
    },

    // Response fields
    response: {
      success: "Sesi pembayaran sudah dibuat",
      sessionId: "ID sesi Stripe",
      checkoutUrl: "URL pembayaran",
      message: "Pesan status",
    },

    // Error types
    errors: {
      validation: {
        title: "Kesalahan validasi",
        description: "Parameter permintaan tidak valid",
      },
      network: {
        title: "Gangguan jaringan",
        description: "Terjadi gangguan koneksi jaringan",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Autentikasi diperlukan",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Akses ditolak",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Sumber daya tidak ditemukan",
      },
      serverError: {
        title: "Kesalahan server",
        description: "Terjadi kesalahan internal server",
      },
      unknown: {
        title: "Kesalahan tak dikenal",
        description: "Terjadi kesalahan yang tidak diketahui",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Masih ada perubahan yang belum disimpan",
      },
      conflict: {
        title: "Konflik",
        description: "Terjadi konflik data",
      },
    },

    // Success types
    success: {
      title: "Berhasil",
      description: "Sesi pembayaran sudah dibuat",
    },

    // POST endpoint specific translations
    post: {
      title: "Buat sesi pembayaran",
      description: "Buat sesi pembayaran baru untuk langganan",
      form: {
        title: "Pengaturan sesi pembayaran",
        description: "Atur parameter sesi pembayaran",
      },
      response: {
        title: "Respons pembayaran",
        description: "Data respons sesi pembayaran",
      },
      errors: {
        alreadySubscribed: {
          title: "Sudah berlangganan",
          description: "Anda sudah punya langganan aktif",
        },
        validation: {
          title: "Kesalahan validasi",
          description: "Parameter pembayaran tidak valid",
          reason: {
            enterpriseCustomPricing: "Paket ENTERPRISE memerlukan harga khusus",
          },
        },
        network: {
          title: "Gangguan jaringan",
          description: "Terjadi gangguan koneksi jaringan",
        },
        unauthorized: {
          title: "Perlu masuk",
          description: "Autentikasi diperlukan",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Akses ditolak",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Sesi pembayaran tidak ditemukan",
        },
        server: {
          title: "Kesalahan server",
          description: "Terjadi kesalahan internal server",
        },
        unknown: {
          title: "Kesalahan tak dikenal",
          description: "Terjadi kesalahan yang tidak diketahui",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
        conflict: {
          title: "Konflik",
          description: "Terjadi konflik data",
        },
      },
      success: {
        title: "Berhasil",
        description: "Sesi pembayaran sudah dibuat",
      },
    },

    // General error message
    error: "Terjadi kesalahan saat pembayaran",

    // Subscription plan labels
    plans: {
      starter: {
        title: "Starter",
      },
    },

    // Billing interval labels
    billing: {
      monthly: "Bulanan",
      yearly: "Tahunan",
    },
  },

  // Main subscription domain
  category: "Penagihan",

  // Tags
  tags: {
    subscription: "langganan",
    billing: "penagihan",
    get: "ambil",
    create: "buat",
    update: "perbarui",
    cancel: "batalkan",
  },

  // Subscription plans
  plans: {
    starter: {
      title: "Paket Starter",
    },
    professional: {
      title: "Paket Professional",
    },
    premium: {
      title: "Paket Premium",
    },
    enterprise: {
      title: "Paket Enterprise",
    },
  },

  // Billing intervals
  billing: {
    monthly: "Bulanan",
    yearly: "Tahunan",
  },

  // GET endpoint
  get: {
    title: "Ambil detail langganan",
    titleShort: "Langganan saya",
    description: "Ambil detail langganan saat ini",
    form: {
      title: "Detail langganan",
      description: "Lihat informasi langganan saat ini",
    },
  },

  // POST endpoint
  post: {
    title: "Buat langganan",
    titleShort: "Buat sesi",
    description: "Buat langganan baru",
    form: {
      title: "Pembuatan langganan",
      description: "Buat langganan baru dengan paket yang dipilih",
    },
    errors: {
      validation: {
        title: "Isian tidak valid",
        description: "Periksa detail langganan, lalu coba lagi",
      },
      network: {
        title: "Gangguan koneksi",
        description: "Tidak dapat terhubung. Periksa koneksi internet Anda.",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Masuk untuk membuat langganan",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda tidak punya izin untuk membuat langganan",
      },
      notFound: {
        title: "Paket tidak ditemukan",
        description: "Paket langganan pilihan Anda tidak ditemukan",
      },
      server: {
        title: "Terjadi kesalahan",
        description: "Langganan gagal dibuat. Coba lagi.",
      },
      unknown: {
        title: "Kesalahan tak terduga",
        description: "Terjadi kesalahan yang tidak terduga. Coba lagi.",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Masih ada perubahan yang belum disimpan",
      },
      conflict: {
        title: "Langganan sudah ada",
        description: "Anda sudah punya langganan aktif",
      },
    },
    success: {
      title: "Langganan sudah dibuat",
      description: "Langganan Anda sudah aktif",
    },
  },

  // PUT endpoint
  put: {
    title: "Perbarui langganan",
    titleShort: "Perbarui langganan",
    description: "Perbarui langganan yang sudah ada",
    form: {
      title: "Pembaruan langganan",
      description: "Ubah paket langganan atau periode tagihan",
    },
    errors: {
      validation: {
        title: "Pembaruan tidak valid",
        description: "Periksa perubahan, lalu coba lagi",
      },
      network: {
        title: "Gangguan koneksi",
        description: "Perubahan gagal disimpan. Coba lagi.",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Masuk untuk memperbarui langganan",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda tidak punya izin untuk memperbarui langganan ini",
      },
      notFound: {
        title: "Langganan tidak ditemukan",
        description: "Langganan yang ingin diperbarui tidak ditemukan",
      },
      server: {
        title: "Gagal memperbarui",
        description: "Perubahan gagal disimpan. Coba lagi.",
      },
      unknown: {
        title: "Kesalahan tak terduga",
        description: "Terjadi kesalahan yang tidak terduga. Coba lagi.",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Masih ada perubahan yang belum disimpan",
      },
      conflict: {
        title: "Konflik pembaruan",
        description:
          "Langganan Anda sudah berubah. Muat ulang, lalu coba lagi.",
      },
    },
    submit: {
      label: "Perbarui langganan",
      loading: "Memperbarui…",
    },
    success: {
      title: "Langganan sudah diperbarui",
      description: "Langganan Anda sudah diperbarui",
    },
  },

  // DELETE endpoint
  delete: {
    title: "Batalkan langganan",
    titleShort: "Batalkan langganan",
    description: "Batalkan langganan Anda",
    warning:
      "Jika dibatalkan, akses langganan berakhir pada akhir periode tagihan.",
    form: {
      title: "Pembatalan langganan",
      description:
        "Batalkan langganan dan sesuaikan opsi pembatalan bila perlu",
    },
    errors: {
      validation: {
        title: "Permintaan tidak valid",
        description: "Periksa detail pembatalan, lalu coba lagi",
      },
      network: {
        title: "Gangguan koneksi",
        description: "Pembatalan gagal diproses. Coba lagi.",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Masuk untuk membatalkan langganan",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda tidak punya izin untuk membatalkan langganan ini",
      },
      notFound: {
        title: "Langganan tidak ditemukan",
        description: "Langganan yang ingin dibatalkan tidak ditemukan",
      },
      server: {
        title: "Pembatalan gagal",
        description: "Langganan gagal dibatalkan. Coba lagi.",
      },
      unknown: {
        title: "Kesalahan tak terduga",
        description: "Terjadi kesalahan yang tidak terduga. Coba lagi.",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Masih ada perubahan yang belum disimpan",
      },
      conflict: {
        title: "Konflik pembatalan",
        description:
          "Status langganan sudah berubah. Muat ulang, lalu coba lagi.",
      },
    },
    submit: {
      label: "Batalkan langganan",
      loading: "Membatalkan…",
    },
    success: {
      title: "Langganan sudah dibatalkan",
      description: "Langganan Anda sudah dibatalkan",
    },
  },

  // Form fields
  form: {
    fields: {
      planId: {
        label: "Paket langganan",
        description: "Pilih paket langganan Anda",
        placeholder: "Pilih paket",
      },
      billingInterval: {
        label: "Periode tagihan",
        description: "Pilih frekuensi penagihan",
        placeholder: "Pilih periode tagihan",
      },
      provider: {
        label: "Penyedia pembayaran",
        description: "Pilih penyedia pembayaran",
      },
      catalogProductId: {
        label: "Produk katalog",
        description: "Tautkan produk dari katalog ke langganan ini",
      },
      cancelAtPeriodEnd: {
        label: "Batalkan di akhir periode",
        description: "Batalkan langganan pada akhir periode ini",
      },
      reason: {
        label: "Kenapa ingin berhenti berlangganan?",
        description: "Opsional. Pilih alasan yang paling sesuai.",
        placeholder: "Pilih alasan",
      },
      comment: {
        label: "Apa yang perlu kami perbaiki?",
        description: "Opsional. Masukan Anda langsung sampai ke tim kami.",
        placeholder: "Apa yang bisa membuat Anda tetap berlangganan?",
      },
    },
  },

  // Response fields
  response: {
    checkoutUrl: "URL pembayaran",
    sessionId: "ID sesi",
    hasSubscription: "Punya langganan",
    id: "ID langganan",
    userId: "ID pengguna",
    status: "Status langganan",
    planId: "ID paket",
    billingInterval: "Periode tagihan",
    currentPeriodStart: "Awal periode ini",
    currentPeriodEnd: "Akhir periode ini",
    cancelAtPeriodEnd: "Batalkan di akhir periode",
    cancelAt: "Jadwal pembatalan",
    canceledAt: "Waktu pembatalan",
    endedAt: "Waktu berakhir",
    gracePeriodEndsAt: "Akhir masa tenggang",
    retryPaymentUrl: "URL untuk mencoba bayar lagi",
    cardCountry: "Negara penerbit kartu",
    recentCardAuthFailure: "Gagal autentikasi kartu baru-baru ini",
    checkoutProviders: "Metode pembayaran yang tersedia",
    nowPaymentsAcceptsCards: "Pembayaran kripto menerima kartu",
    cryptoMinUsd: "Minimum pembayaran kripto (USD)",
    unpaidCheckout: "Pembayaran belum selesai",
    trialStart: "Tanggal mulai uji coba",
    trialEnd: "Tanggal akhir uji coba",
    success: "Operasi berhasil",
    message: "Pesan status",
    subscriptionId: "ID langganan",
    stripeCustomerId: "ID pelanggan Stripe",
    updatedFields: "Kolom yang diperbarui",
    endsAt: "Berakhir pada",
    createdAt: "Waktu pembuatan",
    updatedAt: "Terakhir diperbarui",
    provider: "Penyedia pembayaran",
    providerSubscriptionId: "ID langganan dari penyedia",
  },

  // Error types
  errors: {
    tierChange: {
      notActive: "Paket Anda tidak aktif. Mulai paket baru.",
      cryptoNotSupported:
        "Paket kripto tidak bisa diganti di tengah periode. Pilih paket baru setelah paket ini berakhir.",
      paymentRequired:
        "Bank Anda meminta konfirmasi untuk kenaikan paket. Buka tagihan untuk menyelesaikannya: {{url}}",
      failed: "Gagal mengganti paket: {{error}}",
      upgraded:
        "Paket naik ke {{plan}}. Anda mendapat tambahan {{credits}} kredit untuk periode ini.",
      changed: "Paket beralih ke {{plan}}.",
      downgraded:
        "Anda akan beralih ke {{plan}} saat perpanjangan berikutnya. Kredit saat ini tetap bisa dipakai hingga saat itu.",
      unchanged: "Anda sudah memakai paket ini.",
    },
    validation: {
      title: "Kesalahan validasi",
      description: "Parameter langganan tidak valid",
    },
    network: {
      title: "Gangguan jaringan",
      description: "Terjadi gangguan koneksi jaringan",
    },
    unauthorized: {
      title: "Perlu masuk",
      description: "Autentikasi diperlukan",
    },
    forbidden: {
      title: "Akses ditolak",
      description: "Akses ditolak",
    },
    notFound: {
      title: "Tidak ditemukan",
      description: "Langganan tidak ditemukan",
    },
    not_found: "Langganan tidak ditemukan",
    not_found_description: "Langganan yang diminta tidak ditemukan",
    server: {
      title: "Kesalahan server",
      description: "Terjadi kesalahan internal server",
    },
    serverError: {
      title: "Kesalahan server",
      description: "Terjadi kesalahan internal server",
    },
    unknown: {
      title: "Kesalahan tak dikenal",
      description: "Terjadi kesalahan yang tidak diketahui",
    },
    unsavedChanges: {
      title: "Perubahan belum disimpan",
      description: "Masih ada perubahan yang belum disimpan",
    },
    use_checkout_flow: "Selesaikan pembayaran untuk membeli langganan",
    use_checkout_flow_description:
      "Langganan tidak bisa dibuat langsung. Gunakan alur pembayaran.",
    conflict: {
      title: "Konflik",
      description: "Terjadi konflik data",
    },
    sync_failed: "Gagal menyinkronkan langganan dengan basis data",
    database_error: "Terjadi kesalahan basis data: {{error}}",
    create_crashed: "Gagal membuat langganan",
    cancel_failed: "Gagal membatalkan langganan: {{error}}",
    user_not_found: "Pengguna tidak ditemukan",
    stripe_customer_creation_failed: "Gagal membuat pelanggan di Stripe",
    not_implemented_on_native:
      "{{method}} belum tersedia di aplikasi. Gunakan versi web untuk tindakan ini.",
    no_provider_id: "ID penyedia pembayaran tidak ditemukan",
  },

  sync: {
    failed: "Gagal menyinkronkan langganan: {{error}}",
    stripe_error: "Gagal menyinkronkan dengan Stripe: {{error}}",
    success: "Langganan sudah disinkronkan",
  },

  // Cancel operation
  cancel: {
    success: "Langganan sudah dibatalkan",
  },

  // Success types
  success: {
    title: "Berhasil",
    description: "Operasi selesai",
  },

  // Status translations
  status: {
    incomplete: "Belum selesai",
    incomplete_expired: "Belum selesai dan sudah kedaluwarsa",
    trialing: "Dalam masa uji coba",
    active: "Aktif",
    pastDue: "Lewat jatuh tempo",
    canceled: "Dibatalkan",
    unpaid: "Belum dibayar",
    paused: "Dijeda",
  },

  // Email translations
  email: {
    success: {
      headline: "Langganan aktif. Bebas mengobrol tanpa sensor.",
      subject: "Langganan {{appName}} Anda sudah aktif",
      previewText:
        "{{privateName}}, langganan sudah aktif. {{subscriptionCredits}} kredit per bulan, {{modelCount}} model, tanpa batasan.",
      activeBadge: "Aktif",
      greeting: "Halo, {{privateName}}!",
      intro:
        "Langganan {{appName}} Anda sudah aktif. Pakai {{subscriptionCredits}} kredit tiap bulan untuk semua model, termasuk model tanpa sensor. Tak ada batas harian dan Anda tak perlu menjelaskan pilihan.",
      models: {
        title: "{{modelCount}} model dalam 3 kategori",
        mainstream: "Arus utama",
        open: "Sumber terbuka",
        uncensored: "Tanpa sensor",
      },
      included: {
        title: "Yang Anda dapat tiap bulan",
        credits:
          "{{subscriptionCredits}} kredit per bulan (otomatis diperbarui)",
        models: "Akses ke semua {{modelCount}} model AI",
        nolimits: "Tanpa batas harian. Pakai kredit kapan saja.",
        uncensored: "Model tanpa sensor yang tidak menolak permintaan",
        packs: "Bisa beli paket kredit tambahan yang berlaku selamanya",
        cancel: "Batalkan kapan saja tanpa perlu memberi alasan",
      },
      cta: "Mulai mengobrol",
      packs: {
        title: "Butuh tambahan kredit?",
        description:
          "Kredit hampir habis sebelum paket diperpanjang? Isi ulang kapan saja dengan {{packCredits}} kredit seharga {{packPrice}}. Kredit tambahan tidak kedaluwarsa dan berlaku di luar jatah bulanan Anda.",
        cta: "Beli paket kredit",
      },
      manage: "Kelola atau batalkan langganan kapan saja lewat",
      manageLink: "pengaturan akun Anda",
      signoff: "Selamat mengobrol!\nTim {{appName}}",
    },
  },

  // Email template metadata (for preview registry)
  emailTemplates: {
    success: {
      name: "Email konfirmasi langganan",
      description: "Email konfirmasi saat pengguna mengaktifkan langganan",
      category: "langganan",
      preview: {
        privateName: {
          label: "Nama pengguna",
          description: "Nama yang ditampilkan untuk pengguna",
        },
        userId: {
          label: "ID pengguna",
          description: "ID unik pengguna",
        },
        leadId: {
          label: "ID prospek",
          description: "ID prospek yang terkait",
        },
        planName: {
          label: "Nama paket",
          description: "Nama paket langganan",
        },
      },
    },
  },

  // Widget-specific keys (cancel confirmation dialog, etc.)
  widget: {
    back: "Kembali",
    confirm: {
      title: "Batalkan langganan?",
      description:
        "Akses Anda berakhir di akhir periode tagihan. Pembatalan ini tidak dapat ditarik kembali.",
      cancel: "Tetap berlangganan",
      proceed: "Ya, batalkan",
    },
  },

  // Widget display keys
  title: "Langganan Anda",
  description: "Kelola langganan dan tagihan Anda",
  notAvailable: "Tidak tersedia",
  canceledOn: "Dibatalkan pada",
  endedOn: "Berakhir pada",
  billingInterval: "Periode tagihan",
  currentPeriodStart: "Awal periode ini",
  endsOn: "Berakhir pada",
  nextBillingDate: "Tanggal tagihan berikutnya",
  cancellation: {
    title: "Pembatalan langganan terjadwal",
    description:
      "Langganan Anda akan dibatalkan pada {{date}}. Akses tetap tersedia hingga tanggal tersebut.",
  },
  canceled: {
    title: "Langganan berakhir",
    description:
      "Langganan Anda sudah berakhir. Perpanjang untuk memakai semua fitur lagi.",
  },
  pastDue: {
    renewalPaused: "Langganan lewat kartu gagal diperpanjang",
    title: "Pembayaran terakhir gagal",
    description:
      "Paket Anda tetap aktif hingga {{date}}. Sampai saat itu, Anda bisa menambah saldo dengan membeli paket kredit.",
    reason:
      "Bank sering menahan pembayaran sampai Anda mengonfirmasi lewat 3D Secure atau OTP.",
    indiaMandate:
      "Untuk kartu terbitan India, bank hanya mengizinkan pembayaran berkala dengan kartu jika e-mandate sudah disetujui. Setiap tagihan di atas ₹15,000 memerlukan OTP. Cek SMS atau notifikasi aplikasi bank sebelum setiap perpanjangan.",
    retry: "Konfirmasi atau coba bayar lagi",
    buyPack: "Beli paket kredit",
    payCrypto: "Bayar dengan kripto",
  },
  checkoutTip: {
    title: "Diminta kode saat bayar dengan kartu?",
    body: "Selesaikan verifikasi OTP atau 3D Secure lewat aplikasi bank atau SMS. Biarkan tab pembayaran terbuka sampai ada konfirmasi.",
    india:
      "Untuk kartu terbitan India, pembayaran online internasional sering dinonaktifkan secara bawaan. Aktifkan di pengaturan kartu pada aplikasi bank, lalu coba lagi.",
    other: "Masih gagal? Coba kartu lain atau bayar dengan kripto.",
  },
  noSubscription: {
    title: "Belum berlangganan",
    description:
      "Berlangganan untuk mendapat kredit tiap bulan dan akses ke semua model.",
    cta: "Lihat pilihan paket",
  },
  manage: {
    nowpayments: {
      info: "Hubungi tim dukungan untuk mengelola langganan NowPayments.",
      button: "Kelola langganan",
    },
    stripe: {
      button: "Kelola langganan",
    },
    portal: {
      error: "Portal pelanggan gagal dibuka. Coba lagi.",
    },
  },

  // Enum translations
  enums: {
    plan: {
      subscription: "Starter",
      plus: "Plus",
      pro: "Pro",
      ultra: "Ultra",
    },
    status: {
      incomplete: "Belum selesai",
      incompleteExpired: "Belum selesai dan sudah kedaluwarsa",
      trialing: "Dalam masa uji coba",
      active: "Aktif",
      pastDue: "Lewat jatuh tempo",
      canceled: "Dibatalkan",
      unpaid: "Belum dibayar",
      paused: "Dijeda",
      canceling: "Menunggu pembatalan",
    },
    billing: {
      monthly: "Bulanan",
      yearly: "Tahunan",
    },
    cancellation: {
      tooExpensive: "Terlalu mahal",
      missingFeatures: "Fitur yang dibutuhkan belum ada",
      switchingService: "Beralih ke layanan lain",
      unused: "Jarang dipakai",
      customerService: "Layanan pelanggan",
      tooComplex: "Terlalu rumit",
      lowQuality: "Kualitas kurang memuaskan",
      technicalIssues: "Kendala teknis",
      badExperience: "Pengalaman kurang menyenangkan",
      other: "Lainnya",
    },
    cancellationTrigger: {
      customerRequest: "Permintaan pelanggan",
      paymentFailed: "Pembayaran gagal",
      paymentDisputed: "Pembayaran disengketakan",
      retentionPolicy: "Pembatalan otomatis",
    },
    cancellationSource: {
      provider: "Penyedia pembayaran",
      inApp: "Dari aplikasi",
    },
    paymentProvider: {
      nowpayments: "NowPayments",
      stripe: "Stripe",
      whop: "Whop",
    },
  },

  // Buy / pricing page translations
  quickCheckout: {
    pack: {
      title: "{{credits}} kredit",
      note: "Sekali beli. Kredit tidak kedaluwarsa.",
      aria: "Beli {{credits}} kredit seharga {{price}} dengan pembayaran sekali saja",
    },
    plan: {
      title: "{{credits}} kredit per bulan",
      note: "{{plan}}. Batalkan kapan saja.",
      perMonth: "/bulan",
      aria: "Mulai {{plan}} dengan {{credits}} kredit tiap bulan seharga {{price}}",
    },
    upgrade: {
      title: "Naik ke {{plan}}",
      note: "{{credits}} kredit per bulan",
      aria: "Naik ke {{plan}} dengan {{credits}} kredit tiap bulan seharga {{price}}",
      confirm:
        "Bayar selisih untuk sisa periode ini. Kredit tambahan langsung masuk.",
      confirmButton: "Naikkan paket sekarang",
      cancel: "Batal",
      working: "Menaikkan paket…",
    },
    opening: "Membuka halaman pembayaran…",
    secure: "Bayar dengan kartu atau kripto.",
    secureCard: "Bayar dengan kartu dalam hitungan detik.",
    allPlans: "Semua paket dan pembayaran kripto",
    moreOptions: "Kripto dan opsi lain",
    error: "Halaman pembayaran gagal dibuka. Coba lagi.",
  },
  tiers: {
    examples: {
      heading: "Cukup untuk apa {{credits}} kredit per bulan?",
      subheading: "Perkiraan jumlah pesan per bulan di beberapa model populer.",
      perMessage: "sekitar {{credits}} kredit per pesan",
      messages: "sekitar {{amount}} pesan",
      note: "Perkiraan per pesan memakai {{input}} token masukan (riwayat obrolan) dan {{output}} token keluaran. Obrolan singkat lebih hemat. Obrolan panjang dan berkas menambah biaya.",
    },
    faq: {
      heading: "Pertanyaan sebelum berlangganan",
      credit: {
        question: "Berapa harga satu kredit?",
        answer:
          "Satu kredit seharga {{unitPrice}}. Model ringan memakai kurang dari satu kredit per pesan, sedangkan model teratas memakai lebih banyak. Contoh di atas memakai tarif tiap model.",
      },
      unused: {
        question: "Bagaimana dengan sisa kredit?",
        answer:
          "Kredit langganan berlaku selama bulan tagihan dan diisi ulang saat perpanjangan. Paket kredit tidak kedaluwarsa.",
      },
      cancel: {
        question: "Bisa berhenti berlangganan?",
        answer:
          "Bisa, langsung dari sini kapan saja. Paket dan kreditnya masih bisa dipakai hingga periode yang sudah Anda bayar berakhir.",
      },
      free: {
        question: "Apa yang tetap gratis?",
        answer:
          "Tamu mendapat {{freeCreditsGuest}} kredit per bulan. Akun gratis mendapat {{freeCreditsSignedIn}} kredit, atau {{freeCreditsMax}} jika sudah mengonfirmasi langganan buletin. Tanpa kartu.",
      },
      api: {
        question: "Apakah langganan memberi akses API?",
        answer:
          "Ya. Kunci API untuk klien yang kompatibel dengan OpenAI dan Anthropic tersedia setelah membeli paket langganan atau paket kredit. Kredit gratis tidak memberi akses API.",
      },
      pay: {
        question: "Apa saja cara bayarnya?",
        answer: "Bayar dengan kartu lewat Whop atau kripto lewat NOWPayments.",
      },
      more: "Lihat jawaban lain di pusat bantuan",
    },
    heading: "Pilih paket",
    subheading:
      "Dapatkan kredit baru tiap bulan untuk semua {{modelCount}} model. Batalkan kapan saja.",
    changeHeading: "Ganti paket",
    changeSubheading:
      "Saat ini Anda memakai {{plan}} dengan {{credits}} kredit per bulan.",
    recommended: "Disarankan",
    current: "Paket Anda",
    perMonth: "/bulan",
    perYear: "/tahun",
    creditsPerMonth: "kredit per bulan",
    yearlyEquivalent: "{{monthlyPrice}} per bulan, ditagih tahunan",
    picked: "{{plan}} dengan {{credits}} kredit tiap bulan",
    pickedNote:
      "Akses semua {{modelCount}} model. Kredit diisi ulang tiap bulan. Batalkan kapan saja.",
    cta: {
      start: "Pilih {{plan}}",
      upgrade: "Naik ke {{plan}}",
      downgrade: "Beralih ke {{plan}} saat perpanjangan",
      intervalYearly: "Beralih ke tagihan tahunan",
      intervalMonthly: "Beralih ke {{plan}} bulanan",
      current: "Paket Anda saat ini",
    },
    signInHint: "Buat akun gratis untuk mulai berlangganan.",
    cryptoHint:
      "Bayar dengan kripto? Plus, Pro, dan Ultra bisa dibayar bulanan atau tahunan. Starter bisa dibayar tahunan.",
    confirm: {
      upgradeTitle: "Naik ke {{plan}}?",
      upgradeBody:
        "Bayar selisih untuk sisa periode ini dan kredit tambahan langsung masuk. Mulai perpanjangan berikutnya, biayanya {{price}} per bulan untuk {{credits}} kredit.",
      upgradeButton: "Bayar dan naikkan paket",
      downgradeTitle: "Beralih ke {{plan}}?",
      downgradeBody:
        "Paket baru mulai saat perpanjangan pada {{date}}. Paket dan kredit saat ini tetap berlaku sampai saat itu. Setelahnya, biayanya {{price}} per bulan untuk {{credits}} kredit.",
      downgradeButton: "Beralih saat perpanjangan",
      intervalTitle: "Ubah periode tagihan?",
      intervalBody:
        "Periode tagihan dimulai ulang hari ini. Stripe menghitung selisih sesuai sisa periode. Paket baru {{plan}} seharga {{price}}{{period}} dengan {{credits}} kredit tiap bulan.",
      intervalButton: "Ubah periode tagihan",
      cancel: "Nanti saja",
      working: "Mengganti paket…",
    },
    packsLocked: {
      title: "Paket kredit: {{credits}} kredit seharga {{price}}",
      body: "Paket kredit menambah saldo langganan aktif. Mulai berlangganan, lalu isi ulang saat kredit hampir habis. Kredit tambahan tidak kedaluwarsa.",
    },
    topUp: {
      heading: "Isi ulang kredit",
      subheading:
        "Kredit hampir habis sebelum perpanjangan? Isi ulang untuk menambah saldo langganan. Kredit tambahan tidak kedaluwarsa.",
    },
  },
  buy: {
    provider: {
      stripe: "Kartu, PayPal, dan dompet digital",
      stripeDescription:
        "Kartu, PayPal, Apple Pay, dan Google Pay lewat Stripe",
      nowpayments: "Kripto (NowPayments)",
      nowpaymentsDescription:
        "Bayar dengan Bitcoin, Ethereum, dan mata uang kripto lainnya",
      cryptoAmountTooLow:
        "Jumlah ini di bawah minimum pembayaran kripto. Pilih tagihan tahunan atau paket yang lebih tinggi.",
    },
    login: "Masuk",
    signup: "Buat akun gratis",
  },

  // Page metadata
  meta: {
    subscription: {
      title: "Langganan",
      description:
        "Kelola langganan dan tagihan dalam satu halaman. Cek paket aktif, lihat kapan tagihan berikutnya, atau batalkan langganan dari akun Anda.",
    },
    buyCredits: {
      title: "Beli kredit",
      description:
        "Beli paket kredit untuk menambah saldo akun saat kredit langganan hampir habis. Kredit tambahan langsung menambah saldo dan tidak kedaluwarsa.",
    },
    history: {
      title: "Riwayat tagihan",
      description:
        "Lihat riwayat tagihan dan transaksi akun dalam satu halaman. Periksa pembayaran sebelumnya untuk menelusuri biaya langganan atau pembelian kredit.",
    },
    overview: {
      title: "Paket dan harga langganan",
      description:
        "Bandingkan harga langganan, kredit bulanan, dan pilihan pembayaran. Lihat perkiraan jumlah pesan dengan kredit di tiap paket sebelum memilih.",
    },
  },
};
