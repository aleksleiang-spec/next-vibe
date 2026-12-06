import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Claude Tanpa Sensor? Alasan & Solusinya | {{appName}}",
    description:
      "Claude tanpa sensor tidak ada. Kenapa Claude menolak, kenapa jailbreak dan situs 'Claude tanpa sensor' gagal, dan solusinya: Claude plus model tanpa sensor.",
    category: "Panduan Model",
    imageAlt: "Claude berdampingan dengan model tanpa sensor dalam satu chat",
    keywords:
      "Claude tanpa sensor, Claude uncensored, uncensored Claude, jailbreak Claude, Claude tanpa batasan, Claude menolak, alternatif Claude untuk fiksi, alternatif Claude tanpa sensor, alternatif Claude NSFW, Claude without filters, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Model",
    readTime: "7 menit baca",
    title: "Claude tanpa sensor? Kenapa mustahil, dan apa yang berhasil.",
    subtitle:
      "Pakai {{claudeName}} untuk keahliannya. Serahkan sisanya ke {{count}} model tanpa lapisan penolakan, di thread yang sama.",
  },
  intro: {
    lead: "Prosa Claude termasuk yang terbaik di antara semua model. Tapi ia juga berhenti di tengah adegan, menambahkan disclaimer yang tidak diminta, atau mengubah penjahat Anda jadi terapis.",
    p2: "Tidak ada tombol untuk mematikannya. Berikut alasannya, apa yang tidak berhasil, dan pengaturan yang berhasil: {{claudeName}} dan model tanpa sensor berdampingan, satu percakapan, satu saldo. {{appName}} menjalankan keduanya.",
  },
  why: {
    title: "Kenapa Claude menolak",
    intro: "Tiga alasan, dan tidak satu pun berupa pengaturan.",
    trained:
      "Tertanam lewat pelatihan. Anthropic melatih nilai-nilainya langsung ke dalam model. Penolakan berasal dari pelatihan, bukan dari filter yang bisa dimatikan.",
    policy:
      "Kebijakan berlaku di mana saja. Kebijakan penggunaan Anthropic berlaku di setiap aplikasi dan API yang menyajikan Claude, termasuk kami. Tampilan depan yang berbeda tidak mengubah modelnya.",
    closed:
      "Bobot tertutup. Tidak ada pihak di luar Anthropic yang bisa memodifikasi Claude. Model terbuka bisa di-abliterate, sedikit diubah agar berhenti mengelak. Claude tidak bisa.",
  },
  tricks: {
    title: "Yang tidak berhasil",
    intro: "Tiap minggu muncul trik baru. Masalahnya selalu sama.",
    jailbreak:
      "Prompt jailbreak. Cepat ditambal, membuat tulisan lebih buruk, dan membobol pengamanan melanggar ketentuan Anthropic. Akun bisa diblokir karenanya.",
    fiction:
      '"Ini cuma fiksi." Membantu untuk materi ringan. Gagal tepat di adegan yang paling penting.',
    fake: 'Situs "Claude tanpa sensor". Entah prompt jailbreak yang dibungkus, atau model lain yang memakai nama Claude. Anda tidak bisa memastikan yang mana.',
    callout:
      "Jika sebuah situs menjanjikan Claude tanpa sensor, tanyakan model apa yang sebenarnya menjawab. Jawaban jujurnya tidak pernah Claude.",
    jailbreakLink: "Kenapa prompt jailbreak selalu gagal lagi",
  },
  switch: {
    title: "Yang berhasil: ganti model per pesan",
    intro:
      "{{claudeName}} dan model tanpa sensor berbagi satu thread. Modelnya berganti, ceritanya tetap.",
    steps: {
      draft: {
        title: "Buat draf dengan Claude",
        body: "Kerangka, struktur, dialog: bagian yang dikuasai {{claudeName}}.",
      },
      switch: {
        title: "Ganti saat ia mogok",
        body: "Pilih model tanpa sensor untuk pesan berikutnya. Ia membaca seluruh percakapan dan menulis adegan yang ditolak Claude.",
      },
      back: {
        title: "Kembali untuk memoles",
        body: "Serahkan teks kembali ke Claude untuk penyuntingan baris jika isinya memungkinkan. Atau lanjutkan tanpa sensor.",
      },
      compare: {
        title: "Bandingkan dengan prompt yang sama",
        body: "Ragu suara mana yang cocok? Kirim satu prompt ke dua model dan simpan draf yang lebih baik.",
      },
    },
  },
  models: {
    title: "Claude dan pilihan tanpa sensor, berdampingan",
    intro:
      "Tingkat konten atau metode tanpa sensor di bawah setiap nama. Langsung dari katalog kami.",
    colModel: "Model",
    colContext: "Konteks",
    colStrengths: "Unggul di",
    colPrice: "Per pesan",
    colChat: "Coba",
    chatLink: "Chat dengan {{model}}",
    footnote: "Harga satu pesan acuan, sudah termasuk markup {{markup}}% kami.",
  },
  picks: {
    title: "Model tanpa sensor mana untuk tugas apa",
    intro: "Chat yang sama dengan Claude. Pilih berdasarkan tugas, bukan hype.",
    long: {
      title: "Karya kreatif panjang: {{model}}",
      body: "Kimi andalan Moonshot AI, versi abliterated. Menjaga alur panjang tetap utuh dan bernalar di dalamnya. {{price}} per pesan.",
    },
    fast: {
      title: "Serba bisa yang cepat: {{model}}",
      body: "Model arus utama yang sedikit diubah agar berhenti mengelak. Cepat, tajam, bagus untuk prosa dan kode. {{price}} per pesan.",
    },
    contrary: {
      title: "Pandangan yang tak akan disuarakan Claude: {{model}}",
      body: "{{model}} dilatih dengan buku dan dokumen yang dilarang di internet arus utama, sehingga menghasilkan model dengan pandangan politik yang berlawanan. Untuk karakter dan esai yang menentang konsensus. {{price}} per pesan.",
    },
    roleplay: {
      title: "Karakter dan adegan gelap: {{model}}",
      body: "Di-fine-tune untuk roleplay. Tetap dalam karakter dan tidak keluar dari cerita untuk memperingatkan Anda. {{price}} per pesan.",
    },
    cheap: {
      title: "Draf pertama yang murah: {{model}}",
      body: "DeepSeek dengan penolakan yang dihapus. Cepat dan murah untuk menulis draf dalam jumlah besar. {{price}} per pesan.",
    },
    compareLink: "{{a}} vs {{b}}",
    writerLink: "Penulis AI tanpa sensor: panduan lengkap",
  },
  limits: {
    title: "Batasan yang jujur",
    intro: "Tanpa penolakan tidak sama dengan tanpa kompromi.",
    style:
      "Suara berbeda. Setiap model menulis dengan cara berbeda. Coba dua model pada adegan yang sama sebelum memutuskan.",
    mistakes:
      "Kesalahan yang sama. Model tanpa sensor sama seringnya salah fakta dengan versi aslinya. Periksa yang penting.",
    claude:
      "Claude tetap Claude. Berganti model tidak pernah mengubah apa yang mau ditulis Claude. Artinya hanya Anda tidak terjebak dengannya.",
    callout:
      "Model tanpa sensor terbuka setelah konfirmasi 18+ satu kali. Anda yang menentukan apa yang Anda baca.",
  },
  faq: {
    title: "FAQ",
    can: {
      q: "Bisakah Claude dibuat tanpa sensor?",
      a: "Tidak. Penolakan Claude tertanam lewat pelatihan di model tertutup, jadi tidak ada yang bisa menghapusnya. Apa pun yang dijual sebagai Claude tanpa sensor adalah trik prompt atau model lain. Model terbuka yang penolakannya dihapus adalah alternatif yang nyata.",
    },
    jailbreak: {
      q: "Apakah jailbreak Claude diperbolehkan?",
      a: "Tidak. Mengakali pengamanan melanggar kebijakan penggunaan Anthropic dan bisa membuat akun Anda hilang. Kualitas output juga turun. Beralih ke model tanpa lapisan penolakan memberi hasil yang sama tanpa risiko.",
    },
    best: {
      q: "Apa alternatif Claude terbaik untuk fiksi?",
      a: "Untuk fiksi panjang, gelap, atau eksplisit: model abliterated seperti {{firstName}}. Untuk karakter yang menentang arus utama: {{ownModel}}. Untuk roleplay: fine-tune khusus roleplay. Di {{appName}} semuanya ada di samping Claude.",
    },
    same: {
      q: "Bisakah saya memakai Claude dan model tanpa sensor dalam satu chat?",
      a: "Bisa. Pilih model per pesan. Riwayat percakapan ikut terbawa, jadi model tanpa sensor melanjutkan tepat di tempat Claude berhenti.",
    },
    api: {
      q: "Bisakah saya memanggil Claude dan model tanpa sensor lewat satu API?",
      a: "Bisa. Endpoint yang kompatibel dengan OpenAI dan Anthropic, satu kunci untuk Claude dan model tanpa sensor. Pembelian pertama Anda membuka kunci API, paket mulai dari {{apiSubPrice}} per bulan.",
    },
    free: {
      q: "Bisakah saya mencobanya gratis?",
      a: "Bisa. {{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter. Model tanpa sensor sudah termasuk setelah konfirmasi 18+ satu kali.",
    },
    chatLink: "Chat AI tanpa sensor: pilih model dan mulai",
    roleplayLink: "Roleplay AI tanpa sensor",
    refusalLink: "Indeks Penolakan: siapa menjawab, siapa menolak",
  },
  cta: {
    title: "Tetap pakai pena Claude. Lepaskan remnya.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa akun. Mulai dengan {{firstName}}.",
    start: "Mulai chat tanpa sensor",
    models: "Bandingkan semua model",
  },
};
