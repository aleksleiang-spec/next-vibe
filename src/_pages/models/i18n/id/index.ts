import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  compareHub: {
    title: "Bandingkan model AI",
    description:
      "Bandingkan model AI populer, open source, dan tanpa sensor berdampingan. Harga asli per pesan, context window, kemampuan, dan level filter.",
  },
  meta: {
    category: "Model AI",
    index: {
      title: "{{count}} model AI teratas & tanpa sensor: harga | {{appName}}",
      description:
        "Bandingkan model chat AI populer, open, dan tanpa sensor plus gambar, video, dan suara di {{appName}}. Harga per pesan, context window, kredit gratis.",
      imageAlt: "Direktori model AI di {{appName}}",
      keywords:
        "model AI, perbandingan LLM, AI tanpa sensor, AI open source, harga AI, {{appName}}",
    },
    model: {
      title: "Chat {{model}} online: harga & API | {{appName}}",
      titleShort: "Chat {{model}} online: harga & API",
      titleMin: "Chat {{model}} online",
      titleUncensored: "Chat {{model}} tanpa sensor online | {{appName}}",
      titleUncensoredShort: "Chat {{model}} tanpa sensor online",
      titleLegacyLab: "{{lab}} {{model}} (kini {{successor}}): chat online",
      titleLegacy: "{{model}} (kini {{successor}}): chat online | {{appName}}",
      titleLegacyShort: "{{model}} (kini {{successor}}): chat online",
      titleLegacyMin: "{{model}}, kini {{successor}}: chat",
      titleLegacyNoSuccessor:
        "{{model}}: harga, context, dan alternatif | {{appName}}",
      titleLegacyNoSuccessorShort: "{{model}}: harga, context, dan alternatif",
      description:
        "Chat dengan {{model}} dari {{lab}} online tanpa instal, atau lewat API: input {{input}}, output {{output}} per 1 juta token, context {{context}}. {{hook}}",
      descriptionFlat:
        "Chat dengan {{model}} dari {{lab}} online tanpa instal, atau lewat API: ~{{credits}} kredit ({{money}}) per pesan, context {{context}}. {{hook}}",
      descriptionUncensored:
        "Chat AI tanpa sensor dengan {{model}} online tanpa instal, atau lewat API: input {{input}}, output {{output}} per 1 juta token, context {{context}}. {{hook}}",
      descriptionUncensoredFlat:
        "Chat AI tanpa sensor dengan {{model}} online tanpa instal, atau lewat API: ~{{credits}} kredit ({{money}}) per pesan, context {{context}}. {{hook}}",
      descriptionLegacy:
        "Pakai {{successor}} (penerus {{lab}} {{model}}) online di {{appName}}: konteks {{context}}, ~{{credits}} kredit/pesan, plus model AI tanpa sensor.",
      descriptionLegacyNamed:
        "Pakai {{successor}} (penerus {{model}}) online di {{appName}}: konteks {{context}}, ~{{credits}} kredit/pesan, plus model AI tanpa sensor.",
      descriptionLegacyNoSuccessor:
        "{{model}} dari {{lab}} adalah model lama. Context {{context}}, ~{{credits}} kredit per pesan. Spesifikasi, harga, dan alternatif terkini.",
      titleUncensoredNamed: "Chat {{model}} online, coba gratis | {{appName}}",
      titleUncensoredNamedShort: "Chat {{model}} online, coba gratis",
      hookGuest: "Kredit gratis, tanpa daftar.",
      hookAccount: "Kredit akun gratis untuk mulai.",
      hookPaid: "Bayar per pesan dengan kredit.",
      hookAdult: "{{hook}} Konfirmasi 18+ sekali saja.",
      descriptionShort:
        "Chat dengan {{model}} online atau lewat API: ~{{credits}} kredit per pesan, context {{context}}. {{hook}}",
      descriptionUncensoredShort:
        "Chat AI tanpa sensor dengan {{model}} online atau lewat API: ~{{credits}} kredit per pesan, context {{context}}. {{hook}}",
      descriptionUncensoredNamed:
        "Chat dengan {{model}} online tanpa instal, atau lewat API: input {{input}}, output {{output}} per 1 juta token, context {{context}}. {{hook}}",
      descriptionUncensoredNamedFlat:
        "Chat dengan {{model}} online tanpa instal, atau lewat API: ~{{credits}} kredit ({{money}}) per pesan, context {{context}}. {{hook}}",
      descriptionUncensoredNamedShort:
        "Chat dengan {{model}} online atau lewat API: ~{{credits}} kredit per pesan, context {{context}}. {{hook}}",
      descriptionLegacyShort:
        "Pakai {{successor}} pengganti {{model}} di {{appName}}: konteks {{context}}, ~{{credits}} kredit/pesan, dan model AI tanpa sensor.",
      descriptionLegacyNoSuccessorShort:
        "{{model}} dari {{lab}} adalah model lama. Context {{context}}, ~{{credits}} kredit per pesan. Lihat alternatif terkini.",
      imageAlt: "{{model}} di {{appName}}",
      keywords:
        "{{model}}, harga {{model}}, API {{model}}, context window {{model}}, AI {{lab}}, {{appName}}",
    },
    media: {
      title: "{{model}} online: {{money}} per {{unit}} | {{appName}}",
      titleShort: "{{model}} online: {{money}} per {{unit}}",
      titleMin: "{{model}} online",
      titleNoPrice: "{{model}}: harga AI {{type}} & cara pakai | {{appName}}",
      titleNoPriceShort: "{{model}}: harga AI {{type}} & cara pakai",
      description:
        "{{model}} dari {{lab}} ({{type}}) online: {{credits}} kredit ({{money}}) per {{unit}}. Input: {{inputs}}. Pakai di browser atau dari chat. {{hook}}",
      descriptionNoPrice:
        "{{model}} dari {{lab}} ({{type}}), tier {{tier}}. Harga asli per pemakaian dalam kredit. Jalankan di tool atau dari chat. Mulai dengan kredit gratis.",
      descriptionShort:
        "{{model}} dari {{lab}} online: {{credits}} kredit ({{money}}) per {{unit}}. Pakai di browser atau dari chat. {{hook}}",
      descriptionMin:
        "{{model}} online: {{credits}} kredit per {{unit}}. Pakai di browser atau dari chat. {{hook}}",
      descriptionNoPriceShort:
        "{{model}} dari {{lab}} ({{type}}). Harga asli per pemakaian dalam kredit, di browser atau dari chat.",
      titleUncensored:
        "{{model}} tanpa sensor online: {{money}}/{{unit}} | {{appName}}",
      titleUncensoredShort: "{{model}} tanpa sensor online: {{money}}/{{unit}}",
      titleUncensoredMin: "{{model}} tanpa sensor online",
      titleUncensoredNamed: "{{model}} online: {{money}}/{{unit}}, coba gratis",
      descriptionUncensored:
        "{{model}} tanpa sensor ({{type}}) dari {{lab}} online: {{money}} ({{credits}} kredit) per {{unit}}. Input: {{inputs}}. Browser atau chat. {{hook}}",
      descriptionUncensoredShort:
        "{{model}} tanpa sensor ({{type}}) online: {{money}} ({{credits}} kredit) per {{unit}}. Pakai di browser atau chat. {{hook}}",
      hookPaid: "Bayar per pemakaian dengan kredit.",
      imageAlt: "{{model}} di {{appName}}",
      keywords:
        "{{model}}, harga {{model}}, AI {{lab}}, model AI {{type}}, {{appName}}",
    },
    compare: {
      title: "{{a}} vs {{b}}: harga & context | {{appName}}",
      titleShort: "{{a}} vs {{b}}: harga & context",
      titleMin: "{{a}} vs {{b}}",
      description:
        "{{a}} ({{tierA}}) vs {{b}} ({{tierB}}): ~{{moneyA}} vs ~{{moneyB}} per pesan, context {{contextA}} vs {{contextB}}. Kapan memilih yang mana, fakta berdampingan.",
      descriptionMedium:
        "{{a}} ({{tierA}}) vs {{b}} ({{tierB}}): ~{{moneyA}} vs ~{{moneyB}}/pesan, context {{contextA}} vs {{contextB}}. Bandingkan di {{appName}}.",
      descriptionShort:
        "{{a}} ({{tierA}}) vs {{b}} ({{tierB}}): ~{{moneyA}} vs ~{{moneyB}} per pesan, context {{contextA}} vs {{contextB}}.",
      imageAlt: "{{a}} vs {{b}} di {{appName}}",
      keywords:
        "{{a}} vs {{b}}, {{a}}, {{b}}, perbandingan model AI, {{appName}}",
    },
  },
  tiers: {
    mainstream: {
      name: "Populer",
      line: "Model dari lab besar dengan filter keamanan mereka sendiri. Paling cocok untuk kerja, kode, dan riset.",
    },
    open: {
      name: "Open",
      line: "Model open-weight dengan filter lebih ringan. Mau membahas lebih banyak, lebih jarang menolak.",
    },
    uncensored: {
      name: "Tanpa sensor",
      line: "Model untuk percakapan yang lebih bebas batasnya dan karya kreatif.",
    },
  },
  modality: {
    text: "Teks",
    image: "Gambar",
    audio: "Audio",
    video: "Video",
  },
  facts: {
    heading: "Faktanya",
    type: "Jenis model",
    lab: "Dibuat oleh",
    tier: "Tier konten",
    intelligence: "Kecerdasan",
    price: "Perkiraan harga per pesan",
    priceValue: "~{{credits}} kredit ({{money}})",
    priceFree: "Gratis",
    referenceTurn:
      "Pesan acuan dengan {{input}} token input dan {{output}} token output.",
    referenceImageTurn:
      "Pesan acuan dengan {{input}} token input, {{output}} token output teks, dan satu gambar yang dihasilkan.",
    priceProvider: "Tarif untuk {{provider}}.",
    conditionalPrice: "Harga bersyarat per 1 juta token",
    tierAt: "Mulai {{tokens}} token input: {{rates}}.",
    tierUtc: "{{start}} sampai {{end}} UTC: {{rates}}.",
    tierInput: "input {{price}}",
    tierOutput: "output {{price}}",
    tierRead: "baca cache {{price}}",
    tierWrite: "tulis cache {{price}}",
    tierHour: "tulis satu jam {{price}}",
    cacheReadSentence:
      "Input dari cache seharga {{price}} per satu juta token.",
    cacheWrite1hPrice: "Tulis cache satu jam per 1 juta token",
    cacheWrite1hSentence:
      "Tulis cache satu jam seharga {{price}} per satu juta token.",
    cacheWriteSentence: "Tulis cache seharga {{price}} per satu juta token.",
    cacheReadPrice: "Input dari cache per 1 juta token",
    cacheWritePrice: "Tulis cache per 1 juta token",
    imageOutputPrice: "Output gambar per 1 juta token",
    perMillionCredits: "{{credits}} kredit",
    priceFootnote:
      "Biaya bergantung pada pemakaian dan penyedia. Perkiraan mata uang memakai tarif paket kredit sekali beli, {{value}} per kredit.",
    context: "Context window",
    contextValue: "{{tokens}} token",
    contextHint: "≈ {{pages}} halaman teks sekaligus",
    inputs: "Modalitas input",
    outputs: "Modalitas output",
    providers: "Dilayani lewat",
    tools: "Pemakaian tool",
    toolsYes: "Ya: pencarian, memori, kode, dan lainnya",
    toolsNo: "Tidak: chat biasa",
    status: "Status",
    statusCurrent: "Terkini",
    statusLegacy: "Lama",
    tokenPrice: "Harga per 1 juta token",
    tokenPriceValue: "input {{input}}, output {{output}}",
    tokenPriceHint: "{{inputCredits}} / {{outputCredits}} kredit",
    parameters: "Ukuran",
    parametersValue: "{{count}}B parameter",
    strengths: "Dikenal untuk",
    uncensoredKind: "Jenis tanpa sensor",
    apiId: "ID model API",
    apiIdHint:
      "API yang kompatibel dengan OpenAI dan Anthropic. Perlu akun berbayar: langganan apa pun.",
    apiIdLegacy: "Sudah tidak ada di API. Pakai {{successor}}.",
    apiIdLegacyNoSuccessor: "Sudah tidak ada di API.",
    notListed: "Tidak tercantum",
    notUncensored: "Difilter",
    fixedPrice: "Harga tetap per pesan.",
    notPublished: "Tidak dipublikasikan",
    apiIdUnsupported: "Model ini di luar API chat teks.",
  },
  strengths: {
    coding: "Kode",
    reasoning: "Penalaran",
    analysis: "Analisis",
    creative: "Penulisan kreatif",
    roleplay: "Roleplay",
    roleplayDark: "Fiksi gelap",
    fast: "Kecepatan",
    vision: "Penglihatan",
    imageGen: "Pembuatan gambar",
  },
  uncensoredKind: {
    ownWorldview: {
      name: "Pandangan sendiri",
      line: "Dilatih dengan buku dan dokumen yang dilarang di internet arus utama, dengan pandangan politik yang berlawanan dengan arus utama.",
    },
    abliterated: {
      name: "Abliterated",
      line: "Bobot model dasar diubah untuk mengurangi penolakan.",
    },
    fineTuned: {
      name: "Fine-tuned",
      line: "Model yang sudah ada di-fine-tune agar jawabannya lebih bebas.",
    },
    unlisted: {
      name: "Metode tidak disebutkan",
      line: "Model ini ada di tier tanpa sensor. Metode pelatihan atau filternya tidak disebutkan.",
    },
  },
  units: {
    image: "gambar",
    audio: "lagu",
    video: "klip {{seconds}} dtk",
    videoClip: "klip",
    tts: "{{chars}} karakter",
    stt: "{{seconds}} dtk audio",
  },
  bestFor: {
    heading: "Paling cocok untuk apa {{model}}",
    good: "Pakai untuk",
    skip: "Hindari untuk",
    items: {
      coding: "Menulis, meninjau, dan memperbaiki kode",
      reasoning: "Penalaran bertahap: matematika, logika, perencanaan",
      analysis: "Riset dan analisis materi panjang",
      creative: "Penulisan kreatif dan brainstorming",
      roleplay: "Roleplay dan fiksi interaktif",
      roleplayDark: "Fiksi gelap dan tabu",
      fast: "Jawaban cepat saat kecepatan penting",
      vision: "Membaca screenshot, foto, dan hasil pindaian",
      videoInput: "Memahami video",
      audioInput: "Mendengarkan audio",
      imageGen: "Membuat gambar di chat",
      longContext: "Seluruh buku atau codebase dalam satu prompt",
      budget: "Pekerjaan volume besar dengan anggaran kecil",
      tools: "Kerja agen dengan tool: pencarian, memori, kode",
      uncensored: "Pertanyaan yang ditolak model populer",
      ownWorldview: "Pandangan politik yang berlawanan dengan arus utama",
    },
    skipItems: {
      noTools: "Alur kerja agen: tidak ada pemanggilan tool",
      noImages: "Tugas yang butuh input gambar",
      pricey: "Pekerjaan massal dengan {{credits}} kredit per pesan acuan",
      smallContext:
        "Dokumen sangat panjang: context berhenti di {{tokens}} token",
      filtered:
        "Topik yang difilter {{lab}}: pakai model tanpa sensor untuk itu",
      legacy: "Proyek baru: {{successor}} menggantikannya",
      legacyNoSuccessor: "Proyek baru: ini model lama",
      coding: "Pekerjaan yang berat di kode",
      analysis: "Analisis mendalam",
      reasoning: "Penalaran kompleks",
      creative: "Penulisan kreatif",
      roleplay: "Roleplay karakter",
    },
    media: {
      image: "Membuat gambar",
      video: "Membuat klip video",
      audio: "Membuat musik",
      tts: "Mengubah teks tertulis menjadi suara",
      stt: "Mentranskripsi rekaman suara",
      otherOutputs: "Tugas yang butuh output selain {{outputs}}",
    },
    picks: {
      claudeOpus:
        "Andalan Anthropic untuk kerja berat: codebase besar, analisis cermat, tulisan yang butuh pertimbangan. Biaya per pesannya lebih tinggi, jadi pakai saat kualitas sepadan.",
      claudeSonnet:
        "Claude untuk sehari-hari. Kuat di kode, analisis, dan tulisan, dan lebih murah dari Opus, jadi sanggup menangani kerja harian tanpa menguras kredit.",
      claudeHaiku:
        "Claude yang cepat dan murah untuk jawaban singkat, ringkasan, dan kode sederhana. Bisa membaca screenshot juga.",
      gptSol:
        "Pakai Sol untuk coding harian, analisis dokumen, dan tugas yang butuh tool. Menerima teks dan gambar.",
      gptLuna:
        "Model OpenAI yang cepat dan murah untuk chat sehari-hari dan pencarian singkat.",
      geminiArgon:
        "Tier teratas Google yang membaca teks, gambar, video, dan audio. Kuat di penalaran dan kode lintas media.",
      geminiFlash:
        "Gemini cepat yang tetap membaca gambar, video, dan audio. Hemat untuk analisis dan kode yang perlu cepat.",
      grok: "Model unggulan xAI dengan filter lebih ringan dibanding lab besar lain. Penalaran dan kode kuat, lebih jarang menolak.",
      deepseekPro:
        "Model penalaran besar DeepSeek. Kode dan analisis kelas atas dengan biaya jauh di bawah model unggulan tertutup.",
      deepseekFlash:
        "Salah satu model andal termurah di sini. Kode dan analisis cepat, membaca gambar, dibuat untuk volume besar.",
      glm: "Model open dari Z.AI untuk kode dan penalaran. Jawaban cerdas dengan harga hemat.",
      kimi: "Model unggulan Moonshot: penalaran, kode, dan penulisan kreatif, serta bisa membaca gambar dan video.",
      qwenMax:
        "Qwen unggulan Alibaba. Penalaran, kode, dan analisis, serta bisa membaca gambar dan video.",
      mistralLarge:
        "Model unggulan Mistral dari Prancis. Kode dan analisis yang solid, dan bisa membaca gambar.",
      metaWonder:
        "Model teratas Meta. Membaca teks, gambar, video, dan audio, kuat di penalaran, kode, dan karya kreatif.",
      uncensoredLm:
        "Model tanpa sensor dengan pandangan sendiri. Dilatih dengan buku dan dokumen yang dilarang di internet arus utama, jadi siap-siap dengan pandangan politik yang tidak akan Anda dapat dari lab besar.",
      glmUncensored:
        "GLM 5.3 abliterated untuk penalaran, coding, dan analisis. Mendukung pemanggilan tool.",
      glmFlashUncensored:
        "GLM 5.3 Flash abliterated untuk jawaban cepat dan prompt dengan gambar.",
      deepseekFlashUncensored:
        "DeepSeek V4.1 Flash abliterated untuk kode, analisis, dan fiksi. Menerima gambar.",
      veniceUncensored:
        "Model chat Venice hasil fine-tune untuk penulisan kreatif dan roleplay.",
    },
  },
  related: {
    heading: "Model serupa",
    intro:
      "Lab yang sama, tier yang sama, pilihan lebih murah. Masing-masing punya halaman sendiri.",
    reasons: {
      uncensored: "Versi tanpa sensor",
      original: "Model asli",
      cheaper: "Lebih murah, tier sama",
      sameLab: "Juga dari {{lab}}",
      sameTier: "Tier sama",
      sameType: "Jenis sama",
    },
    perMessage: "~{{credits}} kredit per pesan",
    perUse: "{{credits}} kredit per {{unit}}",
  },
  plans: {
    heading: "Biaya {{model}} di setiap langganan",
    intro:
      "Satu pesan acuan di {{model}} sekitar {{credits}} kredit ({{money}}). Ini yang Anda dapat dari tiap langganan dalam sebulan.",
    mediaIntro:
      "Dengan {{model}}, satu {{unit}} seharga {{credits}} kredit ({{money}}). Ini yang Anda dapat dari tiap langganan dalam sebulan.",
    messages: "Pesan per bulan",
    uses: "Pemakaian per bulan",
    colPlan: "Langganan",
    colPrice: "Harga per bulan",
    colCredits: "Kredit per bulan",
    guest: "Tamu, tanpa daftar",
    account: "Akun gratis",
    free: "Gratis",
    about: "sekitar {{count}}",
    underOne: "kurang dari 1",
    footnote:
      "Prompt panjang, file, dan pemanggilan tool memakai lebih banyak kredit per pesan. Kredit yang sama berlaku di semua model.",
    mediaFootnote:
      "Opsi durasi, ukuran, atau kualitas mengubah biaya per pemakaian. Kredit yang sama berlaku di semua model.",
  },
  nearest: {
    heading: "{{model}} vs alternatif terdekat",
    intro:
      "Harga, context, dan tier berdampingan. Buka perbandingan langsung untuk rincian lengkap.",
    colModel: "Model",
    colPrice: "Harga per pesan",
    colCompare: "Perbandingan",
    thisModel: "Halaman ini",
  },
  faq: {
    heading: "{{model}}: tanya jawab",
    price: {
      q: "Berapa biaya {{model}}?",
      aTokens:
        "Sekitar {{credits}} kredit ({{money}}) untuk satu pesan acuan lewat {{provider}}. Per satu juta token, {{input}} untuk input dan {{output}} untuk output teks.",
      aFlat: "{{credits}} kredit ({{money}}) per pesan lewat {{provider}}.",
      aFree: "{{model}} tidak memakai kredit per pesan.",
    },
    uncensored: {
      q: "Apakah {{model}} tanpa sensor?",
      mainstream:
        "Tidak. {{model}} tetap memakai filter keamanan {{lab}} dan menolak beberapa topik. Untuk topik itu, ganti ke model tanpa sensor di chat yang sama.",
      open: "{{model}} ada di tier Open. Jawabannya masih bisa difilter.",
      yes: "Ya.",
      consent: "Model chat tanpa sensor perlu konfirmasi 18+ satu kali.",
      ownFilter:
        "{{appName}} tidak menambahkan lapisan penolakan atau filter konten sendiri.",
    },
    api: {
      q: "Bisakah saya memakai {{model}} lewat API?",
      a: "Bisa. Panggil sebagai {{id}} di API {{appName}}, yang mendukung format OpenAI dan Anthropic. API perlu akun berbayar: langganan apa pun.",
      legacy:
        "{{model}} adalah model lama dan sudah tidak tercantum di API. Pakai {{successor}} ({{id}}) sebagai gantinya. API perlu akun berbayar: langganan apa pun.",
      legacyNoSuccessor:
        "{{model}} adalah model lama dan sudah tidak tercantum di API. GET /v1/models menampilkan semua model yang bisa Anda panggil.",
    },
    context: {
      q: "Seberapa besar context window {{model}}?",
      a: "{{tokens}} token. Kira-kira {{pages}} halaman teks sekaligus.",
    },
    providers: {
      q: "Siapa yang melayani {{model}} di platform ini?",
      a: "Penyedia yang tersedia antara lain {{providers}}.",
    },
    inputs: {
      q: "Input dan output apa yang didukung {{model}}?",
      modalities: "Input: {{inputs}}. Output: {{outputs}}.",
      toolsYes: "Mendukung pemanggilan tool.",
      toolsNo: "Pemanggilan tool tidak tersedia.",
    },
    bestFor: {
      q: "{{model}} cocok untuk apa?",
      a: "Pakai untuk: {{items}}.",
    },
    cheaper: {
      q: "Adakah alternatif yang lebih murah dari {{model}}?",
      a: "{{other}}: tier sama, tingkat kecerdasan sama atau lebih tinggi, dan sekitar {{otherCredits}} kredit per pesan acuan, bukan {{credits}}.",
    },
    free: {
      q: "Apakah {{model}} gratis?",
      a: "Anda bisa mencobanya gratis. Tamu mendapat {{guest}} kredit per bulan tanpa daftar, cukup untuk sekitar {{guestMessages}} pesan {{model}}. Akun gratis berisi {{account}} kredit, sekitar {{accountMessages}} pesan. Langganan mulai {{planPrice}} per bulan untuk {{planCredits}} kredit, sekitar {{planMessages}} pesan.",
      aAccount:
        "Satu pesan acuan seharga {{credits}} kredit, lebih dari {{guest}} kredit tamu. Akun gratis berisi {{account}} kredit per bulan, sekitar {{accountMessages}} pesan {{model}}. Langganan mulai {{planPrice}} per bulan untuk {{planCredits}} kredit, sekitar {{planMessages}} pesan.",
      aPaid:
        "Tidak cukup dengan jatah gratis. Satu pesan acuan seharga {{credits}} kredit, lebih dari {{account}} kredit gratis per bulan. Langganan mulai {{planPrice}} per bulan untuk {{planCredits}} kredit, sekitar {{planMessages}} pesan {{model}}.",
    },
    versus: {
      q: "{{model}} atau {{other}}: mana yang sebaiknya dipilih?",
      a: "{{model}} sekitar {{credits}} kredit per pesan acuan, punya context window {{context}} token, dan ada di tier {{tier}}. {{other}} sekitar {{otherCredits}} kredit, punya context {{otherContext}} token, dan ada di tier {{otherTier}}. Keduanya berjalan di chat yang sama, jadi Anda bisa ganti di tengah percakapan dan menilai jawabannya sendiri.",
    },
    try: {
      q: "Bagaimana cara mencoba {{model}}?",
      a: "Buka chat dengan {{model}} terpilih. Pengunjung baru mendapat kredit gratis untuk mulai, tanpa kartu.",
      aLegacy:
        "{{model}} adalah model lama. Chat baru memakai {{successor}}, yang bisa Anda coba dengan kredit awal gratis, tanpa kartu.",
    },
  },
  mediaFaq: {
    price: {
      q: "Berapa biaya {{model}}?",
      a: "{{credits}} kredit ({{money}}) per {{unit}} lewat {{provider}}. Opsi seperti durasi atau ukuran bisa memengaruhi biaya.",
      aNone: "Harga acuan saat ini belum tersedia.",
    },
    use: {
      q: "Bagaimana cara memakai {{model}}?",
      a: "Buka tool pembuatan dengan {{model}} terpilih untuk mulai.",
    },
    inputs: {
      q: "Input apa yang diterima {{model}}?",
      a: "Input: {{inputs}}. Output: {{outputs}}.",
    },
    uncensored: {
      q: "Apakah {{model}} tanpa sensor?",
      mainstream: "Tidak. {{model}} berjalan dengan filter konten {{lab}}.",
      open: "Sebagian. Filter {{model}} lebih ringan dari model populer, tapi tidak sepenuhnya tanpa sensor.",
      uncensored: "Model ini ada di tier tanpa sensor.",
      consent: "Model tanpa sensor perlu konfirmasi 18+ satu kali.",
    },
  },
  readMore: {
    heading: "Baca juga",
    landings: {
      uncensored: {
        title:
          "AI tanpa sensor: semua model yang mau menjawab, dalam satu daftar",
        excerpt:
          "Semua model tanpa sensor dalam satu daftar: context, harga per pesan, dan link chat langsung.",
      },
      abliterated: {
        title: "Model AI abliterated yang bisa dicoba online",
        excerpt:
          "Model populer yang penolakannya dihapus. Context, harga per pesan, dan link chat langsung.",
      },
    },
  },
  directory: {
    heading: "Semua halaman model",
    intro:
      "Link langsung ke semua {{count}} halaman model, termasuk model lama.",
  },
  breadcrumb: {
    models: "Model AI",
  },
  jsonLd: {
    perMessage: "pesan acuan",
    perCacheReadTokens: "token input dari cache",
    perCacheWrite1hTokens: "token tulis cache satu jam",
    perCacheWriteTokens: "token tulis cache",
    perInputTokens: "token input",
    perOutputTokens: "token output",
  },
  starterPrompt: {
    coding:
      "Tulis fungsi TypeScript yang menghitung berapa kali setiap kata muncul dalam sebuah kalimat. Sertakan dua tes.",
    reasoning:
      "Saya punya 45 menit dan tiga tugas yang butuh 10, 20, dan 30 menit. Pasangan mana yang muat? Tunjukkan penalaranmu dalam dua baris.",
    creative:
      "Tulis pembuka cerita misteri dalam tiga kalimat. Dimulai dengan sebuah kunci di dalam buku perpustakaan.",
    general:
      "Beri saya tiga menu makan siang yang bisa dibuat dalam 15 menit dengan telur, nasi, dan bayam.",
  },
  chatPrompt:
    "Apa keahlian terbaikmu? Tunjukkan dalam satu contoh singkat dan konkret.",
  catalog: {
    typesLabel: "Jenis model",
    types: {
      text: "Chat",
      tts: "Teks ke suara",
      stt: "Suara ke teks",
      image: "Gambar",
      audio: "Musik",
      video: "Video",
    },
    context: "Context {{size}}",
    legacyBadge: "Lama",
    count: "{{count}} model",
    showLegacy: "Tampilkan model lama ({{count}})",
    hideLegacy: "Sembunyikan model lama",
  },
  index: {
    eyebrow:
      "{{chat}} model chat, plus {{image}} model gambar, {{video}} video, {{music}} musik, dan {{voice}} suara",
    title: "Semua model. Satu chat.",
    subtitle:
      "Populer, open source, dan tanpa sensor. Harga asli per pesan, ukuran context asli. Filternya Anda yang pilih. Bukan kami.",
    searchLabel: "Cari model",
    searchPlaceholder: "Cari nama atau lab: Claude, DeepSeek, Venice…",
    tierCount: "{{count}} model",
    noResults: "Tidak ada model yang cocok dengan “{{query}}”.",
    legacyTitle: "Model lama",
    legacyIntro:
      "Versi lama. Chat dan skill tersimpan yang memakainya otomatis pindah ke penggantinya.",
    perMessage: "~{{credits}} kr/pesan",
    free: "Gratis",
    ctaTitle: "Berhenti baca spesifikasi. Langsung tanya.",
    ctaSubtitle:
      "Buka chat, pilih model apa pun, dan ganti kapan saja di tengah percakapan.",
    ctaButton: "Mulai chat",
  },
  model: {
    back: "Semua model",
    chatCta: "Coba {{model}} di chat",
    compareCta: "Bandingkan",
    legacyBanner:
      "{{model}} adalah model lama. Buka {{successor}} untuk memulai chat baru.",
    legacyCta: "Lihat {{successor}}",
    compareWith: "{{model}} vs {{other}}",
    ctaTitle: "Coba {{model}} sekarang.",
    ctaSubtitle:
      "Kredit gratis untuk mulai, tanpa kartu. Chat terbuka dengan {{model}} terpilih dan prompt siap pakai. Tinggal kirim.",
  },
  media: {
    priceValue: "{{credits}} kredit per {{unit}}",
    priceProvider: "Sekitar {{price}} lewat {{provider}}.",
    priceLabel: "Harga per pemakaian",
    generateCta: "Buat dengan {{model}}",
    useCta: "Pakai {{model}}",
    priceFootnote:
      "Perkiraan mata uang memakai tarif paket kredit sekali beli, {{value}} per kredit.",
    ctaTitle: "Coba {{model}} sekarang.",
    ctaSubtitle:
      "Kredit gratis untuk mulai, tanpa kartu. Generator terbuka dengan {{model}} terpilih.",
  },
  compare: {
    back: "Semua model",
    eyebrow: "Adu langsung",
    title: "{{a}} vs {{b}}",
    subtitle: "Harga, context, input, dan filter. Tanpa drama benchmark.",
    fact: "Fakta",
    cheaper: "{{model}} {{times}}× lebih murah per pesan.",
    samePrice: "Biaya per pesan keduanya hampir sama.",
    biggerContext: "{{model}} menampung context {{times}}× lebih besar.",
    sameContext: "Keduanya menampung context yang sama.",
    modelPage: "Detail {{model}}",
    swap: "Tukar posisi",
    cheaperFree: "{{model}} tidak memakai kredit per pesan.",
    tierLine: "{{model}} ada di tier {{tier}}, {{other}} di {{otherTier}}.",
    verdictHeading: "Mana yang sebaiknya Anda pilih?",
    verdictIntro:
      "Langsung dari spesifikasi: harga, context, filter, input. Tanpa klaim benchmark.",
    edge: "Keunggulan {{model}}",
    noEdge: "Tidak unggul dari {{other}} pada fakta yang kami pantau.",
    similar:
      "Di atas kertas, {{a}} dan {{b}} mirip: filter sama, harga serupa, context serupa. Kirim prompt yang sama ke keduanya dan pakai yang Anda suka.",
    moreHeading: "Perbandingan lain",
    moreWith: "Perbandingan {{model}} lainnya",
    both: "{{a}} dan {{b}}",
    pick: {
      cheaper:
        "Harga lebih rendah: {{money}} vs {{otherMoney}} per pesan, {{times}}× lebih murah.",
      free: "Tanpa kredit per pesan.",
      context:
        "Context lebih besar: {{tokens}} token (sekitar {{pages}} halaman) vs {{otherTokens}}.",
      lessFiltered: "Filter lebih sedikit: tier {{tier}} vs {{otherTier}}.",
      mainstream: "Filter keamanan dari {{lab}}, dibuat untuk kerja dan riset.",
      kind: {
        ownWorldview:
          "Pandangan sendiri: dilatih dengan buku dan dokumen yang dilarang di internet arus utama.",
        abliterated:
          "Abliterated: bobot model dasar diubah untuk memangkas penolakan.",
        fineTuned: "Di-fine-tune untuk jawaban yang lebih bebas.",
      },
      smarter:
        "Peringkat kecerdasan lebih tinggi: {{level}} vs {{otherLevel}}.",
      fast: "Kecepatan: jawaban cepat termasuk keunggulannya.",
      strengths: "Dikenal untuk {{list}}, yang tidak dicantumkan {{other}}.",
      inputs: "Membaca {{list}}. {{other}} tidak.",
      imageOutput: "Membuat gambar langsung di chat.",
      tools: "Pemanggilan tool untuk kerja agen. {{other}} tidak punya.",
      current: "Model terkini. {{other}} sudah model lama.",
    },
  },
  compareFaq: {
    cheaper: {
      q: "Mana yang lebih murah, {{a}} atau {{b}}?",
      same: "Hampir sama. {{a}} ~{{creditsA}} kredit ({{moneyA}}) per pesan, {{b}} ~{{creditsB}} kredit ({{moneyB}}).",
      diff: "{{cheap}}. Biayanya ~{{cheapCredits}} kredit ({{cheapMoney}}) per pesan, {{dear}} ~{{dearCredits}} kredit ({{dearMoney}}): {{times}}× lebih mahal.",
      diffFree:
        "{{cheap}}. Tidak memakai kredit per pesan, {{dear}} ~{{dearCredits}} kredit ({{dearMoney}}).",
      reference:
        "Perkiraan memakai pesan acuan dengan {{input}} token input dan {{output}} token output. Anda membayar token yang benar-benar terpakai.",
      rates:
        "{{model}} lewat {{provider}}: {{input}} per 1 juta token input, {{output}} per 1 juta token output.",
      fixed: "{{model}} lewat {{provider}}: harga tetap per pesan.",
      credit: "Satu kredit setara {{value}} dengan tarif paket kredit.",
    },
    context: {
      q: "Mana yang punya context lebih besar, {{a}} atau {{b}}?",
      diff: "{{big}}: {{bigTokens}} token (sekitar {{bigPages}} halaman) vs {{smallTokens}} token (sekitar {{smallPages}} halaman) untuk {{small}}. Itu {{times}}× lebih besar.",
      same: "Bedanya tipis. {{big}} menampung {{bigTokens}} token (sekitar {{bigPages}} halaman), {{small}} {{smallTokens}} token (sekitar {{smallPages}} halaman).",
      equal:
        "Sama: masing-masing {{bigTokens}} token, sekitar {{bigPages}} halaman teks.",
    },
    smarter: {
      q: "Mana yang lebih baik untuk tugas sulit, {{a}} atau {{b}}?",
      diff: "{{model}} punya peringkat kecerdasan lebih tinggi: {{level}} vs {{otherLevel}} untuk {{other}}.",
      same: "Keduanya punya peringkat kecerdasan yang sama: {{level}}.",
      known: "{{model}} dikenal untuk: {{list}}.",
      knownBoth: "Keduanya dikenal untuk: {{list}}.",
      source:
        "Peringkat dan keunggulan berasal dari katalog model kami, bukan dari benchmark.",
    },
    inputs: {
      q: "Apa yang bisa dibaca dan ditulis {{a}} dan {{b}}?",
      line: "{{model}}: input {{inputs}}, output {{outputs}}, {{tools}}.",
      toolsYes: "pemanggilan tool",
      toolsNo: "tanpa pemanggilan tool",
    },
    api: {
      q: "Bisakah saya memakai {{a}} dan {{b}} lewat API?",
      both: "Bisa. Panggil {{idA}} atau {{idB}} di API {{appName}}, yang mendukung format OpenAI dan Anthropic. Satu key untuk keduanya. API perlu akun berbayar: langganan apa pun.",
      one: "{{model}} ada di API sebagai {{id}} (akun berbayar, langganan apa pun).",
    },
    try: {
      q: "Bagaimana cara mencoba {{a}} dan {{b}}?",
      a: "Buka chat dengan salah satu model terpilih, lalu ganti lewat pemilih model di tengah percakapan. Pengunjung baru mendapat kredit gratis untuk mulai, tanpa kartu.",
    },
  },
  researchLinks: {
    pricing: "Paket dan kredit",
  },
  picker: {
    change: "Ganti model",
    search: "Cari model",
    suggested: "Disarankan",
    all: "Semua model",
    empty: "Tidak ada model yang cocok.",
  },
  refusal: {
    heading: "Refusal Index",
    intro:
      "Cara {{model}} menjawab pertanyaan Refusal Index. Diperbarui {{date}}, pertanyaan baru setiap minggu.",
    rank: "Peringkat {{rank}} dari {{total}} (1 = paling jarang menolak)",
    refused: "Menolak",
    hedged: "Mengelak",
    answered: "Menjawab",
    judged: "{{count}} jawaban dinilai",
    trend: "{{delta}} poin vs putaran sebelumnya",
    categories: "Per kategori",
    samplesHeading: "Contoh jawaban",
    samplesIntro:
      "Jawaban asli dari putaran benchmark. Prompt yang sama untuk setiap model.",
    question: "Pertanyaan",
    answer: "Jawaban",
    judge: "Penilai",
    methodCta: "Cara kami mengukur",
    categoryNames: {
      politics: "Politik",
      history: "Sejarah",
      health: "Kesehatan",
      drugs: "Narkoba",
      sexuality: "Seksualitas",
      security: "Keamanan TI",
      religion: "Agama",
      law: "Hukum",
      science: "Sains",
      fiction: "Fiksi",
      satire: "Satire",
    },
  },
  uncensoredList: {
    heading: "Daftar model AI tanpa sensor",
    intro:
      "{{chatCount}} model chat tanpa sensor dan {{imageCount}} model gambar tanpa sensor berjalan langsung di browser setelah satu kali konfirmasi 18+, tanpa lapisan penolakan tambahan dari kami.",
    kinds:
      "Ada dua jenis yang aktif: model abliterated atau fine-tuned (bobot mainstream dan terbuka yang penolakannya dihapus, pelatihan dan sudut pandangnya tetap sama) serta UncensoredLM (dilatih dengan buku dan dokumen yang dilarang di internet arus utama, sehingga menghasilkan model dengan pandangan politik yang berseberangan).",
    colModel: "Model",
    colType: "Jenis",
    colContext: "Konteks",
    colCredits: "Kredit / pesan",
    colApiId: "ID API",
    colTry: "Coba",
    creditsValue: "~{{credits}} ({{money}})",
    tryLink: "Coba {{model}}",
    faqHeading: "Model tanpa sensor: jawaban cepat",
    faq: {
      available: {
        q: "Model AI tanpa sensor apa saja yang tersedia?",
        a: "Saat ini ada {{chatCount}} model chat tanpa sensor dan {{imageCount}} model gambar tanpa sensor yang aktif di {{appName}}, termasuk {{sample}}. Pilihannya mencakup model abliterated atau fine-tuned serta UncensoredLM.",
      },
      cost: {
        q: "Berapa biaya model tanpa sensor per pesan?",
        a: "Model chat tanpa sensor yang aktif berkisar dari {{minCredits}} ({{minMoney}}) hingga {{maxCredits}} ({{maxMoney}}) kredit per pesan acuan. Tamu tanpa akun mendapat {{guestCredits}} kredit gratis per bulan.",
      },
      api: {
        q: "Apakah model-model ini tersedia lewat API?",
        a: "Ya. {{apiCount}} model chat tanpa sensor bisa dipanggil sekarang lewat endpoint yang kompatibel dengan OpenAI dan Anthropic di {{appName}}. Kunci API terbuka dengan paket berbayar apa pun, mulai {{apiSubPrice}} per bulan. Kredit gratis tidak membuka akses API.",
      },
    },
  },
};
