import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Chat",
  tags: {
    threads: "Utas",
    folders: "Folder",
    files: "File",
    messages: "Pesan",
    characters: "Keahlian",
    memories: "Memori",
    favorites: "Favorit",
    credits: "Kredit",
    balance: "Saldo",
    permissions: "Izin",
    hotkey: "Pintasan keyboard",
    cli: "CLI",
    speech: "Suara",
    sharing: "Berbagi",
    settings: "Pengaturan",
  },
  config: {
    appName: "unbottled.ai",
    folders: {
      private: "Pribadi",
      shared: "Bersama",
      public: "Publik",
      incognito: "Samaran",
      background: "Latar belakang",
      remote: "Jarak jauh",
    },
    foldersShort: {
      private: "Pribadi",
      shared: "Bersama",
      public: "Publik",
      incognito: "Samaran",
      background: "Latar belakang",
      remote: "Jarak jauh",
    },
  },
  enums: {
    role: {
      user: "Pengguna",
      assistant: "Asisten",
      system: "Sistem",
      tool: "Alat",
      error: "Kesalahan",
    },
    threadModerationStatus: {
      visible: "Terlihat",
      underReview: "Sedang ditinjau",
      removed: "Dihapus",
    },
    threadReportReason: {
      spam: "Spam",
      illegal: "Konten ilegal",
      abuse: "Penyalahgunaan atau pelecehan",
      csamFlag: "Masalah keselamatan anak",
      other: "Lainnya",
    },
    threadModerationAction: {
      dismiss: "Tolak laporan dan pulihkan konten",
      remove: "Hapus konten",
      banAuthor: "Hapus konten dan blokir penulis",
    },
    threadStatus: {
      active: "Aktif",
      archived: "Diarsipkan",
      deleted: "Dihapus",
    },
    viewMode: {
      linear: "Linier",
      threaded: "Bercabang",
      flat: "Datar",
      debug: "Debug",
    },
  },
  components: {
    sidebar: {
      login: "Masuk",
      logout: "Keluar",
      footer: {
        account: "Akun",
        profile: "Profil",
        balance: "Saldo",
        buy: "Beli",
        freeCreditsLeft: "Kredit gratis",
      },
    },
    credits: {
      credit: "{{count}} kredit",
      credits: "{{count}} kredit",
    },
    navigation: {
      subscription: "Langganan dan kredit",
      referral: "Program rujukan",
      help: "Bantuan",
      about: "Tentang",
    },
    confirmations: {
      deleteMessage: "Hapus pesan ini?",
    },
    welcomeTour: {
      authDialog: {
        title: "Akses folder Pribadi dan Bersama",
        description:
          "Buat akun atau masuk untuk membuka folder Pribadi dan Bersama. Chat akan tersinkron di semua perangkat.",
        continueTour: "Lanjutkan tur",
        signUp: "Buat akun / Masuk",
      },
      buttons: {
        back: "Kembali",
        close: "Tutup",
        last: "Selesai",
        next: "Lanjut",
        skip: "Lewati",
      },
      welcome: {
        title: "Selamat datang di {{appName}}!",
        description:
          "Privasi jadi prioritas. Pilih dari {{modelCount}} model AI dan atur sendiri penyaringan konten. Kami menjunjung kebebasan berbicara.",
        subtitle: "Kenali cara pakainya lewat tur singkat ini.",
      },
      aiCompanion: {
        title: "Pilih teman ngobrol AI",
        description:
          "Pilih dari {{modelCount}} model AI, mulai dari model populer dan sumber terbuka hingga model tanpa sensor.",
        tip: "Klik untuk membuka daftar dan memilih model AI.",
      },
      rootFolders: {
        title: "Folder chat",
        description:
          "Atur chat dalam folder dengan pengaturan privasi masing-masing:",
        private: {
          name: "Pribadi",
          suffix: "(hanya Anda yang bisa melihat)",
        },
        incognito: {
          name: "Samaran",
          suffix: "(tanpa menyimpan riwayat)",
        },
        shared: {
          name: "Bersama",
          suffix: "(untuk kolaborasi)",
        },
        public: {
          name: "Publik",
          suffix: "(bisa dilihat semua orang)",
        },
      },
      privateFolder: {
        name: "Pribadi",
        suffix: "Folder",
        description:
          "Hanya Anda yang bisa melihat chat pribadi. Gunakan untuk membahas topik sensitif.",
      },
      incognitoFolder: {
        name: "Samaran",
        suffix: "Folder",
        description:
          "Riwayat chat tidak tersimpan di server. Pesan tetap ada di browser sampai Anda menghapusnya.",
        note: "Selama sesi samaran, server kami tidak menyimpan data. Media hasil AI disimpan sementara untuk keperluan teknis.",
      },
      sharedFolder: {
        name: "Bersama",
        suffix: "Folder",
        description:
          "Undang orang tertentu untuk berkolaborasi dengan memberi mereka akses ke folder ini.",
      },
      publicFolder: {
        name: "Publik",
        suffix: "Folder",
        description:
          "Bagikan percakapan AI ke siapa saja. Orang lain bisa melihat utas Anda dan membuat cabang dari utas tersebut.",
        note: "Semua pengguna dan mesin pencari bisa melihat isi folder Publik.",
      },
      newChatButton: {
        title: "Mulai chat baru",
        description:
          "Klik di sini untuk memulai percakapan baru di folder mana pun.",
      },
      sidebarLogin: {
        title: "Masuk untuk mengakses fitur lain",
        description:
          "Buat akun gratis untuk membuka folder Pribadi dan Bersama, menyinkronkan riwayat chat di semua perangkat, dan memberi AI kemampuan mengingat informasi tentang Anda.",
        tip: "Buat akun gratis!",
      },
      subscriptionButton: {
        title: "Kredit dan langganan",
        description:
          "Dapatkan {{credits}} kredit per bulan dengan berlangganan seharga {{price}} per bulan. Akun gratis mendapat {{freeCredits}} kredit per bulan, atau {{freeCreditsMax}} jika berlangganan buletin.",
      },
      chatInput: {
        title: "Ketik pesan",
        description:
          "Ketik pesan, lalu tekan Enter atau klik Kirim untuk ngobrol dengan AI.",
        tip: "Tekan Shift+Enter untuk pindah baris. Anda juga bisa melampirkan file dan gambar.",
      },
      voiceInput: {
        title: "Masukan suara",
        description: "Gunakan mikrofon untuk berbicara dengan AI:",
        options: {
          transcribe: "Ubah ucapan jadi teks",
          sendAudio: "Kirim audio langsung ke AI",
          pauseResume: "Jeda dan lanjutkan rekaman",
        },
      },
      callMode: {
        title: "Mode panggilan",
        description:
          "Aktifkan mode panggilan untuk ngobrol tanpa perlu mengetik atau menekan tombol. AI langsung merespons.",
        tip: "Praktis saat bepergian atau saat lebih nyaman berbicara daripada mengetik.",
      },
      complete: {
        title: "Siap mulai!",
        description: "Tur selesai. Sekarang Anda bisa mulai ngobrol dengan AI.",
        help: "Butuh bantuan? Klik ikon tanda tanya di panel samping kapan saja.",
      },
      authUnlocked: {
        unlocked: "Akses tersedia!",
        privateDescription:
          "Folder Pribadi sudah bisa dibuka. Hanya Anda yang bisa melihat chat di sini.",
        privateNote: "Chat pribadi otomatis tersinkron di semua perangkat.",
        sharedDescription:
          "Folder Bersama sudah bisa dibuka. Undang orang lain untuk berkolaborasi dalam percakapan AI.",
        sharedNote:
          "Anda yang menentukan siapa yang bisa mengakses folder dan utas bersama.",
      },
    },
  },
  selector: {
    loading: "Memuat...",
    best: "Paling sesuai",
    free: "Gratis",
    creditsSingle: "1 kredit",
    creditsExact: "{{cost}} kredit",
    modelOnly: "Hanya model",
    editModelSettings: "Ubah pengaturan model",
    editSettings: "Ubah pengaturan",
    switchSkill: "Ganti keahlian",
    editSkill: "Edit keahlian",
    delete: "Hapus",
    autoSelectedModel: "Berdasarkan filter",
    manualSelectedModel: "Dipilih manual",
    intelligence: "Kecerdasan",
    contentFilter: "Konten",
    maxPrice: "Harga maksimum",
    modelSelection: "Pemilihan model",
    autoModeDescription: "Model yang paling sesuai dipilih berdasarkan filter.",
    manualModeDescription: "Tentukan sendiri model yang ingin dipakai.",
    autoMode: "Berdasarkan filter",
    manualMode: "Manual",
    allModelsCount: "Semua {{count}} model",
    filteredModelsCount: "{{count}} model sesuai filter",
    showFiltered: "Tampilkan hasil filter",
    showAllModels: "Tampilkan semua model",
    showLess: "Tampilkan lebih sedikit",
    showMore: "Tampilkan {{remaining}} lagi",
    showLegacyModels_one: "Tampilkan {{count}} model lama",
    showLegacyModels_other: "Tampilkan {{count}} model lama",
    noMatchingModels: "Tidak ada model yang cocok",
    noModelsWarning: "Tidak ada model yang sesuai dengan filter Anda.",
    useOnce: "Pakai sekali",
    saveAsDefault: "Tambahkan ke favorit",
    deleteSetup: "Hapus konfigurasi",
    content: "Cari konten...",
    characterSetup: "Konfigurasi keahlian",
    noResults: "Tidak ada hasil",
    add: "Tambahkan ke favorit",
    added: "Ditambahkan",
    addNew: "Tambah baru",
    searchSkills: "Cari keahlian...",
    createCustom: "Buat sendiri",
    customizeSettings: "Sesuaikan pengaturan",
    requirements: {
      characterConflict: "Persyaratan keahlian bertentangan",
      tooLow: "terlalu rendah",
      tooHigh: "terlalu tinggi",
      min: "min",
      max: "maks",
    },
  },
  common: {
    newChat: "Chat baru",
    privateChats: "Chat pribadi",
    search: "Cari",
    delete: "Hapus",
    cancel: "Batal",
    save: "Simpan",
    edit: "Edit",
    settings: "Pengaturan",
    close: "Tutup",
    toggleSidebar: "Buka atau tutup panel samping",
    lightMode: "Mode terang",
    darkMode: "Mode gelap",
    searchPlaceholder: "Cari...",
    searchThreadsPlaceholder: "Cari utas...",
    searchResults: "Hasil pencarian",
    noChatsFound: "Chat tidak ditemukan",
    noThreadsFound: "Utas tidak ditemukan",
    enableTTSAutoplay: "Aktifkan putar otomatis TTS",
    disableTTSAutoplay: "Nonaktifkan putar otomatis TTS",
    selector: {
      country: "Negara",
      language: "Bahasa",
    },
    copyButton: {
      copied: "Tersalin!",
      copyToClipboard: "Salin ke papan klip",
      copyAsMarkdown: "Salin sebagai Markdown",
      copyAsText: "Salin sebagai teks",
    },
    assistantMessageActions: {
      cancelLoading: "Batalkan pemuatan",
      stopAudio: "Hentikan audio",
      playAudio: "Putar audio",
      answerAsAI: "Jawab sebagai model AI",
      deleteMessage: "Hapus pesan",
    },
    characterSelector: {
      placeholder: "Pilih keahlian",
      addNewLabel: "Buat keahlian sendiri",
      grouping: {
        bySource: "Menurut sumber",
        byCategory: "Menurut kategori",
        sourceLabels: {
          builtIn: "Bawaan",
          my: "Keahlian saya",
          community: "Komunitas",
        },
        sourceIcons: {
          builtIn: "sparkles",
          my: "user",
          community: "people",
        },
      },
      addDialog: {
        title: "Buat keahlian sendiri",
        fields: {
          name: {
            label: "Nama",
            placeholder: "Masukkan nama keahlian",
          },
          icon: {
            label: "Ikon (emoji)",
            placeholder: "😊",
          },
          description: {
            label: "Deskripsi",
            placeholder: "Jelaskan secara singkat kegunaan keahlian ini",
          },
          systemPrompt: {
            label: "Prompt sistem",
            placeholder: "Tentukan cara kerja keahlian...",
          },
          category: {
            label: "Kategori",
          },
        },
        createCategory: "Buat kategori",
        cancel: "Batal",
        create: "Buat keahlian",
      },
      addCategoryDialog: {
        title: "Buat kategori",
        fields: {
          name: {
            label: "Nama kategori",
            placeholder: "Masukkan nama kategori",
          },
          icon: {
            label: "Ikon (emoji)",
            placeholder: "📁",
          },
        },
        cancel: "Batal",
        create: "Buat kategori",
      },
    },
  },
  actions: {
    newChatInFolder: "Chat baru di folder ini",
    newFolder: "Folder baru",
    deleteFolder: "Hapus folder",
    deleteMessage: "Hapus pesan",
    deleteThisMessage: "Hapus pesan ini",
    searchEnabled: "Pencarian aktif",
    searchDisabled: "Pencarian nonaktif",
    answerAsAI: "Jawab sebagai model AI",
    retry: "Coba lagi dengan model atau keahlian lain",
    branch: "Buat cabang percakapan dari sini",
    editMessage: "Edit pesan",
    stopAudio: "Hentikan pemutaran audio",
    playAudio: "Putar audio",
    copyContent: "Salin ke papan klip",
  },
  dialogs: {
    searchAndCreate: "Cari dan buat",
    deleteChat: 'Hapus chat "{{title}}"?',
    deleteFolderConfirm:
      'Hapus folder "{{name}}" dan pindahkan {{count}} chat ke folder Umum?',
  },
  views: {
    linearView: "Tampilan linier (gaya ChatGPT)",
    threadedView: "Tampilan bercabang (gaya Reddit/Discord)",
    flatView: "Tampilan datar (gaya 4chan)",
    debugView: "Tampilan debug (dengan prompt sistem)",
  },

  screenshot: {
    capturing: "Mengambil tangkapan layar...",
    capture: "Ambil tangkapan layar",
    failed: "Gagal mengambil tangkapan layar",
    failedWithMessage: "Gagal mengambil tangkapan layar: {{message}}",
    tryAgain: "Gagal mengambil tangkapan layar. Coba lagi.",
    noMessages: "Area pesan tidak ditemukan. Pastikan chat sudah berisi pesan.",
    quotaExceeded:
      "Kuota penyimpanan terlampaui. Tangkapan layar terlalu besar.",
    canvasError: "Gagal mengubah tangkapan layar menjadi file gambar.",
  },
  errors: {
    noResponse:
      "AI tidak memberikan respons. Permintaan selesai, tetapi isinya kosong. Coba lagi.",
    noStream: "Gagal mengalirkan respons: pembaca stream tidak tersedia",
    saveFailed: "Gagal menyimpan perubahan",
    branchFailed: "Gagal membuat cabang",
    retryFailed: "Percobaan ulang gagal",
    answerFailed: "Gagal menjawab",
    deleteFailed: "Gagal menghapus",
  },
  errorTypes: {
    streamError: "Gangguan stream",
  },
  hooks: {
    stt: {
      "endpoint-not-available":
        "Endpoint untuk mengubah ucapan menjadi teks tidak tersedia",
      "failed-to-start": "Gagal mulai merekam",
      "permission-denied":
        "Akses mikrofon diblokir. Izinkan mikrofon di pengaturan browser, lalu muat ulang halaman.",
      "permission-denied-ios":
        "Mikrofon diblokir. Buka Pengaturan → Safari → Mikrofon, lalu izinkan akses untuk situs ini.",
      "permission-denied-android":
        "Mikrofon diblokir. Ketuk ikon gembok di bilah alamat → Setelan situs → Mikrofon → Izinkan.",
      "permission-denied-mac":
        "Mikrofon diblokir. Buka Pengaturan Sistem → Privasi & Keamanan → Mikrofon, lalu aktifkan akses untuk browser.",
      "permission-dismissed":
        "Permintaan izin mikrofon ditutup. Ketuk mikrofon lagi, lalu pilih Izinkan.",
      "permission-denied-site":
        "Mikrofon diblokir untuk situs ini. Klik ikon di kiri bilah alamat → Mikrofon → Izinkan, lalu coba lagi.",
      "permission-denied-windows":
        "Mikrofon diblokir. Buka Pengaturan → Privasi → Mikrofon, lalu pastikan browser diizinkan mengaksesnya.",
      "no-microphone":
        "Mikrofon tidak ditemukan. Sambungkan mikrofon atau headset, lalu coba lagi.",
      "microphone-in-use":
        "Aplikasi lain sedang memakai mikrofon. Tutup aplikasi tersebut, lalu coba lagi.",
      "not-supported":
        "Browser ini tidak mendukung akses mikrofon. Coba Chrome, Firefox, atau Safari.",
      "transcription-failed": "Gagal menyalin rekaman ke teks",
      "audio-too-short":
        "Rekaman terlalu singkat. Tahan tombol mikrofon dan bicaralah dengan jelas, lalu coba lagi.",
    },
    tts: {
      "endpoint-not-available":
        "Endpoint untuk mengubah teks menjadi suara tidak tersedia",
      "failed-to-play": "Gagal memutar audio",
      "conversion-failed": "Gagal mengubah teks menjadi suara",
      "failed-to-generate": "Gagal membuat audio",
    },
  },
  post: {
    title: "Chat",
    description: "Antarmuka chat",
  },
  modelUtilities: {
    adultExplicit: "Konten dewasa eksplisit",
    adultImplied: "Konten dewasa tersirat",
    analysis: "Analisis",
    chat: "Chat",
    coding: "Pemrograman",
    conspiracy: "Teori konspirasi",
    controversial: "Topik kontroversial",
    creative: "Penulisan kreatif",
    fast: "Cepat",
    harmful: "Konten berpotensi membahayakan",
    illegalInfo: "Informasi ilegal",
    imageGen: "Pembuatan gambar",
    legacy: "Model lama",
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
    vision: "Pemahaman gambar",
  },
  input: {
    attachments: {
      uploadFile: "Lampirkan file",
      attachedFiles: "File terlampir",
      addMore: "Tambah lagi",
    },
  },
};
