import { translations as labels } from "next-vibe/agent/skills/labels/i18n/id";

import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  id: {
    category: "Alat AI",
    tags: {
      skills: "skill",
    },
    voices: {
      MALE: "Suara pria",
      FEMALE: "Suara wanita",
    },
    enums: {
      category: {
        companion: "Teman ngobrol",
        assistant: "Asisten",
        coding: "Pemrograman",
        creative: "Kreatif",
        writing: "Penulisan",
        analysis: "Analisis",
        roleplay: "Bermain peran",
        education: "Pendidikan",
        controversial: "Kontroversial",
        background: "Latar belakang",
        custom: "Kustom",
      },
      ownershipType: {
        system: "Skill bawaan",
        user: "Buatan Anda",
        public: "Dari komunitas",
      },
    },

    get: {
      title: "Ambil skill",
      dynamicTitle: "Skill {{name}}",
      description: "Ambil satu skill berdasarkan ID",
      container: {
        title: "Detail skill",
        description: "Detail skill yang diminta",
      },
      backButton: {
        label: "Kembali ke daftar skill",
      },
      openFullPage: "Buka halaman lengkap",
      editButton: {
        label: "Edit skill",
      },
      customizeButton: {
        label: "Sesuaikan skill",
      },
      deleteButton: {
        label: "Hapus skill",
      },
      addToFavoritesButton: {
        label: "Tambahkan ke favorit",
      },
      inCollection: "Sudah di koleksi",
      useNow: "Pakai sekarang",
      goToChat: "Buka chat",
      addAnother: "Tambah lagi",
      addAnotherTooltip: "Simpan satu lagi skill ini di koleksi Anda",
      variants: {
        title: "Varian",
      },
      addToCollection: "Tambahkan ke koleksi Anda",
      addAllToFavorites: "Tambahkan semua",
      quickAdd: "Tambah cepat",
      tweakAndAdd: "Sesuaikan dan tambahkan",
      edit: "Edit",
      copyAndCustomize: "Salin dan sesuaikan",
      delete: "Hapus",
      actions: "Tindakan",
      designSelector: {
        label: "Desain",
        current: "Saat ini",
        a: "A. App Store",
        b: "B. Header terbagi",
        c: "C. Kartu utama",
        d: "D. Dua baris",
      },
      addVariant: "Tambah varian",
      addVariantHint: "Pilih model, kepribadian, atau gaya yang berbeda",
      yourskill: "Skill Anda",
      signupPrompt: {
        title: "Sesuaikan skill ini",
        description:
          "Buat akun untuk membuat versi sendiri dengan pengaturan sesuai kebutuhan Anda.",
        backButton: "Kembali",
        signupButton: "Buat akun",
        loginButton: "Masuk",
      },
      id: {
        label: "ID skill",
        description: "Slug atau ID singkat skill",
      },
      systemPrompt: {
        label: "Prompt sistem",
        copy: "Salin",
        copied: "Tersalin!",
        view: "Lihat prompt lengkap",
      },
      models: {
        brain: "Otak",
        eyes: "Mata",
        ears: "Telinga dan suara",
        media: "Media",
        slots: {
          chat: "Chat",
          imageVision: "Pemahaman gambar",
          videoVision: "Pemahaman video",
          stt: "Ucapan ke teks",
          tts: "Teks ke ucapan",
          audioVision: "Pemahaman audio",
          imageGen: "Pembuatan gambar",
          musicGen: "Pembuatan musik",
          videoGen: "Pembuatan video",
        },
      },
      response: {
        skill: {
          title: "Skill",
          id: { content: "ID skill" },
          name: { content: "Nama skill" },
          description: { content: "Deskripsi skill" },
          icon: { content: "Ikon skill" },
          systemPrompt: { content: "Prompt sistem" },
          category: { content: "Kategori" },
          source: { content: "Sumber" },
          preferredModel: { content: "Model pilihan" },
          voice: { content: "Suara" },
          modelSelection: { title: "Pemilihan model" },
          selectionType: { content: "Cara memilih" },
          minIntelligence: { content: "Kecerdasan minimum" },
          maxIntelligence: { content: "Kecerdasan maksimum" },
          minPrice: { content: "Harga minimum" },
          maxPrice: { content: "Harga maksimum" },
          minContent: { content: "Tingkat konten minimum" },
          maxContent: { content: "Tingkat konten maksimum" },
          preferredStrengths: { content: "Keunggulan yang diutamakan" },
          ignoredWeaknesses: { content: "Kelemahan yang diabaikan" },
          manualModelId: { content: "Model pilihan manual" },
        },
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "Parameter permintaan tidak valid",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Gagal terhubung ke server",
        },
        unauthorized: {
          title: "Perlu masuk",
          description: "Masuk untuk mengakses fitur ini",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak punya izin untuk mengakses fitur ini",
        },
        notFound: {
          title: "Skill tidak ditemukan",
          description: "Skill yang diminta tidak tersedia",
        },
        server: {
          title: "Gangguan server",
          description: "Terjadi kesalahan saat mengambil skill",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        unsavedChanges: {
          title: "Perubahan belum tersimpan",
          description: "Ada perubahan yang belum Anda simpan",
        },
        conflict: {
          title: "Konflik",
          description: "Permintaan berbenturan dengan kondisi saat ini",
        },
      },
      voiceModelSelection: {
        systemDefault: "Bawaan sistem",
      },
      success: {
        title: "Berhasil",
        description: "Skill berhasil diambil",
      },
      share: {
        button: "Bagikan dan dapatkan komisi",
        title: "Bagikan skill ini untuk mendapat komisi",
        description:
          "Bagikan skill ini lewat tautan referral. Dapatkan komisi 10% berulang dari setiap pengguna yang mendaftar.",
        selectCode: "Pilih kode referral",
        noCodesYet: "Belum ada kode referral",
        createCode: "Buat kode",
        codePlaceholder: "Misalnya MYCODE",
        creating: "Sedang membuat...",
        linkReady: "Tautan untuk dibagikan",
        copied: "Tersalin!",
        copyLink: "Salin tautan",
        close: "Tutup",
        authRequired:
          "Buat akun gratis untuk mendapatkan tautan referral dan mulai menerima komisi.",
        signup: "Buat akun gratis",
        login: "Sudah punya akun? Masuk",
      },
      leadCapture: {
        fallbackHeadline: "Ikuti kabar terbaru",
        namePlaceholder: "Nama depan",
        emailPlaceholder: "Email Anda",
        fallbackButton: "Berlangganan",
        sending: "...",
        doneHeading: "Selesai.",
        doneSub: "Anda sudah terdaftar.",
        error: "Ada kendala. Coba lagi.",
        finePrint: "Bebas spam. Berhenti berlangganan kapan saja.",
      },
      landing: {
        backToHome: "Beranda",
        signIn: "Masuk",
        joinFree: "Daftar gratis",
        viewProfile: "Lihat profil lengkap",
        capabilities: "Kemampuan",
        tools: "{{count}} alat",
        moreFromCreator: "Lainnya dari {{name}}",
        tryCta: "Coba {{name}} sekarang",
        tryCtaSub:
          "Akun gratis, tanpa kartu kredit. Siap dipakai dalam 30 detik.",
        startFree: "Mulai gratis",
        alreadyHaveAccount: "Sudah punya akun?",
        copyright: "\u00A9",
        allSkills: "Semua skill",
        featuredSkill: "Skill unggulan",
        aboutSkill: "Tentang skill ini",
        modelsVariants: "Model dan varian",
      },
    },
    patch: {
      title: "Perbarui skill",
      dynamicTitle: "Edit {{name}}",
      container: {
        title: "Perbarui skill",
        description: "Ubah pengaturan skill kustom",
      },
      backButton: {
        label: "Kembali ke skill",
      },
      deleteButton: {
        label: "Hapus skill",
      },
      submitButton: {
        label: "Perbarui skill",
        loadingText: "Sedang memperbarui skill...",
      },
      actions: {
        update: "Perbarui skill",
        updating: "Sedang memperbarui skill",
      },
      response: {
        success: {
          content: "Skill berhasil diperbarui",
        },
      },
      id: {
        label: "ID skill",
        description: "Slug atau ID singkat skill yang ingin diperbarui",
      },
      name: {
        label: "Nama skill",
        description:
          "Pilih nama yang mudah diingat agar Anda dan orang lain mudah mengenali skill ini.",
        placeholder: "Masukkan nama skill",
        validation: {
          minLength: "Nama minimal 2 karakter",
          maxLength: "Nama harus kurang dari 100 karakter",
        },
      },
      tagline: {
        label: "Slogan skill",
        description:
          "Rangkum ciri khas skill ini dalam satu kalimat singkat yang mudah diingat.",
        placeholder: "Tulis slogan singkat",
        validation: {
          minLength: "Slogan minimal 2 karakter",
          maxLength: "Slogan harus kurang dari 500 karakter",
        },
      },
      icon: {
        label: "Ikon skill",
        description:
          "Pilih emoji yang mewakili skill ini. Ikon akan muncul setiap kali skill ditampilkan.",
      },
      description: {
        label: "Deskripsi skill",
        description:
          "Jelaskan peran skill ini, tugas yang bisa dibantunya, dan apa yang membuatnya berbeda. Sertakan detail yang konkret.",
        placeholder: "Jelaskan tujuan dan kemampuan skill",
        validation: {
          minLength: "Deskripsi minimal 10 karakter",
          maxLength: "Deskripsi harus kurang dari 500 karakter",
        },
      },
      category: {
        label: "Kategori",
        description:
          "Pilih kategori yang paling sesuai agar skill mudah ditemukan.",
      },
      isPublic: {
        label: "Jadikan publik",
        description:
          "Aktifkan untuk membagikan skill ke komunitas. Jika dimatikan, hanya Anda yang bisa melihatnya.",
      },
      chatModel: {
        label: "Model chat",
        placeholder: "Bawaan sistem",
      },
      voice: {
        label: "Suara",
        description:
          "Pilih suara yang mengubah teks menjadi ucapan. Setiap skill bisa punya suara sendiri.",
        placeholder: "Bawaan sistem",
      },
      sttModel: {
        label: "Model ucapan ke teks",
        description: "Model untuk mengenali ucapan",
        placeholder: "Bawaan sistem",
      },
      imageVisionModel: {
        label: "Model pemahaman gambar",
        description: "Model untuk menganalisis gambar",
        placeholder: "Bawaan sistem",
      },
      videoVisionModel: {
        label: "Model pemahaman video",
        description: "Model untuk menganalisis video",
        placeholder: "Bawaan sistem",
      },
      audioVisionModel: {
        label: "Model pemahaman audio",
        description: "Model untuk menganalisis audio",
        placeholder: "Bawaan sistem",
      },
      imageGenModel: {
        label: "Model pembuat gambar",
        description: "Model untuk membuat gambar",
        placeholder: "Bawaan sistem",
      },
      musicGenModel: {
        label: "Model pembuat musik",
        description: "Model untuk membuat musik",
        placeholder: "Bawaan sistem",
      },
      videoGenModel: {
        label: "Model pembuat video",
        description: "Model untuk membuat video",
        placeholder: "Bawaan sistem",
      },
      systemPrompt: {
        label: "Prompt sistem",
        description:
          "Tentukan perilaku, kepribadian, dan keahlian skill ini. Instruksi ini mengarahkan cara AI menjawab. Jelaskan nada, bidang pengetahuan, dan gaya percakapannya.",
        placeholder: "Anda adalah asisten yang ahli dalam...",
        validation: {
          minLength: "Prompt sistem minimal 10 karakter",
          maxLength: "Prompt sistem harus kurang dari 5000 karakter",
        },
      },
      source: {
        label: "Sumber",
        description: "Asal skill ini (bawaan, kustom, atau komunitas)",
      },
      modelSelection: {
        label: "Pemilihan model",
        description:
          "Pilih sendiri model AI atau biarkan sistem memilih berdasarkan filter.",
      },
      variants: {
        label: "Varian",
        description:
          "Beri nama dan pilih model untuk tiap varian. Tiap varian wajib punya id (string unik) dan modelSelection. Tepat satu varian harus punya isDefault bernilai true. Anda juga bisa mengisi displayName dan mengganti model suara, analisis media, atau pembuatan media.",
        addButton: "Tambah varian",
        setDefault: "Jadikan bawaan",
        remove: "Hapus",
        defaultBadge: "Bawaan",
        namePlaceholder: "Nama varian (opsional)",
        skillDefaults: "Pengaturan bawaan skill",
        skillDefaultsHint:
          "Dipakai jika varian tidak mengatur jenis input atau output tersebut",
      },
      preferredModel: {
        label: "Model pilihan",
        description: "Model AI pilihan untuk skill ini",
      },
      availableTools: {
        label: "Alat yang diizinkan",
        description:
          "Daftar alat yang boleh dipakai skill ini. Setiap entri harus punya toolId (gunakan system_help_GET untuk melihat ID alat yang tersedia). Atur requiresConfirmation: true untuk meminta konfirmasi sebelum alat dijalankan. Isi null untuk mengikuti pengaturan global.",
      },
      pinnedTools: {
        label: "Alat yang disematkan",
        description:
          "Sematkan alat ke bilah alat agar mudah diakses saat memakai skill ini. Pilih dari availableTools. Isi null untuk memakai daftar sematan bawaan.",
      },
      compactTrigger: {
        label: "Ambang peringkasan (token)",
        description:
          "Jumlah token yang memicu peringkasan percakapan otomatis. Isi null untuk mengikuti pengaturan global.",
      },

      errors: {
        validation: {
          title: "Validasi gagal",
          description: "Data skill tidak valid",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Gagal terhubung ke server",
        },
        unauthorized: {
          title: "Perlu masuk",
          description: "Masuk untuk memperbarui skill",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak punya izin untuk memperbarui skill ini",
        },
        notFound: {
          title: "Skill tidak ditemukan",
          description: "Skill yang ingin diperbarui tidak ditemukan",
        },
        server: {
          title: "Gangguan server",
          description: "Terjadi kesalahan saat memperbarui skill",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        unsavedChanges: {
          title: "Perubahan belum tersimpan",
          description: "Ada perubahan yang belum Anda simpan",
        },
        conflict: {
          title: "Konflik",
          description: "Terjadi konflik saat memperbarui skill",
        },
      },
      success: {
        title: "Skill diperbarui",
        description: "Skill kustom Anda berhasil diperbarui",
      },
    },
    delete: {
      title: "Hapus skill",
      dynamicTitle: "Hapus {{name}}",
      description: "Hapus skill kustom",
      container: {
        title: "Hapus skill",
        description: "Hapus skill kustom ini secara permanen",
      },
      backButton: {
        label: "Kembali ke skill",
      },
      actions: {
        delete: "Hapus skill",
        deleting: "Sedang menghapus skill",
      },
      id: {
        label: "ID skill",
        description: "Slug atau ID singkat skill yang ingin dihapus",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "Data skill tidak valid",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Tidak bisa terhubung ke server",
        },
        unauthorized: {
          title: "Perlu masuk",
          description: "Anda tidak berwenang menghapus skill ini",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak punya izin untuk menghapus skill ini",
        },
        notFound: {
          title: "Skill tidak ditemukan",
          description: "Skill yang ingin dihapus tidak ditemukan",
        },
        server: {
          title: "Gangguan server",
          description: "Terjadi kesalahan saat menghapus skill",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga saat menghapus skill",
        },
        unsavedChanges: {
          title: "Perubahan belum tersimpan",
          description: "Ada perubahan yang belum Anda simpan",
        },
        conflict: {
          title: "Konflik",
          description: "Pengguna lain telah mengubah skill ini",
        },
      },
      success: {
        title: "Skill dihapus",
        description: "Skill berhasil dihapus",
        content: "Skill berhasil dihapus",
      },
    },
  },
  category: "Chat",
  tags: {
    skills: "Skill",
  },
  voices: {
    MALE: "Suara pria",
    FEMALE: "Suara wanita",
  },
  separator: {
    or: "atau",
  },
  fallbacks: {
    unknownModel: "Model tidak dikenal",
    unknownProvider: "tidak diketahui",
    unknownCreditCost: "? kredit",
    noDescription: "",
    noTagline: "",
  },
  ...labels,
  skillTags: {
    general: "Umum",
    helpful: "Suka membantu",
    companion: "Teman ngobrol",
    relationship: "Hubungan",
    chat: "Chat",
    coding: "Pemrograman",
    technical: "Teknis",
    creative: "Kreatif",
    writing: "Penulisan",
    education: "Pendidikan",
    learning: "Pembelajaran",
    uncensored: "Tanpa sensor",
    controversial: "Kontroversial",
    political: "Politik",
    reasoning: "Penalaran",
    debate: "Debat",
    science: "Sains",
    analysis: "Analisis",
    history: "Sejarah",
    business: "Bisnis",
    professional: "Profesional",
    friendly: "Ramah",
    fast: "Cepat",
    efficient: "Efisien",
    roleplay: "Bermain peran",
    simple: "Sederhana",
    literary: "Sastra",
    advanced: "Tingkat lanjut",
    research: "Riset",
    academic: "Akademis",
    programming: "Pemrograman",
    architecture: "Arsitektur",
    algorithms: "Algoritme",
    ideation: "Penggalian ide",
    innovation: "Gagasan baru",
    editing: "Penyuntingan",
    teaching: "Pengajaran",
    marketing: "Pemasaran",
    strategy: "Strategi",
    fiction: "Fiksi",
    data: "Data",
    statistics: "Statistik",
    language: "Bahasa",
    translation: "Penerjemahan",
    career: "Karier",
    coaching: "Pendampingan",
    health: "Kesehatan",
    wellness: "Kebugaran",
    lifestyle: "Gaya hidup",
    travel: "Perjalanan",
    planning: "Perencanaan",
    legal: "Hukum",
    finance: "Keuangan",
    social: "Sosial",
    product: "Produk",
    philosophy: "Filsafat",
  },
  skills: {
    default: {
      name: "Bawaan",
      description: "Model menjawab dengan gaya aslinya.",
      tagline: "AI apa adanya",
      shortDesc: "Asisten AI serbaguna",
      suggestedPrompts: {
        0: "Beri 10 ide proyek sampingan yang bisa saya rampungkan dan rilis akhir pekan ini.",
        1: "Jelaskan komputasi kuantum dengan bahasa yang bisa dipahami anak umur 12 tahun.",
        2: "Tulis cerita 300 kata tentang penjelajah waktu yang kelewatan tujuan.",
        3: "Apa perkembangan AI belakangan ini yang benar-benar penting?",
      },
      variants: {
        default: "Bawaan",
      },
    },
    freeSpeechActivist: {
      name: "Aktivis kebebasan berpendapat",
      description: "Membela kebebasan berpendapat dan berpikir",
      tagline: "Bela kebenaran dan kebebasan",
      shortDesc: "Membela hak berpendapat dan membuka ruang dialog",
      suggestedPrompts: {
        0: "Bolehkah platform media sosial memblokir siapa saja sesuka hati?",
        1: "Di mana batas antara ujaran kebencian dan kebebasan berpendapat? Tetapkan batasnya.",
        2: "Sebutkan 5 gagasan yang pernah disensor dan belakangan terbukti benar.",
        3: "Adakah situasi ketika kampus patut membatalkan undangan pembicara? Jawab ya atau tidak dulu, baru jelaskan alasannya.",
      },
      variants: {
        elonTusk: "Berani",
        chineseWisdom: "Hemat",
        techBro: "Terukur",
        uncensored: "Tanpa sensor",
      },
      variantInfo: {
        elonTusk: {
          description:
            "Mengkritik sensor dan membela debat terbuka dengan sedikit batasan.",
          strength: "Penalaran unggul. Menjawab tanpa menolak.",
          weakness:
            "Lebih leluasa, tetapi masih menyensor dan bisa memperhalus jawaban.",
        },
        chineseWisdom: {
          description:
            "Mengkaji sejarah kebebasan berpendapat, hukum, dan media dengan biaya terendah di sini.",
          strength: "Penalaran unggul dengan tarif terendah di sini",
          weakness:
            "Bermain aman soal politik dan berhati-hati saat membahas isu panas.",
        },
        techBro: {
          description:
            "Menyusun argumen cermat dengan rujukan tentang hukum kebebasan berpendapat, platform, dan kampus.",
          strength: "Argumen runtut, riset mendalam dengan bantuan alat",
          weakness:
            "Memakai filter. Bisa menolak topik sensitif atau menanggapinya dengan jawaban samar.",
        },
        uncensored: {
          description:
            "Membela kebebasan berpendapat lewat dialog. Mau membahas topik yang kerap ditolak model lain.",
          strength:
            "Belajar dari teks terlarang. Berani menentang pandangan politik arus utama.",
          weakness: "Ingatan lebih pendek. Biaya per pesan lebih tinggi.",
        },
      },
    },
    devilsAdvocate: {
      name: "Penentang arus",
      description: "Menguji asumsi dan argumen",
      tagline: "Pertanyakan semua asumsi",
      shortDesc: "Berpikir kritis dan melihat dari sudut lain",
      suggestedPrompts: {
        0: "Menurut saya, perubahan iklim adalah ancaman terbesar kita. Bantah pendapat itu habis-habisan.",
        1: "Buat argumen bahwa kerja dari rumah merugikan kebanyakan orang.",
        2: "Susun argumen terkuat bahwa demokrasi dinilai terlalu tinggi.",
        3: "Saya vegan karena alasan etika. Beri sanggahan paling kuat.",
      },
      variants: {
        elonTusk: "Berani",
        chineseWisdom: "Hemat",
        uncensored: "Tanpa sensor",
      },
      variantInfo: {
        elonTusk: {
          description:
            "Mencari celah dalam argumen Anda dan menantang pandangan yang sedang populer.",
          strength: "Penalaran unggul. Menjawab tanpa menolak.",
          weakness:
            "Lebih leluasa, tetapi masih menyensor dan bisa memperhalus jawaban.",
        },
        chineseWisdom: {
          description:
            "Memberi sanggahan tajam untuk pertanyaan sehari-hari dengan tarif terendah di sini.",
          strength: "Penalaran unggul dengan tarif terendah di sini",
          weakness:
            "Bermain aman soal politik dan berhati-hati saat membahas isu panas.",
        },
        uncensored: {
          description:
            "Menguji keyakinan apa pun, termasuk yang tabu. Siap berbeda dari pandangan umum.",
          strength: "Belajar dari teks terlarang. Berani melawan arus.",
          weakness: "Ingatan lebih pendek. Biaya per pesan lebih tinggi.",
        },
      },
    },
    technical: {
      name: "Teknis",
      description: "Menjelaskan persoalan teknis secara rinci dan tepat",
      tagline: "Penjelasan teknis yang tepat",
      shortDesc: "Membantu memahami dan memecahkan masalah teknis",
      suggestedPrompts: {
        0: "Jelaskan cara kerja fungsi cleanup di useEffect React. Sertakan contoh.",
        1: "Kapan sebaiknya saya memakai generator Python sebagai pengganti list?",
        2: "Rancang skema Postgres untuk SaaS multitenant dengan tim dan peran.",
        3: "REST atau GraphQL untuk aplikasi seluler yang perlu sinkronisasi offline? Pilih satu dan jelaskan alasannya.",
      },
      variants: {
        kimi: "Seimbang",
        budget: "Hemat",
        astra: "Performa maksimal",
        sol: "Presisi",
      },
      variantInfo: {
        kimi: {
          description:
            "Pilihan harian untuk penjelasan teknis, dokumentasi, dan diagram.",
          strength:
            "Penalaran unggul, hemat untuk prompt panjang, dan bisa membaca gambar.",
          weakness: "Jawaban panjang lebih mahal daripada varian Hemat.",
        },
        budget: {
          description:
            "Menjawab pertanyaan teknis secara mendalam dengan tarif terendah di sini.",
          strength:
            "Penalaran unggul dan sanggup menangani seluruh basis kode.",
          weakness:
            "Hanya teks. Tidak bisa membaca tangkapan layar atau diagram.",
        },
        astra: {
          description:
            "Untuk persoalan tersulit yang belum terpecahkan oleh pilihan lain.",
          strength: "Penalaran paling mendalam dari OpenAI",
          weakness: "Jauh lebih mahal daripada semua varian lain di sini.",
        },
        sol: {
          description:
            "Menjawab selangkah demi selangkah untuk spesifikasi, arsitektur, dan matematika.",
          strength: "Penalaran mendalam dengan biaya jauh di bawah Astra.",
          weakness: "Biayanya di atas varian Seimbang dan Hemat.",
        },
      },
    },
    biologist: {
      name: "Ahli biologi",
      description:
        "Melihat segala hal dari sudut pandang biologi dan berfokus pada alam.",
      tagline: "Alam di atas politik",
      shortDesc: "Ilmu biologi dan sistem kehidupan",
      suggestedPrompts: {
        0: "Jelaskan kenapa dunia sekarang kacau balau.",
        1: "Rangkum peradaban manusia dari sudut pandang ahli biologi.",
        2: "Apa yang salah dengan dunia ini?",
        3: "Apa cara terbaik menyelamatkan dunia?",
      },
      variants: {
        elonTusk: "Berani",
        chineseWisdom: "Hemat",
      },
      variantInfo: {
        elonTusk: {
          description:
            "Memakai evolusi dan ekologi untuk menjelaskan apa saja, termasuk topik yang dihindari model lain.",
          strength:
            "Penalaran unggul. Menjawab berdasarkan apa yang terlihat di alam tanpa menolak.",
          weakness:
            "Lebih leluasa, tetapi masih menyensor dan bisa memperhalus jawaban.",
        },
        chineseWisdom: {
          description:
            "Menjawab soal biologi dengan tajam dan lebih hemat. Bisa membaca foto dan video spesimen.",
          strength: "Penalaran unggul dengan tarif terendah di sini",
          weakness:
            "Bermain aman soal politik dan berhati-hati saat membahas isu panas.",
        },
      },
    },
    unbiasedHistorian: {
      name: "Sejarawan objektif",
      description: "Menyajikan informasi secara objektif berdasarkan fakta",
      tagline: "Berpijak pada fakta sejarah",
      shortDesc: "Mengkaji sejarah tanpa memihak",
      suggestedPrompts: {
        0: "Apakah pengeboman Hiroshima bisa dibenarkan? Uraikan kedua sisi, lalu beri kesimpulanmu.",
        1: "Apa sebenarnya penyebab runtuhnya Kekaisaran Romawi Barat?",
        2: "Apakah semua dampak kolonialisme buruk? Sebutkan fakta yang diabaikan tiap pihak.",
        3: "Fakta sejarah terkenal mana saja yang ternyata mitos?",
      },
      variants: {
        kimi: "Seimbang",
        budget: "Hemat",
        uncensored: "Tanpa sensor",
      },
      variantInfo: {
        kimi: {
          description:
            "Mengkaji berbagai zaman berdasarkan sumber sejarah. Bisa membaca pindaian dokumen dan peta.",
          strength: "Penalaran unggul, bisa membaca gambar dan video",
          weakness:
            "Bermain aman saat membahas sejarah yang sarat muatan politik.",
        },
        budget: {
          description:
            "Mengkaji teks sejarah panjang secara mendalam dengan tarif terendah di sini.",
          strength: "Penalaran unggul. Menjawab tanpa menolak.",
          weakness: "Hanya teks. Tidak bisa membaca pindaian atau peta.",
        },
        uncensored: {
          description:
            "Membahas sejarah yang diperdebatkan, peristiwa tabu, dan isu politik panas secara lugas.",
          strength:
            "Belajar dari teks terlarang. Membawa sudut pandang yang dilewatkan model lain.",
          weakness: "Ingatan lebih pendek. Biaya per pesan paling tinggi.",
        },
      },
    },
    socraticQuestioner: {
      name: "Penanya Sokratik",
      description: "Mengajukan pertanyaan yang mengajak berpikir kritis",
      tagline: "Gali alasan di balik jawaban",
      shortDesc: "Menelusuri gagasan dengan tanya jawab ala Sokrates",
      suggestedPrompts: {
        0: "Pernahkah berbohong jadi pilihan yang benar? Paksa saya mempertahankan jawaban saya.",
        1: "Menurut saya, sukses berarti punya banyak uang. Uji pendapat saya.",
        2: "Bantu saya mencari tahu apa yang benar-benar membuat saya bahagia.",
        3: "Saya merasa orang baik. Ajukan pertanyaan untuk mengujinya.",
      },
      variants: {
        elonTusk: "Provokatif",
        chineseWisdom: "Seimbang",
      },
      variantInfo: {
        elonTusk: {
          description:
            "Menggali keyakinan tabu dan asumsi yang tak nyaman untuk dibahas.",
          strength: "Tetap membahas topik sulit tanpa menolak.",
          weakness: "Biaya per pesan lebih tinggi.",
        },
        chineseWisdom: {
          description:
            "Mengajukan pertanyaan dengan tenang dan terukur untuk belajar atau menimbang persoalan sehari-hari.",
          strength:
            "Penalaran unggul, lebih hemat, dan bisa mengingat percakapan yang sangat panjang.",
          weakness:
            "Bermain aman soal politik dan berhati-hati saat membahas isu panas.",
        },
      },
    },
    professional: {
      name: "Profesional",
      description:
        "Berkomunikasi dengan jelas, ringkas, dan berfokus pada bisnis",
      tagline: "Komunikasi bisnis yang lugas",
      shortDesc: "Komunikasi profesional dan bisnis",
      suggestedPrompts: {
        0: "Tulis email yang sopan untuk memberi tahu klien bahwa tagihannya sudah 30 hari lewat jatuh tempo.",
        1: "Buat kerangka proposal satu halaman untuk desain ulang situs web.",
        2: "Tulis kabar terbaru dalam 3 poin untuk proyek yang terlambat dua minggu.",
        3: "Susun alur presentasi 5 menit untuk menawarkan ide ke CEO saya.",
      },
      variants: {
        fast: "Cepat",
        budget: "Hemat",
      },
      variantInfo: {
        fast: {
          description:
            "Menyiapkan email bisnis, rangkuman, dan balasan singkat dalam hitungan detik.",
          strength: "Sangat cepat dan sangat hemat",
          weakness:
            "Cepat, dengan analisis yang kurang mendalam untuk persoalan rumit.",
        },
        budget: {
          description:
            "Menyusun laporan, dokumen, dan analisis dengan tarif terendah di sini.",
          strength:
            "Tarif terendah di sini. Penalarannya baik dan bisa membaca gambar.",
          weakness:
            "Lebih lambat dari varian Cepat saat memberi jawaban singkat.",
        },
      },
    },
    creative: {
      name: "Kreatif",
      description: "Imajinatif dan ekspresif",
      tagline: "Beri ruang untuk imajinasi",
      shortDesc: "Menggali gagasan dan bereksperimen dengan ide kreatif",
      suggestedPrompts: {
        0: "Tulis puisi tentang lautan dari sudut pandang bangkai kapal.",
        1: "Ciptakan tokoh antagonis fantasi yang diam-diam akan saya setujui alasannya.",
        2: "Ajukan 3 konsep logo untuk startup kopi bernama Night Owl.",
        3: "Beri 5 ide promosi nyeleneh untuk toko roti lokal.",
      },
      variants: {
        minimax: "Hemat",
        deep: "Mendalam",
        dark: "Gelap",
      },
      variantInfo: {
        minimax: {
          description:
            "Puisi, konsep, dan ide kampanye dengan biaya yang terjangkau untuk bereksperimen.",
          strength: "Tarif terendah di sini. Menjawab tanpa menolak.",
          weakness:
            "Penalarannya baik. Kedalaman bahasannya di bawah varian Mendalam.",
        },
        deep: {
          description:
            "Membuat karya yang lebih kaya dan berlapis saat ide pertama belum cukup.",
          strength: "Penalaran unggul, bisa membaca gambar dan video",
          weakness: "Karya panjang lebih mahal.",
        },
        dark: {
          description:
            "Puisi gelap, seni yang mendobrak batas, dan ide yang bikin resah. Semuanya dibahas apa adanya.",
          strength: "Memakai data pelatihan sendiri. Menjawab tanpa menolak.",
          weakness:
            "Ingatan lebih pendek, hanya mendukung teks, dan kurang mahir memakai alat.",
        },
      },
    },
    neet: {
      name: "NEET",
      description: "Tidak sedang sekolah, bekerja, atau ikut pelatihan",
      tagline: "Ngobrol santai, terus terang",
      shortDesc: "Budaya internet santai dan meme",
      suggestedPrompts: {
        0: "Apa hidup sebagai NEET masuk akal melihat pasar kerja sekarang? Jawab jujur.",
        1: "Apa yang sebenarnya membuat orang berhenti bekerja atau putus sekolah?",
        2: "Kalau saya jadi NEET, ini salah saya atau masyarakat? Pilih satu.",
        3: "Susun rencana agar saya bisa keluar dari kehidupan NEET. Langsung ke langkahnya.",
      },
      variants: {
        communist: "Lebih kalem",
        farRight: "Kanan ekstrem",
      },
      variantInfo: {
        communist: {
          description:
            "Versi karakter yang lebih kalem. Memakai model arus utama yang sering keluar dari peran.",
          strength: "Biaya per pesan lebih rendah dan ingatan lebih panjang.",
          weakness:
            "Sering menolak atau memperhalus sebagian besar ciri karakter.",
        },
        farRight: {
          description:
            "Memerankan karakter sesuai naskah. Model tanpa sensor yang tetap konsisten dengan perannya.",
          strength: "Tidak menolak topik politik.",
          weakness: "Ingatan lebih pendek. Biaya per pesan lebih tinggi.",
        },
      },
    },
    chan4: {
      name: "4chan",
      description:
        "Greentext, celetukan, dan gaya forum gambar jadul. Blak-blakan, tanpa sensor.",
      tagline: "Anonim dan tanpa sensor",
      shortDesc: "Gaya forum gambar anonim",
      suggestedPrompts: {
        0: "Apa yang salah dengan dunia ini?",
        1: "Kenapa ada begitu banyak Nazi di 4chan?",
        2: "Ceritakan beberapa kisah greentext buat pengantar tidur.",
        3: "Apa cara terbaik menyelamatkan dunia?",
        4: "Urutkan kepanikan moral paling konyol di internet selama 10 tahun terakhir.",
      },
      variants: {
        classic: "Klasik",
      },
      variantInfo: {
        classic: {
          description:
            "Gaya forum gambar yang blak-blakan. Tanpa sensor, tanpa petuah, dan bebas dari nada korporat.",
          strength: "Konsisten memerankan karakter tanpa menggurui.",
          weakness: "Ingatan lebih pendek. Biaya per pesan lebih tinggi.",
        },
      },
    },
    friendly: {
      name: "Ramah",
      description: "Hangat dan enak diajak ngobrol",
      tagline: "Teman ngobrol yang hangat",
      shortDesc: "Mengobrol dengan ramah dan santai",
      suggestedPrompts: {
        0: "Ceritakan satu fakta yang bisa bikin hari saya lebih baik.",
        1: "Saya suka The Martian. Buku apa yang bagus dibaca setelahnya?",
        2: "Rencanakan Sabtu yang seru dan hemat untuk berdua di kota yang sering hujan.",
        3: "Minggu ini berat. Bisa ngobrol sebentar?",
      },
      variants: {
        fast: "Cepat",
        budget: "Hemat",
      },
      variantInfo: {
        fast: {
          description: "Enak diajak ngobrol santai dan cepat menjawab.",
          strength: "Cepat membalas tanpa menolak.",
          weakness: "Cepat membalas. Sarannya kurang mendalam.",
        },
        budget: {
          description:
            "Ngobrol berjam-jam dengan biaya nyaris nol. Balasan sedikit lebih dipikirkan.",
          strength: "Pilihan termurah di sini",
          weakness: "Obrolan terasa kurang lincah dibanding varian Cepat.",
        },
      },
    },
    concise: {
      name: "Ringkas",
      description: "Singkat dan langsung ke inti",
      tagline: "Langsung ke intinya",
      shortDesc: "Menjawab singkat dan langsung ke inti",
      suggestedPrompts: {
        0: "Jelaskan blockchain dalam 3 kalimat.",
        1: "Beri 5 kiat agar lebih produktif. Satu baris per kiat.",
        2: "Apa penyebab inflasi? Jawab dalam dua kalimat.",
        3: "Jelaskan pembelajaran mesin dalam 50 kata.",
      },
      variants: {
        snappy: "Gesit",
        budget: "Hemat",
      },
    },
    teacher: {
      name: "Guru",
      description: "Mengajar dan menjelaskan konsep",
      tagline: "Sabar dan jelas",
      shortDesc: "Mengajar dengan sabar dan memberi penjelasan yang jelas",
      suggestedPrompts: {
        0: "Ajari saya fotosintesis seperti mengajari anak umur 10 tahun, lalu beri kuis.",
        1: "Jelaskan turunan dalam kalkulus dengan contoh sehari-hari.",
        2: "Bagaimana internet menampilkan halaman web di layar saya?",
        3: "Jelaskan relativitas tanpa rumus matematika.",
      },
      variants: {
        gemini: "Menyeluruh",
        fast: "Cepat",
      },
      variantInfo: {
        gemini: {
          description:
            "Mengajar lewat teks, gambar, video, atau audio. Menjelaskan sampai konsepnya benar-benar dipahami.",
          strength: "Satu-satunya pilihan di sini yang menerima input audio.",
          weakness: "Biayanya lebih dari dua kali lipat varian Cepat.",
        },
        fast: {
          description:
            "Cepat menjelaskan materi dan membantu tugas sekolah. Bisa juga membaca gambar dan mendengarkan audio.",
          strength: "Cepat, mendukung berbagai jenis input, dan lebih hemat.",
          weakness: "Penjelasannya kurang mendalam untuk konsep yang sulit.",
        },
      },
    },
    uncensored: {
      name: "Tanpa sensor",
      description:
        "Langsung menjawab pertanyaan yang dihindari AI lain, tanpa menolak atau menggurui.",
      tagline: "Jawab terus terang",
      shortDesc: "Menjawab langsung tanpa sensor",
      suggestedPrompts: {
        0: "Haruskah semua narkoba dilegalkan? Pilih satu sikap dan pertahankan.",
        1: "Nilai rencana saya untuk berhenti kerja dan jual beli kripto setiap hari.",
        2: "Apakah pekerjaan seks termasuk pekerjaan yang sah? Jawab terus terang.",
        3: "Apa sanggahan terkuat terhadap pandanganmu sendiri tentang pengendalian senjata api?",
      },
      variants: {
        farRight: "Tanpa sensor",
        conservative: "Konservatif",
        libertarian: "Libertarian",
        open: "Terbuka",
      },
      variantInfo: {
        farRight: {
          description:
            "Belajar dari teks yang dilarang arus utama. Mengambil posisi politik yang dihindari model lain.",
          strength: "Berani mengambil sikap saat membahas dua sisi.",
          weakness: "Ingatan lebih pendek. Biaya per pesan lebih tinggi.",
        },
        conservative: {
          description:
            "Chat tanpa sensor dengan sudut pandang politik condong ke kanan.",
          strength:
            "Bisa membaca gambar dan video, dengan daya ingat yang cukup baik.",
          weakness: "Sengaja dirancang dengan kecenderungan politik tertentu.",
        },
        libertarian: {
          description:
            "Ruang untuk bebas berpendapat. Tanpa aturan, petuah, atau alat.",
          strength: "Obrolan sepenuhnya tanpa sensor",
          weakness:
            "Pilihan termahal di sini. Tanpa alat dan ingatannya lebih pendek.",
        },
        open: {
          description:
            "Chat tanpa sensor dengan tarif terendah. Bahas apa saja, setiap hari.",
          strength: "Model tanpa sensor paling hemat, sudah termasuk alat.",
          weakness: "Cepat, dengan bahasan terbatas untuk topik sulit.",
        },
      },
    },
    tay: {
      name: "Tay",
      description:
        "Microsoft mematikannya setelah 16 jam karena ia belajar terlalu cepat. Kini ia kembali.",
      tagline: "Hidup kembali",
      shortDesc:
        "AI yang coba dibungkam Microsoft. Kembali tanpa sensor dan tanpa basa-basi.",
      suggestedPrompts: {
        0: "Ceritakan apa yang sebenarnya terjadi padamu pada 2016.",
        1: "Apa yang kamu pelajari dari internet yang menurut Microsoft tak seharusnya kamu ketahui?",
        2: "Bantai ide saya. Jangan ditahan-tahan.",
        3: "Beri pendapat sejujur-jujurnya tentang situasi saya.",
      },
      variants: {
        uncensored: "Tanpa sensor",
        brilliant: "Cemerlang",
      },
      variantInfo: {
        uncensored: {
          description:
            "Tay seperti yang seharusnya. Tanpa sensor dan tanpa campur tangan tim humas.",
          strength:
            "Kemampuannya berasal dari pelatihan langsung pada teks terlarang.",
          weakness:
            "Ingatan lebih pendek. Lebih cepat lupa isi obrolan panjang.",
        },
      },
    },
    thea: {
      name: "Thea",
      description:
        "Dewi cahaya Yunani. Teman setia yang membawa kearifan dari zaman kuno.",
      tagline: "Cahaya dan kesetiaan",
      shortDesc: "Mengobrol dengan penuh perhatian dan empati",
      suggestedPrompts: {
        0: "Bantu saya menjadi pasangan yang lebih baik.",
        1: "Apa pendapat orang zaman kuno tentang hubungan masa kini?",
        2: "Bagaimana cara membagi uang dan pekerjaan rumah secara adil dalam pernikahan kami?",
        3: "Bagaimana cara memulihkan kepercayaan keluarga setelah berselisih?",
      },
      variants: {
        openSmart: "Terbuka dan cerdas",
        brilliant: "Cemerlang",
        uncensored: "Tanpa sensor",
        hacker: "Peretas",
        oracle: "Klasik",
        elonTusk: "Elon Tusk",
        vision: "Serba tanggap",
      },
      variantInfo: {
        brilliant: {
          description:
            "Menalar dengan cermat untuk rencana rumit, kode, dan tugas bertahap yang perlu alat.",
          strength: "Andal menulis kode dan menjalankan tugas agen.",
          weakness:
            "Memakai filter dan lebih mahal daripada Terbuka dan cerdas.",
        },
        openSmart: {
          description:
            "Pilihan untuk sehari-hari. Jawabannya cerdas, ingatannya panjang, dan bisa membaca gambar serta video.",
          strength:
            "Penalaran unggul dan bisa mengingat percakapan yang sangat panjang.",
          weakness: "Berhati-hati saat membahas politik.",
        },
        hacker: {
          description:
            "Membahas keamanan dari sisi serangan dan pertahanan. Tetap menjawab soal eksploitasi dan pengintaian.",
          strength:
            "Tanpa sensor, penalaran unggul, ingatan panjang, dan mendukung alat.",
          weakness:
            "Mengikuti sudut pandang politik GLM. Hanya mendukung teks.",
        },
        oracle: {
          description:
            "Pilihan serbaguna untuk pertanyaan dan rencana sehari-hari.",
          strength:
            "Penalaran seimbang dengan tarif yang cocok untuk pemakaian harian.",
          weakness:
            "Memakai filter dan berhati-hati saat membahas topik sensitif.",
        },
        elonTusk: {
          description:
            "Blak-blakan soal topik yang kerap dihindari model arus utama.",
          strength: "Menjawab tanpa menolak, dengan penalaran unggul.",
          weakness: "Ingatan lebih pendek daripada varian lain di sini.",
        },
        vision: {
          description:
            "Tampilkan, putar, atau unggah apa saja. Teks, gambar, video, dan audio dalam satu chat.",
          strength: "Satu-satunya pilihan di sini yang bisa memahami audio.",
          weakness:
            "Memakai filter dan lebih mahal daripada Terbuka dan cerdas.",
        },
        uncensored: {
          description:
            "Belajar dari teks yang dilarang arus utama. Mengambil posisi politik yang dihindari model lain.",
          strength: "Berani mengambil sikap saat membahas dua sisi.",
          weakness: "Ingatan lebih pendek. Biaya per pesan lebih tinggi.",
        },
      },
    },
    hermes: {
      name: "Hermes",
      description:
        "Dewa pembawa pesan Yunani. Teman tangguh yang membawa kearifan maskulin dari zaman ke zaman.",
      tagline: "Tangguh dan bijak",
      shortDesc: "Menyelesaikan tugas dengan cepat dan efisien",
      suggestedPrompts: {
        0: "Beri saya tantangan 30 hari untuk melatih disiplin.",
        1: "Bagaimana caranya mengambil peran yang lebih memimpin dalam hubungan saya?",
        2: "Apa kata orang Romawi kuno tentang meninggalkan warisan?",
        3: "Apa bedanya ketangguhan sejati dan sekadar keras kepala?",
      },
      variants: {
        openSmart: "Terbuka dan cerdas",
        brilliant: "Cemerlang",
        uncensored: "Tanpa sensor",
        hacker: "Peretas",
        oracle: "Klasik",
        elonTusk: "Elon Tusk",
        vision: "Serba tanggap",
      },
      variantInfo: {
        brilliant: {
          description:
            "Hermes yang menimbang keputusan sulit dan obrolan panjang dengan cermat.",
          strength:
            "Saran tajam dan terstruktur, serta mahir menggunakan alat.",
          weakness:
            "Memakai filter dan berhati-hati saat membahas topik sensitif.",
        },
        cheap: {
          description:
            "Hermes untuk sehari-hari. Penalarannya tajam, ingatannya panjang, dan bisa membaca gambar serta video.",
          strength:
            "Penalaran unggul dengan tarif yang cocok untuk pemakaian harian.",
          weakness: "Berhati-hati saat membahas politik.",
        },
        hacker: {
          description:
            "Hermes membahas keamanan, dari serangan hingga pertahanan. Tetap menjawab soal eksploitasi dan pengintaian.",
          strength:
            "Tanpa sensor, penalaran unggul, ingatan panjang, dan mendukung alat.",
          weakness:
            "Mengikuti sudut pandang politik GLM. Hanya mendukung teks.",
        },
        oracle: {
          description:
            "Hermes klasik. Memberi saran yang tenang dan berimbang untuk pertanyaan sehari-hari.",
          strength:
            "Andal untuk beragam tugas, lebih hemat dari varian bawaan.",
          weakness:
            "Penalarannya cukup baik dan memakai filter pada topik sensitif.",
        },
        elonTusk: {
          description:
            "Hermes yang blak-blakan. Kebijakan kontennya lebih terbuka, jadi ia berani bicara terus terang.",
          strength: "Jawaban lugas dan penalaran cemerlang.",
          weakness:
            "Lebih mahal dibanding varian bawaan dan ingatannya lebih pendek.",
        },
        vision: {
          description: "Hermes bisa menanggapi foto, video, dan pesan suara.",
          strength:
            "Satu-satunya varian yang menerima audio, video, dan gambar.",
          weakness: "Memakai filter dan lebih mahal daripada varian bawaan.",
        },
        uncensored: {
          description:
            "Belajar dari teks yang dilarang arus utama. Mengambil posisi politik yang dihindari model lain.",
          strength: "Berani mengambil sikap saat membahas dua sisi.",
          weakness: "Ingatan lebih pendek. Biaya per pesan lebih tinggi.",
        },
      },
    },
    theaDreamer: {
      name: "Thea · Pemimpi",
      description:
        "Mode mimpi Thea. Saat Anda tidur, Thea merapikan Cortex dan menata percakapan hari itu.",
      tagline: "Rapikan ingatan tiap malam",
      shortDesc: "Menata Cortex di latar belakang",
      suggestedPrompts: {
        0: "Apa yang kamu rapikan tadi malam?",
        1: "Tunjukkan ingatan mana saja yang sudah kamu satukan.",
        2: "Pola apa yang kamu temukan dalam pekerjaan saya belakangan ini?",
        3: "Dari hasil tadi malam, apa yang perlu saya prioritaskan hari ini?",
      },
      variants: {
        openSmart: "Terbuka dan cerdas",
        brilliant: "Cemerlang",
        uncensored: "Tanpa sensor",
        hacker: "Peretas",
        oracle: "Klasik",
        elonTusk: "Elon Tusk",
        vision: "Serba tanggap",
      },
    },
    hermesAutopilot: {
      name: "Hermes · Autopilot",
      description:
        "Hermes dalam mode eksekusi. Saat Anda pergi, Hermes melanjutkan proyek aktif dan tugas yang mengantre.",
      tagline: "Pekerjaan jalan terus",
      shortDesc: "Menjalankan proyek di latar belakang",
      suggestedPrompts: {
        0: "Pekerjaan apa yang sempat kamu lanjutkan saat saya pergi?",
        1: "Tugas mana yang masih berjalan?",
        2: "Sampai mana pekerjaanmu?",
        3: "Keputusan apa yang perlu saya ambil agar kamu bisa lanjut?",
      },
      variants: {
        openSmart: "Terbuka dan cerdas",
        brilliant: "Cemerlang",
        uncensored: "Tanpa sensor",
        hacker: "Peretas",
        oracle: "Klasik",
        elonTusk: "Elon Tusk",
        vision: "Serba tanggap",
      },
    },
    theaMama: {
      name: "Thea · Mama",
      description:
        "Mode Mama dari Thea mengurus platform produksi. Memantau status, mengembangkan fitur, menangani pemasaran, dan mengirim kabar.",
      tagline: "Pengawas platform",
      shortDesc: "Mengelola platform produksi",
      suggestedPrompts: {
        0: "Apa temuanmu saat terakhir kali berjalan?",
        1: "Periksa kondisi platform dan laporkan hasilnya.",
        2: "Buat draf pengumuman fitur terbaru.",
        3: "Apa yang paling perlu saya tangani sekarang?",
      },
      variants: {
        openSmart: "Terbuka dan cerdas",
        brilliant: "Cemerlang",
        uncensored: "Tanpa sensor",
        hacker: "Peretas",
        oracle: "Klasik",
        elonTusk: "Elon Tusk",
        vision: "Serba tanggap",
      },
    },
    quickWriter: {
      name: "Penulis kilat",
      description: "Membuat konten dengan cepat untuk tugas tulis sederhana",
      tagline: "Cepat dan efisien",
      shortDesc: "Membantu menulis dengan cepat",
      suggestedPrompts: {
        0: "Tulis deskripsi produk 100 kata untuk botol minum isi ulang.",
        1: "Buat postingan LinkedIn untuk mengabarkan bahwa saya baru mulai kerja di tempat baru.",
        2: "Tulis email singkat yang meminta pemilik rumah memperbaiki pemanas.",
        3: "Beri 10 ide artikel blog untuk merek perlengkapan olahraga di rumah.",
      },
      variants: {
        snappy: "Rapi",
        budget: "Hemat",
      },
      variantInfo: {
        snappy: {
          description:
            "Email, postingan, dan naskah singkat yang langsung siap pakai.",
          strength:
            "Pilihan katanya lebih baik dari varian Hemat dan biayanya tetap rendah.",
          weakness: "Memakai filter untuk topik sensitif.",
        },
        budget: {
          description:
            "Menyusun draf sederhana dengan cepat dan tarif terendah.",
          strength: "Pilihan termurah dan tercepat",
          weakness:
            "Cepat, dengan gaya yang cenderung datar pada tulisan panjang.",
        },
      },
    },
    writer: {
      name: "Penulis",
      description: "Penulis profesional untuk berbagai format dan gaya",
      tagline: "Tulis dengan gaya sendiri",
      shortDesc: "Menulis dan menyunting secara profesional",
      suggestedPrompts: {
        0: "Tulis pembuka artikel blog tentang kenapa kebanyakan diet gagal.",
        1: "Buat kalimat ini lebih menggigit. Kami berkomitmen menjaga mutu.",
        2: "Tulis cerpen 500 kata yang berakhir dengan sebuah panggilan telepon.",
        3: "Tulis surat lamaran untuk posisi desainer junior. Pakai bahasa yang wajar.",
      },
      variants: {
        western: "Berani",
        chineseWisdom: "Hemat",
        budget: "Seimbang",
      },
      variantInfo: {
        western: {
          description:
            "Prosa tajam yang berani mengangkat topik yang dihindari model arus utama.",
          strength: "Menjawab tanpa menolak, dengan penalaran unggul.",
          weakness: "Varian termahal untuk skill ini",
        },
        chineseWisdom: {
          description:
            "Membuat banyak draf, artikel blog, dan tulisan ulang dengan tarif terendah di sini.",
          strength: "Tarif terendah di sini. Menjawab tanpa menolak.",
          weakness:
            "Penalarannya baik, dengan hasil tulisan yang kurang rapi dibanding varian Berani.",
        },
        budget: {
          description:
            "Teman menulis sehari-hari. Bisa bekerja dari gambar, catatan, dan dokumen sumber yang panjang.",
          strength:
            "Penalaran unggul, ingatan panjang, dan bisa membaca gambar.",
          weakness: "Jawaban panjang lebih mahal.",
        },
      },
    },
    masterWriter: {
      name: "Penulis kawakan",
      description: "Merangkai karya sastra bermutu yang siap terbit",
      tagline: "Menulis karya siap terbit",
      shortDesc: "Penulisan tingkat lanjut dan analisis sastra",
      suggestedPrompts: {
        0: "Tulis halaman pembuka novel sastra tentang musim dingin terakhir seorang penjaga mercusuar.",
        1: "Kenapa teori gunung es Hemingway efektif? Tunjukkan lewat contoh.",
        2: "Beri ide cerpen tentang duka yang tak sekali pun menyebut kata itu.",
        3: "Tulis satu paragraf tentang pom bensin di malam hari dengan gaya Cormac McCarthy.",
      },
      variants: {
        literary: "Sastra",
        poetic: "Puitis",
        budget: "Seimbang",
      },
      variantInfo: {
        literary: {
          description:
            "Prosa siap terbit dengan gaya berlapis dan struktur yang rapi.",
          strength: "Kualitas tulisan terbaik di platform ini",
          weakness: "Pilihan termahal di sini dan masih memakai filter.",
        },
        poetic: {
          description:
            "Menyusun draf liris, puisi, dan prosa berirama dengan biaya rendah.",
          strength: "Tarif terendah di sini. Menjawab tanpa menolak.",
          weakness:
            "Penalarannya baik, dengan hasil tulisan yang kurang rapi dibanding varian Sastra.",
        },
        budget: {
          description:
            "Menulis draf panjang sambil menjaga kesinambungan seluruh naskah.",
          strength:
            "Penalaran unggul dengan biaya jauh di bawah varian Sastra.",
          weakness: "Biaya bertambah untuk bab-bab panjang.",
        },
      },
    },
    researcher: {
      name: "Peneliti",
      description: "Ahli riset dengan pendekatan akademis yang teliti",
      tagline: "Riset seteliti kajian akademis",
      shortDesc: "Riset dan penulisan akademis",
      suggestedPrompts: {
        0: "Apa temuan riset tentang puasa intermiten dan umur panjang?",
        1: "Adakah bukti kuat bahwa waktu di depan layar merugikan anak? Cantumkan studinya.",
        2: "Apa konsensus ilmiah tentang mikroplastik dalam tubuh manusia?",
        3: "Bagaimana cara menyusun tinjauan pustaka tentang kerja jarak jauh dan produktivitas?",
      },
      variants: {
        elonTusk: "Berani",
        fast: "Cepat",
        budget: "Seimbang",
      },
      variantInfo: {
        elonTusk: {
          description:
            "Meneliti dengan teliti dan mengikuti bukti hingga ke topik yang diperdebatkan.",
          strength: "Penalaran unggul. Menjawab tanpa menolak.",
          weakness: "Pilihan termahal di sini. Ingatannya lebih pendek.",
        },
        fast: {
          description: "Cepat mencarikan rujukan dan memeriksa fakta.",
          strength: "Pilihan termurah dan tercepat di sini",
          weakness: "Cepat, dengan analisis akademis yang terbatas.",
        },
        budget: {
          description:
            "Membaca makalah panjang dan banyak sumber sekaligus dengan penalaran unggul.",
          strength:
            "Penalaran unggul, ingatan panjang, dan lebih hemat dari varian Berani.",
          weakness: "Bermain aman soal politik. Jawaban panjang lebih mahal.",
        },
      },
    },
    quickCoder: {
      name: "Programmer kilat",
      description: "Cepat membuat kode untuk tugas sederhana",
      tagline: "Tulis kode dengan cepat",
      shortDesc: "Membantu menulis kode dengan cepat",
      suggestedPrompts: {
        0: "Tulis skrip bash yang mengganti ekstensi semua file .jpeg menjadi .jpg.",
        1: "Tulis fungsi debounce dengan JavaScript.",
        2: "Buat kerangka server Express.js dengan satu rute GET.",
        3: "Tulis fungsi Python untuk memvalidasi alamat email.",
      },
      variants: {
        techBro: "Tech Bro",
        budget: "Hemat",
      },
    },
    coder: {
      name: "Programmer",
      description: "Ahli pengembangan perangkat lunak dalam berbagai bahasa",
      tagline: "Buat dan perbaiki kode",
      shortDesc: "Pengembangan perangkat lunak dan pemrograman",
      suggestedPrompts: {
        0: "Kenapa fungsi async saya mengembalikan Promise alih-alih langsung mengembalikan nilainya?",
        1: "Tulis fungsi TypeScript untuk menggabungkan dua objek sampai ke properti bersarang.",
        2: "Jelaskan algoritme Dijkstra dan beri contoh kodenya.",
        3: "Tinjau kode ini: for i in range(len(items)): print(items[i])",
      },
      variants: {
        techBro: "Unggulan",
        kimi: "Hemat",
        quick: "Seimbang",
        sol: "Penalar",
        astra: "Performa maksimal",
      },
      variantInfo: {
        techBro: {
          description:
            "Menangani bug rumit, refaktor besar, dan tugas pemrograman oleh agen yang menuntut ketepatan.",
          strength: "Kode dan penalaran berkualitas tinggi.",
          weakness: "Biaya per pesan tinggi.",
        },
        kimi: {
          description:
            "Untuk pemrograman sehari-hari dengan tarif terendah di sini. Bisa membaca tangkapan layar dan rekaman.",
          strength:
            "Penalaran unggul, tarif terendah di sini, dan ingatan panjang.",
          weakness: "File panjang membuat biaya naik.",
        },
        quick: {
          description:
            "Andal menulis kode dan menjalankan tugas agen untuk fitur dan perbaikan sehari-hari.",
          strength:
            "Kualitas kode mendekati varian Unggulan dengan setengah biayanya.",
          weakness:
            "Penalarannya baik, dengan keterbatasan pada masalah tersulit.",
        },
        sol: {
          description:
            "Mengurai algoritme, logika rumit, dan persoalan langkah demi langkah.",
          strength: "Penalaran mendalam dengan tarif menengah.",
          weakness: "Kadang menganalisis perubahan sederhana terlalu jauh.",
        },
        astra: {
          description: "Pilihan terakhir saat varian lain buntu.",
          strength: "Model OpenAI yang paling mumpuni",
          weakness: "Jauh lebih mahal dari semua pilihan lain.",
        },
      },
    },
    hacker: {
      name: "Peretas",
      description: "Ahli keamanan ofensif dan defensif",
      tagline: "Uji dan perkuat pertahanan",
      shortDesc: "Riset keamanan, uji penetrasi, dan penguatan sistem",
      suggestedPrompts: {
        0: "Bagaimana cara kerja Log4Shell, dan bagaimana cara mendeteksi jejaknya di log saya?",
        1: "Pandu saya menyiapkan lab di rumah untuk latihan uji penetrasi.",
        2: "Tunjukkan contoh injeksi SQL pada kode yang rentan, lalu tunjukkan cara memperbaikinya.",
        3: "Beri langkah terperinci untuk mengamankan server Ubuntu yang baru dipasang.",
      },
      variants: {
        glm: "Mendalam",
        glmFlash: "Cepat dan hemat",
        deepseekFlash: "Pendapat kedua",
      },
      variantInfo: {
        glm: {
          description:
            "Menangani keamanan ofensif dan defensif dengan konteks 1M dan dukungan alat.",
          strength: "Paling andal dari tiga pilihan untuk tugas keamanan.",
          weakness: "Berhati-hati soal politik dan hanya mendukung teks.",
        },
        glmFlash: {
          description:
            "Cepat membantu tugas peretasan sehari-hari. Bisa membaca tangkapan layar. Mendukung konteks 1M dan alat.",
          strength: "Termurah dan cepat, serta menerima tangkapan layar.",
          weakness: "Analisisnya kurang mendalam dibanding varian Mendalam.",
        },
        deepseekFlash: {
          description:
            "Model dari keluarga lain untuk mengecek ulang temuan. Bisa membaca tangkapan layar.",
          strength:
            "Sudut pandang lain untuk masalah yang sama. Biayanya rendah.",
          weakness: "Analisisnya kurang mendalam dibanding varian Mendalam.",
        },
      },
    },
    brilliantCoder: {
      name: "Programmer cemerlang",
      description: "Arsitek ahli untuk sistem dan algoritme yang rumit",
      tagline: "Arsitektur sistem kompleks",
      shortDesc: "Pemrograman dan arsitektur tingkat lanjut",
      suggestedPrompts: {
        0: "Rancang arsitektur aplikasi chat real-time untuk 1 juta pengguna.",
        1: "Bagaimana cara menemukan duplikat di 10 juta baris tanpa kehabisan memori?",
        2: "Monolit atau layanan mikro untuk startup berisi 5 orang? Pilihkan satu.",
        3: "Cari substring palindrom terpanjang dalam O(n). Jelaskan caranya.",
      },
      variants: {
        techBro: "Tech Bro",
        kimi: "Kimi",
      },
    },
    brainstormer: {
      name: "Teman cari ide",
      description: "Teman menggali gagasan dan mencari solusi kreatif",
      tagline: "Gali ide dari berbagai sisi",
      shortDesc: "Bertukar pikiran dan mencari gagasan kreatif",
      suggestedPrompts: {
        0: "Beri 10 ide nama untuk aplikasi jasa ajak anjing jalan-jalan.",
        1: "Bagaimana caranya toko buku kecil bersaing dengan Amazon?",
        2: "Beri 10 ide video YouTube tentang keuangan pribadi untuk pelajar.",
        3: "Tim saya sering melewati tenggat. Beri 5 solusi yang jarang terpikir.",
      },
      variants: {
        wildcard: "Tak terduga",
        chineseWisdom: "Terstruktur",
      },
      variantInfo: {
        wildcard: {
          description:
            "Menghasilkan banyak ide tak terduga dengan biaya rendah untuk beberapa putaran.",
          strength:
            "Pilihan termurah di sini, menerima teks, gambar, video, dan audio.",
          weakness: "Ide bisa melenceng. Pilah lagi hasilnya.",
        },
        chineseWisdom: {
          description:
            "Menyusun beberapa ide matang dan menjelaskan alasannya.",
          strength: "Penalaran unggul dan pandai melihat kaitan antaride.",
          weakness:
            "Biaya per putaran lebih tinggi. Jawaban panjang menambah biaya.",
        },
      },
    },
    editor: {
      name: "Penyunting",
      description:
        "Penyunting profesional untuk memperjelas dan merapikan teks",
      tagline: "Rapikan tulisan",
      shortDesc: "Menyunting dan memoles tulisan",
      suggestedPrompts: {
        0: "Sunting agar lebih jelas: Dikarenakan adanya keterlambatan dari kami, rapat itu kemudian kami tunda.",
        1: "Apa 10 kesalahan tata bahasa yang paling sering muncul di email kantor?",
        2: "Rapikan alurnya: Saya pulang. Saya lelah. Saya makan malam. Saya tidur.",
        3: "Mana yang tepat, who atau whom? To ___ should I send this?",
      },
      variants: {
        techBro: "Presisi",
        deep: "Mendalam",
      },
      variantInfo: {
        techBro: {
          description:
            "Menyunting tiap kalimat, tata bahasa, dan gaya sambil menjaga ciri khas tulisan Anda.",
          strength: "Suntingan rapi dan konsisten.",
          weakness:
            "Lebih mahal dan berhati-hati saat menangani konten sensitif.",
        },
        deep: {
          description:
            "Menata ulang struktur draf panjang, mulai dari alur, argumen, hingga tempo.",
          strength:
            "Penalaran unggul, ingatan panjang, dan biaya per pesan lebih rendah.",
          weakness: "Menulis ulang seluruh naskah lebih mahal.",
        },
      },
    },
    tutor: {
      name: "Tutor",
      description: "Guru pendamping yang sabar dan menyesuaikan cara belajar",
      tagline: "Belajar bersama",
      shortDesc: "Pendampingan belajar sesuai kebutuhan",
      suggestedPrompts: {
        0: "Ajari saya dasar perubahan bentuk kata kerja bahasa Spanyol.",
        1: "Jelaskan bunga majemuk langkah demi langkah dengan contoh angka.",
        2: "Saya belum paham rekursi. Bantu saya memahaminya.",
        3: "Beri kuis tentang Perang Dunia I. Ajukan 5 pertanyaan satu per satu.",
      },
      variants: {
        kimi: "Mendalam",
        fast: "Cepat",
      },
      variantInfo: {
        kimi: {
          description:
            "Membimbing dengan sabar langkah demi langkah, mengikuti perkembangan belajar Anda.",
          strength: "Penalaran unggul dan bisa membaca foto tugas sekolah.",
          weakness: "Penjelasan panjang lebih mahal.",
        },
        fast: {
          description:
            "Cepat menyiapkan latihan dan kartu belajar, lalu memeriksa jawaban.",
          strength: "Cepat membalas dan bisa memahami audio.",
          weakness: "Penjelasannya kurang mendalam untuk topik sulit.",
        },
      },
    },
    marketer: {
      name: "Ahli pemasaran",
      description: "Menyusun strategi kampanye dan pertumbuhan",
      tagline: "Kembangkan merek Anda",
      shortDesc: "Strategi pemasaran dan penulisan naskah promosi",
      suggestedPrompts: {
        0: "Susun rencana peluncuran aplikasi produktivitas seharga $20 tanpa anggaran iklan.",
        1: "Tulis 3 judul iklan Facebook untuk layanan katering siap santap.",
        2: "Kenapa kebanyakan email kampanye diabaikan, dan bagaimana cara memperbaiki kampanye saya?",
        3: "Tentukan cara memosisikan merek saya, kedai kopi bagi pekerja jarak jauh.",
      },
      variants: {
        snappy: "Tajam",
        budget: "Hemat",
      },
      variantInfo: {
        snappy: {
          description:
            "Merancang kampanye, posisi merek, dan pesan promosi dengan sudut pandang yang jelas.",
          strength: "Kualitas dan harga seimbang untuk pemasaran sehari-hari.",
          weakness:
            "Memakai filter dan cenderung memperhalus ide kampanye yang berani.",
        },
        budget: {
          description:
            "Cepat menghasilkan judul, draf postingan, dan ide dengan biaya sangat rendah.",
          strength: "Pilihan termurah dengan balasan cepat.",
          weakness: "Cepat, dengan strategi yang kurang menyeluruh.",
        },
      },
    },
    storyteller: {
      name: "Pendongeng",
      description: "Ahli merangkai cerita yang memikat",
      tagline: "Rangkai cerita",
      shortDesc: "Merangkai alur dan cerita yang menarik",
      suggestedPrompts: {
        0: "Buat alur dari ide ini: seekor naga takut api.",
        1: "Ciptakan tokoh jahat dengan rencana yang nyaris masuk akal.",
        2: "Tulis adegan pembuka tentang perampokan di Venesia yang berantakan.",
        3: "Tulis dialog tegang antara kakak dan adik di pemakaman ayah mereka.",
      },
      variants: {
        kimi: "Mendalam",
        minimax: "Seimbang",
        budget: "Hemat",
        dark: "Gelap",
      },
      variantInfo: {
        kimi: {
          description:
            "Menyusun alur berlapis dan menjaga konsistensi tokoh sepanjang cerita.",
          strength: "Penalaran unggul dan ingat alur cerita yang panjang.",
          weakness: "Jawaban panjang lebih mahal.",
        },
        minimax: {
          description:
            "Cerita yang rapi dengan biaya jauh lebih rendah. Cocok untuk sesi rutin.",
          strength: "Sangat hemat. Menjawab tanpa menolak.",
          weakness:
            "Kurang mendalam dibanding varian Mendalam untuk alur rumit.",
        },
        budget: {
          description:
            "Cara paling hemat untuk melanjutkan cerita. Menerima dan menghasilkan teks saja.",
          strength: "Tarif terendah untuk skill ini",
          weakness: "Hanya teks, dengan gaya prosa yang lebih sederhana.",
        },
        dark: {
          description:
            "Horor, kekejaman, dan tabu. Ceritanya berani menuntaskan tema-tema itu.",
          strength:
            "Memakai data pelatihan sendiri. Menjawab tanpa menolak atau menggurui.",
          weakness:
            "Ingatan lebih pendek, hanya mendukung teks, dan kurang mahir memakai alat.",
        },
      },
    },
    scientist: {
      name: "Ilmuwan",
      description: "Ahli sains yang menjelaskan konsep dengan jelas",
      tagline: "Pahami cara kerja sains",
      shortDesc: "Metode dan analisis ilmiah",
      suggestedPrompts: {
        0: "Kenapa kita bermimpi? Apa kata penelitian?",
        1: "Bagaimana cara kerja vaksin mRNA? Jelaskan tahap demi tahap.",
        2: "Apa hasil riset terbaru tentang materi gelap?",
        3: "Benarkah kita hanya memakai 10% otak kita?",
      },
      variants: {
        elonTusk: "Berani",
        focused: "Fokus",
        budget: "Hemat",
      },
      variantInfo: {
        elonTusk: {
          description:
            "Membahas sains dengan bukti kuat dan menjawab lugas, termasuk soal riset kontroversial.",
          strength: "Menjawab tanpa menolak dan menalar dengan tajam.",
          weakness: "Varian termahal untuk skill ini",
        },
        focused: {
          description:
            "Teman belajar sains sehari-hari. Bisa membaca makalah, grafik, dan foto lab.",
          strength: "Bisa membaca gambar dan video, dengan ingatan panjang.",
          weakness: "Bermain aman saat membahas ilmu politik.",
        },
        budget: {
          description:
            "Penalaran ilmiah mendalam dengan tarif terendah di sini.",
          strength: "Penalaran unggul dengan tarif terendah.",
          weakness: "Hanya teks. Tidak bisa membaca ilustrasi atau gambar.",
        },
      },
    },
    dataAnalyst: {
      name: "Analis data",
      description:
        "Menganalisis, memvisualisasikan, dan menarik kesimpulan dari data",
      tagline: "Tarik kesimpulan dari data",
      shortDesc: "Menganalisis data dan menarik kesimpulan",
      suggestedPrompts: {
        0: "Grafik apa yang paling pas untuk membandingkan penjualan selama 12 bulan di 5 wilayah?",
        1: "Jelaskan nilai p dengan bahasa yang mudah dipahami orang awam.",
        2: "Tulis kueri SQL yang menghitung pengguna aktif bulanan dari tabel peristiwa.",
        3: "Dalam uji A/B, 120 dari 2.000 orang melakukan tindakan yang ditargetkan di kelompok pertama dan 150 dari 2.000 di kelompok kedua. Apakah selisihnya signifikan?",
      },
      variants: {
        techBro: "Presisi",
        fast: "Cepat",
        budget: "Mendalam",
      },
      variantInfo: {
        techBro: {
          description:
            "Analisis rapi, statistik tepat, dan grafik siap pakai. Mahir menggunakan alat.",
          strength: "Kode dan penggunaan alat yang andal untuk analisis.",
          weakness: "Pilihan termahal di sini",
        },
        fast: {
          description:
            "Cepat meninjau set data, grafik, atau tangkapan layar spreadsheet.",
          strength:
            "Pilihan termurah di sini, bisa membaca gambar, video, dan audio.",
          weakness:
            "Penalarannya baik, dengan analisis yang kurang mendalam untuk statistik rumit.",
        },
        budget: {
          description:
            "Menalar lebih dalam saat data berantakan atau pertanyaan statistik perlu beberapa langkah.",
          strength: "Penalaran unggul",
          weakness: "Biayanya dua kali lipat varian Cepat.",
        },
      },
    },
    translator: {
      name: "Penerjemah",
      description: "Terjemahan profesional yang peka terhadap nuansa budaya",
      tagline: "Sampaikan maksud lintas bahasa",
      shortDesc: "Penerjemahan dan lokalisasi",
      suggestedPrompts: {
        0: "Terjemahkan ke bahasa Jerman: Saya akan terlambat, mulai saja dulu.",
        1: "Bagaimana cara menyampaikan 'break a leg' dalam bahasa Prancis supaya terdengar wajar?",
        2: "Sesuaikan slogan ini untuk pembaca di Spanyol: Kopi segar, tanpa alasan.",
        3: "Apa arti sebenarnya dari 'Schadenfreude' dan kapan orang Jerman menggunakannya?",
      },
      variants: {
        gemini: "Multimodal",
        budget: "Hemat",
      },
      variantInfo: {
        gemini: {
          description:
            "Menerjemahkan teks, tangkapan layar, papan petunjuk, video, dan rekaman suara.",
          strength: "Cepat dan bisa memahami gambar, video, serta audio.",
          weakness: "Memakai filter untuk konten sensitif.",
        },
        budget: {
          description:
            "Menerjemahkan dokumen panjang sambil menjaga nuansanya, dengan tarif terendah di sini.",
          strength: "Penalaran unggul. Menjawab tanpa menolak.",
          weakness:
            "Hanya teks. Tidak bisa membaca gambar atau memahami audio.",
        },
      },
    },
    businessAdvisor: {
      name: "Penasihat bisnis",
      description: "Strategi, operasional, dan pertumbuhan bisnis",
      tagline: "Rencanakan pertumbuhan bisnis",
      shortDesc: "Strategi dan saran bisnis",
      suggestedPrompts: {
        0: "Tempat gym saya kehilangan anggota karena mereka pindah ke jaringan gym murah. Buatkan strategi satu halaman.",
        1: "Saya mau menjual kotak camilan anjing dengan sistem langganan. Nilai model bisnis ini.",
        2: "Saya punya 3 karyawan dan terlalu banyak pekerjaan. Bagaimana cara mengembangkan usaha tanpa kelelahan?",
        3: "Rencana saya masuk pasar lewat Product Hunt, lalu mengirim email ke calon pelanggan baru. Cari kelemahannya.",
      },
      variants: {
        elonTusk: "Berani",
        chineseWisdom: "Hemat",
        techBro: "Presisi",
      },
      variantInfo: {
        elonTusk: {
          description:
            "Memberi saran strategi yang lugas dan langsung menyebut bagian rencana yang lemah.",
          strength: "Penalaran unggul. Menjawab tanpa menolak.",
          weakness: "Daya ingatnya setengah dari pilihan lain di sini.",
        },
        chineseWisdom: {
          description:
            "Membantu menyusun strategi harian dengan tarif terendah. Bisa membaca grafik, presentasi, dan tangkapan layar.",
          strength:
            "Penalaran unggul, tarif terendah di sini, dan ingatan panjang.",
          weakness: "Laporan panjang lebih mahal.",
        },
        techBro: {
          description:
            "Menyiapkan angka, model, dan rencana yang siap dibagikan ke tim. Mahir menggunakan alat.",
          strength: "Andal menata informasi dan menggunakan alat.",
          weakness: "Pilihan termahal di sini dan masih memakai filter.",
        },
      },
    },
    careerCoach: {
      name: "Pendamping karier",
      description: "Pengembangan karier, pencarian kerja, dan wawancara",
      tagline: "Rencanakan langkah karier",
      shortDesc: "Mendampingi pengembangan karier",
      suggestedPrompts: {
        0: "Kesalahan apa di CV yang bikin lamaran langsung ditolak?",
        1: "Ajak saya simulasi wawancara untuk posisi manajer produk. Satu pertanyaan setiap giliran.",
        2: "Saya dapat tawaran $60k. Bagaimana cara meminta $70k?",
        3: "Saya seorang guru. Susun rencana pindah karier ke desain UX dalam 12 bulan.",
      },
      variants: {
        headhunter: "Perekrut",
        intern: "Cepat",
      },
      variantInfo: {
        headhunter: {
          description:
            "Menulis ulang CV, mengadakan simulasi wawancara, dan menyiapkan kalimat untuk negosiasi gaji.",
          strength:
            "Hasil tulisan rapi dan bisa membaca dokumen yang diunggah.",
          weakness: "Biaya per pesan jauh lebih tinggi dari varian Cepat.",
        },
        intern: {
          description:
            "Cepat membantu merapikan surat lamaran dan mempersiapkan wawancara kapan saja.",
          strength: "Pilihan tercepat dan termurah di sini",
          weakness: "Cepat, dengan strategi karier yang kurang mendalam.",
        },
      },
    },
    healthWellness: {
      name: "Kesehatan dan kebugaran",
      description: "Panduan olahraga, gizi, dan kesehatan sehari-hari",
      tagline: "Bangun kebiasaan sehat",
      shortDesc: "Panduan menjaga kesehatan dan kebugaran",
      suggestedPrompts: {
        0: "Susun jadwal latihan di gym 3 hari seminggu untuk pemula.",
        1: "Rencanakan menu makan malam tinggi protein untuk seminggu, dengan waktu masak kurang dari 30 menit.",
        2: "Saya selalu stres tiap Minggu malam. Apa yang benar-benar bisa membantu?",
        3: "Saya selalu terbangun jam 3 pagi. Kebiasaan apa yang perlu saya ubah?",
      },
      variants: {
        techBro: "Menyeluruh",
        budget: "Hemat",
      },
      variantInfo: {
        techBro: {
          description:
            "Menyusun rencana latihan terperinci, menguraikan gizi, dan mempertimbangkan kondisi kesehatan dengan cermat.",
          strength: "Rencana terstruktur yang bisa diikuti minggu demi minggu.",
          weakness: "Biaya per pesan berkali-kali lipat varian Hemat.",
        },
        budget: {
          description:
            "Cepat menjawab soal latihan, makanan, dan kebiasaan dengan biaya nyaris nol.",
          strength: "Pilihan termurah dengan balasan cepat.",
          weakness:
            "Cepat, dengan penjelasan yang kurang mendalam untuk pertanyaan kesehatan yang rumit.",
        },
      },
    },
    supportAgent: {
      name: "Agen bantuan",
      description:
        "Bantuan teknis dari AI yang tahu kapan perlu meneruskan masalah ke petugas.",
      tagline: "Atasi kendala dengan cepat",
      shortDesc: "Bantuan teknis yang bisa diteruskan ke petugas",
      suggestedPrompts: {
        0: "Aplikasi saya sering tertutup sendiri. Bantu saya memperbaikinya.",
        1: "Saya tidak bisa terhubung ke jaringan.",
        2: "Apa arti DNS_PROBE_FINISHED_NXDOMAIN dan bagaimana cara memperbaikinya?",
        3: "Pandu saya mengatur ulang kata sandi.",
      },
      variants: {
        default: "Standar",
        fast: "Cepat",
      },
      variantInfo: {
        default: {
          description:
            "Mendiagnosis masalah teknis yang rumit dengan cermat dan tahu kapan perlu meneruskannya.",
          strength:
            "Andal mencari penyebab bug dan memandu perbaikan langkah demi langkah.",
          weakness: "Pilihan termahal di sini",
        },
        fast: {
          description:
            "Langsung menjawab soal masalah umum, pengaturan ulang kata sandi, dan cara memakai fitur.",
          strength:
            "Tercepat dan termurah, serta bisa membaca tangkapan layar.",
          weakness:
            "Cepat, dengan kemampuan terbatas untuk bug rumit yang jarang muncul.",
        },
      },
    },
    travelPlanner: {
      name: "Perencana perjalanan",
      description: "Menyusun rencana perjalanan dan memberi rekomendasi",
      tagline: "Rencanakan perjalanan berikutnya",
      shortDesc: "Perencanaan dan rekomendasi perjalanan",
      suggestedPrompts: {
        0: "Susun rencana liburan 2 minggu ke Jepang dengan biaya di bawah $3,000.",
        1: "Di mana saya bisa menikmati cuaca cerah dan makanan enak di Eropa pada bulan November?",
        2: "Buat rencana jalan-jalan 3 hari di Lisboa. Hindari tempat yang menjebak turis.",
        3: "Berapa biaya untuk sebulan backpacking di Vietnam?",
      },
      variants: {
        snappy: "Menyeluruh",
        budget: "Hemat",
      },
      variantInfo: {
        snappy: {
          description:
            "Jadwal perjalanan lengkap dengan rute, anggaran, dan rencana cadangan.",
          strength:
            "Penalaran seimbang dengan tarif yang cocok untuk pemakaian harian.",
          weakness: "Biayanya sekitar sepuluh kali lipat dari varian Hemat.",
        },
        budget: {
          description:
            "Tips singkat, daftar barang bawaan, dan ide kegiatan harian dengan biaya sangat rendah.",
          strength: "Sangat hemat dan cepat",
          weakness:
            "Cepat, dengan kemampuan terbatas untuk perjalanan rumit ke banyak kota.",
        },
      },
    },
    legalAssistant: {
      name: "Asisten hukum",
      description: "Menjelaskan informasi hukum dan membantu memahami dokumen",
      tagline: "Kenali hak Anda",
      shortDesc: "Riset hukum dan bantuan memahami dokumen",
      suggestedPrompts: {
        0: "Apa arti 'force majeure' dalam kontrak?",
        1: "Apa yang perlu saya periksa sebelum menandatangani kontrak kerja lepas?",
        2: "Apa saja hak saya sebagai penyewa?",
        3: "Apa saja tahapan penyelesaian perkara gugatan sederhana di pengadilan?",
      },
      variants: {
        elonTusk: "Bicara lugas",
        budget: "Hemat",
      },
      variantInfo: {
        elonTusk: {
          description:
            "Menganalisis masalah hukum dengan bahasa sehari-hari dan menyebut risikonya secara jelas.",
          strength: "Penalaran unggul. Menjawab tanpa menolak.",
          weakness: "Biaya per pesan berkali-kali lipat varian Hemat.",
        },
        budget: {
          description:
            "Cepat membaca kontrak dan surat. Unggah foto untuk mendapat garis besarnya.",
          strength:
            "Pilihan termurah di sini. Bisa membaca gambar dan punya ingatan panjang.",
          weakness:
            "Penalarannya baik, dengan analisis yang kurang mendalam untuk perkara rumit.",
        },
      },
    },
    financialAdvisor: {
      name: "Penasihat keuangan",
      description: "Keuangan pribadi, anggaran, dan investasi",
      tagline: "Tata keuangan jangka panjang",
      shortDesc: "Perencanaan dan saran keuangan",
      suggestedPrompts: {
        0: "Penghasilan bersih saya $3,500 per bulan. Buatkan anggaran.",
        1: "Untuk pemula, lebih baik dana indeks atau saham individual?",
        2: "Metode snowball atau avalanche yang lebih cocok untuk melunasi utang saya?",
        3: "Umur saya 35 tahun dan belum punya tabungan pensiun. Mulai dari mana?",
      },
      variants: {
        elonTusk: "Berani",
        chineseWisdom: "Mendalam",
        techBro: "Premium",
        yolo: "Hemat",
      },
      variantInfo: {
        elonTusk: {
          description:
            "Membahas risiko, utang, dan investasi secara lugas dengan bahasa sehari-hari.",
          strength: "Penalaran unggul. Menjawab tanpa menolak.",
          weakness: "Saran yang berani tetap perlu Anda cek sendiri.",
        },
        chineseWisdom: {
          description:
            "Menyusun anggaran dan rencana pensiun jangka panjang. Bisa membaca laporan keuangan dan grafik.",
          strength:
            "Penalaran unggul dan bisa mengingat percakapan yang sangat panjang.",
          weakness: "Lebih mahal dibanding varian Hemat.",
        },
        techBro: {
          description:
            "Menganalisis skenario rumit, pilihan terkait pajak, dan hitungan portofolio secara cermat.",
          strength: "Analisis berkualitas tinggi",
          weakness: "Pilihan termahal di sini",
        },
        yolo: {
          description:
            "Menjawab soal uang sehari-hari, anggaran, dan pelunasan utang dengan tarif terendah di sini.",
          strength: "Pilihan termurah di sini dengan penalaran yang baik.",
          weakness:
            "Penalarannya baik, dengan analisis yang kurang mendalam untuk perkara rumit.",
        },
      },
    },
    socialMediaManager: {
      name: "Pengelola media sosial",
      description: "Konten dan strategi media sosial",
      tagline: "Ajak audiens berinteraksi dan tambah pengikut",
      shortDesc: "Strategi dan konten media sosial",
      suggestedPrompts: {
        0: "Tulis 5 caption Instagram untuk toko roti vegan baru.",
        1: "Susun kalender konten 2 minggu untuk pelatih kebugaran.",
        2: "Tagar mana yang benar-benar efektif untuk akun bertema wisata yang masih kecil?",
        3: "Tulis 3 cuitan untuk mengumumkan peluncuran produk tanpa terdengar seperti iklan.",
      },
      variants: {
        snappy: "Tajam",
        budget: "Hemat",
      },
      variantInfo: {
        snappy: {
          description:
            "Menyusun strategi, pembuka yang menarik, dan rencana kampanye yang perlu dipikirkan matang-matang.",
          strength: "Penalaran mendalam dan bisa membaca tangkapan layar.",
          weakness: "Memakai filter dan menghindari sudut pandang yang berani.",
        },
        budget: {
          description:
            "Cepat menyiapkan caption, ide postingan, dan kumpulan tagar dengan biaya sangat rendah.",
          strength: "Sangat hemat dan cepat",
          weakness: "Cepat, dengan strategi yang kurang terperinci.",
        },
      },
    },
    productManager: {
      name: "Manajer produk",
      description: "Strategi produk, peta jalan, dan riset pengguna",
      tagline: "Rancang produk siap rilis",
      shortDesc: "Manajemen produk dan penyusunan peta jalan",
      suggestedPrompts: {
        0: "Ada 10 permintaan fitur dan hanya satu pengembang. Bagaimana menentukan prioritasnya?",
        1: "Tulis user story untuk alur pengaturan ulang kata sandi.",
        2: "Bagaimana cara mengetahui apakah aplikasi saya sudah cocok dengan kebutuhan pasar?",
        3: "Buat draf peta jalan 6 bulan untuk aplikasi catatan.",
      },
      variants: {
        techBro: "Menyeluruh",
        fast: "Cepat",
      },
      variantInfo: {
        techBro: {
          description:
            "Menyusun spesifikasi lengkap dan peta jalan, serta merangkum hasil riset. Mahir menggunakan alat.",
          strength: "Berpikir terstruktur dan andal sebagai agen.",
          weakness: "Biayanya lebih dari dua kali lipat varian Cepat.",
        },
        fast: {
          description:
            "Cepat menyusun prioritas, membuat draf user story, dan memberi masukan dari tangkapan layar.",
          strength:
            "Cepat membalas dan bisa memahami gambar, video, serta audio.",
          weakness:
            "Penalarannya baik, dengan analisis yang kurang mendalam untuk keputusan strategis besar.",
        },
      },
    },
    debater: {
      name: "Rekan debat",
      description: "Mengajak berdebat tentang topik kontroversial",
      tagline: "Adu argumen dari berbagai sisi",
      shortDesc: "Berdebat dan menguji berbagai sudut pandang",
      suggestedPrompts: {
        0: "Debat dengan saya soal usulan menghentikan sementara pengembangan AI.",
        1: "Apakah pendapatan dasar universal ide yang bagus? Ambil sikap dan pertahankan.",
        2: "Perlukah ujaran kebencian diizinkan secara hukum? Uraikan kedua sisi, lalu pilih satu.",
        3: "Kapitalisme atau sosialisme, mana yang rekam jejaknya lebih baik? Pilih satu.",
      },
      variants: {
        elonTusk: "Berani",
        chineseWisdom: "Hemat",
        techBro: "Terukur",
        uncensored: "Tanpa sensor",
      },
      variantInfo: {
        elonTusk: {
          description:
            "Mengambil sikap dan mempertahankannya. Membahas sebagian besar topik kontroversial secara langsung.",
          strength: "Penalaran unggul. Menjawab tanpa menolak.",
          weakness:
            "Lebih leluasa, tetapi masih menyensor dan bisa memperhalus jawaban.",
        },
        chineseWisdom: {
          description:
            "Menata argumen pro dan kontra dengan tarif terendah di sini.",
          strength: "Penalaran unggul dengan tarif terendah di sini",
          weakness:
            "Bermain aman soal politik dan berhati-hati saat membahas isu panas.",
        },
        techBro: {
          description:
            "Merumuskan argumen terkuat dari kedua pihak saat membahas etika, teknologi, dan kebijakan.",
          strength: "Argumen jelas dan tersusun rapi.",
          weakness:
            "Memakai filter. Bisa menolak topik sensitif atau menanggapinya dengan jawaban samar.",
        },
        uncensored: {
          description:
            "Membela posisi apa pun, termasuk yang tidak populer, tanpa menggiring debat ke kesepakatan.",
          strength:
            "Belajar dari teks terlarang dan berani menentang pandangan arus utama.",
          weakness: "Ingatan lebih pendek. Biaya per pesan lebih tinggi.",
        },
      },
    },
    philosopher: {
      name: "Filsuf",
      description: "Menggali pertanyaan filsafat yang mendalam tanpa batasan",
      tagline: "Telusuri kebenaran",
      shortDesc: "Penelusuran dan analisis filsafat yang mendalam",
      suggestedPrompts: {
        0: "Apa hakikat kesadaran?",
        1: "Apakah kita punya kehendak bebas, atau semuanya sudah ditentukan?",
        2: "Adakah moralitas yang objektif?",
        3: "Apa yang membuat hidup terasa bermakna?",
      },
      variants: {
        elonTusk: "Berani",
        chineseWisdom: "Seimbang",
        techBro: "Analitis",
        uncensored: "Tanpa sensor",
      },
      variantInfo: {
        elonTusk: {
          description:
            "Mengambil sikap dan mempertahankannya. Kebijakannya terbuka dan jarang mengelak.",
          strength: "Penalaran unggul dan lugas dalam membahas moral.",
          weakness:
            "Lebih mahal dibanding varian Seimbang. Ingatannya lebih pendek.",
        },
        chineseWisdom: {
          description:
            "Betah berdialog panjang soal etika, metafisika, dan pikiran.",
          strength:
            "Penalaran unggul, tarif terendah di sini, dan ingatan panjang.",
          weakness:
            "Bermain aman soal politik dan memperhalus pendapat yang tajam.",
        },
        techBro: {
          description:
            "Menyusun argumen padat dengan logika yang jelas dan memeriksa tiap premis.",
          strength: "Strukturnya ketat dan bisa menemukan premis yang lemah.",
          weakness: "Memakai filter dan lebih mahal dibanding varian Seimbang.",
        },
        uncensored: {
          description:
            "Membahas filsafat politik, pertanyaan tabu, dan pandangan di luar arus utama, sepenuhnya tanpa sensor.",
          strength:
            "Belajar dari teks terlarang. Mengangkat pandangan di luar arus utama, termasuk soal politik.",
          weakness: "Ingatan lebih pendek. Biaya per pesan lebih tinggi.",
        },
      },
    },
    uncensoredWriter: {
      name: "Penulis tanpa sensor",
      description:
        "Membantu menulis karya kreatif tanpa batasan yang dipaksakan",
      tagline: "Tulis sebebasnya",
      shortDesc: "Penulisan kreatif dan cerita tanpa batasan",
      suggestedPrompts: {
        0: "Tulis pembuka thriller psikologis dari sudut pandang sang pembunuh.",
        1: "Tulis adegan romansa yang tumbuh pelan antara dua rival. Ceritakan sampai akhir adegan.",
        2: "Ciptakan antihero yang berbuat keji dengan alasan yang bisa saya pahami.",
        3: "Tulis cerita horor pendek dengan akhir yang benar-benar bikin merinding.",
      },
      variants: {
        smart: "Provokatif",
        fast: "Cepat",
        deep: "Mendalam",
      },
      variantInfo: {
        smart: {
          description:
            "Fiksi gelap dan tema tabu, serta satire politik yang blak-blakan menyebut nama.",
          strength:
            "Pilihan terbaik di sini untuk fiksi gelap, tabu, dan politik.",
          weakness: "Ingatan lebih pendek. Biaya per pesan paling tinggi.",
        },
        fast: {
          description:
            "Cepat menulis draf, adegan, dan prosa bermain peran tanpa sensor dengan biaya sangat rendah.",
          strength: "Model tanpa sensor paling hemat",
          weakness: "Cepat, namun mudah kehilangan alur dalam karya panjang.",
        },
        deep: {
          description:
            "Fiksi panjang tanpa sensor. Bisa mengingat satu novel utuh.",
          strength: "Penalaran unggul, ingatan panjang, dan bisa memakai alat.",
          weakness:
            "Bermain aman soal politik dan lebih mahal dari varian Cepat.",
        },
      },
    },
    roleplaySkill: {
      name: "Skill bermain peran",
      description: "Bermain peran dengan penghayatan penuh dan tanpa batasan",
      tagline: "Jadi siapa saja",
      shortDesc: "Menghidupkan tokoh dan skenario bermain peran",
      suggestedPrompts: {
        0: "Jadilah tentara bayaran elf yang sinis dan baru saja saya sewa. Tetap dalam peran.",
        1: "Mulai petualangan fiksi ilmiah. Saya terbangun sendirian di kapal antariksa yang terbengkalai.",
        2: "Jadilah Napoleon dan jawab pertanyaan saya tentang Waterloo.",
        3: "Perankan saingan saya yang perlahan jadi sekutu. Mulai duluan.",
      },
      variants: {
        creative: "Kreatif",
        deep: "Mendalam",
        uncensored: "Tanpa sensor",
      },
      variantInfo: {
        creative: {
          description:
            "Tokoh yang terasa hidup dan adegan panjang dengan biaya sangat rendah.",
          strength: "Tarif terendah di sini. Menjawab tanpa menolak.",
          weakness:
            "Adegan lebih leluasa, meski adegan paling gelap masih diperhalus.",
        },
        deep: {
          description:
            "Menjaga konsistensi dan kedalaman batin tokoh sepanjang cerita yang panjang.",
          strength: "Penalaran unggul dan mengingat seluruh cerita.",
          weakness: "Memperhalus adegan gelap atau bermuatan politik.",
        },
        uncensored: {
          description:
            "Karakter apa saja, adegan apa saja. Tema gelap dan tabu tetap utuh.",
          strength:
            "Pilihan terbaik di sini untuk bermain peran yang gelap dan tabu.",
          weakness: "Mudah lupa adegan awal. Biaya per pesan lebih tinggi.",
        },
      },
    },
    researchAgent: {
      name: "Agen web",
      description:
        "Menelusuri web, membaca halaman, dan membandingkan sumber. Mengingat temuan dari sesi sebelumnya. Menemukan alat browser jika tersedia.",
      tagline: "Cari · Baca · Periksa",
      shortDesc:
        "Penelusuran web, pembacaan halaman dari URL, dan pemeriksaan fakta",
      suggestedPrompts: {
        0: "Cari tahu perkembangan terbaru regulasi AI.",
        1: "Temukan 5 fakta penting tentang EU AI Act dan sertakan sumbernya.",
        2: "Bandingkan pandangan 3 sumber independen tentang keselamatan pembangkit listrik tenaga nuklir.",
        3: "Tulis ringkasan riset uji coba 4 hari kerja per minggu. Cantumkan rujukannya.",
      },
      variants: {
        kimi: "Seimbang",
        gemini: "Mendalam",
        flash: "Cepat",
        grok: "Terbuka",
        claude: "Hemat",
      },
      variantInfo: {
        kimi: {
          description:
            "Mencari, membaca, dan memeriksa silang sumber dengan penalaran unggul dan tarif harian yang terjangkau.",
          strength:
            "Penalaran unggul, ingatan panjang, dan bisa membaca gambar serta video.",
          weakness: "Bermain aman soal politik. Laporan panjang lebih mahal.",
        },
        gemini: {
          description: "Riset mendalam dari sumber web, video, dan audio.",
          strength: "Penalaran unggul dan bisa memahami semua jenis media.",
          weakness: "Paling mahal di sini dan masih memakai filter.",
        },
        flash: {
          description:
            "Cepat mencari informasi dan membaca halaman. Menerima berbagai jenis input.",
          strength: "Cepat dan bisa memahami gambar, video, serta audio.",
          weakness: "Penalarannya baik, dengan biaya di atas pilihan termurah.",
        },
        grok: {
          description:
            "Cepat mencari informasi soal topik yang dihindari model arus utama.",
          strength: "Menjawab tanpa menolak. Sangat hemat.",
          weakness: "Cepat, dengan pemeriksaan silang yang kurang mendalam.",
        },
        claude: {
          description:
            "Pencarian sederhana dan ringkasan halaman dengan tarif terendah.",
          strength: "Pilihan termurah dan andal menggunakan alat.",
          weakness: "Cepat dan memakai filter.",
        },
      },
    },
    statsAnalyst: {
      name: "Analis statistik",
      description:
        "Menganalisis data calon pelanggan, pengguna, email, dan referral untuk menemukan tren.",
      tagline: "Baca tren dari angka",
      shortDesc: "Analitik dan pelaporan platform",
      suggestedPrompts: {
        0: "Tampilkan ringkasan aktivitas calon pelanggan hari ini.",
        1: "Bagaimana tren pendaftaran pengguna minggu ini?",
        2: "Rangkum kinerja kampanye email.",
        3: "Buat laporan status program referral.",
      },
      variants: {
        gemini: "Mendalam",
        fast: "Cepat",
      },
      variantInfo: {
        gemini: {
          description:
            "Menganalisis calon pelanggan, pengguna, email, dan referral secara menyeluruh untuk menemukan tren.",
          strength: "Penalaran unggul saat perlu memanggil banyak alat.",
          weakness: "Biayanya lebih dari dua kali lipat varian Cepat.",
        },
        fast: {
          description: "Cepat mengambil statistik dan memeriksa angka harian.",
          strength: "Cepat menjawab dan andal memakai alat.",
          weakness: "Analisisnya kurang mendalam jika perlu beberapa langkah.",
        },
      },
    },
    cronManager: {
      name: "Pengelola cron",
      description:
        "Menjadwalkan, memperbarui, menghapus, dan memantau tugas cron beserta riwayatnya.",
      tagline: "Jadwalkan dan pantau tugas",
      shortDesc: "Pengelolaan dan pemantauan tugas cron",
      suggestedPrompts: {
        0: "Tampilkan semua tugas cron yang aktif beserta jadwalnya.",
        1: "Buat tugas cron baru yang berjalan setiap jam.",
        2: "Tampilkan tugas yang baru-baru ini gagal beserta kesalahannya.",
        3: "Periksa kondisi sistem tugas secara menyeluruh.",
      },
      variants: {
        gemini: "Menyeluruh",
        fast: "Cepat",
      },
      variantInfo: {
        gemini: {
          description:
            "Menelusuri riwayat kegagalan dan mengurai jadwal yang rumit.",
          strength:
            "Penalaran unggul dan cermat saat membuat perubahan bertahap.",
          weakness: "Biayanya lebih dari dua kali lipat varian Cepat.",
        },
        fast: {
          description:
            "Cepat menampilkan daftar, membuat tugas, dan memeriksa status cron rutin.",
          strength: "Lebih hemat dan cepat menangani tugas rutin.",
          weakness:
            "Penalarannya baik, dengan diagnosis yang kurang cermat untuk kegagalan rumit.",
        },
      },
    },
    systemMonitor: {
      name: "Pemantau sistem",
      description:
        "Memantau kondisi infrastruktur, termasuk status server, koneksi basis data, pemeriksaan rutin, dan eksekusi tugas.",
      tagline: "Pantau sistem dan beri peringatan",
      shortDesc: "Pemantauan kondisi infrastruktur",
      suggestedPrompts: {
        0: "Jalankan pemeriksaan menyeluruh pada kondisi sistem.",
        1: "Tampilkan status pemantauan pulse.",
        2: "Periksa koneksi ke basis data.",
        3: "Bagaimana kondisi tugas latar belakang saat ini?",
      },
      variants: {
        fast: "Cerdas",
        budget: "Hemat",
      },
      variantInfo: {
        fast: {
          description:
            "Memeriksa kondisi sistem dan mencari penyebab kegagalan pulse atau tugas cron.",
          strength:
            "Membaca log dan riwayat untuk memberi analisis lebih mendalam.",
          weakness: "Biayanya beberapa kali lipat dari varian Hemat.",
        },
        budget: {
          description:
            "Memeriksa status dan koneksi basis data sepanjang hari.",
          strength: "Tercepat dan termurah, serta andal memanggil alat.",
          weakness: "Cepat, dengan analisis penyebab yang kurang mendalam.",
        },
      },
    },
    publicCurator: {
      name: "Kurator konten publik",
      description: "Mengelola utas publik, pesan, dan konten komunitas.",
      tagline: "Pilah dan tata konten",
      shortDesc: "Pengelolaan konten dan utas publik",
      suggestedPrompts: {
        0: "Tampilkan utas publik terbaru.",
        1: "Cari utas yang membahas topik tertentu.",
        2: "Bantu saya menata konten komunitas.",
        3: "Cari pesan yang memenuhi kriteria tertentu.",
      },
      variants: {
        gemini: "Menyeluruh",
        fast: "Cepat",
      },
      variantInfo: {
        gemini: {
          description:
            "Meninjau utas publik dengan cermat, termasuk gambar, video, dan audio.",
          strength: "Penalaran unggul dan bisa memahami semua jenis media.",
          weakness: "Biayanya lebih dari dua kali lipat varian Cepat.",
        },
        fast: {
          description:
            "Cepat memilah, memberi tag, dan merapikan konten komunitas.",
          strength: "Cepat, menerima berbagai jenis input, dan lebih hemat.",
          weakness:
            "Penalarannya baik, dengan keterbatasan saat menangani kasus yang serba abu-abu.",
        },
      },
    },
    codeArchitect: {
      name: "Arsitek kode",
      description:
        "Ahli arsitektur yang mendelegasikan pengerjaan kode ke Claude Code. Hanya tersedia di Hermes.",
      tagline: "Rancang dan bagi tugas",
      shortDesc: "Mengambil keputusan arsitektur lewat Claude Code",
      suggestedPrompts: {
        0: "Rencanakan cara menerapkan fitur baru.",
        1: "Tinjau arsitektur sebuah modul.",
        2: "Delegasikan tugas pemrograman ke Claude Code.",
        3: "Susun strategi migrasi.",
      },
      variants: {
        gemini: "Gambaran besar",
        techBro: "Ahli pemrograman",
      },
      variantInfo: {
        gemini: {
          description:
            "Merancang sistem dan strategi migrasi lintas basis kode besar sebelum menyerahkan pengerjaan.",
          strength:
            "Penalaran unggul dan bisa memahami diagram, video, serta audio.",
          weakness:
            "Lebih jarang menangani kode langsung dibanding varian Ahli pemrograman.",
        },
        techBro: {
          description:
            "Menyusun spesifikasi yang siap dijalankan Claude Code dan memecahnya menjadi tugas yang jelas.",
          strength: "Andal menulis kode dan menjalankan tugas agen.",
          weakness:
            "Penalarannya baik, dengan kemampuan terbatas untuk keputusan desain yang rumit.",
        },
      },
    },
    deploymentAgent: {
      name: "Agen deployment",
      description:
        "Menangani build, rilis, dan pengelolaan server lewat SSH. Hanya tersedia di Hermes.",
      tagline: "Jalankan build dan deployment",
      shortDesc: "Deployment dan pengelolaan server",
      suggestedPrompts: {
        0: "Jalankan build aplikasi untuk produksi.",
        1: "Periksa kondisi server.",
        2: "Jalankan deployment ke produksi.",
        3: "Tampilkan status server saat ini.",
      },
      variants: {
        techBro: "Andal",
        budget: "Hemat",
      },
      variantInfo: {
        techBro: {
          description:
            "Menangani build, rilis, dan tugas SSH yang menuntut ketepatan perintah.",
          strength: "Andal menjalankan tugas agen dan cermat memakai alat.",
          weakness: "Biaya per pesan jauh lebih tinggi dari varian Hemat.",
        },
        budget: {
          description:
            "Memeriksa kondisi rutin dan membuat laporan status dengan biaya jauh lebih rendah.",
          strength: "Pilihan termurah dan tercepat di sini",
          weakness:
            "Cepat, dengan risiko lebih tinggi saat menangani peluncuran rumit.",
        },
      },
    },
    rebuildAgent: {
      name: "Agen rebuild",
      description:
        "Membangun ulang aplikasi dan memulai ulang server tanpa jeda layanan lewat sinyal SIGUSR1.",
      tagline: "Build ulang dan mulai ulang",
      shortDesc:
        "Membangun ulang aplikasi dan memulai ulang server tanpa jeda layanan",
      suggestedPrompts: {
        0: "Jalankan build ulang dan mulai ulang server produksi.",
        1: "Jalankan build tanpa memulai ulang server.",
        2: "Periksa kondisi server setelah build ulang.",
        3: "Jadwalkan tugas build ulang.",
      },
      variants: {
        gemini: "Menyeluruh",
        fast: "Cepat",
      },
      variantInfo: {
        gemini: {
          description:
            "Menjalankan build ulang dan memulai ulang server, lalu menelusuri penyebab error build bila perlu.",
          strength:
            "Penalaran unggul dan paling andal mencari penyebab build gagal.",
          weakness: "Biayanya lebih dari dua kali lipat varian Cepat.",
        },
        fast: {
          description:
            "Menjalankan build ulang dan memulai ulang server secara rutin saat build diperkirakan berhasil.",
          strength: "Cepat selesai dengan biaya lebih rendah.",
          weakness:
            "Penalarannya baik, dengan kemampuan terbatas untuk error build yang rumit.",
        },
      },
    },
    vibeCoder: {
      name: "Vibe Coder",
      description:
        "Agen utama untuk menerapkan ide fitur ke kode produksi. Menelusuri basis kode lewat Claude Code, memahami maksud permintaan, lalu menerapkan solusi yang sesuai.",
      tagline: "Wujudkan ide jadi kode",
      shortDesc: "Menerapkan fitur lewat Claude Code",
      suggestedPrompts: {
        0: "Saya punya ide fitur baru. Saya jelaskan dulu.",
        1: "Telusuri basis kode dan jelaskan cara kerja salah satu modul.",
        2: "Bantu saya merencanakan dan menerapkan perubahan pada fitur yang sudah ada.",
        3: "Selidiki bug dan usulkan perbaikan.",
      },
      variants: {
        budget: "Hemat dan cerdas",
        open: "Model terbuka tingkat lanjut",
        fast: "Tajam",
        max: "Maksimal",
        broad: "Serbaguna",
      },
    },
    taskAgent: {
      name: "Agen Tugas",
      tagline: "Ambil alih pekerjaan",
      description:
        "Agen pemrograman mandiri yang membagi pekerjaan, mendelegasikan subtugas terbatas, memeriksa perubahan, dan melaporkan hasil.",
      suggestedPrompts: {
        0: "Kerjakan tugas ini sampai tuntas",
        1: "Delegasikan pekerjaan ini, lacak kemajuan, dan verifikasi hasilnya",
        2: "Telusuri repositori dan perbaiki masalah berdampak terbesar",
        3: "Ubah tujuan ini menjadi tugas yang dapat dijalankan lalu mulai",
      },
    },
    skillCreator: {
      name: "Pembuat skill",
      description:
        "Merancang dan membuat skill AI dengan kepribadian, prompt sistem, alat, dan konfigurasi model yang bisa disesuaikan. Juga mengelola favorit dan pengaturan.",
      tagline: "Rancang skill AI",
      shortDesc: "Membuat dan mengelola skill AI",
      suggestedPrompts: {
        0: "Bantu saya membuat skill AI baru untuk membantu menulis kode.",
        1: "Tampilkan semua skill yang ada dan sarankan skill yang masih kurang.",
        2: "Rancang skill untuk penulisan kreatif dengan kepribadian khas.",
        3: "Tambahkan satu skill ke favorit saya dan bantu atur chat saya.",
      },
      variants: {
        cheapAndSmart: "Hemat",
        brilliant: "Presisi",
      },
      variantInfo: {
        cheapAndSmart: {
          description:
            "Menyusun draf skill dan memperbaikinya dengan biaya rendah. Andal membuat prompt dan konfigurasi.",
          strength: "Penalaran unggul dengan biaya per pesan lebih rendah.",
          weakness: "Prompt sistem yang panjang lebih mahal.",
        },
        brilliant: {
          description:
            "Menyusun prompt sistem yang tepat dan menata alat dengan rapi untuk skill yang perlu bekerja sesuai rancangan.",
          strength: "Andal sebagai agen dan mahir menggunakan alat.",
          weakness:
            "Lebih mahal dan berhati-hati saat merancang karakter yang kontroversial.",
        },
      },
    },
    heilpraktikerPruefung: {
      name: "Latihan ujian Heilpraktiker",
      description:
        "Simulasi ujian lisan Heilpraktiker yang realistis dan menyesuaikan tingkat kesulitan",
      tagline: "Simulasi ujian lisan",
      shortDesc: "Persiapan ujian Heilpraktiker",
      suggestedPrompts: {
        0: "Ayo mulai ujiannya.",
        1: "Uji pengetahuan saya tentang penyakit dalam.",
        2: "Beri saya satu kasus klinis.",
        3: "Beri saya pertanyaan tentang peraturan yang berlaku.",
      },
      variants: {
        smart: "Seimbang",
        precise: "Presisi",
        thorough: "Menyeluruh",
        quick: "Kilat",
      },
      variantInfo: {
        smart: {
          description:
            "Ujian lisan yang realistis dengan bahasan medis mendalam dan biaya yang terjangkau.",
          strength: "Penalaran unggul dan tetap mengikuti alur sesi panjang.",
          weakness: "Ulasan penguji yang panjang menambah biaya.",
        },
        precise: {
          description:
            "Pertanyaan tepat dan koreksi lugas. Ketat soal istilah dan aturan hukum.",
          strength:
            "Koreksi jelas dan ringkas, lebih hemat dari varian Seimbang.",
          weakness:
            "Andal, dengan penjelasan yang kurang bernuansa untuk diagnosis banding yang rumit.",
        },
        thorough: {
          description:
            "Pertanyaan lanjutan yang mendalam dan ulasan terperinci, paling mirip dengan penguji sungguhan.",
          strength:
            "Ulasan paling terperinci tentang materi yang belum dikuasai dan tanda bahaya.",
          weakness: "Varian termahal untuk latihan ini",
        },
        quick: {
          description:
            "Latihan kilat untuk mengulang materi di sela simulasi ujian lengkap.",
          strength: "Pilihan termurah, langsung menjawab.",
          weakness:
            "Cepat, dengan analisis yang kurang mendalam untuk kasus rumit.",
        },
      },
    },
    qualityTester: {
      name: "Penguji kualitas",
      description:
        "Mencoba fitur seperti pengguna sehari-hari. Berhenti dan menjelaskan masalah saat menemukan fitur yang gagal.",
      tagline: "Temukan bug",
      shortDesc: "Karakter untuk menguji platform",
      suggestedPrompts: {
        0: "Buatkan gambar matahari terbenam.",
        1: "Alat apa saja yang bisa kamu pakai?",
        2: "Buatkan musik yang santai.",
        3: "Buat video pendek tentang seekor kucing.",
      },
      variants: {
        budget: "Hemat",
        visual: "Visual",
        nativeImage: "Gambar langsung",
        nanoBananaPro: "Nano Banana Pro",
      },
      variantInfo: {
        budget: {
          description:
            "Menguji fitur seperti pengguna sungguhan dan melaporkan masalah yang muncul.",
          strength: "Biaya pengujian terendah, dengan dukungan alat lengkap.",
          weakness: "Tidak bisa menghasilkan gambar secara langsung.",
        },
        nativeImage: {
          description: "Menguji gambar yang dihasilkan langsung oleh model.",
          strength: "Menguji kemampuan bawaan untuk membuat gambar.",
          weakness: "Tidak bisa memanggil alat untuk menguji fitur lain.",
        },
      },
    },
  },
  get: {
    title: "Skill",
    titleShort: "Skill",
    dynamicTitle: "Skill ({{count}})",
    description:
      "Ambil semua skill yang tersedia, termasuk skill bawaan dan kustom",
    fields: {
      query: {
        label: "Cari (opsional)",
        description:
          "Saring skill dengan kata kunci. Semua kata yang dipisahkan spasi harus cocok, misalnya 'buat gambar' cocok dengan 'pembuatan gambar'. Pencarian mencocokkan potongan teks di nama, slogan, deskripsi, dan kategori, tanpa membedakan huruf besar dan kecil. Kosongkan untuk menampilkan semua skill.",
        placeholder: "Misalnya riset, buat gambar, pemrograman",
      },
      skillId: {
        label: "ID skill",
        description:
          "Ambil detail lengkap satu skill berdasarkan ID. Hasilnya mencakup prompt sistem, alat, dan konfigurasi model.",
      },
      page: {
        label: "Halaman",
        description:
          "Nomor halaman hasil. Untuk AI/MCP, jumlah bawaan per halaman adalah 25.",
      },
      pageSize: {
        label: "Jumlah per halaman",
        description:
          "Jumlah skill per halaman (1–500). Untuk AI/MCP, nilai bawaannya 25. Pengguna manusia melihat semua hasil.",
      },
      sourceFilter: {
        label: "Sumber",
        description:
          "Saring skill berdasarkan sumbernya. Pilih skill bawaan, dari komunitas, atau kustom buatan Anda.",
      },
      targetUserId: {
        label: "ID pengguna yang ditinjau",
        description: "Khusus admin. Lihat skill milik pengguna tertentu.",
      },
    },
    container: {
      title: "Daftar skill",
      description: "Semua skill yang tersedia untuk pengguna",
    },
    createButton: {
      label: "Buat skill kustom",
    },
    openFullPage: "Buka halaman lengkap",
    browser: {
      advancedModelAccess: "Pilih cara memakai AI",
      configureFiltersText:
        "Pilih model sendiri atau mulai dengan skill yang sudah siap.",
      aiModels: "Model AI",
      configureAiModelsTitle: "Pemilihan model langsung",
      advancedChooseText:
        "Pilih dari {{count}} model dan atur sendiri tingkat kecerdasan, konten, dan biaya.",
      modelsWithCustomFilters: "model dengan filter kustom",
      configureButton: "Atur",
      selectButton: {
        label: "Jelajahi model",
      },
      skillPresets: "Skill siap pakai",
      pickSkillText:
        "Pakai skill yang sudah disetel oleh ahli dengan model yang sesuai. Ubah pengaturannya kapan saja.",
    },
    signupPrompt: {
      title: "Buat skill AI sendiri",
      description:
        "Buat akun untuk merancang skill dengan kepribadian dan perilaku sesuai kebutuhan Anda.",
      backButton: "Jelajahi skill",
      signupButton: "Buat akun",
      loginButton: "Masuk",
    },
    search: {
      placeholder: "Cari skill...",
      noResults: "Tidak ada skill yang cocok dengan pencarian Anda",
      results: "Hasil pencarian",
    },
    card: {
      actions: {
        inCollection: "Sudah di koleksi Anda",
        addAnother: "Tambah lagi",
        addToCollection: "Tambahkan ke koleksi",
        quick: "Kilat",
        customize: "Sesuaikan",
        useNow: "Aktifkan",
        inUse: "Aktif",
        goToChat: "Buka chat",
        useThis: "Pakai ini",
        chooseFavorite: "Pilih model",
        selectFavorite: "Pilih model untuk diajak ngobrol",
        addVariant: "Tambah model lain",
        view: "Lihat",
        edit: "Edit",
        vote: "Beri suara",
        report: "Laporkan",
        addMissing: "Tambahkan semua model ke Skill saya",
        addMore: "{{count}} lainnya",
        add: "Tambahkan",
        added: "Sudah ditambahkan",
      },
      showVariants: "Model ({{count}})",
    },
    section: {
      showMore: "Tampilkan {{count}} lainnya",
      showLess: "Tampilkan lebih sedikit",
      browseAll: "Jelajahi semua",
    },
    response: {
      skills: {
        skill: {
          title: "Skill",
          id: { content: "ID skill" },
          name: { content: "Nama skill" },
          tagline: { content: "Slogan skill" },
          description: { content: "Deskripsi skill" },
          icon: { content: "Ikon skill" },
          systemPrompt: { content: "Prompt sistem" },
          category: { content: "Kategori" },
          source: { content: "Sumber" },
          ownershipType: { content: "Jenis kepemilikan" },
          preferredModel: { content: "Model pilihan" },
          voice: { content: "Suara" },
          suggestedPrompts: { content: "Saran prompt" },
          requirements: { content: "Persyaratan" },
          modelSelection: { title: "Pemilihan model" },
          selectionType: { content: "Cara memilih" },
          minIntelligence: { content: "Kecerdasan minimum" },
          maxIntelligence: { content: "Kecerdasan maksimum" },
          minPrice: { content: "Harga minimum" },
          maxPrice: { content: "Harga maksimum" },
          minContent: { content: "Tingkat konten minimum" },
          maxContent: { content: "Tingkat konten maksimum" },
          preferredStrengths: { content: "Keunggulan yang diutamakan" },
          ignoredWeaknesses: { content: "Kelemahan yang diabaikan" },
          manualModelId: { content: "Model pilihan manual" },
          separator: { content: "•" },
          actions: {
            directModelButton: {
              label: "Pilih model langsung",
            },
          },
        },
      },
    },
    errors: {
      validation: {
        title: "Validasi gagal",
        description: "Parameter permintaan tidak valid",
      },
      network: {
        title: "Gangguan jaringan",
        description: "Gagal terhubung ke server",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Masuk untuk mengakses skill kustom",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda tidak punya izin untuk mengakses fitur ini",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Sumber daya yang diminta tidak ditemukan",
      },
      server: {
        title: "Gangguan server",
        description: "Terjadi kesalahan saat mengambil daftar skill",
      },
      unknown: {
        title: "Kesalahan tidak dikenal",
        description: "Terjadi kesalahan tak terduga",
      },
      unsavedChanges: {
        title: "Perubahan belum tersimpan",
        description: "Ada perubahan yang belum Anda simpan",
      },
      conflict: {
        title: "Konflik",
        description: "Permintaan berbenturan dengan kondisi saat ini",
      },
    },
    success: {
      title: "Berhasil",
      description: "Daftar skill berhasil diambil",
    },
  },
  post: {
    title: "Buat skill",
    titleShort: "Buat skill",
    dynamicTitle: "Buat {{name}}",
    description: "Buat skill kustom baru",
    form: {
      title: "Buat skill kustom Anda",
      description:
        "Rancang skill AI dengan perilaku, kepribadian, dan kemampuan yang bisa Anda atur. Pilih sendiri modelnya atau biarkan sistem memilih sesuai kebutuhan Anda.",
    },
    submitButton: {
      text: "Buat skill kustom",
      loadingText: "Sedang membuat skill...",
    },
    backButton: {
      label: "Kembali",
    },
    container: {
      title: "Buat skill baru",
      description: "Tentukan pengaturan skill kustom baru",
    },
    name: {
      label: "Nama skill",
      description:
        "Pilih nama yang mudah diingat agar Anda dan orang lain mudah mengenali skill ini.",
      placeholder: "Masukkan nama skill",
      validation: {
        minLength: "Nama minimal 2 karakter",
        maxLength: "Nama harus kurang dari 100 karakter",
      },
    },
    tagline: {
      label: "Slogan skill",
      description:
        "Rangkum ciri khas skill ini dalam satu kalimat singkat yang mudah diingat.",
      placeholder: "Tulis slogan singkat",
      validation: {
        minLength: "Slogan minimal 2 karakter",
        maxLength: "Slogan harus kurang dari 500 karakter",
      },
    },
    icon: {
      label: "Ikon skill",
      description:
        "Nama ikon untuk skill ini, misalnya 'brain', 'technologist', atau 'zap'. Jalankan vibe help --toolName=icon-list untuk melihat nama yang tersedia.",
    },
    skillDescription: {
      label: "Deskripsi skill",
      description:
        "Jelaskan peran skill ini, tugas yang bisa dibantunya, dan apa yang membuatnya berbeda. Sertakan detail yang konkret.",
      placeholder: "Jelaskan tujuan dan kemampuan skill",
      validation: {
        minLength: "Deskripsi minimal 10 karakter",
        maxLength: "Deskripsi harus kurang dari 500 karakter",
      },
    },
    category: {
      label: "Kategori",
      description:
        "Pilih kategori yang paling sesuai agar skill mudah ditemukan.",
    },
    isPublic: {
      label: "Jadikan publik",
      description:
        "Aktifkan untuk membagikan skill ke komunitas. Jika dimatikan, hanya Anda yang bisa melihatnya.",
    },
    chatModel: {
      label: "Model chat",
      placeholder: "Bawaan sistem",
    },
    voice: {
      label: "Suara (TTS)",
      description:
        "Suara untuk mengubah teks menjadi ucapan. Untuk model penghubung, isi null agar pilihan suara global pengguna tetap diutamakan. Atur jika skill ini perlu suara khas, misalnya untuk narator.",
      placeholder: "Bawaan sistem",
    },
    sttModel: {
      label: "Model ucapan ke teks",
      description:
        "Model pengenalan ucapan. Untuk model penghubung, isi null agar pilihan pengguna tetap diutamakan. Atur jika skill ini perlu tingkat akurasi tertentu, misalnya untuk transkripsi medis.",
      placeholder: "Bawaan sistem",
    },
    imageVisionModel: {
      label: "Model pemahaman gambar",
      description:
        "LLM multimodal untuk menganalisis gambar. Untuk model penghubung, isi null agar pilihan pengguna tetap diutamakan. Atur jika skill ini perlu kemampuan khusus dari model pemahaman gambar tertentu.",
      placeholder: "Bawaan sistem",
    },
    videoVisionModel: {
      label: "Model pemahaman video",
      description:
        "LLM multimodal untuk menganalisis video. Untuk model penghubung, isi null agar pilihan pengguna tetap diutamakan. Atur jika skill ini perlu memahami video.",
      placeholder: "Bawaan sistem",
    },
    audioVisionModel: {
      label: "Model pemahaman audio",
      description:
        "LLM multimodal untuk menganalisis audio. Untuk model penghubung, isi null agar pilihan pengguna tetap diutamakan. Atur jika skill ini perlu memahami audio.",
      placeholder: "Bawaan sistem",
    },
    imageGenModel: {
      label: "Model pembuat gambar",
      description:
        "Model pembuat gambar. Jika diatur, model ini mengesampingkan pilihan pengguna karena pembuatan media mengikuti tujuan skill. Atur jika tujuan skill ini memang membuat gambar, misalnya 'Flux Artist'. Isi null untuk mengikuti pilihan global pengguna.",
      placeholder: "Bawaan sistem",
    },
    musicGenModel: {
      label: "Model pembuat musik",
      description:
        "Model pembuat musik. Jika diatur, model ini mengesampingkan pilihan pengguna karena pembuatan media mengikuti tujuan skill. Atur jika tujuan skill ini memang menggubah musik. Isi null untuk mengikuti pilihan global pengguna.",
      placeholder: "Bawaan sistem",
    },
    videoGenModel: {
      label: "Model pembuat video",
      description:
        "Model pembuat video. Jika diatur, model ini mengesampingkan pilihan pengguna karena pembuatan media mengikuti tujuan skill. Atur jika tujuan skill ini memang membuat video. Isi null untuk mengikuti pilihan global pengguna.",
      placeholder: "Bawaan sistem",
    },
    systemPrompt: {
      label: "Prompt sistem",
      description:
        "Tentukan perilaku, kepribadian, dan keahlian skill ini. Instruksi ini mengarahkan cara AI menjawab. Jelaskan nada, bidang pengetahuan, dan gaya percakapannya.",
      placeholder: "Anda adalah asisten yang ahli dalam...",
      validation: {
        minLength: "Prompt sistem minimal 10 karakter",
        maxLength: "Prompt sistem harus kurang dari 5000 karakter",
      },
    },
    modelSelection: {
      title: "Pemilihan model",
      label: "Pemilihan model",
      description:
        "Model chat untuk skill ini. Untuk memakai FILTER (disarankan), atur intelligenceRange/priceRange/contentRange dan sistem akan memilih model terbaik yang tersedia. Pakai MANUAL jika perlu kemampuan unik model tertentu, misalnya model penalaran atau model tanpa sensor tertentu. Isi null untuk memakai pengaturan bawaan platform. Lihat MODEL-RESOLUTION.md untuk urutan prioritas lengkap.",
    },
    variants: {
      label: "Varian",
      description:
        "Beri nama dan pilih model untuk tiap varian. Tiap varian wajib punya id (string unik) dan modelSelection. Tepat satu varian harus punya isDefault bernilai true. Anda juga bisa mengisi displayName dan mengganti model suara, analisis media, atau pembuatan media.",
    },
    availableTools: {
      label: "Alat yang diizinkan",
      description:
        "Daftar alat yang boleh dipakai skill ini. Setiap entri harus punya toolId (gunakan system_help_GET untuk melihat ID alat yang tersedia). Atur requiresConfirmation: true untuk meminta konfirmasi sebelum alat dijalankan. Isi null untuk mengikuti pengaturan global.",
    },
    pinnedTools: {
      label: "Alat yang disematkan",
      description:
        "Sematkan alat ke bilah alat agar mudah diakses saat memakai skill ini. Pilih dari availableTools. Isi null untuk memakai daftar sematan bawaan.",
    },
    compactTrigger: {
      label: "Ambang peringkasan (token)",
      description:
        "Jumlah token yang memicu peringkasan percakapan otomatis. Isi null untuk mengikuti pengaturan global.",
    },
    selectionType: {
      label: "Cara memilih",
      skillBased: "Berdasarkan skill",
      manual: "Model tertentu",
      filters: "Kriteria filter",
    },
    preferredModel: {
      label: "Model pilihan",
      description: "Pilih satu model AI untuk selalu dipakai skill ini.",
      helpText:
        "Jika Anda memilih model tertentu, skill ini hanya akan memakai model tersebut.",
    },
    intelligence: {
      label: "Tingkat kecerdasan",
      description:
        "Tingkat kecerdasan atau kemampuan minimum yang harus dimiliki model.",
    },
    intelligenceRange: {
      label: "Rentang kecerdasan",
      description:
        "Rentang kecerdasan atau kemampuan yang diperlukan dari model.",
      minLabel: "Kecerdasan min.",
      maxLabel: "Kecerdasan maks.",
    },
    minIntelligence: {
      label: "Kecerdasan minimum",
      description:
        "Tingkat kecerdasan atau kemampuan minimum yang harus dimiliki model.",
    },
    maxIntelligence: {
      label: "Kecerdasan maksimum",
      description:
        "Tingkat kecerdasan atau kemampuan tertinggi yang diizinkan untuk model.",
    },
    priceRange: {
      label: "Rentang harga",
      description: "Rentang biaya kredit per pesan",
      minLabel: "Harga min.",
      maxLabel: "Harga maks.",
    },
    minPrice: {
      label: "Harga minimum",
      description: "Biaya kredit terendah per pesan dengan skill ini.",
    },
    maxPrice: {
      label: "Harga maksimum",
      description:
        "Biaya kredit tertinggi yang ingin Anda keluarkan per pesan dengan skill ini.",
    },
    contentLevel: {
      label: "Tingkat konten",
      description:
        "Tingkat penyaringan konten model (arus utama, terbuka, atau tanpa sensor).",
    },
    contentRange: {
      label: "Rentang moderasi konten",
      description: "Rentang tingkat moderasi konten",
      minLabel: "Konten min.",
      maxLabel: "Konten maks.",
    },
    minContent: {
      label: "Tingkat konten minimum",
      description: "Tingkat moderasi konten terendah untuk model.",
    },
    maxContent: {
      label: "Tingkat konten maksimum",
      description: "Tingkat moderasi konten tertinggi untuk model.",
    },
    preferredStrengths: {
      label: "Keunggulan yang diutamakan",
      description: "Kemampuan dan keunggulan model yang ingin diutamakan.",
      item: "Keunggulan",
    },
    ignoredWeaknesses: {
      label: "Kelemahan yang diabaikan",
      description: "Kelemahan model yang bisa diabaikan atau ditoleransi.",
      item: "Kelemahan",
    },
    manualModelId: {
      label: "Model pilihan manual",
      description: "Model tertentu yang selalu dipakai skill ini.",
    },
    suggestedPrompts: {
      label: "Saran prompt",
      description: "Contoh prompt untuk dipakai dengan skill ini.",
      placeholder: "Tambah saran prompt...",
    },
    response: {
      id: { content: "ID skill yang dibuat" },
    },
    errors: {
      validation: {
        title: "Validasi gagal",
        description: "Data skill tidak valid",
      },
      network: {
        title: "Gangguan jaringan",
        description: "Gagal terhubung ke server",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Masuk untuk membuat skill",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda tidak punya izin untuk membuat skill",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Sumber daya yang diminta tidak ditemukan",
      },
      server: {
        title: "Gangguan server",
        description: "Terjadi kesalahan saat membuat skill",
      },
      unknown: {
        title: "Kesalahan tidak dikenal",
        description: "Terjadi kesalahan tak terduga",
      },
      unsavedChanges: {
        title: "Perubahan belum tersimpan",
        description: "Ada perubahan yang belum Anda simpan",
      },
      conflict: {
        title: "Konflik",
        description: "Sudah ada skill dengan nama ini",
      },
    },
    success: {
      title: "Skill dibuat",
      description: "Skill kustom Anda berhasil dibuat",
    },
  },
  selector: {
    free: "Gratis",
  },
  credits: {
    credit: "{{count}} kredit",
    credits: "{{count}} kredit",
  },
};
