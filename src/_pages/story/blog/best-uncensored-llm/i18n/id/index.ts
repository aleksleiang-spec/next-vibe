import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "LLM Tanpa Sensor Terbaik 2026: Juara per Tugas, Harga Live",
    description:
      "LLM tanpa sensor diuji per tugas: GLM 5.3, DeepSeek V4.1 Flash, dan UncensoredLM untuk coding, penalaran, fiksi NSFW, dan debat. Harga nyata, coba gratis.",
    category: "Panduan model",
    imageAlt: "LLM tanpa sensor terbaik, diurutkan per tugas",
    keywords:
      "LLM tanpa sensor terbaik, LLM tanpa sensor terbaik 2026, model tanpa sensor terbaik, model AI tanpa sensor terbaik, model abliterated terbaik, best abliterated models, LLM tanpa sensor 2026, GLM uncensored vs DeepSeek uncensored, GLM 5.3 uncensored, DeepSeek V4.1 Flash uncensored, model tanpa sensor terbaik untuk roleplay, model tanpa sensor terbaik untuk coding, peringkat LLM tanpa sensor, best uncensored LLM, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan model",
    readTime: "8 menit baca",
    title: "LLM tanpa sensor terbaik 2026: satu juara per tugas",
    subtitle:
      "Satu pemenang per tugas dari {{count}} model tanpa sensor yang aktif, plus adu GLM vs DeepSeek. Konteks dan harga dibaca langsung dari registri model kami.",
  },
  intro: {
    lead: "LLM tanpa sensor terbaik 2026 adalah {{reasoningModel}} untuk penalaran dan {{everydayModel}} untuk chat harian yang cepat. Untuk sisanya, pilih sesuai tugas: {{codingModel}} untuk koding, {{fictionModel}} untuk roleplay dan fiksi kelam, {{viewpointModel}} untuk pandangan politik berseberangan, dan {{visionModel}} untuk gambar. Semua {{count}} model tanpa sensor yang aktif berjalan di satu chat browser di {{appName}} dengan {{guestCredits}} kredit tamu gratis per bulan.",
    p2: "Setiap angka di bawah dibaca langsung dari registri model kami, dan Anda bisa berganti model di tengah percakapan.",
  },
  quickPick: {
    title: "LLM tanpa sensor terbaik per tugas",
    colJob: "Tugas",
    colPick: "Pilihan #1",
    jobs: {
      reasoning: "Penalaran & analisis",
      everyday: "Chat harian",
      coding: "Koding",
      fiction: "Roleplay & fiksi kelam",
      viewpoint: "Pandangan berseberangan",
      vision: "Visi & gambar",
    },
  },
  method: {
    title: "Cara kami memilih",
    intro: "Empat pertanyaan per model. Tanpa skor benchmark karangan.",
    answers:
      "Apakah ia menjawab? Semua model di sini masuk tier tanpa sensor: ia menjawab pertanyaan, bukan menceramahi Anda.",
    base: "Seberapa kuat model dasarnya? Flagship abliterated tetap membawa kecerdasan lab asalnya. Fine-tune kecil menukar sebagiannya dengan gaya.",
    context:
      "Seberapa banyak yang ia ingat? Konteks menentukan apakah ia sanggup memegang dokumen panjang atau lupa halaman pertama.",
    price:
      "Berapa biayanya? Harga per pesan acuan, lewat jalur publik termurah, sudah termasuk markup.",
    callout:
      "Mau bukti bahwa sebuah model menjawab? Indeks penolakan kami mengajukan pertanyaan yang sama ke setiap model dan menghitung siapa yang menolak.",
    refusalLink: "Indeks penolakan: AI mana yang benar-benar menjawab",
  },
  picks: {
    title: "Para pemenang, tugas demi tugas",
    intro:
      "Satu model per tugas, tidak ada model yang muncul dua kali. Kalau satu pilihan offline, model berikutnya dengan keunggulan yang sama menggantikannya.",
    facts:
      "Konteks {{context}}. {{price}} per pesan. Unggul di: {{strengths}}.",
    reasoning: {
      title: "{{number}}. Terbaik untuk penalaran dan analisis: {{model}}",
      body: "Model dasar flagship yang penolakannya sudah dihapus. Pakai saat jawabannya butuh pemikiran sungguhan: pertanyaan kontroversial yang dibahas tuntas, dokumen panjang yang dibedah, rencana yang diuji habis-habisan.",
    },
    everyday: {
      title: "{{number}}. Model sehari-hari terbaik: {{model}}",
      body: "Cepat, murah, dan ingatannya sangat besar. Model yang cocok dibiarkan terpilih untuk pertanyaan biasa, draf cepat, dan chat panjang yang terlalu mahal di flagship.",
    },
    coding: {
      title: "{{number}}. Terbaik untuk coding: {{model}}",
      body: "Ditandai untuk coding dan penalaran, tanpa penolakan yang menghalangi pertanyaan riset keamanan, scraping, atau reverse engineering yang biasa dihindari asisten mainstream.",
    },
    fiction: {
      title:
        "{{number}}. Terbaik untuk roleplay, NSFW, dan fiksi kelam: {{model}}",
      body: "Disetel untuk roleplay, termasuk roleplay kelam. Tetap dalam karakter, menulis adegan kekerasan atau eksplisit, dan tidak memotong cerita untuk berceramah.",
    },
    viewpoint: {
      title: "{{number}}. Terbaik untuk pandangan kontra: {{model}}",
      body: "Satu-satunya pilihan di sini yang bukan model mainstream yang dibuka. Dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menjadi model dengan pandangan politik yang berseberangan. Tanyakan hal yang tak mau dikatakan model lain, dan cek faktanya.",
    },
    vision: {
      title: "{{number}}. Terbaik untuk gambar: {{model}}",
      body: "Membaca gambar yang Anda unggah dan menjawab tentangnya tanpa penolakan yang biasa. Cukup murah untuk dipakai di setiap tangkapan layar.",
    },
  },
  versus: {
    title: "{{a}} vs {{b}}",
    intro:
      "Dua flagship abliterated yang paling sering dibandingkan. Idenya sama, penolakan dihapus, keunggulannya berbeda.",
    glm: "{{model}}: versi abliterated dari GLM-5.3. Pilih saat jawabannya butuh kedalaman: penalaran, analisis, kode.",
    deepseek:
      "{{model}}: versi abliterated dari DeepSeek V4.1 Flash. Model Flash: lebih murah per pesan, cepat, juga ditandai untuk roleplay. Pilih untuk volume.",
    verdict:
      "Singkatnya: kerja berpikir ke GLM, volume dan roleplay ke DeepSeek. Keduanya menjawab. Ganti di tengah chat dan bandingkan dengan pertanyaan Anda sendiri.",
    compareLink: "Perbandingan lengkap: {{a}} vs {{b}}",
  },
  abliterated: {
    title: "Model abliterated terbaik",
    intro:
      "{{abliteratedCount}} dari model tanpa sensor yang aktif adalah abliterated: model mainstream atau terbuka yang arah penolakannya dihapus dari bobotnya. Pengetahuannya sama dengan aslinya, tanpa mengelak.",
    footnote:
      "Model abliterated termurah saat ini: {{abliteratedCheapest}} seharga {{abliteratedCheapestPrice}} per pesan. Pilih model abliterated kalau Anda mau kemampuan model aslinya tanpa penolakannya; pilih {{ownModel}} kalau Anda mau cara pandang yang lain.",
    ggufLink: "Unduhan GGUF abliterated: mana yang dijalankan lokal",
    bestAiLink: "AI tanpa sensor terbaik untuk gambar, video dan chat",
  },
  all: {
    title: "Semua {{count}} model tanpa sensor, termurah lebih dulu",
    intro:
      "Seluruh tier tanpa sensor di {{appName}} saat ini. Klik model untuk membuka halamannya, atau mulai chat dengannya.",
    footnote:
      "Per pesan berarti satu pertukaran acuan lewat jalur termurah. Chat panjang dan jawaban panjang lebih mahal. Keunggulan diambil dari tag registri.",
  },
  table: {
    model: "Model",
    context: "Konteks",
    strengths: "Unggul di",
    price: "Per pesan",
    chat: "Coba",
    chatLink: "Chat dengan {{model}}",
  },
  kinds: {
    title: "Dua jenis tanpa sensor. Ketahui mana yang Anda pilih.",
    intro: "Labelnya menyembunyikan perbedaan yang nyata.",
    abliterated:
      "Versi abliterated dan fine-tune: model mainstream atau terbuka yang sedikit diubah agar berhenti menghindari pertanyaan. Pelatihan sama, cara pandang sama. Bedanya, mereka menjawab.",
    own: "{{ownModel}}: dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menjadi model dengan pandangan politik yang berseberangan.",
    explainerLink:
      "LLM abliterated dijelaskan: abliteration vs fine-tune tanpa sensor",
    tourLink: "Semua model tanpa sensor, satu per satu",
  },
  local: {
    title: "Lokal atau hosted?",
    intro:
      "Kebanyakan daftar terbaik menganggap Anda menjalankan modelnya sendiri. Itu hanya salah satu pilihan.",
    local:
      "Lokal: privasi penuh dan tanpa harga per pesan, tapi model besar butuh memori GPU lebih banyak dari PC rumahan mana pun.",
    hosted:
      "Hosted: semua model di halaman ini, di browser, termasuk yang seukuran frontier. Penyedia melihat prompt Anda.",
    api: "API: model yang sama lewat endpoint yang kompatibel dengan OpenAI dan Anthropic. Kunci API terbuka dengan pembelian apa pun.",
    noGpuLink: "Jalankan LLM tanpa sensor online, tanpa GPU",
    apiLink: "API LLM tanpa sensor: id model, harga, kode",
  },
  pairs: {
    title: "Adu model lainnya",
    intro:
      "Cara pandang sendiri melawan abliterated, dan model dasar melawan versi tanpa sensornya.",
    link: "{{a}} vs {{b}}",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Apa LLM tanpa sensor terbaik secara keseluruhan?",
      a: "Untuk sebagian besar pertanyaan sulit, {{topModel}}: model dasar flagship yang penolakannya dihapus. Untuk pandangan kontra, {{ownModel}}. Untuk volume murah, versi Flash. Di {{appName}} Anda bisa berganti di antara semua {{count}} model dalam chat yang sama.",
    },
    free: {
      q: "Apa LLM tanpa sensor gratis terbaik?",
      a: "Secara online, {{appName}} memberi {{guestCredits}} kredit gratis per bulan tanpa akun dan {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter. Model tanpa sensor termurah, {{cheapestModel}}, seharga {{cheapestPrice}} per pesan. Model tanpa sensor meminta konfirmasi 18+ satu kali.",
    },
    roleplay: {
      q: "Apa model tanpa sensor terbaik untuk roleplay?",
      a: "Model yang disetel untuk roleplay kelam: ia tetap dalam karakter dan menulis adegan berat. Untuk karakter politis atau tabu, {{ownModel}} membawa cara pandang yang tidak dimiliki model mainstream.",
    },
    nsfw: {
      q: "Apa LLM terbaik untuk menulis NSFW?",
      a: "Untuk roleplay NSFW dan fiksi dewasa, {{fictionModel}}: ia tetap dalam karakter dan menulis adegan eksplisit apa adanya, bukan memudar ke layar hitam. Untuk cerita panjang, pilih model dengan jendela konteks besar agar ia ingat alurnya. Setiap model tanpa sensor meminta konfirmasi 18+ satu kali.",
    },
    coding: {
      q: "Apa model tanpa sensor terbaik untuk coding?",
      a: "Versi abliterated dari model coding yang kuat. Kemampuan model dasarnya tetap, penolakan yang menghalangi riset keamanan dan pertanyaan lain yang dihindari asisten mainstream hilang.",
    },
    quality: {
      q: "Apakah model abliterated kehilangan kualitas?",
      a: "Sedikit, tergantung metodenya. Abliteration menghapus arah penolakan dari bobot model. Kalau dilakukan dengan baik, model mempertahankan hampir semua kemampuannya. Fine-tune kecil bisa kehilangan lebih banyak. Bandingkan model dasar dan versi tanpa sensornya berdampingan sebelum memutuskan.",
    },
    api: {
      q: "Bisakah model tanpa sensor ini dipakai lewat API?",
      a: "Bisa. Semua model teks di sini jalan lewat endpoint yang kompatibel dengan OpenAI dan Anthropic. Kunci API terbuka dengan pembelian apa pun.",
    },
    writerLink: "AI tanpa sensor terbaik untuk penulis fiksi",
    directoryLink: "Chat AI abliterated gratis, online",
    platformsLink: "Perbandingan platform AI tanpa sensor",
  },
  cta: {
    title: "Berhenti membaca peringkat. Ajukan pertanyaan Anda.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa akun. Mulai dari pemenangnya, ganti kapan saja.",
    start: "Chat dengan {{topModel}}",
    models: "Bandingkan semua model",
  },
};
