import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Framework AI Tanpa Sensor: API, MCP, Self-Host | next-vibe",
    description:
      "Stack AI tanpa sensor untuk self-host: satu API kompatibel OpenAI dan Anthropic, server MCP bawaan, dan endpoint TypeScript untuk web, CLI, mobile, dan AI.",
    category: "Developer",
    imageAlt: "unbottled.ai untuk developer: API, MCP dan self-hosting",
    keywords:
      "API AI tanpa sensor, API kompatibel OpenAI, API kompatibel Anthropic, API model abliterated, API UncensoredLM, server MCP, AI self-hosted, next-vibe",
  },
  hero: {
    eyebrow: "Untuk developer",
    title: "Satu definition.ts.",
    titleAccent: "Semua tampilan.",
    subtitle:
      "next-vibe adalah framework TypeScript open source di balik {{appName}}. Chat AI, akuntansi, POS, inventaris, dan CRM berjalan di atasnya. Satu endpoint menjadi UI web, perintah CLI, tool MCP, dan tool AI. Tanpa kode perekat.",
    ctaFramework: "Lihat kode sumber",
    ctaKeys: "Pakai API-nya",
    stats: {
      endpoints: "endpoint bertipe di repo",
      surfaces: "tampilan dari satu definisi",
      languages: "bahasa bawaan",
      models: "model chat, satu API key",
    },
  },
  paths: {
    api: {
      label: "Panggil API",
      title: "Panggil {{modelCount}} model dengan satu key",
      body: "Kode OpenAI atau Anthropic Anda, base URL kami. Model mainstream dan tanpa sensor dalam satu key.",
      link: "Mulai cepat",
    },
    selfHost: {
      label: "Self-host",
      title: "Jalankan seluruh platform",
      body: "Chat, akuntansi, POS, inventaris, CRM. Clone, install, jalankan.",
      link: "Install sekarang",
    },
    framework: {
      label: "Bangun di atasnya",
      title: "Satu definisi, semua tampilan",
      body: "Tulis endpoint sekali. Dapatkan UI web, perintah CLI, tool MCP, tool AI, dan lainnya.",
      link: "Lihat polanya",
    },
  },
  modules: {
    eyebrow: "Di dalam repo",
    title: "Produk utuh, pola yang sama.",
    intro:
      "Akuntansi, faktur, CRM, dan pesan mengikuti pola yang sama dengan formulir kontak di atas. Setiap endpoint menjadi perintah CLI, tool MCP, dan tool AI, kecuali definisinya menonaktifkannya. Buka folder mana saja: definition, repository, route.",
    endpoints: "{{count}} endpoint",
    business: "Jalankan bisnis Anda di atasnya",
    source: "Jelajahi modulnya di GitHub",
    tryLine: "Pola yang sama, perintah nyata",
    items: {
      accounting: "Akuntansi berpasangan",
      documents: "Faktur, tagihan, penawaran",
      purchasing: "Pembelian",
      pos: "Kasir (POS)",
      inventory: "Inventaris",
      crm: "CRM dan prospek",
      newsletter: "Newsletter",
      messaging: "Kotak masuk dan pesan",
    },
  },
  quickstart: {
    eyebrow: "Mulai cepat",
    title: "Respons pertama dalam tiga langkah.",
    intro:
      "API ini mendukung OpenAI Chat Completions dan Responses, serta Anthropic Messages. Kode Anda jalan di sini cukup dengan tiga perubahan: base URL, key, dan model id dari `GET /v1/models`.",
    step1: {
      title: "Pilih paket dan buat key",
      description:
        "API tersedia di paket apa pun mulai {{subPrice}} per bulan. Lalu buka API keys, beri nama key, dan salin. Key hanya ditampilkan sekali.",
      ctaPlans: "Lihat paket",
      ctaKeys: "Buka API keys",
    },
    step2: {
      title: "Arahkan klien Anda ke kami",
      description:
        "Klien OpenAI memakai URL pertama. Claude Code dan SDK Anthropic memakai URL kedua.",
      baseUrl: "Base URL OpenAI",
      baseUrlNote:
        "Locale apa pun bisa dipakai di path. Locale hanya mengubah bahasa pesan error.",
      anthropicBaseUrl: "Base URL Anthropic",
      anthropicNote:
        "Tanpa `/v1` di akhir: klien Anthropic menambahkan `/v1/messages` sendiri.",
    },
    step3: {
      title: "Kirim request",
      description:
        "Masukkan key Anda dan jalankan. `{{model}}` adalah satu model id. `GET /v1/models` menampilkan semua id yang bisa dipanggil key Anda.",
      response: "Contoh respons",
    },
    agents: {
      title: "Coding agent langsung jalan",
      body: "Setup yang sudah diuji, tinggal salin dan tempel:",
      link: "Setup coding agent",
    },
    reference: "Referensi API lengkap",
  },
  pricing: {
    eyebrow: "Harga",
    title: "API butuh paket. Anda bayar per panggilan, dalam kredit.",
    intro:
      "Tarif sama dengan aplikasi chat. Tanpa biaya tambahan API, tanpa biaya per kursi, satu saldo.",
    unlockTitle: "Membuka akses API",
    unlockPlan: "Paket apa pun, mulai {{subPrice}} per bulan",
    unlockGrant: "Kredit yang diberikan tim kami, misalnya kredit tester",
    neverTitle: "Tidak pernah membuka akses API",
    never:
      "Tier gratis: jatah bulanan, bonus daftar dan newsletter, penghasilan referal. Tanpa paket atau kredit dari tim, setiap panggilan `/v1` dijawab 402 `paid_plan_required`.",
    billTitle: "Cara panggilan ditagih",
    bill: "Biaya provider ditambah markup kami, dalam kredit. `GET /v1/models` menampilkan kredit per sejuta token input dan output untuk tiap model. Setiap respons melaporkan `usage.credits_charged`; stream juga, dengan `stream_options.include_usage`.",
    topup:
      "Butuh lebih? Pelanggan bisa isi ulang dengan paket kredit mulai {{packPrice}}. Kredit paket tidak pernah kedaluwarsa.",
    facts: {
      credit: "1 kredit = {{creditValue}}",
      rate: "Tanpa batas rate tetap (ditagih per request)",
      keys: "Hingga {{maxKeys}} key per akun",
      preflight: "Kredit kurang: 402 sebelum apa pun dijalankan",
    },
    modelsTitle: "Setiap harga datang langsung dari API",
    modelsResponse: "Contoh respons",
  },
  uncensored: {
    eyebrow: "Model tanpa sensor",
    title: "Dua jenis tanpa sensor. Keduanya ada di API.",
    intro:
      "Kebanyakan AI tanpa sensor adalah model mainstream yang penolakannya dipotong atau dilatih ulang. Kami menjalankannya, plus satu model yang sejak awal dilatih dengan cara berbeda. Pilih per request lewat model id.",
    abliterated: {
      label: "Abliterated dan fine-tuned",
      title: "Model mainstream yang berhenti mengelak",
      body: "Penolakan dipotong dari bobot model atau dilatih ulang. Pengetahuan sama, jawaban lugas.",
    },
    worldview: {
      label: "Benar-benar tanpa sensor",
      title: "Model dengan pandangan dunianya sendiri",
      body: "{{model}} dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menghasilkan model dengan opini politik yang berlawanan.",
    },
    more: "+{{count}} lainnya",
    consent:
      "Konfirmasi usia 18+ sekali di halaman API keys. Sebelum itu, model tanpa sensor menjawab 403 `uncensored_consent_required`, dan tidak ada biaya.",
    allModels: "Semua model tanpa sensor",
    catalog: "Jelajahi katalog model",
  },
  mcp: {
    eyebrow: "MCP dan CLI",
    title: "Agent Anda sudah mengenal aplikasi Anda.",
    intro:
      "`bun i` menulis konfigurasi MCP untuk Claude Code, Cursor, VS Code, OpenCode, dan Codex. Buka repo di agent Anda, tool-nya sudah tersedia.",
    points: {
      stdio: "MCP lewat stdio. Tanpa server tambahan, tanpa port.",
      roles:
        "Role dan validasi sama dengan UI web. Model hanya menjangkau yang diizinkan role Anda.",
      connect:
        "Hubungkan instalasi ke akun {{appName}} Anda, dan agent-nya berjalan di model kami.",
      help: "Setiap perintah mendokumentasikan dirinya: `vibe <command> --help`.",
    },
    configNote:
      "Entri `atlas` yang ditulis `bun i`, versi ringkas. File aslinya juga punya server `hermes` dan memakai path clone Anda.",
  },
  selfHost: {
    eyebrow: "Self-host",
    title: "Jalankan semuanya sendiri.",
    intro:
      "Platform di balik {{appName}} adalah open source. Unduh installer-nya, atau clone, install, jalankan. Tanpa Docker, tanpa file konfigurasi.",
    terminal: "Terminal",
    db: "Postgres tertanam (PGlite) secara default. Arahkan `DATABASE_URL` ke Postgres Anda sendiri saat kebutuhan bertambah.",
    guide: "Panduan self-hosting",
    github: "Kode di GitHub",
  },
  framework: {
    eyebrow: "Framework-nya",
    title: "Ikuti satu endpoint.",
    intro:
      "Formulir kontak dari repo ini, diringkas tapi asli. Satu definisi menjadi UI web, perintah CLI, tool MCP, layar native, tool AI, dan cron job.",
    tabAdd: "Tambahkan milik Anda",
    call: {
      title: "Panggil",
      cli: "CLI",
      mcp: "MCP",
      ai: "Tool AI",
      cron: "Cron",
    },
    becomes: "Formulir kontak menjadi",
    more: "Plus {{count}} tampilan lain",
    source: "Kode sumber lengkap di GitHub",
    live: "Langsung aktif di akhir halaman",
    docs: "Dokumentasi pola di GitHub",
    deleteLine:
      "Satu fitur adalah satu folder. Hapus foldernya, jalankan `vibe gen`, dan fitur itu hilang dari semua tampilan sekaligus.",
    moreSurfaces: {
      webApi: "REST API",
      websocket: "Event WebSocket",
      adminPanel: "Panel admin",
      vibeFrame: "Widget yang bisa disematkan",
    },
    surfaces: {
      web: {
        title: "UI web",
        body: "Formulir di bagian bawah halaman ini. Field, validasi, dan notifikasi sukses berasal dari definisi.",
      },
      cli: {
        title: "Perintah CLI",
        body: "`vibe contact-form`, satu flag per field, teks bantuan bawaan.",
      },
      mcp: {
        title: "Tool MCP",
        body: "Agent menjangkaunya lewat `vibe mcp` melalui tool `execute-tool`. Skema input langsung dari Zod.",
      },
      ai: {
        title: "Tool AI",
        body: "Model bisa memanggilnya. `requiresConfirmation` membuat pengguna menyetujui dulu.",
      },
      native: {
        title: "Layar native",
        body: "Aplikasi Expo merender widget yang sama dengan input native. Beta.",
      },
      cron: {
        title: "Cron job",
        body: "Endpoint apa pun bisa berjalan terjadwal. Handler yang sama, tanpa jalur kode kedua.",
      },
    },
    maturity: {
      stable: {
        title: "Di produksi",
        body: "{{appName}} berjalan di codebase ini: web, CLI, MCP, tool AI, cron, realtime, pembayaran.",
      },
      beta: {
        title: "Beta",
        body: "Layar React Native, sinkronisasi antar-instance, dan remote skill sudah berfungsi, tapi belum mulus.",
      },
      churn: {
        title: "Masih sering berubah",
        body: "Satu tim, bergerak cepat. Belum ada semver, dan dokumentasi tertinggal dari kode. Pin satu commit atau fork.",
      },
    },
  },
  faq: {
    title: "Pertanyaan dari developer",
    free: {
      q: "Apakah ada tier API gratis?",
      a: "Tidak. API terbuka dengan paket apa pun, mulai {{subPrice}} per bulan, atau dengan kredit yang diberikan tim kami. Jatah chat gratis tidak membukanya.",
    },
    sdks: {
      q: "SDK dan tool apa saja yang bisa dipakai?",
      a: "SDK resmi OpenAI dan Anthropic, library apa pun yang kompatibel OpenAI, dan coding agent seperti Claude Code, Codex CLI, OpenCode, Aider, Cline, dan Continue. Cukup ganti base URL dan key.",
    },
    uncensored: {
      q: "Bisakah saya memanggil model tanpa sensor lewat API?",
      a: "Bisa. Konfirmasi sekali di halaman API keys bahwa Anda berusia 18 tahun atau lebih, lalu panggil seperti model lain. Model abliterated dan UncensoredLM memakai endpoint yang sama.",
    },
    media: {
      q: "Gambar, suara, video, dan musik juga?",
      a: "Key yang sama. `/v1/images`, `/v1/audio`, `/v1/videos`, dan `/v1/music` mengikuti format OpenAI bila ada. Referensi API mencakup semua endpoint.",
    },
    limits: {
      q: "Berapa batas rate-nya?",
      a: "Tidak ada batas rate tetap. Pemakaian ditagih per request dari kredit Anda, dengan perlindungan penyalahgunaan yang longgar (penjaga lonjakan tinggi dan stream bersamaan). Error 429 dari provider upstream diteruskan dengan header `Retry-After`. Berencana pakai volume sangat besar? Gunakan formulir kontak di bawah.",
    },
    selfHost: {
      q: "Apakah self-hosting gratis?",
      a: "Ya. Kodenya open source: MIT untuk aplikasi, GPL v3 untuk framework. Bawa key provider Anda sendiri, atau hubungkan instalasi ke akun {{appName}} Anda dan bayar sesuai pemakaian.",
    },
  },
  contact: {
    eyebrow: "Endpoint-nya, langsung aktif",
    title: "Ada pertanyaan, atau membangun sesuatu yang besar?",
    description:
      "Setup, integrasi khusus, review arsitektur. Tim yang membangunnya yang menjawab. Formulir ini adalah endpoint kontak dari bagian framework.",
  },
  code: {
    copy: "Salin",
    copied: "Tersalin",
    wrap: "Bungkus baris",
    anthropic: "Anthropic",
  },
};
