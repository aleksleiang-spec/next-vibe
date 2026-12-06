import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Panduan Wan 3.0: Cara Pakai, Harga, Batas | {{appName}}",
    description:
      "Wan 3.0 di {{appName}}: dari storyboard ke klip, input yang berfungsi, biaya per detik dan per klip, dan kenapa filternya tergantung penyedia.",
    category: "Panduan Model",
    imageAlt: "{{appName}}: panduan model video Wan 3.0",
    keywords:
      "Wan 3.0, Wan 3.0 uncensored, Wan 3.0 tanpa sensor, Wan 3 uncensored, Wan video, Alibaba Wan 3.0, cara pakai Wan 3.0, harga Wan 3.0, Wan 3.0 image to video, durasi Wan 3.0, Wan 3.0 first last frame, storyboard ke video AI, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Model",
    readTime: "8 menit baca",
    title: "Wan 3.0: dari storyboard ke video",
    subtitle:
      "Model video Alibaba dengan satu saldo: input apa yang diterimanya, berapa biaya satu klip, dan kenapa soal filter bergantung pada siapa yang menjalankannya.",
  },
  intro: {
    lead: "Wan 3.0 adalah model video buatan Alibaba. Di {{appName}}, model ini berjalan lewat {{provider}} di tingkat Terbuka kami: masukkan teks atau gambar awal, keluar klip {{minSeconds}} sampai {{maxSeconds}} detik, {{resolutions}}, lengkap dengan suara bawaan. Mulai dari {{lowRate}} kredit per detik.",
    p2: "Jawaban langsung untuk pencarian yang paling sering membawa orang ke sini: Wan 3.0 tidak tanpa sensor di {{appName}}. Nama model yang sama dijalankan dengan aturan berbeda oleh penyedia yang berbeda. Di bawah: aturan-aturan itu, storyboard aman yang diubah jadi klip langkah demi langkah, setiap input, biaya nyata, dan batasannya.",
    unavailable:
      "Wan 3.0 sedang tidak aktif di instance ini. Fakta soal kebijakan di bawah tetap berlaku; harga hanya tampil untuk model yang aktif.",
  },
  policy: {
    title: "Apakah Wan 3.0 tanpa sensor? Tergantung penyedianya",
    intro:
      "Bobot model adalah satu hal. Aturan layanan yang menjalankannya adalah hal lain. Dicek pada 3 Desember 2026:",
    ours: "Di {{appName}}: Wan 3.0 berjalan lewat {{provider}} dan masuk tingkat Terbuka kami. Kami tidak menambahkan filter sendiri, tapi moderasi penyedia tetap berlaku. Job yang ditolak tidak dikenai biaya.",
    openrouter:
      "OpenRouter: syaratnya mewajibkan Anda mengikuti syarat model dan penyedia yang Anda pakai, dan mengizinkan OpenRouter menyaring input. Untuk Wan 3.0, OpenRouter mencantumkan Alibaba sebagai penyedia.",
    venice:
      "Venice.ai: daftar model publiknya menandai varian Wan 3.0 milik Venice sendiri sebagai uncensored. Saat ini {{appName}} tidak menjalankan Wan 3.0 lewat Venice, jadi tanda itu tidak berlaku di sini.",
    takeaway:
      "Jadi “Wan 3.0 uncensored” adalah sifat sebuah layanan, bukan sifat nama modelnya. Cek siapa yang sebenarnya menjalankan job Anda.",
    uncensoredHere:
      "Butuh output tanpa sensor di {{appName}} hari ini? Pakai model gambar tanpa sensor (Lustify v8, Chroma) dan model chat tanpa sensor. Video eksplisit tidak tersedia.",
    lustifyLink: "Panduan Lustify v8: gambar fotorealistis tanpa sensor",
  },
  inputs: {
    title: "Input dan kontrol, satu per satu",
    intro:
      "Apa yang dikirim generator video ke Wan 3.0 di rute ini. Di chat, AI bisa meneruskan prompt, model, dan gambar; durasi, resolusi, dan rasio aspek tetap default.",
    colInput: "Input",
    colStatus: "Status",
    colNote: "Yang perlu diketahui",
    status: {
      works: "Berfungsi",
      notAvailable: "Tidak tersedia",
      generatorOnly: "Hanya di halaman generator",
      notForwarded: "Tidak dikirim",
      notCovered: "Tidak dibahas di sini",
      alwaysOn: "Selalu aktif",
      off: "Mati",
    },
    rows: {
      prompt: {
        name: "Prompt teks",
        note: "Maksimal 2.000 karakter. Subjek, aksi, kamera, cahaya, suara.",
      },
      firstFrame: {
        name: "Gambar awal",
        note: "Menjadi frame pembuka. Itulah image to video.",
      },
      lastFrame: {
        name: "Gambar akhir",
        note: "Mengunci frame terakhir. Model menganimasikan dari awal ke akhir.",
      },
      references: {
        name: "Video atau audio referensi",
        note: "OpenRouter mencantumkan input video dan audio untuk Wan 3.0. Kami belum memverifikasinya di rute ini, jadi panduan ini tidak mengandalkannya.",
      },
      negative: {
        name: "Negative prompt",
        note: "Kolomnya ada di halaman generator, tapi tidak diteruskan di rute ini. Tulis saja apa yang Anda inginkan.",
      },
      duration: {
        name: "Durasi",
        note: "{{minSeconds}} sampai {{maxSeconds}} detik. Chat meminta {{chatSeconds}} detik.",
      },
      resolution: {
        name: "Resolusi",
        note: "{{resolutions}}. Makin tinggi, makin mahal per detik.",
      },
      aspect: {
        name: "Rasio aspek",
        note: "{{aspects}}.",
      },
      audio: {
        name: "Suara",
        note: "Audio bawaan dibuat bersama gambar di setiap klip dari rute ini.",
      },
    },
  },
  workflow: {
    title: "Alur kerja: storyboard aman menjadi tiga klip",
    intro:
      "Contoh proyek: pembuka 3 shot untuk film pendek tentang penjaga mercusuar. Tidak ada yang sadis. Daftar shot di bawah adalah contoh input yang akan Anda tulis; tidak ada output yang ditampilkan, karena setiap percobaan berbeda.",
    storyboardLabel: "Contoh storyboard (input Anda)",
    shots: {
      one: "Shot 1, wide: mercusuar putih di tanjung berbatu saat senja, ombak di bawah, kamera maju pelan, angin dan suara camar.",
      two: "Shot 2, close-up: tangan yang kasar menyalakan korek api dan lampu minyak, nyala api hangat berkedip, desis api.",
      three:
        "Shot 3, wide: sorot lampu menyapu laut yang gelap, kamera diam, dengung rendah dan debur ombak di kejauhan.",
    },
    steps: {
      write: {
        title: "Satu shot, satu prompt",
        body: "Tulis setiap shot sebagai klip tersendiri: subjek, aksi, gerakan kamera, cahaya, suara. Wan 3.0 menghasilkan suara, jadi sebutkan suara yang Anda mau.",
      },
      frames: {
        title: "Opsional: beri setiap shot gambar awal",
        body: "Buat satu gambar diam per shot dengan model gambar, lalu lampirkan sebagai gambar awal. Palet warna yang sama di setiap gambar membuat shot tetap konsisten. Tambahkan gambar akhir kalau frame terakhir harus mendarat persis.",
      },
      draft: {
        title: "Buat draf murah dulu",
        body: "Jalankan ketiga shot di {{lowRes}} dan {{draftSeconds}} detik dulu. Biayanya {{draftTotal}} kredit ({{draftTotalPrice}}) untuk satu set. Perbaiki prompt di tahap ini, bukan di render final.",
      },
      final: {
        title: "Render yang sudah lolos",
        body: "Jalankan ulang prompt yang sudah disetujui di {{finalRes}} dan {{finalSeconds}} detik di halaman generator video: {{finalTotal}} kredit ({{finalTotalPrice}}) untuk tiga shot.",
      },
      edit: {
        title: "Potong di editor Anda",
        body: "Unduh klipnya lalu gabungkan di editor video mana pun. {{appName}} tidak menyambung klip.",
      },
    },
    generatorLink: "Buka generator video dengan Wan 3.0",
  },
  cost: {
    title: "Berapa biaya Wan 3.0 di sini",
    intro:
      "Kredit per detik dikali jumlah detik. Tarif di bawah sudah termasuk markup kami {{markup}}%. 1 kredit = {{creditValue}}.",
    colResolution: "Resolusi",
    colRate: "Kredit / detik",
    colChat: "Klip {{chatSeconds}} dtk",
    colLong: "Klip {{maxSeconds}} dtk",
    defaultResolution: "Default penyedia",
    reported:
      "Wan 3.0 berjalan lewat OpenRouter, yang melaporkan biaya nyata penyedia untuk setiap job. Kami menagih biaya itu ditambah markup kami, jadi tagihan akhir bisa sedikit di bawah atau di atas tarif yang tercantum.",
    failed:
      "Kredit baru dipotong setelah klip terkirim. Job gagal, prompt ditolak, waktu habis: tidak ada biaya.",
    plans:
      "Paket mulai dari {{subPrice}} per bulan. Paket kredit bisa menambah saldo paket apa pun.",
    pricingLink: "Lihat paket langganan dan paket kredit",
  },
  decide: {
    title: "Wan 3.0 atau model video lain?",
    intro: "Pilih berdasarkan spesifikasi yang Anda butuhkan, bukan hype.",
    use: "Pilih Wan 3.0 untuk take panjang hingga {{maxSeconds}} detik, frame awal dan akhir, suara dalam sekali proses, dan {{highRes}} di level tertinggi.",
    compare:
      "Menimbang dengan Seedance 2.5? Perbandingan langsungnya menampilkan keduanya berdampingan dengan pekerjaan yang sama dan harganya.",
    compareLink: "Seedance vs Wan: panduan memilih",
    allLink: "Semua model video dibandingkan, lengkap dengan harga",
  },
  limits: {
    title: "Batasannya, apa adanya",
    intro: "Ketahui batasnya sebelum mengeluarkan kredit.",
    filter:
      "Tingkat Terbuka: kami tidak menambah sensor sendiri, tapi moderasi penyedia berlaku. Konten eksplisit bisa ditolak di sisi penyedia.",
    chat: "Di chat, durasi, resolusi, dan rasio aspek tetap default. Pakai halaman generator video untuk kontrol penuh.",
    time: "Satu klip butuh sekitar satu menit sampai beberapa menit.",
    references:
      "Panduan ini hanya membahas gambar awal dan gambar akhir. Input referensi lain yang dicantumkan penyedia belum diverifikasi di rute ini.",
    legacy:
      "Versi Wan yang lebih lama ({{legacyNames}}) ditandai legacy dan tidak dibahas di panduan ini.",
    stitch:
      "Satu klip per permintaan. Film dengan banyak shot Anda potong sendiri di editor.",
    callout:
      "Tanpa sensor adalah janji kami untuk chat dan untuk model gambar tanpa sensor khusus. Video di {{appName}} berjalan di model dari lab besar, dengan filter dari penyedianya.",
  },
  faq: {
    title: "FAQ",
    uncensored: {
      q: "Apakah Wan 3.0 tanpa sensor?",
      a: "Tidak di {{appName}}. Di sini model ini berjalan lewat {{provider}} di tingkat Terbuka kami, dengan moderasi penyedia. Venice.ai menandai varian Wan 3.0 miliknya sebagai uncensored, tapi {{appName}} tidak memakai rute itu. Untuk output tanpa sensor di sini, pakai model gambar dan chat tanpa sensor.",
    },
    length: {
      q: "Berapa lama durasi maksimal klip Wan 3.0?",
      a: "{{minSeconds}} sampai {{maxSeconds}} detik per klip di rute ini. Permintaan lewat chat meminta {{chatSeconds}} detik; atur durasi lebih panjang di halaman generator video.",
    },
    cost: {
      q: "Berapa harga Wan 3.0?",
      a: "Mulai {{lowRate}} kredit per detik di {{lowRes}} sampai {{highRate}} di {{highRes}}, sudah termasuk markup. Klip {{chatSeconds}} detik di {{lowRes}} berharga {{chatLowCredits}} kredit ({{chatLowPrice}}).",
    },
    image: {
      q: "Bisakah Wan 3.0 menganimasikan gambar saya?",
      a: "Bisa. Lampirkan gambar di chat atau jadikan gambar awal di halaman generator video. Tambahkan gambar kedua sebagai frame akhir untuk mengunci endingnya.",
    },
    audio: {
      q: "Apakah Wan 3.0 menghasilkan suara?",
      a: "Ya. Rute ini menghasilkan audio bawaan di setiap klip. Jelaskan suaranya di prompt.",
    },
    negative: {
      q: "Apakah negative prompt berfungsi di Wan 3.0?",
      a: "Tidak di rute ini: kolomnya tidak diteruskan. Tulis saja apa yang ingin Anda lihat.",
    },
    older: {
      q: "Bagaimana dengan Wan 2.x?",
      a: "Versi Wan yang lebih lama ditandai legacy di {{appName}}. Wan 3.0 menggantikannya di jajaran saat ini.",
    },
    imageLink: "Generator gambar AI tanpa sensor: model aktif dan harga",
    faqLink: "FAQ AI tanpa sensor: jawaban langsung",
  },
  sources: {
    title: "Sumber",
    intro: "Sumber primer, dicek pada 3 Desember 2026.",
    items: {
      openrouterModel:
        "OpenRouter, halaman model Wan 3.0: penyedia, input, durasi, resolusi, harga daftar.",
      openrouterTerms:
        "Syarat layanan OpenRouter: syarat model dan penyedia berlaku, penyaringan input.",
      veniceModels:
        "API Venice, daftar model video live: tanda uncensored pada varian Wan 3.0 miliknya.",
      registry:
        "Registri model video kami (open source): rute, tingkat, durasi, tarif, audio.",
    },
  },
  cta: {
    title: "Storyboard dulu. Baru render.",
    subtitle:
      "Wan 3.0 langsung terpilih di halaman generator video. Draf di {{lowRes}}, selesaikan di {{highRes}}.",
    generate: "Buka Wan 3.0",
    compare: "Seedance vs Wan",
  },
};
