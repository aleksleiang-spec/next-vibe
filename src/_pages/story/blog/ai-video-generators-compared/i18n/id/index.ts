import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Generator video AI tanpa sensor? Model live | {{appName}}",
    description:
      "Adakah generator video AI tanpa sensor? Jawaban jujur, plus {{modelCount}} model video dibandingkan: Kling, Seedance, Veo 3.1, Sora 2, Wan. Harga asli.",
    category: "Perbandingan model",
    imageAlt: "{{appName}}: generator video AI dibandingkan berdampingan",
    keywords:
      "generator video AI tanpa sensor, generator video AI terbaik, generator video AI, Kling vs Seedance, Seedance 2.0, Seedance 2.5, Kling 3.0, Veo 3.1 vs Sora 2, Veo 3.1, Sora 2, Wan 3.0, Hailuo 3, Grok Imagine video, Gemini Omni, Runway Gen-4.5, AI gambar ke video, AI teks ke video, generator video AI tanpa watermark, harga generator video AI per detik, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke blog",
    category: "Perbandingan model",
    readTime: "10 menit baca",
    title: "Generator video AI tanpa sensor? {{modelCount}} model dibandingkan",
    subtitle:
      "Kling vs Seedance, Veo vs Sora, Wan, Hailuo, Grok Imagine, dan Gemini Omni. Status filter apa adanya, harga live per detik, durasi klip, kontrol frame, dan suara.",
  },
  intro: {
    lead: "{{appName}} menjalankan dua model video tanpa sensor: Seedance 2.5 Uncensored dan Seedance 2.5 Flash Uncensored. Setelah konfirmasi 18+ satu kali, keduanya menampilkan ketelanjangan dan adegan sensual; adegan seks eksplisit tetap keluar dalam versi yang diperhalus. Model video lain dari {{labCount}} lab ada di kelas terbuka kami, di balik filter penyedianya. Total {{modelCount}} model video, klip mulai {{cheapestClipPrice}}, tanpa watermark dari kami. Untuk generasi yang sepenuhnya eksplisit dengan saldo yang sama, kami punya {{uncensoredImageCount}} model gambar dan {{uncensoredChatCount}} model chat tanpa sensor, termasuk model abliterated dan UncensoredLM, yang dilatih dengan buku dan dokumen yang dilarang di internet arus utama.",
    p2: "Di bawah: semua model video live dari registri kami, berdampingan (input, kontrol frame, durasi, resolusi, audio, dan harga asli per detik), pilihan per jenis pekerjaan, adu langsung, cara membuat klip dari chat atau halaman generator video, serta batasannya tanpa ditutupi.",
  },
  table: {
    title: "Perbandingan {{modelCount}} model video",
    intro:
      "Semua model terkini dari {{labCount}} lab, termurah per detik lebih dulu. Harga sudah termasuk markup {{markup}}% kami. 1 kredit = {{creditValue}}.",
    colModel: "Model",
    colInput: "Input",
    colFrames: "Frame",
    colLength: "Durasi",
    colResolution: "Resolusi",
    colAudio: "Audio",
    colRate: "Kredit / detik",
    colClip: "Klip chat",
    i2v: "Teks atau gambar",
    t2v: "Teks",
    v2v: "Teks dan video",
    videoAudio: "Video dan audio",
    framesFirst: "Frame awal",
    framesFirstLast: "Frame awal dan akhir",
    framesNone: "Tanpa kontrol frame",
    secondsFixed: "{{max}} dtk",
    seconds: "{{min}} sampai {{max}} dtk",
    resolutionDefault: "Bawaan penyedia",
    audioYes: "Audio bawaan",
    audioNo: "Tanpa suara",
    withImage: "Dengan gambar: {{credits}}",
    clipValue: "{{credits}} kredit, {{seconds}} dtk",
    footnote:
      'Kredit / detik adalah tarif pada resolusi bawaan model. Jika resolusi mengubah harga, baris kecil mencantumkan tiap tarifnya. "Dengan gambar" adalah tarif saat gambar terlampir memindahkan pekerjaan ke rute gambar model itu. Klip chat adalah biaya satu permintaan dari chat: diminta {{seconds}} detik, dibulatkan ke durasi terdekat yang didukung model.',
    allModels: "Lihat semua model dengan spesifikasi lengkap",
  },
  picks: {
    title: "Generator video AI terbaik untuk tiap pekerjaan",
    intro:
      "Tidak ada satu yang terbaik. Yang ada: paling cocok untuk adegannya. Enam pekerjaan, model yang pas, dan fakta keras di bawah masing-masing.",
    factLine:
      "{{rate}} kredit/dtk · hingga {{max}} dtk · {{resolution}} · {{audio}} · {{frames}}",
    quality: {
      title: "Kualitas terbaik: hasil akhir",
      body: "Saat klip itu sendiri yang diserahkan. Realisme sinematik, fisika yang meyakinkan, hasil yang rapi. Harganya paling atas, jadi matangkan prompt di model murah dulu, lalu render di sini.",
    },
    budget: {
      title: "Termurah: draf dan volume",
      body: "Uji prompt, ulangi gerakan, isi media sosial dalam jumlah banyak. Detail lebih sedikit, tagihan jauh lebih kecil. Sebagian besar percobaan Anda cukup di sini.",
    },
    long: {
      title: "Klip terpanjang: satu take tanpa putus",
      body: "Hingga {{longestSeconds}} detik dalam satu klip. Lebih sedikit potongan, lebih sedikit sambungan. Atur durasi di halaman generator video; permintaan dari chat meminta {{seconds}} detik.",
    },
    frames: {
      title: "Kontrol frame awal dan akhir",
      body: "Serahkan frame pertama dan terakhir, model mengisi gerakan di antaranya. Transisi, reveal produk, loop yang mulus. {{lastFrameCount}} model menerima frame akhir.",
    },
    audio: {
      title: "Suara langsung dalam satu proses",
      body: "Gambar dan audio dalam satu generasi: suasana, efek, dan di beberapa model juga dialog. Tanpa langkah suara terpisah, tanpa sinkronisasi manual. {{audioCount}} model membuat suara sendiri.",
    },
    editing: {
      title: "Spesialis: avatar, lip sync, editing",
      body: "Bukan untuk adegan baru dari prompt. Omnihuman 1.5 menghidupkan orang dari satu foto dan satu trek audio. Lipsync 2 mencocokkan gerak bibir di rekaman yang ada dengan suara baru. Gen4 Aleph mengedit rekaman yang ada: tambah atau hapus objek, ubah gaya, ubah pencahayaan, ganti sudut kamera.",
    },
  },
  versus: {
    title: "Adu langsung: perbandingan yang paling dicari",
    intro:
      "Empat perbandingan yang terus muncul. Untuk apa tiap model dibuat, dan kapan memilih yang mana.",
    pairTitle: "{{a}} vs {{b}}",
    klingSeedance:
      "{{a}} adalah pilihan hemat di lini Kling 3: gerakan hidup dan meyakinkan, audio bawaan, frame awal dan akhir, klip hingga {{aMax}} detik. Kekurangannya: mentok di 720p. {{b}} mencapai 4K dan menerima input referensi yang menjaga karakter tetap konsisten antaradegan. Per detik: {{aRate}} kredit untuk {{a}}, {{bRate}} untuk {{b}}. Draf dan klip media sosial: {{a}}. Adegan cerita dengan karakter yang sama dari adegan ke adegan: {{b}}.",
    veoSora:
      "{{a}} adalah andalan Google: realisme sinematik, audio bawaan dengan dialog dan efek, frame awal dan akhir, gambar sebagai adegan pembuka, hingga 4K. {{b}} milik OpenAI, dikenal dengan fisika yang meyakinkan. Di platform ini hanya menerima teks, hanya lanskap. Durasi maksimum: {{aMax}} detik untuk {{a}}, {{bMax}} untuk {{b}}. Per detik: {{aRate}} kredit lawan {{bRate}}. Butuh suara atau gambar pembuka: {{a}}. Prompt teks murni, take lebih panjang: {{b}}.",
    hailuoWan:
      "{{a}} mengejar ketajaman: output 2K, audio bawaan, frame awal dan akhir, klip hingga {{aMax}} detik. {{b}} mengejar durasi: hingga {{bMax}} detik dalam satu take, audio bawaan, kontrol frame, 480p sampai 1080p, plus tier 480p murah untuk draf. Per detik: {{aRate}} kredit untuk {{a}}, {{bRate}} untuk {{b}}. Adegan pendek yang tajam: {{a}}. Take panjang dengan anggaran terbatas: {{b}}.",
    grokGemini:
      "{{a}} milik xAI: 480p sampai 1080p, frame awal opsional, tanpa suara, klip hingga {{aMax}} detik. {{b}} milik Google: audio bawaan, frame awal dan akhir, 360p sampai 4K, klip hingga {{bMax}} detik. Per detik: {{aRate}} kredit lawan {{bRate}}. Suara dan kontrol frame: {{b}}. Klip senyap cepat dengan durasi apa pun mulai satu detik: {{a}}.",
    verdict:
      "Tidak ada model yang menang di semua pekerjaan. Mulai dari yang murah: {{cheapestName}} berjalan di {{minRate}} kredit per detik. Butuh suara? {{audioCount}} model membuatnya sendiri. Butuh akhir yang pasti? {{lastFrameCount}} menerima frame akhir. Bayar premium hanya untuk render yang Anda simpan.",
  },
  chat: {
    title: "Buat video dari chat mana pun",
    intro:
      "Tanpa aplikasi terpisah, tanpa akun baru. Minta di chat mana pun di {{appName}}, AI yang memanggil generator video untuk Anda.",
    steps: {
      ask: {
        title: "Jelaskan adegannya",
        body: 'Subjek, gerakan, kamera, suasana. Kata-kata biasa. "Seekor rubah berlari di salju segar saat fajar, tracking shot rendah." AI mengubahnya menjadi permintaan generasi.',
      },
      model: {
        title: "Pakai bawaan, atau sebut modelnya",
        body: 'Pengaturan video di skill Anda menentukan model, {{defaultModel}} kecuali sudah Anda ganti. Mau yang lain? Sebutkan di prompt: "pakai Kling 3.0". AI meneruskan model itu.',
      },
      image: {
        title: "Lampirkan gambar untuk dianimasikan",
        body: "Masukkan gambar, dan gambar itu jadi frame pembuka. Itulah gambar ke video. Jika model Anda tidak menerima gambar, pekerjaan dipindah ke rute gambar model itu, atau ke model termurah yang menerimanya.",
      },
      lastFrame: {
        title: "Tetapkan frame akhir",
        body: "Lampirkan gambar kedua dan sebutkan itu sebagai akhir. Model menganimasikan dari satu ke yang lain. Berlaku di {{lastFrameCount}} model, dan kedua frame harus berupa gambar. Anda juga bisa menambahkan gambar, audio, atau video sebagai referensi untuk mengarahkan tampilan.",
      },
      result: {
        title: "Tonton, simpan",
        body: "Klip langsung diputar di chat dan tersimpan di penyimpanan Anda sendiri. Chat incognito mengikatnya ke sesi browser Anda. Perkirakan sekitar satu menit hingga beberapa menit per klip.",
      },
    },
    toolPage:
      "Satu kompromi. Di chat, AI tidak bisa mengatur durasi, resolusi, atau rasio aspek: setiap klip chat meminta {{seconds}} detik di resolusi bawaan model. Butuh kontrol penuh? Halaman generator video mengatur model, durasi, rasio aspek, resolusi, frame awal dan akhir, serta negative prompt.",
    toolLink: "Buka generator video",
  },
  pricing: {
    title: "Berapa biaya video AI di sini",
    intro:
      "Kredit per detik dikali jumlah detik. Itu saja rumusnya. Satu saldo untuk semua model.",
    perSecond:
      "Setiap model punya tarif per detik: tagihan penyedia ke kami plus margin kami, dibulatkan ke atas ke sepersepuluh kredit. 1 kredit = {{creditValue}}.",
    cheapest:
      "Klip chat termurah saat ini: {{cheapestClipName}}, {{cheapestClipCredits}} kredit ({{cheapestClipPrice}}). Tarif terendah: {{cheapestName}} dengan {{minRate}} kredit per detik.",
    priciest:
      "Klip chat termahal: {{priciestClipName}}, {{priciestClipCredits}} kredit ({{priciestClipPrice}}). Tarif tertinggi: {{priciestName}} dengan {{maxRate}} kredit per detik.",
    resolution:
      "Resolusi lebih tinggi berarti biaya per detik lebih besar pada model yang memasang harga per resolusi. Tabel mencantumkan tarif tersebut.",
    failed:
      "Kredit baru dipotong setelah klip terkirim. Pekerjaan gagal, prompt ditolak, timeout: Anda tidak membayar apa pun.",
    reported:
      "Rute lewat OpenRouter menagih biaya aktual yang dilaporkan penyedia plus markup, jadi tagihan akhir bisa sedikit berbeda dari tabel.",
    sub: "Paket bulanan: empat ukuran, mulai dari {{subCredits}} kredit seharga {{subPrice}}.",
    pack: "Paket kredit: isi ulang untuk pelanggan, {{packCredits}} kredit seharga {{packPrice}}. Tidak pernah kedaluwarsa. Pembayaran yang diterima saat ini: {{payment}}.",
    link: "Lihat paket langganan dan paket kredit",
  },
  watermark: {
    title: "Video AI tanpa watermark",
    intro:
      "{{appName}} tidak membubuhkan apa pun di klip Anda. Anda mendapat file mentahnya.",
    ours: "Tanpa watermark, tanpa logo, tanpa overlay dari kami. Anda mengunduh video persis seperti yang dikirim model.",
    provenance:
      "Beberapa lab menyisipkan tanda asal-usul tak terlihat atau metadata sendiri. Google menyisipkan SynthID ke output model videonya. OpenAI melampirkan metadata C2PA ke klip Sora. Itu dari lab, bukan dari kami.",
    storage:
      "Setiap klip tersimpan di penyimpanan Anda sendiri. Di chat incognito, klip tetap milik sesi browser Anda.",
  },
  limits: {
    title: "Batasannya, apa adanya",
    intro:
      "Video adalah mode tersulit AI generatif. Kenali batasnya sebelum membelanjakan kredit.",
    time: "Satu klip butuh sekitar satu menit hingga beberapa menit. Pekerjaan panjang bisa timeout, dan timeout tidak dikenai biaya.",
    cost: "Video adalah jenis media termahal di {{appName}}. Buat draf di model murah, render hasil final di model premium.",
    filters:
      "Sebagian besar model video di sini berasal dari lab besar dan berjalan di balik moderasi penyedianya. Konten seksual eksplisit, tokoh publik nyata, anak di bawah umur, atau kekerasan bisa ditolak di sana. Penolakan itu dari penyedia, bukan dari kami, dan tidak ditagih. Dua model Seedance 2.5 Uncensored melepas filter ketelanjangan, tetapi pemeriksaan output ByteDance masih bisa menghentikan klip, juga tanpa biaya.",
    chatControls:
      "Di chat, durasi, resolusi, dan rasio aspek tetap di bawaan. Halaman generator video membuka semuanya.",
    snap: "Setiap model mendukung daftar durasinya sendiri. Permintaan dibulatkan ke yang terdekat, jadi sebagian klip chat sedikit lebih pendek atau lebih panjang dari {{seconds}} detik.",
    legacy:
      "{{legacyCount}} model lama tidak dimasukkan ke tabel ini. Semuanya masih ada di daftar model lengkap.",
    callout:
      "Model video tanpa sensor kami adalah Seedance 2.5 Uncensored dan versi Flash-nya: ketelanjangan dan adegan sensual bisa, adegan seks eksplisit diperhalus. Setiap model video lain berjalan di balik filter penyedianya.",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Apa generator video AI terbaik?",
      a: "Yang cocok dengan adegannya. Realisme sinematik dengan suara: Veo 3.1. Take panjang tanpa putus: Wan 3.0 atau Seedance 2.5. Karakter konsisten antaradegan: Seedance 2.0. Draf murah: {{cheapestName}}. Orang berbicara dari satu foto: Omnihuman 1.5. Ke-{{modelCount}} model berjalan dengan satu saldo {{appName}}, jadi Anda bisa ganti per klip.",
    },
    klingVsSeedance: {
      q: "Kling vs Seedance: mana yang lebih baik?",
      a: "Beda pekerjaan. Kling 3.0 Std adalah pilihan hemat: gerakan hidup, audio bawaan, kontrol frame, maksimal 720p. Seedance 2.0 lebih mahal per detik dan mencapai 4K, dengan input referensi yang menjaga karakter tetap konsisten dari adegan ke adegan. Buat draf di Kling, selesaikan adegan cerita di Seedance.",
    },
    imageToVideo: {
      q: "Bagaimana mengubah gambar menjadi video dengan AI?",
      a: "Lampirkan gambar di chat mana pun dan jelaskan gerakannya. Gambar itu jadi frame pembuka. {{i2vCount}} dari {{modelCount}} model menerima gambar langsung; jika model Anda tidak, pekerjaan dipindah ke rute yang mendukung gambar. Tambahkan gambar kedua sebagai frame akhir di model yang mendukungnya.",
    },
    watermark: {
      q: "Adakah generator video AI tanpa watermark?",
      a: "Ada. {{appName}} tidak menambahkan watermark, logo, atau overlay. Anda mengunduh file mentahnya. Beberapa lab menyisipkan tanda tak terlihat sendiri: SynthID dari Google di model videonya, metadata C2PA di klip Sora dari OpenAI.",
    },
    cost: {
      q: "Berapa biaya membuat video AI?",
      a: "Saat ini dari {{cheapestClipPrice}} sampai {{priciestClipPrice}} per klip chat, tergantung modelnya. Setiap model punya tarif per detik: tagihan penyedia ke kami plus margin kami. 1 kredit = {{creditValue}}. Pekerjaan gagal tidak dikenai biaya.",
    },
    free: {
      q: "Bisakah membuat video AI gratis?",
      a: "Akun baru mendapat kredit gratis. Video termasuk yang paling mahal untuk dibuat, jadi kredit itu cukup untuk beberapa klip saja. Klip termurah saat ini adalah {{cheapestClipName}} seharga {{cheapestClipCredits}} kredit. Setelah itu: langganan, mulai {{subPrice}} per bulan.",
    },
    length: {
      q: "Berapa panjang maksimal video AI?",
      a: "Hingga {{longestSeconds}} detik dalam satu klip, di {{longestName}}. Kebanyakan model berhenti jauh sebelum itu. Permintaan dari chat meminta {{seconds}} detik; atur durasi lebih panjang di halaman generator video.",
    },
    uncensored: {
      q: "Adakah generator video AI tanpa sensor?",
      a: "Ya, untuk ketelanjangan dan adegan sensual: Seedance 2.5 Uncensored dan Seedance 2.5 Flash Uncensored, setelah konfirmasi 18+ satu kali. Adegan seks eksplisit keluar dalam versi yang diperhalus, dan kami tidak akan berpura-pura sebaliknya. Model video lain ada di kelas terbuka kami, di balik filter penyedianya. Untuk konten yang sepenuhnya eksplisit, pakai {{uncensoredImageCount}} model gambar atau {{uncensoredChatCount}} model chat tanpa sensor kami (model abliterated plus UncensoredLM).",
    },
    imageLink: "Generator gambar AI tanpa sensor: model live dan harga",
    abliteratedLink: "Model abliterated online: coba di browser Anda",
    noSignUpLink: "Chat AI tanpa sensor tanpa daftar: kredit tamu",
    apiLink: "API AI tanpa sensor: kompatibel OpenAI dan Anthropic",
    faqLink: "FAQ AI tanpa sensor: jawaban lugas",
    modelsLink: "Jelajahi semua model dengan spesifikasi dan harga",
    pricingLink: "Lihat paket dan harga",
  },
  partners: {
    body: "Membuat konten video AI? Program partner {{appName}} membayar Anda bagian berulang dari setiap pembayaran yang Anda rujuk.",
    link: "Gabung program partner",
  },
  cta: {
    title: "Pilih model. Buat adegannya.",
    subtitle:
      "Kontrol penuh di halaman generator video: model, durasi, rasio aspek, resolusi, frame. Atau cukup minta di chat mana pun di {{appName}}.",
    generate: "Buat video",
    models: "Jelajahi semua model",
  },
};
