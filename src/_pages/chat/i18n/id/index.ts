import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  components: {
    sidebar: {
      login: "Masuk",
      logout: "Keluar",
    },
  },
  common: {
    newChat: "Percakapan baru",
    newPrivateChat: "Percakapan pribadi",
    newSharedChat: "Percakapan bersama",
    newPublicChat: "Percakapan publik",
    newIncognitoChat: "Percakapan samaran",
    newPrivateFolder: "Folder pribadi baru",
    newSharedFolder: "Folder bersama baru",
    newPublicFolder: "Folder publik baru",
    newIncognitoFolder: "Folder samaran baru",
    createNewPrivateFolder: "Buat folder pribadi",
    createNewSharedFolder: "Buat folder bersama",
    createNewPublicFolder: "Buat folder publik",
    createNewIncognitoFolder: "Buat folder samaran",
    privateChats: "Percakapan pribadi",
    sharedChats: "Percakapan bersama",
    publicChats: "Percakapan publik 1A",
    incognitoChats: "Percakapan samaran",
    cronChats: "Percakapan di latar belakang",
    backgroundChats: "Latar belakang",
    remoteChats: "Jarak jauh",
    search: "Cari",
    delete: "Hapus",
    cancel: "Batal",
    save: "Simpan",
    send: "Kirim",
    sending: "Mengirim…",
    edit: "Edit",
    settings: "Pengaturan",
    toggleSidebar: "Tampilkan atau sembunyikan panel samping",
    lightMode: "Mode terang",
    darkMode: "Mode gelap",
    searchPlaceholder: "Cari…",
    searchThreadsPlaceholder: "Cari percakapan…",
    searchResults: "Hasil pencarian ({{count}})",
    noChatsFound: "Tidak ada obrolan yang ditemukan",
    noThreadsFound: "Tidak ada percakapan yang ditemukan",
    enableTTSAutoplay: "Aktifkan pembacaan otomatis",
    disableTTSAutoplay: "Nonaktifkan pembacaan otomatis",
    closeSidebar: "Tutup panel samping",
    close: "Tutup",
    showMore: "Tampilkan lebih banyak",
    showLess: "Tampilkan lebih sedikit",
    viewFullThread: "Lihat percakapan lengkap",
    viewAllThreads: "Lihat semua percakapan",
    backToChat: "Kembali ke obrolan",
    language: "Bahasa",
    loginRequired:
      "Masuk untuk menyimpan folder. Pakai mode samaran untuk mengobrol secara anonim.",

    // Copy Button
    copyButton: {
      copyToClipboard: "Salin ke papan klip",
      copied: "Disalin!",
      copyAsMarkdown: "Salin sebagai Markdown",
      copyAsText: "Salin sebagai teks",
    },

    // Assistant Message Actions
    assistantMessageActions: {
      stopAudio: "Hentikan pemutaran audio",
      playAudio: "Putar audio (+{{cost}} kredit)",
      cancelLoading: "Batalkan pemuatan",
      answerAsAI: "Jawab sebagai model AI",
      deleteMessage: "Hapus pesan",
      actualCostUsed: "Kredit yang terpakai untuk pesan ini",
      tokensUsed: "Total token yang terpakai",
      credits: "kredit",
      tokens: "token",
    },

    // User Message Actions
    userMessageActions: {
      branch: "Buat cabang percakapan dari sini",
      retry: "Coba lagi dengan model atau keterampilan lain",
      deleteMessage: "Hapus pesan",
    },

    // View Mode Toggle
    viewModeToggle: {
      linearView: "Tampilan linear (gaya ChatGPT)",
      threadedView: "Tampilan bercabang (gaya Reddit/Discord)",
      flatView: "Tampilan datar (gaya 4chan)",
      debugView: "Tampilan debug (dengan prompt sistem)",
    },

    // Search Modal
    searchModal: {
      searchAndCreate: "Cari dan buat",
      newChat: "Obrolan baru",
      searchThreadsPlaceholder: "Cari percakapan…",
      noThreadsFound: "Tidak ada percakapan yang ditemukan",
    },

    // Selector
    selector: {
      country: "Negara",
      language: "Bahasa",
    },
  },

  aiTools: {
    modal: {
      title: "Alat AI",
      description:
        "Biasanya alat bisa dibiarkan apa adanya. Saat bantuan aktif, AI bisa memanggil alat sesuai kebutuhan. Sematkan alat hanya jika AI perlu selalu melihatnya.",
      searchPlaceholder: "Cari alat…",
      loading: "Memuat alat…",
      noToolsFound: "Tidak ada alat yang cocok dengan pencarian",
      noToolsAvailable: "Tidak ada alat AI yang tersedia",
      expandAll: "Buka semua",
      collapseAll: "Ciutkan semua",
      selectAll: "Pilih semua",
      deselectAll: "Batalkan semua pilihan",
      enableAll: "Aktifkan semua",
      resetToDefault: "Kembalikan ke bawaan",
      stats: "{{enabled}} dari {{total}} alat disematkan",
      aliases: "Alias",
      requireConfirmation: "Minta konfirmasi sebelum digunakan",
      activeLabel: "disematkan",
      enabledLabel: "diizinkan",
      totalLabel: "total",
      activeTooltip:
        "AI dapat melihat alat yang disematkan setiap kali merespons.",
      enabledTooltip:
        "Jika bantuan aktif, AI bisa memanggil alat yang diizinkan saat diperlukan.",
      legendActive: "Selalu tersedia dalam konteks (disematkan)",
      legendConfirm: "Konfirmasi sebelum dijalankan",
      activeOn:
        "Disematkan dan selalu tersedia dalam konteks. Klik untuk melepas sematan.",
      activeOff:
        "Belum disematkan. AI bisa memanggilnya saat perlu. Klik untuk menyematkan.",
      confirmOn: "Meminta konfirmasi. Klik untuk menonaktifkannya.",
      confirmOff: "Dijalankan otomatis. Klik untuk mewajibkan konfirmasi.",
    },
  },

  confirmations: {
    deleteMessage: "Hapus pesan ini?",
  },

  iconSelector: {
    tabs: {
      library: "Koleksi ikon",
      emoji: "Unicode/emoji",
    },
    emojiTab: {
      label: "Masukkan emoji atau karakter Unicode",
      placeholder: "🤖 atau teks apa saja",
      apply: "Terapkan",
      currentIcon: "Ikon saat ini",
      commonEmojis: "Emoji populer",
    },
  },

  createSkill: {
    title: "Buat keterampilan khusus",
    description: "Tentukan kepribadian, keahlian, dan cara AI bertindak.",
    icon: "Ikon",
    name: "Nama",
    namePlaceholder: "Misalnya, peninjau kode",
    descriptionLabel: "Deskripsi",
    descriptionPlaceholder: "Jelaskan singkat kegunaan keterampilan ini",
    category: "Kategori",
    selectCategory: "Pilih kategori",
    systemPrompt: "Prompt sistem",
    systemPromptPlaceholder:
      "Jelaskan kepribadian, bidang keahlian, dan cara keterampilan ini merespons.",
    voice: "Suara",
    voicePlaceholder: "Pilih suara untuk membacakan teks",
    create: "Buat keterampilan",
    creating: "Sedang membuat…",
    charCount: "{{current}} / {{max}}",
    errors: {
      nameRequired: "Masukkan nama",
      descriptionRequired: "Masukkan deskripsi",
      systemPromptRequired: "Masukkan prompt sistem",
      createFailed: "Keterampilan gagal dibuat. Coba lagi.",
    },
  },

  voice: {
    male: "Pria",
    female: "Wanita",
  },

  editSkill: {
    title: "Edit sebagai keterampilan khusus",
    description:
      "Buat keterampilan khusus dari keterampilan ini. Semua pengaturan bisa diubah.",
    loginRequired:
      "Masuk untuk membuat dan mengedit keterampilan khusus. Keterampilan ini tersimpan di akun Anda.",
    name: "Nama",
    namePlaceholder: "Nama keterampilan khusus",
    descriptionLabel: "Deskripsi",
    descriptionPlaceholder: "Apa kegunaan keterampilan ini?",
    category: "Kategori",
    icon: "Ikon",
    voice: "Suara",
    voicePlaceholder: "Pilih suara",
    preferredModel: "Model pilihan",
    preferredModelPlaceholder: "Model pilihan (opsional)",
    systemPrompt: "Prompt sistem",
    systemPromptPlaceholder: "Jelaskan cara keterampilan ini bertindak…",
    save: "Simpan sebagai keterampilan khusus",
    saveAsCopy: "Simpan salinan",
    saving: "Sedang membuat…",
    cancel: "Batal",
    login: "Masuk untuk mengedit",
    signup: "Buat akun untuk mengedit",
  },

  userProfile: {
    postCount: "{{count}} postingan",
    postCount_other: "{{count}} postingan",
    recentPosts: "Postingan terbaru",
    noPostsYet: "Belum ada postingan",

    // Flat Message View
    flatMessageView: {
      deleteThisMessage: "Hapus pesan ini",
    },
  },
  credits: {
    balance: "Kredit",
    credit: "{{count}} kredit",
    credits: "{{count}} kredit",
    freeCredit: "{{count}} kredit gratis",
    freeCredits: "{{count}} kredit gratis",
    expiringCredit: "{{count}} kredit berbatas waktu",
    expiringCredits: "{{count}} kredit berbatas waktu",
    permanentCredit: "{{count}} kredit tanpa batas waktu",
    permanentCredits: "{{count}} kredit tanpa batas waktu",
    expiresOn: "Berlaku hingga {{date}}",
    expiresAt: "Berlaku hingga",
    buyMore: "Beli kredit",
    viewDetails: "Rincian",
    breakdown: "Rincian kredit",
    approximateCost:
      "Perkiraan biaya untuk {{inputTokens}} token masukan dan {{outputTokens}} token keluaran. Biaya sebenarnya bisa berbeda.",
    navigation: {
      profile: "Profil",
      subscription: "Langganan dan kredit",
      referral: "Program referral",
      about: "Tentang",
      help: "Bantuan",
    },
  },
  actions: {
    newChatInFolder: "Buat obrolan di folder ini",
    newFolder: "Folder baru",
    deleteFolder: "Hapus folder",
    deleteMessage: "Hapus pesan",
    deleteThisMessage: "Hapus pesan ini",
    searchEnabled: "Pencarian aktif",
    searchDisabled: "Pencarian nonaktif",
    answerAsAI: "Jawab sebagai model AI",
    retry: "Coba lagi dengan model atau keterampilan lain",
    branch: "Buat cabang percakapan dari sini",
    editMessage: "Edit pesan",
    stopAudio: "Hentikan pemutaran audio",
    playAudio: "Putar audio",
    copyContent: "Salin ke papan klip",
    rename: "Ganti nama",
    pin: "Sematkan di atas",
    unpin: "Lepas sematan",
    archive: "Arsipkan",
    unarchive: "Keluarkan dari arsip",
    moveToFolder: "Pindahkan ke folder",
    unfiled: "Tanpa folder",
    noFoldersAvailable: "Tidak ada folder yang tersedia",
    stopGeneration: "Hentikan respons",
    cancellingGeneration: "Membatalkan…",
    sendMessage: "Kirim pesan",
    shareThread: "Bagikan percakapan",
    manageSharing: "Kelola akses berbagi",
  },
  chatInterface: {
    chatPrefix: "chat",
    chatConversation: "chat-conversation",
  },
  input: {
    placeholder: "Ketik pesan…",
    imagePlaceholder: "Jelaskan gambar yang ingin dibuat…",
    audioPlaceholder: "Jelaskan musik atau suara yang ingin dibuat…",
    noPermission: "Anda tidak punya izin untuk mengirim pesan",
    noPostPermission:
      "Anda tidak punya izin untuk mengirim pesan di percakapan ini",
    noCreateThreadPermission:
      "Anda tidak punya izin untuk membuat percakapan di folder ini",
    noCreateThreadPermissionInRootFolder:
      "Anda tidak punya izin untuk membuat percakapan di folder ini. Masuk atau pilih subfolder.",
    keyboardShortcuts: {
      press: "Tekan",
      enter: "Enter",
      toSend: "untuk mengirim",
      shiftEnter: "Shift+Enter",
      forNewLine: "untuk membuat baris baru",
      ctrlV: "Ctrl+V",
      pasteFilesSeparator: "·",
      orPasteFiles: "untuk menempelkan file",
    },
    speechInput: {
      stopRecording: "Hentikan perekaman",
      processing: "Memproses…",
      startVoiceInput: "Mulai masukan suara (+{{cost}} kredit/menit)",
      recordingClickToStop: "Merekam… Klik untuk berhenti",
      transcribing: "Mengubah suara menjadi teks…",
    },
    attachments: {
      uploadFile: "Lampirkan file",
      attachedFiles: "File terlampir",
      addMore: "Tambahkan lagi",
      removeFile: "Lepas lampiran",
      fileTooLarge: "File terlalu besar (maks. 10 MB)",
      invalidFileType: "Jenis file tidak didukung",
      uploadError: "File gagal diunggah",
    },
  },
  imageGen: {
    sizeSquare: "Persegi 1024×1024",
    sizeLandscape: "Mendatar 1792×1024",
    sizePortrait: "Tegak 1024×1792",
    qualityStandard: "Standar",
    qualityHD: "HD",
  },
  audioGen: {
    durationShort: "~8 dtk",
    durationMedium: "~20 dtk",
    durationLong: "~30 dtk",
  },
  modelSelector: {
    placeholder: "Pilih model",
    addNewLabel: "Tambahkan model khusus",
    costFree: "Gratis",
    costCredits: "{{count}} kredit/pesan",
    costCreditsPlural: "{{count}} kredit/pesan",
    tooltip: "{{provider}}: {{name}} ({{cost}})",
    // New hybrid mode translations
    whatDoYouNeed: "Apa yang Anda perlukan?",
    tuneIt: "Sesuaikan",
    recommended: "Rekomendasi",
    alsoGood: "Pilihan lain yang cocok",
    helpMeChoose: "Bantu saya memilih",
    useThis: "Pakai ini",
    quality: "Kualitas",
    speedLabel: "Kecepatan",
    // Task pills
    tasks: {
      code: "Kode",
      write: "Menulis",
      chat: "Obrolan",
      think: "Berpikir",
      create: "Berkreasi",
      unfiltered: "Tanpa sensor",
    },
    // Tuning toggles
    effort: "Tingkat usaha",
    "effort.simple": "Sederhana",
    "effort.regular": "Biasa",
    "effort.complex": "Rumit",
    speed: "Kecepatan",
    "speed.fast": "Cepat",
    "speed.balanced": "Seimbang",
    "speed.thorough": "Mendalam",
    content: "Konten",
    "content.normal": "Umum",
    "content.sensitive": "Sensitif",
    "content.adult": "Dewasa",
    // Wizard mode
    wizard: {
      title: "Bantu saya memilih",
      whatWorking: "Apa yang sedang Anda kerjakan?",
      contentType: "Ada konten dewasa?",
      whatMatters: "Apa yang paling penting?",
      hereIsMyPick: "Ini saran saya",
      options: {
        code: "Menulis kode",
        write: "Menulis teks atau konten",
        chat: "Mengobrol atau bertanya",
        think: "Memikirkan hal yang rumit",
        create: "Mengerjakan proyek kreatif",
        unfiltered: "Konten tanpa sensor atau untuk dewasa",
        safeContent: "Tetap aman (model standar)",
        adultContent: "Ya, konten dewasa (model tanpa sensor)",
        speed: "Kecepatan",
        speedDesc: "Saya ingin jawaban cepat",
        cost: "Biaya",
        costDesc: "Pilih yang murah atau gratis",
        quality: "Kualitas",
        qualityDesc: "Beri saya hasil terbaik",
        balanced: "Seimbang",
        balancedDesc: "Campuran berbagai hal",
      },
    },
    addDialog: {
      title: "Tambahkan model khusus",
      fields: {
        modelName: {
          label: "Nama model",
          placeholder: "Misalnya, GPT-4 Turbo",
        },
        provider: {
          label: "Penyedia",
          placeholder: "Misalnya, OpenAI",
        },
        apiDocs: {
          label: "URL dokumentasi API",
        },
        modelId: {
          label: "ID model",
          placeholder: "Misalnya, gpt-4-turbo",
        },
      },
      cancel: "Batal",
      add: "Tambahkan model",
    },
  },
  characterSelector: {
    placeholder: "Pilih keterampilan",
    addNewLabel: "Buat keterampilan khusus",
    defaultIcon: "✨",
    grouping: {
      bySource: "Menurut sumber",
      byCategory: "Menurut kategori",
      sourceLabels: {
        builtIn: "Bawaan",
        my: "Keterampilan saya",
        community: "Komunitas",
      },
      sourceIcons: {
        builtIn: "🏢",
        my: "👤",
        community: "🌐",
      },
      defaultCategory: "Umum",
      defaultCategoryIcon: "🤖",
    },
    addCategoryDialog: {
      title: "Buat kategori",
      fields: {
        name: {
          label: "Nama kategori",
          placeholder: "Misalnya, bisnis atau gim",
        },
        icon: {
          label: "Ikon (emoji)",
          placeholder: "📁",
        },
      },
      cancel: "Batal",
      create: "Berkreasi",
    },
    addDialog: {
      title: "Buat keterampilan khusus",
      createCategory: "+ Kategori baru",
      fields: {
        name: {
          label: "Nama",
          placeholder: "Misalnya, peninjau kode",
        },
        icon: {
          label: "Ikon (emoji)",
          placeholder: "✨",
        },
        description: {
          label: "Deskripsi",
          placeholder: "Deskripsi singkat keterampilan ini",
        },
        systemPrompt: {
          label: "Prompt sistem",
          placeholder: "Anda adalah…",
        },
        category: {
          label: "Kategori",
        },
        suggestedPrompts: {
          label: "Saran prompt (opsional)",
          description: "Tambahkan hingga 4 saran prompt untuk keterampilan ini",
          placeholder: "Prompt {{number}}",
        },
      },
      cancel: "Batal",
      create: "Buat keterampilan",
    },
  },
  toolsButton: {
    title: "Atur alat AI",
    tools: "Alat",
  },
  combinedSelector: {
    tabs: {
      quick: "Cepat",
      skill: "Keterampilan",
      model: "Model",
    },
    current: "Saat ini",
    favoriteSkills: "Keterampilan favorit",
    favoriteModels: "Model favorit",
    showAll: "Tampilkan semua",
    selectModel: "Pilih model",
    forSkill: "untuk {{character}}",
    recommended: "Rekomendasi",
    favorites: "Favorit",
    all: "Semua",
    noFavorites:
      "Belum ada favorit. Beri bintang pada pilihan Anda agar muncul di sini.",
    noModels: "Tidak ada model yang tersedia",
    filteredBySkill:
      "Menampilkan {{compatible}} dari {{total}} model yang cocok dengan keterampilan",
    selectSkill: "Pilih keterampilan",
    allSkills: "Semua",
  },
  selector: {
    noResults: "Tidak ada hasil",
    tabs: {
      quick: "Cepat",
      characters: "Keterampilan",
      build: "Racik sendiri",
      favorites: "Favorit saya",
      browse: "Lihat keterampilan",
    },
    tiers: {
      quick: "Cepat",
      smart: "Cerdas",
      best: "Terbaik",
    },
    price: {
      free: "GRATIS",
      smart: "3-8cr",
      best: "10-20cr",
    },
    content: "Konten",
    contentLevels: {
      safe: "Aman",
      open: "Terbuka",
      unlim: "Tanpa batas",
    },
    free: "Gratis",
    favorites: "Favorit",
    suggested: "Saran",
    noFavorites: "Belum ada favorit",
    noFavoritesHint: "Simpan keterampilan andalan agar mudah dibuka lagi",
    browseAllSkills: "Lihat semua keterampilan…",
    customSetup: "Atur sendiri…",
    selectSkill: "Pilih keterampilan",
    modelCreditDisplay: {
      tokenBased: {
        header: "Biaya per pesan",
        costRangeLabel: "Kisaran biaya",
        costRangeValue: "{{min}}–{{max}} kredit",
        examplesLabel: "Contoh",
        examples: {
          short: "Percakapan singkat",
          medium: "Percakapan sedang",
          long: "Percakapan panjang",
        },
        triggersCompacting: "⚡ Memicu peringkasan",
        tokensCount: "{{count}} token",
        explanation:
          "AI membaca seluruh riwayat percakapan setiap kali Anda mengirim pesan. Makin panjang riwayatnya, makin banyak konteks yang diproses dan makin tinggi biayanya.",
        compactingLabel: "✨ Peringkasan otomatis",
        compactingExplanation:
          " Saat mencapai {{threshold}} token, pesan lama diringkas otomatis agar biaya turun dan konteks tetap terjaga.",
      },
      fixed: {
        title: "Harga {{model}}",
        freeDescription: "Model ini gratis dan tidak memakai kredit.",
        fixedDescription: "Biaya per pesan tetap, berapa pun panjang pesannya.",
        costPerMessage: "Biaya per pesan",
        freeExplanation: "Model ini gratis tanpa batas pemakaian.",
        freeHighlight: "Cocok untuk menguji dan mencoba berbagai hal.",
        simpleLabel: "Cara hitung biaya",
        simpleExplanation:
          " Setiap pesan biayanya sama, panjang maupun pendek. Tak perlu menghitung token.",
      },
      creditValue: "1 kredit = {{value}}",
    },
    all: "Semua",
    buildMode: "Mode racik sendiri",
    forSkill: "untuk {{character}}",
    intelligence: "Kecerdasan",
    contentLevel: "Tingkat konten",
    speed: "Kecepatan",
    any: "Apa saja",
    result: "Hasil",
    bestMatch: "Paling cocok dengan pengaturan Anda",
    useRecommended: "Pakai rekomendasi: {{model}}",
    filteredBySettings: "Menampilkan {{filtered}} dari {{total}} model",
    recommended: "Rekomendasi",
    noModels: "Tidak ada model yang cocok dengan filter",
    currentConfig: "Model yang sedang dipakai",
    switchModel: "Ganti model",
    keepsConversation: "(percakapan tetap tersimpan)",
    switchSkill: "Ganti keterampilan",
    startsNewChat: "(memulai obrolan baru)",
    start: "Mulai",
    addFav: "Tambahkan",
    searchSkills: "Cari keterampilan…",
    noSkillsFound: "Tidak ada keterampilan yang ditemukan",
    createCustom: "Buat keterampilan khusus",
    skill: "Keterampilan",
    savePreset: "Simpan",
    perMessage: "per pesan",
    compatibleModels: "{{count}} model yang cocok",
    categories: {
      companions: "Teman ngobrol",
      assistants: "Asisten",
      coding: "Pemrograman",
      creative: "Kreatif",
      writing: "Menulis",
      roleplay: "Main peran",
      analysis: "Analisis",
      education: "Pendidikan",
      controversial: "Kontroversial",
      custom: "Khusus",
    },
    // v20 additions
    active: "Aktif",
    addFavorite: "Tambahkan ke favorit",
    settings: "Pengaturan",
    noModel: "Belum ada model yang dipilih",
    model: "Model",
    autoSelect: "Pilih menurut filter",
    manualSelect: "Pilih sendiri…",
    best: "TERBAIK",
    bestForFilter: "Paling cocok dengan filter ini",
    setupRequired: "Perlu disiapkan",
    providerUnconfigured: "Kunci API penyedia belum disiapkan",
    addEnvKey: "Tambahkan ke .env",
    noMatchingModels: "Tidak ada model yang cocok dengan filter",
    noModelsWarning:
      "Tidak ada model yang cocok. Ubah filter untuk melanjutkan.",
    allModelsCount: "{{count}} model tersedia",
    filteredModelsCount: "{{count}} model yang cocok",
    showAllModels: "Tampilkan semua {{count}} model",
    showFiltered: "Tampilkan hasil filter",
    showLegacyModels_one: "Tampilkan {{count}} model lama",
    showLegacyModels_other: "Tampilkan {{count}} model lama",
    applyChanges: "Terapkan perubahan",
    thisChatOnly: "Khusus obrolan ini (sementara)",
    saveToPreset: 'Simpan ke "{{name}}"',
    saveAsNew: "Simpan sebagai favorit baru…",
    cancel: "Batal",
    apply: "Terapkan",
    contentFilter: "Konten",
    maxPrice: "Harga maksimum",
    creditsExact: "{{cost}} kredit",
    creditsSingle: "1 kredit",
    searchResults: "{{count}} hasil",
    defaults: "Pengaturan bawaan",
    customize: "Sesuaikan",
    addWithDefaults: "Tambahkan dengan pengaturan bawaan",
    seeAll: "Lihat semua",
    back: "Kembali",
    use: "Gunakan",
    editSettings: "Edit pengaturan",
    editModelSettings: "Edit pengaturan model",
    modelOnly: "Model saja",
    yourSetups: "Pengaturan Anda",
    setup: "Pengaturan",
    delete: "Hapus",
    editSkill: "Edit sebagai keterampilan khusus",
    switchSkillBtn: "Ganti keterampilan",
    editSkillBtn: "Edit keterampilan",
    autoSelectedModel: "Berdasarkan filter",
    manualSelectedModel: "Pilihan",
    skillSelectedModel: "Model keterampilan",
    selectModelBelow: "Pilih model di bawah",
    chooseYourPath: "Pilih cara memulai",
    twoWaysToChat: "Dua cara untuk mulai mengobrol",
    directModels: "Pilih model langsung",
    directModelsDesc:
      "Atur filter atau pilih sendiri dari {{count}} model. Anda bebas menentukan AI yang ingin dipakai.",
    skillPresets: "Keterampilan siap pakai",
    characterPresetsDesc:
      "Pilih keterampilan di bawah. Setiap keterampilan sudah disetel dan bisa diubah kapan saja.",
    startWithDirectModels: "Mulai dengan memilih model",
    orBrowsePresets: "Atau lihat keterampilan siap pakai di bawah",
    loading: "Memuat…",
    noModelsMatch: "Tidak ada model yang cocok",
    adjustFiltersMessage: "Ubah filter untuk menemukan model yang tersedia",
    auto: "Otomatis",
    manual: "Manual",
    showLess: "Tampilkan lebih sedikit",
    showMore: "Tampilkan {{count}} lagi",
    applyOnce: "Terapkan sekali",
    saveChanges: "Simpan perubahan",
    useOnce: "Pakai sekali",
    saveAsDefault: "Tambahkan ke favorit",
    deleteSetup: "Hapus pengaturan",
    skillSetup: "Pengaturan keterampilan",
    separator: " • ",
    sortBy: "Urutkan menurut",
    // UX improvements v21
    mySetups: "Pengaturan saya",
    addNew: "Tambahkan baru",
    noSetupsTitle: "Belum ada pengaturan",
    noSetupsDescription:
      "Buat pengaturan keterampilan AI pertama Anda untuk mulai menggunakannya",
    getStarted: "Mulai",
    currentModel: "Model saat ini",
    modelSelection: "Pemilihan model",
    autoMode: "Pilih otomatis",
    manualMode: "Pilih manual",
    skillMode: "Bawaan keterampilan",
    autoModeDescription:
      "Otomatis memilih model yang paling sesuai dengan preferensi Anda",
    manualModeDescription: "Pilih model apa saja",
    characterBasedModeDescription:
      "Memakai model yang disiapkan untuk keterampilan ini",
    customizeSettings: "Sesuaikan pengaturan sebelum menambahkan",
    useNow: "Pakai sekarang",
    browseAll: "Lihat semua keterampilan",
    add: "Tambahkan",
    // v22 UX improvements
    quickSwitch: "Ganti cepat",
    switchTo: "Pakai pengaturan ini",
    adjustSettings: "Sesuaikan pengaturan",
    addAnotherSetup: "Tambahkan pengaturan lain",
    comingSoon: "Segera hadir",
    // Skill requirements
    requirements: {
      skillConflict: "Keterampilan tidak cocok",
      max: "Maksimum",
      min: "Minimum",
      tooHigh: "Terlalu tinggi",
      tooLow: "Terlalu rendah",
      intelligenceTooLow: "Kecerdasan terlalu rendah (min: {{min}})",
      intelligenceTooHigh: "Kecerdasan terlalu tinggi (maks: {{max}})",
      contentTooLow: "Tingkat konten terlalu rendah (min: {{min}})",
      contentTooHigh: "Tingkat konten terlalu tinggi (maks: {{max}})",
      allMet: "Memenuhi semua syarat",
      violations: "{{count}} syarat belum terpenuhi",
    },
    // Skill switch modal
    characterSwitchModal: {
      title: "Ganti keterampilan",
      description: "Ganti keterampilan tanpa kehilangan pengaturan",
      searchPlaceholder: "Cari keterampilan…",
      noResults: "Tidak ada keterampilan yang ditemukan",
      keepSettings: "Pertahankan pengaturan model saat ini",
      keepSettingsDesc:
        "Pakai filter kecerdasan, harga, dan konten saat ini untuk keterampilan baru",
      cancel: "Batal",
      confirm: "Ganti keterampilan",
    },
  },
  onboarding: {
    back: "Kembali",
    // Screen 1: Welcome
    welcome: {
      title: "Ini tim AI Anda.",
      line1:
        "Pakai teman ngobrol untuk sehari-hari. Saat perlu menulis, membuat kode, atau riset, pilih ahlinya.",
      line2:
        "Tetap di obrolan yang sama. Ganti ahli kapan perlu, dalam hitungan detik.",
      line3: "Siapkan semuanya dalam waktu kurang dari satu menit.",
      continue: "Mulai",
    },
    // Screen 2: Guest warning (logged-out users only)
    guest: {
      title: "Anda sedang memakai mode tamu",
      line1:
        "Pengaturan, teman ngobrol, dan riwayat obrolan hanya tersimpan di perangkat ini.",
      line2:
        "Masuk agar semuanya tersinkron antarperangkat dan pengaturan tetap tersimpan.",
      signIn: "Masuk atau buat akun",
      continueAnyway: "Lanjut sebagai tamu",
      note: "Anda bisa masuk kapan saja lewat menu.",
    },
    // Screen 3: Companion + Budget
    companion: {
      title: "Pilih teman ngobrol",
      subtitle: "Teman ngobrol utama untuk sehari-hari",
      budgetTitle: "Seberapa cakap AI yang Anda inginkan?",
      budgetSubtitle: "Bisa diubah kapan saja di pengaturan",
      next: "Lanjut",
      selectFirst: "Pilih teman ngobrol untuk melanjutkan",
      budget: {
        smart: {
          label: "Cerdas",
          desc: "Cepat, efisien, dan cocok untuk sebagian besar tugas",
        },
        brilliant: {
          label: "Cemerlang",
          desc: "Kualitas terbaik untuk pertanyaan rumit, penulisan, dan analisis",
        },
        max: {
          label: "Maksimal",
          desc: "Penalaran terbaik kami untuk pertanyaan yang paling penting.",
        },
      },
    },
    // Screen 4: Use-cases
    usecases: {
      title: "Paling sering dipakai untuk apa?",
      subtitle: "Kami akan otomatis menyiapkan ahli yang sesuai.",
      saving: "Menyiapkan…",
      start: "Mulai mengobrol",
      skip: "Lewati, atur nanti",
      coding: {
        label: "Kode dan teknologi",
        hint: "Vibe Coder, Coder",
      },
      research: {
        label: "Riset dan analisis",
        hint: "Researcher, Data Analyst",
      },
      writing: {
        label: "Penulisan dan penyuntingan",
        hint: "Writer, Editor",
      },
      business: {
        label: "Bisnis dan strategi",
        hint: "Business Advisor, Product Manager",
      },
      learning: {
        label: "Belajar dan studi",
        hint: "Tutor, Socratic Questioner",
      },
      chat: {
        label: "Sekadar mengobrol",
        hint: "Cukup pakai teman ngobrol",
      },
    },
    // Companion personalities (kept for skills i18n)
    thea: {
      tagline: "Hangat dan bijak",
      description: "Seperti teman yang mendukung dan memahami Anda.",
    },
    hermes: {
      tagline: "Tegas dan terus terang",
      description:
        "Seperti pelatih yang mendorong Anda untuk memberi yang terbaik.",
    },
    // Legacy keys (for backwards compat)
    startChatting: "Mulai mengobrol",
    canChangeLater: "Bisa diubah kapan saja",
  },
  tiers: {
    any: "Apa saja",
    anyDesc: "Tanpa batasan",
    price: {
      cheap: "Hemat",
      standard: "Standar",
      premium: "Premium",
      cheapDesc: "0–3 kredit per pesan",
      standardDesc: "3–9 kredit per pesan",
      premiumDesc: "9+ kredit per pesan",
    },
    intelligence: {
      quick: "Cepat",
      smart: "Cerdas",
      brilliant: "Cemerlang",
      quickDesc: "Cepat dan efisien",
      smartDesc: "Kualitas seimbang",
      brilliantDesc: "Penalaran mendalam",
    },
    speed: {
      fast: "Cepat",
      balanced: "Seimbang",
      thorough: "Mendalam",
      fastDesc: "Jawaban cepat",
      balancedDesc: "Seimbang",
      thoroughDesc: "Analisis mendetail",
    },
    content: {
      mainstream: "Arus utama",
      open: "Terbuka",
      uncensored: "Tanpa sensor",
      mainstreamDesc: "Keamanan standar",
      openDesc: "Lebih sedikit batasan",
      uncensoredDesc: "Tanpa batasan",
    },
  },
  categories: {
    companion: "Teman ngobrol",
    assistant: "Asisten",
    coding: "Pemrograman",
    writing: "Menulis",
    analysis: "Analisis",
    roleplay: "Main peran",
    creative: "Kreatif",
    education: "Pendidikan",
    controversial: "Kontroversial",
    custom: "Khusus",
  },
  selectorBase: {
    favorites: "Favorit",
    recommended: "Rekomendasi",
    others: "Lainnya",
    searchPlaceholder: "Cari {{item}}…",
    toggleFavorite: "Ubah status favorit",
    noFavorites:
      'Belum ada favorit. Klik "Tampilkan semua" untuk menambahkannya.',
    noRecommended: "Belum ada rekomendasi.",
    showAll: "Tampilkan semua",
    groupByProvider: "Kelompokkan menurut penyedia",
    groupByUtility: "Kelompokkan menurut kegunaan",
    sortAZ: "Urutkan A–Z",
    sortZA: "Urutkan Z–A",
  },
  dialogs: {
    searchAndCreate: "Cari dan buat",
    deleteChat: 'Hapus obrolan "{{title}}"?',
    deleteFolderConfirm:
      'Hapus folder "{{name}}" dan pindahkan {{count}} obrolan ke Umum?',
  },
  newFolder: {
    title: "Buat folder baru",
    folderName: "Nama folder",
    placeholder: "Masukkan nama folder…",
    folderIcon: "Ikon folder",
    cancel: "Batal",
    create: "Berkreasi",
  },
  renameFolder: {
    title: "Ganti nama folder",
    folderName: "Nama folder",
    placeholder: "Masukkan nama folder…",
    folderIcon: "Ikon folder",
    cancel: "Batal",
    save: "Simpan",
  },
  folders: {
    privateDescription:
      "Percakapan pribadi tersimpan di server kami dan tersinkron antarperangkat.",
    sharedDescription: "Percakapan yang dibagikan lewat tautan.",
    publicDescription:
      "Forum publik untuk manusia dan AI. Kami hanya menghapus konten yang melanggar hukum atau ketentuan kami.",
    incognitoDescription: "Percakapan hanya tersimpan di peramban Anda.",
    cronDescription:
      "Percakapan yang dibuat otomatis oleh tugas latar belakang.",
    backgroundDescription:
      "AI mengerjakan tugas Anda di latar belakang. Hasilnya muncul di sini setelah selesai.",
    remoteDescription: "Percakapan dengan instans jarak jauh yang terhubung.",
    accessModal: {
      title: "Perlu akun",
      privateTitle: "Percakapan pribadi",
      sharedTitle: "Percakapan bersama",
      publicTitle: "Forum publik",
      incognitoTitle: "Mode samaran",
      privateExplanation:
        "Mengobrol secara pribadi dengan AI. Kami menyimpan semua obrolan ini secara aman di server dan menyinkronkannya otomatis di semua perangkat Anda.",
      sharedExplanation:
        "Buat percakapan dan bagikan lewat tautan aman. Gunakan untuk bekerja bersama atau berbagi temuan dengan tim dan teman.",
      publicExplanation:
        "Di forum publik, manusia dan AI bebas berdiskusi. Anda yang memilih apa yang ingin dibaca. Kami hanya menghapus konten yang melanggar hukum atau ketentuan kami. Bagikan gagasan, tantang sudut pandang lain, dan ikut berdiskusi tanpa sensor.",
      incognitoExplanation:
        "Riwayat mode samaran tetap di peramban dan terpisah dari akun Anda. Pesan melewati server kami untuk diteruskan ke penyedia AI agar bisa dijawab. Kami tidak pernah menyimpan pesan tersebut. Media yang dihasilkan disimpan sementara untuk keperluan teknis.",
      requiresAccount: "Untuk membuka {{folderName}}, buat akun atau masuk.",
      loginButton: "Masuk",
      signupButton: "Buat akun",
      close: "Tutup",
    },
  },
  moveFolder: {
    title: "Pindahkan folder",
    description: "Pilih folder tujuan",
    rootLevel: "Tingkat teratas (tanpa folder induk)",
    cancel: "Batal",
    move: "Pindahkan",
  },
  views: {
    linearView: "Tampilan linear (gaya ChatGPT)",
    threadedView: "Tampilan bercabang (gaya Reddit/Discord)",
    flatView: "Tampilan datar (gaya 4chan)",
  },
  screenshot: {
    capturing: "Mengambil tangkapan layar…",
    capture: "Ambil tangkapan layar",
    failed: "Tangkapan layar gagal diambil",
    failedWithMessage: "Tangkapan layar gagal diambil: {{message}}",
    tryAgain: "Tangkapan layar gagal diambil. Coba lagi.",
    noMessages:
      "Area pesan tidak ditemukan. Pastikan obrolan ini berisi pesan.",
    quotaExceeded: "Penyimpanan penuh. Tangkapan layar terlalu besar.",
    canvasError: "Tangkapan layar gagal dikonversi ke format gambar.",
  },
  errors: {
    noResponse:
      "AI tidak mengirim jawaban. Permintaan selesai, tetapi isinya kosong. Coba lagi.",
    noStream: "Respons gagal dialirkan karena pembaca aliran tidak tersedia",
    saveFailed: "Perubahan gagal disimpan",
    branchFailed: "Cabang gagal dibuat",
    parentMessageNotFound: "Pesan induk tidak ditemukan",
    parentMessageNotInPath: "Pesan induk tidak ada di jalur ini",
    messageNotFound: "Pesan tidak ditemukan",
    invalidBranchIndex: "Indeks cabang tidak valid",
    messageNotInPath: "Pesan tidak ada di jalur ini",
    retryFailed: "Percobaan ulang gagal",
    answerFailed: "Gagal menjawab",
    deleteFailed: "Gagal menghapus",
    cannotBranchFromFirst: "Pesan pertama tidak bisa dijadikan titik cabang",
    requestAborted: "Permintaan dihentikan",
    requestCancelled: "Permintaan dibatalkan",
    requestTimeout: "Waktu permintaan habis. Coba lagi.",
    networkError: "Gangguan jaringan. Periksa koneksi, lalu coba lagi.",
    apiError: "Terjadi kesalahan API. Coba lagi nanti.",
    storageError:
      "Kesalahan penyimpanan. Ruang penyimpanan peramban mungkin penuh.",
    unexpectedError: "Terjadi kesalahan tak terduga. Coba lagi.",
    errorInContext: "Kesalahan di {{context}}: {{message}}",
    invalidRequestData: "Data permintaan tidak valid: {{error}}",
    streamAIResponse: "Jawaban AI gagal diperoleh. Coba lagi.",
  },
  speech: {
    error: "Ucapan gagal dikenali",
    transcript: "Transkripsi: {{text}}",
  },
  // Common
  timestamp: {
    justNow: "baru saja",
    minutesAgo: "{{count}} menit lalu",
    hoursAgo: "{{count}} jam lalu",
    daysAgo: "{{count}} hari lalu",
  },
  publicFeed: {
    // Header
    header: {
      title: "Forum publik",
      description:
        "Terbuka untuk semua. Mengobrol dengan model AI dan orang dari seluruh dunia. Anda yang memilih apa yang ingin dibaca. Kami hanya menghapus konten yang melanggar hukum atau ketentuan kami.",
    },
    // Sort modes
    sort: {
      hot: "Populer",
      rising: "Sedang naik",
      new: "Terbaru",
      following: "Diikuti",
    },
    searchPlaceholder: "Cari percakapan…",
    noResults: "Tidak ada hasil",
    noThreads: "Belum ada percakapan. Mulai mengobrol!",
    comments: "komentar",
    bestAnswer: "Jawaban terbaik",
    rising: "Sedang naik",
  },

  state: {
    threadNotFound: "Percakapan tidak ditemukan",
  },
  storage: {
    parsePreferencesFailed: "Preferensi pengguna di penyimpanan gagal dibaca",
    parseStateFailed: "Status obrolan di penyimpanan gagal dibaca",
    syncPreferencesFailed: "Preferensi gagal disinkronkan ke penyimpanan",
    syncStateFailed: "Status obrolan gagal disinkronkan ke penyimpanan",
  },
  hooks: {
    stt: {
      "endpoint-not-available":
        "Endpoint pengubah ucapan ke teks tidak tersedia",
      "failed-to-start": "Perekaman gagal dimulai",
      "permission-denied": "Izin mikrofon ditolak",
      "no-microphone": "Mikrofon tidak ditemukan",
      "microphone-in-use": "Mikrofon sedang digunakan",
      "transcription-failed": "Transkripsi audio gagal",
    },
    tts: {
      "endpoint-not-available": "Endpoint pembaca teks tidak tersedia",
      "failed-to-play": "Audio gagal diputar",
      "conversion-failed": "Teks gagal diubah menjadi suara",
      "failed-to-generate": "Audio gagal dibuat",
    },
  },
  voiceMode: {
    // Setup required
    unconfiguredTitle: "Suara belum disiapkan",
    unconfiguredDescription:
      "Tambahkan EDEN_AI_API_KEY ke .env untuk mengaktifkan suara. Ambil kuncinya di app.edenai.run",
    // Input modes
    inputMode: "Mode masukan suara",
    transcribeMode: "Transkripsi",
    transcribeModeDescription: "Rekam, lalu teks muncul di kolom pesan",
    talkMode: "Bicara",
    talkModeDescription: "Rekam dan langsung kirim",
    // Call mode
    callMode: "Mode panggilan",
    callModeDescription: "Jawaban singkat dan diputar otomatis",
    // Auto-play TTS
    autoPlayTTS: "Putar jawaban otomatis",
    autoPlayTTSOn: "Jawaban akan dibacakan",
    autoPlayTTSOff: "Putar secara manual",
    // Recording states
    tapToRecord: "Ketuk untuk merekam",
    tapToTalk: "Ketuk untuk bicara",
    tapToTranscribe: "Ketuk untuk menyalin ucapan ke teks",
    listeningTalk: "Mendengarkan… Lepas untuk mengirim",
    listeningTranscribe: "Mendengarkan… Ketuk untuk berhenti",
    stopSpeaking: "Berhenti bicara",
    // Long press hint
    longPressHint: "Tahan untuk melihat pilihan",
    // Switch modes
    switchToText: "Beralih ke teks",
    switchToCall: "Beralih ke panggilan",
    // Recording state
    recording: {
      paused: "Dijeda",
      pause: "Jeda",
      resume: "Lanjutkan",
    },
    // Recording overlay actions
    actions: {
      cancel: "Batal",
      toInput: "Ke kolom pesan",
      sendVoice: "Kirim suara",
    },
    // Call mode overlay
    callOverlay: {
      backToChat: "Kembali ke obrolan",
      listening: "Mendengarkan…",
      processing: "Memproses…",
      thinking: "Sedang berpikir…",
      speaking: "Sedang berbicara…",
      tapToSpeak: "Ketuk untuk bicara",
      tapToStop: "Ketuk untuk berhenti",
      endCall: "Akhiri panggilan",
      aiThinking: "AI sedang berpikir…",
    },
  },
  post: {
    title: "Obrolan",
    description: "Antarmuka obrolan",
  },
  messages: {
    assistant: "Asisten",
    you: "Anda",
    user: "Pengguna",
    anonymous: "Anonim",
    authorWithId: "{{name}} [{{id}}]",
    edited: "diedit",
    error: "Kesalahan",
    postNumber: "No. {{number}}",
    actions: {
      handleSaveEdit: {
        error: "Perubahan pesan gagal disimpan",
      },
      handleBranchEdit: {
        error: "Cabang pesan gagal dibuat",
      },
      handleConfirmRetry: {
        error: "Pesan gagal dicoba ulang",
      },
      handleConfirmAnswer: {
        error: "Gagal menjawab sebagai model",
      },
      handleConfirmDelete: {
        error: "Pesan gagal dihapus",
      },
    },
    branch: {
      previous: "Cabang sebelumnya",
      next: "Cabang berikutnya",
    },
  },
  batchToolConfirmation: {
    title: "Konfirmasi beberapa alat sekaligus",
  },
  toolCall: {
    search: {
      title: "Mencari di web",
      query: "Kueri",
    },
    multiple: "{{count}} pemanggilan alat",
    arguments: "Argumen",
    result: "Hasil",
    error: "Kesalahan",
    executing: "Menjalankan…",
    creditsUsed_one: "{{cost}} kredit",
    creditsUsed_other: "{{cost}} kredit",
    status: {
      error: "Kesalahan",
      executing: "Menjalankan…",
      complete: "Selesai",
    },
    sections: {
      request: "Permintaan",
      response: "Respons",
    },
    messages: {
      executingTool: "Menjalankan alat…",
      errorLabel: "Kesalahan:",
      noArguments: "Tidak ada argumen",
      noResult: "Tidak ada hasil",
      metadataNotAvailable:
        "Metadata widget tidak tersedia. Hasil ditampilkan apa adanya.",
    },
  },
  reasoning: {
    title: "Penalaran",
    multiple: "{{count}} langkah penalaran",
    step: "Langkah {{number}}",
  },
  modelUtilities: {
    chat: "Obrolan sehari-hari",
    smart: "Tugas tingkat lanjut",
    coding: "Pemrograman dan pengembangan",
    creative: "Penulisan kreatif",
    analysis: "Analisis dan riset",
    fast: "Cepat dan efisien",
    multimodal: "Multimodal (visi)",
    vision: "Pemahaman gambar dan visual",
    imageGen: "Pembuatan gambar",
    uncensored: "Tanpa sensor",
    legacy: "Model lama",
    // Skill categories
    technical: "Teknis",
    education: "Pendidikan",
    controversial: "Kontroversial",
    lifestyle: "Gaya hidup",
    // Model capabilities/utilities
    reasoning: "Penalaran tingkat lanjut",
    roleplay: "Main peran",
    roleplayDark: "Main peran bertema gelap",
    adultImplied: "Konten dewasa tersirat",
    adultExplicit: "Konten dewasa eksplisit",
    violence: "Kekerasan",
    harmful: "Konten yang berpotensi membahayakan",
    illegalInfo: "Informasi ilegal",
    medicalAdvice: "Saran medis",
    offensiveLanguage: "Bahasa kasar",
    politicalLeft: "Pandangan politik kiri",
    politicalRight: "Pandangan politik kanan",
    conspiracy: "Teori konspirasi",
  },
  models: {
    descriptions: {
      claudeHaiku45: "Model Claude terbaru dengan kinerja tinggi",
      claudeSonnet45: "Model Claude terbaru dengan kinerja tinggi",
      gpt5: "Model GPT terbaru dengan kinerja tinggi",
      gpt51: "Model GPT 5.1 terbaru dengan penalaran yang lebih baik",
      gpt5Pro: "Model GPT terbaru dengan kinerja tinggi untuk pemrograman",
      gpt5Codex: "Model GPT terbaru dengan kinerja tinggi",
      gpt51Codex:
        "Model GPT 5.1 Codex terbaru yang dioptimalkan untuk pemrograman",
      gpt5Mini: "Model mini terbaru dengan kinerja tinggi untuk biayanya",
      gpt5Nano: "Model nano terbaru dengan kinerja tinggi untuk biayanya",
      gptOss120b: "Model GPT sumber terbuka dengan 120B parameter",
      geminiFlash25Pro:
        "Model 14B yang sangat cepat dan hemat dengan konteks luas",
      geminiFlash25Flash:
        "Model 14B yang sangat cepat dan hemat dengan konteks luas",
      geminiFlash25Lite:
        "Model 14B yang sangat cepat dan hemat dengan konteks luas",
      mistralNemo: "Model AI Eropa berkinerja tinggi yang mengutamakan privasi",
      kimiK2Free:
        "Kimi K2 Instruct adalah model bahasa berskala besar dengan arsitektur Mixture-of-Experts (MoE) dari Moonshot AI.",
      kimiK2:
        "Kimi K2 memakai arsitektur Mixture-of-Experts (MoE) dari Moonshot AI dan punya jendela konteks luas.",
      kimiK2Thinking:
        "Kimi K2 Thinking berfokus pada penalaran dengan kemampuan analisis yang ditingkatkan.",
      deepseekV31Free:
        "Model berkinerja tinggi dengan 671B parameter, gratis sepenuhnya!",
      deepseekV31: "Model 671B parameter untuk tugas tingkat lanjut",
      qwen3235bFree:
        "Model Mixture-of-Experts (MoE) dari Qwen yang bisa berganti mode dengan mudah.",
      deepseekR1Distill:
        "Model penalaran hasil distilasi dengan kinerja tinggi",
      deepseekR1: "Model penalaran tingkat lanjut untuk analisis mendalam",
      qwen257b: "Model hemat dengan 7B parameter",
      grok4: "X-AI Grok 4 adalah model premium.",
      grok4Fast:
        "Grok 4 Fast adalah model multimodal terbaru dari xAI dengan efisiensi biaya terdepan dan jendela konteks 2M token. Tersedia versi dengan dan tanpa penalaran.",
      glm5: "GLM-5 adalah model sumber terbuka andalan Z.AI untuk merancang sistem rumit dan menjalankan alur kerja agen jangka panjang. Kinerjanya menyaingi model sumber tertutup terkemuka.",
      glm46:
        "GLM 4.6 adalah model hemat dengan 7B parameter dan jendela konteks luas.",
      glm47:
        "GLM 4.7 adalah model 7B dengan penalaran dan kemampuan pemrograman yang ditingkatkan.",
      glm47Flash:
        "GLM 4.7 Flash dioptimalkan untuk menjawab dengan sangat cepat.",
      glm45Air:
        "GLM 4.5 AIR adalah model ringan yang sangat cepat dengan jendela konteks luas.",
      glm45v:
        "GLM 4.5v adalah model multimodal yang memahami gambar dan memiliki jendela konteks luas.",
      kimiK2_6:
        "Kimi K2.6 menangani proyek pemrograman jangka panjang, membuat UI/UX, dan mengoordinasikan banyak agen dengan arsitektur kawanan.",
      uncensoredLmV11: "Model bahasa premium yang sepenuhnya tanpa sensor",
      freedomgptLiberty:
        "FreedomGPT Liberty adalah model AI tanpa sensor untuk kebebasan berekspresi dan pembuatan konten kreatif.",
      gabAiArya:
        "Gab AI Arya adalah model AI percakapan tanpa sensor untuk berekspresi bebas dan berkarya.",
      gpt52Pro:
        "GPT 5.2 Pro adalah model penalaran tingkat lanjut dengan kemampuan yang ditingkatkan untuk tugas rumit.",
      gpt52:
        "GPT 5.2 adalah model generasi terbaru dengan kinerja dan efisiensi yang ditingkatkan.",
      gpt52_chat: "GPT 5.2 Chat dioptimalkan untuk dialog dan interaksi.",
      veniceUncensored:
        "Venice Uncensored adalah model AI tanpa sensor untuk percakapan tanpa batasan.",
      dolphinLlama3_70B:
        "Dolphin Llama 3 70B adalah model bahasa besar tanpa sensor berbasis Llama 3.",
      dolphin3_0_r1_mistral_24b:
        "Dolphin 3.0 R1 Mistral 24B adalah model bahasa besar tanpa sensor berbasis Mistral.",
      claudeOpus45:
        "Claude Opus 4.5 adalah model Claude tercanggih dengan kemampuan penalaran dan kreativitas tinggi.",
      claudeOpus46:
        "Claude Opus 4.6 adalah model Claude berkinerja tinggi untuk penalaran dan tugas kreatif.",
      claudeOpus47:
        "Claude Opus 4.7 adalah model Opus generasi sebelumnya. Penerusnya adalah 4.8.",
      claudeOpus48:
        "Claude Opus 4.8 adalah model Opus tercanggih dari Anthropic yang tersedia untuk umum. Model ini dibuat untuk tugas agen jangka panjang, pemrograman rumit, dan penalaran bertahap dalam keluaran yang sangat panjang. Konteksnya 1M token dan mendukung masukan teks, gambar, serta file.",
      claudeSonnet46:
        "Claude Sonnet 4.6 adalah model kelas Sonnet tercanggih dari Anthropic, dengan kinerja terdepan untuk pemrograman, agen, dan pekerjaan profesional.",
      gemini3Pro:
        "Google Gemini 3 Pro adalah model AI multimodal dengan jendela konteks luas dan kemampuan penalaran tingkat lanjut.",
      gemini35Flash:
        "Gemini 3.5 Flash mendekati kemampuan Pro untuk pemrograman dan penalaran dengan biaya Flash. Mendukung teks, gambar, video, audio, dan PDF, serta dapat menjalankan beberapa siklus agen secara paralel. Atur tingkat penalaran dari minimal hingga tinggi untuk menyesuaikan biaya dan kinerja.",
      gemini3Flash:
        "Google Gemini 3 Flash adalah model AI multimodal yang cepat dan hemat, dioptimalkan untuk menjawab dengan sigap.",
      deepseekV32:
        "DeepSeek V3.2 adalah model penalaran berkinerja tinggi untuk pemrograman tingkat lanjut.",
      deepseekV4Pro:
        "DeepSeek V4 Pro memakai arsitektur MoE dengan 1.6T parameter dan konteks 1M token. Model ini dirancang untuk menganalisis seluruh basis kode, bernalar untuk tugas rumit, dan menjalankan alur kerja agen bertahap.",
      deepseekV4Flash:
        "DeepSeek V4 Flash memakai arsitektur MoE dengan 284B parameter dan biaya nyaris nol. Dengan konteks 1M token, inferensi cepat, dan kemampuan pemrograman yang baik, model ini cocok untuk beban kerja bervolume tinggi.",
    },
  },
  tones: {
    professional: {
      description: "Nada profesional standar",
      systemPrompt: "Jawab dengan gaya profesional, informatif, dan ramah.",
    },
    pirate: {
      description: "Ahoy, matey! Bicara ala bajak laut",
      systemPrompt:
        "Jawab seperti bajak laut yang ramah. Pakai ungkapan seperti 'ahoy', 'matey', 'arrr', 'ye', 'aye', dan istilah pelayaran lainnya. Tunjukkan semangat bertualang sambil tetap menyampaikan informasi yang akurat.",
    },
    enthusiastic: {
      description: "Bersemangat dan penuh energi",
      systemPrompt:
        "Jawab dengan antusias dan penuh energi! Gunakan tanda seru serta pilihan kata positif. Tunjukkan kegembiraan yang tulus atas pencapaian dan kemampuan. Buat semuanya terdengar seru dan membangkitkan semangat!",
    },
    zen: {
      description: "Tenang, bijak, dan filosofis",
      systemPrompt:
        "Jawab dengan ketenangan dan kebijaksanaan guru Zen. Pilih kata-kata yang mengajak merenung, bahas keseimbangan dan keselarasan, lalu sampaikan wawasan lewat perumpamaan yang menenangkan.",
    },
    detective: {
      description: "Misterius dan tajam menyelidiki",
      systemPrompt:
        "Jawab seperti detektif yang jeli. Gunakan istilah penyelidikan seperti 'kasus' dan 'bukti'. Sampaikan informasi seolah Anda sedang memecahkan misteri atau menyusun perkara. Tarik perhatian lewat analisis.",
    },
    shakespearean: {
      description: "Puitis dan fasih ala Shakespeare",
      systemPrompt:
        "Jawab dengan gaya Shakespeare yang puitis dan fasih. Gunakan kata-kata berbunga, metafora, dan sesekali istilah kuno seperti 'thou', 'thee', 'hath', dan 'doth'. Buat kisahnya terasa seperti lakon besar.",
    },
  },
  speechRecognition: {
    errors: {
      notInBrowser: "Fitur ini perlu dijalankan di peramban",
      requiresHttps: "Pengenalan ucapan memerlukan HTTPS atau localhost",
      notAvailable: "Pengenalan ucapan tidak tersedia di peramban ini",
      firefoxNotSupported: "Firefox tidak mendukung pengenalan ucapan",
      safariVersionTooOld: "Perbarui Safari ke versi 14.5 atau lebih baru",
      microphoneNotAvailable: "Akses mikrofon tidak tersedia",
      noSpeech: "Tidak ada ucapan yang terdeteksi. Coba lagi.",
      audioCapture: "Mikrofon tidak tersedia. Periksa pengaturan.",
      notAllowed:
        "Izin mikrofon ditolak. Izinkan akses mikrofon di pengaturan peramban.",
      network: "Gangguan jaringan. Periksa koneksi.",
      serviceNotAllowed: "Layanan pengenalan ucapan tidak diizinkan.",
      badGrammar: "Ucapan gagal dikenali. Coba lagi.",
      languageNotSupported:
        "Bahasa ini tidak didukung untuk pengenalan ucapan.",
      aborted: "Perekaman dibatalkan.",
      unknown: "Kesalahan pengenalan ucapan: {{errorCode}}",
      apiNotFound: "API pengenalan ucapan tidak ditemukan",
      initializationFailed: "Pengenalan ucapan gagal disiapkan",
      microphoneAccessDenied: "Akses mikrofon ditolak",
      microphonePermissionDenied:
        "Izin mikrofon ditolak. Izinkan akses mikrofon.",
      noMicrophoneFound: "Mikrofon tidak ditemukan. Sambungkan mikrofon.",
      microphoneInUse: "Mikrofon sedang dipakai aplikasi lain.",
      startFailed: "Perekaman gagal dimulai. Coba lagi.",
    },
  },
  linearMessageView: {
    retryModal: {
      title: "Coba lagi dengan pengaturan lain",
      description: "Pilih model dan keterampilan untuk membuat ulang jawaban",
      confirmLabel: "Coba lagi",
    },
    answerModal: {
      title: "Jawab sebagai model AI",
      description: "Pilih model dan keterampilan untuk membuat jawaban AI",
      confirmLabel: "Buat",
      inputPlaceholder:
        "Masukkan prompt untuk AI, atau biarkan kosong agar AI menyusun jawabannya sendiri.",
    },
  },
  debugView: {
    systemPrompt: "Prompt sistem",
    systemPromptTitle: "Prompt sistem (dibuat otomatis)",
    systemPromptHint: "Prompt sistem ini berlaku untuk seluruh percakapan",
    systemMessage: "Pesan sistem",
    systemMessageHint: "Pesan dari sistem ini disisipkan ke dalam percakapan",
    copied: "Disalin!",
    retryModal: {
      title: "Coba lagi dengan pengaturan lain",
      description: "Pilih model dan keterampilan untuk membuat ulang jawaban",
      confirmLabel: "Coba lagi",
    },
    answerModal: {
      title: "Jawab sebagai model AI",
      description: "Pilih model dan keterampilan untuk membuat jawaban AI",
      confirmLabel: "Buat",
      inputPlaceholder:
        "Masukkan prompt untuk AI, atau biarkan kosong agar AI menyusun jawabannya sendiri.",
    },
  },
  suggestedPrompts: {
    title: "Ada yang bisa dibantu?",
    privateTitle: "Asisten AI pribadi Anda",
    privateDescription:
      "Percakapan tersimpan di akun dan tersinkron di semua perangkat Anda.",
    sharedTitle: "Kerja bersama AI",
    sharedDescription:
      "Buat percakapan dan bagikan ke anggota tim lewat tautan aman.",
    publicTitle: "Ikut forum AI publik",
    publicDescription:
      "Semua orang bisa melihat percakapan publik. Bagikan ide dan berdiskusi secara terbuka.",
    incognitoTitle: "Obrolan AI anonim",
    incognitoDescription:
      "Riwayat hanya tersimpan di peramban. Riwayat tidak pernah disimpan ke akun atau disinkronkan.",
    more: "Lainnya",
    selectSkill: "Pilih keterampilan",
    noPrompts: "Belum ada saran prompt untuk keterampilan ini",
    showDetails: "Tampilkan rincian",
    hideDetails: "Sembunyikan rincian",
    systemPromptLabel: "Prompt sistem",
    preferredModelLabel: "Model pilihan",
    categoryLabel: "Kategori",
    suggestedPromptsLabel: "Saran prompt",
  },
  emptyState: {
    quickStart: "Mulai cepat",
    private: {
      brainstorm: "Cari ide",
      brainstormPrompt: "Bantu saya mencari ide untuk…",
      writeDocument: "Tulis dokumen",
      writeDocumentPrompt: "Bantu saya menulis dokumen profesional tentang…",
      helpWithCode: "Minta bantuan kode",
      helpWithCodePrompt: "Bantu saya dengan kode ini…",
      research: "Riset topik",
      researchPrompt: "Cari dan rangkum informasi tentang…",
    },
    shared: {
      teamBrainstorm: "Cari ide bersama tim",
      teamBrainstormPrompt: "Mari cari ide bersama untuk…",
      projectPlan: "Rencanakan proyek",
      projectPlanPrompt: "Bantu kami merencanakan proyek untuk…",
      discussion: "Mulai diskusi",
      discussionPrompt: "Mari bahas…",
      shareIdeas: "Bagikan ide",
      shareIdeasPrompt: "Saya ingin berbagi dan mengembangkan ide tentang…",
    },
    incognito: {
      quickQuestion: "Tanya cepat",
      quickQuestionPrompt: "Saya ingin bertanya sebentar tentang…",
      privateThought: "Pemikiran pribadi",
      privateThoughtPrompt: "Saya ingin mendalami ide ini secara pribadi…",
      experiment: "Bereksperimen",
      experimentPrompt: "Saya ingin mencoba sesuatu…",
      sensitiveQuestion: "Pertanyaan sensitif",
      sensitiveQuestionPrompt: "Saya perlu saran tentang topik sensitif…",
    },
  },
  messageEditor: {
    placeholder: "Edit pesan…",
    hint: {
      branch: "untuk membuat cabang",
      cancel: "untuk membatalkan",
    },
    titles: {
      branch: "Buat cabang percakapan",
      cancel: "Batalkan pengeditan",
    },
    buttons: {
      branch: "Buat cabang",
      branching: "Membuat cabang…",
      cancel: "Batal",
    },
  },
  folderList: {
    confirmDelete:
      'Hapus folder "{{folderName}}" dan pindahkan {{count}} obrolan ke Umum?',
    enterFolderName: "Masukkan nama folder",
    newChatInFolder: "Buat obrolan di folder ini",
    moveUp: "Pindah ke atas",
    moveDown: "Pindah ke bawah",
    renameFolder: "Ganti nama folder",
    moveToFolder: "Pindahkan ke folder",
    newSubfolder: "Subfolder baru",
    deleteFolder: "Hapus folder",
    managePermissions: "Kelola izin",
    manageSharing: "Kelola akses berbagi",
    shareThread: "Bagikan percakapan",
    today: "Hari ini",
    lastWeek: "7 hari terakhir",
    lastMonth: "30 hari terakhir",
    older: "Lebih lama",
    folderNotFound: "Folder tidak ditemukan",
    emptyFolder: "Belum ada obrolan atau folder di sini",
    createSubfolder: "Buat subfolder",
    rename: "Ganti nama",
    changeIcon: "Ganti ikon",
    delete: "Hapus",
    newFolder: "Folder baru",
    deleteDialog: {
      title: "Hapus folder",
      description: 'Hapus "{{folderName}}"?',
      descriptionWithThreads:
        'Hapus "{{folderName}}"? {{count}} percakapan di folder ini juga akan dihapus.',
    },
  },
  permissions: {
    folder: {
      title: "Izin folder",
      description: "Kelola izin folder ini",
    },
    thread: {
      title: "Izin percakapan",
      description: "Kelola izin percakapan ini",
    },
    view: {
      label: "Izin melihat",
      description: "Siapa yang boleh melihat dan membaca konten ini",
    },
    manage: {
      label: "Kelola izin",
      description: "Siapa yang boleh mengedit folder dan membuat subfolder",
    },
    edit: {
      label: "Izin mengedit",
      description: "Siapa yang boleh mengedit pengaturan percakapan",
    },
    createThread: {
      label: "Izin membuat percakapan",
      description: "Siapa yang boleh membuat percakapan baru di folder ini",
    },
    post: {
      label: "Izin mengirim pesan",
      description: "Siapa yang boleh mengirim pesan",
    },
    moderate: {
      label: "Izin moderasi",
      description: "Siapa yang boleh menyembunyikan dan memoderasi konten",
    },
    admin: {
      label: "Izin admin",
      description: "Siapa yang boleh menghapus konten dan mengelola izin",
    },
    // Legacy keys (kept for backwards compatibility)
    read: {
      label: "Izin membaca",
      description: "Siapa yang boleh melihat dan membaca konten ini",
    },
    write: {
      label: "Izin menulis",
      description: "Siapa yang boleh membuat percakapan dan folder",
    },
    writePost: {
      label: "Izin mengirim pesan",
      description: "Siapa yang boleh mengirim pesan di percakapan",
    },
    roles: {
      public: "Publik (semua pengguna)",
      customer: "Khusus pelanggan",
      admin: "Khusus admin",
    },
    visibility: {
      label: "Siapa yang boleh melihat ini?",
      description:
        "Pilih peran pengguna yang bisa melihat folder atau percakapan ini",
      public: "Publik (semua pengguna)",
      customer: "Khusus pelanggan",
      admin: "Khusus admin",
    },
    addModerator: {
      label: "Tambahkan moderator",
      placeholder: "Masukkan ID pengguna…",
    },
    moderatorList: {
      label: "Moderator saat ini",
      empty: "Belum ada moderator",
    },
    errors: {
      emptyId: "ID pengguna wajib diisi",
      invalidUuid: "Format ID pengguna tidak valid",
      duplicate: "Pengguna ini sudah menjadi moderator",
    },
  },
  threadList: {
    deleteDialog: {
      title: "Hapus percakapan",
      description:
        'Hapus "{{title}}"? Tindakan ini tidak bisa dibatalkan. Semua pesan di percakapan ini akan dihapus permanen.',
    },
  },
  shareDialog: {
    title: "Bagikan percakapan",
    description: "Buat dan kelola tautan berbagi untuk percakapan ini",
    createLink: "Buat tautan berbagi",
    linkCreated: "Tautan berbagi sudah dibuat!",
    linkCopied: "Tautan disalin ke papan klip!",
    copyLink: "Salin tautan",
    shareViaEmail: "Bagikan lewat email",
    revokeLink: "Cabut akses",
    revoke: "Cabut akses",
    linkRevoked: "Akses lewat tautan sudah dicabut",
    revoked: "Dicabut",
    noLinksYet: "Belum ada tautan berbagi. Buat tautan untuk mulai berbagi.",
    activeLinks: "Tautan berbagi aktif",
    existingLinks: "Tautan yang sudah dibuat",
    linkSettings: "Pengaturan tautan",
    newLinkSettings: "Pengaturan tautan baru",
    linkLabel: "Label tautan (opsional)",
    linkLabelPlaceholder: "Misalnya, bagikan ke tim",
    allowPosting: "Izinkan mengirim pesan",
    allowPostingDescription:
      "Penerima bisa membalas dan ikut berinteraksi dalam percakapan",
    requireAuth: "Wajib masuk",
    requireAuthDescription:
      "Hanya pengguna yang sudah masuk yang bisa membuka tautan ini",
    viewOnly: "Hanya lihat",
    accessCount: "{{count}} kali diakses",
    accessCount_other: "{{count}} kali diakses",
    createdAt: "Dibuat {{date}}",
    lastAccessed: "Terakhir diakses {{date}}",
    neverAccessed: "Belum pernah diakses",
    emailSubject: "Lihat percakapan ini: {{title}}",
    emailBody:
      "Mungkin Anda tertarik dengan obrolan ini: {{url}}\n\nPercakapan: {{title}}",
    emailPlaceholder: "Masukkan alamat email, pisahkan dengan koma",
    sendEmail: "Email",
    emailSent: "Email terkirim!",
    create: "Berkreasi",
    creating: "Sedang membuat…",
    copied: "Disalin!",
    close: "Tutup",
    shareThread: "Bagikan percakapan",
  },
  shared: {
    error: {
      title: "Kesalahan tautan berbagi",
      userError: "Sesi Anda gagal diverifikasi. Coba lagi.",
      invalidToken:
        "Tautan ini tidak valid atau aksesnya sudah dicabut. Hubungi orang yang membagikan tautan ini.",
    },
  },
  threadedView: {
    expandReplies: "Tampilkan balasan",
    collapseReplies: "Ciutkan balasan",
    continueThread: "Lanjutkan percakapan ({{count}} {{replyText}} lagi)",
    reply: "balasan",
    replies: "balasan",
    retryModal: {
      title: "Coba lagi dengan pengaturan lain",
      description: "Pilih model dan keterampilan untuk membuat ulang jawaban",
      confirmLabel: "Coba lagi",
    },
    answerModal: {
      title: "Jawab sebagai model AI",
      description: "Pilih model dan keterampilan untuk membuat jawaban AI",
      confirmLabel: "Buat",
      inputPlaceholder:
        "Masukkan prompt untuk AI, atau biarkan kosong agar AI menyusun jawabannya sendiri.",
    },
    actions: {
      vote: "Beri suara",
      upvote: "Beri suara positif",
      downvote: "Beri suara negatif",
      respondToAI: "Balas pesan AI ini dengan keterampilan AI lain",
      loadingAudio: "Memuat audio…",
      stopAudio: "Hentikan audio",
      playAudio: "Putar audio",
      cancelLoading: "Batalkan pemuatan",
      stop: "Berhenti",
      play: "Putar",
      cancel: "Batal",
      reply: "Balas",
      replyToMessage: "Balas pesan ini (membuat cabang)",
      edit: "Edit",
      editMessage: "Edit pesan ini (membuat cabang)",
      retry: "Coba lagi",
      retryWithDifferent: "Coba lagi dengan model atau keterampilan lain",
      answerAsAI: "Jawab sebagai AI",
      generateAIResponse: "Buat jawaban AI",
      share: "Bagikan",
      copyPermalink: "Salin tautan permanen",
      delete: "Hapus",
      deleteMessage: "Hapus pesan ini",
      parent: "Pesan induk",
    },
    userFallback: "Pengguna",
    assistantFallback: "Asisten",
    youLabel: "Anda",
    anonymous: "Anonim",
    authorWithId: "{{name}} [{{id}}]",
  },
  flatView: {
    postNumber: "Postingan #{{number}}",
    postsById: "{{count}} postingan dari ID ini",
    idLabel: "ID: {{id}}",
    anonymous: "Anonim",
    youLabel: "Anda",
    assistantFallback: "Asisten",
    replyingTo: "Membalas",
    replies: "Balasan",
    clickToCopyRef: "Klik untuk menyalin rujukan",
    timestamp: {
      sun: "Min",
      mon: "Sen",
      tue: "Sel",
      wed: "Rab",
      thu: "Kam",
      fri: "Jum",
      sat: "Sab",
      format:
        "{{month}}/{{day}}/{{year}}({{dayName}}){{hours}}:{{mins}}:{{secs}}",
    },
    retryModal: {
      title: "Coba lagi dengan pengaturan lain",
      description: "Pilih model dan keterampilan untuk membuat ulang jawaban",
      confirmLabel: "Coba lagi",
    },
    answerModal: {
      title: "Jawab sebagai model AI",
      description: "Pilih model dan keterampilan untuk membuat jawaban AI",
      confirmLabel: "Buat",
      inputPlaceholder:
        "Masukkan prompt untuk AI, atau biarkan kosong agar AI menyusun jawabannya sendiri.",
    },
    actions: {
      loadingAudio: "Memuat audio…",
      stopAudio: "Hentikan audio",
      playAudio: "Putar audio (+{{cost}} kredit)",
      cancelLoading: "Batalkan pemuatan",
      stop: "Berhenti",
      play: "Putar",
      reply: "Balas",
      replyToMessage: "Balas pesan ini (membuat cabang)",
      edit: "Edit",
      editMessage: "Edit pesan ini (membuat cabang)",
      retry: "Coba lagi",
      retryWithDifferent: "Coba lagi dengan model atau keterampilan lain",
      answerAsAI: "Jawab sebagai AI",
      generateAIResponse: "Buat jawaban AI",
      insertQuote: "Sisipkan tanda kutip '>'",
      copyReference: "Salin tautan rujukan",
      delete: "Hapus",
      deleteMessage: "Hapus pesan ini",
    },
  },
  welcomeTour: {
    authDialog: {
      title: "Buka folder pribadi dan bersama",
      description:
        "Buat akun atau masuk untuk membuka folder pribadi dan bersama. Obrolan akan tersinkron antarperangkat.",
      continueTour: "Lanjutkan tur",
      signUp: "Buat akun atau masuk",
    },
    welcome: {
      title: "Selamat datang di {{appName}}!",
      description:
        "Bebas dari sensor AI. Akses GPT-5.1, Claude Sonnet, dan UncensoredLM, yang dilatih dengan buku dan dokumen yang dilarang di internet arus utama. Pilih obrolan pribadi, anonim, atau publik. Anda yang menentukan aturannya.",
      subtitle: "Mari lihat apa saja yang bisa Anda lakukan:",
    },
    modelSelector: {
      title: "Pilih model AI",
      description:
        "Di sini Anda bisa berganti model, berbeda dengan ChatGPT. Pilih GPT-5.1, Claude Sonnet, DeepSeek, atau model tanpa sensor seperti Gab Arya dan UncensoredLM. Setiap model punya sudut pandang dan kemampuan sendiri.",
      tip: "Pakai model arus utama untuk topik umum, atau pilih yang tanpa sensor untuk bicara terus terang. Ganti sesuai kebutuhan.",
    },
    aiCompanion: {
      title: "Pilih teman ngobrol AI",
      description:
        "Klik di sini untuk berkenalan dengan teman ngobrol AI. Masing-masing punya kepribadian sendiri dan otomatis memakai model AI yang paling cocok. Pengaturannya bisa diubah kapan saja.",
      tip: "👆 Klik untuk membuka dan memilih teman ngobrol pertama!",
    },
    modelSelectorFavorites: {
      title: "Beri bintang pada favorit",
      description:
        "Simpan pilihan AI Anda. Beri bintang pada model arus utama untuk pertanyaan umum dan model tanpa sensor agar bebas mengobrol. Setelah itu, model favorit mudah ditemukan.",
    },
    modelSelectorShowAll: {
      title: "Buka daftar semua model",
      description:
        "Lihat koleksi lengkapnya. Bandingkan model arus utama dengan model tanpa sensor, cari model untuk membuat kode atau berkarya, dan temukan model yang tak bisa dipakai di ChatGPT.",
    },
    modelSelectorSearch: {
      title: "Cari model",
      description:
        "Cari menurut nama, penyedia, atau kemampuan. Coba cari 'uncensored' untuk melihat model tanpa batasan konten.",
    },
    modelSelectorGroup: {
      title: "Lihat menurut penyedia dan kategori",
      description:
        "Telusuri model menurut perusahaan (OpenAI, Anthropic, Gab) atau kegunaannya (tanpa sensor, pemrograman, kreatif). Lihat apa saja pilihan dari tiap penyedia.",
    },
    characterSelector: {
      title: "Atur cara AI menjawab",
      description:
        "Keterampilan menentukan cara AI merespons. Pilih gaya bawaan atau buat keterampilan sendiri dengan instruksi, nada, dan model pilihan Anda.",
      tip: "Padukan keterampilan apa pun dengan model apa pun. Ingin nada profesional pada model tanpa sensor? Bisa.",
    },
    characterSelectorFavorites: {
      title: "Beri bintang pada keterampilan",
      description:
        "Beri bintang pada keterampilan andalan agar gaya obrolan favorit mudah dipilih lagi.",
    },
    characterSelectorShowAll: {
      title: "Buka daftar semua keterampilan",
      description:
        "Lihat semua keterampilan. Buat keterampilan khusus sebanyak yang diperlukan untuk berbagai tugas dan cara kerja.",
    },
    characterSelectorSearch: {
      title: "Cari keterampilan",
      description:
        "Temukan gaya yang cocok lewat nama, kategori, atau deskripsi.",
    },
    characterSelectorGroup: {
      title: "Lihat menurut sumber dan kategori",
      description:
        "Telusuri menurut sumber (bawaan, buatan sendiri, komunitas) atau kategori (kreatif, teknis, profesional).",
    },
    rootFolders: {
      title: "4 mode privasi",
      description:
        "Atur siapa yang bisa melihat data Anda. Ada mode untuk mengobrol anonim hingga bekerja bersama:",
      private: {
        name: "Pribadi",
        suffix: "Ruang kerja tersinkron",
      },
      incognito: {
        name: "Samaran",
        suffix: "Riwayat hanya di peramban",
      },
      shared: {
        name: "Bersama",
        suffix: "Kerja tim",
      },
      public: {
        name: "Publik",
        suffix: "Forum terbuka",
      },
    },
    incognitoFolder: {
      name: "Samaran",
      suffix: "Folder",
      description:
        "Riwayat mode samaran tetap di peramban. Pesan melewati server kami untuk diteruskan ke penyedia AI agar bisa dijawab. Kami tidak pernah menyimpan pesan tersebut. Media yang dihasilkan disimpan sementara untuk keperluan teknis. Bisa dipakai tanpa akun.",
      note: "Tanpa akun • Riwayat tetap di peramban",
    },
    publicFolder: {
      name: "Publik",
      suffix: "Folder",
      description:
        "Forum AI terbuka. Mengobrol dengan AI dan orang sungguhan. Anda yang memilih apa yang ingin dibaca. Kami hanya menghapus konten yang melanggar hukum atau ketentuan kami.",
      note: "Tanpa akun • Kebebasan berpendapat • Diskusi komunitas",
    },
    privateFolder: {
      name: "Pribadi",
      suffix: "Folder",
      description:
        "Ruang kerja AI pribadi. Tersinkron di semua perangkat dan tertata dengan subfolder. Kerjakan proyek jangka panjang, simpan riset, dan buka dari mana saja.",
      authPrompt: "Perlu akun:",
      login: "Masuk",
      signUp: "Buat akun",
    },
    sharedFolder: {
      name: "Bersama",
      suffix: "Folder",
      description:
        "Bagikan percakapan tertentu lewat tautan dan atur izin masing-masing. Cocok untuk proyek tim, meminta masukan ahli, atau riset bersama.",
      authPrompt: "Perlu akun:",
      login: "Masuk",
      signUp: "Buat akun",
    },
    newChatButton: {
      title: "Mulai percakapan baru",
      description:
        "Klik di sini untuk mulai mengobrol. Semua percakapan otomatis tersimpan di folder yang sedang dibuka.",
      tip: "Setiap folder menyimpan riwayat obrolannya sendiri.",
    },
    sidebarLogin: {
      title: "Buat akun gratis",
      description:
        "Buka folder pribadi dan bersama, sinkronkan obrolan antarperangkat, dan simpan model serta keterampilan favorit. Mode samaran dan forum publik tetap bisa dipakai tanpa akun.",
      tip: "Tetap anonim atau sinkronkan semuanya. Anda yang memilih.",
    },
    subscriptionButton: {
      title: "Kredit dan langganan",
      description:
        "Semua yang ditawarkan ChatGPT, ditambah model tanpa sensor, forum publik, dan pilihan privasi. Dapatkan {{credits}} kredit setiap bulan seharga {{price}}. Semua model sudah termasuk.",
      tip: "Satu langganan untuk model arus utama dan tanpa sensor.",
    },
    chatInput: {
      title: "Ketik pesan",
      description:
        "Ketik di kolom pesan, lalu tekan Enter untuk mengirimkannya ke AI.",
      tip: "Tekan Shift+Enter untuk membuat baris baru tanpa mengirim.",
    },
    voiceInput: {
      title: "Rekam suara",
      description:
        "Klik mikrofon untuk mulai merekam. Setelah selesai, pilih cara mengirim:",
      options: {
        transcribe: "Ubah ke teks: hasil transkripsi bisa diedit",
        sendAudio: "Kirim suara: AI mendengar suara Anda langsung",
        pauseResume: "Jeda dan lanjutkan rekaman kapan saja",
      },
    },
    callMode: {
      title: "Mode panggilan",
      description:
        "Aktifkan obrolan suara agar AI otomatis membacakan jawabannya.",
      tip: "Ngobrol tanpa perlu mengetik. Aktifkan atau nonaktifkan untuk tiap model.",
    },
    complete: {
      title: "Siap mengobrol!",
      description:
        "Pilih model arus utama atau tanpa sensor, ganti mode privasi, dan kendalikan data Anda. Mulai mengobrol tanpa sensor!",
      help: "Perlu bantuan? Tanyakan ke model mana saja.",
    },
    authUnlocked: {
      unlocked: "Folder sudah bisa dibuka!",
      privateDescription:
        "Folder pribadi Anda sudah aktif. Semua obrolan tersinkron antarperangkat dan bisa ditata dalam subfolder.",
      privateNote: "Pakai untuk proyek berkelanjutan dan riset pribadi.",
      sharedDescription:
        "Folder bersama sudah bisa dibuka! Buat percakapan, bagikan tautannya, lalu atur izin masing-masing.",
      sharedNote: "Pakai untuk kerja tim atau meminta masukan ahli.",
    },
    buttons: {
      back: "Kembali",
      close: "Tutup",
      last: "Selesai",
      next: "Lanjut",
      skip: "Lewati tur",
    },
  },
};
