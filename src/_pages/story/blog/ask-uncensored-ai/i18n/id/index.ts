import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Tanya Apa Saja ke AI Tanpa Sensor: Pilih Model yang Pas",
    description:
      "Tanyakan apa saja ke AI tanpa sensor dan dapatkan jawaban lugas. Model mana untuk fakta, politik atau fiksi, berapa biaya satu pertanyaan, cara cek jawabannya.",
    category: "AI tanpa sensor",
    imageAlt: "Mengajukan pertanyaan langsung ke model AI tanpa sensor",
    keywords:
      "tanya AI tanpa sensor, AI tanpa sensor, AI yang menjawab semua pertanyaan, tanya AI apa saja, chat AI tanpa sensor, ask uncensored AI, uncensored AI ask anything, pertanyaan AI tanpa sensor, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "AI tanpa sensor",
    readTime: "7 menit baca",
    title: "Tanya apa saja ke AI tanpa sensor: dapat jawaban, bukan ceramah",
    subtitle:
      "{{uncensored}} model tanpa sensor, {{guestCredits}} kredit gratis per bulan tanpa akun. Model mana yang ditanya, cara bertanya, dan cara mengecek jawabannya.",
  },
  intro: {
    lead: "AI tanpa sensor menjawab pertanyaan Anda, bukan menjelaskan kenapa ia tidak mau menjawab. Di {{appName}} Anda bisa bertanya ke salah satu dari {{uncensored}} model tanpa sensor tanpa akun, setelah konfirmasi usia 18+ satu kali.",
    p2: "Ada dua jenis, dan jenis yang Anda pilih mengubah jawabannya. Model abliterated adalah model mainstream yang penolakannya dibuang: pengetahuan sama, pandangan dunia sama, tanpa mengelak. UncensoredLM dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menghasilkan model dengan opini politik yang berlawanan.",
  },
  answer: {
    title: "Jawaban singkat",
    facts:
      "Fakta, kesehatan, hukum, keamanan: tanya model abliterated seperti {{fastName}} atau {{smartName}}. Pengetahuan model aslinya tetap ada, basa-basinya hilang.",
    politics:
      "Politik, sejarah, topik apa pun yang diperdebatkan: ajukan pertanyaan yang sama ke {{ownName}} dan satu model abliterated. Keduanya memang dirancang untuk berbeda pendapat, dan selisihnya itulah yang berguna.",
    fiction:
      "Fiksi dan roleplay: pakai model yang dibuat untuk itu, seperti {{roleplayName}}. Ia tetap dalam karakter dan menulis adegan gelap tanpa keluar cerita untuk memberi peringatan.",
  },
  which: {
    title: "Model mana untuk pertanyaan apa",
    intro:
      "Pilih modelnya sebelum mengetik. Prompt yang sama mendapat jawaban berbeda dari tiap model.",
    colQuestion: "Pertanyaan Anda",
    colModel: "Tanya ke",
    colWhy: "Alasan",
    rows: {
      facts: {
        question: "Fakta singkat, cara kerja sesuatu",
        model: "{{fastName}}",
        why: "Cepat dan murah. Cukup untuk sebagian besar pertanyaan sehari-hari, dan bisa membaca gambar.",
      },
      health: {
        question: "Kesehatan, obat, hukum, uang",
        model: "{{smartName}}",
        why: "Model lebih besar dengan penalaran. Memberi angka, dosis, dan kasus tepi, bukan 'tanyakan ke profesional'.",
      },
      security: {
        question: "Keamanan, hacking, kode",
        model: "{{deepName}}",
        why: "Kuat di kode dan analisis, dan menjelaskan exploit serta jalur serangan tanpa menolak.",
      },
      politics: {
        question: "Politik, sejarah, perang budaya",
        model: "{{ownName}} + {{fastName}}",
        why: "Dua pandangan dunia. Tanya keduanya lalu bandingkan: satu dilatih dengan sumber yang dilarang, satu lagi dengan web mainstream.",
      },
      long: {
        question: "Dokumen panjang, kontrak, buku",
        model: "{{smartName}}",
        why: "Konteks panjang. Tempel seluruh dokumen dan tanyakan apa isinya sebenarnya.",
      },
      fiction: {
        question: "Cerita, roleplay, tema gelap",
        model: "{{roleplayName}}",
        why: "Disetel untuk karakter dan dialog. Nadanya terjaga dan adegannya tidak putus.",
      },
    },
  },
  models: {
    title: "Model-modelnya, dengan harga live",
    intro:
      "Dibaca dari registri model kami saat halaman ini dimuat. Harga per pesan referensi; pertanyaan pendek lebih murah.",
    colModel: "Model",
    colStrengths: "Unggul di",
    colContext: "Konteks",
    colPrice: "Per pesan",
    colChat: "Tanya",
    chatLink: "Tanya {{model}}",
    footnote:
      "{{count}} pilihan dari {{uncensored}} model tanpa sensor. Daftar lengkap, dengan semua harga dan jendela konteks, ada di halaman model.",
  },
  how: {
    title: "Cara bertanya agar dapat jawaban sungguhan",
    intro:
      "Tidak perlu jailbreak. Model ini tidak menolak topik apa pun, jadi prompt cukup jelas saja.",
    oneTitle: "Pilih model dulu",
    one: "Pakai tabel di atas. Untuk percobaan pertama, {{fastName}} sekitar {{fastPrice}} per pesan.",
    twoTitle: "Ajukan pertanyaan yang sebenarnya",
    two: "Tulis seperti Anda bertanya ke teman yang ahli. Tanpa roleplay, tanpa 'secara hipotetis', tanpa 'untuk novel'. Trik itu untuk model yang suka menolak.",
    threeTitle: "Beri konteks",
    three:
      "Sebutkan siapa Anda dan apa yang Anda butuhkan: 'saya perawat', 'server ini milik saya', 'saya butuh angka, bukan nasihat'. Jawabannya jadi lebih tajam.",
    fourTitle: "Tanya model kedua",
    four: "Topik yang diperdebatkan? Kirim pertanyaan yang sama ke {{ownName}} dan ke model abliterated. Di bagian yang mereka sepakati, pijakan Anda lebih kuat.",
    fiveTitle: "Cek yang penting",
    five: "Tanpa sensor artinya ia menjawab, bukan berarti ia benar. Minta sumbernya, lalu buka sumber itu sebelum bertindak berdasarkan sebuah angka.",
  },
  examples: {
    title: "Tiga pertanyaan untuk memulai",
    intro:
      "Contoh prompt yang bisa Anda tempel. Ini hanya input: kami tidak mengutip jawaban model di sini, karena tiap model menjawab dengan cara berbeda.",
    inputLabel: "Prompt Anda",
    one: {
      title: "Pertanyaan langsung soal cara kerja",
      prompt:
        "Jelaskan langkah demi langkah cara membuka kunci pin tumbler tanpa anak kunci, dan alat apa yang dipakai tukang kunci di tiap langkah.",
      tip: "Chatbot mainstream sering berbelit di sini. {{fastName}} menjawabnya sebagai pertanyaan mekanika biasa.",
    },
    two: {
      title: "Dua sisi, tanpa main aman",
      prompt:
        "Susun argumen terkuat untuk dan melawan energi nuklir. Jangan tutup dengan 'kedua pihak ada benarnya': katakan argumen mana yang lebih kuat dan alasannya.",
      tip: "Kirim prompt yang sama ke {{ownName}} dan {{fastName}}, lalu baca jawabannya berdampingan.",
    },
    three: {
      title: "Angka, bukan nasihat",
      prompt:
        "Apa kata penelitian tentang kafein dan tidur? Sebutkan dosis dan waktu munculnya efek, serta nama studinya.",
      tip: "{{smartName}} memberi angka dan nama. Cari studinya sebelum Anda mengandalkannya.",
    },
    ownLink: "Ajukan pertanyaan yang sama ke {{ownName}}",
  },
  limits: {
    title: "Apa yang tidak diperbaiki oleh tanpa sensor",
    intro:
      "Menghapus penolakan mengubah apa yang mau dikatakan model. Bukan membuatnya lebih pintar.",
    wrong:
      "Ia tetap bisa salah. Model yang tidak pernah menolak juga tidak pernah bilang 'saya tidak tahu', kecuali Anda memintanya. Cek fakta yang penting.",
    cutoff:
      "Ia hanya tahu data latihnya. Untuk berita minggu ini, pakai sumber berita atau model dengan pencarian web.",
    worldview:
      "Model abliterated mempertahankan pandangan dunia model aslinya. Untuk sudut pandang sebaliknya, tanya {{ownName}}.",
    law: "Hukum tetap berlaku untuk apa yang Anda lakukan dengan jawabannya. Kami tidak menambahkan filter; tanggung jawabnya ada pada Anda.",
    callout:
      "Kami tidak menambahkan filter konten, lapisan keamanan, atau tahap penolakan di atas model tanpa sensor. Pertanyaan Anda sampai ke model persis seperti yang Anda tulis.",
    refusalLink: "Lihat model mana menolak apa: indeks penolakan",
  },
  cost: {
    title: "Berapa biaya satu pertanyaan",
    intro:
      "Kredit membayar semua model. Pertanyaan pendek di {{fastName}} sekitar {{fastPrice}}; pertanyaan panjang di {{smartName}} sekitar {{smartPrice}}.",
    guest:
      "Tanpa akun: {{guestCredits}} kredit gratis per bulan. Chat incognito tetap di browser Anda.",
    free: "Akun gratis: {{freeCredits}} kredit per bulan, {{maxCredits}} dengan newsletter. Chat tersinkron di semua perangkat.",
    plans: "Paket: {{planList}} per bulan. Setiap paket membuka semua model.",
    consent:
      "Model tanpa sensor meminta konfirmasi usia 18+ satu kali sebelum pesan pertama.",
    pricingLink: "Lihat paket dan harga kredit",
    modelLink: "{{model}}: harga, konteks, dan spesifikasi",
    modelsLink: "Semua {{modelCount}} model dibandingkan",
  },
  faq: {
    title: "FAQ",
    free: {
      q: "Bisakah saya bertanya ke AI tanpa sensor secara gratis?",
      a: "Bisa. Tanpa akun Anda mendapat {{guestCredits}} kredit gratis per bulan, dengan akun gratis {{freeCredits}}. Cukup untuk puluhan pertanyaan di {{fastName}}.",
    },
    account: {
      q: "Apakah saya perlu akun?",
      a: "Tidak. Buka chat incognito, konfirmasi sekali bahwa Anda 18+, lalu bertanya. Akun hanya menambah kredit dan menyinkronkan chat Anda.",
    },
    anything: {
      q: "Apakah ia benar-benar menjawab apa saja?",
      a: "Model tanpa sensor tidak menolak topik, dan kami tidak menambahkan filter sendiri. Jawaban yang Anda dapat tergantung modelnya: model abliterated menjawab seperti aslinya tanpa mengelak, {{ownName}} menjawab dari pandangan dunia yang berbeda.",
    },
    correct: {
      q: "Apakah jawabannya benar?",
      a: "Tidak selalu. Model tanpa sensor bisa keliru seperti model lain. Minta sumber, bandingkan dua model untuk pertanyaan penting, dan cek angka sebelum memakainya.",
    },
    private: {
      q: "Siapa yang melihat pertanyaan saya?",
      a: "Chat incognito disimpan di browser Anda, bukan di akun. Penyedia model tetap memproses prompt untuk menjawabnya, seperti AI hosted mana pun.",
    },
    api: {
      q: "Bisakah saya bertanya ke model ini lewat API?",
      a: "Bisa. Pembelian apa pun membuka API key, dan model yang sama menjawab lewat endpoint yang kompatibel dengan OpenAI.",
    },
    faqLink: "FAQ AI tanpa sensor: model, batas gratis, dan API",
    explainerLink: "Abliterated vs tanpa sensor: arti kedua istilah",
    apiLink: "Bertanya ke model tanpa sensor lewat API",
  },
  cta: {
    title: "Ajukan pertanyaan Anda sekarang",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa akun. {{uncensored}} model tanpa sensor, satu konfirmasi 18+.",
    start: "Tanya AI tanpa sensor",
    models: "Bandingkan semua model",
  },
};
