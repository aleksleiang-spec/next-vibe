import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Model Tanpa Sensor OpenRouter & Alternatif | {{appName}}",
    description:
      "Model OpenRouter mana yang tanpa sensor? 17 tune roleplay, 0 abliterated. Bandingkan OpenRouter dengan API abliterated, NanoGPT, Venice, dan {{appName}}.",
    category: "Panduan Developer",
    imageAlt: "Model tanpa sensor OpenRouter dan alternatif API abliterated",
    keywords:
      "model tanpa sensor OpenRouter, OpenRouter uncensored models, alternatif OpenRouter tanpa sensor, alternatif OpenRouter, OpenRouter alternatives, API model abliterated, API LLM tanpa sensor, OpenUncensored, Refuseless, NEAR AI Cloud, UncensoredLLM.ai, abliteration.ai, Featherless, OpenRouter vs NanoGPT, situs seperti OpenRouter, gateway API LLM, API kompatibel OpenAI, API kompatibel Anthropic, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Developer",
    readTime: "11 menit baca",
    title:
      "Model tanpa sensor OpenRouter: apa yang ada di OpenRouter dan di mana mencari model abliterated",
    subtitle:
      "OpenRouter memuat 17 tune roleplay dan 0 model abliterated. Bandingkan {{count}} API tanpa sensor dan {{appName}} soal cakupan, format, dan biaya. Dicek {{date}}.",
  },
  intro: {
    lead: "Dari 477 model, OpenRouter hanya punya 17 fine-tune roleplay atau tanpa sensor (seperti Venice Uncensored, Hermes 4 405B, dan Magnum v4 72B), dan nol model abliterated. Jika Anda butuh bobot abliterated seperti {{abliteratedSample}} atau model bersudut pandang sendiri lewat API, Anda perlu penyedia kedua.",
    p2: "Kami mengaudit katalog publik OpenRouter bersama host API tanpa sensor, host roleplay tarif tetap, gateway, dan aplikasi berdasarkan dokumentasi dan harga resmi mereka. Kami juga merutekan {{openRouterModels}} model kami lewat OpenRouter.",
  },
  summaryTable: {
    colOpenRouter: "OpenRouter (17 tune, 0 abliterated)",
    colUs: "{{appName}} (abliterated & tanpa sensor)",
    row1Left:
      "17 fine-tune roleplay atau tanpa sensor dari 477 model: Venice Uncensored, Hermes 4 405B, Cydonia, Skyfall, Magnum v4 72B, Euryale, MythoMax.",
    row1Right:
      "{{abliteratedCount}} model abliterated aktif di API, termasuk {{abliteratedSample}}.",
    row2Left:
      "0 model abliterated. Model unggulan standar tetap memakai filter keamanan dari penyedianya.",
    row2RightOwn:
      "{{ownModel}}: dilatih dengan buku dan dokumen yang dilarang di internet arus utama, sehingga menghasilkan model dengan pandangan politik yang berseberangan.",
    row2RightAlt:
      "Total {{apiUncensored}} model tanpa sensor aktif di API, tanpa lapisan penolakan tambahan.",
    row3Left:
      "Khusus API (biaya beli kredit 5,5%, tanpa markup token). Format OpenAI.",
    row3Right:
      "API OpenAI, Responses, dan Anthropic Messages plus chat browser dalam satu saldo. API terbuka dengan paket apa pun mulai {{apiSubPrice}}/bln.",
  },
  shelf: {
    title: "Isi OpenRouter untuk kerja tanpa sensor",
    intro: "Dari daftar model publik dan ketentuannya, dibaca {{orDate}}.",
    tunes:
      "17 dari 477 model cocok dengan roleplay atau uncensored berdasarkan nama atau deskripsi: Venice Uncensored (tune Dolphin Mistral 24B), Hermes 4 405B, Cydonia, Skyfall, Magnum v4 72B, Euryale, MythoMax, dan beberapa model Aion RP.",
    abliterated:
      "Tidak ada ID model yang mengandung abliterated atau uncensored. Build abliterated GLM 5.3, DeepSeek V4.1 Flash, dan Kimi K3.1 Pro yang dijual router tanpa sensor tidak ada di sana.",
    rules:
      "Aturan: 18+, penyaringan CSAM otomatis, selebihnya ketentuan masing-masing model. Model standar tetap menolak apa yang ditolak vendornya.",
    callout:
      "Butuh bobot abliterated? OpenRouter router yang salah. Butuh fine-tune roleplay? Raknya lumayan.",
  },
  apis: {
    title: "Alternatif API tanpa sensor, satu per satu",
    intro:
      "Layanan berbasis API yang menjual bobot abliterated atau tanpa sensor. Dari halaman mereka sendiri, dibaca {{marketDate}}.",
    visit: "Kunjungi {{name}}",
    openUncensored: {
      heading: "OpenUncensored: router khusus model tanpa sensor",
      body: "58 model teks, 20 gambar, dan 3 video, hampir semuanya abliterated, dirutekan ke Venice, NanoGPT, Refuseless, dan lainnya. Tanpa komisi di atas harga penyedia, isi ulang mulai $5 yang tidak pernah kedaluwarsa, dan tanpa akun: kunci API Anda adalah akunnya. OpenAI, Responses, dan Anthropic Messages di satu base URL.",
      catch:
        "Kekurangan: tidak ada paket gratis, tidak ada chat web (hanya aplikasi desktop), dan metadata permintaan disimpan hingga dua tahun.",
    },
    refuseless: {
      heading: "Refuseless: build abliterated termurah yang kami temukan",
      body: "GLM 5.3, GLM 5.3 Flash, DeepSeek V4.1 Flash, dan Kimi K3.1 Pro versi abliterated dengan konteks 1M. DeepSeek V4.1 Flash abliterated tercantum $0.12 input dan $0.45 output per juta token. Chat completions, Responses, dan Anthropic Messages, termasuk Claude Code.",
      catch:
        "Kekurangan: hanya API, wajib email terverifikasi, dan halaman harga, privasi, serta ketentuannya memblokir pembaca kami.",
    },
    nearAi: {
      heading: "NEAR AI Cloud: model abliterated di confidential compute",
      body: "Atestasi perangkat keras, jadi menurut mereka baik NEAR maupun host cloud tidak bisa membaca prompt Anda. Dua model abliterated: Qwen 3.8 27B seharga $0.04 input dan $1.35 output per juta token, serta DeepSeek V4.1 Flash 1017. Tanpa pengajuan, tanpa verifikasi identitas, bayar per token.",
      catch:
        "Kekurangan: hanya format OpenAI, dan rak tanpa sensornya kecil sekali.",
    },
    uncensoredLlmAi: {
      heading: "UncensoredLLM.ai: katalog tanpa sensor terbesar",
      body: "332 model chat plus 13 model gambar dan video, dengan cek penolakan harian. Format OpenAI, Anthropic, dan Gemini dalam satu kunci prabayar. Kartu atau kripto mulai $3, dan saldonya tidak pernah kedaluwarsa.",
      catch:
        "Kekurangan: dilarang menjual ulang atau menagih ulang API tanpa izin tertulis. Ketentuan privasi tidak dipublikasikan di halaman yang kami baca.",
    },
    abliterationAi: {
      heading: "abliteration.ai: model abliterated sendiri, privasi tertulis",
      body: "Model abliterated buatan sendiri dengan format OpenAI dan Anthropic. Menurut mereka, prompt dan output diproses di memori, tidak pernah disimpan secara default, dan tidak pernah dipakai untuk pelatihan. Ada opsi region EU, plus gateway kebijakan untuk aturan Anda sendiri.",
      catch:
        "Kekurangan: lebih mahal daripada Refuseless atau NEAR AI untuk bobot serupa, dan model dasarnya tidak disebutkan.",
    },
    flatRate: {
      heading:
        "Featherless, Infermatic, Arli AI: tarif tetap untuk roleplay berat",
      body: "Featherless mencantumkan lebih dari 50.000 model Hugging Face, 1.398 di antaranya bertag abliterated, dengan paket Chat tetap $25. Infermatic menjual tune roleplay 70B pilihan mulai $9 per bulan. Arli AI menjalankan paket token tanpa batas mulai $15 dengan fine-tune yang dilonggarkan. Ketiganya mengaku tidak menyimpan log prompt.",
      catch:
        "Kekurangan: paket pribadi tidak boleh dipakai untuk menjalankan aplikasi, dan Anda hanya dapat 1 sampai 6 permintaan paralel.",
    },
    deepInfra: {
      heading: "DeepInfra: model standar murah, tak satu pun tanpa sensor",
      body: "Salah satu yang termurah per token untuk model terbuka standar: DeepSeek V4.1 Flash seharga $0.14 input dan $0.42 output per juta token, 200 permintaan bersamaan per model. Menurut mereka, input API tidak pernah disimpan di disk.",
      catch:
        "Kekurangan: tidak ada model tanpa sensor atau roleplay di katalognya.",
    },
  },
  gateways: {
    title: "Jika Anda hanya butuh router",
    intro:
      "Gateway merutekan ke penyedia yang Anda konfigurasi. Tidak satu pun menambahkan model tanpa sensor.",
    vercel:
      "Vercel AI Gateway: di-hosting, harga token penyedia tanpa markup, dibuat untuk AI SDK.",
    selfHost:
      "LiteLLM atau Bifrost: open source, self-hosted, dengan kunci penyedia, budget, dan fallback Anda sendiri.",
    control:
      "Portkey, Cloudflare AI Gateway, Helicone: guardrail, caching, log permintaan, dan kontrol pengeluaran di atasnya.",
  },
  criteria: {
    title: "Yang perlu dibandingkan sebelum pindah",
    intro: "Enam pertanyaan yang menentukan.",
    catalog:
      "Katalog: berapa model, dari berapa lab, dan apakah model yang Anda pakai hari ini ada di sana?",
    uncensored:
      "Cakupan tanpa sensor: berapa model yang penolakannya dihapus, dan jenis apa?",
    formats:
      "Format: hanya OpenAI chat completions, atau juga Responses API dan Anthropic Messages API yang dipakai coding agent?",
    billing:
      "Penagihan: harga daftar plus biaya, markup, atau langganan? Dan apa yang terjadi saat saldo nol?",
    data: "Data: apakah prompt disimpan, dicatat, atau dipakai untuk pelatihan, dan apakah itu opt-in?",
    chat: "Chat: bisakah orang yang tidak pernah menulis kode memakai model yang sama di browser?",
  },
  table: {
    title: "Semua opsi dalam satu tabel",
  },
  us: {
    title: "{{appName}}: satu kunci, semua jenis model",
    intro:
      "{{modelCount}} model chat di balik satu kunci, {{uncensored}} di antaranya tanpa sensor.",
    models:
      "Model: Claude, GPT, Gemini, Grok, DeepSeek, Kimi, GLM, dan Qwen berdampingan dengan {{uncensored}} model tanpa sensor. {{ownModel}} dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menjadi model dengan opini politik yang berlawanan.",
    formats:
      "Format: OpenAI chat completions, OpenAI Responses API, dan Anthropic Messages API. Arahkan SDK atau coding agent apa pun ke satu base URL.",
    billing:
      "Penagihan: satu saldo kredit, markup {{markup}}% kami di atas harga yang kami bayar. Pembelian pertama Anda membuka kunci API, langganan mulai {{apiSubPrice}} per bulan.",
    chat: "Chat: model yang sama di chat web dengan folder, tools, serta pembuatan gambar, video, dan musik. Tim Anda yang bukan developer juga bisa memakai modelnya.",
    openRouter:
      "OpenRouter di dalamnya: {{openRouterModels}} model kami dirutekan lewat OpenRouter. Model yang sama, satu akun bersama model tanpa sensor.",
    weak: "Di mana kami lebih lemah: OpenRouter tidak mengenakan markup pada inferensi, hanya biaya 5,5% untuk pembelian kredit. Kami menambahkan {{markup}}% di atas harga yang kami bayar. OpenRouter membolehkan Anda memakai kunci penyedia sendiri, merutekan hanya ke endpoint tanpa retensi data, dan memilih penyedia per permintaan. Kami tidak punya semua itu. Dan router abliterated di atas lebih murah dari kami untuk setiap model yang sama-sama kami jual.",
    codeLabel: "Memindahkan klien OpenAI SDK: ganti base URL dan kuncinya",
    docsLink: "Dokumentasi API: endpoint, autentikasi, dan batas",
    formatsLink: "Penjelasan API yang kompatibel dengan OpenAI dan Anthropic",
    toolsLink: "Pakai satu kunci di Claude Code, Codex CLI, Aider, dan lainnya",
  },
  models: {
    title:
      "{{apiUncensored}} model tanpa sensor yang bisa Anda panggil hari ini",
    intro:
      "Setiap model tanpa sensor di API, beserta ID yang Anda kirim sebagai model. Termurah di atas.",
    colModel: "Model",
    colId: "ID API",
    colContext: "Konteks",
    colPrice: "Per pesan",
    footnote:
      "Harga satu pesan acuan, sudah termasuk markup {{markup}}% kami. Label di bawah tiap nama menunjukkan cara model itu dibuat.",
  },
  list: {
    title: "Aplikasi dengan API tanpa sensor, satu per satu",
    intro:
      "Dari halaman mereka sendiri, dicek {{date}}. Apa tiap layanan itu, cara kerja API-nya, model apa saja, dan berapa biayanya.",
    heading: "{{number}}. {{name}}: {{kind}}",
    api: "API:",
    models: "Model:",
    price: "Harga:",
    priceValue: "Paket gratis: {{free}}. Berbayar: {{plans}}.",
    pro: "Kelebihan utama:",
    con: "Kekurangan:",
    forWho: "Pilih jika:",
    versusLink: "{{appName}} vs {{name}}: perbandingan lengkap",
    visit: "Kunjungi {{name}}",
  },
  stay: {
    title: "Kapan OpenRouter tetap pilihan yang tepat",
    intro: "Kadang yang asli memang alat yang lebih baik.",
    rare: "Anda butuh model niche atau penyedia tertentu yang tidak dilayani siapa pun di daftar ini.",
    callout:
      "Banyak tim memakai dua: OpenRouter untuk model-model langka, kunci kedua untuk model tanpa sensor dan chat yang bisa dipakai seluruh tim.",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Apa alternatif OpenRouter terbaik?",
      a: "Tergantung apa yang kurang dari OpenRouter bagi Anda. Bobot abliterated dengan harga penyedia: OpenUncensored, Refuseless, atau NEAR AI Cloud. Katalog tanpa sensor terbesar: UncensoredLLM.ai atau Featherless. Bayar sesuai pemakaian dengan kripto: NanoGPT. Model milik Venice dan mode privasinya: Venice. Lokal dan gratis: Ollama. Model tanpa sensor, terbuka, dan mainstream plus media dan chat tim dalam satu kunci: {{appName}}.",
    },
    cheaper: {
      q: "Adakah alternatif OpenRouter yang lebih murah?",
      a: "Bandingkan harga per model, bukan biayanya. OpenRouter tidak menambahkan markup inferensi, OpenUncensored tidak mengambil komisi, serta Refuseless dan NEAR AI Cloud mencantumkan build abliterated termurah yang kami temukan. Di {{appName}} Anda membayar harga yang kami bayar plus markup {{markup}}%, dan setiap halaman model menampilkan harga per pesan.",
    },
    uncensored: {
      q: "Alternatif OpenRouter mana yang punya model tanpa sensor?",
      a: "OpenUncensored, Refuseless, NEAR AI Cloud, UncensoredLLM.ai, abliteration.ai, NanoGPT, Venice, uncensored.ai, Gab AI, dan {{appName}} semuanya menyediakan model tanpa sensor lewat API. {{appName}} saat ini punya {{apiUncensored}} di API-nya, model abliterated dan fine-tune berdampingan dengan {{ownModel}}.",
    },
    sdk: {
      q: "Bisakah saya tetap memakai kode OpenAI SDK saya?",
      a: "Bisa. Ganti base URL dan kunci API, sisanya tetap. ID model berbeda di tiap gateway, jadi ganti juga. Contoh: {{example}}.",
    },
    anthropic: {
      q: "Apakah ini bisa dipakai dengan Anthropic SDK dan coding agent?",
      a: "Di {{appName}}, bisa: Anthropic Messages API berjalan berdampingan dengan format OpenAI, jadi Claude Code dan agent lain terhubung dengan satu kunci, termasuk model tanpa sensor. OpenUncensored, Refuseless, NanoGPT, dan UncensoredLLM.ai juga mendukung Anthropic Messages. Venice tidak punya endpoint native dan mengarahkan Claude Code ke proxy lokal.",
    },
    free: {
      q: "Adakah alternatif OpenRouter yang gratis?",
      a: "Ollama gratis jika perangkat keras Anda sanggup menampung modelnya. OpenRouter sendiri punya 11 model gratis dengan batas harian, dan Infermatic punya paket web gratis. {{appName}} memberi kredit chat gratis setiap bulan, API terbuka dengan pembelian pertama Anda.",
    },
    apiLink: "API LLM tanpa sensor: ID model, kode, dan batas",
    veniceLink: "Perbandingan alternatif Venice AI",
    nanoGptLink: "Perbandingan alternatif NanoGPT",
    keysLink: "Kelola kunci API Anda",
  },
  cta: {
    title: "Satu kunci. Semua model. Lebih sedikit penolakan.",
    subtitle:
      "Coba modelnya di chat dulu, {{guestCredits}} kredit gratis per bulan, tanpa perlu akun.",
    start: "Coba model tanpa sensor",
    docs: "Baca dokumentasi API",
  },
};
