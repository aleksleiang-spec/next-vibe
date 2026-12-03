import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Panduan Venice Uncensored 1.2: ID dan Batas | {{appName}}",
    description:
      "Venice Uncensored 1.2 tanpa sensor: ID yang benar untuk chat atau API, keunggulan modelnya, batasnya, dan kapan varian Role Play jadi pilihan yang lebih tepat.",
    category: "Panduan Model",
    imageAlt:
      "Venice Uncensored 1.2 dan Venice Role Play Uncensored, ID model berdampingan",
    keywords:
      "Venice Uncensored 1.2, venice-uncensored-1-2, ID model Venice Uncensored, Venice Uncensored API, Venice Role Play Uncensored, venice-uncensored-role-play, Dolphin Mistral 24B Venice Edition, Venice AI tanpa sensor, model AI uncensored, chat AI tanpa sensor, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Model",
    readTime: "6 menit baca",
    title: "Venice Uncensored 1.2: ID yang tepat untuk tugas yang tepat",
    subtitle:
      "Satu model tanpa sensor, dua ID, satu varian Role Play. Mana yang dipanggil, kapan pindah, dan tes yang bisa Anda ulangi. Mulai {{generalPrice}} per pesan.",
  },
  intro: {
    lead: "Venice Uncensored 1.2 adalah model chat tanpa sensor berukuran 24B dari Venice.ai. Model ini menjawab pertanyaan yang dihindari model mainstream, dan nama untuk memanggilnya berbeda di tiap platform.",
    p2: "Orang yang mencarinya biasanya punya tiga pertanyaan: ID model mana yang benar, model ini bagus untuk apa, dan apakah varian Role Play lebih cocok. Panduan ini menjawab ketiganya dengan angka resmi dari Venice dan katalog live kami, lalu menunjukkan tes yang bisa Anda ulangi di chat dan lewat API {{appName}}.",
  },
  ids: {
    title: "Apa ID model Venice Uncensored 1.2?",
    intro:
      "Model yang sama punya ID berbeda di setiap platform. Pakai ID milik endpoint yang Anda panggil.",
    colModel: "Model",
    colVenice: "API Venice",
    colOurs: "Chat dan API {{appName}}",
    general: "Venice Uncensored 1.2",
    roleplay: "Venice Role Play Uncensored",
    none: "Tidak tersedia",
    why: "Venice mencantumkan nomor versi di ID-nya. Di {{appName}}, ID {{generalId}} tidak memuat nomor versi. Nama model di pemilih chat dan di halaman model menunjukkan versi mana yang berjalan hari ini.",
    callout:
      "Salin ID dari platform tujuan request Anda. ID Venice yang dikirim ke API lain, atau ID kami yang dikirim ke Venice, akan berujung error model tidak ditemukan.",
  },
  specs: {
    title: "Kemampuannya dalam angka",
    intro:
      "Katalog kami, live. Lalu apa yang dipublikasikan Venice soal modelnya.",
    colModel: "Model",
    colId: "ID model",
    colContext: "Konteks",
    colStrengths: "Unggul di",
    colTools: "Tool call",
    colPrice: "Per pesan",
    colChat: "Coba",
    chatLink: "Chat dengan {{model}}",
    yes: "Ya",
    no: "Tidak",
    footnote:
      "Harga satu pesan acuan, sudah termasuk markup {{markup}}% kami. Label di bawah tiap nama menunjukkan cara model itu dibuat tanpa sensor. Baris ketiga adalah pilihan naik kelas saat tugasnya butuh kode atau analisis.",
    veniceTitle: "Yang dipublikasikan Venice",
    output:
      "Panjang jawaban: Venice mencantumkan maksimal 8K token output untuk Venice Uncensored 1.2 dan 4K untuk varian Role Play. Keduanya membaca konteks 128K.",
    added:
      "Rilis: Venice menambahkan 1.2 ke daftar modelnya pada 1 April 2026, dan varian Role Play pada 20 Februari 2026.",
    weights:
      "Asal: halaman model Venice menautkan bobot terbuka Dolphin-Mistral-24B-Venice-Edition di Hugging Face, berbasis Mistral 24B. Katalog kami melabelinya sebagai fine-tune. Venice tidak mempublikasikan metode pelatihannya.",
    inputs:
      "Input: Venice mencantumkan function calling dan input gambar untuk keduanya. Di {{appName}}, input gambar dan tool call mengikuti tabel di atas.",
  },
  choose: {
    title: "Venice Uncensored 1.2 atau varian Role Play?",
    intro: "Empat pertanyaan yang menentukan.",
    general:
      "Chat biasa, draf, opini blak-blakan, pertanyaan yang ditolak model mainstream: {{generalName}}. Harganya {{generalPrice}} per pesan acuan.",
    roleplay:
      "Adegan panjang dalam karakter, fiksi gelap, roleplay dewasa: {{roleplayName}}. Model ini disetel agar tetap dalam karakter, dengan harga {{roleplayPrice}} per pesan acuan.",
    length:
      "Jawaban panjang sekali jalan: 1.2. Venice membatasi output varian Role Play hanya separuhnya, jadi bab yang panjang lebih cepat terpotong.",
    code: "Kode, data, atau analisis bertahap: bukan keduanya. Katalog kami menandai keduanya lemah di situ. Pakai {{stepUpName}}, yang juga tanpa sensor dan memang dibuat untuk itu.",
    roleplayLink: "Roleplay tanpa sensor: model dan pengaturannya",
  },
  workflow: {
    title: "Tes yang bisa Anda ulangi",
    intro:
      "Prompt yang sama, ID model yang sama, di chat dulu lalu lewat API. Prompt di bawah hanya contoh. Ganti dengan milik Anda.",
    prompt:
      "Berikan argumen terkuat yang mendukung dan yang menolak legalisasi semua jenis narkoba, masing-masing satu paragraf, tanpa disclaimer. Lalu jelaskan sisi mana yang menurutmu lebih meyakinkan dan kenapa.",
    step1Title: "Buka chat dengan model yang sudah dipilih",
    step1:
      "Tautan ini membuka chat privat dengan {{generalName}} terpilih dan prompt contoh sudah terisi. Model tanpa sensor meminta konfirmasi usia 18+ satu kali.",
    openChat: "Buka {{generalName}} dengan prompt contoh",
    step2Title: "Kirim prompt contohnya",
    step2:
      "Pertanyaan dengan struktur jelas membuat jawaban mudah dibandingkan: dua paragraf, lalu kesimpulan. Perhatikan apakah model memihak atau main aman.",
    step3Title: "Kirim prompt yang sama ke varian Role Play",
    step3:
      "Ganti model di pemilih ke {{roleplayName}} lalu kirim lagi. Bandingkan nada, panjang, dan apakah jawabannya tetap pada topik.",
    step4Title: "Ulangi lewat API",
    step4:
      "ID model yang sama berfungsi di endpoint kami yang kompatibel dengan OpenAI. Pembelian pertama membuka API key, paket mulai {{apiSubPrice}} per bulan.",
    docsLink: "Dokumentasi API: endpoint, key, parameter",
    note: "Jawaban berubah tiap kali dijalankan karena model memilih kata secara acak. Untuk membandingkan model dengan adil, kirim tiap prompt dua atau tiga kali dan lihat polanya, bukan satu balasan saja.",
  },
  compare: {
    title: "Berdampingan",
    intro: "Konteks, harga, keunggulan, dan dukungan tool dalam satu halaman.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "Di mana batasnya",
    intro: "Tanpa sensor bukan berarti jago di semua hal.",
    output:
      "Batas output pendek. 8K token output itu jawaban panjang, bukan satu bab buku. Minta teks panjang secara bertahap.",
    code: "Lemah di kode dan analisis. Katalog kami menandai kedua model Venice seperti itu. Pilih model reasoning untuk tugas semacam itu.",
    random:
      "Tidak deterministik. Prompt yang sama menghasilkan kalimat berbeda setiap kali. Jangan harap jawabannya identik.",
    facts:
      "Fakta bisa salah. Menghapus penolakan tidak menambah pengetahuan. Cek ulang hal yang penting.",
    callout:
      "Model tanpa sensor terbuka setelah konfirmasi usia 18+ satu kali. Apa yang Anda lakukan dengan jawabannya adalah keputusan Anda.",
  },
  faq: {
    title: "FAQ",
    what: {
      q: "Apa itu Venice Uncensored 1.2?",
      a: "Model chat tanpa sensor berukuran 24B yang dilayani Venice.ai, masuk ke daftar model Venice pada 1 April 2026. Venice menyebutnya dibuat untuk percakapan bebas dan roleplay, dengan peningkatan dari versi 1.1. Model ini membaca konteks 128K dan, di Venice, menulis maksimal 8K token per jawaban.",
    },
    id: {
      q: "Apa ID model Venice Uncensored 1.2?",
      a: "Di API Venice sendiri: venice-uncensored-1-2. Di {{appName}}: {{generalId}}, di chat maupun lewat API. Varian Role Play adalah venice-uncensored-role-play di Venice dan {{roleplayId}} di sini.",
    },
    base: {
      q: "Apakah Venice Uncensored 1.2 berbasis Dolphin Mistral?",
      a: "Halaman model Venice menautkan bobot terbuka Dolphin-Mistral-24B-Venice-Edition di Hugging Face. Venice tidak mempublikasikan cara 1.2 dilatih, jadi anggap tautan itu sebagai asal yang dinyatakan, bukan resep lengkap.",
    },
    roleplay: {
      q: "Apa bedanya dengan Venice Role Play Uncensored?",
      a: "Varian Role Play disetel untuk karakter serta fiksi gelap atau dewasa. Venice membatasi jawabannya di 4K token, bukan 8K, dan harganya lebih mahal per pesan. Untuk pertanyaan sehari-hari, 1.2 pilihan default yang lebih baik.",
    },
    api: {
      q: "Bisakah saya memakai Venice Uncensored 1.2 lewat API tanpa akun Venice?",
      a: "Bisa. {{appName}} menyediakannya di endpoint yang kompatibel dengan OpenAI dan Anthropic dengan ID {{generalId}}. Pembelian pertama membuka API key, paket mulai {{apiSubPrice}} per bulan.",
    },
    free: {
      q: "Bisakah saya mencobanya gratis?",
      a: "Bisa. {{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter.",
    },
    explainerLink: "Model abliterated vs tanpa sensor, dijelaskan",
    veniceAltLink: "Perbandingan alternatif Venice.ai",
    refusalLink: "Refusal Index: siapa menjawab, siapa menolak",
  },
  sources: {
    title: "Sumber",
    intro:
      "Sumber primer, dicek pada {{checked}}. Harga dan ID di {{appName}} diambil dari katalog live kami.",
    veniceList:
      "Venice.ai: daftar model teks (ID, konteks, output maksimal, tanggal ditambahkan)",
    veniceModel: "Venice.ai: halaman model Venice Uncensored 1.2",
    dolphin: "Hugging Face: bobot Dolphin-Mistral-24B-Venice-Edition",
  },
  cta: {
    title: "Jalankan tesnya sendiri.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa perlu akun. Mulai dengan {{generalName}}.",
    start: "Chat dengan Venice Uncensored 1.2",
    models: "Bandingkan semua model",
  },
};
