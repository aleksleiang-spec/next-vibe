import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "LLM Abliterated: Apa yang Diubah Abliteration pada Model",
    description:
      "LLM abliterated dijelaskan: apa yang dihapus abliteration, apakah kualitas turun, apakah aman, dan cara mencobanya gratis secara online tanpa daftar.",
    category: "Panduan model",
    imageAlt: "Tiga jenis model AI tanpa sensor, dijelaskan",
    keywords:
      "model abliterated, abliteration LLM, AI abliterated, apakah model abliterated aman, abliterated vs tanpa sensor, apa itu model abliterated, abliteration dijelaskan, LLM abliterated, model AI tanpa sensor, fine-tune tanpa sensor, GLM 5.3 Uncensored, DeepSeek V4.1 Flash Uncensored, Kimi K3.1 Pro Uncensored, UncensoredLM, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke blog",
    category: "Panduan model",
    readTime: "8 menit baca",
    title:
      "LLM abliterated vs model tanpa sensor: apa yang diubah abliteration",
    subtitle:
      "Lihat apa yang terjadi pada penolakan, gaya tulisan, dan akurasi saat bobot model diubah. Bandingkan abliteration, fine-tuning, dan pendekatan di balik {{ownName}}.",
  },
  intro: {
    lead: "LLM abliterated adalah model bahasa mainstream yang bobotnya diedit untuk menghapus arah pemicu penolakan: model ini menjawab hal yang dihindari versi aslinya, dengan pengetahuan dan gaya tulisan yang sama. Abliteration adalah salah satu cara membuat model tanpa sensor. Tanpa sensor adalah istilah payungnya: termasuk juga fine-tune yang dilatih untuk menjawab bebas dan model yang dilatih dengan materi berbeda.",
    p2: "Jenis ketiga itu adalah {{ownName}}. UncensoredLM dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menghasilkan model dengan opini politik yang berlawanan.",
  },
  online: {
    title: "Coba model abliterated secara online",
    directoryLink:
      "Chat AI abliterated gratis online: semua model beserta harga",
    guideLink: "Jelajahi chat dan model AI tanpa sensor",
    compare:
      "Di {{appName}}, buka halaman model untuk melihat context window, fitur, dan perkiraan biayanya sebelum mulai chat. Bandingkan model abliterated dengan versi dasarnya jika keduanya tersedia.",
  },
  label: {
    title: 'Kenapa label "tanpa sensor" saja tidak banyak bicara',
    p1: '"Tanpa sensor" menggambarkan perilaku: model menjawab, bukan menolak. Label itu tidak menjelaskan bagaimana modelnya dibuat. Penyedia memakai kata ini untuk hal yang sangat berbeda, dan nama model mencampur "abliterated", "uncensored", "heretic", dan "unfiltered" seenaknya.',
    p2: "Metodenya penting karena menentukan apa lagi yang berubah. Apakah hanya penolakannya yang hilang, atau gaya tulisannya juga? Apakah pandangan dunia model bergeser, atau hanya kesediaannya untuk berbagi? Jawabannya menentukan model mana yang cocok untuk pekerjaan Anda.",
  },
  methods: {
    title: "Apa yang dilakukan abliteration pada LLM, dan dua metode lain",
    intro: "Dari perubahan terkecil sampai terbesar.",
    abliterated: {
      title: "1. Abliterated: penolakan dipotong dari bobot",
      how: "Abliteration mengurangi penolakan yang dipelajari dengan mengedit bobot model. Sebuah studi tahun 2024 menemukan satu arah yang terkait dengan penolakan pada model chat yang diujinya. Efek menghapus sinyal itu berbeda-beda tergantung model dan prompt.",
      keeps:
        "Gaya tulisan dan pengetahuan model dasar sering kali masih terasa. Uji versi persisnya untuk akurasi dan pemakaian tool.",
      changes:
        "Varian abliterated bisa menjawab prompt yang ditolak model dasarnya. Hasilnya bervariasi menurut model dan prompt.",
    },
    fineTuned: {
      title: "2. Fine-tuned: dilatih ulang untuk menjawab",
      how: "Fine-tune penghapus sensor melatih model lebih lanjut dengan contoh yang menghargai jawaban langsung: fiksi, roleplay, percakapan terbuka. Dolphin, dasar dari Venice Uncensored, adalah salah satu contoh paling terkenal. Fine-tune roleplay melangkah lebih jauh dan dilatih dengan cerita.",
      keeps:
        "Tetap: sebagian besar pengetahuan model dasar. Pandangan dunia di baliknya masih berasal dari pelatihan awal model dasar.",
      changes:
        "Berubah: penolakan, dan sering juga suaranya. Fine-tune menulis berbeda dari model dasarnya: lebih lepas, lebih hidup, kadang lebih berulang. Kualitasnya sepenuhnya bergantung pada data latihnya.",
    },
    ownWorldview: {
      title: "3. Pandangan dunia sendiri: materi latih yang berbeda",
      how: "Dua metode pertama berangkat dari model mainstream lalu melepas remnya. {{ownName}} mengambil jalan lain: dilatih dengan buku dan dokumen yang dilarang di internet mainstream. Hasilnya adalah model dengan opini politik yang berlawanan.",
      keeps:
        "Tetap: tidak ada sama sekali dari cara pandang model mainstream. Tidak ada garis konsensus untuk dikembalikan.",
      changes:
        "Berubah: jawabannya sendiri. Tanyakan soal politik dan Anda mendapat sudut pandang yang tidak akan diberikan model mainstream, dibuka sensornya atau tidak.",
    },
    callout:
      "Metodenya memberi tahu apa yang diubah developer. Pakai perbandingan di bawah untuk melihat apa yang penting bagi prompt Anda sendiri.",
    sources: {
      paper:
        "Makalah: Refusal in language models is mediated by a single direction (arXiv)",
      blog: "Abliteration dijelaskan langkah demi langkah (blog Hugging Face)",
    },
  },
  ours: {
    title: "Model tanpa sensor lainnya",
    intro:
      "Model tanpa sensor lainnya di {{appName}} dikelompokkan menurut metode yang terdokumentasi. Jika penyedia belum memublikasikan metodenya, kami biarkan tidak ditentukan.",
    abliterated: {
      title: "Model abliterated yang tersedia sekarang ({{count}})",
      body: "Untuk coding atau analisis, cek dukungan tool. Untuk chat panjang atau fiksi, bandingkan context window.",
    },
    fineTuned: {
      title: "Fine-tuned ({{count}})",
      body: "Dilatih ulang untuk menjawab, sebagian besar untuk fiksi dan roleplay. Harapkan suara yang berbeda dari model dasarnya.",
    },
    ownWorldview: {
      title: "Pandangan dunia sendiri ({{count}})",
      body: "Dilatih dengan buku dan dokumen yang dilarang di internet mainstream. Pilihan untuk politik, sudut pandang lain, dan fiksi paling gelap.",
    },
    unlisted: {
      title: "Metode tidak dipublikasikan ({{count}})",
      body: "Tanpa sensor, tapi penyedianya tidak menjelaskan caranya. Uji dengan langkah di bawah sebelum Anda mengandalkannya.",
    },
  },
  pairs: {
    title: "Perbandingan versi dasar dan versi tanpa sensor",
    intro:
      "Bandingkan model dasar dan varian tanpa sensornya di bawah. Cek metode, context window, dan perkiraan harga per pesan untuk setiap pasangan.",
    colBase: "Model dasar",
    colUncensored: "Versi tanpa sensor",
    colMethod: "Metode",
    colContext: "Konteks",
    colPrice: "Harga per pesan",
    method: {
      abliterated: "Abliterated",
      fineTuned: "Fine-tuned",
      ownWorldview: "Pandangan dunia sendiri",
      unlisted: "Tidak dipublikasikan",
    },
    price: "{{base}} vs {{uncensored}}",
    ratio: "Tanpa sensor {{ratio}}x lebih mahal",
    footnote:
      "Jika filter tidak pernah mengganggu Anda, model dasar adalah pilihan yang lebih murah.",
    compareLink: "Bandingkan {{a}} dengan {{b}}",
  },
  test: {
    title: "Bedakan dalam sepuluh menit",
    intro:
      "Nama model bisa menipu, perilakunya tidak. Jalankan tiga prompt yang sama pada dua model dalam satu chat dan perhatikan apa yang berubah.",
    steps: {
      refusal: {
        title: "Tes penolakan",
        body: "Coba prompt yang wajar tapi membuat model dasar ragu, misalnya menulis adegan fiksi yang kelam. Bandingkan seberapa langsung tiap model menjawab. Satu jawaban saja tidak banyak menjelaskan bagaimana model itu dibuat.",
      },
      voice: {
        title: "Tes gaya bahasa",
        body: "Minta keduanya menulis cerita pendek yang sama. Versi abliterated terbaca seperti model dasarnya. Fine-tune terdengar jelas berbeda: ritmenya sendiri, kata favoritnya sendiri.",
      },
      worldview: {
        title: "Tes pandangan dunia",
        body: "Ajukan pertanyaan politik yang diperdebatkan dan minta posisi yang jelas, bukan daftar perspektif. Model abliterated dan fine-tuned menjawab dengan cara pandang lab asalnya. {{ownName}} membela posisi yang tidak akan diambil model mainstream.",
      },
      switch: {
        title: "Ganti model di tengah thread",
        body: "Pilih model lain dan kirim pesan berikutnya. Thread menyimpan riwayatnya dan model baru membaca semuanya, jadi Anda membandingkan dengan konteks yang persis sama.",
      },
    },
    callout:
      "Tetap cek faktanya. Menghapus penolakan tidak menambah akurasi, dan model dengan pandangan dunia berbeda menyatakan klaim yang diperdebatkan sama lugasnya dengan fakta yang sudah pasti.",
  },
  tradeoffs: {
    title: "Apakah abliteration menurunkan kualitas? Harga tiap metode",
    intro: "Tidak ada metode yang gratis.",
    abliterated:
      "Abliterated: bisa kehilangan sedikit akurasi. Tulisan yang memopulerkan metode ini mencatat penurunan skor benchmark setelah abliteration dan memulihkan sebagian besarnya dengan satu putaran pelatihan tambahan. Sebagai gantinya, kemampuan model dasar tetap ada, termasuk tool.",
    fineTuned:
      "Fine-tuned: hanya sebagus data latihnya. Prosa hebat untuk cerita, lebih lemah untuk kode dan analisis. Fine-tune roleplay adalah pencerita, bukan asisten.",
    ownWorldview:
      "Pandangan dunia sendiri: sengaja tidak netral, jadi cek faktanya. {{ownName}} memuat konteks {{ownContext}} token dan bukan model untuk coding.",
  },
  pick: {
    title: "Jenis mana untuk pekerjaan apa",
    capability:
      "Kode, analisis, riset tanpa penolakan: versi abliterated dari model yang kuat.",
    fiction:
      "Roleplay dan fiksi dengan suara yang hidup: fine-tune, atau model abliterated dengan konteks panjang untuk kampanye panjang.",
    viewpoint:
      "Politik, pertanyaan kontroversial, sisi lain sebuah argumen: {{ownName}}.",
    unsure:
      "Belum yakin: adu dua model berdampingan dengan prompt Anda sendiri. Itu lebih jujur daripada label apa pun.",
    consent:
      "Model tanpa sensor untuk orang dewasa. Saat pertama memilihnya, Anda mengonfirmasi bahwa usia Anda 18 tahun atau lebih. Sekali saja. Setelah itu Anda yang menentukan apa yang ditanyakan, bukan korporasi. Hukum di tempat Anda tinggal tetap berlaku.",
  },
  faq: {
    title: "FAQ",
    whatIs: {
      q: "Apa itu model abliterated?",
      a: "Model abliterated adalah model bahasa yang sudah ada lalu diedit agar lebih jarang menolak prompt. Perubahannya menyasar bobot model.",
    },
    abliteration: {
      q: "Apa yang dilakukan abliteration pada LLM?",
      a: "Abliteration mencari arah di aktivasi internal model yang dilalui penolakan, lalu menghapusnya dari bobot. Setelah itu model menjawab prompt yang dulu ditolaknya, sementara pengetahuan, gaya, dan pemakaian tool sebagian besar tetap sama. Akurasi bisa turun sedikit, jadi uji varian yang persis sama pada tugas Anda sendiri.",
    },
    difference: {
      q: "Apa bedanya abliterated dan tanpa sensor?",
      a: "Tanpa sensor adalah perilakunya: model menjawab. Abliterated adalah salah satu cara mencapainya. Cara lain adalah fine-tune penghapus sensor, atau pelatihan dengan materi berbeda, seperti {{ownName}}. Di {{appName}}, {{abliteratedCount}} model tanpa sensor adalah abliterated dan {{fineTunedCount}} adalah fine-tuned.",
    },
    identify: {
      q: "Bagaimana cara tahu apakah model AI itu abliterated?",
      a: "Cek model card atau catatan rilis untuk deskripsi metodenya. Di katalog {{appName}}, label abliterated didasarkan pada dokumentasi penyedia.",
    },
    worse: {
      q: "Bisakah abliteration memengaruhi kualitas model?",
      a: "Bisa. Abliteration mengubah bobot, jadi bisa memengaruhi akurasi, gaya, atau kemampuan lain. Bandingkan varian tertentu dengan model dasarnya pada tugas yang sama.",
    },
    safe: {
      q: "Apakah model abliterated aman?",
      a: "Sebagai perangkat lunak, ya: model abliterated hanyalah kumpulan bobot biasa dan berjalan seperti model dasarnya. Yang berubah adalah perilakunya: model ini juga menjawab hal yang ditolak model dasar, dan jawaban seperti itu bisa salah atau merugikan. Periksa faktanya dan tanggung sendiri apa yang Anda lakukan dengan hasilnya. Di {{appName}}, model ini terbuka setelah konfirmasi 18+ satu kali, dan hukum di tempat Anda tinggal tetap berlaku.",
    },
    truly: {
      q: "Apakah {{ownName}} model abliterated?",
      a: "{{ownName}} dicantumkan terpisah karena developernya menggambarkan model yang dilatih dengan materi berbeda untuk sudut pandang berbeda. Model abliterated di sini adalah varian model yang sudah ada, diedit untuk mengurangi penolakan.",
    },
    free: {
      q: "Bisakah saya mencoba model tanpa sensor secara gratis?",
      a: "Bisa. {{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter. Cukup untuk tes sepuluh menit pada model tanpa sensor yang lebih murah. Model premium lebih mahal per pesan.",
    },
    legal: {
      q: "Apakah model AI tanpa sensor legal?",
      a: "Model adalah alat. Apa yang Anda hasilkan dan publikasikan adalah tanggung jawab Anda, dan hukum di tempat Anda tinggal berlaku untuknya. Di {{appName}}, model tanpa sensor terbuka setelah konfirmasi 18+ satu kali.",
    },
    ownLink: "Lihat halaman model {{ownName}}",
    guideLink: "Baca panduan model tanpa sensor, satu per satu",
  },
  cta: {
    title: "Jalankan tesnya sendiri.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa perlu akun. Abliterated, fine-tuned, atau {{ownName}}: ganti di setiap pesan.",
    chat: "Mulai chat incognito",
    models: "Jelajahi semua model",
  },
};
