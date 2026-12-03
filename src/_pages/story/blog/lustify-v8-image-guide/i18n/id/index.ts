import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Panduan Lustify v8: Kontrol, Harga, Batasan | {{appName}}",
    description:
      "Apa itu Lustify v8, kontrol mana yang berfungsi di {{appName}}, alur kerja potret, harga per gambar, dan kapan Chroma atau Qwen Edit Uncensored lebih cocok.",
    category: "Panduan Model",
    imageAlt: "{{appName}}: panduan model gambar Lustify v8",
    keywords:
      "Lustify v8, Lustify, Lustify SDXL, Lustify v8 Venice, Lustify APEX, model gambar tanpa sensor, AI gambar tanpa sensor, uncensored image model, SDXL tanpa sensor, Lustify vs Chroma, prompt Lustify, setting Lustify, potret AI fotorealistis, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Model",
    readTime: "7 menit baca",
    title: "Lustify v8: apa itu dan cara memakainya dengan benar",
    subtitle:
      "Model gambar SDXL tanpa sensor dari Venice.ai, di sini {{price}} per gambar. Kontrol yang berfungsi, alur kerja potret, dan kapan sebaiknya memilih model lain.",
  },
  intro: {
    lead: "Lustify v8 adalah versi 8 dari LUSTIFY!, checkpoint SDXL buatan komunitas yang terbit di Civitai dan dibuat untuk gambar dewasa fotorealistis tanpa sensor. Di {{appName}}, model ini berjalan lewat Venice.ai di tingkat Tanpa sensor kami: tanpa blur dan tanpa lapisan penolakan dari kami, {{credits}} kredit ({{price}}) per gambar.",
    p2: "Panduan ini tidak membahas konten eksplisit. Isinya: apa model ini, kontrol apa saja yang benar-benar Anda dapat di sini, alur kerja potret yang rapi, batasannya, dan perbandingannya dengan model gambar tanpa sensor lain yang memakai saldo yang sama.",
    unavailable:
      "Lustify v8 sedang tidak aktif di instance ini. Fakta di bawah menjelaskan modelnya; tabel perbandingan hanya memuat model yang aktif.",
  },
  identity: {
    title: "Identitas model: faktanya",
    intro:
      "Dicek pada 3 Desember 2026 terhadap daftar model live Venice, halaman model di Civitai, dan registri model kami sendiri.",
    base: "Basis: Stable Diffusion XL 1.0. Civitai mencantumkan v8 dengan nama APEX, terbit April 2026. Venice juga punya Lustify SDXL dan Lustify v7 sebagai model terpisah; {{appName}} hanya menyediakan v8.",
    provider:
      "Penyedia: Venice.ai. Daftar model Venice menandai Lustify v8 sebagai uncensored dan memberinya trait most_uncensored.",
    input:
      "Input: hanya teks. Satu gambar per permintaan, dikirim dalam format WebP.",
    prompt:
      "Prompt: maksimal 1.500 karakter. Batas ini ditetapkan Venice. Prompt yang lebih panjang ditolak sebelum ada biaya apa pun.",
    steps:
      "Steps: Venice memakai 30 secara default, maksimal 50. Jumlah steps tidak bisa diubah di {{appName}}.",
    price:
      "Harga: {{credits}} kredit ({{price}}) per gambar, yaitu harga Venice ditambah markup kami {{markup}}%. 1 kredit = {{creditValue}}.",
    tier: "Tingkat: Tanpa sensor. Akses terbuka setelah konfirmasi usia 18+ satu kali.",
    modelPage: "Halaman model Lustify v8: spesifikasi dan harga",
  },
  controls: {
    title: "Kontrol yang benar-benar sampai ke model",
    intro:
      "Halaman generator gambar menampilkan kolom yang dipakai model lain. Untuk Lustify v8, hanya ini yang diteruskan.",
    colControl: "Kontrol",
    colStatus: "Status",
    colEffect: "Yang terjadi",
    status: {
      works: "Berfungsi",
      noEffect: "Tidak berpengaruh",
      notAvailable: "Tidak tersedia",
    },
    rows: {
      prompt: {
        name: "Prompt",
        effect: "Satu-satunya yang dilihat model. Maksimal 1.500 karakter.",
      },
      aspect: {
        name: "Rasio aspek",
        effect:
          "Dibulatkan ke ukuran terdekat dari lima pilihan: {{sizes}}. Bisa juga lewat chat: tulis “potret” atau “2:3”.",
      },
      quality: {
        name: "Kualitas",
        effect:
          "Tidak dikirim ke Venice untuk model ini. Gambar dan harganya tidak berubah.",
      },
      reference: {
        name: "Gambar referensi",
        effect:
          "Lustify hanya menerima teks. Gambar yang dilampirkan ditolak dengan pesan yang jelas, tidak pernah dibuang diam-diam.",
      },
      negative: {
        name: "Negative prompt",
        effect:
          "Generator gambar tidak punya kolom negative prompt. Tulis apa yang Anda inginkan, bukan apa yang ingin dihilangkan.",
      },
      seed: {
        name: "Seed, steps, CFG, sampler",
        effect:
          "Ditetapkan oleh penyedia. Prompt yang sama dua kali menghasilkan dua gambar berbeda.",
      },
      upscale: {
        name: "Upscale",
        effect:
          "Venice menjual upscale 2x dan 4x di API-nya sendiri. {{appName}} tidak menyediakannya untuk model ini.",
      },
    },
  },
  workflow: {
    title: "Alur kerja: potret kreatif yang tidak eksplisit",
    intro:
      "Contoh brief: potret editorial untuk sampul cerita pendek. Tidak ada yang eksplisit. Yang Anda lihat di bawah adalah input yang Anda tulis. Hasilnya berbeda di setiap percobaan, jadi nilailah dengan mata Anda sendiri.",
    steps: {
      open: {
        title: "Buka generator dengan Lustify v8",
        body: "Tautan di bawah membuka generator gambar dengan Lustify v8 sudah terpilih. Di chat mana pun, “pakai Lustify v8” juga bisa.",
      },
      prompt: {
        title: "Tulis prompt dengan urutan tetap",
        body: "Subjek, pakaian, latar, cahaya, kamera. Satu ide per frasa, dipisah koma. Checkpoint SDXL lebih cocok dengan frasa pendek yang deskriptif daripada kalimat panjang.",
      },
      ratio: {
        title: "Pilih 2:3 untuk sampul",
        body: "2:3 berarti 1024×1536 piksel. Wallpaper ponsel: 9:16, yaitu 1024×1792. Banner: 16:9, yaitu 1792×1024.",
      },
      iterate: {
        title: "Ubah satu hal per percobaan",
        body: "Tanpa seed, setiap percobaan menghasilkan gambar baru. Ganti satu frasa saja (cahaya, lensa, warna) supaya Anda tahu apa yang mengubah hasilnya. {{runs}} percobaan memakan {{tenRuns}} kredit ({{tenRunsPrice}}).",
      },
      keep: {
        title: "Edit gambar terbaik dengan model edit",
        body: "Lustify tidak bisa menerima gambar Anda sebagai input. Untuk mengganti pakaian atau latar pada gambar yang Anda simpan, lampirkan di chat lalu sebut Qwen Edit Uncensored atau FireRed Image Edit.",
      },
    },
    exampleLabel: "Contoh prompt (input Anda, bukan output model)",
    example:
      "photoreal portrait of a woman in her forties, grey wool fisherman sweater, standing on a harbor wall at dusk, wind in her hair, soft rim light from the left, 85mm lens look, shallow depth of field, muted blue and amber colors",
    exampleNote:
      "Sekitar 230 karakter, jauh di bawah batas 1.500. Rasio aspek 2:3. Prompt sengaja dibiarkan dalam bahasa Inggris.",
    generatorLink: "Buka generator gambar dengan Lustify v8",
  },
  decide: {
    title: "Kapan Lustify v8 cocok, dan kapan tidak",
    intro: "Pilih berdasarkan pekerjaannya, bukan labelnya.",
    useTitle: "Pakai Lustify v8 untuk",
    use: {
      people:
        "Manusia fotorealistis: wajah, kulit, tubuh, cahaya alami. Konten dewasa atau bukan, tanpa lapisan penolakan dan tanpa blur dari kami.",
      volume:
        "Banyak variasi dengan biaya kecil: {{credits}} kredit per gambar berarti {{runs}} percobaan cukup {{tenRuns}} kredit.",
    },
    skipTitle: "Pilih model lain untuk",
    skip: {
      styles:
        "Ilustrasi, lukisan, anime: Chroma mencakup lebih banyak gaya, dan Venice menerima prompt hingga 7.500 karakter untuknya.",
      edit: "Mengubah gambar yang sudah Anda punya: Qwen Edit Uncensored dan FireRed Image Edit menerima gambar sebagai input.",
      text: "Tulisan, logo, poster: catatan model kami menilai Lustify lemah dalam menulis teks di gambar. Model terbuka dan mainstream lebih bagus untuk ini.",
      scenes:
        "Adegan ramai dengan banyak orang: catatan kami juga menilainya lemah di adegan kompleks. Cukup satu atau dua subjek per prompt.",
    },
  },
  compare: {
    title: "Model gambar tanpa sensor dengan saldo yang sama",
    intro:
      "Langsung dari registri kami, termurah dulu. Harga sudah termasuk markup kami {{markup}}%. 1 kredit = {{creditValue}}.",
    colModel: "Model",
    colInput: "Input",
    colCredits: "Kredit / gambar",
    colBestFor: "Paling cocok untuk",
    inputText: "Teks",
    inputEdit: "Teks atau gambar",
    bestFor: {
      lustify: "Manusia fotorealistis",
      chroma: "Gaya seni, prompt panjang",
      qwenEdit: "Edit tanpa sensor pada gambar Anda sendiri",
      fireRed: "Edit presisi, sisa gambar tidak tersentuh",
      other: "Lihat halaman model",
    },
    allLink: "Semua model gambar dengan tingkat filter dan harga",
  },
  limits: {
    title: "Batasannya, apa adanya",
    intro: "Ketahui dulu sebelum mengeluarkan kredit.",
    textOnly:
      "Teks masuk, gambar keluar. Tanpa gambar referensi, tanpa inpainting, tanpa kunci wajah.",
    noSeed:
      "Tidak ada kontrol seed. Anda tidak bisa mengulang gambar yang persis sama, jadi simpan yang Anda suka.",
    prompt:
      "1.500 karakter per prompt. Pangkas kata sifat dulu sebelum memangkas subjek.",
    weak: "Catatan model kami menilainya lemah untuk teks di gambar, adegan kompleks, dan gaya seni.",
    commercial:
      "Penggunaan komersial: katalog kami menandainya terbatas karena lisensi komunitas, dan halaman Civitai memuat syarat lisensi dari pembuatnya sendiri. Baca keduanya sebelum menjual apa pun yang dibuat dengannya.",
    law: "Kami tidak memasang filter, jadi tanggung jawab hukum ada pada Anda. Gambar seksual anak di bawah umur ilegal di mana pun. Di banyak negara, gambar seksual orang sungguhan yang dibuat tanpa persetujuan juga ilegal.",
    callout:
      "Tanpa sensor berarti kami tidak menambahkan filter. Bukan berarti modelnya jago dalam segala hal. Pakai untuk hal yang paling dikuasainya.",
  },
  faq: {
    title: "FAQ",
    what: {
      q: "Apa itu Lustify v8?",
      a: "Versi 8 dari checkpoint LUSTIFY!, yang di Civitai bernama APEX: fine-tune Stable Diffusion XL buatan komunitas untuk gambar dewasa fotorealistis. Di {{appName}}, model ini berjalan lewat Venice.ai dengan biaya {{credits}} kredit per gambar.",
    },
    free: {
      q: "Bisakah saya mencoba Lustify v8 gratis?",
      a: "Bisa, selama kredit gratis masih ada. {{guestCredits}} kredit per bulan tanpa akun cukup untuk {{freeImages}} gambar Lustify v8. Setelah itu, paket mulai dari {{subPrice}} per bulan.",
    },
    chroma: {
      q: "Lustify v8 atau Chroma?",
      a: "Lustify v8 untuk manusia fotorealistis. Chroma untuk variasi: ilustrasi, lukisan, fantasi, dan prompt hingga 7.500 karakter. Di sini Chroma berharga {{chromaCredits}} kredit per gambar, jadi jalankan satu prompt di keduanya lalu bandingkan.",
    },
    reference: {
      q: "Bisakah Lustify v8 memakai foto referensi atau mempertahankan wajah yang sama?",
      a: "Tidak. Model ini hanya menerima teks. Untuk bekerja dari gambar Anda sendiri, pakai Qwen Edit Uncensored atau FireRed Image Edit.",
    },
    negative: {
      q: "Apakah Lustify v8 mendukung negative prompt atau seed?",
      a: "Tidak di {{appName}}. Seed, steps, sampler, dan CFG ditetapkan oleh penyedia. Yang Anda atur adalah prompt dan rasio aspek.",
    },
    versions: {
      q: "Apakah Lustify v8 sama dengan Lustify SDXL atau v7?",
      a: "Tidak. Venice mencantumkan Lustify SDXL, Lustify v7, dan Lustify v8 sebagai model terpisah. {{appName}} hanya menyediakan v8.",
    },
    commercial: {
      q: "Bolehkah saya menjual gambar buatan Lustify v8?",
      a: "Cek dua hal dulu: katalog kami menandainya terbatas karena lisensi komunitas, dan halaman Civitai memuat syarat lisensi pembuatnya. Kalau ragu, jangan dijual.",
    },
    roleplayLink:
      "Gambar karakter untuk cerita Anda: panduan roleplay tanpa sensor",
    abliteratedLink: "Model abliterated vs tanpa sensor: bedanya",
    faqLink: "FAQ AI tanpa sensor: jawaban langsung",
    pricingLink: "Lihat paket langganan dan paket kredit",
  },
  sources: {
    title: "Sumber",
    intro: "Sumber primer, dicek pada 3 Desember 2026.",
    items: {
      veniceModels:
        "API Venice, daftar model gambar live: spesifikasi Lustify v8, batas prompt, steps, harga.",
      civitai:
        "Civitai, halaman model LUSTIFY!: versi, model dasar, syarat lisensi.",
      registry:
        "Registri model kami (open source): tingkat, input, harga penyedia.",
      integration:
        "Integrasi Venice kami (open source): ukuran piksel, pengecekan batas prompt, apa yang dikirim.",
    },
  },
  cta: {
    title: "Tulis prompt-nya. Jalankan.",
    subtitle:
      "Lustify v8 langsung terpilih. {{credits}} kredit per gambar, tanpa blur dari kami.",
    generate: "Buka Lustify v8",
    models: "Bandingkan model gambar",
  },
};
