import { regionalCountryNames } from "next-vibe/core/i18n/core/regions";

import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Prospek",
  tags: {
    leads: "Prospek",
    batch: "Massal",
    campaigns: "Kampanye",
    management: "Pengelolaan",
    create: "Buat",
    search: "Cari",
    export: "Ekspor",
    import: "Impor",
    csv: "CSV",
    jobs: "Tugas",
    list: "Daftar",
  },
  admin: {
    title: "Kelola prospek",
    tabs: {
      overview: "Navigasi prospek",
      stats: "Ringkasan",
      stats_description: "Lihat statistik dan analitik prospek",
      leads: "Prospek",
      leads_description: "Telusuri dan kelola semua prospek",
      emails: "Kampanye email",
      emails_description: "Kelola kampanye dan templat email",
      abTesting: "Uji A/B",
      abTesting_description: "Atur varian untuk uji A/B",
      campaignStarter: "Mulai kampanye",
      campaignStarter_description: "Atur dan mulai kampanye untuk prospek",
    },
    import: {
      label: "Impor",
      description: "Impor prospek dari file CSV",
    },
    emails: {
      preview: {
        error: "Gagal menampilkan pratinjau email",
        live: "Pratinjau langsung",
        actions: {
          title: "Pratinjau email",
          description: "Lihat tampilan email yang akan diterima penerima",
        },
      },
      preview_title: "Pratinjau email",
      testEmail: {
        button: "Kirim email uji coba",
      },
      from: "Dari",
      recipient: "Penerima",
      subject: "Subjek",
      email_preview: "Pratinjau email",
      stage_of: "dari",
      stages: "tahap",
      journey: "Alur",
      back: "Kembali",
      previous: "Sebelumnya",
      next: "Berikutnya",
    },
  },
  auth: {
    public: {
      validCookie: "Prospek dengan cookie valid ditemukan",
      invalidCookie: "Cookie prospek tidak valid",
      created: "Prospek anonim dibuat",
      error: "Autentikasi prospek publik gagal",
    },
    authenticated: {
      primaryFound: "Prospek utama pengguna ditemukan",
      noPrimary: "Pengguna belum punya prospek utama",
      error: "Autentikasi prospek pengguna yang sudah masuk gagal",
    },
    link: {
      alreadyExists: "Tautan antarprospek sudah ada",
      created: "Tautan antarprospek dibuat",
      error: "Gagal menautkan prospek",
    },
    validate: {
      error: "Gagal memvalidasi prospek",
    },
    getOrCreate: {
      invalid: "ID prospek tidak valid",
      error: "Gagal mengambil atau membuat prospek",
    },
    create: {
      existingFound: "Prospek anonim sudah ada",
      success: "Prospek berhasil dibuat",
      error: "Gagal membuat prospek",
    },
    createForUser: {
      success: "Prospek untuk pengguna berhasil dibuat",
      error: "Gagal membuat prospek untuk pengguna",
    },
    cookie: {
      set: "Cookie prospek disetel",
      error: "Gagal menyetel cookie prospek",
    },
    getUserLeads: {
      error: "Gagal mengambil prospek pengguna",
    },
    linkLeads: {
      sameId: "Prospek tidak bisa ditautkan ke dirinya sendiri",
      alreadyExists: "Tautan antarprospek sudah ada",
      created: "Prospek berhasil ditautkan",
      error: "Gagal menautkan prospek",
    },
    getLinkedLeads: {
      error: "Gagal mengambil prospek tertaut",
    },
    getAllLinkedLeads: {
      error: "Gagal mengambil semua prospek tertaut",
    },
  },
  errors: {
    cannotLinkLeadToItself: "Prospek tidak bisa ditautkan ke dirinya sendiri",
    linkFailed: "Gagal menautkan prospek",
  },
  filters: {
    search: {
      label: "Cari",
      description: "Cari prospek berdasarkan email atau nama usaha",
      placeholder: "Masukkan email atau nama usaha...",
    },
    status: {
      label: "Status",
      description: "Saring berdasarkan status prospek",
      placeholder: "Semua status",
    },
    currentCampaignStage: {
      label: "Tahap kampanye",
      description: "Saring berdasarkan tahap kampanye email",
      placeholder: "Semua tahap",
    },
    source: {
      label: "Sumber",
      description: "Saring berdasarkan sumber prospek",
      placeholder: "Semua sumber",
    },
    country: {
      label: "Wilayah setelan bahasa",
      description:
        "Saring berdasarkan wilayah pada setelan bahasa yang dipilih pengunjung",
      placeholder: "Semua wilayah",
    },
    language: {
      label: "Bahasa",
      description: "Saring berdasarkan bahasa",
      placeholder: "Semua bahasa",
    },
    sortBy: {
      label: "Urutkan menurut",
      description: "Pilih kolom yang menjadi dasar pengurutan",
      placeholder: "Kolom pengurutan",
    },
    sortOrder: {
      label: "Arah pengurutan",
      description: "Urutkan naik atau turun",
      placeholder: "Arah pengurutan",
    },
    statusFilters: {
      title: "Filter status dan kampanye",
      description: "Saring berdasarkan status, tahap kampanye, dan sumber",
    },
    locationFilters: {
      title: "Filter lokasi",
      description: "Saring berdasarkan negara dan bahasa",
    },
    sortingOptions: {
      title: "Opsi pengurutan",
      description: "Atur urutan hasil",
    },
  },
  batch: {
    category: "Prospek",
    tags: {
      leads: "Prospek",
      batch: "Massal",
    },

    patch: {
      title: "Perbarui massal",
      description: "Perbarui banyak prospek sekaligus sesuai filter",
      form: {
        title: "Pengaturan pembaruan massal",
        description: "Atur parameter pembaruan massal",
      },
      search: {
        label: "Cari",
        description: "Cari prospek berdasarkan email atau nama usaha",
        placeholder: "Masukkan email atau nama usaha",
      },
      status: {
        label: "Filter status",
        description: "Saring prospek berdasarkan status saat ini",
      },
      currentCampaignStage: {
        label: "Filter tahap kampanye",
        description: "Saring prospek berdasarkan tahap kampanye saat ini",
      },
      source: {
        label: "Filter sumber",
        description: "Saring prospek berdasarkan sumbernya",
      },
      scope: {
        label: "Cakupan operasi",
        description: "Tentukan cakupan operasi massal",
      },
      dryRun: {
        label: "Simulasi",
        description: "Lihat pratinjau perubahan sebelum menerapkannya",
      },
      maxRecords: {
        label: "Batas data",
        description: "Jumlah maksimum data yang akan diproses",
      },
      updates: {
        title: "Kolom yang diperbarui",
        description: "Pilih kolom yang ingin diperbarui",
        status: {
          label: "Status baru",
          description: "Ubah status prospek ke nilai ini",
        },
        currentCampaignStage: {
          label: "Tahap kampanye baru",
          description: "Ubah tahap kampanye ke nilai ini",
        },
        source: {
          label: "Sumber baru",
          description: "Ubah sumber prospek ke nilai ini",
        },
        notes: {
          label: "Catatan",
          description: "Tambahkan atau perbarui catatan prospek",
        },
      },
      response: {
        title: "Hasil pembaruan",
        description: "Data hasil pembaruan massal",
        success: "Berhasil",
        totalMatched: "Jumlah yang cocok",
        totalProcessed: "Jumlah yang diproses",
        totalUpdated: "Jumlah yang diperbarui",
        preview: "Pratinjau",
        errors: "Kesalahan",
      },
      errors: {
        unauthorized: {
          title: "Perlu autentikasi",
          description: "Operasi massal memerlukan autentikasi",
        },
        validation: {
          title: "Kesalahan validasi",
          description: "Parameter permintaan pembaruan massal tidak valid",
        },
        server: {
          title: "Kesalahan server",
          description:
            "Terjadi kesalahan internal pada server saat pembaruan massal",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tidak dikenal saat pembaruan massal",
        },
        network: {
          title: "Kesalahan jaringan",
          description: "Terjadi kesalahan jaringan saat pembaruan massal",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Akses ke operasi massal ditolak",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Data untuk pembaruan massal tidak ditemukan",
        },
        conflict: {
          title: "Konflik",
          description: "Terjadi konflik data saat pembaruan massal",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Ada perubahan pembaruan massal yang belum disimpan",
        },
      },
      success: {
        title: "Pembaruan berhasil",
        description: "Pembaruan massal selesai",
      },
    },
    delete: {
      title: "Hapus massal",
      description: "Hapus banyak prospek sekaligus sesuai filter",
      form: {
        title: "Pengaturan penghapusan massal",
        description: "Atur parameter penghapusan massal",
      },
      search: {
        label: "Cari",
        description: "Cari prospek berdasarkan email atau nama usaha",
      },
      status: {
        label: "Filter status",
        description: "Saring prospek berdasarkan status saat ini",
      },
      confirmDelete: {
        label: "Konfirmasi penghapusan",
        description: "Konfirmasi bahwa prospek yang dipilih boleh dihapus",
      },
      dryRun: {
        label: "Simulasi",
        description: "Lihat data yang akan dihapus sebelum melanjutkan",
      },
      maxRecords: {
        label: "Batas data",
        description: "Jumlah maksimum data yang akan dihapus",
      },
      response: {
        title: "Hasil penghapusan",
        description: "Data hasil penghapusan massal",
        success: "Berhasil",
        totalMatched: "Jumlah yang cocok",
        totalProcessed: "Jumlah yang diproses",
        totalDeleted: "Jumlah yang dihapus",
        preview: "Pratinjau",
        errors: "Kesalahan",
      },
      errors: {
        unauthorized: {
          title: "Perlu autentikasi",
          description: "Penghapusan massal memerlukan autentikasi",
        },
        validation: {
          title: "Kesalahan validasi",
          description: "Parameter permintaan penghapusan massal tidak valid",
        },
        server: {
          title: "Kesalahan server",
          description:
            "Terjadi kesalahan internal pada server saat penghapusan massal",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description:
            "Terjadi kesalahan tidak dikenal saat penghapusan massal",
        },
        network: {
          title: "Kesalahan jaringan",
          description: "Terjadi kesalahan jaringan saat penghapusan massal",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Akses ke penghapusan massal ditolak",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Data untuk penghapusan massal tidak ditemukan",
        },
        conflict: {
          title: "Konflik",
          description: "Terjadi konflik data saat penghapusan massal",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Ada perubahan penghapusan massal yang belum disimpan",
        },
      },
      success: {
        title: "Penghapusan berhasil",
        description: "Penghapusan massal selesai",
      },
    },
    widget: {
      update: {
        headerTitle: "Perbarui prospek secara massal",
        emptyStateTitle: "Perbarui prospek secara massal",
        emptyStateDescription:
          "Ubah kolom untuk banyak prospek sekaligus sesuai filter. Gunakan",
        emptyStateDescriptionStrong: "Simulasi",
        emptyStateDescriptionSuffix:
          "untuk melihat prospek yang akan berubah sebelum menerapkan pembaruan.",
        emptyStateTip1:
          "Atur filter lalu klik Kirim untuk melihat hasil simulasi",
        emptyStateTip2: "Nonaktifkan Simulasi untuk menerapkan perubahan",
        highVolumeTitle: "Operasi massal mencakup {{count}} prospek yang cocok",
        highVolumeDescription:
          "Banyak data akan berubah. Periksa pratinjau sebelum menonaktifkan Simulasi dan menerapkan perubahan.",
        partialBatchTitle: "Operasi massal baru memproses sebagian prospek",
        partialBatchDescription:
          "Sistem memproses {{processed}} dari {{matched}} prospek yang cocok. Naikkan Batas data atau jalankan lagi untuk memproses sisanya.",
        successTitle: "Operasi massal selesai",
        failureTitle: "Operasi massal gagal",
        statMatched: "Cocok",
        statProcessed: "Diproses",
        statUpdated: "Diperbarui",
        btnRunAgain: "Jalankan lagi",
        btnViewAllAffected: "Lihat semua prospek yang terdampak",
        btnViewInList: "Lihat di daftar",
        dryRunPreviewTitle:
          "Pratinjau simulasi ({{count}} prospek akan terdampak)",
        leadFallback: "Prospek {{number}}",
        errorsTitle: "{{count}} kesalahan",
        errorRow: "Prospek {{leadId}}: {{error}}",
        sectionFilter: "Kriteria filter",
        sectionUpdates: "Kolom yang diperbarui",
        sectionSettings: "Pengaturan operasi",
        activeFiltersLabel: "Filter aktif dari daftar (sudah terisi)",
        filterSearch: "Cari",
        submitButton: "Terapkan pembaruan",
        submitButtonLoading: "Menerapkan...",
      },
      delete: {
        headerTitle: "Hapus prospek secara massal",
        warningTitle: "Peringatan: {{count}} prospek akan dihapus permanen",
        warningTitlePlural:
          "Peringatan: {{count}} prospek akan dihapus permanen",
        warningDescription:
          "Tindakan ini tidak bisa dibatalkan. Semua data untuk prospek yang cocok akan dihapus permanen. Nonaktifkan Simulasi dan konfirmasi untuk melanjutkan.",
        successTitle: "Penghapusan selesai",
        failureTitle: "Penghapusan gagal",
        statMatched: "Cocok",
        statDeleted: "Dihapus",
        btnRunAgain: "Jalankan lagi",
        btnViewRemainingLeads: "Lihat prospek yang tersisa",
        previewTitle: "{{count}} prospek akan dihapus permanen",
        leadFallback: "Prospek {{number}}",
        errorRow: "Prospek {{leadId}}: {{error}}",
        sectionFilter: "Kriteria filter",
        sectionSettings: "Pengaturan penghapusan",
        activeFiltersLabel: "Filter aktif dari daftar (sudah terisi)",
        filterSearch: "Cari",
        submitButton: "Hapus prospek",
        submitButtonLoading: "Menghapus...",
      },
    },
    enums: {
      batchOperationScope: {
        currentPage: "Halaman ini",
        allPages: "Semua halaman",
      },
      leadStatus: {
        new: "Baru",
        pending: "Menunggu",
        campaignRunning: "Kampanye berjalan",
        websiteUser: "Pengguna situs",
        newsletterSubscriber: "Pelanggan buletin",
        inContact: "Sedang dihubungi",
        signedUp: "Sudah mendaftar",
        subscriptionConfirmed: "Langganan dikonfirmasi",
        unsubscribed: "Berhenti berlangganan",
        bounced: "Email terpental",
        invalid: "Tidak valid",
      },
      emailCampaignStage: {
        notStarted: "Belum dimulai",
        initial: "Kontak pertama",
        followup1: "Tindak lanjut 1",
        followup2: "Tindak lanjut 2",
        followup3: "Tindak lanjut 3",
        nurture: "Pemeliharaan hubungan",
        reactivation: "Pengaktifan kembali",
      },
      leadSource: {
        website: "Situs web",
        socialMedia: "Media sosial",
        emailCampaign: "Kampanye email",
        referral: "Rujukan",
        csvImport: "Impor CSV",
      },
    },
    email: {
      admin: {
        batchUpdate: {
          title: "Pembaruan massal selesai",
          subject: "Hasil pembaruan massal",
          preview: "{{totalProcessed}} prospek sudah diproses",
          message:
            "Pembaruan massal selesai memproses {{totalProcessed}} prospek.",
          operationSummary: "Ringkasan operasi",
          totalMatched: "Jumlah yang cocok",
          totalProcessed: "Jumlah yang diproses",
          totalUpdated: "Jumlah yang diperbarui",
          errors: "Kesalahan",
          dryRunNote: "Simulasi selesai. Tidak ada perubahan pada data.",
          viewLeads: "Lihat prospek yang diperbarui",
          error: {
            noData: "Data pembaruan massal belum tersedia",
          },
        },
        batchDelete: {
          title: "Penghapusan massal selesai",
          subject: "Hasil penghapusan massal",
          preview: "{{totalProcessed}} prospek sudah diproses untuk dihapus",
          message:
            "Penghapusan massal selesai memproses {{totalProcessed}} prospek.",
          operationSummary: "Ringkasan operasi",
          totalMatched: "Jumlah yang cocok",
          totalProcessed: "Jumlah yang diproses",
          totalDeleted: "Jumlah yang dihapus",
          errors: "Kesalahan",
          dryRunNote: "Simulasi selesai. Tidak ada data yang dihapus.",
          viewLeads: "Lihat prospek",
          error: {
            noData: "Data penghapusan massal belum tersedia",
          },
        },
      },
      error: {
        general: {
          internal_server_error: "Terjadi kesalahan internal pada server",
        },
      },
    },
  },
  campaigns: {
    category: "Kelola kampanye",
    tags: {
      campaigns: "Kampanye",
      management: "Pengelolaan",
    },
    campaignStarter: {
      category: "Kelola kampanye",
      tag: "Mulai kampanye",
      task: {
        description:
          "Mulai kampanye bagi prospek baru dengan mengubah statusnya ke PENDING",
      },
      errors: {
        server: {
          title: "Kesalahan server",
          description: "Gagal memproses permintaan untuk memulai kampanye",
        },
        invalidTransition:
          "Kampanye tidak bisa dimulai dengan perubahan status ini",
        unauthorized: {
          title: "Perlu autentikasi",
          description: "Perlu autentikasi",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Akses ditolak",
        },
        validation: {
          title: "Kesalahan validasi",
          description: "Parameter permintaan tidak valid",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tidak dikenal",
        },
        network: {
          title: "Kesalahan jaringan",
          description: "Terjadi kesalahan jaringan",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Data tidak ditemukan",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Ada perubahan yang belum disimpan",
        },
        conflict: {
          title: "Konflik",
          description: "Terjadi konflik data",
        },
      },
      post: {
        title: "Mulai kampanye",
        description: "Mulai kampanye untuk prospek baru",
        errors: {
          unauthorized: {
            title: "Perlu autentikasi",
            description: "Perlu autentikasi",
          },
          forbidden: { title: "Akses ditolak", description: "Akses ditolak" },
          validation: {
            title: "Kesalahan validasi",
            description: "Parameter permintaan tidak valid",
          },
          server: {
            title: "Kesalahan server",
            description: "Gagal memulai kampanye",
          },
          unknown: {
            title: "Kesalahan tidak dikenal",
            description: "Terjadi kesalahan tidak dikenal",
          },
          network: {
            title: "Kesalahan jaringan",
            description: "Terjadi kesalahan jaringan",
          },
          notFound: {
            title: "Tidak ditemukan",
            description: "Data tidak ditemukan",
          },
          conflict: {
            title: "Konflik",
            description: "Terjadi konflik data",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Ada perubahan yang belum disimpan",
          },
        },
        fields: {
          timezone: {
            label: "Zona waktu",
            description: "Zona waktu browser untuk konversi jam",
          },
          dryRun: {
            label: "Simulasi",
            description: "Jalankan tanpa mengubah data",
          },
          force: {
            label: "Paksa jalankan",
            description: "Abaikan batasan hari dan jam pada jadwal",
          },
        },
        response: {
          leadsProcessed: "Prospek yang diproses",
          leadsStarted: "Prospek yang mulai menerima kampanye",
          leadsSkipped: "Prospek yang dilewati",
          executionTimeMs: "Waktu eksekusi (ms)",
          errors: "Kesalahan",
          quotaDetails: "Rincian kuota",
        },
        success: {
          title: "Proses memulai kampanye selesai",
          description: "Proses memulai kampanye berhasil",
        },
      },
      get: {
        title: "Ambil pengaturan untuk memulai kampanye",
        description: "Ambil pengaturan untuk memulai kampanye",
        errors: {
          unauthorized: {
            title: "Perlu autentikasi",
            description: "Perlu autentikasi",
          },
          forbidden: { title: "Akses ditolak", description: "Akses ditolak" },
          validation: {
            title: "Kesalahan validasi",
            description: "Parameter permintaan tidak valid",
          },
          server: {
            title: "Kesalahan server",
            description: "Terjadi kesalahan internal pada server",
          },
          unknown: {
            title: "Kesalahan tidak dikenal",
            description: "Terjadi kesalahan tidak dikenal",
          },
          network: {
            title: "Kesalahan jaringan",
            description: "Terjadi kesalahan jaringan",
          },
          notFound: {
            title: "Tidak ditemukan",
            description: "Data tidak ditemukan",
          },
          conflict: {
            title: "Konflik",
            description: "Terjadi konflik data",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Ada perubahan yang belum disimpan",
          },
        },
        fields: {
          timezone: {
            label: "Zona waktu",
            description: "Zona waktu browser untuk konversi jam",
          },
        },
        response: {
          dryRun: "Mode simulasi",
          minAgeHours: "Usia minimum prospek (jam)",
          enabledDays: "Hari aktif",
          enabledHours: "Jam aktif",
          localeConfig: "Pengaturan bahasa dan wilayah",
          leadsPerWeek: "Prospek per minggu",
          schedule: "Jadwal",
          enabled: "Aktif",
          priority: "Prioritas",
          timeout: "Batas waktu",
          retries: "Percobaan ulang",
          retryDelay: "Jeda antarpercobaan",
        },
        success: {
          title: "Pengaturan berhasil diambil",
          description: "Pengaturan untuk memulai kampanye berhasil diambil",
        },
      },
      put: {
        title: "Pengaturan untuk memulai kampanye",
        description: "Perbarui pengaturan untuk memulai kampanye",
        dryRun: {
          label: "Mode simulasi",
          description: "Aktifkan simulasi untuk uji coba",
        },
        minAgeHours: {
          label: "Usia minimum prospek (jam)",
          description: "Usia minimum prospek dalam jam sebelum diproses",
        },
        enabledDays: {
          label: "Hari aktif",
          description: "Hari dalam seminggu saat kampanye aktif",
          monday: "Senin",
          tuesday: "Selasa",
          wednesday: "Rabu",
          thursday: "Kamis",
          friday: "Jumat",
          saturday: "Sabtu",
          sunday: "Minggu",
        },
        enabledHours: {
          label: "Jam aktif",
          description: "Jam dalam sehari saat kampanye aktif",
          start: {
            label: "Jam mulai",
            description: "Jam kampanye dimulai (0-23)",
          },
          end: {
            label: "Jam selesai",
            description: "Jam kampanye berakhir (0-23)",
          },
        },
        localeConfig: {
          label: "Pengaturan bahasa dan wilayah",
          description:
            "Atur prospek per minggu, hari aktif, dan jam aktif untuk tiap bahasa dan wilayah",
        },
        leadsPerWeek: {
          label: "Prospek per minggu",
          description: "Jumlah maksimum prospek yang diproses per minggu",
        },
        schedule: {
          label: "Jadwal",
          description: "Jadwal eksekusi kampanye",
        },
        enabled: {
          label: "Aktif",
          description:
            "Aktifkan atau nonaktifkan proses untuk memulai kampanye",
        },
        priority: {
          label: "Prioritas",
          description: "Prioritas eksekusi kampanye",
        },
        timeout: {
          label: "Batas waktu",
          description: "Batas waktu dalam milidetik",
        },
        retries: {
          label: "Percobaan ulang",
          description: "Jumlah percobaan ulang",
        },
        retryDelay: {
          label: "Jeda antarpercobaan",
          description: "Jeda antarpercobaan dalam milidetik",
        },
        success: {
          title: "Pengaturan disimpan",
          description: "Pengaturan untuk memulai kampanye berhasil disimpan",
        },
      },
      priority: {
        critical: "Kritis",
        high: "Tinggi",
        medium: "Sedang",
        low: "Rendah",
        background: "Latar belakang",
        filter: {
          all: "Semua prioritas",
          highAndAbove: "Tinggi ke atas",
          mediumAndAbove: "Sedang ke atas",
        },
      },
      widget: {
        title: "Mulai kampanye",
        titleSaved: "Pengaturan disimpan",
        description: "Mulai kampanye untuk prospek baru yang siap dihubungi.",
        saving: "Menyimpan...",
        save: "Simpan pengaturan",
        addLocale: "+ Tambah bahasa dan wilayah",
        guidanceTitle: "Atur cara kampanye dimulai",
        guidanceDescription:
          "Atur jadwal, hari dan jam aktif, target prospek per minggu, dan tugas cron.",
        runButton: "Mulai kampanye",
        running: "Sedang berjalan...",
        done: "Selesai",
        perRunBudget:
          "~{{perRunBudget}} prospek per eksekusi · {{totalRunsPerWeek}} eksekusi per minggu",
        perRunBudgetFractional:
          "{{exactBudget}} per eksekusi · {{totalRunsPerWeek}} eksekusi per minggu (pecahan dijumlahkan antar-eksekusi)",
        perRunBudgetZeroHint:
          "Tambah kuota prospek mingguan atau kurangi frekuensi eksekusi.",
        sections: {
          general: "Umum",
          generalDescription:
            "Aktifkan proses untuk memulai kampanye dan atur mode simulasi.",
          schedule: "Jadwal",
          scheduleDescription:
            "Tentukan kapan kampanye berjalan dengan mengatur jadwal cron, hari aktif, dan jam aktif.",
          hoursTimezoneNote:
            "Jam mengikuti zona waktu browser ({{offset}}). Server menyimpannya dalam UTC.",
          quotas: "Kuota",
          quotasDescription:
            "Jumlah prospek yang diproses per minggu untuk tiap bahasa dan wilayah.",
          advanced: "Lanjutan",
          advancedDescription:
            "Atur prioritas tugas, batas waktu, dan percobaan ulang.",
        },
        days: {
          mon: "Sen",
          tue: "Sel",
          wed: "Rab",
          thu: "Kam",
          fri: "Jum",
          sat: "Sab",
          sun: "Min",
        },
      },
    },
    emailCampaigns: {
      category: "Kelola kampanye",
      tag: "Kampanye email",
      task: {
        description:
          "Kirim kampanye email otomatis sesuai tahap dan waktu kontak prospek",
      },
      errors: {
        unauthorized: {
          title: "Perlu autentikasi",
          description: "Perlu autentikasi",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Akses ditolak",
        },
        validation: {
          title: "Kesalahan validasi",
          description: "Parameter permintaan tidak valid",
        },
        server: {
          title: "Kesalahan server",
          description: "Terjadi kesalahan internal pada server",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tidak dikenal",
        },
        network: {
          title: "Kesalahan jaringan",
          description: "Terjadi kesalahan jaringan",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Data tidak ditemukan",
        },
        conflict: {
          title: "Konflik",
          description: "Terjadi konflik data",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Ada perubahan yang belum disimpan",
        },
      },
      post: {
        title: "Kampanye email",
        description: "Proses kampanye email untuk prospek",
        errors: {
          unauthorized: {
            title: "Perlu autentikasi",
            description: "Perlu autentikasi",
          },
          forbidden: { title: "Akses ditolak", description: "Akses ditolak" },
          validation: {
            title: "Kesalahan validasi",
            description: "Parameter permintaan tidak valid",
          },
          server: {
            title: "Kesalahan server",
            description: "Terjadi kesalahan internal pada server",
          },
          unknown: {
            title: "Kesalahan tidak dikenal",
            description: "Terjadi kesalahan tidak dikenal",
          },
          network: {
            title: "Kesalahan jaringan",
            description: "Terjadi kesalahan jaringan",
          },
          notFound: {
            title: "Tidak ditemukan",
            description: "Data tidak ditemukan",
          },
          conflict: {
            title: "Konflik",
            description: "Terjadi konflik data",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Ada perubahan yang belum disimpan",
          },
        },
        fields: {
          batchSize: {
            label: "Ukuran kelompok",
            description: "Jumlah prospek yang diproses per kelompok",
          },
          maxEmailsPerRun: {
            label: "Batas email per eksekusi",
            description: "Jumlah maksimum email yang dikirim per eksekusi",
          },
          dryRun: {
            label: "Simulasi",
            description: "Jalankan tanpa mengirim email",
          },
        },
        response: {
          emailsScheduled: "Email terjadwal",
          emailsSent: "Email terkirim",
          emailsFailed: "Email gagal dikirim",
          leadsProcessed: "Prospek yang diproses",
        },
        success: {
          title: "Berhasil",
          description: "Operasi berhasil",
        },
      },
      get: {
        title: "Ambil pengaturan kampanye email",
        description:
          "Ambil pengaturan tugas latar belakang untuk kampanye email",
        errors: {
          unauthorized: {
            title: "Perlu autentikasi",
            description: "Perlu autentikasi",
          },
          forbidden: { title: "Akses ditolak", description: "Akses ditolak" },
          validation: {
            title: "Kesalahan validasi",
            description: "Parameter permintaan tidak valid",
          },
          server: {
            title: "Kesalahan server",
            description: "Terjadi kesalahan internal pada server",
          },
          unknown: {
            title: "Kesalahan tidak dikenal",
            description: "Terjadi kesalahan tidak dikenal",
          },
          network: {
            title: "Kesalahan jaringan",
            description: "Terjadi kesalahan jaringan",
          },
          notFound: {
            title: "Tidak ditemukan",
            description: "Data tidak ditemukan",
          },
          conflict: {
            title: "Konflik",
            description: "Terjadi konflik data",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Ada perubahan yang belum disimpan",
          },
        },
        response: {
          enabled: "Aktif",
          dryRun: "Mode simulasi",
          batchSize: "Ukuran kelompok",
          maxEmailsPerRun: "Batas email per eksekusi",
          schedule: "Jadwal",
          priority: "Prioritas",
          timeout: "Batas waktu",
          retries: "Percobaan ulang",
          retryDelay: "Jeda antarpercobaan",
        },
        success: {
          title: "Pengaturan berhasil diambil",
          description: "Pengaturan kampanye email berhasil diambil",
        },
      },
      put: {
        title: "Pengaturan kampanye email",
        description:
          "Perbarui pengaturan tugas latar belakang untuk kampanye email",
        enabled: {
          label: "Aktif",
          description:
            "Aktifkan atau nonaktifkan tugas latar belakang untuk kampanye email",
        },
        dryRun: {
          label: "Mode simulasi",
          description: "Proses email tanpa mengirimnya",
        },
        batchSize: {
          label: "Ukuran kelompok",
          description: "Jumlah prospek yang diproses per kelompok (1–100)",
        },
        maxEmailsPerRun: {
          label: "Batas email per eksekusi",
          description:
            "Jumlah maksimum email yang dikirim per eksekusi di latar belakang (1–1000)",
        },
        schedule: {
          label: "Jadwal",
          description: "Ekspresi cron untuk menjadwalkan kampanye email",
        },
        priority: {
          label: "Prioritas",
          description: "Prioritas eksekusi tugas",
        },
        timeout: {
          label: "Batas waktu (ms)",
          description: "Durasi maksimum eksekusi dalam milidetik",
        },
        retries: {
          label: "Percobaan ulang",
          description: "Jumlah percobaan ulang jika gagal",
        },
        retryDelay: {
          label: "Jeda antarpercobaan (ms)",
          description: "Jeda antarpercobaan dalam milidetik",
        },
        success: {
          title: "Pengaturan disimpan",
          description: "Pengaturan kampanye email berhasil disimpan",
        },
      },
      priority: {
        critical: "Kritis",
        high: "Tinggi",
        medium: "Sedang",
        low: "Rendah",
        background: "Latar belakang",
      },
      widget: {
        title: "Pengaturan kampanye email",
        titleSaved: "Pengaturan disimpan",
        saving: "Menyimpan...",
        save: "Simpan pengaturan",
        guidanceTitle: "Atur tugas latar belakang kampanye email",
        guidanceDescription:
          "Aktifkan atau nonaktifkan tugas cron kampanye email, lalu atur jadwal, ukuran kelompok, dan cara menjalankannya.",
        runButton: "Jalankan sekarang",
        running: "Sedang berjalan...",
        done: "Selesai",
        sections: {
          general: "Umum",
          generalDescription:
            "Aktifkan tugas kampanye email dan atur mode simulasi.",
          schedule: "Jadwal",
          scheduleDescription: "Atur jadwal cron untuk pengiriman email.",
          processing: "Pemrosesan",
          processingDescription:
            "Atur jumlah prospek dan email yang diproses per eksekusi.",
          advanced: "Lanjutan",
          advancedDescription:
            "Atur prioritas tugas, batas waktu, dan percobaan ulang.",
        },
      },
    },
    emails: {
      common: {
        logoPart1: "Berikutnya",
        logoPart2: "Vibe",
      },
      email: {
        template: {
          tagline: "Buat produk yang lebih baik dalam waktu lebih singkat",
        },
      },
      emailJourneys: {
        components: {
          footer: {
            copyright: "© 2024 {{appName}}. Hak cipta dilindungi.",
            helpText:
              "Jika ada pertanyaan, hubungi kami di {{config.emails.support}}",
            unsubscribeText: "Ingin berhenti menerima email ini?",
            unsubscribeLink: "Berhenti berlangganan",
          },
          socialProof: {
            quotePrefix: "201C",
            quoteSuffix: "201D",
            attribution: "Nama pelanggan, perusahaan",
          },
        },
      },
      journeys: {
        emailJourneys: {
          components: {
            defaults: {
              signatureName: "Sesama pengguna unbottled.ai",
              previewLeadId: "preview-lead-id",
              previewEmail: "preview@example.com",
              previewBusinessName: "Acme Corp",
              previewContactName: "Pengguna contoh",
              previewPhone: "+1234567890",
              previewCampaignId: "preview-campaign-id",
            },
            footer: {
              unsubscribeText:
                "Anda menerima email ini karena telah berlangganan.",
              unsubscribeLink: "Berhenti berlangganan",
            },
            journeyInfo: {
              uncensoredConvert: {
                name: "Penggemar AI tanpa sensor",
                description:
                  "Seorang penggemar bercerita bagaimana ia menemukan unbottled.ai",
                longDescription:
                  "Tokoh penggemar berbagi pengalaman nyata menemukan unbottled.ai dan menjelaskan hubungan afiliasinya",
                characteristics: {
                  tone: "Nada santai, seperti berbagi rahasia",
                  story: "Kisah pribadi yang nyata",
                  transparency: "Keterbukaan soal afiliasi",
                  angle: "Sudut pandang yang menentang sensor",
                  energy: "Antusiasme seorang penggemar",
                },
              },
              sideHustle: {
                name: "Penghasilan tambahan",
                description:
                  "Mitra afiliasi yang terbuka berbagi contoh pemakaian nyata",
                longDescription:
                  "Pemasar afiliasi yang terbuka berbagi contoh nyata setiap minggu",
                characteristics: {
                  disclosure: "Jelaskan hubungan afiliasi sejak awal",
                  updates: "Contoh penggunaan baru setiap minggu",
                  income: "Cerita tentang penghasilan pasif",
                  proof: "Bukti dari penggunaan langsung",
                  energy: "Semangat mencari penghasilan tambahan secara jujur",
                },
              },
              quietRecommendation: {
                name: "Rekomendasi singkat",
                description:
                  "Seorang profesional berbagi alat yang sudah ia coba",
                longDescription:
                  "Seorang profesional berbagi alat yang sudah ia uji selama beberapa minggu",
                characteristics: {
                  signal: "Singkat dan langsung ke inti",
                  specifics: "Langsung sebutkan hal konkretnya",
                  testing: "Cerita dari tiga minggu uji coba",
                  comparison: "Perbandingan jujur dengan ChatGPT",
                  affiliate: "Afiliasi disebut seperlunya",
                },
              },
              signupNurture: {
                name: "Panduan setelah mendaftar",
                description:
                  "Rangkaian pengenalan untuk pengguna yang baru mendaftar",
                longDescription:
                  "Email sambutan dan panduan awal agar pengguna baru bisa mulai memakai platform",
              },
              retention: {
                name: "Pertahankan pelanggan",
                description: "Ajak pelanggan kembali aktif",
                longDescription:
                  "Tunjukkan manfaat fitur lewat email dan ajak pelanggan aktif mencobanya",
              },
              winback: {
                name: "Ajak pengguna kembali",
                description:
                  "Ajak kembali pengguna yang sudah tidak aktif atau berhenti berlangganan",
                longDescription:
                  "Kampanye untuk mengajak kembali pengguna yang tidak aktif atau sudah membatalkan langganan",
              },
              newsletterMay2026: {
                name: "Buletin Mei 2026",
                description:
                  "Buletin edisi khusus tentang Cortex, Dreamer, Autopilot, dan pembuatan media",
                longDescription:
                  "Buletin pembaruan produk Mei 2026 untuk semua pengguna terdaftar, membahas fitur unggulan dan mengakui bug secara terbuka",
              },
              newsletterNov2026: {
                name: "Buletin November 2026",
                description:
                  "Buletin edisi khusus untuk mengajak pengguna kembali, dengan pendamping yang berpihak pada Anda, pengaturan filter pilihan Anda, dan model bawaan yang lebih murah",
                longDescription:
                  "Buletin November 2026 untuk pembaca yang setuju menerimanya, dengan fokus pada peran AI sebagai pendamping dan model bawaan yang lebih murah",
              },
            },
          },
        },
      },
      services: {
        scheduler: {
          cancelledBySystem: "Sistem membatalkan",
        },
        abTesting: {
          invalidWeights: "Jumlah bobot semua varian harus 100%",
          negativeWeight: "Bobot varian harus lebih dari nol",
        },
        post: {
          title: "Layanan",
          description: "Endpoint layanan",
          form: {
            title: "Pengaturan layanan",
            description: "Atur parameter layanan",
          },
          response: {
            title: "Respons",
            description: "Data respons layanan",
          },
          errors: {
            unauthorized: {
              title: "Perlu autentikasi",
              description: "Perlu autentikasi",
            },
            validation: {
              title: "Kesalahan validasi",
              description: "Parameter permintaan tidak valid",
            },
            server: {
              title: "Kesalahan server",
              description: "Terjadi kesalahan internal pada server",
            },
            unknown: {
              title: "Kesalahan tidak dikenal",
              description: "Terjadi kesalahan tidak dikenal",
            },
            network: {
              title: "Kesalahan jaringan",
              description: "Terjadi kesalahan jaringan",
            },
            forbidden: {
              title: "Akses ditolak",
              description: "Akses ditolak",
            },
            notFound: {
              title: "Tidak ditemukan",
              description: "Data tidak ditemukan",
            },
            conflict: {
              title: "Konflik",
              description: "Terjadi konflik data",
            },
          },
          success: {
            title: "Berhasil",
            description: "Operasi berhasil",
          },
        },
      },
      testMail: {
        category: "Prospek",
        tags: {
          campaigns: "Kampanye",
          leads: "Prospek",
        },
        post: {
          title: "Uji coba email",
          description: "Kirim email uji coba dengan data prospek pilihan",
          form: {
            title: "Pengaturan email uji coba",
            description: "Atur parameter email uji coba dan data prospek",
          },
          campaignType: {
            label: "Jenis kampanye",
            description: "Jenis kampanye email",
            placeholder: "Masukkan jenis kampanye",
          },
          emailJourneyVariant: {
            label: "Varian alur email",
            description: "Varian uji A/B untuk alur email",
            placeholder: "Pilih varian alur",
          },
          emailCampaignStage: {
            label: "Tahap kampanye email",
            description: "Tahap kampanye email saat ini",
            placeholder: "Pilih tahap kampanye",
          },
          testEmail: {
            label: "Alamat email uji coba",
            description: "Alamat tujuan untuk email uji coba",
            placeholder: "test@example.com",
          },
          leadData: {
            title: "Data prospek",
            description: "Informasi prospek untuk mengisi templat",
            businessName: {
              label: "Nama usaha",
              description: "Nama usaha",
              placeholder: "Acme Corporation",
            },
            contactName: {
              label: "Nama kontak",
              description: "Nama orang yang bisa dihubungi",
              placeholder: "John Doe",
            },
            website: {
              label: "Situs web",
              description: "URL situs perusahaan",
              placeholder: "https://example.com",
            },
            country: {
              label: "Negara",
              description: "Kode negara",
              placeholder: "GLOBAL",
            },
            language: {
              label: "Bahasa",
              description: "Kode bahasa pilihan",
              placeholder: "en",
            },
            status: {
              label: "Status",
              description: "Status prospek",
              placeholder: "NEW",
            },
            source: {
              label: "Sumber",
              description: "Sumber prospek",
              placeholder: "WEBSITE",
            },
            notes: {
              label: "Catatan",
              description: "Catatan tambahan tentang prospek",
              placeholder: "Masukkan catatan tambahan",
            },
          },
          response: {
            title: "Hasil pengiriman email uji coba",
            description: "Hasil pengiriman email uji coba",
            success: {
              content: "Berhasil",
            },
            messageId: {
              content: "ID pesan",
            },
            testEmail: {
              content: "Email uji coba",
            },
            subject: {
              content: "Subjek email",
            },
            sentAt: {
              content: "Waktu pengiriman",
            },
          },
          errors: {
            unauthorized: {
              title: "Perlu autentikasi",
              description: "Perlu autentikasi",
            },
            validation: {
              title: "Kesalahan validasi",
              description: "Parameter permintaan tidak valid",
            },
            server: {
              title: "Kesalahan server",
              description: "Terjadi kesalahan internal pada server",
            },
            unknown: {
              title: "Kesalahan tidak dikenal",
              description: "Terjadi kesalahan tidak dikenal",
            },
            network: {
              title: "Kesalahan jaringan",
              description: "Terjadi kesalahan jaringan",
            },
            forbidden: {
              title: "Akses ditolak",
              description: "Akses ditolak",
            },
            notFound: {
              title: "Tidak ditemukan",
              description: "Data tidak ditemukan",
            },
            unsavedChanges: {
              title: "Perubahan belum disimpan",
              description: "Ada perubahan yang belum disimpan",
            },
            conflict: {
              title: "Konflik",
              description: "Terjadi konflik data",
            },
            templateNotFound: {
              title: "Templat tidak ditemukan",
              description:
                "Tidak ada templat email yang cocok dengan parameter ini",
            },
            sendingFailed: {
              title: "Pengiriman gagal",
              description: "Gagal mengirim email uji coba",
            },
          },
          success: {
            title: "Berhasil",
            description: "Email uji coba berhasil dikirim",
          },
          selectionCriteria: "Kriteria pemilihan SMTP",
          widget: {
            title: "Kirim email uji coba",
            send: "Kirim email uji coba",
            sending: "Mengirim...",
            successMessage: "Email uji coba berhasil dikirim",
            sentTo: "Dikirim ke: ",
            subject: "Subjek: ",
            sentAt: "Waktu pengiriman: ",
            campaignConfig: "Pengaturan kampanye",
            sendAnother: "Kirim lagi",
          },
        },
      },
    },
  },
  create: {
    category: "Prospek",
    tags: {
      leads: "Prospek",
      create: "Buat",
    },

    enums: {
      leadSource: {
        website: "Situs web",
        socialMedia: "Media sosial",
        emailCampaign: "Kampanye email",
        referral: "Rujukan",
        csvImport: "Impor CSV",
      },
    },
    widget: {
      headerLeadCreated: "Prospek dibuat",
      headerCreateLead: "Buat prospek",
      subheaderFillDetails: "Isi detail di bawah ini",
      fallbackLeadName: "Prospek",
      buttonCopyId: "Salin ID",
      buttonViewLead: "Lihat prospek",
      buttonEditLead: "Edit prospek",
      buttonBackToList: "Kembali ke daftar",
    },
    post: {
      title: "Buat prospek",
      description: "Buat prospek baru di sistem",
      backButton: {
        label: "Kembali ke daftar prospek",
      },
      submitButton: {
        label: "Buat prospek",
        loadingText: "Membuat prospek...",
      },
      form: {
        title: "Formulir prospek baru",
        description: "Isi informasi untuk membuat prospek baru",
      },
      contactInfo: {
        title: "Informasi kontak",
        description: "Detail kontak utama prospek",
      },
      email: {
        label: "Alamat email",
        description: "Alamat email utama untuk menghubungi prospek",
        placeholder: "john@example.com",
      },
      businessName: {
        label: "Nama usaha",
        description: "Nama perusahaan atau usaha",
        placeholder: "Example Corp",
      },
      phone: {
        label: "Nomor telepon",
        description: "Nomor telepon kontak beserta kode negara",
        placeholder: "+1234567890",
      },
      website: {
        label: "Situs web",
        description: "URL situs perusahaan",
        placeholder: "https://example.com",
      },
      locationPreferences: {
        title: "Lokasi dan preferensi",
        description: "Preferensi lokasi dan bahasa",
      },
      country: {
        label: "Negara",
        description: "Lokasi usaha atau pasar yang dituju",
        placeholder: "Pilih negara",
      },
      language: {
        label: "Bahasa",
        description: "Bahasa pilihan untuk berkomunikasi",
        placeholder: "Pilih bahasa",
      },
      leadDetails: {
        title: "Detail prospek",
        description: "Informasi tambahan tentang prospek",
      },
      source: {
        label: "Sumber prospek",
        description: "Cara memperoleh prospek",
        placeholder: "Pilih sumber",
      },
      notes: {
        label: "Catatan",
        description: "Catatan atau komentar tambahan",
        placeholder: "Masukkan informasi tambahan...",
      },
      response: {
        title: "Prospek yang dibuat",
        description: "Detail prospek yang baru dibuat",
        summary: {
          title: "Ringkasan prospek",
          id: "ID prospek",
          businessName: "Nama usaha",
          email: "Alamat email",
          status: "Status prospek",
        },
        contactDetails: {
          title: "Detail kontak",
          phone: "Nomor telepon",
          website: "URL situs web",
          country: "Negara",
          language: "Bahasa",
        },
        trackingInfo: {
          title: "Informasi pelacakan",
          source: "Sumber prospek",
          emailsSent: "Jumlah email",
          currentCampaignStage: "Tahap kampanye",
        },
        metadata: {
          title: "Metadata",
          notes: "Catatan",
          createdAt: "Tanggal dibuat",
          updatedAt: "Terakhir diperbarui",
        },
      },
      errors: {
        unauthorized: {
          title: "Perlu autentikasi",
          description: "Autentikasi diperlukan untuk membuat prospek",
        },
        validation: {
          title: "Kesalahan validasi",
          description: "Informasi prospek tidak valid",
        },
        server: {
          title: "Kesalahan server",
          description:
            "Terjadi kesalahan internal pada server saat membuat prospek",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tidak dikenal saat membuat prospek",
        },
        network: {
          title: "Kesalahan jaringan",
          description: "Terjadi kesalahan jaringan saat membuat prospek",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Akses untuk membuat prospek ditolak",
        },
        notFound: {
          title: "Tidak ditemukan",
          description:
            "Data yang diperlukan untuk membuat prospek tidak ditemukan",
        },
        conflict: {
          title: "Konflik",
          description: "Prospek sudah ada atau terjadi konflik data",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description:
            "Ada perubahan pada formulir prospek yang belum disimpan",
        },
      },
      success: {
        title: "Prospek dibuat",
        description: "Prospek berhasil dibuat",
      },
    },
    email: {
      welcome: {
        subject: "Selamat datang di {{companyName}}",
        title: "Selamat datang di {{companyName}}, {{businessName}}!",
        preview: "Selamat datang! Ini cara memulainya.",
        greeting:
          "Selamat datang di {{companyName}}, {{businessName}}! Senang Anda bergabung.",
        defaultName: "teman baru",
        introduction:
          "Terima kasih atas minat Anda. Kami sudah menerima informasi Anda dan tim kami akan membacanya.",
        nextSteps: {
          title: "Apa langkah berikutnya?",
          step1Number: "1.",
          step1:
            "Langsung mulai chat. Tanpa pengaturan awal atau kartu pembayaran.",
          step2Number: "2.",
          step2: "Ada pertanyaan? Balas email ini. Tim kami akan membacanya.",
          step3Number: "3.",
          step3: "Kami akan membalas secepatnya.",
        },
        cta: {
          getStarted: "Mulai chat",
        },
        support:
          "Ada pertanyaan? Balas email ini atau hubungi kami di {{supportEmail}}",
        error: {
          noEmail:
            "Email sambutan gagal dikirim karena alamat email belum diisi",
        },
      },
      admin: {
        newLead: {
          subject: "Prospek baru: {{businessName}}",
          title: "Prospek baru dibuat",
          preview: "Prospek baru dari {{businessName}} perlu ditindaklanjuti",
          message:
            "Sistem baru saja mencatat prospek dari {{businessName}}. Mohon periksa.",
          leadDetails: "Detail prospek",
          businessName: "Nama usaha",
          email: "Email",
          phone: "Telepon",
          website: "Situs web",
          source: "Sumber",
          status: "Status",
          notes: "Catatan",
          notProvided: "Belum diisi",
          viewLead: "Lihat detail prospek",
          viewAllLeads: "Lihat semua prospek",
          error: {
            noData:
              "Notifikasi admin gagal dikirim karena data prospek belum tersedia",
          },
          defaultName: "Prospek baru",
        },
      },
      error: {
        general: {
          internal_server_error: "Terjadi kesalahan internal pada server",
        },
      },
    },
  },
  export: {
    category: "Prospek",
    tags: {
      leads: "Prospek",
      export: "Ekspor",
    },

    get: {
      title: "Ekspor prospek",
      description: "Ekspor data prospek ke file",
      form: {
        title: "Pengaturan ekspor",
        description: "Atur parameter dan filter untuk ekspor prospek",
      },
      format: {
        label: "Format ekspor",
        description: "Format file hasil ekspor",
      },
      status: {
        label: "Status prospek",
        description: "Saring berdasarkan status prospek",
      },
      country: {
        label: "Negara",
        description: "Saring berdasarkan negara",
        placeholder: "Pilih negara",
      },
      language: {
        label: "Bahasa",
        description: "Saring berdasarkan bahasa",
        placeholder: "Pilih bahasa",
      },
      source: {
        label: "Sumber prospek",
        description: "Saring berdasarkan sumber prospek",
        placeholder: "Pilih sumber",
      },
      search: {
        label: "Cari",
        description: "Cari prospek dengan kata kunci",
        placeholder: "Cari prospek...",
      },
      dateFrom: {
        label: "Tanggal mulai",
        description: "Ekspor prospek yang dibuat mulai tanggal ini",
      },
      dateTo: {
        label: "Tanggal akhir",
        description: "Ekspor prospek yang dibuat sampai tanggal ini",
      },
      includeMetadata: {
        label: "Sertakan metadata",
        description: "Sertakan waktu pembuatan dan pembaruan",
      },
      includeEngagementData: {
        label: "Sertakan data interaksi",
        description: "Sertakan pelacakan email dan data kampanye",
      },
      response: {
        title: "File ekspor",
        description: "File berisi data prospek hasil ekspor",
        fileName: "Nama file",
        fileContent: "Isi file (Base64)",
        mimeType: "Jenis MIME",
        totalRecords: "Jumlah data",
        exportedAt: "Waktu ekspor",
      },
      errors: {
        unauthorized: {
          title: "Perlu autentikasi",
          description: "Autentikasi diperlukan untuk mengekspor prospek",
        },
        validation: {
          title: "Kesalahan validasi",
          description: "Parameter atau filter ekspor tidak valid",
        },
        server: {
          title: "Kesalahan server",
          description: "Terjadi kesalahan internal pada server saat ekspor",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tidak dikenal saat ekspor",
        },
        network: {
          title: "Kesalahan jaringan",
          description: "Terjadi kesalahan jaringan saat ekspor",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Akses untuk mengekspor prospek ditolak",
        },
        notFound: {
          title: "Tidak ada data",
          description: "Tidak ada prospek yang cocok dengan kriteria ekspor",
        },
        conflict: {
          title: "Konflik",
          description: "Terjadi konflik data saat ekspor",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Ada perubahan pada formulir ekspor yang belum disimpan",
        },
      },
      success: {
        title: "Ekspor selesai",
        description: "Ekspor prospek berhasil",
      },
    },
    widget: {
      exportLeads: "Ekspor prospek",
      import: "Impor",
      viewList: "Lihat daftar",
      importLeadsTitle: "Impor prospek",
      viewLeadsListTitle: "Lihat daftar prospek",
      copyCsvTitle: "Salin isi CSV ke papan klip",
      generatingExport: "Menyiapkan file ekspor…",
      generatingExportHint: "Data dalam jumlah besar perlu waktu lebih lama",
      exportReady: "Hasil ekspor siap",
      fileReadyToDownload: "File siap diunduh",
      records: "Data",
      format: "Format",
      fileSize: "Ukuran file",
      copied: "Tersalin!",
      copy: "Salin",
      download: "Unduh",
      exportedAt: "Waktu ekspor:",
      nextSteps: "Langkah berikutnya:",
      viewLeads: "Lihat prospek",
      importLeads: "Impor prospek",
      configureExport: "Atur ekspor",
      configureExportHint:
        "Pilih format dan filter di bawah, lalu klik Ekspor untuk membuat file",
      formatLabel: "Format",
      formatHint: "Pilih CSV atau Excel (XLSX)",
      statusFilter: "Filter status",
      statusFilterHint: "Ekspor hanya prospek dengan status tertentu",
      dateRange: "Rentang tanggal",
      dateRangeHint: "Batasi ekspor ke rentang waktu tertentu",
      metadataEngagement: "Metadata dan interaksi",
      metadataEngagementHint:
        "Sertakan kolom tambahan jika perlu analisis lebih lanjut",
      viewLeadsList: "Lihat daftar prospek",
      excelSpreadsheet: "Lembar kerja Excel",
      csvFile: "File CSV",
    },
    enums: {
      exportFormat: {
        csv: "CSV",
        xlsx: "Excel",
      },
      leadStatus: {
        new: "Baru",
        pending: "Menunggu",
        campaignRunning: "Kampanye berjalan",
        websiteUser: "Pengguna situs",
        newsletterSubscriber: "Pelanggan buletin",
        inContact: "Sedang dihubungi",
        signedUp: "Sudah mendaftar",
        subscriptionConfirmed: "Langganan dikonfirmasi",
        unsubscribed: "Berhenti berlangganan",
        bounced: "Email terpental",
        invalid: "Tidak valid",
      },
      leadSource: {
        website: "Situs web",
        socialMedia: "Media sosial",
        emailCampaign: "Kampanye email",
        referral: "Rujukan",
        csvImport: "Impor CSV",
      },
    },
    headers: {
      email: "Email",
      businessName: "Nama usaha",
      contactName: "Nama kontak",
      phone: "Telepon",
      country: "Negara",
      language: "Bahasa",
      status: "Status",
      source: "Sumber",
      website: "Situs web",
      notes: "Catatan",
      campaignStage: "Tahap kampanye",
      emailsSent: "Email terkirim",
      emailsOpened: "Email dibuka",
      emailsClicked: "Email diklik",
      lastEmailSent: "Email terakhir dikirim",
      lastEngagement: "Interaksi terakhir",
      unsubscribedAt: "Waktu berhenti berlangganan",
      createdAt: "Waktu dibuat",
      updatedAt: "Waktu diperbarui",
      lastEngagementAt: "Interaksi terakhir",
      metadata: "Metadata",
      ipAddress: "Alamat IP",
      userAgent: "Agen pengguna",
      deviceType: "Jenis perangkat",
      browser: "Browser",
      os: "OS",
      referralCode: "Kode rujukan",
    },
  },
  import: {
    tags: {
      import: "Impor",
      leads: "Prospek",
      csv: "CSV",
    },

    category: "Impor data",
    post: {
      title: "Impor prospek",
      description: "Impor prospek dari file CSV",
      form: {
        title: "Pengaturan impor",
        description: "Atur parameter impor prospek",
      },
      file: {
        label: "File CSV",
        description: "Isi file CSV (dalam base64)",
        placeholder: "Tempel isi CSV dalam base64",
        helpText: "Unggah file CSV berisi data prospek",
      },
      fileName: {
        label: "Nama file",
        description: "Nama file CSV",
        placeholder: "leads.csv",
        helpText: "Masukkan nama file yang menjelaskan isinya",
      },
      skipDuplicates: {
        label: "Lewati duplikat",
        description: "Lewati prospek dengan alamat email yang sama",
        helpText:
          "Aktifkan untuk otomatis melewati alamat email yang sudah ada",
      },
      updateExisting: {
        label: "Perbarui data yang sudah ada",
        description: "Perbarui data prospek yang sudah ada",
        helpText: "Aktifkan untuk memperbarui prospek yang sudah ada",
      },
      defaultCountry: {
        label: "Negara bawaan",
        description:
          "Negara bawaan untuk prospek yang belum mencantumkan negara",
        helpText: "Pilih kode negara bawaan",
      },
      defaultLanguage: {
        label: "Bahasa bawaan",
        description:
          "Bahasa bawaan untuk prospek yang belum mencantumkan bahasa",
        helpText: "Pilih kode bahasa bawaan",
      },
      defaultStatus: {
        label: "Status bawaan",
        description: "Status bawaan untuk prospek hasil impor",
        helpText: "Pilih status awal untuk prospek baru",
      },
      defaultCampaignStage: {
        label: "Tahap kampanye bawaan",
        description: "Tahap kampanye email bawaan untuk prospek hasil impor",
        helpText: "Pilih tahap awal kampanye",
      },
      defaultSource: {
        label: "Sumber bawaan",
        description:
          "Sumber yang dicatat secara bawaan untuk prospek hasil impor",
        helpText: "Pilih sumber prospek untuk pelacakan",
      },
      useChunkedProcessing: {
        label: "Proses impor per bagian",
        description:
          "Bagi impor besar menjadi beberapa bagian dan proses di latar belakang",
        helpText: "Aktifkan untuk file dengan lebih dari 1.000 baris",
      },
      batchSize: {
        label: "Ukuran kelompok",
        description: "Jumlah baris yang diproses per bagian",
        helpText: "Saran: 2.000 baris per bagian",
      },
      response: {
        batchId: "ID kelompok",
        totalRows: "Jumlah baris",
        successfulImports: "Berhasil diimpor",
        failedImports: "Gagal diimpor",
        duplicateEmails: "Email duplikat",
        errors: "Kesalahan impor",
        summary: "Ringkasan impor",
        isChunkedProcessing: "Diproses per bagian",
        jobId: "ID tugas latar belakang",
      },
      errors: {
        validation: {
          title: "Kesalahan validasi",
          description: "Parameter impor atau format CSV tidak valid",
        },
        unauthorized: {
          title: "Perlu autentikasi",
          description: "Autentikasi diperlukan untuk mengimpor prospek",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Akses untuk mengimpor prospek ditolak",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "File CSV tidak ditemukan atau tidak valid",
        },
        conflict: {
          title: "Konflik",
          description: "Terjadi konflik data saat impor",
        },
        server: {
          title: "Kesalahan server",
          description: "Terjadi kesalahan internal pada server saat impor",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tidak dikenal saat impor",
        },
        network: {
          title: "Kesalahan jaringan",
          description: "Terjadi kesalahan jaringan saat impor",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Ada perubahan pada formulir impor yang belum disimpan",
        },
      },
      success: {
        title: "Impor dimulai",
        description: "Impor prospek berhasil dimulai",
      },
      widget: {
        headerTitle: "Impor prospek dari CSV",
        exportTemplateButton: "Ekspor templat",
        importGuideTitle: "Panduan impor",
        importGuideSubtitle: "Unggah file CSV dengan kolom berikut:",
        importGuideNote:
          "Hanya {{email}} yang wajib diisi. Kolom lain boleh dikosongkan. Sistem akan memakai nilai bawaan di bawah.",
        fileRequirementsTitle: "Persyaratan file",
        fileRequirementFormat:
          "Format: CSV (nilai dipisahkan koma, dengan pengodean UTF-8)",
        fileRequirementHeader: "Baris pertama harus berisi nama kolom",
        fileRequirementSize:
          "Ukuran maksimum yang disarankan: 50 MB per unggahan",
        fileRequirementChunked:
          "Untuk file dengan lebih dari sekitar 5.000 baris, aktifkan {{chunkedProcessing}} agar pemrosesan tidak melewati batas waktu",
        chunkedProcessingLabel: "Pemrosesan per bagian",
        downloadTemplateLink: "Unduh templat CSV",
        loadingText: "Mengimpor prospek…",
        backgroundProcessingTitle: "Pemrosesan di latar belakang",
        backgroundProcessingNote:
          "Impor besar masuk antrean dengan ID tugas {{jobId}}. Sistem memproses {{totalRows}} baris di latar belakang.",
        checkJobStatusButton: "Periksa status tugas",
        stopJobButton: "Hentikan tugas",
        retryFailedButton: "Coba lagi yang gagal",
        statTotalRows: "Jumlah baris",
        statImported: "Diimpor",
        statDuplicates: "Duplikat",
        statFailed: "Gagal",
        viewImportedLeadsButton: "Lihat prospek hasil impor",
        retryFailedWithCountButton: "Coba lagi yang gagal ({{count}})",
        summaryTitle: "Ringkasan",
        summaryNewLeads: "Prospek baru",
        summaryUpdated: "Diperbarui",
        summarySkipped: "Dilewati",
        successRateLabel: "Tingkat keberhasilan",
        importErrorsTitle: "{{count}} kesalahan impor",
        errorRowLabel: "Baris {{row}}",
        findLeadButton: "Cari prospek",
      },
    },
    process: {
      tag: "Pemrosesan impor",
      post: {
        title: "Proses tugas impor",
        titleShort: "Proses impor",
        description: "Proses tugas impor CSV yang menunggu",
        container: {
          title: "Pengaturan pemrosesan impor",
          description: "Atur parameter pemrosesan impor",
        },
        fields: {
          maxJobsPerRun: {
            label: "Batas tugas per eksekusi",
            description: "Jumlah maksimum tugas yang diproses per eksekusi",
          },
          maxRetriesPerJob: {
            label: "Batas percobaan ulang per tugas",
            description: "Jumlah maksimum percobaan ulang per tugas",
          },
          dryRun: {
            label: "Simulasi",
            description: "Jalankan tanpa mengubah data",
          },
          selfTaskId: {
            label: "ID tugas ini",
            description:
              "ID internal untuk pembersihan otomatis setelah tugas selesai",
          },
        },
        response: {
          jobsProcessed: "Tugas yang diproses",
          totalRowsProcessed: "Jumlah baris yang diproses",
          successfulImports: "Berhasil diimpor",
          failedImports: "Gagal diimpor",
        },
        errors: {
          unauthorized: {
            title: "Perlu autentikasi",
            description: "Perlu autentikasi",
          },
          forbidden: {
            title: "Akses ditolak",
            description: "Akses ditolak",
          },
          server: {
            title: "Kesalahan server",
            description: "Gagal memproses impor",
          },
          unknown: {
            title: "Kesalahan tidak dikenal",
            description: "Terjadi kesalahan tidak dikenal",
          },
          validation: {
            title: "Kesalahan validasi",
            description: "Parameter permintaan tidak valid",
          },
        },
        success: {
          title: "Pemrosesan impor selesai",
          description: "Tugas impor berhasil diproses",
        },
      },
    },
    widget: {
      header: {
        title: "Tugas impor",
        newImport: "Impor baru",
      },
      filter: {
        all: "Semua",
        completed: "Selesai",
        failed: "Gagal",
        pending: "Menunggu",
        running: "Sedang berjalan",
      },
      loading: "Memuat tugas impor…",
      empty: {
        title: "Belum ada tugas impor yang ditemukan",
        withFilter: "Coba filter lain atau mulai impor baru.",
        withoutFilter: "Mulai impor pertama untuk melihatnya di sini.",
        newImport: "Impor baru",
      },
    },
    jobs: {
      jobId: {
        category: "Impor data",
        tags: {
          leads: "Prospek",
          management: "Pengelolaan",
        },

        get: {
          title: "Ambil tugas impor",
          description: "Ambil detail tugas impor tertentu",
          actions: {
            retry: "Coba lagi",
            stop: "Hentikan",
            viewLeads: "Lihat prospek",
          },
          jobId: {
            label: "ID tugas",
            description: "ID unik untuk tugas impor",
          },
          form: {
            title: "Status tugas impor",
            description: "Status dan progres tugas impor saat ini",
          },
          response: {
            title: "Informasi tugas",
            description: "Detail tugas impor saat ini",
            info: {
              title: "Informasi tugas",
              description: "Detail dasar tugas",
            },
            id: {
              content: "ID tugas",
            },
            fileName: {
              content: "Nama file",
            },
            status: {
              content: "Status tugas",
            },
            progress: {
              title: "Progres impor",
              description: "Progres dan statistik impor saat ini",
            },
            totalRows: {
              content: "Jumlah baris",
            },
            processedRows: {
              content: "Baris yang diproses",
            },
            successfulImports: {
              content: "Berhasil diimpor",
            },
            failedImports: {
              content: "Gagal diimpor",
            },
            duplicateEmails: {
              content: "Email duplikat",
            },
            configuration: {
              title: "Pengaturan tugas",
              description: "Pengaturan tugas saat ini",
            },
            currentBatchStart: {
              content: "Baris awal kelompok saat ini",
            },
            batchSize: {
              content: "Ukuran kelompok",
            },
            retryCount: {
              content: "Jumlah percobaan ulang",
            },
            maxRetries: {
              content: "Batas percobaan ulang",
            },
            error: {
              content: "Pesan kesalahan",
            },
            timestamps: {
              title: "Waktu dan tanggal tugas",
              description: "Waktu setiap tahap tugas",
            },
            createdAt: {
              content: "Waktu dibuat",
            },
            updatedAt: {
              content: "Waktu diperbarui",
            },
            startedAt: {
              content: "Waktu mulai",
            },
            completedAt: {
              content: "Waktu selesai",
            },
          },
          errors: {
            validation: {
              title: "Kesalahan validasi",
              description: "ID tugas tidak valid",
            },
            unauthorized: {
              title: "Perlu autentikasi",
              description: "Autentikasi diperlukan untuk melihat tugas",
            },
            forbidden: {
              title: "Akses ditolak",
              description: "Anda tidak punya izin untuk melihat tugas ini",
            },
            notFound: {
              title: "Tugas tidak ditemukan",
              description: "Tidak ada tugas impor dengan ID ini",
            },
            server: {
              title: "Kesalahan server",
              description: "Gagal mengambil tugas",
            },
            unknown: {
              title: "Kesalahan tidak dikenal",
              description: "Terjadi kesalahan yang tidak terduga",
            },
            network: {
              title: "Kesalahan jaringan",
              description: "Gagal terhubung ke server",
            },
            unsavedChanges: {
              title: "Perubahan belum disimpan",
              description: "Ada perubahan yang belum disimpan",
            },
            conflict: {
              title: "Konflik",
              description: "Terjadi konflik saat mengambil tugas",
            },
          },
          success: {
            title: "Berhasil",
            description: "Tugas impor berhasil diambil",
          },
        },
        patch: {
          title: "Perbarui tugas impor",
          description: "Perbarui pengaturan tugas impor",
          jobId: {
            label: "ID tugas",
            description: "ID unik untuk tugas impor",
          },
          form: {
            title: "Perbarui pengaturan tugas",
            description: "Ubah pengaturan tugas impor",
          },
          settings: {
            title: "Pengaturan tugas",
            description: "Pengaturan untuk tugas impor",
          },
          batchSize: {
            label: "Ukuran kelompok",
            description: "Jumlah baris yang diproses per kelompok",
            placeholder: "100",
          },
          maxRetries: {
            label: "Batas percobaan ulang",
            description:
              "Jumlah maksimum percobaan ulang untuk baris yang gagal",
            placeholder: "3",
          },
          response: {
            title: "Informasi tugas terbaru",
            description: "Detail tugas impor yang sudah diperbarui",
            info: {
              title: "Informasi tugas",
              description: "Detail dasar tugas",
            },
            id: {
              content: "ID tugas",
            },
            fileName: {
              content: "Nama file",
            },
            status: {
              content: "Status tugas",
            },
            progress: {
              title: "Progres impor",
              description: "Progres dan statistik impor saat ini",
            },
            totalRows: {
              content: "Jumlah baris",
            },
            processedRows: {
              content: "Baris yang diproses",
            },
            successfulImports: {
              content: "Berhasil diimpor",
            },
            failedImports: {
              content: "Gagal diimpor",
            },
            duplicateEmails: {
              content: "Email duplikat",
            },
            configuration: {
              title: "Pengaturan tugas",
              description: "Pengaturan tugas saat ini",
            },
            currentBatchStart: {
              content: "Baris awal kelompok saat ini",
            },
            batchSize: {
              content: "Ukuran kelompok",
            },
            retryCount: {
              content: "Jumlah percobaan ulang",
            },
            maxRetries: {
              content: "Batas percobaan ulang",
            },
            error: {
              content: "Pesan kesalahan",
            },
            timestamps: {
              title: "Waktu dan tanggal tugas",
              description: "Waktu setiap tahap tugas",
            },
            createdAt: {
              content: "Waktu dibuat",
            },
            updatedAt: {
              content: "Waktu diperbarui",
            },
            startedAt: {
              content: "Waktu mulai",
            },
            completedAt: {
              content: "Waktu selesai",
            },
          },
          errors: {
            validation: {
              title: "Kesalahan validasi",
              description: "Data yang dimasukkan tidak valid",
            },
            unauthorized: {
              title: "Perlu autentikasi",
              description: "Autentikasi diperlukan untuk memperbarui tugas",
            },
            forbidden: {
              title: "Akses ditolak",
              description: "Anda tidak punya izin untuk memperbarui tugas ini",
            },
            notFound: {
              title: "Tugas tidak ditemukan",
              description: "Tidak ada tugas impor dengan ID ini",
            },
            server: {
              title: "Kesalahan server",
              description: "Gagal memperbarui tugas",
            },
            unknown: {
              title: "Kesalahan tidak dikenal",
              description: "Terjadi kesalahan yang tidak terduga",
            },
            network: {
              title: "Kesalahan jaringan",
              description: "Gagal terhubung ke server",
            },
            unsavedChanges: {
              title: "Perubahan belum disimpan",
              description: "Ada perubahan yang belum disimpan",
            },
            conflict: {
              title: "Konflik saat memperbarui",
              description: "Pengguna lain telah mengubah tugas ini",
            },
          },
          success: {
            title: "Berhasil",
            description: "Tugas impor berhasil diperbarui",
          },
        },
        delete: {
          title: "Hapus tugas impor",
          description: "Hapus satu tugas impor",
          jobId: {
            label: "ID tugas",
            description: "ID unik tugas impor yang akan dihapus",
          },
          form: {
            title: "Hapus tugas impor",
            description: "Konfirmasi penghapusan tugas impor",
          },
          response: {
            title: "Hasil penghapusan",
            description: "Hasil operasi penghapusan",
            success: {
              content: "Status keberhasilan",
            },
            message: {
              content: "Pesan penghapusan",
            },
          },
          errors: {
            validation: {
              title: "Kesalahan validasi",
              description: "ID tugas tidak valid",
            },
            unauthorized: {
              title: "Perlu autentikasi",
              description: "Autentikasi diperlukan untuk menghapus tugas",
            },
            forbidden: {
              title: "Akses ditolak",
              description: "Anda tidak punya izin untuk menghapus tugas ini",
            },
            notFound: {
              title: "Tugas tidak ditemukan",
              description: "Tidak ada tugas impor dengan ID ini",
            },
            server: {
              title: "Kesalahan server",
              description: "Gagal menghapus tugas",
            },
            unknown: {
              title: "Kesalahan tidak dikenal",
              description: "Terjadi kesalahan yang tidak terduga",
            },
            network: {
              title: "Kesalahan jaringan",
              description: "Gagal terhubung ke server",
            },
            unsavedChanges: {
              title: "Perubahan belum disimpan",
              description: "Ada perubahan yang belum disimpan",
            },
            conflict: {
              title: "Konflik saat menghapus",
              description: "Tugas yang sedang berjalan tidak bisa dihapus",
            },
          },
          success: {
            title: "Berhasil",
            description: "Tugas impor berhasil dihapus",
          },
        },
        retry: {
          category: "Impor data",
          tags: {
            leads: "Prospek",
            management: "Pengelolaan",
          },

          post: {
            title: "Coba lagi tugas impor",
            description: "Coba lagi tugas impor yang gagal",
            jobId: {
              label: "ID tugas",
              description: "ID unik tugas impor yang akan dicoba ulang",
            },
            form: {
              title: "Coba lagi tugas impor",
              description: "Jalankan kembali tugas impor yang gagal",
            },
            response: {
              title: "Hasil percobaan ulang",
              description: "Hasil upaya menjalankan ulang tugas",
              success: {
                content: "Status keberhasilan",
              },
              message: {
                content: "Pesan percobaan ulang",
              },
            },
            errors: {
              validation: {
                title: "Kesalahan validasi",
                description: "ID tugas tidak valid",
              },
              unauthorized: {
                title: "Perlu autentikasi",
                description: "Autentikasi diperlukan untuk mencoba lagi tugas",
              },
              forbidden: {
                title: "Akses ditolak",
                description:
                  "Anda tidak punya izin untuk mencoba lagi tugas ini",
              },
              notFound: {
                title: "Tugas tidak ditemukan",
                description: "Tidak ada tugas impor dengan ID ini",
              },
              server: {
                title: "Kesalahan server",
                description: "Gagal menjalankan ulang tugas",
              },
              unknown: {
                title: "Kesalahan tidak dikenal",
                description: "Terjadi kesalahan yang tidak terduga",
              },
              network: {
                title: "Kesalahan jaringan",
                description: "Gagal terhubung ke server",
              },
              unsavedChanges: {
                title: "Perubahan belum disimpan",
                description: "Ada perubahan yang belum disimpan",
              },
              conflict: {
                title: "Konflik saat mencoba lagi",
                description:
                  "Tugas yang sedang berjalan tidak bisa dicoba ulang",
              },
            },
            success: {
              title: "Berhasil",
              description: "Tugas impor berhasil dijalankan kembali",
            },
          },
          widget: {
            title: "Coba lagi tugas impor",
            successMessage: "Percobaan ulang tugas berhasil dimulai",
          },
        },
        stop: {
          category: "Impor data",
          tags: {
            leads: "Prospek",
            management: "Pengelolaan",
          },

          post: {
            title: "Hentikan tugas impor",
            description: "Hentikan satu tugas impor yang sedang berjalan",
            jobId: {
              label: "ID tugas",
              description: "ID unik tugas impor yang akan dihentikan",
            },
            form: {
              title: "Hentikan tugas impor",
              description: "Hentikan tugas impor yang sedang berjalan",
            },
            response: {
              title: "Hasil penghentian",
              description: "Hasil upaya menghentikan tugas",
              success: {
                content: "Status keberhasilan",
              },
              message: {
                content: "Pesan penghentian",
              },
            },
            errors: {
              validation: {
                title: "Kesalahan validasi",
                description: "ID tugas tidak valid",
              },
              unauthorized: {
                title: "Perlu autentikasi",
                description: "Autentikasi diperlukan untuk menghentikan tugas",
              },
              forbidden: {
                title: "Akses ditolak",
                description:
                  "Anda tidak punya izin untuk menghentikan tugas ini",
              },
              notFound: {
                title: "Tugas tidak ditemukan",
                description: "Tidak ada tugas impor dengan ID ini",
              },
              server: {
                title: "Kesalahan server",
                description: "Gagal menghentikan tugas",
              },
              unknown: {
                title: "Kesalahan tidak dikenal",
                description: "Terjadi kesalahan yang tidak terduga",
              },
              network: {
                title: "Kesalahan jaringan",
                description: "Gagal terhubung ke server",
              },
              unsavedChanges: {
                title: "Perubahan belum disimpan",
                description: "Ada perubahan yang belum disimpan",
              },
              conflict: {
                title: "Konflik saat menghentikan",
                description:
                  "Hanya tugas yang sedang berjalan yang bisa dihentikan",
              },
            },
            success: {
              title: "Berhasil",
              description: "Tugas impor berhasil dihentikan",
            },
          },
          widget: {
            title: "Hentikan tugas impor",
            successMessage: "Tugas berhasil dihentikan",
          },
        },
        widget: {
          status: {
            title: "Status tugas impor",
            loadingJobStatus: "Memuat status tugas…",
            totalRows: "Jumlah baris",
            processed: "Diproses",
            imported: "Diimpor",
            failed: "Gagal",
            duplicates: "Duplikat",
            progress: "Progres",
            configurationTitle: "Pengaturan",
            batchSize: "Ukuran kelompok",
            batchStart: "Baris awal kelompok",
            retries: "Percobaan ulang",
            timestampsTitle: "Tanggal dan waktu",
            created: "Dibuat",
            started: "Dimulai",
            completed: "Selesai",
            jobStatus: {
              enums: {
                csvImportJobStatus: {
                  pending: "Menunggu",
                  processing: "Pemrosesan",
                  completed: "Selesai",
                  failed: "Gagal",
                },
              },
            },
          },
          retry: {
            title: "Coba lagi tugas impor",
            loadingRetrying: "Mencoba lagi tugas…",
            successMessage: "Tugas berhasil dijalankan kembali",
            failureMessage: "Coba lagi yang gagal",
            viewJobStatus: "Lihat status tugas",
            viewLeads: "Lihat prospek",
          },
          stop: {
            title: "Hentikan tugas impor",
            loadingStopping: "Menghentikan tugas…",
            successMessage: "Tugas berhasil dihentikan",
            failureMessage: "Gagal menghentikan tugas",
            viewLeads: "Lihat prospek",
            startNewImport: "Mulai impor baru",
          },
        },
      },
    },
    status: {
      category: "Impor data",
      tags: {
        import: "Impor",
        jobs: "Tugas",
        list: "Daftar",
      },

      get: {
        title: "Status tugas impor",
        description: "Lihat daftar dan pantau tugas impor CSV",
        form: {
          title: "Filter tugas",
          description:
            "Saring tugas impor berdasarkan status dan atur pembagian halaman",
        },
        filters: {
          title: "Filter",
          description: "Opsi filter untuk tugas impor",
        },
        status: {
          label: "Status tugas",
          description: "Saring berdasarkan status tugas",
          placeholder: "Pilih status",
        },
        limit: {
          label: "Hasil per halaman",
          description: "Jumlah tugas yang ditampilkan",
          placeholder: "50",
        },
        offset: {
          label: "Ofset halaman",
          description: "Jumlah tugas yang dilewati",
          placeholder: "0",
        },
        response: {
          title: "Tugas impor",
          description: "Daftar tugas impor beserta status terkini",
          items: {
            title: "Daftar tugas",
          },
        },
        errors: {
          validation: {
            title: "Kesalahan validasi",
            description: "Parameter filter tidak valid",
          },
          unauthorized: {
            title: "Perlu autentikasi",
            description: "Autentikasi diperlukan untuk melihat tugas impor",
          },
          forbidden: {
            title: "Akses ditolak",
            description: "Akses ke tugas impor ditolak",
          },
          notFound: {
            title: "Tidak ditemukan",
            description: "Belum ada tugas impor yang ditemukan",
          },
          server: {
            title: "Kesalahan server",
            description:
              "Terjadi kesalahan internal pada server saat mengambil tugas",
          },
          unknown: {
            title: "Kesalahan tidak dikenal",
            description: "Terjadi kesalahan tidak dikenal",
          },
          network: {
            title: "Kesalahan jaringan",
            description: "Terjadi kesalahan jaringan saat mengambil tugas",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Ada perubahan yang belum disimpan",
          },
          conflict: {
            title: "Konflik",
            description: "Terjadi konflik data",
          },
        },
        success: {
          title: "Tugas berhasil diambil",
          description: "Daftar tugas impor berhasil diambil",
        },
      },
      widget: {
        status: {
          pending: "Menunggu",
          running: "Sedang berjalan",
          completed: "Selesai",
          failed: "Gagal",
          stopped: "Dihentikan",
        },
        filter: {
          all: "Semua",
          pending: "Menunggu",
          running: "Sedang berjalan",
          completed: "Selesai",
          failed: "Gagal",
        },
        progress: {
          rows: "baris",
        },
        job: {
          total: "Total:",
          processed: "Diproses:",
          ok: "Berhasil:",
          fail: "Gagal:",
          created: "Dibuat:",
          done: "Selesai:",
        },
        header: {
          title: "Tugas impor",
          newImport: "Impor baru",
        },
        loading: "Memuat tugas impor…",
        empty: {
          title: "Belum ada tugas impor yang ditemukan",
          withFilter: "Coba filter lain atau mulai impor baru.",
          withoutFilter: "Mulai impor pertama untuk melihatnya di sini.",
          newImport: "Impor baru",
        },
      },
    },
    csv: {
      post: {
        title: "Impor data CSV",
        description:
          "Impor data dari file CSV dengan pemrosesan dan validasi otomatis",
        form: {
          title: "Pengaturan impor CSV",
          description:
            "Sesuaikan pengaturan impor CSV dengan data yang diunggah",
        },
        fileSection: {
          title: "Unggah file",
          description: "Pilih file CSV dan jenis data tujuan",
        },
        file: {
          label: "File CSV",
          description: "Pilih file CSV untuk diunggah (maks. 10 MB)",
          placeholder: "Pilih file CSV...",
          helpText:
            "Format yang didukung adalah CSV dengan pemisah koma. Isi baris pertama dengan nama kolom.",
        },
        fileName: {
          label: "Nama file",
          description: "Nama impor untuk referensi",
          placeholder: "Misalnya, Impor Prospek Januari 2024",
        },
        domain: {
          label: "Jenis data impor",
          description: "Jenis data apa yang akan diimpor?",
          placeholder: "Pilih jenis data...",
        },
        processingSection: {
          title: "Opsi pemrosesan",
          description: "Atur cara memproses data",
        },
        skipDuplicates: {
          label: "Lewati duplikat",
          description: "Lewati data dengan alamat email duplikat",
          helpText: "Disarankan agar kontak yang sama tidak terimpor dua kali",
        },
        updateExisting: {
          label: "Perbarui data yang sudah ada",
          description: "Perbarui data yang sudah ada dengan data baru dari CSV",
          helpText:
            "Jika opsi ini dinonaktifkan, data yang sudah ada tetap sama",
        },
        useChunkedProcessing: {
          label: "Pemrosesan di latar belakang",
          description: "Proses file besar di latar belakang",
          helpText: "Disarankan untuk file dengan lebih dari 500 entri",
        },
        batchSize: {
          label: "Ukuran kelompok",
          description: "Jumlah entri yang diproses sekaligus",
          placeholder: "100",
          helpText: "Kelompok kecil lebih stabil. Kelompok besar lebih cepat.",
        },
        defaultsSection: {
          title: "Nilai bawaan (opsional)",
          description:
            "Tetapkan nilai bawaan untuk entri yang belum memuat informasi ini",
        },
        defaultCountry: {
          label: "Negara bawaan",
          description: "Negara untuk entri tanpa lokasi",
          placeholder: "Pilih negara...",
        },
        defaultLanguage: {
          label: "Bahasa bawaan",
          description: "Bahasa untuk entri tanpa preferensi bahasa",
          placeholder: "Pilih bahasa...",
        },
        response: {
          title: "Hasil impor",
          description: "Ringkasan impor CSV",
          basicResults: {
            title: "Hasil utama",
            description: "Statistik utama impor",
          },
          batchId: {
            label: "ID kelompok",
          },
          totalRows: {
            label: "Jumlah baris",
          },
          isChunkedProcessing: {
            label: "Pemrosesan di latar belakang",
          },
          jobId: {
            label: "ID tugas",
          },
          statistics: {
            title: "Statistik impor",
            description: "Rincian proses impor",
          },
          successfulImports: {
            label: "Berhasil diimpor",
          },
          failedImports: {
            label: "Gagal diimpor",
          },
          duplicateEmails: {
            label: "Email duplikat",
          },
          processingTimeMs: {
            label: "Waktu pemrosesan (ms)",
          },
          summary: {
            title: "Ringkasan impor",
            description: "Ringkasan hasil impor",
          },
          newRecords: {
            label: "Data baru",
          },
          updatedRecords: {
            label: "Data yang diperbarui",
          },
          skippedDuplicates: {
            label: "Duplikat yang dilewati",
          },
          errors: {
            title: "Detail kesalahan",
            row: {
              label: "Baris",
            },
            email: {
              label: "Email",
            },
            error: {
              label: "Kesalahan",
            },
          },
          nextSteps: {
            title: "Langkah berikutnya",
            item: {
              label: "Langkah berikutnya",
            },
          },
        },
        errors: {
          validation: {
            title: "Data impor tidak valid",
            description: "Periksa file CSV dan pengaturannya",
            emptyFile: "Isi file CSV wajib diisi",
            emptyFileName: "Beri nama impor ini",
            invalidDomain: "Pilih jenis data impor yang valid",
            invalidBatchSize: "Ukuran kelompok harus antara 10 dan 1.000",
            fileTooLarge:
              "Ukuran file melebihi 10 MB. Coba proses di latar belakang.",
          },
          unauthorized: {
            title: "Akses ditolak",
            description: "Anda tidak punya izin untuk mengimpor data",
          },
          fileTooLarge: {
            title: "File terlalu besar",
            description: "File yang dipilih melebihi batas ukuran 10 MB",
          },
          server: {
            title: "Impor gagal",
            description: "Gagal memproses impor. Coba lagi.",
          },
          network: {
            title: "Kesalahan jaringan",
            description: "Koneksi jaringan terputus saat impor",
          },
          forbidden: {
            title: "Akses ditolak",
            description: "Anda tidak punya izin untuk menjalankan impor ini",
          },
          notFound: {
            title: "Tidak ditemukan",
            description: "Data untuk impor tidak ditemukan",
          },
          unknown: {
            title: "Kesalahan tidak dikenal",
            description: "Terjadi kesalahan yang tidak terduga",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Ada perubahan yang belum disimpan",
          },
          conflict: {
            title: "Konflik data",
            description: "Terjadi konflik dengan data yang sudah ada",
          },
        },
        success: {
          title: "Impor berhasil",
          description: "Data CSV berhasil diimpor",
        },
      },
    },
    enum: {
      status: {
        pending: {
          label: "Menunggu",
          description: "Tugas menunggu giliran untuk diproses",
        },
        processing: {
          label: "Pemrosesan",
          description: "Tugas sedang diproses",
        },
        completed: {
          label: "Selesai",
          description: "Tugas berhasil diselesaikan",
        },
        failed: {
          label: "Gagal",
          description: "Tugas mengalami kesalahan",
        },
        cancelled: {
          label: "Dibatalkan",
          description: "Pengguna membatalkan tugas",
        },
        paused: {
          label: "Dijeda",
          description: "Pemrosesan tugas dijeda sementara",
        },
      },
      domain: {
        leads: {
          label: "Prospek",
          description: "Calon pelanggan dan kontak bisnis",
        },
        contacts: {
          label: "Kontak",
          description: "Informasi kontak umum dan buku alamat",
        },
        businessData: {
          label: "Data usaha",
          description: "Informasi perusahaan dan profil usaha",
        },
        emails: {
          label: "Daftar email",
          description: "Daftar dan kampanye pemasaran lewat email",
        },
        users: {
          label: "Pengguna",
          description: "Pengguna sistem dan informasi akun",
        },
        templates: {
          label: "Templat",
          description: "Templat dan isi email",
        },
      },
      format: {
        csv: {
          label: "File CSV",
          description: "Nilai dengan pemisah koma (paling umum)",
        },
        xlsx: {
          label: "File Excel",
          description: "Lembar kerja Microsoft Excel",
        },
        json: {
          label: "File JSON",
          description: "Data dalam format JavaScript Object Notation",
        },
        tsv: {
          label: "File TSV",
          description: "Nilai dengan pemisah tab",
        },
      },
      processing: {
        immediate: {
          label: "Proses sekarang",
          description: "Langsung proses file (paling cepat)",
        },
        background: {
          label: "Latar belakang",
          description: "Proses di latar belakang (untuk file besar)",
        },
        scheduled: {
          label: "Jadwalkan nanti",
          description: "Jadwalkan pemrosesan pada waktu tertentu",
        },
      },
      errorType: {
        validation: {
          label: "Kesalahan validasi",
          description: "Data tidak memenuhi format atau aturan yang berlaku",
        },
        duplicate: {
          label: "Data duplikat",
          description: "Entri sudah ada di sistem",
        },
        format: {
          label: "Kesalahan format",
          description: "Format file salah atau file rusak",
        },
        processing: {
          label: "Kesalahan pemrosesan",
          description: "Terjadi kesalahan saat memproses data",
        },
        system: {
          label: "Kesalahan sistem",
          description: "Kesalahan internal sistem",
        },
      },
      batchSize: {
        small: {
          label: "Kecil (50)",
          description: "Cocok untuk uji coba atau impor kecil",
        },
        medium: {
          label: "Sedang (100)",
          description: "Disarankan untuk sebagian besar impor",
        },
        large: {
          label: "Besar (250)",
          description: "Cocok untuk file besar dengan data sederhana",
        },
        xlarge: {
          label: "Sangat besar (500)",
          description: "Untuk file sangat besar (pengguna mahir)",
        },
      },
    },
    nextSteps: {
      reviewErrors: "Baca detail kesalahan untuk mengetahui penyebabnya",
      checkDuplicates: "Coba sesuaikan pengaturan untuk menangani duplikat",
      reviewLeads: "Periksa hasil impor di bagian pengelolaan prospek",
      startCampaign: "Coba mulai kampanye email untuk prospek baru",
      reviewContacts: "Periksa hasil impor di bagian kontak",
      organizeContacts: "Kelompokkan kontak atau beri tag",
      reviewImported: "Periksa hasil impor di bagian terkait",
      monitorProgress: "Pantau progres di riwayat tugas",
      checkJobsList: "Buka daftar tugas untuk melihat status terperinci",
    },
    errors: {
      cancel: {
        server: "Gagal membatalkan tugas impor",
      },
      retry: {
        server: "Gagal mencoba ulang tugas impor",
      },
      delete: {
        server: "Gagal menghapus tugas impor",
      },
      status: {
        server: "Gagal mengambil status tugas",
      },
    },
    error: {
      default: "Terjadi kesalahan",
    },
    enums: {
      csvImportJobStatus: {
        pending: "Menunggu",
        processing: "Pemrosesan",
        completed: "Selesai",
        failed: "Gagal",
      },
      csvImportJobAction: {
        retry: "Coba lagi",
        delete: "Hapus",
        stop: "Hentikan",
      },
      importMode: {
        createOnly: "Buat saja",
        updateOnly: "Perbarui saja",
        createOrUpdate: "Buat atau perbarui",
        skipDuplicates: "Lewati duplikat",
      },
      importFormat: {
        csv: "CSV",
        tsv: "TSV",
        json: "JSON",
      },
      importProcessingType: {
        immediate: "Langsung",
        chunked: "Per bagian",
        scheduled: "Terjadwal",
      },
      importErrorType: {
        validationError: "Kesalahan validasi",
        duplicateEmail: "Email duplikat",
        invalidFormat: "Format tidak valid",
        missingRequiredField: "Kolom wajib belum diisi",
        processingError: "Kesalahan pemrosesan",
        systemError: "Kesalahan sistem",
      },
      batchProcessingStatus: {
        pending: "Menunggu",
        processing: "Pemrosesan",
        completed: "Selesai",
        failed: "Gagal",
        retrying: "Mencoba lagi",
      },
      importPriority: {
        low: "Rendah",
        normal: "Normal",
        high: "Tinggi",
        urgent: "Mendesak",
      },
      importSource: {
        webUpload: "Unggah lewat web",
        apiUpload: "Unggah lewat API",
        scheduledImport: "Impor terjadwal",
        bulkOperation: "Operasi massal",
      },
      csvDelimiter: {
        comma: "Koma",
        semicolon: "Titik koma",
        tab: "Tab",
        pipe: "Garis tegak",
      },
      importValidationLevel: {
        strict: "Ketat",
        moderate: "Sedang",
        lenient: "Longgar",
      },
      importNotificationType: {
        email: "Email",
        inApp: "Dalam aplikasi",
        webhook: "Webhook",
        none: "Tidak ada",
      },
      leadStatus: {
        new: "Baru",
        pending: "Menunggu",
        campaignRunning: "Kampanye berjalan",
        websiteUser: "Pengguna situs",
        newsletterSubscriber: "Pelanggan buletin",
        inContact: "Sedang dihubungi",
        signedUp: "Sudah mendaftar",
        subscriptionConfirmed: "Langganan dikonfirmasi",
        unsubscribed: "Berhenti berlangganan",
        bounced: "Email terpental",
        invalid: "Tidak valid",
      },
      emailCampaignStage: {
        notStarted: "Belum dimulai",
        initial: "Kontak pertama",
        followup1: "Tindak lanjut 1",
        followup2: "Tindak lanjut 2",
        followup3: "Tindak lanjut 3",
        nurture: "Pemeliharaan hubungan",
        reactivation: "Pengaktifan kembali",
      },
      leadSource: {
        website: "Situs web",
        socialMedia: "Media sosial",
        emailCampaign: "Kampanye email",
        referral: "Rujukan",
        csvImport: "Impor CSV",
      },
    },
  },
  lead: {
    id: {
      category: "Prospek",
      tags: {
        leads: "Prospek",
        management: "Pengelolaan",
      },

      get: {
        title: "Ambil detail prospek",
        description: "Ambil informasi terperinci tentang satu prospek",
        backButton: {
          label: "Kembali ke daftar prospek",
        },
        editButton: {
          label: "Edit prospek",
        },
        deleteButton: {
          label: "Hapus prospek",
        },
        id: {
          label: "ID prospek",
          description: "ID unik prospek",
        },
        form: {
          title: "Permintaan detail prospek",
          description: "Parameter permintaan untuk mengambil informasi prospek",
        },
        response: {
          title: "Informasi prospek",
          description: "Detail lengkap dan riwayat prospek",
          basicInfo: {
            title: "Informasi dasar",
            description: "Identitas dan status utama prospek",
          },
          id: {
            content: "ID prospek",
          },
          email: {
            content: "Alamat email",
          },
          businessName: {
            content: "Nama usaha",
          },
          contactName: {
            content: "Nama kontak",
          },
          status: {
            content: "Status prospek",
          },
          contactDetails: {
            title: "Detail kontak",
            description: "Informasi kontak dan preferensi",
          },
          phone: {
            content: "Nomor telepon",
          },
          website: {
            content: "URL situs web",
          },
          country: {
            content: "Negara",
          },
          language: {
            content: "Bahasa",
          },
          campaignTracking: {
            title: "Pelacakan kampanye",
            description: "Informasi pelacakan dan kampanye email",
          },
          source: {
            content: "Sumber prospek",
          },
          currentCampaignStage: {
            content: "Tahap kampanye saat ini",
          },
          emailJourneyVariant: {
            content: "Varian alur email",
          },
          emailsSent: {
            content: "Email terkirim",
          },
          lastEmailSentAt: {
            content: "Email terakhir dikirim",
          },
          engagement: {
            title: "Metrik interaksi",
            description: "Data interaksi dengan email",
          },
          emailsOpened: {
            content: "Email dibuka",
          },
          emailsClicked: {
            content: "Email diklik",
          },
          lastEngagementAt: {
            content: "Interaksi terakhir",
          },
          unsubscribedAt: {
            content: "Waktu berhenti berlangganan",
          },
          conversion: {
            title: "Pelacakan konversi",
            description: "Pantau konversi dan pencapaian prospek",
          },
          convertedUserId: {
            content: "ID pengguna hasil konversi",
          },
          convertedAt: {
            content: "Waktu konversi",
          },
          signedUpAt: {
            content: "Waktu pendaftaran",
          },
          subscriptionConfirmedAt: {
            content: "Waktu konfirmasi langganan",
          },
          metadata: {
            title: "Informasi tambahan",
            description: "Catatan dan metadata",
            content: "Metadata",
          },
          notes: {
            content: "Catatan",
          },
          createdAt: {
            content: "Waktu dibuat",
          },
          updatedAt: {
            content: "Waktu diperbarui",
          },
          identity: {
            title: "Perangkat dan identitas",
            description: "Informasi pelacakan identitas dan perangkat",
          },
          ipAddress: {
            content: "Alamat IP",
          },
          userAgent: {
            content: "Agen pengguna",
          },
          deviceType: {
            content: "Jenis perangkat",
          },
          browser: {
            content: "Browser",
          },
          os: {
            content: "Sistem operasi",
          },
          referralCode: {
            content: "Kode rujukan",
          },
          lifecycle: {
            title: "Siklus prospek",
            description: "Waktu kejadian lain dalam siklus prospek",
          },
          bouncedAt: {
            content: "Waktu email terpental",
          },
          invalidAt: {
            content: "Waktu ditandai tidak valid",
          },
          campaignStartedAt: {
            content: "Waktu mulai kampanye",
          },
          linkedLeads: {
            title: "Prospek tertaut",
            description: "Prospek yang teridentifikasi sebagai orang yang sama",
            linkedLeadId: {
              content: "ID prospek tertaut",
            },
            linkReason: {
              content: "Alasan penautan",
            },
            linkedAt: {
              content: "Waktu penautan",
            },
            email: {
              content: "Email",
            },
            businessName: {
              content: "Nama usaha",
            },
            status: {
              content: "Status",
            },
            ipAddress: {
              content: "Alamat IP",
            },
            userAgent: {
              content: "Agen pengguna",
            },
            createdAt: {
              content: "Waktu dibuat",
            },
          },
          linkedUsers: {
            title: "Akun pengguna tertaut",
            description: "Akun pengguna yang terkait dengan prospek ini",
            userId: {
              content: "ID pengguna",
            },
            linkReason: {
              content: "Alasan penautan",
            },
            linkedAt: {
              content: "Waktu penautan",
            },
            email: {
              content: "Email",
            },
            publicName: {
              content: "Nama tampilan",
            },
          },
          referralHistory: {
            title: "Riwayat rujukan",
            description: "Kode rujukan yang diklik prospek sebelum mendaftar",
            code: {
              content: "Kode rujukan",
            },
            ownerUserId: {
              content: "Pemilik kode",
            },
            clickedAt: {
              content: "Waktu klik",
            },
          },
        },
        errors: {
          validation: {
            title: "Kesalahan validasi",
            description: "ID prospek tidak valid",
          },
          unauthorized: {
            title: "Perlu autentikasi",
            description: "Autentikasi diperlukan untuk melihat detail prospek",
          },
          forbidden: {
            title: "Akses ditolak",
            description: "Anda tidak punya izin untuk melihat prospek ini",
          },
          notFound: {
            title: "Prospek tidak ditemukan",
            description: "Tidak ada prospek dengan ID ini",
          },
          server: {
            title: "Kesalahan server",
            description: "Gagal mengambil detail prospek",
          },
          unknown: {
            title: "Kesalahan tidak dikenal",
            description: "Terjadi kesalahan yang tidak terduga",
          },
          network: {
            title: "Kesalahan jaringan",
            description: "Gagal terhubung ke server",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Ada perubahan yang belum disimpan",
          },
          conflict: {
            title: "Konflik data",
            description: "Data prospek telah berubah",
          },
        },
        success: {
          title: "Berhasil",
          description: "Detail prospek berhasil diambil",
        },
      },
      patch: {
        title: "Perbarui prospek",
        description: "Perbarui informasi dan status prospek",
        backButton: {
          label: "Kembali ke detail prospek",
        },
        deleteButton: {
          label: "Hapus prospek",
        },
        submitButton: {
          label: "Perbarui prospek",
          loadingText: "Memperbarui prospek...",
        },
        id: {
          label: "ID prospek",
          description: "ID unik prospek yang akan diperbarui",
        },
        form: {
          title: "Perbarui prospek",
          description: "Ubah informasi prospek",
        },
        updates: {
          title: "Pembaruan prospek",
          description: "Kolom yang diperbarui",
        },
        basicInfo: {
          title: "Informasi dasar",
          description: "Perbarui informasi utama prospek",
        },
        email: {
          label: "Alamat email",
          description: "Alamat email prospek",
          placeholder: "email@example.com",
        },
        businessName: {
          label: "Nama usaha",
          description: "Nama usaha",
          placeholder: "Acme Corporation",
        },
        contactName: {
          label: "Nama kontak",
          description: "Kontak utama",
          placeholder: "John Doe",
        },
        status: {
          label: "Status prospek",
          description: "Status prospek saat ini",
          placeholder: "Pilih status",
        },
        contactDetails: {
          title: "Detail kontak",
          description: "Perbarui informasi kontak",
        },
        phone: {
          label: "Nomor telepon",
          description: "Nomor telepon kontak",
          placeholder: "+1234567890",
        },
        website: {
          label: "Situs web",
          description: "URL situs usaha",
          placeholder: "https://example.com",
        },
        country: {
          label: "Negara",
          description: "Negara tempat usaha beroperasi",
          placeholder: "Pilih negara",
        },
        language: {
          label: "Bahasa",
          description: "Bahasa pilihan",
          placeholder: "Pilih bahasa",
        },
        campaignManagement: {
          title: "Kelola kampanye",
          description: "Kelola pengaturan kampanye",
        },
        source: {
          label: "Sumber prospek",
          description: "Asal prospek",
          placeholder: "Pilih sumber",
        },
        currentCampaignStage: {
          label: "Tahap kampanye",
          description: "Tahap kampanye email saat ini",
          placeholder: "Pilih tahap",
        },
        additionalDetails: {
          title: "Detail tambahan",
          description: "Catatan dan metadata",
        },
        notes: {
          label: "Catatan",
          description: "Catatan internal tentang prospek",
          placeholder: "Tambahkan catatan di sini",
        },
        metadata: {
          label: "Metadata",
          description: "Metadata tambahan (JSON)",
          placeholder: '{"key": "value"}',
        },
        convertedUserId: {
          label: "ID pengguna hasil konversi",
          description: "ID akun pengguna hasil konversi",
          placeholder: "ID pengguna",
        },
        subscriptionConfirmedAt: {
          label: "Waktu konfirmasi langganan",
          description: "Tanggal konfirmasi langganan",
          placeholder: "Pilih tanggal",
        },
        response: {
          title: "Prospek yang diperbarui",
          description: "Informasi prospek yang diperbarui",
          basicInfo: {
            title: "Informasi dasar",
            description: "Informasi utama prospek yang diperbarui",
          },
          id: {
            content: "ID prospek",
          },
          email: {
            content: "Alamat email",
          },
          businessName: {
            content: "Nama usaha",
          },
          contactName: {
            content: "Nama kontak",
          },
          status: {
            content: "Status prospek",
          },
          contactDetails: {
            title: "Detail kontak",
            description: "Informasi kontak yang diperbarui",
          },
          phone: {
            content: "Nomor telepon",
          },
          website: {
            content: "URL situs web",
          },
          country: {
            content: "Negara",
          },
          language: {
            content: "Bahasa",
          },
          campaignTracking: {
            title: "Pelacakan kampanye",
            description: "Informasi kampanye yang diperbarui",
          },
          source: {
            content: "Sumber prospek",
          },
          currentCampaignStage: {
            content: "Tahap kampanye saat ini",
          },
          emailJourneyVariant: {
            content: "Varian alur email",
          },
          emailsSent: {
            content: "Email terkirim",
          },
          lastEmailSentAt: {
            content: "Email terakhir dikirim",
          },
          engagement: {
            title: "Metrik interaksi",
            description: "Data interaksi email",
          },
          emailsOpened: {
            content: "Email dibuka",
          },
          emailsClicked: {
            content: "Email diklik",
          },
          lastEngagementAt: {
            content: "Interaksi terakhir",
          },
          unsubscribedAt: {
            content: "Waktu berhenti berlangganan",
          },
          conversion: {
            title: "Pelacakan konversi",
            description: "Pelacakan pencapaian konversi",
          },
          convertedUserId: {
            content: "ID pengguna hasil konversi",
          },
          convertedAt: {
            content: "Waktu konversi",
          },
          signedUpAt: {
            content: "Waktu pendaftaran",
          },
          subscriptionConfirmedAt: {
            content: "Waktu konfirmasi langganan",
          },
          metadata: {
            title: "Informasi tambahan",
            description: "Catatan dan metadata",
            content: "Metadata",
          },
          notes: {
            content: "Catatan",
          },
          createdAt: {
            content: "Waktu dibuat",
          },
          updatedAt: {
            content: "Waktu diperbarui",
          },
        },
        errors: {
          validation: {
            title: "Kesalahan validasi",
            description: "Data yang dimasukkan tidak valid",
          },
          unauthorized: {
            title: "Perlu autentikasi",
            description: "Autentikasi diperlukan untuk memperbarui prospek",
          },
          forbidden: {
            title: "Akses ditolak",
            description: "Anda tidak punya izin untuk memperbarui prospek ini",
          },
          notFound: {
            title: "Prospek tidak ditemukan",
            description: "Tidak ada prospek dengan ID ini",
          },
          conflict: {
            title: "Konflik saat memperbarui",
            description: "Pengguna lain telah mengubah prospek ini",
          },
          server: {
            title: "Kesalahan server",
            description: "Gagal memperbarui prospek",
          },
          unknown: {
            title: "Kesalahan tidak dikenal",
            description: "Terjadi kesalahan yang tidak terduga",
          },
          network: {
            title: "Kesalahan jaringan",
            description: "Gagal terhubung ke server",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Ada perubahan yang belum disimpan",
          },
        },
        success: {
          title: "Berhasil",
          description: "Prospek berhasil diperbarui",
        },
      },
      post: {
        title: "[id]",
        description: "Endpoint [id]",
        form: {
          title: "Pengaturan [id]",
          description: "Atur parameter [id]",
        },
        response: {
          title: "Respons",
          description: "Data respons [id]",
        },
        errors: {
          unauthorized: {
            title: "Perlu autentikasi",
            description: "Perlu autentikasi",
          },
          validation: {
            title: "Kesalahan validasi",
            description: "Parameter permintaan tidak valid",
          },
          server: {
            title: "Kesalahan server",
            description: "Terjadi kesalahan internal pada server",
          },
          unknown: {
            title: "Kesalahan tidak dikenal",
            description: "Terjadi kesalahan tidak dikenal",
          },
          network: {
            title: "Kesalahan jaringan",
            description: "Terjadi kesalahan jaringan",
          },
          forbidden: {
            title: "Akses ditolak",
            description: "Akses ditolak",
          },
          notFound: {
            title: "Tidak ditemukan",
            description: "Data tidak ditemukan",
          },
          conflict: {
            title: "Konflik",
            description: "Terjadi konflik data",
          },
        },
        success: {
          title: "Berhasil",
          description: "Operasi berhasil",
        },
      },
      enums: {
        leadStatus: {
          new: "Baru",
          pending: "Menunggu",
          campaignRunning: "Kampanye berjalan",
          websiteUser: "Pengguna situs",
          newsletterSubscriber: "Pelanggan buletin",
          inContact: "Sedang dihubungi",
          signedUp: "Sudah mendaftar",
          subscriptionConfirmed: "Langganan dikonfirmasi",
          unsubscribed: "Berhenti berlangganan",
          bounced: "Email terpental",
          invalid: "Tidak valid",
        },
        leadSource: {
          website: "Situs web",
          referral: "Rujukan",
          socialMedia: "Media sosial",
          emailCampaign: "Kampanye email",
          csvImport: "Impor CSV",
          api: "API",
          manual: "Manual",
          other: "Lainnya",
        },
        emailCampaignStage: {
          notStarted: "Belum dimulai",
          initial: "Kontak pertama",
          followup1: "Tindak lanjut 1",
          followup2: "Tindak lanjut 2",
          followup3: "Tindak lanjut 3",
          nurture: "Pemeliharaan hubungan",
          reactivation: "Pengaktifan kembali",
        },
        emailJourneyVariant: {
          uncensoredConvert: "Penggemar AI tanpa sensor",
          sideHustle: "Penghasilan tambahan",
          quietRecommendation: "Rekomendasi singkat",
        },
      },
      widget: {
        loading: "Memuat prospek...",
        notFound: "Prospek tidak ditemukan.",
        back: "Kembali",
        leadFallbackTitle: "Prospek",
        edit: "Edit",
        delete: "Hapus",
        converted: "Sudah dikonversi",
        quickActions: "Tindakan cepat",
        editLead: "Edit prospek",
        sendTestEmail: "Kirim email uji coba",
        viewInSearch: "Lihat di hasil pencarian",
        userProfile: "Profil pengguna",
        userDetail: "Detail pengguna",
        creditHistory: "Riwayat kredit",
        campaignFunnel: "Alur konversi kampanye",
        sourceLabel: "Sumber:",
        lastEmailLabel: "Email terakhir:",
        campaignPerformance: "Performa kampanye",
        emailsSent: "Email terkirim",
        opened: "Dibuka",
        clicked: "Diklik",
        openRate: "Tingkat buka email",
        clickRate: "Tingkat klik",
        clickToOpenRate: "Tingkat klik setelah dibuka",
        contactDetails: "Detail kontak",
        country: "Negara",
        language: "Bahasa",
        engagement: "Interaksi",
        emailsOpened: "Email dibuka",
        emailsClicked: "Email diklik",
        lastEngagement: "Interaksi terakhir",
        unsubscribed: "Berhenti berlangganan",
        conversion: "Konversi",
        signedUp: "Sudah mendaftar",
        convertedAt: "Waktu konversi",
        subscriptionConfirmed: "Langganan dikonfirmasi",
        convertedUserId: "ID pengguna hasil konversi",
        activeSubscriberSince: "Aktif berlangganan sejak",
        viewUserProfile: "Lihat profil pengguna",
        viewUserDetail: "Lihat detail pengguna",
        notesAndMetadata: "Catatan dan metadata",
        notes: "Catatan",
        metadata: "Metadata",
        created: "Dibuat",
        lastUpdated: "Terakhir diperbarui",
        daysOld: "hari sejak dibuat",
        lastEngaged: "Interaksi terakhir",
        ago: "yang lalu",
        variant: "Varian:",
        copyEmail: "email",
        copyId: "ID",
        copyPhone: "telepon",
        copyUserId: "ID pengguna",
        stageNotStarted: "Belum dimulai",
        stageInitial: "Awal",
        stageFollowup1: "Tindak lanjut 1",
        stageFollowup2: "Tindak lanjut 2",
        stageFollowup3: "Tindak lanjut 3",
        stageNurture: "Pemeliharaan hubungan",
        stageReactivation: "Pengaktifan kembali",
        tabOverview: "Ringkasan",
        tabDetails: "Detail",
        tabIdentity: "Identitas",
        tabBasic: "Dasar",
        tabCampaign: "Kampanye",
        tabAdvanced: "Lanjutan",
        deviceIdentity: "Perangkat dan identitas",
        ipAddress: "Alamat IP",
        userAgent: "Agen pengguna",
        deviceType: "Jenis perangkat",
        browser: "Browser",
        os: "Sistem operasi",
        referralCode: "Kode rujukan",
        lifecycleTimestamps: "Siklus prospek",
        bouncedAt: "Waktu email terpental",
        invalidAt: "Waktu ditandai tidak valid",
        campaignStartedAt: "Waktu mulai kampanye",
        linkedLeadsSection: "Prospek tertaut",
        linkedLeadsEmpty: "Tidak ada prospek tertaut",
        linkedUsersSection: "Akun pengguna tertaut",
        linkedUsersEmpty: "Tidak ada akun pengguna tertaut",
        linkReason: "Alasan penautan:",
        linkedAt: "Waktu penautan:",
        copyIp: "IP",
        copyLinkedLeadId: "ID prospek",
        copyUserId2: "ID pengguna",
      },
      delete: {
        title: "Hapus prospek",
        description: "Hapus satu prospek dari sistem",
        container: {
          title: "Hapus prospek",
          description: "Hapus prospek ini secara permanen?",
        },
        backButton: {
          label: "Kembali ke detail prospek",
        },
        submitButton: {
          label: "Hapus prospek",
          loadingText: "Menghapus prospek...",
        },
        actions: {
          delete: "Hapus prospek",
          deleting: "Menghapus prospek...",
        },
        id: {
          label: "ID prospek",
          description: "ID unik prospek yang akan dihapus",
        },
        errors: {
          validation: {
            title: "Kesalahan validasi",
            description: "ID prospek tidak valid",
          },
          unauthorized: {
            title: "Perlu autentikasi",
            description: "Autentikasi diperlukan untuk menghapus prospek",
          },
          forbidden: {
            title: "Akses ditolak",
            description: "Anda tidak punya izin untuk menghapus prospek ini",
          },
          notFound: {
            title: "Prospek tidak ditemukan",
            description: "Tidak ada prospek dengan ID ini",
          },
          conflict: {
            title: "Konflik saat menghapus",
            description:
              "Prospek ini masih terkait dengan data lain sehingga tidak bisa dihapus",
          },
          server: {
            title: "Kesalahan server",
            description: "Gagal menghapus prospek",
          },
          unknown: {
            title: "Kesalahan tidak dikenal",
            description: "Terjadi kesalahan yang tidak terduga",
          },
          network: {
            title: "Kesalahan jaringan",
            description: "Gagal terhubung ke server",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Ada perubahan yang belum disimpan",
          },
        },
        success: {
          title: "Prospek dihapus",
          description: "Prospek berhasil dihapus",
        },
      },
    },
  },
  list: {
    category: "Prospek",
    tags: {
      leads: "Prospek",
      management: "Pengelolaan",
    },

    get: {
      title: "Daftar prospek",
      description: "Ambil daftar prospek per halaman dengan filter",
      createButton: {
        label: "Buat prospek",
      },
      form: {
        title: "Filter daftar prospek",
        description: "Atur filter daftar prospek",
      },
      actions: {
        refresh: "Muat ulang",
        refreshing: "Memuat ulang...",
      },
      page: {
        label: "Nomor halaman",
        description: "Nomor halaman hasil",
        placeholder: "Masukkan nomor halaman",
      },
      limit: {
        label: "Hasil per halaman",
        description: "Jumlah hasil yang ditampilkan per halaman",
        placeholder: "Masukkan batas",
      },
      status: {
        label: "Status prospek",
        description: "Saring berdasarkan status prospek",
        placeholder: "Pilih status",
      },
      currentCampaignStage: {
        label: "Tahap kampanye",
        description: "Saring berdasarkan tahap kampanye saat ini",
        placeholder: "Pilih tahap kampanye",
      },
      source: {
        label: "Sumber prospek",
        description: "Saring berdasarkan sumber prospek",
        placeholder: "Pilih sumber",
      },
      country: {
        label: "Negara",
        description: "Saring berdasarkan negara",
        placeholder: "Pilih negara",
      },
      language: {
        label: "Bahasa",
        description: "Saring berdasarkan bahasa",
        placeholder: "Pilih bahasa",
      },
      search: {
        label: "Cari",
        description: "Cari prospek berdasarkan nama, email, atau usaha",
        placeholder: "Masukkan kata kunci",
      },
      searchPagination: {
        title: "Pencarian dan halaman",
        description: "Pengaturan pencarian dan pembagian halaman",
      },
      statusFilters: {
        title: "Filter status dan kampanye",
        description: "Saring berdasarkan status, tahap kampanye, dan sumber",
      },
      locationFilters: {
        title: "Filter lokasi",
        description: "Saring berdasarkan negara dan bahasa",
      },
      sortingOptions: {
        title: "Opsi pengurutan",
        description: "Atur pengurutan hasil",
      },
      sortBy: {
        label: "Urutkan menurut",
        description: "Kolom yang menjadi dasar pengurutan hasil",
        placeholder: "Pilih kolom pengurutan",
      },
      sortOrder: {
        label: "Arah pengurutan",
        description: "Arah pengurutan hasil",
        placeholder: "Pilih arah pengurutan",
      },
      response: {
        title: "Hasil pengambilan daftar prospek",
        description: "Daftar prospek per halaman beserta metadata",
        leads: {
          title: "Detail prospek",
          description: "Informasi tiap prospek",
          id: "ID prospek",
          email: "Alamat email",
          businessName: "Nama usaha",
          contactName: "Nama kontak",
          phone: "Nomor telepon",
          website: "Situs web",
          country: "Negara",
          language: "Bahasa",
          status: "Status",
          source: "Sumber",
          notes: "Catatan",
          convertedUserId: "ID pengguna hasil konversi",
          convertedAt: "Waktu konversi",
          signedUpAt: "Waktu pendaftaran",
          subscriptionConfirmedAt: "Waktu konfirmasi langganan",
          currentCampaignStage: "Tahap kampanye saat ini",
          emailsSent: "Email terkirim",
          lastEmailSentAt: "Waktu pengiriman email terakhir",
          unsubscribedAt: "Waktu berhenti berlangganan",
          emailsOpened: "Email dibuka",
          emailsClicked: "Email diklik",
          lastEngagementAt: "Waktu interaksi terakhir",
          metadata: "Metadata",
          createdAt: "Waktu dibuat",
          updatedAt: "Waktu diperbarui",
        },
        total: "Jumlah prospek",
        page: "Halaman ini",
        limit: "Jumlah per halaman",
        totalPages: "Jumlah halaman",
      },
      errors: {
        unauthorized: {
          title: "Perlu autentikasi",
          description: "Autentikasi diperlukan untuk melihat daftar prospek",
        },
        validation: {
          title: "Kesalahan validasi",
          description: "Parameter filter tidak valid",
        },
        server: {
          title: "Kesalahan server",
          description:
            "Terjadi kesalahan internal pada server saat mengambil daftar prospek",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description:
            "Terjadi kesalahan tidak dikenal saat mengambil daftar prospek",
        },
        network: {
          title: "Kesalahan jaringan",
          description:
            "Terjadi kesalahan jaringan saat mengambil daftar prospek",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Akses ke daftar prospek ditolak",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Prospek tidak ditemukan",
        },
        conflict: {
          title: "Konflik",
          description: "Terjadi konflik data saat mengambil daftar prospek",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Ada perubahan pada daftar prospek yang belum disimpan",
        },
      },
      success: {
        title: "Berhasil",
        description: "Daftar prospek berhasil diambil",
      },
      emptySearch: "Tidak ada prospek yang cocok dengan filter",
      emptyState: "Belum ada prospek",
    },
    widget: {
      converted: "Sudah dikonversi",
      emailsSent: "{{count}} email terkirim",
      openRate: "Tingkat buka email {{percent}}%",
      clicks: "{{count}} klik",
      stats: "Statistik",
      graphs: "Grafik",
      search: "Cari",
      export: "Ekspor",
      import: "Impor",
      batch: "Massal",
      refresh: "Muat ulang",
      view: "Lihat",
      edit: "Edit",
      delete: "Hapus",
      allSources: "Semua sumber",
      clearSearch: "Hapus kata kunci",
      clearStatusFilter: "Hapus filter status",
      clearSourceFilter: "Hapus filter sumber",
      addLead: "Tambah prospek",
      importCsv: "Impor CSV",
      pagination: "Halaman {{page}} dari {{totalPages}} · {{total}} prospek",
      tabAll: "Semua",
      tabNew: "Baru",
      tabCampaign: "Kampanye",
      tabConfirmed: "Dikonfirmasi",
      tabUnsubscribed: "Berhenti berlangganan",
      tabBounced: "Email terpental",
      sortNewest: "Terbaru dulu",
      sortOldest: "Terlama dulu",
      sortEmailsSentHigh: "Email terkirim (terbanyak dulu)",
      sortEmailsSentLow: "Email terkirim (tersedikit dulu)",
      sortBusinessNameAZ: "Nama usaha (A-Z)",
      sortBusinessNameZA: "Nama usaha (Z-A)",
      linkedCount: "{{count}} tertaut",
      hasLinkedUser: "Pengguna",
      referralCode: "Kode rujukan",
    },
  },
  search: {
    category: "Kelola prospek",
    tags: {
      leads: "Prospek",
      search: "Cari",
    },
    get: {
      title: "Cari prospek",
      description: "Cari prospek dengan filter dan lihat hasil per halaman",
      form: {
        title: "Formulir pencarian prospek",
        description: "Masukkan kriteria pencarian prospek",
      },
      search: {
        label: "Kata kunci",
        description:
          "Kata kunci untuk mencari berdasarkan email, nama usaha, atau catatan",
        placeholder: "Masukkan kata kunci...",
      },
      status: {
        label: "Filter status",
        description: "Saring prospek berdasarkan status",
      },
      limit: {
        label: "Batas hasil",
        description: "Jumlah maksimum hasil yang ditampilkan (1-100)",
      },
      offset: {
        label: "Ofset hasil",
        description: "Jumlah hasil yang dilewati saat berpindah halaman",
      },
      response: {
        title: "Hasil pencarian",
        description: "Hasil pencarian per halaman beserta data prospek",
        leads: {
          title: "Prospek",
          item: "Prospek",
        },
        total: "Jumlah hasil",
        hasMore: "Masih ada hasil lain",
      },
      errors: {
        unauthorized: {
          title: "Perlu autentikasi",
          description: "Autentikasi diperlukan untuk mencari prospek",
        },
        validation: {
          title: "Kesalahan validasi",
          description: "Parameter pencarian tidak valid",
        },
        server: {
          title: "Kesalahan server",
          description:
            "Terjadi kesalahan internal pada server saat mencari prospek",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tidak dikenal saat mencari prospek",
        },
        network: {
          title: "Kesalahan jaringan",
          description: "Terjadi kesalahan jaringan saat mencari prospek",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Akses untuk mencari prospek ditolak",
        },
        notFound: {
          title: "Tidak ada hasil",
          description: "Tidak ada prospek yang cocok dengan kriteria pencarian",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description:
            "Ada perubahan pada formulir pencarian yang belum disimpan",
        },
        conflict: {
          title: "Konflik",
          description: "Terjadi konflik data saat mencari prospek",
        },
      },
      success: {
        title: "Pencarian selesai",
        description: "Pencarian prospek berhasil",
      },
    },
    widget: {
      title: "Cari prospek",
      filterLabel: "Filter:",
      clearFilter: "Hapus",
      noResultsTitle: "Tidak ada hasil yang ditemukan",
      noResultsSubtitle:
        "Cari berdasarkan email, nama usaha, atau nomor telepon",
      createLead: "Buat prospek",
      noLeadsMatchFilter:
        "Tidak ada prospek yang cocok dengan filter yang dipilih.",
      clearFilters: "Hapus filter",
      loadMore: "Muat lebih banyak",
      openRateSuffix: "% dibuka",
      noEmails: "belum ada email",
      converted: "Sudah dikonversi",
      emailsSentSuffix: "terkirim",
      copyEmailTitle: "Salin email",
      editLeadTitle: "Edit prospek",
      deleteLeadTitle: "Hapus prospek",
      statusNew: "Baru",
      statusPending: "Menunggu",
      statusCampaign: "Kampanye",
      statusWebUser: "Pengguna situs",
      statusNewsletter: "Buletin",
      statusInContact: "Sedang dihubungi",
      statusSignedUp: "Sudah mendaftar",
      statusSubscribed: "Berlangganan",
      statusUnsub: "Berhenti langganan",
      statusBounced: "Email terpental",
      statusInvalid: "Tidak valid",
    },
  },
  stats: {
    title: "Statistik prospek",
    description: "Statistik dan analitik prospek lengkap beserta data historis",
    category: "Kelola prospek",
    tags: {
      leads: "Prospek",
      statistics: "Statistik",
      analytics: "Analitik",
    },
    container: {
      title: "Filter statistik",
      description: "Atur filter dan tampilan statistik prospek",
    },
    refresh: "Muat ulang",
    sections: {
      timeFilters: "Periode dan rentang tanggal",
      comparison: "Pengaturan perbandingan",
      leadFilters: "Filter prospek",
      engagement: "Filter interaksi",
      conversion: "Filter konversi",
      dataCompleteness: "Kelengkapan data",
      additional: "Filter tambahan",
      searchSort: "Pencarian dan pengurutan",
    },
    timePeriod: {
      label: "Periode",
      description: "Pilih periode pengelompokan statistik",
      hour: "Jam",
      day: "Hari",
      week: "Minggu",
      month: "Bulan",
      quarter: "Kuartal",
      year: "Tahun",
    },
    dateRangePreset: {
      label: "Pilihan rentang tanggal",
      description: "Pilih rentang tanggal yang tersedia",
    },
    dateRange: {
      today: "Hari ini",
      yesterday: "Kemarin",
      last7Days: "7 hari terakhir",
      last30Days: "30 hari terakhir",
      last90Days: "90 hari terakhir",
      thisWeek: "Minggu ini",
      lastWeek: "Minggu lalu",
      thisMonth: "Bulan ini",
      lastMonth: "Bulan lalu",
      thisQuarter: "Kuartal ini",
      lastQuarter: "Kuartal lalu",
      thisYear: "Tahun ini",
      lastYear: "Tahun lalu",
      custom: "Rentang khusus",
    },
    dateFrom: {
      label: "Tanggal mulai",
      description: "Tanggal mulai penghitungan statistik",
    },
    dateTo: {
      label: "Tanggal akhir",
      description: "Tanggal akhir penghitungan statistik",
    },
    chartType: {
      label: "Jenis grafik",
      description: "Pilih jenis grafik untuk menampilkan data",
      line: "Grafik garis",
      bar: "Grafik batang",
      area: "Grafik area",
      pie: "Diagram lingkaran",
      donut: "Diagram donat",
    },
    includeComparison: {
      label: "Sertakan perbandingan",
      description: "Bandingkan dengan periode sebelumnya",
    },
    comparisonPeriod: {
      label: "Periode pembanding",
      description: "Pilih periode pembanding",
    },
    status: {
      label: "Status prospek",
      description: "Saring berdasarkan status prospek",
    },
    source: {
      label: "Sumber prospek",
      description: "Saring berdasarkan sumber prospek",
    },
    country: {
      ...regionalCountryNames("id"),
      label: "Negara",
      description: "Saring berdasarkan negara",
      all: "Semua negara",
      de: "Jerman",
      pl: "Polandia",
      fr: "Prancis",
      global: "Global",
    },
    language: {
      it: "Italia",
      es: "Spanyol",
      sk: "Slowakia",
      label: "Bahasa",
      description: "Saring berdasarkan bahasa pilihan",
      all: "Semua bahasa",
      en: "Inggris",
      de: "Jerman",
      pl: "Polandia",
      fr: "Prancis",
    },
    campaignStage: {
      label: "Tahap kampanye",
      description: "Saring berdasarkan tahap kampanye email",
    },
    hasEngagement: {
      label: "Pernah berinteraksi",
      description: "Saring prospek yang pernah berinteraksi dengan email",
    },
    minEmailsOpened: {
      label: "Batas minimum email yang dibuka",
      description: "Jumlah minimum email yang dibuka",
    },
    minEmailsClicked: {
      label: "Batas minimum email yang diklik",
      description: "Jumlah minimum email yang diklik",
    },
    isConverted: {
      label: "Sudah dikonversi",
      description: "Saring prospek yang sudah dikonversi",
    },
    hasSignedUp: {
      label: "Sudah mendaftar",
      description: "Saring prospek yang sudah mendaftar",
    },
    hasConfirmedSubscription: {
      label: "Langganan sudah dikonfirmasi",
      description: "Saring prospek dengan langganan yang sudah dikonfirmasi",
    },
    hasBusinessName: {
      label: "Ada nama usaha",
      description: "Saring prospek yang mencantumkan nama usaha",
    },
    hasContactName: {
      label: "Ada nama kontak",
      description: "Saring prospek yang mencantumkan nama kontak",
    },
    hasPhone: {
      label: "Ada nomor telepon",
      description: "Saring prospek yang mencantumkan nomor telepon",
    },
    hasWebsite: {
      label: "Ada situs web",
      description: "Saring prospek yang mencantumkan situs web",
    },
    hasNotes: {
      label: "Ada catatan",
      description: "Saring prospek yang punya catatan",
    },
    sortBy: {
      label: "Urutkan menurut",
      description: "Kolom yang menjadi dasar pengurutan hasil",
    },
    sortOrder: {
      label: "Arah pengurutan",
      description: "Urutan naik atau turun",
    },
    limit: {
      label: "Batas hasil",
      description: "Jumlah maksimum hasil",
    },
    hasUserId: {
      label: "Ada ID pengguna",
      description: "Saring prospek yang tertaut ke ID pengguna",
    },
    emailVerified: {
      label: "Email terverifikasi",
      description: "Saring berdasarkan status verifikasi email",
    },
    journeyVariant: {
      label: "Varian alur",
      description: "Saring berdasarkan varian alur email",
    },
    minEmailsSent: {
      label: "Batas minimum email terkirim",
      description: "Jumlah minimum email yang dikirim ke prospek",
    },
    createdAfter: {
      label: "Dibuat setelah",
      description: "Saring prospek yang dibuat setelah tanggal ini",
    },
    createdBefore: {
      label: "Dibuat sebelum",
      description: "Saring prospek yang dibuat sebelum tanggal ini",
    },
    updatedAfter: {
      label: "Diperbarui setelah",
      description: "Saring prospek yang diperbarui setelah tanggal ini",
    },
    updatedBefore: {
      label: "Diperbarui sebelum",
      description: "Saring prospek yang diperbarui sebelum tanggal ini",
    },
    search: {
      label: "Cari",
      description: "Cari prospek berdasarkan email, nama, atau nama usaha",
      placeholder: "Cari prospek...",
    },
    engagementLevel: {
      high: "Interaksi tinggi",
      medium: "Interaksi sedang",
      low: "Interaksi rendah",
      none: "Belum ada interaksi",
    },
    response: {
      overview: "Ringkasan",
      emailPerformance: "Performa email",
      conversionRates: "Tingkat konversi",
      activityTimeline: "Linimasa aktivitas",
      campaignDistribution: "Sebaran kampanye",
      geographicDistribution: "Sebaran lokasi dan sumber",
      dataQuality: "Kualitas data",
      performanceMetrics: "Metrik performa",
      engagementLevels: "Tingkat interaksi",
      conversionFunnel: "Alur konversi",
      totalLeads: "Jumlah prospek",
      newLeads: "Prospek baru",
      activeLeads: "Prospek aktif",
      inactiveLeads: "Prospek tidak aktif",
      leadsByStatus: "Prospek menurut status",
      leadsBySource: "Prospek menurut sumber",
      leadsByCountry: "Prospek menurut negara",
      leadsByLanguage: "Prospek menurut bahasa",
      websiteUserLeads: "Pengguna situs",
      newsletterSubscriberLeads: "Pelanggan buletin",
      convertedLeads: "Prospek yang sudah dikonversi",
      consultationBookedLeads: "Konsultasi dijadwalkan",
      signedUpLeads: "Prospek yang sudah mendaftar",
      subscriptionConfirmedLeads: "Langganan dikonfirmasi",
      unsubscribedLeads: "Prospek yang berhenti berlangganan",
      bounces: "Email terpental",
      qualifiedLeads: "Prospek yang memenuhi syarat",
      nonQualifiedLeads: "Prospek yang tidak memenuhi syarat",
      nurturingLeads: "Prospek yang sedang dibina",
      engagedLeads: "Prospek yang berinteraksi",
      leadsWithEmailEngagement: "Pernah berinteraksi dengan email",
      leadsWithoutEmailEngagement: "Belum berinteraksi dengan email",
      averageEmailEngagementScore: "Rata-rata interaksi email",
      totalEmailEngagements: "Jumlah interaksi email",
      signupRate: "Tingkat pendaftaran",
      subscriptionConfirmationRate: "Tingkat konfirmasi langganan",
      dataCompletenessRate: "Kelengkapan data",
      leadsWithBusinessName: "Ada nama usaha",
      leadsWithContactName: "Ada nama kontak",
      leadsWithPhone: "Ada nomor telepon",
      leadsWithWebsite: "Ada situs web",
      leadsWithNotes: "Ada catatan",
      averageBusinessDataCompleteness: "Rata-rata kelengkapan data usaha",
      leadsByCampaignStage: "Prospek menurut tahap kampanye",
      leadsInActiveCampaigns: "Dalam kampanye aktif",
      leadsNotInCampaigns: "Di luar kampanye",
      recentLeads: "Prospek terbaru",
      topLeadsByEngagement: "Prospek dengan interaksi terbanyak",
      mostActiveLeads: "Prospek paling aktif",
      recentConversions: "Konversi terbaru",
      recentSignups: "Pendaftaran terbaru",
      timeSeriesData: "Data deret waktu",
      comparisonData: "Data pembanding",
      averageTimeToConversion: "Rata-rata waktu hingga konversi",
      averageTimeToConsultation: "Rata-rata waktu hingga konsultasi",
      averageTimeToSignup: "Rata-rata waktu hingga pendaftaran",
      topPerformingCampaigns: "Kampanye dengan performa terbaik",
      topPerformingSources: "Sumber dengan performa terbaik",
      topPerformingCountries: "Negara dengan performa terbaik",
      conversionRate: "Tingkat konversi",
      consultationBookingRate: "Tingkat pemesanan konsultasi",
      averageOpenRate: "Rata-rata tingkat buka email",
      averageClickRate: "Rata-rata tingkat klik",
      campaignRunningLeads: "Dalam kampanye berjalan",
      bouncedLeads: "Prospek dengan email terpental",
      invalidLeads: "Prospek tidak valid",
      totalEmailsSent: "Jumlah email terkirim",
      totalEmailsOpened: "Jumlah email dibuka",
      totalEmailsClicked: "Jumlah email diklik",
      averageEmailsPerLead: "Rata-rata email per prospek",
      leadVelocity: "Laju pertumbuhan prospek",
      leadsCreatedToday: "Prospek dibuat hari ini",
      leadsCreatedThisWeek: "Prospek dibuat minggu ini",
      leadsCreatedThisMonth: "Prospek dibuat bulan ini",
      leadsUpdatedToday: "Prospek diperbarui hari ini",
      leadsUpdatedThisWeek: "Prospek diperbarui minggu ini",
      leadsUpdatedThisMonth: "Prospek diperbarui bulan ini",
      leadsByJourneyVariant: "Prospek menurut varian alur",
      historicalData: "Data historis",
      groupedStats: "Statistik per kelompok",
      recentActivity: "Aktivitas terbaru",
      metadata: "Informasi laporan",
      generatedAt: "Waktu pembuatan laporan",
      dataRange: "Rentang data",
      data: "Data statistik",
      campaignName: "Kampanye",
      leadsGenerated: "Prospek",
      openRate: "Tingkat buka email",
      clickRate: "Tingkat klik",
      source: "Sumber",
      qualityScore: "Skor kualitas",
      activityType: "Aktivitas",
      email: "Email",
      businessName: "Usaha",
      timestamp: "Waktu",
      status: "Status",
    },
    errors: {
      unauthorized: {
        title: "Perlu autentikasi",
        description: "Autentikasi diperlukan untuk melihat statistik prospek",
      },
      validation: {
        title: "Kesalahan validasi",
        description: "Parameter permintaan statistik tidak valid",
      },
      server: {
        title: "Kesalahan server",
        description:
          "Terjadi kesalahan internal pada server saat mengambil statistik prospek",
      },
      unknown: {
        title: "Kesalahan tidak dikenal",
        description:
          "Terjadi kesalahan yang tidak terduga saat mengambil statistik",
      },
      network: {
        title: "Kesalahan jaringan",
        description: "Terjadi kesalahan jaringan saat mengambil statistik",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Akses ke statistik prospek ditolak",
      },
      notFound: {
        title: "Tidak ada data",
        description: "Tidak ada data statistik yang cocok dengan kriteria",
      },
      conflict: {
        title: "Konflik",
        description: "Terjadi konflik data saat membuat statistik",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Ada perubahan pada filter statistik yang belum disimpan",
      },
    },
    success: {
      title: "Statistik selesai dihitung",
      description: "Statistik prospek berhasil diambil",
    },
    widget: {
      title: "Statistik prospek",
      refresh: "Muat ulang",
      viewAllLeads: "Lihat semua prospek",
      searchLeads: "Cari prospek",
      export: "Ekspor",
      import: "Impor",
      batchUpdate: "Perbarui massal",
      totalLeads: "Jumlah prospek",
      activeLeads: "Prospek aktif",
      converted: "Sudah dikonversi",
      conversionRate: "Tingkat konversi",
      openRate: "Tingkat buka email",
      clickRate: "Tingkat klik",
      unsubscribeRate: "Tingkat berhenti berlangganan",
      newThisMonth: "Baru (30 hari)",
      newLeadsTimeline: "Linimasa prospek baru",
      today: "Hari ini",
      thisWeek: "Minggu ini",
      thisMonth: "Bulan ini",
      conversionFunnel: "Alur konversi",
      funnelTotalLeads: "Jumlah prospek",
      funnelCampaignRunning: "Kampanye berjalan",
      funnelSignedUp: "Sudah mendaftar",
      funnelSubscriptionConfirmed: "Langganan dikonfirmasi",
      byStatus: "Menurut status",
      clickToFilter: "(klik untuk menyaring)",
      bySource: "Menurut sumber",
      byCountry: "Menurut negara",
      byCampaignStage: "Menurut tahap kampanye",
      topPerformingCampaigns: "Kampanye dengan performa terbaik",
      topSources: "Sumber teratas",
      viewAll: "Lihat semua",
      recentActivity: "Aktivitas terbaru",
      filters: "Filter",
      applyFilters: "Terapkan filter",
      openRateSuffix: "% dibuka",
      conversionRateSuffix: "% konversi",
      emDash: "–",
      dateSeparator: "–",
    },
    enums: {
      sortOrder: {
        asc: "Naik",
        desc: "Turun",
      },
      leadSortField: {
        email: "Email",
        businessName: "Nama usaha",
        createdAt: "Tanggal dibuat",
        updatedAt: "Tanggal diperbarui",
        lastEngagementAt: "Interaksi terakhir",
      },
      leadStatusFilter: {
        all: "Semua",
        new: "Baru",
        pending: "Menunggu",
        campaignRunning: "Kampanye berjalan",
        websiteUser: "Pengguna situs",
        newsletterSubscriber: "Pelanggan buletin",
        inContact: "Sedang dihubungi",
        signedUp: "Sudah mendaftar",
        subscriptionConfirmed: "Langganan dikonfirmasi",
        unsubscribed: "Berhenti berlangganan",
        bounced: "Email terpental",
        invalid: "Tidak valid",
      },
      emailCampaignStageFilter: {
        all: "Semua",
        notStarted: "Belum dimulai",
        initial: "Kontak pertama",
        followup1: "Tindak lanjut 1",
        followup2: "Tindak lanjut 2",
        followup3: "Tindak lanjut 3",
        nurture: "Pemeliharaan hubungan",
        reactivation: "Pengaktifan kembali",
      },
      leadSourceFilter: {
        all: "Semua",
        website: "Situs web",
        socialMedia: "Media sosial",
        emailCampaign: "Kampanye email",
        referral: "Rujukan",
        csvImport: "Impor CSV",
      },
    },
  },
  tracking: {
    engagement: {
      category: "Pelacakan prospek",
      tags: {
        tracking: "Pelacakan",
        engagement: "Interaksi",
      },
      post: {
        title: "Catat interaksi prospek",
        description: "Catat satu kejadian interaksi baru untuk prospek",
        form: {
          title: "Formulir interaksi prospek",
          description: "Catat detail interaksi prospek",
        },
        leadId: {
          label: "ID prospek",
          description: "ID unik prospek",
          placeholder: "Masukkan ID prospek",
          helpText: "UUID prospek yang interaksinya akan dilacak",
        },
        engagementType: {
          label: "Jenis interaksi",
          description: "Jenis kejadian interaksi",
          placeholder: "Pilih jenis interaksi",
          helpText: "Bentuk interaksi yang dicatat",
        },
        campaignId: {
          label: "ID kampanye",
          description: "ID kampanye terkait",
          placeholder: "Masukkan ID kampanye",
          helpText: "Kampanye yang terkait dengan interaksi ini (opsional)",
        },
        metadata: {
          label: "Metadata",
          description: "Metadata interaksi tambahan",
          placeholder: "Masukkan metadata dalam format JSON",
          helpText: "Data khusus tentang interaksi ini",
        },
        userId: {
          label: "ID pengguna",
          description: "ID pengguna terkait",
          placeholder: "Masukkan ID pengguna",
          helpText:
            "ID pengguna jika prospek terkait dengan pengguna (opsional)",
        },
        response: {
          id: "ID interaksi",
          leadId: "ID prospek",
          engagementType: "Jenis interaksi",
          campaignId: "ID kampanye",
          metadata: "Metadata",
          timestamp: "Tanggal dan waktu",
          ipAddress: "Alamat IP",
          userAgent: "Agen pengguna",
          createdAt: "Waktu dibuat",
          leadCreated: "Prospek dibuat",
          relationshipEstablished: "Tautan berhasil dibuat",
        },
        errors: {
          unauthorized: {
            title: "Perlu autentikasi",
            description: "Perlu autentikasi",
          },
          validation: {
            title: "Kesalahan validasi",
            description: "Parameter permintaan tidak valid",
          },
          server: {
            title: "Kesalahan server",
            description: "Terjadi kesalahan internal pada server",
          },
          unknown: {
            title: "Kesalahan tidak dikenal",
            description: "Terjadi kesalahan tidak dikenal",
          },
          forbidden: {
            title: "Akses ditolak",
            description: "Akses ditolak",
          },
          notFound: {
            title: "Tidak ditemukan",
            description: "Data tidak ditemukan",
          },
          conflict: {
            title: "Konflik",
            description: "Terjadi konflik data",
          },
          network: {
            title: "Kesalahan jaringan",
            description: "Terjadi kesalahan jaringan",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Ada perubahan yang belum disimpan",
          },
        },
        success: {
          title: "Interaksi dicatat",
          description: "Interaksi prospek berhasil dicatat",
        },
      },
      get: {
        title: "Lacak klik prospek",
        description: "Lacak klik prospek dan alihkan ke URL tujuan",
        form: {
          title: "Parameter pelacakan klik",
          description:
            "Parameter untuk melacak klik dan mengalihkan pengunjung",
        },
        id: {
          label: "ID prospek",
          description: "ID unik prospek",
          placeholder: "Masukkan ID prospek",
          helpText: "UUID prospek yang kliknya akan dilacak",
        },
        stage: {
          label: "Tahap kampanye",
          description: "Tahap kampanye email",
          placeholder: "Pilih tahap kampanye",
          helpText: "Tahap kampanye yang terkait dengan klik ini (opsional)",
        },
        source: {
          label: "Sumber prospek",
          description: "Sumber prospek",
          placeholder: "Pilih sumber prospek",
          helpText: "Asal prospek",
        },
        url: {
          label: "URL tujuan",
          description: "URL tujuan setelah pelacakan",
          placeholder: "Masukkan URL tujuan",
          helpText: "URL yang akan dibuka setelah pengalihan",
        },
        ref: {
          label: "ID referensi",
          description: "ID referensi untuk pelacakan",
          placeholder: "Masukkan ID referensi",
          helpText: "ID referensi untuk konteks pelacakan tambahan (opsional)",
        },
        response: {
          success: "Berhasil",
          redirectUrl: "URL pengalihan",
          leadId: "ID prospek",
          campaignId: "ID kampanye",
          engagementRecorded: "Interaksi dicatat",
          leadStatusUpdated: "Status prospek diperbarui",
          isLoggedIn: "Sudah masuk",
        },
        errors: {
          unauthorized: {
            title: "Perlu autentikasi",
            description: "Perlu autentikasi",
          },
          validation: {
            title: "Kesalahan validasi",
            description: "Parameter permintaan tidak valid",
          },
          server: {
            title: "Kesalahan server",
            description: "Terjadi kesalahan internal pada server",
          },
          unknown: {
            title: "Kesalahan tidak dikenal",
            description: "Terjadi kesalahan tidak dikenal",
          },
          forbidden: {
            title: "Akses ditolak",
            description: "Akses ditolak",
          },
          notFound: {
            title: "Tidak ditemukan",
            description: "Data tidak ditemukan",
          },
          conflict: {
            title: "Konflik",
            description: "Terjadi konflik data",
          },
          network: {
            title: "Kesalahan jaringan",
            description: "Terjadi kesalahan jaringan",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Ada perubahan yang belum disimpan",
          },
        },
        success: {
          title: "Klik dilacak",
          description: "Klik prospek berhasil dilacak",
        },
      },
      widget: {
        post: {
          headerTitle: "Catat interaksi",
          viewStatsTitle: "Lihat statistik prospek",
          statsButton: "Statistik",
          loading: "Mencatat interaksi…",
          successTitle: "Interaksi dicatat",
          successSubtitle: "berhasil dilacak",
          event: "Kejadian",
          labels: {
            engagementId: "ID interaksi",
            type: "Jenis",
            leadId: "ID prospek",
            campaignId: "ID kampanye",
            ipAddress: "Alamat IP",
            recordedAt: "Waktu pencatatan",
            leadCreated: "Prospek dibuat",
            leadCreatedYes: "Ya (prospek baru)",
            leadCreatedNo: "Tidak (prospek lama)",
            relationshipEst: "Tautan dibuat",
            relationshipYes: "Ya",
            relationshipNo: "Tidak",
            metadata: "Metadata",
          },
          nextSteps: "Langkah berikutnya:",
          viewLeadButton: "Lihat prospek",
          leadStatsButton: "Statistik prospek",
          emptyTitle: "Lacak interaksi",
          emptyDescription:
            "Isi dan kirim formulir di bawah untuk mencatat interaksi baru dengan prospek",
          viewLeadStatsButton: "Lihat statistik prospek",
        },
        get: {
          headerTitle: "Pelacakan klik",
          viewStatsTitle: "Lihat statistik prospek",
          statsButton: "Statistik",
          loading: "Melacak klik…",
          successTitle: "Klik dilacak",
          successSubtitle:
            "Interaksi sudah dicatat dan URL pengalihan siap dibuka",
          failTitle: "Pelacakan gagal",
          failSubtitle: "Gagal mencatat klik",
          labels: {
            engagementLabel: "Interaksi",
            recorded: "Dicatat",
            notRecorded: "Tidak dicatat",
            leadStatusLabel: "Status prospek",
            updated: "Diperbarui",
            unchanged: "Tetap sama",
            userLabel: "Pengguna",
            loggedIn: "Sudah masuk",
            anonymous: "Anonim",
            leadId: "ID prospek",
            campaignId: "ID kampanye",
            redirectUrl: "URL pengalihan",
          },
          nextSteps: "Langkah berikutnya:",
          openUrlButton: "Buka URL",
          viewLeadButton: "Lihat prospek",
          leadStatsButton: "Statistik prospek",
          emptyTitle: "Lacak klik",
          emptyDescription:
            "Masukkan parameter pelacakan di bawah untuk mencatat klik dan mendapatkan URL pengalihan",
          viewLeadStatsButton: "Lihat statistik prospek",
        },
      },
      enums: {
        engagementLevel: {
          high: "Tinggi",
          medium: "Sedang",
          low: "Rendah",
          none: "Tidak ada",
        },
      },
      error: {
        default: "Gagal memproses interaksi",
      },
    },
    pixel: {
      category: "Endpoint API",
      tags: {
        pixel: "Piksel",
      },
      // Add endpoint-specific translations here
    },
    existing: {
      found: "Data pelacakan prospek sudah ada",
    },
    component: {
      initialized: "Komponen pelacakan prospek siap",
    },
    error: "Pelacakan prospek gagal",
    errors: {
      default: "Terjadi kesalahan",
      missingId: "ID pelacakan belum ada",
      invalidUrl: "URL tidak valid",
    },
    data: {
      captured: "Data pelacakan prospek berhasil dicatat",
      capture: {
        error: "Gagal mencatat data pelacakan prospek",
      },
      retrieve: {
        error: "Gagal mengambil data pelacakan prospek",
      },
      loaded: {
        signup: "Data pelacakan prospek dimuat untuk pendaftaran",
      },
      load: {
        error: {
          noncritical:
            "Gagal memuat data pelacakan prospek (kesalahan nonkritis)",
        },
      },
      stored: "Data pelacakan prospek disimpan",
      store: {
        error: "Gagal menyimpan data pelacakan prospek",
      },
      cleared: "Data pelacakan prospek dihapus",
      clear: {
        error: "Gagal menghapus data pelacakan prospek",
      },
      format: {
        error: "Gagal memformat data pelacakan",
      },
    },
    params: {
      validate: {
        error: "Gagal memvalidasi parameter pelacakan",
      },
    },
  },
  enums: {
    engagementTypes: {
      emailOpen: "Email dibuka",
      emailClick: "Email diklik",
      websiteVisit: "Kunjungan situs",
      formSubmit: "Pengiriman formulir",
      leadAttribution: "Atribusi prospek",
      creditWall: "Kredit habis",
      consentDeclined: "Persetujuan 18+ ditolak",
      checkoutOpened: "Halaman pembayaran dibuka",
      formBlocked: "Pengiriman formulir diblokir",
      consentShown: "Dialog persetujuan 18+ tampil",
      consentAccepted: "Persetujuan 18+ diberikan",
      consentSendBlocked: "Pengiriman diblokir: belum ada persetujuan 18+",
    },
    leadStatus: {
      new: "Baru",
      pending: "Menunggu",
      campaignRunning: "Kampanye berjalan",
      websiteUser: "Pengguna situs",
      newsletterSubscriber: "Pelanggan buletin",
      inContact: "Sedang dihubungi",
      signedUp: "Sudah mendaftar",
      subscriptionConfirmed: "Langganan dikonfirmasi",
      unsubscribed: "Berhenti berlangganan",
      bounced: "Email terpental",
      invalid: "Tidak valid",
    },
    emailCampaignStage: {
      notStarted: "Belum dimulai",
      initial: "Kontak pertama",
      followup1: "Tindak lanjut 1",
      followup2: "Tindak lanjut 2",
      followup3: "Tindak lanjut 3",
      nurture: "Pemeliharaan hubungan",
      reactivation: "Pengaktifan kembali",
    },
    emailStatus: {
      pending: "Menunggu",
      sent: "Terkirim",
      delivered: "Sampai ke penerima",
      opened: "Dibuka",
      clicked: "Diklik",
      bounced: "Email terpental",
      failed: "Gagal",
      unsubscribed: "Berhenti berlangganan",
    },
    emailJourneyVariant: {
      uncensoredConvert: "Penggemar AI tanpa sensor",
      sideHustle: "Penghasilan tambahan",
      quietRecommendation: "Rekomendasi singkat",
      signupNurture: "Panduan setelah mendaftar",
      retention: "Pertahankan pelanggan",
      winback: "Ajak pengguna kembali",
      newsletterMay2026: "Buletin Mei 2026",
      newsletterNov2026: "Buletin November 2026",
    },
    emailJourneyVariantFilter: {
      all: "Semua",
      uncensoredConvert: "Penggemar AI tanpa sensor",
      sideHustle: "Penghasilan tambahan",
      quietRecommendation: "Rekomendasi singkat",
      signupNurture: "Panduan setelah mendaftar",
      retention: "Pertahankan pelanggan",
      winback: "Ajak pengguna kembali",
      newsletterMay2026: "Buletin Mei 2026",
      newsletterNov2026: "Buletin November 2026",
    },
    sortOrder: {
      asc: "Naik",
      desc: "Turun",
    },
    leadSortField: {
      email: "Email",
      businessName: "Nama usaha",
      createdAt: "Tanggal dibuat",
      updatedAt: "Tanggal diperbarui",
      lastEngagementAt: "Interaksi terakhir",
    },
    exportFormat: {
      csv: "CSV",
      xlsx: "Excel",
    },
    mimeType: {
      csv: "text/csv",
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    },
    activityType: {
      leadCreated: "Prospek dibuat",
      leadUpdated: "Prospek diperbarui",
      emailSent: "Email terkirim",
      emailOpened: "Email dibuka",
      emailClicked: "Email diklik",
      leadConverted: "Prospek dikonversi",
      leadUnsubscribed: "Prospek berhenti berlangganan",
    },
    userAssociation: {
      withUser: "Tertaut ke pengguna",
      withLead: "Tertaut ke prospek",
      standalone: "Tanpa tautan",
      withBoth: "Tertaut ke keduanya",
    },
    deviceType: {
      desktop: "Desktop",
      mobile: "Ponsel",
      tablet: "Tablet",
      bot: "Bot",
      unknown: "Tidak diketahui",
    },
    leadSource: {
      website: "Situs web",
      socialMedia: "Media sosial",
      emailCampaign: "Kampanye email",
      referral: "Rujukan",
      csvImport: "Impor CSV",
    },
    leadStatusFilter: {
      all: "Semua",
      new: "Baru",
      pending: "Menunggu",
      campaignRunning: "Kampanye berjalan",
      websiteUser: "Pengguna situs",
      newsletterSubscriber: "Pelanggan buletin",
      inContact: "Sedang dihubungi",
      signedUp: "Sudah mendaftar",
      subscriptionConfirmed: "Langganan dikonfirmasi",
      unsubscribed: "Berhenti berlangganan",
      bounced: "Email terpental",
      invalid: "Tidak valid",
    },
    emailCampaignStageFilter: {
      all: "Semua",
      notStarted: "Belum dimulai",
      initial: "Kontak pertama",
      followup1: "Tindak lanjut 1",
      followup2: "Tindak lanjut 2",
      followup3: "Tindak lanjut 3",
      nurture: "Pemeliharaan hubungan",
      reactivation: "Pengaktifan kembali",
    },
    leadSourceFilter: {
      all: "Semua",
      website: "Situs web",
      socialMedia: "Media sosial",
      emailCampaign: "Kampanye email",
      referral: "Rujukan",
      csvImport: "Impor CSV",
    },
    batchOperationScope: {
      currentPage: "Halaman ini",
      allPages: "Semua halaman",
    },
    country: {
      ...regionalCountryNames("id"),
      de: "Jerman",
      pl: "Polandia",
      fr: "Prancis",
      global: "Global",
    },
    language: {
      it: "Italia",
      es: "Spanyol",
      sk: "Slowakia",
      de: "Jerman",
      pl: "Polandia",
      fr: "Prancis",
      en: "Inggris",
    },
    emailProvider: {
      resend: "Resend",
      sendgrid: "SendGrid",
      mailgun: "Mailgun",
      ses: "Amazon SES",
      smtp: "SMTP",
      mailjet: "Mailjet",
      postmark: "Postmark",
      other: "Lainnya",
    },
  },
  error: {
    general: {
      internal_server_error: "Kesalahan internal pada server",
      not_found: "Tidak ditemukan",
      unauthorized: "Perlu autentikasi",
      forbidden: "Akses ditolak",
      bad_request: "Permintaan tidak valid",
      validation_error: "Kesalahan validasi",
    },
  },
  leadsErrors: {
    batch: {
      update: {
        error: {
          validation: {
            title: "Permintaan pembaruan massal tidak valid",
          },
          server: {
            title: "Kesalahan server saat memperbarui prospek secara massal",
          },
          default: "Gagal memperbarui prospek secara massal",
        },
      },
    },
    leads: {
      get: {
        error: {
          server: {
            title: "Kesalahan server saat mengambil prospek",
            detail: "Kesalahan server saat mengambil prospek: {{error}}",
          },
          not_found: {
            title: "Prospek tidak ditemukan",
          },
        },
      },
      post: {
        error: {
          duplicate: {
            title: "Sudah ada prospek dengan alamat email ini",
          },
          server: {
            title: "Kesalahan server saat membuat prospek",
          },
        },
      },
      patch: {
        error: {
          invalidStatusTransition:
            "Status prospek ini tidak bisa diubah dari {{current}} ke {{next}}.",
          not_found: {
            title: "Prospek tidak ditemukan",
          },
          server: {
            title: "Kesalahan server saat memperbarui prospek",
          },
        },
      },
    },
    leadsUnsubscribe: {
      post: {
        success: {
          description: "Berhasil berhenti berlangganan",
        },
        error: {
          validation: {
            title: "Permintaan untuk berhenti berlangganan tidak valid",
          },
          server: {
            title:
              "Kesalahan server saat memproses permintaan berhenti berlangganan",
          },
        },
      },
    },
    leadsEngagement: {
      post: {
        error: {
          validation: {
            title: "Data interaksi tidak valid",
          },
          server: {
            title: "Kesalahan server saat mencatat interaksi",
          },
        },
      },
    },
    leadsExport: {
      get: {
        error: {
          server: {
            title: "Kesalahan server saat mengekspor prospek",
          },
        },
      },
    },
    campaigns: {
      common: {
        error: {
          server: {
            title: "Kesalahan server saat memproses kampanye",
          },
        },
      },
    },
  },
  countries: {
    ...regionalCountryNames("id"),
    global: "Global",
    de: "Jerman",
    pl: "Polandia",
    fr: "Prancis",
    us: "Amerika Serikat",
  },
  languages: {
    it: "Italia",
    es: "Spanyol",
    sk: "Slowakia",
    hi: "Hindi",
    pt: "Portugis",
    id: "Bahasa Indonesia",
    en: "Inggris",
    de: "Jerman",
    pl: "Polandia",
    fr: "Prancis",
  },
};
