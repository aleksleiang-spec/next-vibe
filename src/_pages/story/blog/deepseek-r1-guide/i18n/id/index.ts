import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "DeepSeek R1 Tahun 2026: Masih Layak? Ini Penggantinya",
    description:
      "DeepSeek R1 masih online, tapi bukan lagi yang terbaik dari DeepSeek. Apa itu R1, apa yang diubah V4 Pro dan V4.1 Flash, dan build tanpa sensor penggantinya.",
    category: "Panduan model",
    imageAlt: "DeepSeek R1 di samping model DeepSeek V4 terbaru",
    keywords:
      "DeepSeek R1, DeepSeek R1 2026, DeepSeek R1 vs V4, DeepSeek R1 tanpa sensor, alternatif DeepSeek R1, DeepSeek V4 Pro, DeepSeek V4.1 Flash, DeepSeek tanpa batasan, DeepSeek abliterated, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan model",
    readTime: "6 menit baca",
    title: "DeepSeek R1 tahun 2026: masih layak, atau saatnya pindah?",
    subtitle:
      "Apa itu R1, posisinya di katalog kami sekarang, dan model DeepSeek mana yang dibuka sebagai gantinya. Spesifikasi dan harga live untuk kelimanya.",
  },
  intro: {
    lead: "DeepSeek R1 membuat model penalaran terbuka jadi arus utama di awal 2025. Model ini masih berjalan di {{appName}}, tetapi kami mencantumkannya sebagai model lama: model DeepSeek yang lebih baru mengerjakan tugas yang sama dengan konteks lebih besar dan harga lebih rendah.",
    p2: "Kalau Anda mencari DeepSeek tanpa sensor, R1 bukan jawabannya. Ia ada di tingkat Open kami, dengan batasan lebih sedikit dari ChatGPT tetapi penolakan hasil pelatihannya masih ada. Build tanpa sensor di bawah sudah membuang penolakan itu.",
  },
  answer: {
    title: "Jawaban singkat",
    status:
      "{{r1Name}} masih berfungsi, sekitar {{r1Price}} per pesan, konteks {{r1Context}} token, hanya teks. Kami menandainya sebagai model lama.",
    instead:
      "Untuk penalaran berat, pakai {{proName}}. Untuk kerja harian yang murah, {{flashName}} sekitar {{flashPrice}} per pesan.",
    uncensored:
      "Untuk DeepSeek tanpa penolakan, pakai {{uncensoredName}} sekitar {{uncensoredPrice}} per pesan, setelah konfirmasi usia 18+ satu kali.",
  },
  what: {
    title: "Apa itu R1",
    intro: "Dari model card resmi DeepSeek.",
    release:
      "Dirilis DeepSeek pada Januari 2025 sebagai model penalaran open-weight dengan lisensi MIT.",
    size: "Model mixture-of-experts: total 671B parameter, sekitar 37B aktif per token.",
    update:
      "Diperbarui pada Mei 2025 sebagai R1-0528, versi yang kami pakai hari ini.",
    thinking:
      "Ia menuliskan penalarannya sebelum menjawab. Itu membantu untuk matematika dan logika, dan menambah token output di setiap balasan.",
  },
  models: {
    title: "R1 dan lini DeepSeek saat ini",
    intro:
      "Tingkat, parameter, konteks, input gambar, dan harga per pesan, dibaca live dari registri kami saat halaman ini dimuat.",
    colModel: "Model",
    colTier: "Tingkat",
    colParams: "Parameter",
    colContext: "Konteks",
    colImages: "Membaca gambar",
    colPrice: "Per pesan",
    legacy: "Lama: tetap online, digantikan model yang lebih baru",
    reasoning: "Ditandai untuk penalaran",
    paramsValue: "{{count}}B",
    unknown: "Tidak dipublikasikan",
    yes: "Ya",
    no: "Tidak",
    footnote:
      "Nama model menautkan ke halaman spesifikasi lengkap. Per pesan artinya satu pesan referensi di rute termurah yang kami layani.",
  },
  switch: {
    title: "Pindah ke mana",
    intro: "Pilih berdasarkan untuk apa Anda memakai R1.",
    reasoning: {
      title: "Penalaran berat, matematika, kode panjang: {{proName}}",
      body: "1,6T parameter dan konteks {{proContext}} token, dibuat untuk analisis seluruh codebase dan pekerjaan bertahap. Sekitar {{proPrice}} per pesan.",
    },
    cheap: {
      title: "Pertanyaan harian dan kode cepat: {{flashName}}",
      body: "Ditandai cepat, membaca gambar, sekitar {{flashPrice}} per pesan: lebih murah dari R1 untuk kebanyakan chat.",
    },
    uncensored: {
      title: "Tanpa penolakan: {{uncensoredName}}",
      body: "DeepSeek V4.1 Flash yang penolakannya dihapus. Pengetahuan sama, tanpa ceramah. {{csfName}} adalah build abliterated kedua yang ditandai untuk penalaran.",
    },
    keep: {
      title: "Kapan R1 masih masuk akal",
      body: "Anda punya prompt yang disetel untuk R1 dan butuh perilaku yang persis sama, atau Anda membandingkan hasil lama. Selain itu, pindah saja.",
    },
    callout:
      "Kami belum menjalankan benchmark sendiri antara R1 dan V4. Saran pindah ini mengikuti tag registri, konteks, dan harga, bukan leaderboard.",
  },
  censorship: {
    title: "Apakah DeepSeek R1 disensor?",
    intro:
      "Ya, dalam dua lapis, dan hanya satu yang tergantung di mana Anda menjalankannya.",
    app: "Aplikasi resmi DeepSeek menambahkan lapisan moderasi untuk topik yang sensitif di Tiongkok. Host lain, termasuk kami, tidak menjalankan lapisan itu.",
    model:
      "Modelnya sendiri dilatih untuk menolak dan mengalihkan sebagian permintaan. Itu sebabnya kami mencantumkan {{r1Name}} sebagai Open, bukan Tanpa sensor.",
    abliterated:
      "Build abliterated seperti {{uncensoredName}} membuang penolakan hasil pelatihan dari bobotnya. Selain itu tidak ada yang berubah.",
    worldview:
      "Abliteration mempertahankan pandangan dunia model dasarnya. Untuk opini politik yang berlawanan, tanya {{ownModel}}, yang dilatih dengan buku dan dokumen yang dilarang di internet mainstream.",
    deepLink: "DeepSeek tanpa sensor online: kedua lapis dijelaskan",
  },
  price: {
    title: "Biayanya",
    intro:
      "Semua model DeepSeek dibayar dari kredit yang sama dengan model lain. {{r1Name}} sekitar {{r1Price}} per pesan.",
    guest:
      "Tanpa akun: {{guestCredits}} kredit gratis per bulan, cukup untuk membandingkan R1 dengan penerusnya.",
    free: "Akun gratis: {{freeCredits}} kredit per bulan, {{maxCredits}} dengan newsletter.",
    plans:
      "Paket: {{planList}} per bulan. Setiap paket mencakup semua model DeepSeek.",
    consent:
      "Build tanpa sensor meminta konfirmasi usia 18+ satu kali sebelum pesan pertama.",
    pricingLink: "Lihat paket dan harga kredit",
    modelLink: "{{model}}: spesifikasi dan harga live",
  },
  faq: {
    title: "FAQ",
    still: {
      q: "Apakah DeepSeek R1 masih bisa dipakai?",
      a: "Bisa. {{r1Name}} berjalan di {{appName}} sekitar {{r1Price}} per pesan. Kami mencantumkannya sebagai model lama karena model DeepSeek yang lebih baru sudah menggantikannya.",
    },
    replaced: {
      q: "Apa pengganti DeepSeek R1?",
      a: "Katalog kami menyebut {{successor}} sebagai penerus untuk kerja harian. Untuk penalaran paling berat, {{proName}}. Keduanya punya konteks jauh lebih besar dari R1.",
    },
    uncensored: {
      q: "Apakah ada DeepSeek R1 tanpa sensor?",
      a: "Sebagai gantinya kami menyediakan build tanpa sensor dari DeepSeek V4.1 Flash yang lebih baru: {{uncensoredName}} dan {{csfName}}. Keduanya abliterated, jadi penolakan hasil pelatihannya hilang.",
    },
    free: {
      q: "Bisakah saya memakai DeepSeek gratis?",
      a: "Bisa. {{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun gratis. Cukup untuk banyak pesan di {{flashName}}.",
    },
    local: {
      q: "Bisakah saya menjalankan R1 di komputer sendiri?",
      a: "Model penuhnya punya 671B parameter dan butuh hardware server. Versi distilasi kecil bisa jalan lokal, tetapi itu model berbeda yang lebih lemah. Panduan GGUF kami menjelaskan cara menakar ukuran unduhan.",
    },
    api: {
      q: "Bisakah saya memanggil model ini lewat API?",
      a: "Bisa. Pembelian apa pun membuka API key, dan semua model di sini bisa dipakai lewat endpoint kami yang kompatibel dengan OpenAI.",
    },
    apiLink: "Quickstart API DeepSeek tanpa sensor",
    flashLink: "GLM 5.3 Flash vs DeepSeek V4.1 Flash, tanpa sensor",
    ggufLink: "Model GGUF abliterated: memilih kuantisasi",
  },
  sources: {
    title: "Sumber",
    intro:
      "Fakta rilis dibaca pada {{checked}}. Tingkat, spesifikasi, dan harga diambil dari registri kami saat halaman ini dirender.",
    r1Card:
      "Model card DeepSeek-R1: rilis Januari 2025, lisensi MIT, total 671B dan 37B parameter aktif.",
    r10528Card: "Model card DeepSeek-R1-0528: pembaruan Mei 2025.",
    deepseekDocs:
      "Dokumentasi API DeepSeek: model yang dilayani DeepSeek hari ini dengan nama mereka sendiri.",
    registry:
      "Registri model kami (open source): rute R1, tanda model lama, dan model DeepSeek saat ini.",
  },
  cta: {
    title: "Coba DeepSeek tanpa penolakan",
    subtitle:
      "{{uncensoredName}} di samping R1, dalam chat yang sama. {{guestCredits}} kredit gratis per bulan, tanpa perlu akun.",
    start: "Chat dengan DeepSeek tanpa sensor",
    models: "Bandingkan semua model",
  },
};
