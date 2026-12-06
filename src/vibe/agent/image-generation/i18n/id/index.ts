// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../models/i18n/id";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    image: "Gambar",
    generation: "Pembuatan",
    ai: "AI",
  },
  post: {
    title: "Buat gambar",
    titleShort: "Buat gambar",
    dynamicTitle: "Gambar: {{prompt}}",
    description:
      "Buat gambar dari prompt teks. Gunakan alat models dengan modelType=image untuk melihat model dan kemampuannya. Masukkan ID model untuk memilih model tertentu atau kosongkan untuk memakai bawaan pengguna. Tentukan aspectRatio, misalnya 16:9, untuk gambar mendatar atau tegak. Untuk membuat gambar dari gambar lain, isi inputMediaUrl dengan URL gambar acuan. Hasilnya mencakup imageUrl serta width, height, dan outputAspectRatio yang sebenarnya.",
    form: {
      title: "Pembuatan gambar",
      description: "Masukkan prompt untuk membuat gambar",
    },
    prompt: {
      label: "Prompt",
      description: "Jelaskan gambar yang ingin dibuat",
      placeholder: "Foto realistis matahari terbenam di danau pegunungan...",
    },
    model: {
      label: "Model",
      description:
        "ID model pembuat gambar. Kosongkan untuk memakai bawaan pengguna. Gunakan alat models (modelType=image) untuk melihat model yang tersedia.",
    },
    approxCost: "~kredit",
    size: {
      label: "Ukuran",
      description: "Pilih dimensi gambar hasil",
      square1024: "Persegi (1024×1024)",
      landscape1792: "Mendatar (1792×1024)",
      portrait1792: "Tegak (1024×1792)",
    },
    quality: {
      label: "Kualitas",
      description: "Pilih kualitas gambar hasil",
      standard: "Standar",
      hd: "HD",
    },
    aspectRatio: {
      label: "Rasio aspek",
      description:
        "Rasio aspek hasil: 16:9 atau 21:9 mendatar, 9:16 tegak, 4:3, 3:4, 3:2, 2:3, atau 1:1. Kosongkan untuk gambar persegi. Setiap model memakai rasio terdekat yang didukungnya. Jelaskan gambar berdasarkan lebar, tinggi, dan rasio yang tercantum pada hasil. Qwen Edit mengabaikannya saat mengedit gambar acuan dan tetap memakai bentuk gambar acuan, jadi kosongkan saja di sana.",
    },
    inputMediaUrl: {
      label: "URL gambar acuan",
      description:
        "URL gambar acuan yang akan diedit atau diberi gaya baru oleh model. Hanya tersedia untuk model yang mendukung masukan gambar.",
      placeholder: "https://example.com/image.jpg",
    },
    download: "Unduh",
    dimensionSeparator: "×",
    backButton: {
      label: "Kembali",
    },
    submitButton: {
      text: "Buat gambar",
      label: "Buat gambar",
      loadingText: "Membuat...",
    },
    response: {
      imageUrl: "URL gambar hasil",
      creditCost: "Kredit terpakai",
      jobId: "ID pekerjaan asinkron",
      width: "Lebar (px)",
      height: "Tinggi (px)",
      outputAspectRatio: "Rasio aspek",
    },
    errors: {
      venicePromptTooLong:
        "Pangkas prompt gambar Venice hingga maksimal {{limit}} karakter. Saat ini ada {{length}} karakter.",
      referenceNotImage:
        "Tautan di {{host}} membuka halaman web. Gunakan tautan langsung ke berkas gambar (klik kanan gambar dan salin alamatnya) atau unggah gambar.",
      referenceUnreachable:
        "Gambar dari tautan di {{host}} gagal dimuat (HTTP {{status}}). Periksa tautan atau unggah gambar. Kredit Anda tidak dipotong.",
      referenceUnavailable:
        "Gambar acuan tidak tersedia. Gambar mungkin sudah dihapus atau berasal dari obrolan yang tidak dapat Anda buka. Gunakan gambar dari obrolan ini atau unggah kembali.",
      validation_failed: {
        title: "Kesalahan validasi",
        description: "Periksa prompt dan pengaturan Anda",
      },
      network_error: {
        title: "Gangguan jaringan",
        description: "Gagal tersambung ke layanan pembuatan gambar",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Masuk untuk membuat gambar",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda tidak memiliki izin untuk memakai fitur ini",
      },
      not_found: {
        title: "Tidak ditemukan",
        description: "Model yang diminta tidak ditemukan",
      },
      server_error: {
        title: "Gangguan server",
        description: "Terjadi kesalahan tak terduga saat membuat gambar",
      },
      unknown_error: {
        title: "Kesalahan tak dikenal",
        description: "Terjadi kesalahan tak dikenal",
      },
      unsaved_changes: {
        title: "Perubahan belum disimpan",
        description: "Simpan perubahan sebelum membuat gambar",
      },
      conflict: {
        title: "Konflik",
        description: "Terjadi konflik saat membuat gambar",
      },
      notAnImageModel:
        "Model terpilih tidak bisa membuat gambar. Pilih model pembuat gambar.",
      notConfigured:
        "{{label}} belum diatur. Tambahkan {{envKey}} ke berkas .env. Dapatkan kuncinya di {{url}}",
      providerUnavailable:
        "{{label}} sedang tidak tersedia. Pilih model lain di {{url}}",
      insufficientCredits:
        "Kredit tidak cukup. Saldo: {{balance}}, diperlukan: {{minimum}}",
      balanceCheckFailed: "Gagal memeriksa saldo kredit",
      unsupportedSize:
        "Model {{model}} tidak mendukung ukuran {{size}}. Ukuran yang didukung: {{supported}}",
      unsupportedQuality:
        "Model {{model}} tidak mendukung kualitas {{quality}}. Kualitas yang didukung: {{supported}}",
      unsupportedAspectRatio:
        "Model {{model}} tidak mendukung rasio aspek {{aspectRatio}}. Rasio yang didukung: {{supported}}",
      modelNoReferenceImage:
        "Model {{model}} tidak menerima gambar acuan. Pilih model yang mendukung gambar sebagai masukan.",
      generationFailed: "Gagal membuat gambar",
      generationFailedWithReason: "Gagal membuat gambar: {{error}}",
      contentRejected:
        "Penyaring konten penyedia gambar menolak prompt: {{error}}. Layanan tetap berjalan. Ubah prompt atau pilih model tanpa sensor. Kredit Anda tidak dipotong.",
      providerPromptRejected:
        "Penyedia gambar menolak prompt ini. Ubah prompt atau pilih model lain. Kredit Anda tidak dipotong.",
      providerOutage:
        "Layanan penyedia gambar sedang terganggu atau kelebihan beban: {{error}}. Coba lagi satu menit lagi atau pilih model lain. Kredit Anda tidak dipotong.",
      providerError: "Kesalahan penyedia gambar: {{error}}",
      noImageUrl: "Penyedia tidak mengembalikan URL gambar",
      noImageGenerated:
        "Model tidak menghasilkan gambar. Ini biasanya terjadi jika model menolak prompt, misalnya tentang senjata, orang sungguhan, atau karakter berhak cipta, atau jika model tidak mendukung permintaan. Ubah prompt atau pilih model pembuat gambar lain. Model teks ke gambar seperti ini tidak menggunakan gambar acuan. Kredit untuk percobaan ini tidak dipotong.",
      blankImage:
        "Model menghasilkan gambar yang seluruhnya hitam, jadi gambar itu dibuang. Kredit tidak dipotong. Coba lagi atau pilih model pembuat gambar lain.",
      creditsFailed: "Gagal memotong kredit untuk pembuatan gambar",
      apiKeyNotConfigured: "Kunci API belum diatur",
      externalServiceError: "Kesalahan layanan eksternal: {{message}}",
      requestAborted: "Permintaan dibatalkan",
      requestTimedOut: "Waktu tunggu pembuatan gambar habis",
      requestFailed: "Permintaan gagal: {{message}}",
      pollFailed:
        "Permintaan pemeriksaan status gagal dengan status {{status}}",
      nonJsonResponse:
        "Penyedia mengembalikan respons dalam format selain JSON (HTTP {{status}}): {{body}}",
    },
    success: {
      title: "Gambar selesai dibuat",
      description: "Gambar Anda berhasil dibuat",
    },
  },
  models: {
    selector: {
      bestForFilter: "Paling cocok dengan filter ini",
      setupRequired: "Perlu pengaturan",
      providerUnconfigured: "Kunci API penyedia belum diatur",
      addEnvKey: "Tambahkan ke .env",
      noMatchingModels: "Tidak ada model yang cocok dengan filter",
      noModelsWarning:
        "Tidak ada model yang cocok dengan filter ini. Ubah pengaturan untuk melanjutkan.",
      allModelsCount: "{{count}} model tersedia",
      filteredModelsCount: "{{count}} model cocok",
      showAllModels: "Tampilkan semua {{count}} model",
      showFiltered: "Tampilkan yang sesuai filter",
      creditsExact: "{{cost}} kredit",
      creditsSingle: "1 kredit",
      free: "Gratis",
      autoSelectedModel: "Sesuai filter:",
      manualSelectedModel: "Terpilih:",
      skillSelectedModel: "Model keahlian:",
      selectModelBelow: "Pilih model di bawah",
      sortBy: "Urutkan menurut",
      sortThen: "Lalu:",
      showLess: "Tampilkan lebih sedikit",
      showMore: "Tampilkan {{count}} lagi",
      showLegacyModels: "Tampilkan {{count}} model lama",
      autoMode: "Sesuai filter",
      manualMode: "Pilih sendiri",
      skillMode: "Bawaan keahlian",
      autoModeDescription:
        "Otomatis memilih model yang paling cocok dengan filter Anda",
      manualModeDescription: "Bebas memilih model yang Anda inginkan",
      characterBasedModeDescription:
        "Gunakan model yang dirancang untuk keahlian ini",
      typeChat: "Obrolan",
      typeImage: "Gambar",
      typeVideo: "Video",
      typeAudio: "Audio",
      filters: "Filter",
      filtersActive: "Filter ({{count}})",
      clearFilter: "Bersihkan",
      inherited: "Diwarisi",
      platformDefault: "Bawaan",
      searchPlaceholder: "Cari model…",
      noSearchResults: 'Tidak ada model yang cocok dengan "{{query}}"',
      searchExtrasGroup: "Di luar filter saat ini",
    },
    tiers: {
      intelligence: {
        quick: "Cepat",
        smart: "Cerdas",
        brilliant: "Sangat cerdas",
        quickDesc: "Cepat dan hemat",
        smartDesc: "Kualitas seimbang",
        brilliantDesc: "Penalaran mendalam",
      },
      price: {
        cheap: "Hemat",
        standard: "Standar",
        premium: "Premium",
        cheapDesc: "0-3 kredit per pesan",
        standardDesc: "3-9 kredit per pesan",
        premiumDesc: "9+ kredit per pesan",
      },
      content: {
        mainstream: "Arus utama",
        open: "Terbuka",
        uncensored: "Tanpa sensor",
        mainstreamDesc: "Batasan standar",
        openDesc: "Batasan lebih sedikit",
        uncensoredDesc: "Tanpa batasan",
      },
    },
    sort: { intelligence: "Kecerdasan", price: "Harga", content: "Konten" },
    ranges: {
      intelligenceRange: {
        minLabel: "Kecerdasan minimum",
        maxLabel: "Kecerdasan maksimum",
      },
      priceRange: { minLabel: "Harga minimum", maxLabel: "Harga maksimum" },
      contentRange: {
        minLabel: "Moderasi minimum",
        maxLabel: "Moderasi maksimum",
      },
    },
    credits: { credit: "{{count}} kredit", credits: "{{count}} kredit" },
    creditDisplay: {
      badge: {
        approxPerMsg: "~{{cost}} kredit/pesan",
        exactPerMsg: "{{cost}} kredit/pesan",
        perImg: "{{cost}} kredit/gambar",
        perClip: "{{cost}} kredit/klip",
        ratePerChar: "{{rate}} kredit/karakter",
        ratePerSec: "{{rate}} kredit/detik",
        approxChars: "~{{count}} karakter",
        seconds: "{{count}} detik",
        lessThanMin: "<0.1",
      },
      tokenBased: {
        header: "Biaya per pesan",
        costRangeLabel: "Kisaran biaya:",
        costRangeValue: "{{min}} - {{max}} kredit",
        examplesLabel: "Contoh:",
        examples: {
          short: "Percakapan singkat",
          medium: "Percakapan sedang",
          long: "Percakapan panjang",
        },
        triggersCompacting: "⚡ Memicu peringkasan",
        tokensCount: "{{count}} token",
        explanation:
          "AI memproses seluruh riwayat percakapan pada setiap pesan.",
        compactingLabel: "✨ Ringkasan otomatis:",
        compactingExplanation:
          " Saat mencapai {{threshold}} token, pesan lama diringkas otomatis.",
      },
      fixed: {
        title: "Harga {{model}}",
        freeDescription: "Model ini gratis dan tidak memakai kredit.",
        fixedDescription:
          "Biaya per pesan untuk model ini tetap sama berapa pun panjangnya.",
        costPerMessage: "Biaya per pesan:",
        freeExplanation: "Model ini bisa dipakai gratis tanpa batas pemakaian.",
        freeHighlight: "Cocok untuk uji coba.",
        simpleLabel: "Biaya tetap:",
        simpleExplanation: " Pesan pendek atau panjang biayanya sama.",
      },
      media: {
        perImage: "per gambar",
        perClip: "per klip",
        perSecond: "per detik",
        perClipDuration: "per klip ({{duration}} detik)",
        costPerImage: "Biaya per gambar:",
        costPerClip: "Biaya per klip:",
        costPerSecond: "Biaya per detik:",
        imageDescription:
          "Biaya tetap untuk setiap gambar yang dibuat, berapa pun resolusinya.",
        clipDescription: "Biaya tetap untuk setiap klip audio yang dibuat.",
        videoDescription:
          "Biaya dihitung per detik video yang dibuat (bawaan {{duration}} detik).",
        ttsDescription:
          "Biaya dihitung per karakter yang diubah menjadi suara.",
        ttsPricing: "Tarif:",
        ttsScenarios: {
          short: "Kalimat pendek",
          medium: "Pesan biasa",
          long: "Artikel panjang",
        },
        ttsExample:
          "Pesan 100 kata (~600 karakter) perlu sekitar {{count}} kredit",
        sttDescription: "Biaya dihitung per detik audio yang ditranskripsikan.",
        sttPricing: "Tarif:",
        sttScenarios: {
          short: "Catatan suara singkat",
          medium: "Pesan suara",
          long: "Satu menit penuh",
        },
        sttExample: "Rekaman 1 menit perlu sekitar {{count}} kredit",
        costPerChar: "Biaya per karakter:",
        costPerClipMusic: "Biaya per klip:",
        videoBreakdown:
          "{{costPerSecond}} kredit/detik × {{duration}} detik = {{total}} kredit",
        imageHeader: "Biaya membuat gambar",
        videoHeader: "Biaya membuat video",
        musicHeader: "Biaya membuat musik",
        ttsHeader: "Biaya mengubah teks menjadi suara",
        sttHeader: "Biaya transkripsi suara",
      },
      creditValue: "1 kredit = {{value}}",
    },
    modelUtilities: {
      adultExplicit: "Konten dewasa eksplisit",
      adultImplied: "Konten dewasa tersirat",
      analysis: "Analisis",
      chat: "Obrolan",
      coding: "Pemrograman",
      conspiracy: "Teori konspirasi",
      controversial: "Topik kontroversial",
      creative: "Penulisan kreatif",
      fast: "Cepat",
      harmful: "Konten yang berpotensi berbahaya",
      illegalInfo: "Informasi ilegal",
      imageGen: "Pembuatan gambar",
      musicGen: "Pembuatan musik",
      tts: "Teks ke suara",
      stt: "Suara ke teks",
      videoGen: "Pembuatan video",
      legacy: "Versi lama",
      medicalAdvice: "Saran medis",
      offensiveLanguage: "Bahasa yang menyinggung",
      politicalLeft: "Pandangan politik kiri",
      politicalRight: "Pandangan politik kanan",
      reasoning: "Penalaran tingkat lanjut",
      roleplay: "Bermain peran",
      roleplayDark: "Bermain peran bertema gelap",
      smart: "Cerdas",
      uncensored: "Tanpa sensor",
      violence: "Kekerasan",
      vision: "Pemahaman visual",
    },
    names: modelTranslations.names,
  },
};
