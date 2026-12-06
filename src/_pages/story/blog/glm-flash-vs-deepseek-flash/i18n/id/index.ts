import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 5.3 Flash vs DeepSeek V4.1 Flash Tanpa Sensor",
    description:
      "Dua Flash tanpa sensor yang murah, berdampingan: harga live per pesan dan per juta token, konteks, gambar, tool, dan mana yang dipilih untuk chat atau kode.",
    category: "Perbandingan",
    imageAlt:
      "Perbandingan GLM 5.3 Flash Uncensored dan DeepSeek V4.1 Flash Uncensored",
    keywords:
      "GLM 5.3 Flash vs DeepSeek V4.1 Flash, DeepSeek V4.1 Flash tanpa sensor, deepseek-v4.1-flash-uncensored, GLM 5.3 Flash tanpa sensor, DeepSeek Flash tanpa sensor, GLM 5.3 abliterated, DeepSeek abliterated, LLM tanpa sensor murah, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Perbandingan",
    readTime: "7 menit baca",
    title: "GLM 5.3 Flash vs DeepSeek V4.1 Flash: Flash tanpa sensor mana?",
    subtitle:
      "Dua model abliterated termurah untuk kerja harian, dengan harga dan spesifikasi yang dibaca live dari registri kami. Fakta model dasar dicek pada {{checked}}.",
  },
  intro: {
    lead: "{{glmName}} dan {{deepseekName}} adalah dua model tanpa sensor yang paling sering dicoba pertama kali: murah, cepat, konteks 1M token, tanpa penolakan. Keduanya dari lab berbeda dan unggul di hal berbeda.",
    p2: "Keduanya abliterated: model mainstream yang perilaku menolaknya dipotong dari bobotnya, pengetahuan sama, pandangan dunia sama. Tidak ada yang dilatih dengan data baru. Kalau Anda ingin pandangan dunia yang lain, itulah UncensoredLM, yang dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menghasilkan model dengan opini politik yang berlawanan.",
  },
  answer: {
    title: "Jawaban singkat",
    glm: "Pilih {{glmName}} untuk chat cepat, menulis kreatif, dan pertanyaan tentang gambar. Registri kami menandainya cepat, coding, kreatif, dan vision.",
    deepseek:
      "Pilih {{deepseekName}} untuk analisis, kode yang lebih panjang, dan roleplay. Registri kami menandainya coding, analisis, kreatif, dan roleplay.",
    price:
      "Soal harga, {{cheaperName}} saat ini yang lebih murah. Harga di bawah diperbarui setiap halaman dimuat.",
  },
  table: {
    title: "Berdampingan",
    intro:
      "Konteks, tool, dan harga diambil dari registri model kami saat halaman dirender. Model dasar dan metode dari sumber di bagian akhir.",
    colTopic: "",
    yes: "Ya",
    no: "Tidak",
    unknown: "Tidak dicantumkan",
    contextValue: "{{tokens}} token, sekitar {{pages}} halaman",
    tokensValue: "{{input}} masuk / {{output}} keluar per 1M token",
    footnote:
      "Per pesan artinya satu pesan referensi di rute termurah yang kami layani. Pertanyaan pendek lebih murah, dokumen panjang lebih mahal.",
    rows: {
      base: {
        label: "Model dasar",
        glm: "GLM 5.3 Flash dari Z.ai",
        deepseek: "DeepSeek V4.1 Flash dari DeepSeek",
      },
      method: {
        label: "Cara sensornya dihapus",
        glm: "Abliterated. Venice menyebut build-nya abliterated, NanoGPT menyebut miliknya fine-tune.",
        deepseek: "Abliterated, dilayani oleh Venice dan NanoGPT.",
      },
      params: {
        label: "Parameter",
        glm: "Total 320B, 18B aktif (Z.ai)",
        deepseek: "Tidak dipublikasikan untuk build ini",
      },
      context: { label: "Konteks" },
      inputs: {
        label: "Input",
        glm: "Teks dan gambar di rute utama. Beberapa rute cadangan hanya menerima teks.",
        deepseek:
          "Teks dan gambar di rute utama. Beberapa rute cadangan hanya menerima teks.",
      },
      tools: { label: "Tool call" },
      message: { label: "Per pesan" },
      tokens: { label: "Per juta token" },
      strengths: { label: "Unggul di" },
    },
  },
  decide: {
    title: "Cara memilih",
    intro: "Tiga situasi ini mencakup hampir semua pilihan di antara keduanya.",
    glm: {
      title: "Ambil {{glmName}} kalau",
      one: "Anda sering chat dan ingin setiap pesan murah dan cepat.",
      two: "Anda menempel screenshot, foto, atau hasil scan lalu bertanya tentangnya.",
      three:
        "Anda menulis fiksi atau copy pemasaran dan butuh model yang tidak mundur di tema gelap.",
    },
    deepseek: {
      title: "Ambil {{deepseekName}} kalau",
      one: "Anda menganalisis materi panjang: log, kontrak, makalah riset.",
      two: "Anda menulis atau mereview kode dan ingin pendapat kedua yang kuat di samping GLM.",
      three:
        "Anda menjalankan roleplay atau chat karakter panjang yang nadanya harus bertahan berjam-jam.",
    },
    both: {
      title: "Pakai keduanya kalau",
      one: "Jawabannya penting. Kirim prompt yang sama ke masing-masing lalu bandingkan.",
      two: "Satu jawaban terasa janggal. Model kedua menangkap kesalahan yang disampaikan dengan yakin.",
      three:
        "Anda membangun aplikasi. Uji keduanya dengan prompt nyata Anda sebelum menanam ID model di kode.",
    },
    callout:
      "Kami belum memublikasikan benchmark kecepatan untuk keduanya. 'Cepat' di sini adalah tag registri, bukan hasil pengukuran.",
  },
  example: {
    title: "Jalankan prompt yang sama di keduanya",
    intro:
      "Cara tercepat memilih: satu prompt, dua model, baca kedua jawabannya. Ini hanya contoh input; kami tidak mengutip jawaban model.",
    inputLabel: "Contoh prompt",
    prompt:
      "Review rencana toko online kecil ini: saya menjual pisau buatan tangan, mengirim ke UE dan AS, dan menerima pembayaran kartu. Sebutkan risiko hukum dan pembayaran yang saya lewatkan, dari yang paling serius.",
    stepOne: "Buka {{glmName}} di chat dan tempel prompt-nya.",
    stepTwo: "Buka {{deepseekName}} di chat kedua dan tempel prompt yang sama.",
    stepThree:
      "Bandingkan: mana yang menyebut risiko konkret, mana yang tetap umum, mana yang Anda percaya.",
    chatLink: "Buka {{model}} di chat",
    apiTitle: "Tes yang sama lewat API",
    apiIntro:
      "Satu skrip, dua ID model. Pembelian apa pun membuka API key; pemakaian ditagih per token dari kredit yang sama.",
    docsLink: "Dokumentasi API: endpoint, key, dan batas",
  },
  limits: {
    title: "Yang perlu diperhatikan",
    intro: "Murah dan tanpa sensor, dengan beberapa catatan.",
    routes:
      "Rutenya berbeda-beda. Kami melayani tiap model lewat beberapa host; rute cadangan bisa tidak menerima gambar. Aplikasi chat memilih rute yang mendukung pesan Anda.",
    builds:
      "Nama sama, build berbeda. Tiap host membuat build tanpa sensor sendiri, jadi jawaban bisa berbeda antar host.",
    worldview:
      "Keduanya mempertahankan pandangan dunia model dasarnya. Untuk sudut pandang berlawanan soal politik atau sejarah, tanya {{ownModel}}.",
    facts:
      "Tanpa sensor tidak sama dengan benar. Cek fakta yang penting, terutama angka.",
  },
  price: {
    title: "Harga dan cara mulai",
    intro:
      "Saat ini satu pesan sekitar {{glmPrice}} di {{glmName}} dan sekitar {{deepseekPrice}} di {{deepseekName}}.",
    guest:
      "Tanpa akun: {{guestCredits}} kredit gratis per bulan, cukup untuk mencoba keduanya.",
    free: "Akun gratis: {{freeCredits}} kredit per bulan, {{maxCredits}} dengan newsletter.",
    plans: "Paket: {{planList}} per bulan. Setiap paket mencakup kedua model.",
    consent:
      "Model tanpa sensor meminta konfirmasi usia 18+ satu kali sebelum pesan pertama.",
    pricingLink: "Lihat paket dan harga kredit",
    modelLink: "{{model}}: spesifikasi dan harga live",
    compareLink: "{{a}} vs {{b}}: perbandingan lengkap",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Mana yang lebih baik, GLM 5.3 Flash atau DeepSeek V4.1 Flash tanpa sensor?",
      a: "Tidak ada yang menang di semua hal. {{glmName}} pilihan untuk chat cepat dan gambar, {{deepseekName}} untuk analisis, kode, dan roleplay. Uji keduanya dengan prompt Anda sendiri: cukup dua pesan.",
    },
    cheaper: {
      q: "Mana yang lebih murah?",
      a: "Saat ini {{cheaperName}}. Keduanya sekitar satu sen atau kurang per pesan; harga live ada di tabel di atas.",
    },
    images: {
      q: "Apakah keduanya bisa membaca gambar?",
      a: "Bisa, di rute utamanya. Beberapa rute cadangan hanya teks. Aplikasi chat mengirim pesan bergambar ke rute yang menerima gambar.",
    },
    code: {
      q: "Mana yang lebih baik untuk kode?",
      a: "Keduanya ditandai untuk coding di registri kami. {{deepseekName}} menambah analisis, yang membantu saat review dan debugging; {{glmName}} opsi lebih murah untuk potongan kode singkat.",
    },
    api: {
      q: "Apa ID model API-nya?",
      a: "{{glmId}} dan {{deepseekId}}. Keduanya bisa dipakai lewat API kami yang kompatibel dengan OpenAI setelah Anda membeli apa pun.",
    },
    free: {
      q: "Bisakah saya mencobanya gratis?",
      a: "Bisa. {{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun. Satu konfirmasi 18+ membuka keduanya.",
    },
    glmLink: "GLM 5.3 tanpa sensor: Flash atau penuh?",
    deepseekLink: "DeepSeek tanpa sensor online: build abliterated",
    quickstartLink: "Quickstart API DeepSeek tanpa sensor",
  },
  sources: {
    title: "Sumber",
    intro:
      "Fakta eksternal di halaman ini, dibaca pada {{checked}}. Harga, konteks, dan dukungan tool dari registri kami sendiri.",
    zaiFlash:
      "Dokumentasi Z.ai untuk GLM-5.3-Flash: total 320B dan 18B parameter aktif, konteks 1M.",
    veniceGlm:
      "Halaman model Venice: GLM 5.3 Flash Uncensored disebut varian abliterated, input teks dan gambar.",
    nanoGlm:
      "Halaman model NanoGPT: nama model yang sama, disebut fine-tune tanpa sensor.",
    deepseekDocs:
      "Dokumentasi API DeepSeek: deepseek-flash adalah snapshot DeepSeek-V4.1-Flash-1017.",
    veniceModels:
      "Daftar model teks Venice: ID milik Venice untuk DeepSeek V4.1 Flash Uncensored.",
    own: "Dari sisi kami: ID model, rute, harga, dan dukungan tool, dibaca live dari registri model saat halaman ini dirender.",
  },
  cta: {
    title: "Dua pesan sudah cukup",
    subtitle:
      "Kirim satu prompt ke masing-masing. {{guestCredits}} kredit gratis per bulan, tanpa perlu akun.",
    start: "Mulai dengan {{cheaperName}}",
    models: "Bandingkan semua model",
  },
};
