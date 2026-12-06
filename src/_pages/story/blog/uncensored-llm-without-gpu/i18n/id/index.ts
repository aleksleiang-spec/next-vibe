import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "LLM tanpa sensor online: tanpa GPU & instal | {{appName}}",
    description:
      "LLM tanpa sensor online, tanpa GPU. VRAM yang benar-benar dibutuhkan model lokal, model abliterated dan tanpa sensor di browser, dan biaya tiap pesan.",
    category: "Panduan Model",
    imageAlt: "LLM tanpa sensor yang berjalan online, tanpa perlu GPU",
    keywords:
      "LLM tanpa sensor online, jalankan LLM tanpa sensor tanpa GPU, alternatif online untuk LLM lokal, alternatif LLM lokal online, AI tanpa sensor tanpa GPU, model abliterated online, model tanpa sensor di browser, VRAM untuk LLM lokal, alternatif Ollama online, alternatif LM Studio, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Model",
    readTime: "8 menit baca",
    title: "LLM tanpa sensor online. Tanpa GPU. Tanpa instal.",
    subtitle:
      "Apa yang sebenarnya dituntut model tanpa sensor lokal dari hardware Anda, dan {{count}} model tanpa sensor yang bisa Anda jalankan di tab browser sebagai gantinya. Harga dan konteks dibaca langsung dari registri model kami.",
  },
  intro: {
    lead: "Setiap panduan model tanpa sensor bilang hal yang sama: unduh, jalankan secara lokal. Lalu Anda cek kartu grafis Anda. Model besar butuh memori lebih banyak daripada PC gaming mana pun. Model kecil yang muat bukan model yang dipuji-puji orang.",
    p2: "Ada jalan kedua. Jenis model yang sama, di-host, di tab browser. Tanpa GPU, tanpa driver, tanpa unduhan 40 GB. Panduan ini menunjukkan apa yang sebenarnya dibutuhkan untuk lokal, kapan lokal masih unggul, dan {{count}} model tanpa sensor mana yang berjalan di {{appName}} saat ini.",
  },
  table: {
    model: "Model",
    context: "Konteks",
    price: "Per pesan",
  },
  hardware: {
    title: "Yang sebenarnya dibutuhkan untuk menjalankan secara lokal",
    intro:
      "Memori adalah temboknya. Bobot model harus muat di VRAM GPU Anda (atau unified memory di Mac) agar bisa berjalan dengan kecepatan yang layak. Berikut model tanpa sensor di katalog kami yang jumlah parameternya dipublikasikan.",
    colParams: "Parameter",
    colMemory: "Bobot di 4-bit / 8-bit",
    paramsValue: "{{count}}B",
    memoryValue: "{{q4}} GB / {{q8}} GB",
    unknown: "Tidak dipublikasikan",
    footnote:
      "Hanya bobot, dihitung dari jumlah parameter: sekitar 0,5 GB per miliar parameter di 4-bit, 1 GB di 8-bit. Konteks (KV cache) dan runtime butuh tambahan, dan chat panjang butuh jauh lebih banyak.",
    small:
      "Bobot sampai sekitar 12 GB: muat di kartu grafis 16 GB dengan ruang untuk konteks.",
    mid: "20 sampai 40 GB: kartu 24 GB di 4-bit dengan konteks pendek, atau dua kartu, atau Mac dengan unified memory besar.",
    large:
      "Ratusan GB: tidak ada mesin konsumen yang sanggup. Ini model seukuran frontier, dan satu-satunya cara praktis memakainya adalah versi yang di-host.",
    callout:
      "Kuantisasi memperkecil file dan sedikit mengorbankan kualitas. Build 4-bit dari model menengah tidak sama rasanya dengan model penuh di cloud.",
  },
  local: {
    title: "Kapan lokal masih pilihan yang tepat",
    intro:
      "Lokal tidak salah. Itu soal kompromi. Tool seperti Ollama dan LM Studio membuatnya mudah kalau hardware Anda mampu.",
    winsTitle: "Di mana lokal unggul",
    offline:
      "Offline: tanpa internet, tanpa akun, tanpa penyedia di tengah. Tidak ada yang keluar dari mesin.",
    catchTitle: "Kekurangannya",
    verdict:
      "Singkatnya: punya GPU kuat, ingin privasi penuh, dan puas dengan model menengah? Jalankan secara lokal. Ingin model besar, konteks panjang, atau sekadar jawaban dalam semenit ke depan? Jalankan secara online.",
  },
  online: {
    title: "{{count}} model tanpa sensor yang bisa dijalankan di browser",
    intro:
      "Semua model tanpa sensor terkini di {{appName}}, termurah lebih dulu. Konteks dan harga per pesan diambil langsung dari registri model kami. Klik model untuk chat dengannya.",
    colChat: "Coba",
    chatLink: "Chat dengan {{model}}",
    footnote:
      "Per pesan berarti satu pertukaran acuan di rute termurah. Chat panjang dan jawaban panjang butuh lebih banyak kredit. Semuanya berjalan di server, jadi laptop Anda cukup punya browser.",
    directoryLink: "Semua model abliterated, dengan konteks dan harga",
  },
  steps: {
    title: "Dari nol ke jawaban dalam semenit",
    intro: "Tanpa unduhan, tanpa akun untuk mulai.",
    open: {
      title: "Buka chat",
      body: "Klik model mana pun di atas, atau mulai chat incognito. Tamu mendapat {{guestCredits}} kredit gratis per bulan.",
    },
    pick: {
      title: "Pilih model",
      body: "Pilih dari tingkat tanpa sensor di pemilih model. Ganti kapan saja di tengah percakapan, riwayat chat tetap ada.",
    },
    confirm: {
      title: "Konfirmasi Anda 18+",
      body: "Model tanpa sensor meminta konfirmasi 18+ dan persetujuan syarat satu kali saja. Setelah itu tetap terbuka.",
    },
    ask: {
      title: "Ajukan pertanyaan yang sebenarnya",
      body: "Pertanyaan yang dihindari asisten lain. Tanpa prompt jailbreak, tanpa bungkus roleplay.",
    },
  },
  kinds: {
    title: "Dua jenis tanpa sensor, keduanya online",
    intro: "Tidak semua model tanpa sensor bebas sensor dengan cara yang sama.",
    abliterated:
      "Build abliterated dan fine-tuned: model mainstream atau open yang sedikit diubah supaya berhenti menghindari pertanyaan. Pelatihan sama, pandangan dunia sama. Hanya saja mereka menjawab.",
    own: "{{ownModel}}: dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menjadi model dengan opini politik yang berlawanan. Model ini disajikan secara hosted, lewat uncensored.ai.",
    link: "Abliterated, fine-tuned, atau pandangan dunia sendiri: apa bedanya",
  },
  privacy: {
    title: "Apa yang dilihat model yang di-host",
    intro:
      "Online berarti server orang lain yang menjalankan model. Ini persisnya siapa melihat apa.",
    transit:
      "Setiap pesan melewati server kami menuju penyedia yang menjalankan model. Penyedia melihat prompt, sesuai ketentuannya sendiri. Semua AI yang di-host bekerja seperti ini.",
    incognito:
      "Chat incognito disimpan di local storage browser Anda, bukan di server kami. Hapus data browser, chat itu hilang.",
    selfHost:
      "{{appName}} open source. Self-host dan arahkan ke model lokal Anda sendiri kalau tidak boleh ada yang keluar dari mesin Anda.",
    selfHostLink: "Self-host {{appName}}",
    callout:
      "Kalau sebuah prompt tidak boleh keluar dari hardware Anda, jalankan secara lokal. Untuk yang lain, hosted adalah jalan cepatnya.",
  },
  cost: {
    title: "Biayanya: lokal vs online",
    intro: "Lokal tidak punya harga per pesan. Hardware-lah harganya.",
    guest:
      "Online di sini: {{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter.",
    plan: "Langganan mulai {{subPrice}} per bulan. Paket kredit menambah saldo langganan aktif dan tidak pernah kedaluwarsa.",
    local:
      "Lokal: gratis per pesan, tetapi GPU yang sanggup menjalankan model besar lebih mahal daripada bertahun-tahun chat hosted. Belum lagi listriknya.",
  },
  pairs: {
    title: "Model dasar di samping build tanpa sensornya",
    intro:
      "Lab sama, ukuran sama, penolakan dipangkas. Bandingkan konteks, harga, dan filter berdampingan.",
    link: "{{a}} vs {{b}}",
  },
  faq: {
    title: "FAQ",
    gpu: {
      q: "Bisakah saya menjalankan LLM tanpa sensor tanpa GPU?",
      a: "Bisa. Pakai yang di-host. Model berjalan di server penyedia, Anda hanya butuh browser. Di {{appName}} itu mencakup {{count}} model tanpa sensor, termasuk model seukuran frontier yang tidak muat di PC rumahan mana pun.",
    },
    free: {
      q: "Adakah LLM tanpa sensor online yang gratis?",
      a: "Di {{appName}} Anda mendapat {{guestCredits}} kredit gratis per bulan tanpa akun dan {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter. Berapa pesan yang didapat tergantung model dan panjang chat. Model tanpa sensor butuh satu kali konfirmasi 18+.",
    },
    vram: {
      q: "Berapa VRAM yang saya butuhkan untuk menjalankan model tanpa sensor secara lokal?",
      a: "Patokan untuk bobot: sekitar 0,5 GB per miliar parameter di 4-bit, 1 GB di 8-bit. Model 24B butuh sekitar 12 GB di 4-bit, model 70B sekitar 35 sampai 40 GB. Konteks dan runtime belum termasuk.",
    },
    private: {
      q: "Apakah LLM tanpa sensor online itu privat?",
      a: "Kurang privat dibanding lokal. Penyedia yang menjalankan model melihat prompt Anda. Di {{appName}}, chat incognito tetap di penyimpanan browser Anda, bukan di server kami. Untuk prompt yang tidak boleh keluar dari mesin Anda, jalankan model secara lokal.",
    },
    offline: {
      q: "Bisakah saya memakai model tanpa sensor secara offline?",
      a: "Tidak untuk yang di-host. Offline berarti lokal: unduh model yang muat di memori Anda dan jalankan dengan tool seperti Ollama atau LM Studio.",
    },
    truly: {
      q: "Apakah model abliterated benar-benar tanpa sensor?",
      a: "Model itu berhenti menolak, tetapi tetap membawa pelatihan dan pandangan dunia model dasarnya. {{ownModel}} berbeda: dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menjadi model dengan opini politik yang berlawanan.",
    },
    chatLink: "Model AI tanpa sensor di browser Anda, dengan harga per pesan",
    modelsGuideLink: "Model AI tanpa sensor: keunggulan masing-masing",
    platformsLink:
      "Platform AI tanpa sensor dibandingkan, termasuk runner lokal",
  },
  cta: {
    title: "Lewati unduhan. Tanya sekarang.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa akun. Pilih model tanpa sensor dan ganti kapan saja.",
    start: "Mulai chat tanpa sensor",
    models: "Bandingkan semua model",
  },
};
