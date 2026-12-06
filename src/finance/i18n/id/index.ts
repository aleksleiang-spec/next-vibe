import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  profit: {
    periodInvalid:
      "Pilih tanggal akhir yang sama dengan atau setelah tanggal mulai.",
    periodFrom: "Dari",
    periodTo: "Sampai",
    run: "Tampilkan laporan",
    back: "Kembali",
    openFullPl: "Laporan laba rugi lengkap",
    loading: "Memuat laporan laba rugi bulanan…",
    selectCompany: "Pilih perusahaan untuk melihat laporan laba rugi bulanan.",
    unallocatedRevenue:
      "Pendapatan tercatat yang belum dialokasikan ke model: {{amount}}",
    estimatedCosts: "Perkiraan biaya model: {{amount}}",
    usageValue:
      "Nilai pemakaian berbayar berdasarkan harga beli yang diketahui: {{amount}}",
    estimatedMargin: "Perkiraan margin pemakaian: {{amount}}",
    marginUnknown:
      "Margin belum tersedia karena data pendanaan atau nilai pemakaian berbayar belum lengkap.",
    missingPrice:
      "Harga beli untuk {{credits}} kredit yang terpakai belum terkonfirmasi.",
    title: "Laba rugi bulanan",
    description:
      "Tinjau pendapatan, beban, dan hasil bersih yang dibukukan tiap bulan.",
    revenue: "Pendapatan bersih",
    expenses: "Beban",
    net: "Laba atau rugi bersih",
    empty: "Belum ada pendapatan atau beban yang dibukukan bulan ini.",
    areas: "Sumber beban",
    signedExpenseAreas:
      "Pembalikan dan kredit lainnya mengurangi beban. Total negatif berarti kredit melebihi tagihan bulan ini.",
    openLedger: "Lihat entri pembukuan",
    noAccounts: "Belum ada mutasi.",
    estimatesHint:
      "Perkiraan dalam USD berdasarkan pemakaian hingga {{limit}} model dari penyedia yang terhubung. Tampilan ini tidak mencakup paket tetap atau biaya tanpa catatan pemakaian.",
    estimatesEmpty: "Belum ada perkiraan pemakaian model untuk pilihan ini.",
    unknownModel: "Model tidak teridentifikasi",
    paid: "Kredit berbayar: {{amount}}",
    free: "Paket gratis: {{amount}}",
    gifted: "Kredit hadiah: {{amount}}",
    unknownFunding: "Sumber dana belum diketahui: {{amount}}",
    missing: "{{credits}} kredit terpakai tanpa data biaya pasti.",
  },
  suppliers: {
    bankTransaction: "Transaksi bank",
    bankLoading: "Memuat transaksi bank…",
    bankUnavailable: "Rincian bank terverifikasi tidak tersedia.",
    previewBankLink: "Pratinjau penautan dokumen",
    linkToBankBill: "Tautkan dokumen",
    bankDraftBill: "Tagihan dari bank (opsional)",
    sponsorshipSource: "Sponsor kreator",
    confirmSeparateBankBill:
      "Konfirmasi bahwa tagihan ini terpisah dari draf bank yang ada",
    possibleBankDuplicate:
      "Ada tagihan dari bank dengan rincian serupa. Pilih tagihan itu untuk menautkan dokumen atau konfirmasi bahwa ini tagihan terpisah.",
    monthlyReview: "Pratinjau sumber bulanan",
    monthlyReviewHint:
      "Tinjau pembacaan saldo yang tersimpan dan bukti pengisian saldo yang terkonfirmasi bulan ini. Data bisa terputus jika ada interval yang belum lengkap.",
    counterTotal: "Pemakaian berdasarkan catatan penyedia (USD): {{amount}}",
    estimatedTotal: "Perkiraan pemakaian (USD): {{amount}}",
    unclassifiedTotal:
      "Dasar perhitungan pemakaian belum diketahui (USD): {{amount}}",
    readingCoverage:
      "{{readings}} pembacaan saldo, {{missing}} di antaranya tanpa biaya interval.",
    receiptTotal:
      "Pengisian saldo terkonfirmasi: {{amount}} dalam {{count}} catatan. {{posted}} sudah dibukukan.",
    noReceipts: "Belum ada bukti pengisian saldo yang terkonfirmasi bulan ini.",
    ledgerPrepaid: "Saldo prabayar tercatat",
    estimates: "Perkiraan biaya model",
    estimatesHint:
      "{{limit}} perkiraan biaya terbesar berdasarkan pemakaian penyedia yang terhubung. Tampilan ini tidak mencakup langganan tetap atau biaya tanpa catatan pemakaian.",
    month: "Bulan (YYYY-MM)",
    monthly: "Beban bulanan yang dibukukan",
    noMonthly: "Belum ada biaya yang dibukukan bulan ini.",
    area: {
      referral: "Komisi rujukan",
      provider: "Penyedia",
      processor: "Pemrosesan pembayaran",
      sponsorship: "Sponsor",
      supplier: "Bukti pemasok lainnya",
      unallocated: "Belum dialokasikan",
    },
    spendBasis: {
      counter: "Catatan pemakaian dari penyedia",
      "balance-delta": "Perkiraan dari perubahan saldo",
      "usage-estimate": "Perkiraan dari catatan pemakaian internal",
    },
    title: "Bukti dari pemasok",
    description: "Tinjau saldo penyedia dan dokumen pemasok.",
    record: "Catat bukti dari pemasok",
    recordDescription:
      "Tinjau bukti sebelumnya sebelum mencatat tagihan atau entri jurnal.",
    company: "Perusahaan",
    vendor: "Pemasok",
    chooseSupplier: "Pilih pemasok",
    operation: "Tindakan",
    provider: "Penyedia",
    reference: "Referensi sumber",
    invoiceReference: "Nomor faktur pemasok",
    servicePeriodStart: "Awal periode layanan (YYYY-MM-DD)",
    servicePeriodEnd: "Akhir periode layanan (YYYY-MM-DD)",
    date: "Tanggal pembukuan (YYYY-MM-DD)",
    gross: "Jumlah bruto",
    tax: "Jumlah pajak terkonfirmasi",
    currency: "Mata uang (EUR, USD, atau PLN)",
    memo: "Keterangan",
    preview: "Pratinjau saja",
    debit: "Akun debit atau beban",
    credit: "Akun kredit",
    result: "Hasil",
    balances: "Saldo penyedia",
    observed: "Saldo hasil pembacaan",
    interval: "Biaya interval terakhir, dasar perhitungan belum terverifikasi",
    unavailable: "Tidak tersedia",
    recent: "Bukti terbaru",
    noBindings: "Belum ada penyedia yang ditetapkan untuk perusahaan ini.",
    noEvidence: "Belum ada bukti dari pemasok yang tercatat.",
    loading: "Memuat bukti dari pemasok…",
    selectCompany: "Pilih perusahaan untuk melihat bukti dari pemasok.",
    run: "Tampilkan bukti dari pemasok",
    previewEvidence: "Pratinjau bukti",
    invalid:
      "Periksa referensi sumber, jumlah terverifikasi, mata uang perusahaan, akun, dan periode yang masih terbuka.",
    conflict: "Referensi sumber ini sudah digunakan untuk bukti lain.",
    taxHint: "Masukkan 0 jika sumber memastikan tidak ada pajak.",
    referralHint:
      "Pilih pemasok sesuai email penerima yang terverifikasi. Ambil jumlah bruto, mata uang, dan pajak dari dokumen komisi. Permintaan pencairan hanya mencatat kredit sehingga tidak memuat angka tersebut.",
    evidenceHint:
      "Gunakan kuitansi atau laporan asli. Saldo penyedia saja belum cukup.",
    openBill: "Buka tagihan",
    openJournal: "Buka jurnal",
    banked:
      "Tinjau saldo hasil pembacaan dan biaya yang terpantau. Biaya interval sebelumnya mungkin berupa perkiraan.",
    kind: {
      processorFee: "Gunakan biaya pemrosesan yang terverifikasi",
      fundBill: "Tagihan prabayar pemasok",
      bind: "Tetapkan penyedia",
      bill: "Tagihan pemasok",
      fund: "Isi saldo prabayar",
      consume: "Gunakan saldo prabayar",
      paid: "Catat beban yang sudah dibayar",
      sponsorship: "Gunakan catatan sponsor",
      referral: "Siapkan tagihan komisi rujukan",
    },
    outcome: {
      linked: "Dokumen pemasok sudah ditautkan",
      preview: "Pratinjau lolos pemeriksaan",
      bound: "Penyedia sudah ditetapkan",
      bill: "Draf tagihan sudah dibuat",
      posted: "Entri jurnal sudah dibukukan",
      replayed: "Sudah tercatat",
      review:
        "Perlu ditinjau. Catatan sumber saja belum cukup untuk memastikan penyelesaian pembayaran dalam mata uang domestik atau pajaknya.",
    },
  },
  openUncensoredReconciliation: {
    window: "OpenUncensored pada {{day}} UTC. {{outcome}}",
    balanceGap: "Salah satu catatan saldo tengah malam UTC tidak tersedia.",
    invalidBalance:
      "Salah satu catatan saldo tengah malam UTC tidak dapat divalidasi.",
    credentialChanged: "Kunci API berubah di antara dua pencatatan saldo.",
    fundingUnresolved:
      "Isi ulang dan penyesuaian saldo untuk periode ini belum dikonfirmasi.",
    missingAttempts: "Data biaya percobaan tidak tersedia atau belum lengkap.",
    partialComparison:
      "Saldo dompet terpakai {{actual}}, sedangkan biaya percobaan yang tercatat {{recorded}} ({{drift}}). Sebagian biaya belum tercatat, sehingga batas 5% belum bisa diperiksa.",
    withinLimit:
      "Saldo berkurang {{actual}} karena pemakaian. Biaya percobaan yang tercatat {{recorded}}. Selisih {{drift}} masih dalam batas 5%.",
    drift:
      "Saldo berkurang {{actual}} karena pemakaian. Biaya percobaan yang tercatat {{recorded}}. Besar selisih {{drift}} melampaui 5%.",
    zeroSpend:
      "Tidak ada pemakaian yang mengurangi saldo. Biaya percobaan yang tercatat {{recorded}}.",
    readFailed: "Data pencocokan biaya tidak dapat dibaca.",
  },
  spendAlert: {
    explained: "Buku besar menjelaskan lonjakan pemakaian pada {{provider}}.",
    unexplained: "Kunci {{provider}} mungkin bocor.",
    underRecorded:
      "Biaya {{provider}} yang tercatat di buku besar terlalu rendah.",
    estimateGap:
      "Biaya yang dilaporkan penyedia lebih tinggi {{gap}} dari catatan buku besar. Buku besar mencakup {{estimated}} dalam perkiraan biaya.",
    cap: "Pengeluaran {{spend}} dalam {{hours}} jam ({{rate}}/jam, batas {{cap}}/jam).",
    drain:
      "Pengeluaran {{rate}}/jam mencapai {{ratio}} kali rata-rata {{baseline}}/jam dari {{coveredHours}} jam dengan data (batas {{limit}} kali).",
    dailyCap:
      "Debit dompet pada {{day}} UTC berjumlah {{spend}} (batas harian {{cap}}).",
    dailyDrain:
      "Debit dompet pada {{day}} UTC berjumlah {{spend}}, {{ratio}} kali rata-rata harian {{baseline}} dari {{days}} hari dengan data (batas {{limit}} kali).",
    ledgerCost:
      "Buku besar mencatat biaya penyedia sebesar {{cost}} untuk periode ini.",
    absorbedCost:
      "{{cost}} di antaranya ditagih penyedia untuk percobaan yang tidak dibebankan ke pengguna mana pun (kami tanggung).",
    topWallets: "Dompet dengan pemakaian kredit tertinggi: {{wallets}}.",
  },
  category: "Keuangan",
  documents: {
    status: "Status",
    activeFilters: "{{label}} aktif",
    loadFailed: "Gagal memuat dokumen",
    loadFailedHint: "Coba muat ulang daftar ini.",
    scopeDenied: "Anda tidak punya akses ke dokumen yang dipilih.",
    retry: "Coba lagi",
    openAction: "Buka",
    pickAction: "Pilih",
    pageSingle: "Halaman {{page}} dari {{pages}} · {{total}} hasil",
    clearCompany: "Hapus filter perusahaan",
    clearCustomer: "Hapus filter pelanggan",
    pageTotals: "Total · {{currency}}",
    pageDocumentCount: "Dokumen di halaman ini: {{count}}",
    search: "Cari dokumen",
    matches: "Dokumen yang cocok ({{count}})",
    emptyTitle: "Tidak ada dokumen yang cocok dengan filter ini",
    emptyHint: "Ubah pencarian atau filter, lalu coba lagi.",
    allCompanies: "Semua perusahaan yang bisa Anda akses",
    chooseCompany: "Pilih perusahaan",
    allCustomers: "Semua pelanggan",
    chooseCustomer: "Pilih pelanggan",
    apply: "Terapkan filter",
    clear: "Hapus filter",
    page: "Halaman {{page}} dari {{pages}} · {{total}} hasil",
    previous: "Halaman sebelumnya",
    next: "Halaman berikutnya",
    select: "Pilih {{reference}}",
    open: "Buka {{reference}}",
    noReference: "Tanpa referensi",
    invoices: "Faktur pelanggan",
    bills: "Tagihan pemasok",
    estimates: "Estimasi penjualan",
    heading: "Dokumen niaga",
  },
  tags: {
    finance: "keuangan",
    vibeSense: "vibe-sense",
  },
  enums: {
    source: {
      stripe: "Stripe",
      nowpayments: "NOWPayments",
      whop: "Whop",
      openrouter: "OpenRouter",
      nanoGpt: "NanoGPT",
      venice: "Venice",
      uncensoredAi: "uncensored.ai",
      gab: "Gab AI",
      freedomGpt: "FreedomGPT",
      modelsLab: "ModelsLab",
      edenAi: "Eden AI",
      mojeek: "Mojeek",
      yep: "Yep",
      brave: "Brave Search",
      kagi: "Kagi",
      openUncensored: "OpenUncensored",
    },
    provider: {
      all: "Semua penyedia",
    },
    eventKind: {
      charge: "Tagihan",
      refund: "Pengembalian dana",
      dispute: "Sengketa",
      cancellation: "Pembatalan",
      payout: "Pencairan",
      fee: "Biaya pemrosesan",
    },
    runStatus: {
      ok: "OK",
      skipped: "Dilewati",
      failed: "Gagal",
    },
    alertType: {
      lowBalance: "Saldo prabayar rendah",
      negativeMargin: "Margin negatif",
      thinMargin: "Margin tipis",
      balanceDrain: "Saldo turun cepat",
      spendSpike: "Lonjakan pengeluaran",
      refundSpike: "Lonjakan pengembalian dana",
      disputeSpike: "Lonjakan sengketa",
      cancellationSpike: "Lonjakan pembatalan",
      billingGap: "Selisih tagihan",
      checkoutStall: "Checkout tidak selesai dibayar",
    },
    severity: {
      warning: "Peringatan",
      critical: "Kritis",
    },
    threshold: {
      openrouterAutoTopUpFloorUsd:
        "Ambang peringatan isi saldo otomatis OpenRouter (USD)",
      openrouterAutoTopUpGraceHours:
        "Masa tenggang isi saldo otomatis OpenRouter (jam)",
      gabLowBalanceCredits: "Ambang saldo Gab AI (kredit)",
      uncensoredAiLowBalanceUsd: "Ambang saldo kunci API uncensored.ai (USD)",
      freedomGptLowBalanceCredits: "Ambang saldo FreedomGPT (kredit)",
      nanoGptAutoTopUpFloorUsd:
        "Ambang peringatan isi saldo otomatis NanoGPT (USD)",
      nanoGptAutoTopUpGraceHours:
        "Masa tenggang isi saldo otomatis NanoGPT (jam)",
      veniceAutoTopUpFloorUsd:
        "Ambang peringatan isi saldo otomatis Venice (USD)",
      modelsLabAutoTopUpFloorUsd:
        "Ambang peringatan isi saldo otomatis ModelsLab (USD)",
      modelsLabAutoTopUpGraceHours:
        "Masa tenggang isi saldo otomatis ModelsLab (jam)",
      edenAiLowBalanceUsd: "Ambang saldo Eden AI (USD)",
      mojeekLowBalanceUsd: "Ambang saldo Mojeek (USD)",
      yepLowBalanceUsd: "Ambang saldo Yep (USD)",
      braveLowBalanceUsd: "Ambang saldo Brave Search (USD)",
      kagiLowBalanceUsd: "Ambang saldo Kagi (USD)",
      openUncensoredLowBalanceUsd: "Ambang saldo OpenUncensored (USD)",
      veniceAutoTopUpGraceHours:
        "Masa tenggang isi saldo otomatis Venice (jam)",
      marginFloorPct: "Batas bawah margin (%)",
      drainMultiplier:
        "Ambang penurunan saldo (kelipatan rata-rata sebelumnya)",
      hourlySpendCapUsd: "Batas pengeluaran per penyedia per jam ($/jam)",
      minSpikeUsd: "Pengeluaran minimum untuk mendeteksi lonjakan ($)",
      refundRatePct: "Batas tingkat pengembalian dana (% dari tagihan)",
      disputeCountDaily: "Sengketa per hari",
      cancellationMultiplier:
        "Ambang lonjakan pembatalan (kelipatan rata-rata sebelumnya)",
      cancellationMin: "Jumlah pembatalan minimum untuk mendeteksi lonjakan",
      billingGapPct: "Batas selisih terhadap tagihan (% di atas nilai tagihan)",
      alertDedupHours: "Jeda pengulangan peringatan (jam)",
      minRevenueUsd: "Pendapatan harian minimum untuk menilai margin ($)",
      minCostUsd: "Biaya harian minimum untuk menilai margin ($)",
    },
    scope: {
      all: "Semua",
      balances: "Hanya saldo penyedia",
      revenue: "Hanya pendapatan",
    },
    costCoverage: {
      complete: "Lengkap",
      partial: "Data biaya sebagian",
      none: "Biaya tidak diketahui",
    },
    metric: {
      stripeRevenue: "Kas masuk dari Stripe (bruto, $)",
      nowpaymentsRevenue: "Kas masuk dari NOWPayments (bruto, $)",
      netRevenue: "Kas masuk bersih setelah pengembalian dana ($)",
      refunds: "Kas yang dikembalikan ($)",
      upstreamCost: "Pengeluaran ke penyedia dari pembacaan saldo ($)",
      internalBilled: "Kredit terpakai berdasarkan harga daftar ($)",
      grossMarginUsd: "Margin cakupan versi lama ($)",
      grossMarginPct: "Margin cakupan versi lama (%)",
      providerSpend: "Pengeluaran ke penyedia ($)",
      providerBalance: "Sisa saldo penyedia ($)",
      providerBalanceNative: "Sisa saldo penyedia (kredit penyedia)",
      providerCost: "Biaya penyedia dari catatan pemakaian internal ($)",
      costTotal: "Biaya semua penyedia ($)",
      costPaid: "Biaya penyedia untuk pemakaian berbayar ($)",
      costFree: "Biaya penyedia untuk pemakaian gratis ($)",
      consumedList: "Kredit terpakai berdasarkan harga daftar ($)",
      earned:
        "Pendapatan dari kredit berbayar yang terpakai, berdasarkan harga beli ($)",
      freeList: "Kredit gratis terpakai berdasarkan harga daftar ($)",
      aiMarginUsd: "Margin AI: pendapatan dikurangi biaya penyedia ($)",
      aiMarginPct: "Margin AI (% dari pendapatan)",
      paidMarginUsd: "Margin pemakaian berbayar ($)",
      paidMarginPct: "Margin pemakaian berbayar (%)",
      alerts: "Peringatan yang muncul",
    },
  },
  marginGuard: {
    title: "Penjaga Margin Penyedia",
    titleShort: "Penjaga Margin",
    description:
      "Pemeriksaan harian hari UTC terakhir yang sudah selesai: belanja dompet tiap penyedia dibanding buku besar kami ditambah biaya percobaan yang kami tanggung, dan biaya tercatat tiap model dibanding kredit yang ditagih. Mengirim email ke hi@ dan thea@ saat ada yang turun di bawah margin bersih 30%.",
    taskName: "Penjaga Margin Penyedia",
    taskDescription:
      "Harian: menandai tiap penyedia dan model di bawah margin bersih 30% pada hari UTC terakhir yang sudah selesai.",
    fields: {
      dryRun: {
        label: "Uji coba",
        description: "Hitung dan tampilkan, tanpa mengirim email",
      },
    },
    response: {
      windowFrom: "Awal periode (UTC)",
      windowTo: "Akhir periode (UTC)",
      providersChecked: "Penyedia diperiksa",
      modelsChecked: "Model diperiksa",
      belowTarget: "Di bawah 30% bersih",
      reconcile: "Rekonsiliasi dompet dan biaya yang kami tanggung",
      alertsSent: "Peringatan terkirim",
    },
    success: {
      title: "Pemeriksaan margin selesai",
      description: "Penyedia dan model diperiksa terhadap target bersih 30%",
    },
  },
  ingest: {
    title: "Sinkronisasi data keuangan",
    titleShort: "Sinkronisasi",
    description:
      "Baca data pendapatan aktual dari Stripe, Whop, dan NOWPayments serta saldo aktual penyedia. Proses ini menghitung margin harian dan memunculkan peringatan tanpa memindahkan dana.",
    task: {
      balancesName: "Sinkronisasi saldo penyedia",
      revenueName: "Sinkronisasi pendapatan",
      balances:
        "Setiap jam, baca saldo semua penyedia, hitung pengeluaran, dan tandai penurunan saldo serta lonjakan pengeluaran.",
      revenue:
        "Setiap hari, ambil pendapatan Stripe, Whop, dan NOWPayments, hitung margin, lalu tandai pengembalian dana, sengketa, dan margin tipis.",
    },
    fields: {
      scope: {
        label: "Cakupan",
        description: "Data yang akan diambil",
      },
      dryRun: {
        label: "Simulasi",
        description:
          "Baca dan hitung data tanpa menyimpan atau mengirim apa pun",
      },
      windowDays: {
        label: "Rentang pendapatan (hari)",
        description:
          "Jumlah hari ke belakang untuk mengambil ulang data pendapatan. Bawaan: 3 hari.",
      },
      backfillFrom: {
        label: "Hitung ulang dari (YYYY-MM-DD)",
        description:
          "Hitung ulang pendapatan dan ringkasan harian dari tanggal UTC ini sampai tanggal akhir. Gunakan simulasi untuk melihat hasilnya. Kosongkan untuk sinkronisasi biasa.",
      },
      backfillTo: {
        label: "Hitung ulang sampai (YYYY-MM-DD)",
        description:
          "Hari terakhir dalam UTC yang akan dihitung ulang. Tanggal bawaan adalah hari ini.",
      },
    },
    response: {
      dryRun: "Simulasi",
      ranAt: "Waktu dijalankan",
      sources: "Sumber",
      days: "Kas masuk dan pengeluaran ke penyedia per hari",
      alertsRaised: "Peringatan yang muncul",
      alertsSuppressed: "Peringatan duplikat yang dilewati",
      alerts: "Peringatan",
    },
    widget: {
      hint: "Hanya membaca akun kita sendiri. Sumber tanpa endpoint akan dilewati dan alasannya dicatat.",
      submit: "Jalankan sinkronisasi",
      submitting: "Sedang berjalan…",
      result: "Hasil sinkronisasi",
      resultDry: "Simulasi (tanpa menyimpan atau mengirim data)",
      events: "{{count}} baris",
      margin:
        "Kas masuk dan pengeluaran ke penyedia per hari, sebelum penghitungan margin",
      dayLine: "kas masuk {{cash}} · pengeluaran ke penyedia {{cost}}",
      costUnknown: "biaya tidak diketahui",
      alerts: "Peringatan: {{raised}} muncul, {{suppressed}} dilewati",
    },
  },
  status: {
    title: "Keuangan",
    titleShort: "Biaya dan margin",
    description:
      "Bandingkan pendapatan dengan biaya penyedia. Lihat saldo penyedia, margin, peringatan, dan ambang batas.",
    response: {
      lastIngestAt: "Percobaan sinkronisasi terakhir",
      lastSuccessfulIngestAt: "Sinkronisasi sumber terakhir yang berhasil",
      asOf: "Waktu pemeriksaan status",
      sources: "Sumber",
      week: "7 hari terakhir",
      days: "Margin AI dan kas masuk harian",
      alerts: "Peringatan terbaru",
      thresholds: "Ambang batas",
    },
    widget: {
      back: "Kembali",
      title: "Keuangan",
      refresh: "Muat ulang",
      runIngest: "Jalankan sinkronisasi",
      loading: "Memuat data keuangan…",
      lastIngest: "Percobaan sinkronisasi terakhir {{when}}",
      lastSuccessful: "Sinkronisasi terakhir berhasil {{when}}",
      snapshot: "Pembacaan saldo penyedia terakhir {{when}}",
      stale: "Data saldo kedaluwarsa",
      noBalance: "Saldo belum dilaporkan",
      noSources: "Belum ada data dari sumber keuangan.",
      never: "belum pernah",
      neverRun: "Belum dijalankan",
      margin: {
        title: "Margin AI (7 hari terakhir)",
        earned: "Pendapatan dari kredit berbayar",
        cost: "Biaya penyedia",
        margin: "Margin AI",
        pct: "Margin AI (%)",
        paidPct: "Margin pemakaian berbayar (%)",
        basis:
          "Pendapatan dihitung dari kredit berbayar yang terpakai sesuai harga beli. Biaya mencakup biaya penyedia untuk semua pemakaian, termasuk kredit gratis senilai {{free}} berdasarkan harga daftar.",
        cash: "Kas masuk bersih: {{net}}. Biaya pemrosesan: {{fees}}. Arus kas dicatat terpisah dari biaya penyedia.",
        cashDay: "kas masuk {{net}}",
        empty: "Tidak ada pemakaian dalam 7 hari terakhir.",
        missingPct: "Belum ada pendapatan",
      },
      providers: {
        title: "Saldo penyedia",
        lastSpend: "Pengeluaran sejak pembacaan terakhir: {{amount}}",
        lastSpendEstimate:
          "Perkiraan pengeluaran sejak pembacaan terakhir: {{amount}}",
        previousDaySpend: "Tagihan API pada {{day}} UTC: {{amount}}",
        lastNativeSpend: "Tagihan API hingga akhir jam sebelumnya: {{amount}}",
        noSpend: "Belum ada pengeluaran yang terukur",
      },
      revenue: {
        title: "Sumber pendapatan",
        fallback: "Sumber cadangan: catatan internal",
      },
      alerts: {
        title: "Peringatan terbaru",
        empty: "Belum ada peringatan yang tercatat",
      },
      thresholds: {
        title: "Ambang batas",
        hint: "Nilai bawaan berlaku sampai Anda menetapkan nilai sendiri. Peringatan yang sama muncul paling banyak sekali per interval.",
        custom: "Kustom",
        default: "Bawaan",
        edit: "Edit",
      },
    },
  },
  thresholds: {
    title: "Atur ambang keuangan",
    titleShort: "Atur ambang",
    description:
      "Ganti satu ambang peringatan. Saat nilai pengganti dinonaktifkan, nilai bawaan berlaku kembali.",
    fields: {
      key: { label: "Ambang batas", description: "Batas yang akan diubah" },
      value: { label: "Nilai", description: "Batas baru" },
      enabled: {
        label: "Gunakan nilai ini",
        description: "Nonaktif untuk kembali ke nilai bawaan",
      },
      note: {
        label: "Catatan",
        description: "Alasan memilih batas ini",
        placeholder:
          "mis. minggu peluncuran, kemungkinan ada pengembalian dana",
      },
    },
    response: { key: "Ambang tersimpan" },
    widget: {
      back: "Kembali",
      hint: "Perubahan berlaku pada sinkronisasi berikutnya.",
    },
  },
  series: {
    title: "Deret waktu keuangan",
    titleShort: "Keuangan",
    description:
      "Deret waktu pemantauan keuangan mencakup pendapatan per pemroses, pendapatan bersih, biaya penyedia, margin, pengeluaran dan saldo penyedia, serta peringatan.",
    fields: {
      resolution: {
        label: "Resolusi waktu",
        description: "Durasi tiap interval",
      },
      range: {
        label: "Rentang",
        description: "Rentang waktu data yang diambil",
      },
      lookback: {
        label: "Periode awal",
        description: "Interval data tambahan sebelum awal rentang",
      },
      metric: {
        label: "Metrik",
        description: "Deret waktu yang akan ditampilkan di grafik",
      },
      provider: {
        label: "Penyedia",
        description: "Filter pengeluaran dan saldo penyedia",
      },
      costProvider: {
        label: "Penyedia untuk biaya",
        description:
          "ID penyedia API untuk biaya, misalnya openrouter, nano-gpt, atau unattributed",
      },
      result: { label: "Deret waktu", description: "Deret waktu keuangan" },
      meta: { label: "Metadata", description: "Metadata eksekusi" },
    },
  },
  errors: {
    validation: {
      title: "Input tidak valid",
      description: "Periksa kolom yang ditandai",
    },
    unauthorized: {
      title: "Belum masuk",
      description: "Masuk sebagai admin",
    },
    forbidden: {
      title: "Khusus admin",
      description: "Perlu peran admin untuk memakai alat keuangan",
    },
    notFound: {
      title: "Tidak ditemukan",
      description: "Entri tersebut tidak ada",
    },
    conflict: {
      title: "Konflik",
      description: "Entri sudah berubah. Muat ulang dan coba lagi",
    },
    server: {
      title: "Kesalahan server",
      description: "Permintaan gagal diselesaikan",
    },
    network: {
      title: "Gangguan jaringan",
      description: "Permintaan tidak sampai ke server",
    },
    unknown: {
      title: "Kesalahan tidak dikenal",
      description: "Terjadi kegagalan yang tidak terduga",
    },
    unsavedChanges: {
      title: "Perubahan belum tersimpan",
      description: "Simpan atau buang perubahan terlebih dahulu",
    },
    invalidThreshold: "Isi ambang dengan angka nol atau lebih",
    ingestFailed: "Sinkronisasi data keuangan gagal: {{error}}",
    backfill: {
      invalidRange:
        "Tanggal mulai penghitungan ulang harus valid dan paling lambat sama dengan tanggal akhir (YYYY-MM-DD)",
      tooWide:
        "Rentang penghitungan ulang terlalu panjang. Maksimal {{max}} hari sekali jalan",
    },
  },
  success: {
    title: "Selesai",
    description: "Tersimpan",
  },
};
