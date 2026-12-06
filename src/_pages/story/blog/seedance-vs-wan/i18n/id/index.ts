import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedance 2.5 vs Wan 3.0: Pilih yang Mana? | {{appName}}",
    description:
      "Seedance 2.5, Seedance 2.5 Flash, atau Wan 3.0? Harga pekerjaan yang sama berdampingan, durasi, resolusi, kontrol frame, aturan penyedia, dan mana yang cocok.",
    category: "Perbandingan Model",
    imageAlt: "{{appName}}: perbandingan Seedance 2.5 vs Wan 3.0",
    keywords:
      "Seedance vs Wan, Seedance 2.5 vs Wan 3.0, Wan 3.0 vs Seedance 2.5, perbandingan Wan 3.0 Seedance 2.5, Seedance 2.5, Seedance 2.5 Flash, Wan 3.0, Seedance 2.5 uncensored, Wan 3 uncensored, model video AI terbaik, harga video AI per detik, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Perbandingan Model",
    readTime: "8 menit baca",
    title: "Seedance 2.5 vs Wan 3.0: mana yang pas untuk shot Anda",
    subtitle:
      "Dua keluarga model video, tiga rute, satu saldo. Harga untuk pekerjaan yang sama, spesifikasi yang penting bagi kreator, dan siapa yang memfilter apa.",
  },
  intro: {
    lead: "Jawaban singkat. Sketsa termurah: {{cheapSketch}}. Resolusi tertinggi di sini: {{hiResPick}}. Frame akhir terkunci: {{endFramePick}}. Semua {{count}} model berjalan di tingkat Terbuka kami dengan filter dari penyedianya, jadi tidak satu pun yang tanpa sensor di {{appName}}.",
    p2: "Di bawah: spesifikasi berdampingan dari registri kami, empat pekerjaan yang sama dihitung harganya di setiap model, rekomendasi untuk pekerjaan umum kreator, aturan penyedia di balik pencarian “uncensored”, dan batasannya.",
    unavailable:
      "Sebagian model ini sedang tidak aktif di instance ini. Tabel hanya memuat yang aktif.",
  },
  specs: {
    title: "Berdampingan",
    intro:
      "Dibaca langsung dari registri model kami. Tarif sudah termasuk markup kami {{markup}}%. 1 kredit = {{creditValue}}.",
    colSpec: "Spesifikasi",
    rows: {
      provider: "Dijalankan lewat",
      tier: "Tingkat filter di sini",
      input: "Input",
      frames: "Kontrol frame",
      length: "Durasi",
      resolution: "Resolusi",
      aspect: "Rasio aspek",
      audio: "Suara",
      negative: "Negative prompt",
      rateLow: "Kredit / detik, resolusi terendah",
      rateHigh: "Kredit / detik, resolusi tertinggi",
    },
    inputText: "Teks",
    inputImage: "Teks atau gambar awal",
    framesBoth: "Frame awal dan akhir",
    framesFirst: "Hanya frame awal",
    framesNone: "Tidak ada",
    seconds: "{{min}} sampai {{max}} dtk",
    audioYes: "Bawaan, setiap klip",
    audioNo: "Tanpa suara",
    negativeYes: "Dikirim",
    negativeNo: "Tidak dikirim",
    higherTiers:
      "OpenRouter juga mencantumkan tingkat 1080p dan 4K untuk Seedance 2.5. Rute kami belum menyediakannya, jadi tidak masuk tabel ini.",
  },
  jobs: {
    title: "Empat pekerjaan yang sama, dihitung di setiap model",
    intro:
      "Harga daftar per klip, sudah termasuk markup. Durasi disesuaikan dengan yang didukung tiap model.",
    colJob: "Pekerjaan",
    sketch: "Sketsa: {{seconds}} dtk di {{resolution}}",
    social: "Klip media sosial: {{seconds}} dtk di {{resolution}}",
    long: "Take panjang: {{seconds}} dtk di {{resolution}}",
    top: "Maksimal yang bisa di rute ini: klip terpanjang, resolusi tertinggi",
    topCell: "{{seconds}} dtk di {{resolution}}",
    note: "Rute OpenRouter menagih biaya nyata yang dilaporkan penyedia ditambah markup kami; rute Venice menagih tarif daftarnya. Tagihan akhir bisa sedikit berbeda dari angka ini. Job yang gagal atau ditolak tidak dikenai biaya.",
  },
  test: {
    title: "Uji sendiri sebelum memutuskan",
    intro:
      "Spesifikasi tidak memberi tahu tampilan mana yang Anda suka. Jalankan satu prompt di setiap model dengan pengaturan sketsa, lalu bandingkan.",
    label: "Contoh prompt uji (input Anda, bukan output model)",
    prompt:
      "Seekor rubah dari potongan kertas berjalan melintasi lanskap buku pop-up, kamera bergerak pelan ke kanan, cahaya hangat lampu meja, suara kertas berdesir pelan.",
    cost: "Satu sketsa di masing-masing dari {{count}} model berbiaya total {{testTotal}} kredit ({{testTotalPrice}}).",
    generatorLink: "Buka generator video",
  },
  picks: {
    title: "Model mana untuk pekerjaan apa",
    intro:
      "Aturan, bukan selera. Setiap rekomendasi dihitung dari spesifikasi di atas, jadi tetap benar saat daftar modelnya berubah.",
    pickLine: "Pilihan: {{names}}",
    none: "Tidak ada dari ketiganya di rute kami saat ini.",
    hiRes: {
      title: "Karya portofolio di resolusi tertinggi",
      body: "Saat klip itu sendiri adalah hasil akhirnya dan resolusi paling penting.",
    },
    endFrame: {
      title: "Shot yang harus berakhir di frame tertentu",
      body: "Loop, reveal, transisi ke shot berikutnya. Anda butuh kontrol frame akhir.",
    },
    wide: {
      title: "Cinemascope 21:9",
      body: "Bingkai lebar bergaya film dengan letterbox, tanpa perlu crop belakangan.",
    },
    sketch: {
      title: "Sketsa termurah",
      body: "Menguji gerakan dan framing dalam jumlah banyak sebelum render sungguhan.",
    },
    longCheap: {
      title: "Take panjang dengan budget kecil",
      body: "Harga daftar terendah untuk take panjang di 720p.",
    },
    negative: {
      title: "Anda mengandalkan negative prompt",
      body: "Hanya rute yang meneruskan kolom negative prompt ke penyedia.",
    },
  },
  claims: {
    title: "Klaim lab, dan apa yang disediakan rute kami",
    intro:
      "Deskripsi dari vendor, dicek pada 3 Desember 2026. Isinya menjelaskan modelnya, bukan apa yang Anda dapat di setiap layanan.",
    seedance:
      "ByteDance Seed menyebut Seedance 2.5 dibuat untuk cerita 30 detik, dengan kontrol referensi, editing, dan opsi memperpanjang klip dua kali.",
    wan: "OpenRouter menyebut Wan 3.0 mendukung text to video, image to video, dan video berbasis referensi, 2 sampai 30 detik, 480p sampai 1080p.",
    ours: "Di {{appName}}, ketiga rute menerima teks plus gambar awal; Seedance 2.5 dan Wan 3.0 juga menerima gambar akhir. Editing video, perpanjangan klip, dan video referensi tidak tersedia di sini.",
  },
  policy: {
    title: "“Seedance uncensored”, “Wan 3 uncensored”: aturan penyedia",
    intro:
      "Filter ditentukan oleh layanan yang menjalankan job. Dicek pada 3 Desember 2026:",
    ours: "Di {{appName}}: semua {{count}} model ada di tingkat Terbuka kami. Kami tidak menambah sensor sendiri, moderasi penyedia berlaku, dan job yang ditolak tidak dikenai biaya.",
    openrouter:
      "OpenRouter (Seedance 2.5 lewat ByteDance Seed, Wan 3.0 lewat Alibaba): syaratnya mewajibkan Anda mengikuti syarat model dan penyedia, dan mengizinkan OpenRouter menyaring input.",
    venice:
      "Venice.ai (rute kami untuk Seedance 2.5 Flash): daftar model publiknya menandai varian Wan 3.0 miliknya sebagai uncensored, tapi tidak untuk varian Seedance. Kami tidak menjalankan Wan 3.0 lewat Venice, jadi tanda itu tidak berlaku di {{appName}}.",
    takeaway:
      "Output tanpa sensor di {{appName}} saat ini berarti model chat tanpa sensor dan model gambar tanpa sensor khusus. Video eksplisit tidak tersedia.",
    lustifyLink: "Panduan Lustify v8: gambar fotorealistis tanpa sensor",
  },
  limits: {
    title: "Batasannya, apa adanya",
    intro: "Ketahui batasnya sebelum mengeluarkan kredit.",
    chat: "Di chat, durasi, resolusi, dan rasio aspek tetap default ({{chatSeconds}} detik). Halaman generator video bisa mengatur semuanya.",
    time: "Satu klip butuh sekitar satu menit sampai beberapa menit. Waktu habis tidak dikenai biaya.",
    stitch:
      "Satu klip per permintaan. Film yang lebih panjang Anda potong sendiri di editor.",
    taste:
      "Kami tidak memeringkat kualitas visual. Jalankan prompt uji dan nilai dengan mata Anda sendiri.",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Seedance 2.5 atau Wan 3.0: mana yang lebih bagus?",
      a: "Tergantung shot-nya. Resolusi tertinggi di sini: {{hiResPick}}. Frame akhir terkunci: {{endFramePick}}. Sketsa termurah: {{cheapSketch}}. Jalankan prompt yang sama di masing-masing dengan pengaturan sketsa, total {{testTotal}} kredit, lalu putuskan dengan mata sendiri.",
    },
    uncensored: {
      q: "Apakah Seedance 2.5 atau Wan 3.0 tanpa sensor?",
      a: "Tidak di {{appName}}. Semua {{count}} rute ada di tingkat Terbuka kami dengan filter penyedianya. Venice.ai menandai varian Wan 3.0 miliknya sebagai uncensored, tapi {{appName}} tidak menjalankan Wan 3.0 lewat Venice.",
    },
    flash: {
      q: "Apa bedanya Seedance 2.5 dan Seedance 2.5 Flash?",
      a: "Di sini, Flash berjalan lewat Venice.ai, hanya menerima frame awal, dan meneruskan negative prompt. Seedance 2.5 berjalan lewat OpenRouter dan menerima frame awal dan akhir. Bandingkan tarifnya di tabel di atas.",
    },
    length: {
      q: "Mana yang menghasilkan klip terpanjang?",
      a: "Ketiganya mencapai {{longest}} detik per klip di rute kami. Atur durasinya di halaman generator video; chat meminta {{chatSeconds}} detik.",
    },
    artist: {
      q: "Bolehkah klipnya dipakai untuk komersial?",
      a: "Halaman model kami menandai penggunaan komersial ketiganya sebagai belum jelas, karena syaratnya belum terkonfirmasi atau dibatasi oleh host. Baca syarat penyedia sebelum menjual karya yang dibuat dengannya.",
    },
    wanLink: "Panduan Wan 3.0: dari storyboard ke video",
    imageLink:
      "Generator gambar AI tanpa sensor: semua model dan harga per gambar",
    allLink: "Semua model video dibandingkan, lengkap dengan harga",
    faqLink: "FAQ AI tanpa sensor: jawaban langsung",
  },
  sources: {
    title: "Sumber",
    intro: "Sumber primer, dicek pada 3 Desember 2026.",
    items: {
      seed: "ByteDance Seed, halaman Seedance 2.5: deskripsi vendor, klip 30 detik, perpanjangan.",
      openrouterSeedance:
        "OpenRouter, halaman model Seedance 2.5: penyedia, input, tingkat resolusi, harga daftar.",
      openrouterWan:
        "OpenRouter, halaman model Wan 3.0: penyedia, input, durasi, harga daftar.",
      openrouterTerms:
        "Syarat layanan OpenRouter: syarat model dan penyedia berlaku, penyaringan input.",
      veniceModels:
        "API Venice, daftar model video live: spesifikasi Seedance 2.5 Flash, tanda uncensored.",
      registry:
        "Registri model video kami (open source): rute, tingkat, durasi, tarif.",
    },
  },
  cta: {
    title: "Jalankan ujinya. Lalu pilih.",
    subtitle:
      "Ketiga model dalam satu saldo, dengan kontrol penuh di halaman generator video.",
    generate: "Buka generator video",
    wan: "Baca panduan Wan 3.0",
  },
};
