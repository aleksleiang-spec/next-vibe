import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Janitor AI vs SillyTavern: Biaya, Privasi, Setup (2026)",
    description:
      "Janitor AI adalah situs karakter yang di-hosting. SillyTavern adalah aplikasi gratis yang Anda jalankan sendiri dengan API model. Setup, biaya, ekspor, privasi.",
    category: "Perbandingan",
    imageAlt:
      "Janitor AI vs SillyTavern: chat karakter yang di-hosting melawan frontend yang dijalankan sendiri",
    keywords:
      "Janitor AI vs SillyTavern, SillyTavern vs Janitor AI, Janitor AI atau SillyTavern, alternatif Janitor AI, cara pakai SillyTavern, SillyTavern gratis, Janitor AI proxy, SillyTavern cost, harga Janitor+, ekspor chat Janitor AI, roleplay AI tanpa sensor, uncensored roleplay, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Perbandingan",
    readTime: "8 menit baca",
    title: "Janitor AI vs SillyTavern: sewa kamar atau bangun rumah sendiri",
    subtitle:
      "Situs karakter yang di-hosting melawan frontend yang Anda jalankan sendiri. Dicek di halaman resmi kedua proyek pada {{date}}.",
  },
  intro: {
    lead: "Janitor AI dan SillyTavern sama-sama mempertemukan Anda dengan karakter di chat. Selebihnya beda total: siapa yang meng-hosting, siapa yang membayar model, di mana chat Anda disimpan, dan apa yang terjadi kalau Anda ingin pindah.",
    p2: "Janitor AI adalah situs dan aplikasi dengan jutaan bot publik dan model miliknya sendiri. SillyTavern adalah software gratis dan open source (AGPL-3.0) yang berjalan di komputer Anda dan terhubung ke API model mana pun yang Anda sambungkan. Panduan ini menjawab satu pertanyaan: mana yang cocok dengan cara Anda ber-roleplay. Semua fakta di bawah berasal dari halaman resmi kedua proyek, dibaca pada {{date}}.",
  },
  answer: {
    title: "Jawaban singkat",
    a: "Pilih Janitor AI kalau Anda ingin buka browser dan langsung chat hari ini. Akun gratis mendapat chat tanpa batas di model standar dengan konteks sekitar 9 ribu token. Janitor+ seharga {{monthly}} per bulan di App Store.",
    b: "Pilih SillyTavern kalau Anda ingin kendali penuh dan chat tersimpan di disk sendiri. Software-nya gratis, tapi Anda membayar penyedia model per token atau menjalankan model lokal di hardware sendiri.",
    c: "Keduanya bisa memakai API key Anda sendiri. Janitor AI menyebutnya proxy, SillyTavern menyebutnya koneksi API. Key itulah yang menentukan model mana yang menulis dan apa yang boleh ia tulis.",
  },
  table: {
    title: "Berdampingan",
    intro:
      "Per {{date}}, dari halaman bantuan, dokumentasi, dan halaman toko aplikasi masing-masing proyek.",
    colTopic: "Topik",
    colA: "Janitor AI",
    colB: "SillyTavern",
    rows: {
      what: {
        label: "Apa itu",
        a: "Situs yang di-hosting dan aplikasi ponsel dengan perpustakaan karakter publik.",
        b: "Frontend open source (AGPL-3.0) yang Anda pasang dan jalankan sendiri. Rilis terbaru 1.19.1.",
      },
      setup: {
        label: "Setup",
        a: "Buat akun dan langsung chat. Untuk model sendiri: ikon roda gigi, API Settings, isi nama model, URL proxy, dan key.",
        b: "Pasang Node.js dan Git, clone branch release, jalankan Start.bat atau start.sh, lalu sambungkan API model.",
      },
      models: {
        label: "Model",
        a: "Model chat standar Janitor, swipe Janitor+ dengan model terbaiknya, atau key Anda sendiri lewat proxy.",
        b: "API apa pun yang tersambung: OpenAI, Claude, Google, Mistral, OpenRouter, DeepSeek, dan lainnya, atau lokal lewat KoboldCpp, llama.cpp, dan Ollama.",
      },
      price: {
        label: "Harga",
        a: "Ada paket gratis. Janitor+ {{weekly}} per minggu, {{monthly}} per bulan, atau {{yearly}} per tahun (App Store).",
        b: "Software gratis. Anda membayar API model per token, atau tidak ada biaya tambahan dengan model lokal.",
      },
      adult: {
        label: "Konten dewasa",
        a: "Bot dengan tema seksual atau romantis wajib ditandai Limitless. Aplikasi ponsel dimulai dalam Safe Mode sampai Anda menyalakan NSFW lewat situs web.",
        b: "Tidak menyaring apa pun sendiri. Model dan penyedia yang Anda sambungkan yang menentukan aturannya.",
      },
      data: {
        label: "Lokasi chat",
        a: "Di server Janitor, terikat ke akun Anda.",
        b: "Di folder data instalasi Anda sendiri (default: data/default-user).",
      },
      export: {
        label: "Ekspor",
        a: "Kami tidak menemukan artikel bantuan soal ekspor chat atau karakter. Menghapus akun menghilangkan karakter, persona, dan postingan untuk selamanya.",
        b: "Chat bisa diekspor sebagai .jsonl (bisa diimpor ulang) atau .txt. Karakter diimpor dari file dan diekspor dari daftar karakter.",
      },
      phone: {
        label: "Ponsel",
        a: "Aplikasi resmi iOS dan Android.",
        b: "Tidak ada aplikasi ponsel. Anda menjalankan server dan membukanya di browser ponsel, dengan akses jarak jauh yang Anda atur sendiri.",
      },
    },
  },
  cost: {
    title: "Biaya sebenarnya",
    intro:
      "Tidak ada yang punya biaya tersembunyi. Bedanya hanya siapa yang mengirim tagihan ke Anda.",
    a: "Janitor AI: gratis, atau Janitor+ {{monthly}} per bulan untuk konteks 5x lebih panjang, balasan prioritas, dan swipe bulanan dengan model terbaiknya. Kalau memakai proxy sendiri, Anda juga membayar penyedia itu.",
    b: "SillyTavern: aplikasinya gratis. Setiap balasan berbiaya sesuai tarif penyedia untuk token yang dikirim dan diterima. Seluruh riwayat chat yang Anda simpan di konteks dikirim ulang di setiap balasan.",
    math: "Hitungan contoh, bukan hasil pengukuran: satu balasan yang mengirim {{contextTokens}} token riwayat dan menerima {{replyTokens}} token berbiaya sekitar {{perReply}} dengan harga resmi Venice untuk GLM 5.3 Flash Uncensored ({{inputPrice}} input, {{outputPrice}} output per sejuta token). Itu sekitar {{perThousand}} per 1.000 balasan. Konteks lebih panjang atau model lebih mahal, tagihan pun naik.",
  },
  example: {
    title: "Contoh: satu karakter, dua cara",
    intro:
      "Misalnya Anda ingin petualangan panjang yang romansanya pelan-pelan dengan satu karakter tetap. Kira-kira seperti ini setup yang akan Anda ketik:",
    inputLabel: "Contoh input pengguna, bukan balasan model",
    input:
      "Kapten Mara Vell, penyelundup yang punya utang ke serikat pelabuhan. Humornya kering, tidak pernah memohon. Skenario: aku navigator baru yang baru saja tahu kalau muatannya hidup.",
    aTitle: "Di Janitor AI",
    aOne: "Buat karakter di situs dan pilih Limited atau Limitless sesuai temanya.",
    aTwo: "Chat dengan model default, atau buka API Settings dan tambahkan model proxy, URL, dan key Anda sendiri.",
    aThree:
      "Karakter dan chat tersimpan di akun Janitor Anda. Rencanakan jalan keluar sebelum ceritanya makin panjang: tidak ada fitur ekspor yang terdokumentasi.",
    bTitle: "Di SillyTavern",
    bOne: "Pasang Node.js dan Git, clone branch release, lalu jalankan server.",
    bTwo: "Buka API Connections dan tambahkan key penyedia atau backend lokal.",
    bThree: "Buat karakter atau impor file card, lalu mulai chat.",
    bFour:
      "Backup folder data. Ekspor chat sebagai .jsonl kalau ingin memindahkannya ke instalasi lain.",
  },
  criteria: {
    title: "Cara memutuskan",
    aTitle: "Janitor AI cocok jika",
    aOne: "Anda ingin mulai dalam semenit, di ponsel, tanpa memasang apa pun.",
    aTwo: "Anda suka menjelajahi perpustakaan publik besar berisi karakter buatan orang lain.",
    aThree: "Anda tidak keberatan chat Anda tersimpan di server orang lain.",
    bTitle: "SillyTavern cocok jika",
    bOne: "Anda ingin chat dan karakter tersimpan sebagai file di perangkat sendiri.",
    bTwo: "Anda ingin memilih model apa saja, lokal atau cloud, dan mengatur prompt serta preset.",
    bThree:
      "Anda tidak keberatan menjalankan dan memperbarui server kecil sendiri.",
  },
  limits: {
    title: "Yang tidak bisa dijawab perbandingan ini",
    intro:
      "Kami hanya menyampaikan apa yang dipublikasikan proyeknya. Ada hal yang tidak mereka publikasikan.",
    one: "Halaman kebijakan privasi Janitor AI tidak bisa dimuat saat kami cek, jadi kami tidak membuat klaim soal berapa lama chat disimpan.",
    two: "Panduan proxy Janitor AI memakai OpenRouter sebagai contoh. Penyedia lain yang kompatibel dengan OpenAI mungkin bisa, tapi panduannya tidak mencantumkannya.",
    three:
      "Dokumentasi SillyTavern sendiri memperingatkan bahwa server-nya tidak cukup aman untuk dibuka ke internet. Akses jarak jauh adalah tanggung jawab Anda.",
    four: "Kualitas tulisan tergantung model yang Anda pilih, bukan frontend-nya. Tidak ada alat yang membuat model lemah menulis lebih bagus.",
  },
  us: {
    title: "Posisi {{appName}}",
    intro:
      "Pilihan ketiga: di-hosting seperti Janitor AI, mudah dibawa pindah seperti SillyTavern. {{modelCount}} model dalam satu chat, {{uncensored}} di antaranya tanpa sensor.",
    cards:
      "Card masuk dan keluar: impor Character Card V1, V2, atau V3 dalam format .json atau .png menjadi karakter Anda sendiri, dan ekspor karakter Anda mana pun sebagai file PNG V2 dan JSON untuk SillyTavern. Lorebook tidak ikut diimpor.",
    models:
      "Model: model tanpa sensor yang sama dengan yang disambungkan pengguna SillyTavern, tanpa perlu menempelkan key. {{veniceModels}} model kami berjalan lewat Venice dan {{nanoGptModels}} lewat NanoGPT. Model tanpa sensor butuh satu kali konfirmasi 18+.",
    privacy:
      "Privasi: chat incognito tetap di local storage browser Anda, tanpa perlu akun.",
    api: "API: endpoint yang kompatibel dengan OpenAI, jadi SillyTavern bisa memakai model kami sebagai sumber kustom. Pembelian apa pun membuka akses API.",
    weak: "Di mana yang lain unggul: Janitor AI punya perpustakaan karakter publik yang jauh lebih besar. SillyTavern menawarkan ekstensi, preset, dan model yang sepenuhnya lokal. Kami belum bisa mengimpor lorebook.",
    skillsLink: "Jelajahi karakter dan skill",
    buildLink: "Buat karakter Anda sendiri",
    modelLink: "GLM 5.3 Flash Uncensored: harga dan rute",
    versusLink: "{{appName}} vs Janitor AI: perbandingan lengkap",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Mana yang lebih bagus untuk roleplay, Janitor AI atau SillyTavern?",
      a: "Tidak ada yang menulis balasannya. Yang menulis adalah model. Janitor AI lebih baik kalau Anda ingin tanpa setup dan punya perpustakaan bot publik. SillyTavern lebih baik kalau Anda ingin kendali, bebas memilih model, dan chat tersimpan di perangkat sendiri.",
    },
    free: {
      q: "Apakah SillyTavern gratis?",
      a: "Ya, software-nya gratis dan open source di bawah AGPL-3.0. Modelnya tidak, kecuali Anda menjalankannya secara lokal di hardware sendiri. API cloud menagih per token.",
    },
    move: {
      q: "Bisakah saya memindahkan karakter dari Janitor AI ke SillyTavern?",
      a: "Janitor AI tidak mendokumentasikan ekspor karakter maupun chat. Anda bisa membuat ulang karakter di SillyTavern dengan menyalin deskripsi publiknya ke card baru. Card yang sudah berbentuk file bisa langsung diimpor.",
    },
    private: {
      q: "Mana yang lebih privat?",
      a: "SillyTavern dengan model lokal: tidak ada yang keluar dari perangkat Anda. Dengan API cloud, penyedia itu melihat prompt Anda. Janitor AI menyimpan chat di server-nya, terikat ke akun Anda.",
    },
    phone: {
      q: "Apakah SillyTavern bisa dipakai di ponsel?",
      a: "Tidak ada aplikasinya. Anda menjalankan SillyTavern di komputer atau server lalu membukanya di browser ponsel, dan itu butuh akses jarak jauh yang diatur dengan aman. Janitor AI punya aplikasi resmi iOS dan Android.",
    },
  },
  sources: {
    title: "Sumber",
    intro: "Hanya sumber primer, masing-masing dibaca pada {{date}}.",
    items: {
      janitorPlus: "Bantuan Janitor AI: isi Janitor+ dan paket gratis.",
      janitorStore: "Halaman App Store AS: harga Janitor+.",
      janitorProxy: "Bantuan Janitor AI: panduan cepat proxy.",
      janitorLimitless: "Bantuan Janitor AI: Limited vs Limitless.",
      janitorApp: "Bantuan Janitor AI: moderasi aplikasi ponsel.",
      janitorDelete: "Bantuan Janitor AI: menghapus akun.",
      stInstall: "Dokumentasi SillyTavern: instalasi di Windows.",
      stApis: "Dokumentasi SillyTavern: koneksi API.",
      stChats: "Dokumentasi SillyTavern: pengelolaan dan ekspor file chat.",
      stAdmin: "Dokumentasi SillyTavern: administrasi dan keamanan.",
      stReleases: "Rilis SillyTavern: versi 1.19.1.",
      veniceModels: "API model Venice: harga resmi GLM 5.3 Flash Uncensored.",
    },
  },
  cta: {
    title: "Tanpa instalasi. Card yang bisa dibawa ke mana saja.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa akun dan tanpa API key.",
    start: "Mulai roleplay",
    chat: "Buka chat incognito",
  },
};
