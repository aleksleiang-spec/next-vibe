import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Panduan Cepat API DeepSeek Uncensored | {{appName}}",
    description:
      "Panggil DeepSeek V4.1 Flash tanpa sensor lewat API yang kompatibel dengan OpenAI: ID model persis, contoh curl dan Python, aturan tagihan, dan error umum.",
    category: "Panduan Developer",
    imageAlt:
      "Request pertama ke API DeepSeek tanpa sensor, langkah demi langkah",
    keywords:
      "DeepSeek uncensored API, API DeepSeek uncensored, API DeepSeek tanpa sensor, DeepSeek tanpa sensor, DeepSeek 4.1 Flash uncensored API, DeepSeek V4.1 Flash abliterated API, DeepSeek abliterated API, ID model DeepSeek uncensored, DeepSeek uncensored OpenAI SDK, DeepSeek uncensored Python, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Developer",
    readTime: "8 menit baca",
    title: "API DeepSeek tanpa sensor: request pertama dalam lima menit",
    subtitle:
      "{{count}} build DeepSeek V4.1 Flash tanpa sensor dengan satu key yang kompatibel dengan OpenAI. ID persis, request siap tempel, dan error yang paling sering menggagalkan panggilan pertama.",
  },
  intro: {
    lead: "DeepSeek tanpa sensor berjalan di API {{appName}} dengan ID model {{modelId}}. Paket apa pun mulai {{subPrice}} per bulan membuka akses API. Konfirmasi usia 18+ sekali, buat key, ganti base URL di OpenAI SDK Anda. Itu saja setup-nya.",
    p2: "Halaman ini adalah panduan cepatnya. Isinya tiga langkah setup, ID model yang persis, request curl dan Python yang jalan, cara kerja tagihan, dan tabel error yang paling sering muncul pertama kali, masing-masing dengan solusinya. Untuk gambaran semua model tanpa sensor di API, baca panduan API LLM tanpa sensor.",
    access:
      "Perlu tahu dari awal: kredit gratis tidak berlaku di API. Paket apa pun, mulai {{subPrice}} per bulan, membuka aksesnya.",
    accessLink: "Lihat paket",
  },
  setup: {
    title: "Tiga langkah sebelum request pertama",
    intro:
      "Setiap langkah terkait satu kode error. Lewatkan satu, dan error itu yang akan muncul.",
    unlockTitle: "Buka API dengan pembelian",
    unlock:
      "Paket apa pun, mulai {{subPrice}} per bulan. Sebelum itu, setiap panggilan mengembalikan 402 dengan kode paid_plan_required.",
    consentTitle: "Konfirmasi usia 18+ sekali",
    consent:
      "Model tanpa sensor untuk orang dewasa. Konfirmasi sekali di halaman API key. Tanpa itu, request ke model tanpa sensor mengembalikan 403 uncensored_consent_required dan tidak dikenai biaya.",
    keysLink: "Buka API key",
    keyTitle: "Buat key dan jauhkan dari kode Anda",
    key: "Key diawali {{keyPrefix}}. Simpan key Anda di environment variable bernama {{envName}}, nama yang sama yang dibaca contoh di bawah.",
  },
  ids: {
    title: "{{count}} ID model untuk DeepSeek tanpa sensor",
    intro:
      "Salin ID persis seperti yang tertulis ke kolom model. Langsung dari registri model kami.",
    colModel: "Model",
    colId: "ID model",
    colContext: "Konteks",
    colTools: "Tool",
    colPrice: "Per pesan",
    yes: "Ya",
    no: "Tidak",
    footnote:
      "Per pesan berarti satu pertukaran acuan di rute termurah. API menagih per token. Hati-hati: {{stockId}} adalah DeepSeek asli di API yang sama, dengan penolakan bawaan pelatihannya masih utuh.",
  },
  code: {
    title: "Satu request, curl dan Python",
    intro:
      "Keduanya memakai {{modelId}}. Ganti dengan ID lain dari tabel untuk mengujinya.",
    prompt:
      "Jelaskan dalam lima poin bagaimana empat hari kerja seminggu memengaruhi tim software kecil. Sertakan satu argumen yang menentangnya.",
    curl: "curl",
    python: "OpenAI Python SDK",
    illustrative:
      "Prompt ini hanya contoh input. Kami tidak menampilkan jawaban model di sini: jalankan dan nilai sendiri hasilnya.",
    anthropic:
      "Pakai Anthropic SDK? Arahkan ke {{anthropicBaseUrl}} (URL yang sama tanpa /v1). SDK itu memanggil /v1/messages dengan key dan ID model yang sama.",
    list: "Cek ID mana saja yang bisa dipanggil key Anda",
  },
  which: {
    title: "Build mana yang dipanggil",
    intro:
      "Keduanya berasal dari model dasar yang sama. Bedanya ada di cara pembuatan dan input yang diterima.",
    venice:
      "ID {{id}}. Dilayani beberapa host upstream, dengan tool call. Sebagian rutenya menerima gambar, sebagian hanya teks. {{price}} per pesan acuan.",
    csf: "ID {{id}}. Build abliterated dari DeepSeek V4.1 Flash 1017 oleh developer jcartu: menurut model card-nya, arah penolakan dihapus dari bobot, tanpa fine-tune sama sekali. Hanya teks, dengan tool call. {{price}} per pesan acuan.",
    ruleDefault:
      "Default: mulai dengan ID pertama di tabel. ID itu punya rute upstream paling banyak.",
    ruleText:
      "Pipeline khusus teks: build mana pun bisa. Bandingkan keduanya dengan dua puluh prompt asli Anda sebelum memilih.",
    ruleTest:
      "Pindah build cukup ubah satu baris. Simpan ID model di config, bukan di kode.",
  },
  billing: {
    title: "Cara kerja tagihan di API",
    intro: "Satu saldo kredit untuk chat, media, dan setiap panggilan /v1.",
    tokens:
      "Panggilan ditagih per token, input dan output, dari kredit Anda. Harga di tabel adalah satu pesan acuan sebagai pembanding.",
    usage: "Setiap respons melaporkan biaya persisnya di",
    cap: "Setiap key bisa diberi batas belanja bulanan. Begitu habis, key itu menerima 402 sampai bulan berikutnya atau sampai batasnya dinaikkan.",
    free: "Kredit gratis dan bonus tidak pernah bisa membayar panggilan API. Akun gratis boleh membuat key, tetapi panggilan mengembalikan 402 paid_plan_required sampai pembelian pertama (paket mulai {{subPrice}} per bulan).",
    output:
      "Output dibatasi {{maxTokens}} token per request. Saldo yang menipis menurunkan batas itu lagi: API hanya menghasilkan sebanyak yang bisa dibayar kredit Anda.",
  },
  mistakes: {
    title: "Kesalahan umum di API dan solusinya",
    intro:
      "Baca kode error-nya dulu. Kode itu menunjukkan langkah mana yang gagal.",
    colSymptom: "Yang Anda lihat",
    colCause: "Penyebab",
    colFix: "Solusi",
    modelName: {
      symptom: "404 model_not_found",
      cause:
        "Nama model milik DeepSeek sendiri (deepseek-flash), atau ID yang disalin dari dokumentasi host lain.",
      fix: "Pakai ID dari tabel di atas, atau lihat daftar milik Anda dengan GET /v1/models.",
    },
    baseUrl: {
      symptom: "401 dari api.deepseek.com, atau halaman 404",
      cause:
        "Base URL masih mengarah ke DeepSeek, atau path /api/<locale>/v1 tidak ada.",
      fix: "Set base_url persis ke {{baseUrl}}.",
    },
    auth: {
      symptom: "401 missing_api_key atau invalid_api_key",
      cause:
        "Tidak ada header Authorization, salah ketik, atau key yang tidak diawali {{keyPrefix}}.",
      fix: "Kirim Authorization: Bearer diikuti key Anda.",
    },
    paid: {
      symptom: "402 paid_plan_required",
      cause: "Akun hanya punya kredit gratis atau bonus.",
      fix: "Beli paket apa pun, mulai {{subPrice}} per bulan.",
    },
    consent: {
      symptom: "403 uncensored_consent_required",
      cause: "Konfirmasi usia 18+ belum dilakukan.",
      fix: "Konfirmasi sekali di halaman API key. Tidak ada biaya yang ditagih.",
    },
    credits: {
      symptom: "402 insufficient_credits",
      cause:
        "Saldo tidak cukup untuk input plus balasan minimal, atau batas belanja key sudah habis.",
      fix: "Isi ulang saldo, atau naikkan batas key.",
    },
    history: {
      symptom: "Model lupa giliran sebelumnya",
      cause: "API ini stateless. Tidak ada yang disimpan antar panggilan.",
      fix: "Kirim riwayat pesan lengkap di setiap request.",
    },
    cutoff: {
      symptom: "Jawaban berhenti di tengah kalimat",
      cause:
        "max_tokens tercapai, batas {{maxTokens}} token, atau batas saldo.",
      fix: "Naikkan max_tokens dalam batas yang ada, atau isi ulang saldo.",
    },
    stock: {
      symptom: "Jalan, tapi model masih mengelak",
      cause: "Anda memanggil {{stockId}}, DeepSeek asli.",
      fix: "Ganti ke ID tanpa sensor dari tabel.",
    },
  },
  limits: {
    title: "Batasannya, apa adanya",
    intro: "Yang tidak diubah oleh build tanpa sensor.",
    refusals:
      "Penolakan berkurang, bukan nol. Model abliterated masih bisa menolak atau salah fakta. Uji dengan prompt asli Anda.",
    upstream:
      "Prompt Anda melewati kami menuju host upstream yang menyajikan model, di bawah ketentuan host tersebut. API tidak menyimpan thread chat, hanya catatan tagihan.",
    knowledge:
      "Pengetahuannya sama dengan DeepSeek V4.1 Flash asli. Menghapus penolakan tidak menambah fakta.",
    consent: "Langkah 18+ berlaku per akun, bukan per key.",
    callout:
      "Tanpa sensor berarti model menjawab. Apa yang Anda bangun dengannya tetap tunduk pada ketentuan layanan kami: tidak ada konten ilegal, tidak ada yang dimaksudkan untuk merugikan orang sungguhan.",
  },
  faq: {
    title: "FAQ",
    official: {
      q: "Apakah DeepSeek sendiri menyediakan API tanpa sensor?",
      a: "Tidak. API milik DeepSeek menyajikan model asli dengan nama deepseek-flash. Build tanpa sensor adalah editan pihak ketiga atas bobot terbuka DeepSeek, disajikan oleh host lain seperti {{appName}}.",
    },
    id: {
      q: "Apa ID model persis untuk DeepSeek V4.1 Flash tanpa sensor?",
      a: "{{modelId}}. Daftar lengkapnya ada di tabel di atas, dan GET /v1/models mengembalikan semua ID yang bisa dipanggil key Anda.",
    },
    free: {
      q: "Apakah ada API DeepSeek tanpa sensor yang gratis?",
      a: "Tidak di sini. Kredit gratis berlaku di aplikasi chat, tidak pernah di API. Paket apa pun, mulai {{subPrice}} per bulan, membuka API key.",
    },
    anthropic: {
      q: "Bisakah saya memakai Anthropic SDK atau Claude Code?",
      a: "Bisa. Set base URL ke {{anthropicBaseUrl}} dan pakai key serta ID model yang sama. Request-nya masuk ke /v1/messages.",
    },
    which: {
      q: "Build DeepSeek tanpa sensor mana yang sebaiknya saya pakai?",
      a: "Mulai dengan {{modelName}}: rute upstream paling banyak dan mendukung tool call. Build CSF hanya teks. Jalankan keduanya dengan prompt Anda sendiri dan simpan ID-nya di config.",
    },
    refuse: {
      q: "Apakah API DeepSeek tanpa sensor tidak pernah menolak?",
      a: "Jauh lebih jarang, bukan tidak pernah. Abliteration menghapus refleks penolakan hasil pelatihan, bukan kesalahan model. Uji dengan prompt asli Anda.",
    },
    apiLink: "API LLM tanpa sensor: semua model, paket, dan penyedia",
    deepseekLink:
      "DeepSeek tanpa sensor: apa yang benar-benar menghapus penolakannya",
    abliteratedLink: "Model abliterated vs tanpa sensor, dijelaskan",
    codingToolsLink: "Pakai API di coding tool",
  },
  sources: {
    title: "Sumber",
    intro:
      "Fakta eksternal di halaman ini, dibaca pada {{date}}. ID model, harga, batas, dan kode error berasal dari konfigurasi kami sendiri.",
    deepseekPricing:
      "Dokumentasi API DeepSeek: base URL https://api.deepseek.com, nama model deepseek-flash (DeepSeek-V4.1-Flash-1017).",
    openaiSdk: "OpenAI Python SDK: setup client dengan base_url dan api_key.",
    csfCard:
      "Model card build CSF: dasar DeepSeek-V4.1-Flash-1017, abliteration biprojected yang mempertahankan norm, tanpa fine-tune.",
    veniceModels:
      "Daftar model teks Venice: ID milik Venice untuk DeepSeek V4.1 Flash Uncensored mereka, yang berbeda dari ID kami.",
    own: "Dari sisi kami: registri model, gerbang /v1, dan kode error, dibaca live saat halaman ini dirender.",
  },
  cta: {
    title: "Coba di chat dulu. Lalu sambungkan ke kode.",
    subtitle:
      "{{modelName}} yang sama berjalan di aplikasi chat. Coba prompt Anda di sana, lalu salin {{modelId}} ke kode Anda.",
    chat: "Chat dengan DeepSeek tanpa sensor",
    docs: "Baca dokumentasi API",
  },
};
