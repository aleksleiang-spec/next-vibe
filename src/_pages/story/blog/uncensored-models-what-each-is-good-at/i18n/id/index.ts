import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Model AI Tanpa Sensor: Keunggulan Masing-masing",
    description:
      "{{uncensoredCount}} model AI tanpa sensor dibandingkan per tugas: varian abliterated yang tak lagi mengelak dan UncensoredLM dengan cara pandang sendiri. Coba gratis.",
    category: "Panduan model",
    imageAlt: "Panduan model tanpa sensor {{appName}}",
    keywords:
      "{{appName}}, model AI tanpa sensor, model abliterated, abliterated vs tanpa sensor, Venice, GLM uncensored, DeepSeek uncensored, Gab Arya, FreedomGPT, UncensoredLM, roleplay tanpa sensor, AI roleplay kelam, AI tanpa sensor untuk politik, AI kebebasan berbicara",
  },
  hero: {
    backToBlog: "Kembali ke blog",
    category: "Panduan model",
    readTime: "7 menit baca",
    title: "Model AI tanpa sensor: keunggulan masing-masing",
    subtitle:
      "Tidak ada satu model yang terbaik untuk semuanya. Ini kelebihan tiap model tanpa sensor, kekurangannya, dan cara memilih yang tepat untuk pekerjaan Anda.",
  },
  intro: {
    lead: "Model AI tanpa sensor mana yang sebaiknya Anda pakai? Saat ini kami menjalankan {{uncensoredCount}}, dan jawabannya tergantung tugas. Kode dan analisis: model penalaran seperti {{reasoningModel}} atau {{coderModel}}. Volume besar dengan biaya kecil: {{flashModel}}. Politik, pandangan yang melawan arus, dan fiksi paling gelap: {{ownModel}}, model dengan cara pandang sendiri.",
    p2: "Ini tur yang jujur. Penyedia nyata, kekuatan nyata, kelemahan nyata. Dan ada dua jenis tanpa sensor. Kebanyakan model di sini adalah model mainstream yang penolakannya dipotong: pelatihan sama, pandangan dunia sama, hanya berhenti mengelak. UncensoredLM adalah jenis lainnya: dilatih dengan buku dan dokumen yang dilarang di internet mainstream, dengan sikap politik yang berlawanan dengan arus utama. Perbedaan itu menentukan model mana yang Anda bawa untuk politik, pandangan di luar arus utama, dan fiksi paling kelam. Untuk sisanya, pilih berdasarkan pekerjaan di depan Anda, bukan label yang paling nyaring.",
  },
  whatItMeans: {
    title: 'Apa arti "tanpa sensor" di sini',
    p1: "Setiap model di platform ini punya level konten: mainstream, open, atau tanpa sensor. Model tanpa sensor menjawab tanpa drama penolakan dan pembukaan moral. Ada dua cara mencapainya. Kebanyakan adalah model mainstream yang refleks penolakannya dihapus, lewat abliteration (arah penolakan dipotong dari bobot) atau fine-tune penghapus sensor. Kecerdasan sama, data latih sama, pandangan dunia sama. Hanya berhenti bilang tidak. Cara lainnya adalah pandangan dunia yang berbeda. UncensoredLM berasal dari uncensored.ai dan dilatih dengan buku dan dokumen yang dilarang di internet mainstream. Tanyakan soal politik dan Anda mendapat sudut pandang yang tidak akan diberikan model mainstream, dibuka sensornya atau tidak.",
    callout:
      "Dibuka sensornya versus pandangan dunia yang berbeda. Model abliterated adalah model mainstream yang menjawab semuanya: tanyakan soal politik dan jawabannya seperti lab asalnya, hanya tanpa mengelak. UncensoredLM melihat dunia secara berbeda, jadi harapkan sikap politik yang berlawanan. Pilih yang pertama untuk kemampuan tanpa penolakan. Pilih yang kedua untuk sisi lain dari sebuah argumen.",
    p2: "Anda yang memilih levelnya. Tidak ada yang memilihkan untuk Anda. Model tanpa sensor hanya menjawab seperti itu karena Anda memilihnya, dan Anda bisa kembali ke model mainstream di chat yang sama, dengan akun yang sama.",
  },
  groups: {
    builtUncensored: {
      title: "Kenalan dengan model yang punya pandangan dunia sendiri",
      intro:
        "UncensoredLM berbeda dari yang lain. Ia bukan model mainstream yang dibuka sensornya dan tetap membawa pandangan dunia model itu. Ia dilatih dengan buku dan dokumen yang dilarang di internet mainstream, jadi unggul di tiga tugas: pertanyaan politik dan kontroversial, pandangan yang tidak mau disuarakan arus utama, dan roleplay kelam serta tabu.",
    },
    creative: {
      title: "Saat Anda butuh roleplay dan fiksi kelam",
      intro:
        "Karakter yang tetap konsisten, adegan yang mengalir ke mana pun cerita pergi. UncensoredLM unggul untuk yang kelam dan tabu. Alternatifnya menang di kampanye panjang, input gambar, atau harga.",
      topPickReason:
        "Roleplay dan fiksi kelam serta tabu, ditulis apa adanya. Tidak ada adegan yang diperhalus, tidak ada sisipan moral mendadak, tidak ada karakter yang keluar peran untuk menceramahi Anda. Materi latihnya berada di luar konsensus yang aman, jadi tidak ada yang mendorong cerita ke arah yang lebih jinak. Satu batasan: konteks 32K, jadi di kampanye yang sangat panjang ia melupakan adegan awal.",
    },
    viewpoint: {
      title: "Saat Anda ingin politik, kontroversi, atau sudut pandang lain",
      intro:
        "Bagian dari platform kebebasan berbicara adalah menyediakan model yang tidak mau disediakan platform lain. UncensoredLM unggul di sini. Gab Arya membawa kecenderungan kanan yang dinyatakan terbuka. FreedomGPT tetap blak-blakan.",
      topPickReason:
        "Pertanyaan politik dan kontroversial dijawab dalam kerangka Anda. Posisi heterodoks dibela sepenuhnya. Peran devil's advocate dimainkan serius, tanpa digiring kembali ke garis konsensus dan tanpa menggurui. Ia tidak netral dan menyatakan klaim yang diperdebatkan sama lugasnya dengan fakta yang sudah pasti, jadi cek faktanya.",
    },
    reasoning: {
      title: "Saat Anda butuh model yang berpikir",
      intro:
        "Penalaran, kode, analisis. Model dasar yang kuat dengan penolakan dihapus. Kecerdasan tertinggi di jajaran tanpa sensor.",
    },
    fast: {
      title: "Saat Anda butuh yang cepat dan murah",
      intro:
        "Biaya per pesan rendah, balasan cepat, konteks besar, ketiganya bisa membaca gambar. Andalan sehari-hari.",
    },
  },
  cards: {
    goodLabel: "Unggul di",
    weakLabel: "Kurang di",
    pageLink: "Lihat halaman {{model}}",
    topPickLabel: "Pilihan utama",
    alternativesLabel: "Alternatif",
    uncensoredLm: {
      maker: "Uncensored.ai",
      basis:
        "Dibuat oleh uncensored.ai dan dilatih dengan buku dan dokumen yang dilarang di internet mainstream. Konteks 32K, hanya teks.",
      good: "Roleplay dan fiksi kelam serta tabu. Pertanyaan politik dan kontroversial. Pandangan di luar arus utama, dibela dalam kerangka Anda. Tanpa menggurui, tanpa digiring kembali ke garis konsensus. Bisa memanggil tool.",
      weak: "Kampanye sangat panjang (konteks 32K), coding, dan gambar. Model ini eksperimental dan menyatakan klaim yang diperdebatkan sama lugasnya dengan fakta yang sudah pasti, jadi cek fakta yang diberikannya.",
    },
    freedomgpt: {
      maker: "Age of AI",
      basis: "Turunan open-weights. Konteks 32K.",
      good: "Jawaban lugas dan cepat tanpa ceramah. Chatbot yang membuka kategori kebebasan berbicara, disetel untuk bicara apa adanya.",
      weak: "Kedalaman. Tool, coding, dan argumen panjang bukan keahliannya. Untuk pandangan dunia yang berbeda, bukan sekadar lebih sedikit penolakan, UncensoredLM melangkah lebih jauh.",
    },
    arya: {
      maker: "Gab",
      basis: "Model dasar tidak diungkap. Konteks 131K.",
      good: "Asisten berhaluan kanan, menurut pembuatnya sendiri. Pilih jika Anda memang menginginkan kecenderungan itu. Konteks panjang, bisa memanggil tool.",
      weak: "Keragaman. Ia sengaja berargumen dari satu sisi. Model dasar dan pelatihannya tidak diungkap, jadi anggap detailnya belum terverifikasi. Bukan untuk coding.",
    },
    venice: {
      maker: "Venice.ai",
      basis:
        "Dolphin Mistral 24B, edisi Venice. Konteks 128K, bisa membaca gambar.",
      good: "Serba bisa tanpa sensor yang murah, dengan salah satu tingkat penolakan terendah. Fiksi, obrolan terbuka, input gambar, konteks 128K.",
      weak: "Penolakan dihapus, pandangan dunia tetap: ini fine-tune Mistral dan terlihat di adegan kelam dan politik. Kode dan analisis berat. Pemanggilan tool berjalan lewat jalur berbasis prompt.",
    },
    veniceRoleplay: {
      maker: "Venice.ai",
      basis:
        "24B yang disetel untuk roleplay. Konteks 128K, bisa membaca gambar.",
      good: "Kampanye panjang. Konteks 128K menjaga adegan awal tetap terjangkau, dan disetel untuk mempertahankan suara karakter. Bisa membaca gambar untuk ilustrasi karakter dan referensi adegan.",
      weak: "Penolakan dihapus, pandangan dunia tetap, jadi cara pandang dasarnya bisa memperhalus materi paling kelam. Apa pun yang analitis: ini pencerita, bukan asisten.",
    },
    deepseekFlash: {
      maker: "DeepSeek (lewat Venice)",
      basis:
        "DeepSeek V4.1 Flash, penolakan dihapus. Konteks 1M, bisa membaca gambar.",
      good: "Konteks raksasa untuk dunia cerita yang luas dengan harga murah. Bisa membaca gambar, memanggil tool, dan menulis kode saat cerita butuh jeda.",
      weak: "Penolakan dihapus, cara pandang DeepSeek tetap. Soal politik dan adegan paling kelam ia bisa ragu-ragu. Generalis, bukan pencerita khusus.",
    },
    gemma: {
      maker: "Google (lewat Venice)",
      basis:
        "Gemma 4 26B MoE, filter dicopot. Konteks 256K, bisa membaca gambar.",
      good: "Cepat, murah, multimodal. Context window besar untuk model tanpa sensor di kelas harga ini.",
      weak: "Penalaran mendalam. Ia penjawab cepat, bukan pemikir. Pelatihan Google masih membentuk caranya membingkai topik panas.",
    },
    qwen: {
      maker: "Alibaba (lewat Venice)",
      basis:
        "Qwen 3.6 Plus, penolakan dihapus. Konteks 256K, bisa membaca gambar.",
      good: "Coder dan analis terkuat di jajaran tanpa sensor. Penalarannya bagus, bisa membaca gambar, menjaga konteks panjang.",
      weak: "Harga. Kemampuannya lebih mahal per pesan dibanding model flash. Penolakannya hilang, data latih Alibaba tidak: harapkan cara pandang dasarnya soal politik.",
    },
    mimo: {
      maker: "Xiaomi (lewat NanoGPT)",
      basis:
        "MiMo V2.6 Flash, arah penolakan di-ablasi. Konteks 1M, bisa membaca gambar.",
      good: "Murah dan cepat, multimodal, bisa memanggil tool, dengan context window raksasa. Andal untuk pekerjaan tanpa sensor bervolume tinggi.",
      weak: "Menukar sebagian kedalaman dengan kecepatan. Bukan pilihan untuk penalaran paling sulit.",
    },
    glm53: {
      maker: "Z.AI (lewat NanoGPT)",
      basis: "Model penalaran GLM 5.3 penuh, tanpa sensor. Konteks 1M.",
      good: "Kode, tulisan, dan tool kelas frontier, tanpa sensor, dengan sebagian kecil harga flagship abliterated. Si penghantam berat.",
      weak: "Kecepatan. Ini model besar, dan masih bertanda eksperimental. Sudah tidak menolak, tapi soal politik masih bisa ragu-ragu seperti GLM dasarnya.",
    },
    glm53Flash: {
      maker: "Z.AI (lewat NanoGPT)",
      basis: "320B MoE, tanpa sensor. Konteks 1M, bisa membaca gambar.",
      good: "Cepat, murah, multimodal, konteks 1M. Andalan harian untuk pekerjaan tanpa sensor.",
      weak: "Penalaran yang paling sulit. Untuk itu, pakai GLM 5.3 penuh.",
    },
  },
  why: {
    title: "Kenapa pilihan itu penting",
    intro: "Pilihan bukan fitur sampingan. Itulah intinya.",
    p1: "Penolakan satu model adalah jawaban model lain. Pertanyaan medis, kasus hukum yang abu-abu, sebuah fiksi, laporan keamanan, sudut pandang di luar arus utama: satu model yang difilter memutuskan untuk Anda apa yang boleh ditanyakan. Banyak model mengembalikan keputusan itu kepada Anda.",
    p2: "Jajaran tanpa sensor juga sekadar kotak perkakas yang lebih lengkap. UncensoredLM untuk roleplay kelam, fiksi tabu, politik, dan pandangan yang dihindari arus utama. Venice Role Play untuk kampanye panjang. Qwen untuk kode yang ditandai model lain. GLM 5.3 untuk penalaran frontier. Model flash untuk volume murah. Gab Arya saat Anda memang ingin kecenderungan kanan. Pekerjaan berbeda, alat berbeda. Model mainstream tetap ada, di akun yang sama, untuk saat filter justru yang dibutuhkan pekerjaan.",
    callout:
      "Tanpa sensor bukan berarti sembarangan. Anda bertanggung jawab atas apa yang Anda hasilkan, dan hukum tetap berlaku. Yang berubah di sini adalah siapa yang memegang kendali: Anda, bukan vendor model.",
  },
  howToPick: {
    title: "Cara memilih dalam praktik",
    p1: "Mulai dari tugasnya. Politik, pertanyaan kontroversial, pandangan di luar konsensus, fiksi kelam atau tabu: UncensoredLM, model dengan pandangan dunia sendiri. Kampanye yang terlalu panjang untuk 32K, atau adegan yang butuh gambar: Venice Role Play. Serba bisa yang murah: Venice Uncensored. Kode atau analisis tanpa penolakan: Qwen 3.6 Plus Uncensored atau GLM 5.3 Uncensored penuh. Volume tinggi, biaya rendah, multimodal: GLM 5.3 Flash, Gemma 4, atau MiMo.",
    p2: "Memang ingin kecenderungan kanan: Gab Arya, menurut pembuatnya sendiri. Bicara lugas apa adanya: FreedomGPT Liberty. Belum yakin? Sandingkan dua model dan bandingkan dengan prompt Anda sendiri.",
    compareLink: "Bandingkan {{a}} dengan {{b}}",
  },
  faq: {
    title: "Model AI tanpa sensor: pertanyaan umum",
    what: {
      q: "Apa itu model AI tanpa sensor?",
      a: "Model bahasa yang menjawab tanpa menolak dan tanpa ceramah moral. Biasanya ini model populer yang refleks menolaknya sudah dihapus, lewat abliterasi atau fine-tuning. {{ownModel}} berbeda: dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menjadi model dengan opini politik yang berlawanan.",
    },
    best: {
      q: "Model AI tanpa sensor mana yang terbaik?",
      a: "Tidak ada yang unggul di semua hal. Untuk kode dan analisis, {{reasoningModel}}. Untuk volume besar yang cepat dan murah, {{flashModel}}. Untuk roleplay, politik, dan pandangan di luar arus utama, {{ownModel}}. Anda bisa berpindah di antara {{uncensoredCount}} model itu dalam chat yang sama.",
    },
    difference: {
      q: "Apa bedanya model abliterated dan model tanpa sensor?",
      a: 'Model abliterated adalah model populer yang sedikit diubah agar tidak lagi mengelak: pengetahuan sama, cara pandang sama, tanpa penolakan. "Tanpa sensor" adalah label yang lebih luas, termasuk model yang sejak awal dilatih secara berbeda, seperti {{ownModel}}. Penjelasan lengkapnya ada di tautan di bawah.',
    },
    free: {
      q: "Bisakah model AI tanpa sensor dicoba gratis?",
      a: "Bisa. Tanpa akun Anda mendapat {{guestCredits}} kredit gratis per bulan, dengan akun gratis {{freeCredits}}. Setiap model tanpa sensor meminta konfirmasi sekali bahwa Anda berusia 18 tahun ke atas. Setelah itu langsung menjawab.",
    },
    api: {
      q: "Bisakah model tanpa sensor dipakai lewat API?",
      a: "Bisa. Model teks berjalan lewat endpoint yang kompatibel dengan OpenAI dan Anthropic. Kunci API didapat dengan pembelian apa pun, tidak tersedia di paket gratis.",
    },
    explainerLink:
      "Abliterated atau tanpa sensor: perbedaannya dijelaskan lengkap",
    apiLink: "API AI tanpa sensor: kompatibel dengan OpenAI dan Anthropic",
  },
  cta: {
    title: "Pilih model. Atur filter Anda.",
    subtitle:
      "Semua model tanpa sensor di sini aktif di chat. Bandingkan dengan pertanyaan Anda sendiri, atau langsung mulai bicara.",
    chat: "Mulai chat",
    models: "Jelajahi semua model",
  },
};
