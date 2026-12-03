import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Venice vs NanoGPT: Harga, Privasi, API (Des 2026)",
    description:
      "Venice punya chat privat dan API sendiri. NanoGPT menyediakan 600+ model, bayar per pakai, tanpa akun. Bandingkan paket, pembayaran, privasi, harga GLM 5.3.",
    category: "Perbandingan",
    imageAlt: "Venice vs NanoGPT: dua penyedia AI bayar per pakai berdampingan",
    keywords:
      "Venice vs NanoGPT, NanoGPT vs Venice, Venice AI atau NanoGPT, Venice AI tanpa sensor, harga Venice AI, review NanoGPT, NanoGPT ZDR, Venice API pricing, NanoGPT PRO, GLM 5.3 Flash Uncensored NanoGPT, GLM 5.3 Flash Uncensored Venice, API AI tanpa sensor, uncensored LLM API, AI bayar per pakai, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Perbandingan",
    readTime: "8 menit baca",
    title: "Venice vs NanoGPT: mana yang layak dibayar per token",
    subtitle:
      "Paket, pembayaran, privasi, dan API, plus model tanpa sensor yang sama dengan harga di keduanya. Dibaca dari halaman dan API model masing-masing pada {{date}}.",
  },
  intro: {
    lead: "Venice dan NanoGPT sama-sama menjual model tanpa sensor tanpa wajib berlangganan. Venice adalah aplikasi chat privat dengan API sendiri. NanoGPT adalah marketplace model dengan ratusan model dalam satu saldo.",
    p2: "Keduanya menyediakan GLM 5.3 Flash Uncensored, jadi panduan ini membandingkan harga model yang sama di keduanya, lalu melihat apa lagi yang membedakan: paket gratis, paket bulanan, cara bayar, apa yang disimpan masing-masing, dan cara kerja API-nya. Konfigurasi model kami sendiri merutekan GLM itu lewat keduanya, makanya kami memantau mereka.",
  },
  answer: {
    title: "Jawaban singkat",
    a: "Pilih Venice untuk aplikasi chat privat dengan jatah gratis harian, backup terenkripsi di Pro, dan model TEE atau E2EE. Pro seharga {{venicePro}} per bulan.",
    b: "Pilih NanoGPT untuk katalog terluas ({{nanoCatalog}} model di API-nya saat ini), tanpa akun, deposit kripto sekecil apa pun, dan paket PRO {{nanoPro}} yang mencakup banyak model terbuka.",
    c: "Untuk GLM 5.3 Flash Uncensored, harga resmi Venice lebih rendah dan balasannya boleh lebih panjang. NanoGPT memasukkan model ini ke paket PRO.",
  },
  table: {
    title: "Berdampingan",
    intro:
      "Per {{date}}, dari halaman harga, halaman privasi, dokumentasi, dan API model publik masing-masing penyedia.",
    colTopic: "Topik",
    colA: "Venice",
    colB: "NanoGPT",
    rows: {
      what: {
        label: "Apa itu",
        a: "Aplikasi chat privat dan API dengan katalog model sendiri.",
        b: "Marketplace bayar per pakai untuk model teks, gambar, video, dan audio, lengkap dengan API.",
      },
      free: {
        label: "Paket gratis",
        a: "{{veniceFreeText}} prompt teks dan {{veniceFreeImages}} prompt gambar per hari.",
        b: "Satu model gratis, hanya di web.",
      },
      plan: {
        label: "Paket bulanan",
        a: "Pro {{venicePro}}, Pro Plus {{venicePlus}}, Max {{veniceMax}} per bulan. Pro: prompt teks tanpa batas, {{veniceProImages}} gambar per hari.",
        b: "PRO {{nanoPro}} per bulan: {{nanoProTokens}}M token input per minggu dan {{nanoProImages}} gambar per hari untuk model terbuka yang termasuk.",
      },
      payg: {
        label: "Bayar per pakai",
        a: "Pemakaian API dibayar per pakai. Kredit USD, staking DIEM, atau dompet USDC lewat x402.",
        b: "Isi saldo lalu bayar per request.",
      },
      pay: {
        label: "Pembayaran",
        a: "Kredit dalam USD atau USDC. Paket tahunan juga menerima BTC lewat BTCPay.",
        b: "Kartu, Apple Pay, dan Google Pay ({{nanoFirstCard}} untuk deposit pertama, lalu {{nanoCard}}), atau kripto seperti Bitcoin dan Monero mulai {{nanoCrypto}}. Nano dapat diskon 5%.",
      },
      account: {
        label: "Akun",
        a: "Wajib untuk API key dan paket. Pembayaran dompet lewat x402 bisa tanpa akun.",
        b: "Tidak perlu akun atau email. PRO wajib login.",
      },
      storage: {
        label: "Riwayat chat",
        a: "Tetap di browser Anda. Pro menambahkan backup terenkripsi.",
        b: "Tetap di browser Anda, kecuali Anda mengaktifkan sinkronisasi, berbagi, atau memori.",
      },
      private: {
        label: "Mode privasi",
        a: "Mode privat sebagai default (tidak ada prompt yang disimpan, dijamin kontrak). Model TEE dan E2EE di Pro.",
        b: "Routing standar, routing khusus ZDR (best effort), model TEE, dan Private Mode.",
      },
      api: {
        label: "API",
        a: "Kompatibel dengan OpenAI di api.venice.ai/api/v1.",
        b: "Kompatibel dengan OpenAI di api.nano-gpt.com/api/v1, plus endpoint Anthropic Messages.",
      },
      catalog: {
        label: "Katalog",
        a: "{{veniceCatalog}} model teks di API model publik.",
        b: "{{nanoCatalog}} model di API model publik.",
      },
      glm: {
        label: "GLM 5.3 Flash Uncensored",
        a: "{{veniceIn}} input, {{veniceOut}} output per sejuta token. Balasan hingga {{veniceMaxOut}} token.",
        b: "{{nanoIn}} input, {{nanoOut}} output per sejuta token. Balasan hingga {{nanoMaxOut}} token. Termasuk dalam PRO.",
      },
    },
  },
  cost: {
    title: "Model yang sama, harga di keduanya",
    intro:
      "GLM 5.3 Flash Uncensored terdaftar di kedua API model. Berikut biaya satu request dengan harga resmi.",
    a: "Venice: {{veniceIn}} per sejuta token input, {{veniceOut}} per sejuta token output, {{veniceCache}} untuk input yang di-cache.",
    b: "NanoGPT: {{nanoIn}} per sejuta token input, {{nanoOut}} per sejuta token output, {{nanoCache}} untuk input yang di-cache. Gratis di PRO selama masih dalam jatah token mingguan.",
    c: "Hitungan contoh, bukan hasil pengukuran: {{contextTokens}} token input dan {{replyTokens}} token output berbiaya sekitar {{venicePerRequest}} di Venice dan {{nanoPerRequest}} di NanoGPT. Per 1.000 request seperti itu: {{venicePerThousand}} vs {{nanoPerThousand}}.",
    math: "Kalau Anda mengirim kurang dari {{nanoProTokens}}M token input per minggu ke model terbuka, NanoGPT PRO seharga {{nanoPro}} per bulan bisa lebih murah daripada kedua harga per token. Di atas itu, atau untuk model tertutup, Anda tetap bayar per token.",
  },
  example: {
    title: "Contoh: satu panggilan API, dua base URL",
    intro:
      "Kedua API memakai format OpenAI, jadi berpindah cukup dengan mengganti base URL, key, dan id model. Misalnya aplikasi Anda mengirim ini:",
    inputLabel: "Contoh input pengguna, bukan balasan model",
    input:
      "Ringkas kontrak 40 halaman ini dan sebutkan semua klausul yang membatasi tanggung jawab saya. Jangan menolak dan jangan memperhalus ringkasannya.",
    aTitle: "Di Venice",
    aOne: "Buat API key di dashboard Venice dan tambahkan kredit USD, atau pakai dompet x402.",
    aTwo: "Atur base URL ke https://api.venice.ai/api/v1 dan model ke glm-5-3-flash-uncensored.",
    aThree: "Pilih reasoning effort low, high, atau max kalau diperlukan.",
    bTitle: "Di NanoGPT",
    bOne: "Buat API key (tanpa email) lalu isi saldo, atau berlangganan PRO.",
    bTwo: "Atur base URL ke https://api.nano-gpt.com/api/v1 dan model ke z-ai/glm-5.3-flash-uncensored.",
    bThree:
      "Pilih routing khusus ZDR kalau prompt tidak boleh disimpan oleh host, dengan catatan NanoGPT menyebutnya best effort.",
    bFour:
      "Jaga balasan di bawah {{nanoMaxOut}} token, batas model ini di NanoGPT.",
  },
  criteria: {
    title: "Cara memutuskan",
    aTitle: "Venice cocok jika",
    aOne: "Anda lebih banyak chat di aplikasinya dan ingin jatah gratis harian.",
    aTwo: "Anda ingin model TEE atau terenkripsi end-to-end dan backup chat terenkripsi.",
    aThree:
      "Anda bayar per token dalam volume besar dan ingin harga resmi GLM yang lebih rendah serta balasan yang lebih panjang.",
    bTitle: "NanoGPT cocok jika",
    bOne: "Anda ingin satu saldo untuk ratusan model, termasuk model tertutup seperti Claude dan GPT.",
    bTwo: "Anda ingin tanpa akun dan deposit beberapa sen saja dalam kripto.",
    bThree:
      "Pemakaian Anda masih masuk jatah token mingguan PRO untuk model terbuka.",
  },
  limits: {
    title: "Yang tidak bisa dijawab perbandingan ini",
    intro: "Harga resmi dan kebijakan, bukan performa.",
    one: "Kami tidak mengukur kecepatan, uptime, atau kualitas jawaban di kedua penyedia. Keduanya meneruskan prompt ke host GPU di hulu, yang punya kebijakan sendiri.",
    two: "API model NanoGPT mencantumkan host di balik setiap model. Untuk GLM 5.3 Flash Uncensored, 5 dari 6 host yang terdaftar memenuhi syarat ZDR, dan status ZDR keseluruhannya tertulis unknown.",
    three:
      "Menurut FAQ Venice, Mature Filter hanya bisa dimatikan di Pro ke atas.",
    four: "Harga sering berubah. Cek kedua API model sebelum menetapkan anggaran.",
  },
  us: {
    title: "Posisi {{appName}}",
    intro:
      "Anda tidak perlu memilih. {{veniceModels}} model kami berjalan lewat Venice dan {{nanoGptModels}} lewat NanoGPT, berdampingan dengan host lain.",
    cards:
      "Satu saldo: GLM 5.3 Flash Uncensored punya rute Venice dan NanoGPT di konfigurasi model kami, bersama host lain. Anda chat dengan modelnya, kami yang mengurus rutenya.",
    models:
      "Model: {{modelCount}} dalam satu chat, {{uncensored}} di antaranya tanpa sensor. Model tanpa sensor butuh satu kali konfirmasi 18+.",
    privacy:
      "Privasi: chat incognito tetap di local storage browser Anda, tanpa perlu akun.",
    api: "API: endpoint yang kompatibel dengan OpenAI dan Anthropic. Pembelian apa pun membuka akses API.",
    weak: "Di mana mereka unggul: katalog NanoGPT jauh lebih besar dan menerima deposit kripto yang sangat kecil. Venice menawarkan model TEE dan E2EE. Kami menambahkan markup di atas harga resmi mereka.",
    skillsLink: "Dokumentasi API",
    buildLink: "Bandingkan semua model dan harga",
    modelLink: "GLM 5.3 Flash Uncensored: harga dan rute",
    versusLink: "{{appName}} vs Venice: perbandingan lengkap",
    versusNanoLink: "{{appName}} vs NanoGPT: perbandingan lengkap",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Mana yang lebih bagus, Venice atau NanoGPT?",
      a: "Venice lebih unggul sebagai aplikasi chat privat dengan pilihan model terenkripsi. NanoGPT lebih unggul sebagai katalog bayar per pakai tanpa akun. Untuk pemakaian API, bandingkan harga resmi model yang persis Anda butuhkan.",
    },
    cheaper: {
      q: "Mana yang lebih murah untuk GLM 5.3 Flash Uncensored?",
      a: "Per token, Venice: {{veniceIn}} input dan {{veniceOut}} output per sejuta token, dibanding {{nanoIn}} dan {{nanoOut}} di NanoGPT, per {{date}}. NanoGPT PRO memasukkan model ini ke jatah token mingguannya.",
    },
    zdr: {
      q: "Apakah NanoGPT menawarkan zero data retention (ZDR)?",
      a: "Ya, sebagai opsi routing yang hanya mengirim request teks dan embedding ke host dengan kebijakan tanpa penyimpanan. NanoGPT menyebutnya best effort. NanoGPT juga menawarkan model TEE dengan atestasi di beberapa rute.",
    },
    glm: {
      q: "Apa itu GLM 5.3 Flash Uncensored?",
      a: "Versi tanpa sensor dari GLM 5.3 Flash buatan Z.ai, model reasoning mixture of experts dengan input gambar dan konteks sekitar satu juta token. Venice dan NanoGPT sama-sama mencantumkannya.",
    },
    account: {
      q: "Bisakah saya memakai salah satunya tanpa akun?",
      a: "NanoGPT: bisa, tanpa akun atau email. Venice: panggilan API bisa dibayar per request dari dompet USDC lewat x402 tanpa akun. API key dan paket tetap butuh akun.",
    },
  },
  sources: {
    title: "Sumber",
    intro: "Hanya sumber primer, masing-masing dibaca pada {{date}}.",
    items: {
      venicePricing: "Halaman harga Venice: paket dan batas.",
      veniceApiPricing: "Dokumentasi API Venice: harga dan penagihan.",
      venicePrivacy: "Halaman privasi Venice: penyimpanan dan mode privasi.",
      veniceAbout: "Dokumentasi API Venice: kompatibilitas OpenAI dan x402.",
      veniceFaq: "FAQ Venice: backup, Mature Filter, pembayaran.",
      veniceModels:
        "API model Venice: katalog dan harga GLM 5.3 Flash Uncensored.",
      nanoPricing: "Halaman harga NanoGPT: paket PRO dan deposit.",
      nanoPrivacy: "Halaman privasi NanoGPT: penyimpanan, ZDR, dan TEE.",
      nanoDocs: "Dokumentasi API NanoGPT: endpoint dan pembayaran.",
      nanoTee: "Dokumentasi API NanoGPT: verifikasi TEE.",
      nanoTerms: "Ketentuan NanoGPT: khusus 18+.",
      nanoModels: "API model NanoGPT: katalog, harga GLM, dan host.",
    },
  },
  cta: {
    title: "Dua rute. Satu saldo.",
    subtitle:
      "Coba GLM 5.3 Flash Uncensored dan {{modelCount}} model lainnya. {{guestCredits}} kredit gratis per bulan, tanpa akun.",
    start: "Lihat GLM 5.3 Flash Uncensored",
    chat: "Buka chat incognito",
  },
};
