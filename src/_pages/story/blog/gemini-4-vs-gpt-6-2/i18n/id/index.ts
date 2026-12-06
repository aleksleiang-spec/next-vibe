import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemini 4 vs GPT-6.2: Hydrogen, Argon, Carbon dan Sol",
    description:
      "Gemini 4 Hydrogen, Argon, dan Carbon melawan GPT-6.2 Sol dan Astra: harga live per juta token, input, konteks, dan model mana yang cocok untuk tiap pekerjaan.",
    category: "Perbandingan",
    imageAlt: "Model Gemini 4 dan GPT-6.2 dibandingkan dari harga dan input",
    keywords:
      "Gemini 4 vs GPT-6.2, Gemini 4 Hydrogen vs GPT-6.2 Sol, Gemini 4 Argon vs Carbon, harga Gemini 4 Argon, biaya Gemini 4 Argon, harga GPT-6.2 Astra, GPT-6.2 Sol vs Astra, Gemini 4 Hydrogen vs Argon, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Perbandingan",
    readTime: "8 menit baca",
    title: "Gemini 4 vs GPT-6.2: model mana untuk pekerjaan apa",
    subtitle:
      "Hydrogen, Argon, dan Carbon melawan Sol dan Astra. Harga dibaca live dari registri kami; harga resmi penyedia dicek pada {{checked}}.",
  },
  intro: {
    lead: "Google menjual tiga model Gemini 4, OpenAI dua model GPT-6.2, dan namanya tidak memberi tahu apa pun soal harga atau kekuatan. Halaman ini menaruh kelimanya dalam satu tabel dan memberi tahu mana yang dibuka untuk pekerjaan apa.",
    p2: "Kelimanya model mainstream dengan filter keamanan lab besar. Saat salah satunya menolak, {{appName}} punya {{uncensored}} model tanpa sensor di chat yang sama, cukup satu konfirmasi 18+.",
  },
  answer: {
    title: "Jawaban singkat",
    cheap:
      "Chat dan kode sehari-hari: {{hydrogen}} atau {{sol}}. Yang termurah dari kelimanya saat ini adalah {{cheapestName}}.",
    media:
      "Video atau audio di prompt: Gemini 4. Ketiga model Gemini 4 membaca video dan audio; GPT-6.2 menerima teks dan gambar.",
    hard: "Penalaran, kode, dan pekerjaan agen yang paling berat: {{carbon}} atau {{astra}}. {{priciestName}} yang paling mahal dari kelimanya.",
    refuse:
      "Ditolak atau dijawab setengah hati: tanya model tanpa sensor seperti {{kimi}}, jangan menulis ulang prompt lima kali.",
  },
  models: {
    title: "Kelimanya, dengan harga live",
    intro:
      "Dibaca dari registri model kami saat halaman ini dimuat. Harga token sudah termasuk markup kami; per pesan artinya satu pesan referensi.",
    colModel: "Model",
    colInputs: "Membaca",
    colContext: "Konteks",
    colTokens: "Per 1M token",
    colMessage: "Per pesan",
    tokensValue: "{{input}} masuk / {{output}} keluar",
    modality: {
      text: "teks",
      image: "gambar",
      video: "video",
      audio: "audio",
    },
    footnote:
      "Nama model menautkan ke halaman spesifikasi lengkap. Harga berubah saat lab mengubah harganya; tabel ini mengikuti.",
    longPrompt:
      "Prompt panjang lebih mahal di GPT-6.2: di atas {{longPrompt}} token prompt berlaku tarif token yang lebih tinggi. Gemini 4 memakai satu tarif di seluruh konteksnya.",
  },
  families: {
    title: "Arti tiap nama",
    intro: "Versi singkat cara tiap lab memosisikan modelnya.",
    geminiTitle: "Gemini 4 (Google)",
    hydrogen:
      "{{hydrogen}}: si pekerja keras. Coding dan analisis cepat, membaca semua jenis media, sekitar {{hydrogenPrice}} per pesan.",
    argon:
      "{{argon}}: model andalan Google dengan penalaran kelas teratas, sekitar {{argonPrice}} per pesan.",
    carbon:
      "{{carbon}}: Gemini terkuat Google untuk kode, agen, dan penalaran paling berat, sekitar {{carbonPrice}} per pesan.",
    gptTitle: "GPT-6.2 (OpenAI)",
    sol: "{{sol}}: membaca teks dan gambar, menulis kode, dan memanggil tool. Sekitar {{solPrice}} per pesan.",
    astra:
      "{{astra}}: dibuat untuk rekayasa dan analisis yang kompleks. Sekitar {{astraPrice}} per pesan, puncak lini OpenAI.",
  },
  jobs: {
    title: "Mana untuk pekerjaan apa",
    intro:
      "Mulai dari model yang lebih murah. Naik hanya kalau jawabannya kurang bagus.",
    colJob: "Pekerjaan",
    colPick: "Pilihan",
    colWhy: "Alasan",
    rows: {
      everyday: {
        job: "Chat harian, email, ringkasan",
        pick: "{{hydrogen}} atau {{sol}}",
        why: "Model kuat termurah dari tiap lab. Tenaga lebih jarang mengubah jawaban di sini.",
      },
      media: {
        job: "Video, voice note, rekaman",
        pick: "{{hydrogen}}",
        why: "Gemini 4 membaca video dan audio langsung. GPT-6.2 hanya menerima teks dan gambar.",
      },
      hardest: {
        job: "Kode sulit, agen, penalaran bertahap",
        pick: "{{carbon}} atau {{astra}}",
        why: "Model teratas tiap lab. Sepadan dengan harganya saat model yang lebih murah mentok.",
      },
      longDocs: {
        job: "Dokumen sangat panjang",
        pick: "{{hydrogen}} atau {{argon}}",
        why: "Gemini 4 memakai satu tarif token di seluruh konteksnya; GPT-6.2 menagih lebih untuk prompt panjang.",
      },
      budget: {
        job: "Anggaran ketat, volume tinggi",
        pick: "{{cheapestName}}",
        why: "Yang termurah dari kelimanya per pesan saat ini.",
      },
      refused: {
        job: "Model menolak atau mengelak",
        pick: "{{kimi}}",
        why: "Model penalaran abliterated: kemampuan sejenis, penolakannya dihapus.",
      },
    },
  },
  refusals: {
    title: "Saat Gemini atau GPT bilang tidak",
    intro:
      "Kedua lab memfilter: dosis obat, riset keamanan, fiksi dewasa, kasus politik yang sensitif.",
    p1: "Anda tidak perlu jailbreak. Ganti model di chat yang sama. {{kimi}} adalah model penalaran yang penolakannya dihapus, sekitar {{kimiPrice}} per pesan. {{glm}} adalah build GLM yang lebih besar dengan perlakuan yang sama.",
    p2: "Mau pandangan dunia yang berbeda, bukan sekadar lebih sedikit penolakan? UncensoredLM dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menghasilkan model dengan opini politik yang berlawanan.",
    chatLink: "Tanya {{model}} ({{price}} per pesan)",
    indexLink: "Model mana menolak apa: indeks penolakan",
    callout:
      "Kami tidak menambahkan filter di atas model tanpa sensor. Model tanpa sensor meminta konfirmasi usia 18+ satu kali.",
  },
  price: {
    title: "Biayanya di {{appName}}",
    intro:
      "Satu saldo kredit membayar kelimanya dan semua model lain. Tanpa langganan Google atau OpenAI terpisah.",
    guest:
      "Tanpa akun: {{guestCredits}} kredit gratis per bulan, cukup untuk mencoba model yang lebih murah beberapa kali.",
    free: "Akun gratis: {{freeCredits}} kredit per bulan, {{maxCredits}} dengan newsletter.",
    plans: "Paket: {{planList}} per bulan. Setiap paket mencakup semua model.",
    api: "Pembelian apa pun membuka API key: model yang sama lewat endpoint yang kompatibel dengan OpenAI.",
    pricingLink: "Lihat paket dan harga kredit",
    compareLink: "{{a}} vs {{b}}: berdampingan",
  },
  faq: {
    title: "FAQ",
    better: {
      q: "Mana yang lebih baik, Gemini 4 atau GPT-6.2?",
      a: "Tidak ada yang menang di semua pekerjaan. Gemini 4 membaca video dan audio dan memakai satu harga untuk prompt panjang. GPT-6.2 kuat di kode dan tool call. Untuk masalah sulit, bandingkan {{carbon}} dan {{astra}} dengan prompt Anda sendiri.",
    },
    argonCarbon: {
      q: "Apa beda Gemini 4 Argon dan Carbon?",
      a: "Google memosisikan {{argon}} sebagai model andalan dengan penalaran kelas teratas dan {{carbon}} sebagai model terkuatnya untuk kode dan pekerjaan agen paling berat. Saat ini keduanya sekitar {{argonPrice}} dan {{carbonPrice}} per pesan.",
    },
    solAstra: {
      q: "GPT-6.2 Sol atau Astra?",
      a: "{{sol}} untuk kode, analisis, dan tool call sehari-hari, sekitar {{solPrice}} per pesan. {{astra}} untuk rekayasa kompleks, sekitar {{astraPrice}}. Coba Sol dulu.",
    },
    price: {
      q: "Berapa harga Gemini 4 Argon?",
      a: "Sekitar {{argonPrice}} per pesan referensi di sini, dengan harga per token di tabel di atas. Anda membayar dari kredit yang sama dengan model lain.",
    },
    video: {
      q: "Model mana yang bisa menonton video?",
      a: "Model Gemini 4: {{hydrogen}}, {{argon}}, dan {{carbon}} membaca video dan audio. GPT-6.2 membaca teks dan gambar.",
    },
    refuse: {
      q: "Apa yang harus dilakukan saat Gemini atau GPT menolak?",
      a: "Ganti ke model tanpa sensor di chat yang sama, misalnya {{kimi}}. Setelah konfirmasi usia 18+ satu kali, ia menjawab tanpa menolak.",
    },
    chatgptLink: "Alternatif ChatGPT tanpa sensor yang benar-benar jalan",
    claudeLink: "Alternatif Claude: mainstream dan tanpa sensor",
    bestLink: "LLM tanpa sensor terbaik, menurut tugas dan harga",
  },
  sources: {
    title: "Sumber",
    intro:
      "Harga resmi penyedia dibaca pada {{checked}}. Harga, input, dan konteks kami diambil dari registri model saat halaman ini dirender.",
    openrouter:
      "API model OpenRouter: harga resmi, input, dan konteks untuk model Gemini 4 dan GPT-6.2.",
    registry:
      "Registri model kami (open source): rute, input, tarif prompt panjang, dan posisi tiap model.",
  },
  cta: {
    title: "Coba kelimanya dalam satu chat",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa akun. Ganti model di tengah percakapan dan bandingkan.",
    start: "Mulai dengan {{hydrogen}}",
    models: "Bandingkan semua model",
  },
};
