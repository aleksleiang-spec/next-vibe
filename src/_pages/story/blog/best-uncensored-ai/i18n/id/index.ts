import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "AI Tanpa Sensor Terbaik 2026: Pilihan untuk Chat & Gambar",
    description:
      "AI tanpa sensor terbaik untuk tiap tugas: chat, coding, roleplay, gambar dan video. Dipilih dari katalog live dengan harga nyata. Coba gratis, tanpa akun.",
    category: "AI tanpa sensor",
    imageAlt: "Model AI tanpa sensor terbaik, satu pilihan per tugas",
    keywords:
      "AI tanpa sensor terbaik, AI tanpa sensor terbaik 2026, top AI tanpa sensor, chat AI tanpa sensor terbaik, generator gambar tanpa sensor terbaik, model AI tanpa sensor terbaik, tool AI tanpa sensor, AI NSFW terbaik, best uncensored AI, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "AI tanpa sensor",
    readTime: "7 menit baca",
    title: "AI tanpa sensor terbaik, dipilih sesuai apa yang Anda buat",
    subtitle:
      "Chat, kode, cerita, gambar, video: satu pilihan untuk masing-masing, dengan harga live. Semua dalam satu akun, {{guestCredits}} kredit gratis per bulan.",
  },
  intro: {
    lead: "AI tanpa sensor terbaik tergantung apa yang Anda buat: {{reasoningModel}} untuk pertanyaan sulit, {{everydayModel}} untuk chat sehari-hari, {{fictionModel}} untuk roleplay dan cerita, {{imageModel}} untuk gambar. Semuanya berjalan di {{appName}} dalam satu akun, mulai dengan {{guestCredits}} kredit gratis per bulan tanpa daftar.",
    p2: "Ada dua jenis model tanpa sensor di balik pilihan ini. Model abliterated adalah model mainstream yang diubah sedikit supaya tidak mengelak. UncensoredLM dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menghasilkan model dengan opini politik yang berlawanan.",
  },
  quick: {
    title: "AI tanpa sensor terbaik per tugas",
    colJob: "Tugas",
    colPick: "Pilihan",
    colPrice: "Harga",
    colOpen: "Buka",
    open: "Pakai {{model}}",
    perMessage: "{{price}} / pesan",
    perImage: "{{price}} / gambar",
    perClip: "{{price}} / klip {{seconds}} dtk",
    jobs: {
      reasoning: "Pertanyaan sulit, analisis",
      everyday: "Chat sehari-hari",
      coding: "Kode dan keamanan",
      fiction: "Roleplay dan fiksi kelam",
      viewpoint: "Pandangan politik berseberangan",
      image: "Gambar dari teks",
      edit: "Mengedit foto Anda",
      video: "Video",
    },
  },
  method: {
    title: "Cara kami memilih",
    intro: "Tiga pengecekan. Tanpa skor benchmark karangan.",
    tier: "Apakah ia menjawab? Pilihan chat dan gambar diambil dari tier tanpa sensor kami: model yang mengerjakan permintaan, bukan menolaknya.",
    base: "Apakah dasarnya kuat? Model flagship versi abliterated tetap secerdas buatan labnya. Fine-tune kecil menukar sebagian kecerdasan itu dengan gaya.",
    price:
      "Berapa biayanya? Harga dibaca langsung dari katalog kami: per pesan untuk chat, per gambar atau per klip untuk media, sudah termasuk markup.",
    callout:
      "Mau bukti sebuah model menjawab? Indeks penolakan mengirim pertanyaan yang sama ke semua model dan menghitung siapa yang menolak.",
    refusalLink: "Indeks penolakan: AI mana yang menjawab apa",
  },
  chat: {
    title: "AI tanpa sensor terbaik untuk chat",
    intro:
      "Pilihan teks berdampingan. Ganti di antara mereka di chat yang sama; riwayatnya ikut terbawa.",
    colModel: "Model",
    colStrengths: "Unggul di",
    colContext: "Konteks",
    colPrice: "Per pesan",
    colChat: "Coba",
    chatLink: "Chat dengan {{model}}",
    viewpoint:
      "Untuk politik dan sejarah, ajukan pertanyaan yang sama ke {{viewpointModel}} dan {{reasoningModel}}. Keduanya dilatih dari sumber berbeda, dan selisih jawabannya itulah yang berguna.",
    llmLink: "Peringkat lengkap: LLM tanpa sensor terbaik untuk tiap tugas",
    kindsLink: "Abliterated vs tanpa sensor: arti label-labelnya",
  },
  images: {
    title: "AI tanpa sensor terbaik untuk gambar dan video",
    intro:
      "{{uncensoredImageCount}} model gambar di tier tanpa sensor, dengan harga per gambar. Sebagian membuat dari prompt, sebagian mengedit foto yang Anda unggah.",
    colModel: "Model",
    colDoes: "Fungsinya",
    colPrice: "Per gambar",
    colOpen: "Buka",
    creates: "Membuat gambar dari teks",
    edits: "Mengedit gambar yang diunggah",
    videoUncensored:
      "Video: {{videoModel}} masuk tier tanpa sensor, seharga {{videoPrice}} per klip {{videoSeconds}} detik.",
    videoOpen:
      "Video: belum ada model video di sini yang masuk tier tanpa sensor. Pilihan yang paling longgar adalah tier terbuka; {{videoModel}} seharga {{videoPrice}} per klip {{videoSeconds}} detik. Kami tidak menambahkan filter, tapi moderasi penyedianya bisa menolak prompt eksplisit.",
    generatorLink: "Generator gambar AI tanpa sensor: semua model dan harga",
    lustifyLink: "Panduan Lustify v8: prompt, batasan, biaya",
    videoLink: "Perbandingan generator video AI",
  },
  platform: {
    title: "Platform AI tanpa sensor terbaik: satu aplikasi atau banyak?",
    intro:
      "Memilih model baru separuh keputusan. Separuh lagi: di mana ia berjalan.",
    one: "Satu aplikasi dengan pilihan model: {{appName}} menaruh {{modelCount}} model, {{uncensored}} di antaranya tanpa sensor, dalam satu chat dengan satu saldo kredit. Yang Anda ganti modelnya, bukan akunnya.",
    single:
      "Layanan satu model: satu model buatan sendiri, sering murah. Saat ia menolak atau keliru, tidak ada pendapat kedua di jendela yang sama.",
    local:
      "Aplikasi lokal: privasi penuh dan tanpa biaya per pesan, tapi hanya model kecil yang muat di GPU rumahan.",
    compareLink: "Perbandingan platform AI tanpa sensor",
    alternativesLink: "Alternatif AI tanpa sensor, layanan demi layanan",
    restrictionsLink: "AI tanpa batasan: apa yang benar-benar hilang",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Apa AI tanpa sensor terbaik secara keseluruhan?",
      a: "Untuk pertanyaan sulit, {{reasoningModel}}: model flagship yang penolakannya dibuang. Untuk chat harian yang murah, {{everydayModel}}. Untuk gambar, {{imageModel}}. Di {{appName}} semuanya memakai satu akun dan satu saldo.",
    },
    free: {
      q: "Apa AI tanpa sensor gratis terbaik?",
      a: "{{appName}} memberi {{guestCredits}} kredit gratis per bulan tanpa akun dan {{freeCredits}} dengan akun gratis, untuk semua model termasuk yang tanpa sensor. Model tanpa sensor meminta konfirmasi 18+ satu kali.",
    },
    images: {
      q: "Apa generator gambar AI tanpa sensor terbaik?",
      a: "{{imageModel}} untuk gambar dari prompt, seharga {{imagePrice}} per gambar. Untuk mengubah foto yang sudah Anda punya, pakai model edit seperti {{editModel}}.",
    },
    video: {
      q: "Adakah generator video AI tanpa sensor?",
      a: "Ada: {{videoModel}} masuk tier tanpa sensor dan seharga {{videoPrice}} per klip {{videoSeconds}} detik.",
      aOpen:
        "Belum ada di tier tanpa sensor kami. {{videoModel}} di tier terbuka seharga {{videoPrice}} per klip {{videoSeconds}} detik. Kami tidak menambahkan filter, tapi moderasi penyedianya bisa menolak prompt eksplisit, dan pekerjaan yang ditolak tidak dikenai biaya.",
    },
    api: {
      q: "Bisakah saya memakai model ini lewat API?",
      a: "Bisa. Pembelian apa pun membuka API key, dan model teks menjawab lewat endpoint yang kompatibel dengan OpenAI dan Anthropic.",
    },
    private: {
      q: "Siapa yang melihat pertanyaan saya?",
      a: "Chat incognito disimpan di browser Anda, bukan di akun. Penyedia model tetap memproses prompt untuk menjawabnya, sama seperti AI hosting mana pun.",
    },
    hubLink: "Chat AI tanpa sensor: model, harga, mulai",
    freeLink: "AI tanpa sensor gratis: setiap paket gratis dicek",
    apiLink: "API LLM tanpa sensor: ID model dan kode",
  },
  cta: {
    title: "Coba sendiri pilihannya",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa akun. Satu kali konfirmasi 18+, lalu semua model tanpa sensor terbuka.",
    start: "Mulai chat tanpa sensor",
    image: "Buat gambar",
  },
};
