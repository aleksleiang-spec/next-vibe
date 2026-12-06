import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  taskHome: {
    startView: "Bidang tugas",
    all: "Semua tugas",
    accountant: "Akuntansi",
    ceo: "Kinerja bisnis",
    support: "Penjualan dan dukungan",
    nextTasks: "Mulai tugas",
    moreTasks: "Tugas lainnya",
    noTasks: "Tidak ada tugas di tampilan ini.",
    selectCompany: "Pilih perusahaan untuk membuka tugas ini.",
    searchPlaceholder: "Cari tugas, mis. pengembalian dana",
    today: "Aktivitas kasir hari ini (UTC)",
    orders: "Penjualan selesai",
    refunds: "Pengembalian dana",
    sales: "Penjualan per mata uang",
    todayError: "Aktivitas kasir hari ini tidak tersedia.",
    platformToday: "Platform hari ini (UTC)",
    platformScope: "Seluruh platform",
    collections: "Penerimaan kotor (USD)",
    signups: "Pendaftaran baru",
    firstChats: "Obrolan pertama",
    metricUnavailable: "Tidak tersedia",
    platformTodayError: "Ringkasan platform hari ini tidak tersedia.",
    recentHint: "Buka satu tugas agar muncul di sini.",
    jobs: {
      checkTrialBalance: {
        title: "Periksa neraca saldo",
        terms: "neraca saldo, debit kredit, saldo buku besar",
      },
      closeTill: {
        title: "Tutup kasir dan hitung uang tunai",
        terms: "tutup kasir, hitung kas, selisih tunai, akhiri shift",
      },
      exportJournal: {
        title: "Ekspor jurnal",
        terms: "CSV jurnal, ekspor jurnal, serah terima pembukuan",
      },
      findCustomer: {
        title: "Cari pelanggan",
        terms: "cari akun, email pelanggan, dukungan, pengguna",
      },
      findInvoice: {
        title: "Cari faktur pelanggan",
        terms: "daftar faktur, faktur penjualan, invoice, nomor faktur",
      },
      findJournal: {
        title: "Cari entri jurnal dokumen",
        terms: "daftar jurnal, entri jurnal, posting, dokumen sumber",
      },
      findReceipt: {
        title: "Cari penjualan atau struk kasir",
        terms:
          "struk POS, nomor struk kasir, penjualan selesai, retur, refund kasir",
      },
      findSubscription: {
        title: "Cari langganan pelanggan",
        terms: "paket tagihan, status langganan, keanggotaan, perpanjangan",
      },
      grantCredits: {
        title: "Berikan kredit ke pelanggan",
        terms: "penyesuaian kredit, tambah kredit, beri kredit, dompet",
      },
      importBank: {
        title: "Impor mutasi bank",
        terms: "unggah mutasi, impor bank, CSV, rekening koran",
      },
      openTill: {
        title: "Buka kasir untuk shift",
        terms: "buka kasir, mulai shift, laci kas",
      },
      prepareVat: {
        title: "Siapkan laporan PPN",
        terms: "draf PPN, ekspor pajak, pelaporan PPN, SPT PPN",
      },
      reconcileBank: {
        title: "Rekonsiliasi transaksi bank",
        terms: "cocokkan mutasi bank, rekonsiliasi bank, transaksi belum cocok",
      },
      recordBill: {
        title: "Catat tagihan pemasok",
        terms:
          "catat faktur, catat tagihan, masukkan faktur pemasok, utang usaha",
        description: "Buka tagihan pemasok atau buat baru dari dokumen sumber.",
      },
      refundPayment: {
        title: "Cari pembayaran atau mulai pengembalian dana",
        terms:
          "refund, pengembalian dana, pembayaran gagal, tagihan, transaksi, Stripe",
        description:
          "Pilih transaksi untuk mengecek apakah dananya bisa dikembalikan.",
      },
      refundTill: {
        title: "Kembalikan dana penjualan kasir",
        terms: "refund tunai, retur POS, pengembalian kasir, retur barang",
        description: "Cari struknya terlebih dahulu sebelum memulai retur.",
      },
      revenueRefunds: {
        title: "Periksa pengembalian dana bulan ini",
        terms: "refund bulanan, perbandingan refund, pembayaran dikembalikan",
      },
      reviewAcquisition: {
        title: "Lihat asal datangnya pelanggan",
        terms: "akuisisi, sumber, atribusi, pendaftaran, konversi",
      },
      reviewBooks: {
        title: "Periksa kas dan saldo perusahaan",
        terms: "dasbor akuntansi, kas tunai, saldo rekening bisnis",
      },
      reviewBusiness: {
        title: "Lihat penjualan dan aktivitas hari ini",
        terms: "ringkasan bisnis, KPI, dasbor performa, hari ini",
      },
      reviewPayables: {
        title: "Periksa tagihan pemasok yang belum lunas",
        terms: "umur utang, utang usaha, tagihan jatuh tempo, belum dibayar",
      },
      reviewPeriod: {
        title: "Tinjau atau tutup periode",
        terms: "tutup buku bulanan, akhir bulan, periode fiskal, kunci periode",
      },
      reviewProfit: {
        title: "Lihat laba rugi bulan ini",
        terms: "laba rugi, P&L, laporan laba rugi, pendapatan bersih",
      },
      reviewReceivables: {
        title: "Periksa faktur pelanggan jatuh tempo",
        terms: "piutang, umur piutang, faktur belum lunas, tunggakan",
      },
      reviewRevenue: {
        title: "Lihat penerimaan bulan ini",
        terms: "laporan pendapatan, penerimaan bulanan, pembayaran, MRR",
      },
      reviewSubscriptions: {
        title: "Hitung langganan berbayar yang aktif",
        terms: "perpanjangan, langganan aktif, churn, portofolio",
      },
      takePayment: {
        title: "Mulai penjualan dan terima pembayaran",
        terms: "POS, mesin kasir, pembayaran kartu, penjualan tunai",
        description:
          "Buka kasir untuk memulai penjualan atau meninjau shift-nya.",
      },
      topCustomers: {
        title: "Peringkat pelanggan berdasarkan total pembayaran (USD)",
        terms:
          "pelanggan terbaik, pelanggan teratas, total belanja, total bayar",
        description:
          "Peringkat pelanggan platform berdasarkan total penerimaan sepanjang waktu dalam USD.",
      },
    },
  },
  category: "Bantuan & dokumentasi",
  tag: "Bantuan",
  uncategorized: "Lainnya",
  admin: {
    recordBackTo: "Kembali ke {{section}}",
    recordAccessDenied: "Anda tidak memiliki akses ke data ini",
    overviewLoadError: "Ringkasan gagal dimuat",
    accountMenu: "Pengaturan akun",
    homeDescription: "Kelola platform dan pantau hal yang perlu perhatian.",
    new: "Baru",
    destinations: "Daftar dan laporan",
    noDestinations: "Belum ada daftar atau laporan di bagian ini.",
    automations: "Otomasi",
    developer: "Alat pengembang",
    openDeveloper: "Buka katalog pengembang",
    title: "Apa yang ingin Anda lakukan?",
    workspaces: "Ruang kerja",
    pinned: "Alat tersemat",
    categoryTools: "Alat di ruang kerja ini",
    results: "Hasil pencarian",
    resultsForOne: "1 hasil untuk “{{query}}”",
    resultsFor: "{{count}} hasil untuk “{{query}}”",
    jumpTo: "Atau buka ruang kerja",
    tool: "Alat",
  },
  erp: {
    navigation: {
      sales: "Penjualan",
      purchases: "Pembelian",
      invoices: "Faktur",
      estimates: "Penawaran",
      bills: "Tagihan pemasok",
    },
    overview: {
      noCompany: "Buat atau gabung ke perusahaan untuk menggunakan alat ini.",
      chooseCompany: "Pilih perusahaan untuk melihat laporannya.",
      loading: "Memuat ringkasan perusahaan",
      loadError: "Ringkasan perusahaan gagal dimuat",
    },
    home: "Beranda",
    title: "Ruang kerja akuntansi",
    description:
      "Siapkan perusahaan Anda, kelola faktur, dan jaga pembukuan tetap siap menjelang tutup buku.",
    companies: "Kelola perusahaan",
    activeDescription: "Tinjau pembukuan Anda dan mulai faktur berikutnya.",
    newInvoice: "Faktur baru",
    createCompany: "Siapkan perusahaan Anda",
    companySwitch: {
      label: "Perusahaan akuntansi",
      select: "Pilih perusahaan",
      current: "Perusahaan aktif: {{name}}",
    },
    workflows: "Alur kerja umum",
    sales: {
      title: "Buat faktur pelanggan",
      description:
        "Buat draf faktur, atau buka faktur yang ada untuk mencatat pembayaran.",
      primary: "Buat faktur",
      secondary: "Lihat faktur",
    },
    expenses: {
      title: "Catat tagihan pemasok",
      description:
        "Catat kewajiban Anda ke pemasok dan pantau pembayarannya langsung dari tagihan.",
      primary: "Buat tagihan",
      secondary: "Lihat tagihan",
    },
    receivables: {
      title: "Lihat siapa yang belum membayar",
      description:
        "Pantau saldo pelanggan yang belum lunas, dikelompokkan berdasarkan lama keterlambatan.",
      primary: "Lihat piutang",
    },
    payables: {
      title: "Lihat kewajiban ke pemasok",
      description:
        "Pantau saldo utang pemasok, tagihan yang perlu disetujui, dan nilai yang disengketakan.",
      primary: "Lihat utang",
    },
    bank: {
      title: "Impor aktivitas bank",
      description: "Impor mutasi CSV, lalu tinjau transaksi yang belum cocok.",
      primary: "Impor mutasi bank",
      secondary: "Lihat transaksi belum cocok",
    },
    stock: {
      title: "Tinjau inventaris Anda",
      description:
        "Periksa jumlah stok dan lihat barang yang perlu diisi ulang.",
      primary: "Buka inventaris",
    },
    tax: {
      title: "Tinjau PPN",
      description:
        "Periksa total pajak untuk periode pelaporan sebelum disetor.",
      primary: "Buka laporan pajak",
    },
    exports: {
      title: "Tinjau dan ekspor jurnal",
      description:
        "Periksa kendala posting atau unduh entri jurnal yang sudah diposting sebagai CSV.",
      primary: "Tinjau posting",
      secondary: "Buka ekspor jurnal",
    },
    close: {
      title: "Tutup periode akuntansi",
      description: "Periksa neraca saldo sebelum menutup periode.",
      primary: "Lihat periode",
      secondary: "Buka neraca saldo",
    },
  },
  catalog: {
    homeTitle: "Administrasi",
    openDestination: "Buka {{title}}",
    sectionLabel: "Kelola {{title}}",
    navigation: "Navigasi alat",
    breadcrumbs: "Lokasi alat",
    favorites: "Favorit",
    viewFavorites: "Lihat semua",
    noFavorites: "Belum ada alat favorit",
    recent: "Baru dibuka",
    noRecent: "Belum ada alat yang baru dibuka",
    rolePreview:
      "Pratinjau katalog untuk {{role}}. Alat berjalan dengan izin akun Anda saat ini.",
    hidden: "Alat tersembunyi",
    restoreTool: "Pulihkan",
    toolOptions: "Opsi alat",
    unfavoriteTool: "Hapus dari favorit",
    favoriteTool: "Tambahkan ke favorit",
    hideTool: "Sembunyikan alat",
    disableAi: "Nonaktifkan untuk AI",
    enableAi: "Aktifkan untuk AI",
    aiRestricted: "Dibatasi oleh profil AI saat ini",
    preferenceError: "Preferensi alat gagal disimpan. Coba lagi.",
    moreMatches: "Hasil lainnya ({{count}})",
    title: "Katalog alat",
    searchLabel: "Cari di katalog alat",
    searchAction: "Cari alat",
    clearSearch: "Hapus pencarian alat",
    overview: "Ringkasan bisnis",
    allTools: "Semua alat",
    selectRecord: "Pilih data untuk melihat detailnya.",
    openRecord: "Buka data",
    findRecord: "Cari data",
    recordPlaceholder: "Nama, email, atau referensi",
    loadError: "Katalog gagal dimuat",
    retry: "Coba lagi",
    noTools: "Tidak ada alat di tampilan ini",
    noMatches:
      "Tidak ada alat yang cocok dengan “{{query}}”. Coba nama alat lain.",
    openPrimary: "Buka {{title}}",
    allInCategory: "Semua alat",
    general: "Umum",
    toolUnavailable: "Tersedia di platform lain",
    previous: "Sebelumnya",
    next: "Berikutnya",
    page: "Halaman {{page}} dari {{total}}",
    openSidebar: "Buka bilah samping alat",
    browse: "Jelajahi alat",
    backHome: "Ke beranda admin",
    toolUnavailableHint:
      "Tautan ini mungkin sudah kedaluwarsa, atau peran Anda tidak memiliki akses. Jelajahi alat yang tersedia untuk Anda.",
    openError: "Alat ini gagal dibuka",
    toolNotFound: "Alat ini tidak tersedia",
    localInstance: "Instans lokal",
    allowTool: "Izinkan AI memanggil alat ini",
    blockTool: "Blokir AI agar tidak memanggil alat ini",
    pinWeb: "Sematkan ke bilah samping",
    unpinWeb: "Lepas sematan dari bilah samping",
    webSidebar: "Bilah samping web",
    webSidebarHint: "Alat yang disematkan ke bilah samping Anda.",
  },
  groups: {
    ai: "AI",
    analytics: "Pertumbuhan",
    business: "Bisnis",
    system: "Operasional",
    comms: "Komunikasi",
    platform: "Platform",
    people: "Pengguna & CRM",
    billing: "Penagihan",
    content: "Konten",
  },
  get: {
    title: "Bantuan alat - Temukan alat yang tersedia",
    titleShort: "Bantuan alat",
    description:
      "Cari dan temukan semua alat yang tersedia untuk Anda. Panggil tanpa parameter untuk melihat daftar semua alat dan kategori. Gunakan query untuk mencari berdasarkan nama/deskripsi/alias. Gunakan toolName untuk mendapatkan skema parameter lengkap suatu alat. Gunakan category untuk menyaring berdasarkan kategori. Mendukung paginasi lewat page/pageSize. Ukuran halaman bawaan untuk AI/MCP adalah 100.",
    tags: {
      tools: "alat",
    },
    fields: {
      interactive: {
        label: "Interaktif",
        description: "Buka peramban alat interaktif lengkap",
      },
      query: {
        label: "Kueri pencarian (opsional)",
        description:
          "Saring alat berdasarkan kata kunci. Semua kata yang dipisahkan spasi wajib cocok (mis. 'fetch url' mencocokkan alat yang memuat kedua kata). Tidak peka huruf besar/kecil pada nama, alias, deskripsi, dan tag; kecocokan nama/alias diberi peringkat lebih tinggi. Kecocokan persis nama/alias otomatis menampilkan detail lengkap. Kosongkan untuk menampilkan semua alat.",
        placeholder: "mis. fetch url, image gen, memory...",
      },
      category: {
        label: "Filter kategori",
        description:
          "Saring alat berdasarkan nama kategori atau subkategori (tidak peka huruf besar/kecil). Menerima kunci kategori induk (mis. 'ai') atau nama subkategori (mis. 'Search'). Kosongkan untuk melihat semua kategori.",
      },
      toolName: {
        label: "Nama alat (detail)",
        description:
          "Ambil skema parameter lengkap untuk alat tertentu berdasarkan toolName persis (mis. agent_search_brave_GET) atau alias. Gunakan ini sebelum memanggil alat yang belum dikenal.",
      },
      page: {
        label: "Halaman",
        description: "Nomor halaman untuk hasil berpaginasi (bawaan: 1)",
        title: "Nomor halaman saat ini",
      },
      pageSize: {
        label: "Ukuran halaman",
        description:
          "Jumlah hasil per halaman. Bawaan AI/MCP: 100. Bawaan Web/CLI: 800. Maks: 1000.",
        title: "Ukuran halaman efektif",
      },
      tools: {
        title: "Alat tersedia",
      },
      totalCount: {
        title: "Total jumlah alat",
      },
      matchedCount: {
        title: "Jumlah alat yang cocok",
      },
      categories: {
        title: "Kategori alat",
      },
      hint: {
        title: "Petunjuk penggunaan",
      },
      pinnedCount: {
        title: "Jumlah alat tersemat",
      },
      allowedCount: {
        title: "Jumlah alat diizinkan",
      },
      webPinnedCount: {
        title: "Jumlah alat tersemat di web",
      },
      currentPage: {
        title: "Halaman saat ini",
      },
      effectivePageSize: {
        title: "Ukuran halaman efektif",
      },
      totalPages: {
        title: "Total halaman",
      },
      parameters: {
        title: "Parameter",
      },
      aliases: {
        title: "Alias",
      },
      openTool: {
        label: "Buka alat",
      },
      platform: {
        label: "Platform",
        description:
          "Saring alat berdasarkan platform (khusus admin). Menampilkan alat yang tersedia di platform terpilih. Gunakan 'all' untuk melihat alat di semua platform.",
      },
      includeProdOnly: {
        label: "Sertakan alat khusus produksi",
        description:
          "Jika true, menyertakan alat bertanda khusus produksi (khusus admin). Gunakan filter platform 'all' untuk melihat alat di semua platform.",
      },
      platforms: {
        title: "Platform tersedia",
      },
      viewAsRole: {
        label: "Lihat sebagai peran",
        description:
          "Lihat alat apa saja yang terlihat oleh peran pengguna tertentu (khusus admin)",
        options: {
          admin: "Admin",
          customer: "Pelanggan",
          public: "Publik",
        },
      },
      instanceId: {
        label: "ID instans",
        description:
          "Opsional. Saring hanya alat dari instans jarak jauh tertentu. Kosongkan untuk mencari alat lokal.",
      },
      pinnedToolIds: {
        label: "ID alat tersemat",
        description:
          "Daftar opsional ID alat yang disematkan pengguna. Jika diberikan, server hanya menampilkan alat tersebut tetapi tetap mengembalikan totalCount penuh.",
      },
      statsFilter: {
        label: "Filter alat",
        description:
          "Tampilkan semua alat, hanya alat tersemat, atau hanya alat yang diizinkan",
      },
    },
    hints: {
      noCapabilitySnapshot:
        'Belum ada snapshot kapabilitas untuk instans "{{instanceId}}". Hubungkan instans tersebut lalu tunggu sinkronisasi.',
      remoteFullSchema:
        'Skema lengkap untuk {{count}} alat dari "{{instanceId}}". Panggil lewat: execute-tool toolName="{{instanceId}}__<name>" input={...}.',
      remoteList:
        '{{matched}} dari {{total}} alat pada instans jarak jauh "{{instanceId}}". Persempit pencarian hingga ≤{{detailThreshold}} hasil untuk skema lengkap, atau berikan toolName= untuk alat tertentu.{{pagination}}',
      toolNotFound:
        'Alat "{{name}}" tidak ditemukan. Gunakan query untuk mencari berdasarkan kata kunci.',
      detailMode:
        'Panggil dengan: execute-tool toolName="{{name}}"{{aliases}}. CLI: vibe {{name}} [--field=value].',
      detailModeAliases: " (alias: {{aliases}})",
      noToolsMatched:
        "Tidak ada alat yang cocok. Coba kueri lebih luas atau panggil tanpa parameter untuk melihat semua kategori.",
      compactFullSchema:
        'Skema lengkap untuk {{count}} alat. Panggil lewat: execute-tool toolName="<name>" input={...}.',
      compactCategoryOnly:
        '{{matched}} alat di {{categories}} kategori. Gunakan category="<name>" untuk mempersempit hasil (menerima kategori induk atau subkategori). Di bawah {{listThreshold}} hasil menampilkan nama alat; di bawah {{detailThreshold}} menampilkan skema lengkap.',
      compactList:
        '{{matched}} alat. Persempit hingga ≤{{detailThreshold}} untuk skema lengkap, atau berikan toolName="<name>" untuk detail. Panggil alat mana pun: execute-tool toolName="<name>".{{pagination}}',
      cliFullDetail:
        "Menampilkan detail lengkap untuk {{count}} alat. CLI: vibe <name> [--field=value].",
      cliList:
        "Halaman {{page}}/{{total}} - {{matched}} alat cocok. Gunakan vibe help <name> untuk detail lengkap.",
      cliListSingle:
        "{{matched}} alat cocok. Gunakan vibe help <name> untuk detail lengkap.",
      pagination:
        " Halaman {{page}}/{{total}} - sertakan page={{next}} untuk melanjutkan.",
      paginationCli: " - vibe help --page={{next}}",
    },
    success: {
      title: "Alat berhasil dimuat",
      description: "Daftar alat yang tersedia berhasil diambil",
    },
    errors: {
      validation: {
        title: "Kesalahan validasi",
        description: "Parameter permintaan tidak valid",
      },
      network: {
        title: "Kesalahan jaringan",
        description: "Gagal terhubung ke server",
      },
      unauthorized: {
        title: "Belum masuk",
        description: "Autentikasi diperlukan",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda tidak memiliki izin untuk mengakses alat",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Endpoint alat tidak ditemukan",
      },
      server: {
        title: "Kesalahan server",
        description: "Gagal memuat daftar alat",
      },
      unknown: {
        title: "Kesalahan tidak diketahui",
        description: "Terjadi kesalahan yang tidak terduga",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Anda memiliki perubahan yang belum disimpan",
      },
      conflict: {
        title: "Konflik",
        description: "Terjadi konflik saat memuat alat",
      },
    },
  },
  interactive: {
    post: {
      title: "Mode interaktif",
      description:
        "Mulai mode penjelajah interaktif untuk menelusuri dan menjalankan rute",
      category: "Bantuan sistem",
      tags: {
        system: "sistem",
        help: "bantuan",
      },
      summary: "Mulai mode interaktif",
    },
    ui: {
      title: "Penjelajah API interaktif",
      description: "Jelajahi dan jalankan semua",
      availableEndpoints: "endpoint yang tersedia",
      endpointsLabel: "Endpoint",
      aliasesLabel: "Alias:",
      selectEndpoint: "Pilih satu endpoint dari daftar untuk memulai",
    },
    response: {
      started: "Mode interaktif berhasil dimulai",
    },
    errors: {
      cliOnly: {
        title: "Khusus CLI",
        description: "Mode interaktif hanya tersedia melalui CLI",
      },
      unauthorized: {
        title: "Belum masuk",
        description: "Autentikasi diperlukan untuk mode interaktif",
      },
      server: {
        title: "Kesalahan server",
        description: "Gagal memulai mode interaktif",
      },
    },
    success: {
      title: "Berhasil",
      description: "Mode interaktif berhasil dimulai",
    },
    grouping: {
      category: "Kategori",
      tags: "Tag",
      path: "Jalur",
    },
  },
  post: {
    title: "Tampilkan informasi bantuan",
    description: "Tampilkan informasi bantuan untuk perintah CLI",
    form: {
      title: "Opsi bantuan",
      description: "Lihat bantuan untuk perintah tertentu atau penggunaan umum",
    },
    errors: {
      validation: {
        title: "Kesalahan validasi",
        description: "Parameter perintah bantuan tidak valid",
      },
      network: {
        title: "Kesalahan jaringan",
        description: "Gagal mengambil informasi bantuan",
      },
      unauthorized: {
        title: "Belum masuk",
        description: "Anda belum terautentikasi untuk melihat bantuan",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda tidak memiliki izin untuk melihat bantuan",
      },
      notFound: {
        title: "Perintah tidak ditemukan",
        description: "Perintah yang diminta tidak ditemukan",
      },
      server: {
        title: "Kesalahan server",
        description: "Gagal membuat informasi bantuan",
      },
      unknown: {
        title: "Kesalahan tidak diketahui",
        description: "Terjadi kesalahan tidak terduga saat membuat bantuan",
      },
      conflict: {
        title: "Konflik",
        description: "Terjadi konflik saat membuat bantuan",
      },
    },
    success: {
      title: "Bantuan dibuat",
      description: "Informasi bantuan berhasil dibuat",
    },
  },
  fields: {
    command: {
      label: "Perintah",
      description:
        "Perintah tertentu yang ingin dilihat bantuannya (kosongkan untuk bantuan umum)",
      placeholder: "mis., check, list, db:ping",
    },
    header: {
      title: "Tajuk",
      description: "Deskripsi tajuk",
    },
    title: {
      label: "Judul",
    },
    description: {
      label: "Deskripsi",
    },
    usage: {
      title: "Penggunaan",
      patterns: {
        item: "Pola",
      },
    },
    commonCommands: {
      title: "Perintah umum",
      items: "Perintah",
      command: "Perintah",
      description: "Deskripsi",
    },
    options: {
      title: "Opsi",
      items: "Opsi",
      flag: "Bendera",
      description: "Deskripsi",
    },
    examples: {
      title: "Contoh",
      items: "Contoh",
      command: "Perintah",
      description: "Deskripsi",
    },
    details: {
      title: "Detail",
      category: {
        content: "Kategori",
      },
      path: {
        content: "Jalur",
      },
      method: {
        content: "Metode",
      },
      aliases: {
        content: "Alias",
      },
    },
  },
  aiTools: {
    modal: {
      webPinnedLabel: "sematan web",
      webPinnedTooltip:
        "Alat yang disematkan ke bilah samping untuk akses cepat",
      pinnedLabel: "disematkan",
      pinnedTooltip:
        "Alat tersemat selalu masuk konteks sehingga AI melihatnya di setiap giliran",
      enabledLabel: "diizinkan AI",
      enabledTooltip:
        "Alat yang diizinkan AI dapat dipanggil saat dibutuhkan ketika bantuan aktif",
      totalLabel: "total",
      totalTooltip: "Tampilkan semua alat. Klik untuk menghapus filter.",
      searchPlaceholder: "Cari alat...",
      chipWeb: "Web",
      chipAiPins: "Sematan AI",
      chipAiAllowed: "Diizinkan AI",
      chipAll: "Semua",
      chipCli: "CLI",
      chipMcpPinned: "MCP vis",
      chipMcpAllowed: "MCP all",
      searchNoResults: "Tidak ada hasil",
      searchResultOne: "1 hasil",
      searchResultMany: "{{count}} hasil",
      expandAll: "Bentangkan semua",
      collapseAll: "Ciutkan semua",
      deselectAll: "Batalkan semua pilihan",
      selectAll: "Pilih semua",
      resetToDefault: "Kembalikan ke bawaan",
      loading: "Memuat...",
      noToolsFound: "Tidak ada alat yang cocok dengan pencarian Anda",
      noToolsAvailable: "Tidak ada alat AI yang tersedia",
      legendActive: "Selalu dalam konteks (tersemat)",
      legendConfirm: "Meminta konfirmasi sebelum dijalankan",
      legendWebPin: "Disematkan di bilah samping",
      stats: "{{pinned}} dari {{total}} alat disematkan",
      activeOn:
        "Selalu masuk konteks AI. Lepas sematan agar hanya dipanggil saat dibutuhkan.",
      activeOff:
        "Tidak masuk konteks. Sematkan agar selalu tersedia di setiap giliran AI.",
      confirmOn:
        "AI meminta izin sebelum menjalankan. Klik untuk menyetujui otomatis.",
      confirmOff:
        "Berjalan tanpa meminta izin. Klik untuk mewajibkan persetujuan Anda.",
      closeSidebar: "Tutup bilah samping alat",
      selectTool: "Pilih alat",
      selectToolHint: "Pilih satu alat dari bilah samping untuk memulai",
      allPlatforms: "Semua platform",
      prodOnly: "Khusus produksi",
      adminFilters: "Filter admin",
      resetPins: "Kembalikan sematan ke bawaan",
      aiPinsTitle: "Sematan alat AI",
      aiPinsDescription:
        "Alat ini aktif di setiap percakapan AI. AI dapat memanggilnya secara otomatis tanpa perlu diminta.",
      resetToDefaults: "Kembalikan ke bawaan",
      noPinnedTools: "Belum ada alat yang disematkan",
      noPinnedToolsHint:
        "Jelajahi semua alat lalu sematkan yang ingin Anda gunakan oleh AI",
      webPinsDescription:
        "Pintasan bilah samping. Alat akses cepat yang disematkan ke panel admin Anda.",
      aiAllowedDescription:
        "Alat yang boleh dipanggil AI saat dibutuhkan. Semua alat di sini bisa dijalankan saat AI memerlukannya.",
      noAllowedTools: "Tidak ada alat yang diizinkan",
    },

    platformFilter: {
      all: "Semua platform",
      cli: "CLI",
      cliPackage: "Paket CLI",
      mcp: "MCP",
      ai: "AI",
      web: "Web",
      cron: "Cron",
      electron: "Desktop",
      frame: "Frame",
      skill: "Skill",
      nextPage: "Halaman Next",
      nextApi: "API Next",
    },
    envFilter: {
      development: "Pengembangan",
      production: "Produksi",
    },
  },
  list: {
    post: {
      title: "Daftar perintah tersedia",
      description:
        "Tampilkan semua perintah CLI yang tersedia beserta deskripsi dan aliasnya",
      form: {
        title: "Opsi daftar perintah",
        description: "Atur cara menampilkan daftar perintah",
      },
      errors: {
        validation: {
          title: "Kesalahan validasi",
          description: "Parameter perintah daftar tidak valid",
        },
        network: {
          title: "Kesalahan jaringan",
          description: "Gagal mengambil daftar perintah",
        },
        unauthorized: {
          title: "Belum masuk",
          description:
            "Anda belum terautentikasi untuk melihat daftar perintah",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki izin untuk melihat daftar perintah",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Daftar perintah tidak ditemukan",
        },
        server: {
          title: "Kesalahan server",
          description: "Gagal membuat daftar perintah",
          errorLoading: "Gagal memuat perintah: {{error}}",
        },
        unknown: {
          title: "Kesalahan tidak diketahui",
          description:
            "Terjadi kesalahan tidak terduga saat memuat daftar perintah",
        },
        conflict: {
          title: "Konflik",
          description: "Terjadi konflik pada daftar perintah",
        },
      },
      success: {
        title: "Perintah dimuat",
        description: "Daftar perintah berhasil diambil",
      },
    },
    tag: "Bantuan",
    fields: {
      category: {
        label: "Saring berdasarkan kategori",
        description: "Hanya tampilkan perintah dalam kategori ini",
        placeholder: "mis., system, database, user",
      },
      format: {
        label: "Format keluaran",
        description: "Cara menampilkan daftar perintah",
        options: {
          tree: "Tampilan pohon (hierarki bersarang)",
          flat: "Daftar datar (daftar sederhana)",
          json: "Format JSON (untuk pemrosesan)",
        },
      },
      showAliases: {
        label: "Tampilkan alias",
        description: "Tampilkan semua alias perintah yang tersedia",
      },
      showDescriptions: {
        label: "Tampilkan deskripsi",
        description: "Sertakan deskripsi perintah pada keluaran",
      },
      success: {
        label: "Berhasil",
      },
      totalCommands: {
        label: "Total perintah",
        description: "Jumlah perintah yang tersedia",
      },
      commandsText: {
        label: "Perintah tersedia",
        description: "Daftar terformat dari semua perintah yang tersedia",
      },
      commands: {
        alias: "Alias perintah",
        message: "Pesan perintah",
        description: "Deskripsi perintah",
        category: "Kategori perintah",
        aliases: "Alias perintah",
        rule: "Aturan perintah",
      },
    },
    response: {
      commands: {
        title: "Perintah tersedia",
        emptyState: {
          description: "Tidak ada perintah ditemukan",
        },
        alias: "Perintah",
        path: "Jalur API",
        method: "Metode HTTP",
        category: "Kategori",
        description: "Deskripsi",
        aliases: "Alias",
      },
    },
  },
};
