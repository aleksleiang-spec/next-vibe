import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 5.3 Uncensored: Flash atau Versi Penuh? | {{appName}}",
    description:
      "GLM 5.3 Uncensored vs GLM 5.3 Flash Uncensored: kecepatan, harga per pesan, konteks, dan input gambar, plus ID model yang sudah dicek untuk chat dan API.",
    category: "Panduan Model",
    imageAlt:
      "GLM 5.3 Flash Uncensored dan GLM 5.3 Uncensored dibandingkan dari kecepatan, biaya, dan konteks",
    keywords:
      "GLM 5.3 uncensored, GLM 5.3 tanpa sensor, GLM 5.3 Flash uncensored, GLM 5.3 abliterated, glm-5.3-uncensored, glm-5.3-flash-uncensored, GLM uncensored, API GLM 5.3 uncensored, ID model GLM 5.3, Z.ai GLM 5.3, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Model",
    readTime: "7 menit baca",
    title: "GLM 5.3 tanpa sensor: Flash atau model penuh?",
    subtitle:
      "{{count}} versi GLM 5.3 tanpa sensor. Satu cepat dan murah, satu lagi untuk pekerjaan berat. Pilih berdasarkan kecepatan, harga, dan konteks, lalu panggil dengan ID yang benar.",
  },
  intro: {
    lead: "GLM 5.3 adalah model reasoning dari Z.ai, dan versi tanpa sensornya menjawab hal yang ditolak model aslinya. Ada dua versi, dan masing-masing menyelesaikan masalah yang berbeda.",
    p2: "GLM 5.3 Flash Uncensored adalah pilihan harian: {{flashPrice}} per pesan acuan, dan bisa membaca gambar. GLM 5.3 Uncensored adalah model penuh seharga {{fullPrice}}: hanya teks, lebih lambat, lebih kuat untuk pekerjaan berat. Di bawah ini: angka live, tabel keputusan, contoh kerja, dan ID yang benar-benar berfungsi di Z.ai, Hugging Face, dan {{appName}}.",
  },
  models: {
    title: "Model GLM 5.3 di {{appName}}",
    intro:
      "Versi tanpa sensor dulu, lalu model asli yang menjadi dasarnya. Langsung dari katalog kami.",
    colModel: "Model",
    colId: "ID model",
    colParams: "Parameter",
    colContext: "Konteks",
    colTools: "Tool call",
    colPrice: "Per pesan",
    colChat: "Coba",
    chatLink: "Chat dengan {{model}}",
    yes: "Ya",
    no: "Tidak",
    unknown: "Tidak ada di katalog",
    paramsValue: "{{count}}B",
    footnote:
      "Harga satu pesan acuan, sudah termasuk markup {{markup}}% kami. Label di bawah tiap nama menunjukkan cara versi itu dibuat tanpa sensor. Parameter adalah total bobot; Flash hanya memakai sebagian kecilnya per token.",
  },
  decide: {
    title: "Pilih yang mana: kecepatan, biaya, konteks",
    intro:
      "Enam kriteria. Kebanyakan orang memakai Flash dan baru pindah untuk tugas berat.",
    colCriterion: "Kriteria",
    speed: {
      label: "Kecepatan",
      flash:
        "Lebih cepat. GLM-5.3-Flash dari Z.ai punya 320B bobot, tetapi hanya mengaktifkan 18B per token.",
      full: "Lebih lambat. Z.ai tidak mempublikasikan berapa parameter yang diaktifkan model penuh per token.",
    },
    cost: {
      label: "Biaya",
      flash: "{{flashPrice}} per pesan acuan.",
      full: "{{fullPrice}} per pesan acuan.",
    },
    context: {
      label: "Konteks",
      flash:
        "1M token. Z.ai mencantumkan output maksimal 128K untuk model dasarnya.",
      full: "1M token. Z.ai mencantumkan output maksimal 128K untuk model dasarnya.",
    },
    images: {
      label: "Gambar",
      flash: "Bisa membaca gambar.",
      full: "Hanya teks.",
    },
    reasoning: {
      label: "Reasoning",
      flash:
        "Selalu aktif. Z.ai menyediakan effort low, high, dan max; mode berpikir tidak bisa dimatikan.",
      full: "Selalu aktif, dengan level effort yang sama. Siapkan jeda lebih lama sebelum jawaban muncul.",
    },
    bestFor: {
      label: "Paling cocok untuk",
      flash: "Chat harian, volume tinggi, screenshot, loop tool, draf.",
      full: "Kode yang sulit, analisis panjang, tulisan panjang saat kualitas lebih penting dari kecepatan.",
    },
    callout:
      "Kami belum mempublikasikan pengukuran latensi. Ukur sendiri keduanya dengan prompt Anda: input sama, kedua ID, lalu bandingkan waktu tunggu dan hasilnya.",
  },
  example: {
    title: "Contoh kerja: satu tugas untuk masing-masing",
    intro:
      "Dua tugas ilustrasi. Keduanya menunjukkan varian mana yang cocok, bukan apa yang akan dijawab model.",
    flashTitle: "Screenshot plus config: {{flashName}}",
    flashTask:
      'Contoh input: screenshot dialog error dan isi docker-compose.yml yang ditempel, dengan pertanyaan "Baris mana yang menyebabkan error ini, dan bagaimana cara memperbaikinya?"',
    flashWhy:
      "Tugas ini butuh input gambar, sedangkan model penuh hanya menerima teks. Flash juga menjawab lebih cepat dan harganya {{flashPrice}} per pesan acuan.",
    fullTitle: "Tiga kontrak panjang: {{fullName}}",
    fullTask:
      'Contoh input: tiga kontrak pemasok yang ditempel, total sekitar 150 halaman, dengan instruksi "Sebutkan setiap klausul yang saling bertentangan antar kontrak ini, lengkap dengan nomor pasalnya."',
    fullWhy:
      "Murni teks, panjang, dan menuntut ketelitian: inilah alasan memakai model penuh. Keduanya membaca 1M token, tetapi model yang lebih besar yang layak dipercaya untuk analisis panjang dan cermat.",
    chatLink: "Chat dengan {{model}}",
    apiTitle: "Jalankan keduanya lewat API",
    apiIntro:
      "Kirim prompt yang sama ke kedua ID, lalu bandingkan jawaban dan pemakaian token. Pembelian pertama membuka API key, paket mulai {{apiSubPrice}} per bulan.",
    apiPrompt:
      "Jelaskan dalam lima poin bagaimana DNS resolver menemukan alamat IP sebuah domain, lalu sebutkan satu kesalahan konfigurasi yang umum.",
    docsLink: "Dokumentasi API: endpoint, key, parameter",
  },
  identifiers: {
    title: "ID terverifikasi",
    intro:
      "Tiga tempat, tiga cara penamaan. Setiap ID di bawah sudah dicek ke sumbernya.",
    colVariant: "Varian",
    colZai: "API Z.ai (asli)",
    colHf: "Hugging Face (bobot asli)",
    colOurs: "{{appName}} (tanpa sensor)",
    flash: "GLM 5.3 Flash",
    full: "GLM 5.3",
    none: "Tidak tersedia",
    base: "ID Z.ai dan repo Hugging Face adalah model asli, lengkap dengan penolakannya. Halaman Flash di Z.ai juga mencantumkan glm-5.3-flashx dan glm-5.3-flashx-legal; keduanya juga model asli. Hugging Face mencantumkan bobot Flash di bawah lisensi MIT.",
    local:
      "Menjalankannya sendiri: ada build GGUF abliterated buatan komunitas untuk keduanya di Hugging Face, misalnya dari huihui-ai. Flash saja butuh sekitar {{flashQ4}} GB untuk bobotnya di 4-bit, jauh melampaui PC gaming.",
    noGpuLink: "Jalankan LLM tanpa sensor online, tanpa GPU",
  },
  builds: {
    title: "Satu nama, build berbeda",
    intro:
      '"GLM 5.3 Uncensored" bukan satu file. Tiap host menyajikan build-nya sendiri.',
    venice:
      "Venice menyebut GLM 5.3 Flash Uncensored miliknya sebagai varian abliterated dari GLM-5.3 Flash yang bisa membaca gambar dan teks.",
    nano: "NanoGPT menyebut listing Flash-nya sebagai fine-tune tanpa sensor dan menyebut GLM 5.3 Uncensored versi penuhnya eksperimental, dengan kemungkinan perilaku aneh atau kualitas yang tidak konsisten.",
    ours: "{{appName}} bisa menyajikan satu ID model lewat lebih dari satu host. Katalog kami melabeli kedua ID sebagai abliterated.",
    callout:
      "Panjang jawaban maksimal tergantung host yang melayani request. Context window tetap 1M token.",
    explainerLink: "Model abliterated vs tanpa sensor, dijelaskan",
  },
  compare: {
    title: "Berdampingan",
    intro: "Flash lawan versi penuh, dan masing-masing lawan model aslinya.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "Yang tidak diperbaiki GLM tanpa sensor",
    intro: "Penolakan hilang. Selebihnya tetap sama.",
    experimental:
      "Build penuh masih eksperimental. Sesekali akan muncul jawaban aneh; jalankan ulang kalau ada yang terasa janggal.",
    thinking:
      "Mode berpikir tidak bisa dimatikan. Pertanyaan pendek pun tetap melewati jeda reasoning dulu.",
    worldview:
      "Pandangan dunia tetap. Abliteration menghapus penolakan, bukan kecenderungan data latihnya. Untuk sudut pandang lain: {{ownModel}} dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menghasilkan model dengan opini politik yang berlawanan.",
    facts:
      "Fakta bisa salah. Menghapus penolakan tidak menambah pengetahuan. Cek ulang hal yang penting.",
    callout:
      "Model tanpa sensor terbuka setelah konfirmasi usia 18+ satu kali. Apa yang Anda lakukan dengan jawabannya adalah keputusan Anda.",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Varian GLM 5.3 tanpa sensor mana yang sebaiknya saya pakai?",
      a: "Mulai dengan {{flashName}}: lebih cepat, lebih murah, bisa membaca gambar. Pindah ke {{fullName}} untuk pekerjaan teks panjang yang menuntut, seperti review kode atau analisis kontrak.",
    },
    ids: {
      q: "Apa ID model GLM 5.3 tanpa sensor?",
      a: "Di {{appName}}: {{flashId}} dan {{fullId}}, di chat maupun lewat API. ID milik Z.ai sendiri, glm-5.3-flash dan glm-5.3, adalah model asli yang masih menolak.",
    },
    abliterated: {
      q: "Apakah GLM 5.3 Uncensored itu abliterated?",
      a: "Katalog kami melabeli kedua build sebagai abliterated. Tiap host menggambarkan build-nya secara berbeda: Venice menyebut build Flash-nya abliterated, NanoGPT menyebut listing Flash-nya fine-tune.",
    },
    local: {
      q: "Bisakah saya menjalankan GLM 5.3 tanpa sensor secara lokal?",
      a: "Ada build GGUF abliterated buatan komunitas di Hugging Face, tetapi Flash saja butuh sekitar {{flashQ4}} GB bobot di 4-bit. Build yang di-host tidak memerlukan hardware itu.",
    },
    api: {
      q: "Apakah ada API GLM 5.3 tanpa sensor?",
      a: "Ada. Kedua ID berjalan di endpoint yang kompatibel dengan OpenAI dan Anthropic di {{appName}}. Pembelian pertama membuka API key, paket mulai {{apiSubPrice}} per bulan.",
    },
    free: {
      q: "Bisakah saya mencobanya gratis?",
      a: "Bisa. {{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter.",
    },
    directoryLink: "Semua model abliterated, dengan konteks dan harga",
    apiLink: "API LLM tanpa sensor: model, key, kode",
    deepseekLink: "DeepSeek tanpa sensor: perbandingan build-nya",
  },
  sources: {
    title: "Sumber",
    intro:
      "Sumber primer, dicek pada {{checked}}. Harga dan ID di {{appName}} diambil dari katalog live kami.",
    zaiFull: "Dokumentasi Z.ai: GLM-5.3 (konteks, output, reasoning)",
    zaiFlash: "Dokumentasi Z.ai: GLM-5.3-Flash (parameter, input, ID)",
    hfFull: "Hugging Face: bobot zai-org/GLM-5.3",
    hfFlash: "Hugging Face: bobot dan lisensi zai-org/GLM-5.3-Flash",
    veniceFlash: "Venice.ai: halaman model GLM 5.3 Flash Uncensored",
    nanoFull: "NanoGPT: listing GLM 5.3 Uncensored",
    nanoFlash: "NanoGPT: listing GLM 5.3 Flash Uncensored",
    hfSearch: "Hugging Face: build GLM 5.3 abliterated buatan komunitas",
  },
  cta: {
    title: "GLM 5.3. Tanpa penolakan.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa perlu akun. Mulai dengan {{flashName}}.",
    start: "Chat dengan GLM 5.3 Flash Uncensored",
    models: "Bandingkan semua model",
  },
};
