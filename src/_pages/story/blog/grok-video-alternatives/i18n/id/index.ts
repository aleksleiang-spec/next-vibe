import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternatif Grok Imagine untuk Video | {{appName}}",
    description:
      "Video Grok Imagine vs Wan 3.0, Seedance, Hailuo, Veo: mana yang menerima frame awal dan akhir, referensi, take panjang, atau edit. Apakah Wan 3.0 tanpa sensor?",
    category: "Panduan Media",
    imageAlt:
      "Video Grok Imagine di samping alternatifnya, dibandingkan berdasarkan kontrol",
    keywords:
      "alternatif Grok untuk video, alternatif Grok Imagine, Grok Imagine alternative, alternatif video Grok Imagine, Grok video alternative, Wan 3.0 tanpa sensor, Wan 3.0 uncensored, Wan 3 uncensored, video AI first last frame, video AI dengan gambar referensi, Seedance vs Grok, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Media",
    readTime: "9 menit baca",
    title:
      "Alternatif Grok Imagine untuk video: model mana memberi kontrol apa",
    subtitle:
      "Apa yang bisa dilakukan video Grok Imagine di xAI, apa yang bisa dilakukannya di sini, dan {{count}} alternatif yang diurutkan berdasarkan kontrol yang benar-benar Anda butuhkan.",
  },
  intro: {
    lead: "Orang yang mencari alternatif Grok untuk video biasanya kehilangan satu kontrol: mengunci frame terakhir, take yang lebih panjang, referensi yang menjaga wajah tetap sama, atau mengedit klip yang sudah ada. Grok Imagine punya sebagian di API milik xAI sendiri. Panduan ini menunjukkan model video lain mana yang punya kontrol itu, dan mana yang sudah berjalan di {{appName}} hari ini.",
    p2: "Pertama: apa yang ditawarkan video Grok Imagine menurut dokumentasi xAI. Lalu tabel live berisi {{grokName}} dan {{count}} alternatif dari registri kami, perbandingan kontrol satu per satu, contoh input, dan jawaban langsung untuk pertanyaan yang paling sering dicari: apakah Wan 3.0 tanpa sensor?",
  },
  grok: {
    title: "Apa yang dilakukan video Grok Imagine di xAI",
    intro: "Dari dokumentasi API xAI. Tidak semua ini berjalan di setiap host.",
    modes:
      "Text to video, image to video (gambar menjadi frame pertama), dan reference to video: hingga 14 gambar referensi di grok-imagine-video-1.5, hingga 7 di model klasik.",
    frames:
      "Di model 1.5: frame terakhir, frame pertama plus terakhir, dan hingga 4 keyframe di detik tertentu. Model klasik menolak frame terakhir dan keyframe.",
    reference:
      "Audio referensi: hingga 3 suara preset. Audio milik sendiri hanya untuk mitra tepercaya.",
    edit: "Edit dan perpanjangan berjalan di grok-imagine-video klasik. Edit menerima klip hingga 8,7 detik dan menghasilkan hingga 720p. Perpanjangan menambah 2 sampai 10 detik.",
    specs:
      "Klip 1 sampai 15 detik, 480p sampai 1080p, 9 rasio aspek, track audio secara default. Tidak ada parameter kamera atau gerakan: gerakan datang dari prompt.",
    hereFirstOnly:
      "Di {{appName}}, {{grokName}} berjalan lewat rute yang hanya menerima frame pertama, hingga {{grokMax}} detik. Frame terakhir, keyframe, referensi multi-gambar, edit, dan perpanjangan adalah fitur API xAI yang tidak kami teruskan untuk Grok. Alternatif di bawah mencakup frame awal dan akhir, take panjang, dan editing dengan saldo yang sama.",
    hereBookends:
      "Di {{appName}}, {{grokName}} menerima frame pertama dan terakhir, hingga {{grokMax}} detik. Keyframe, referensi multi-gambar, edit, dan perpanjangan adalah fitur API xAI yang tidak kami teruskan untuk Grok.",
  },
  table: {
    title: "Grok Imagine dan {{count}} alternatif dalam satu halaman",
    intro:
      "Langsung dari registri video kami. Klik nama model untuk membuka halaman lengkapnya.",
    colModel: "Model",
    colFirst: "Frame pertama",
    colLast: "Frame terakhir",
    colFootage: "Edit video",
    colAudio: "Audio bawaan",
    colMax: "Klip terpanjang",
    colPrice: "Satu klip",
    yes: "Ya",
    no: "Tidak",
    seconds: "{{seconds}} dtk",
    clip: "{{price}} ({{seconds}} dtk)",
    footnote:
      "Kolom frame, video, dan audio menunjukkan apa yang diteruskan rute kami saat ini, bukan semua fitur yang ditawarkan sebuah lab. Satu klip adalah durasi default sebuah permintaan, sudah termasuk markup kami. Klip terpanjang adalah batas maksimal satu permintaan.",
  },
  controls: {
    title: "Pilih berdasarkan kontrol yang Anda butuhkan",
    intro:
      "Enam kontrol yang sering dicari orang di Grok. Siapa yang punya masing-masing.",
    bookendsTitle: "Frame awal dan akhir",
    bookends:
      "Di sini, {{bookendNames}} menerima frame pertama dan terakhir sekaligus. Anda menentukan di mana shot dimulai dan berakhir, model mengisi gerakan di antaranya. Grok Imagine 1.5 bisa melakukan ini di API xAI, bukan di rute kami.",
    longTitle: "Take panjang tanpa potongan",
    long: "Klip tunggal terpanjang di sini: {{longestName}}, hingga {{longestSeconds}} detik. Model take panjang di daftar ini: {{longNames}}. Grok Imagine berhenti di 15 detik.",
    referenceTitle: "Referensi untuk wajah, gaya, dan suara",
    reference:
      "Yang didokumentasikan para lab: Grok Imagine 1.5 menerima hingga 14 gambar referensi. Alibaba mencantumkan beberapa gambar, video, dan audio referensi untuk Wan 3.0. API H3 dari MiniMax menerima hingga 9 gambar referensi, 3 video referensi, dan 3 klip audio referensi, tapi tidak bersamaan dengan image to video. ByteDance menyebut Seedance 2.0 memakai gambar, audio, dan video sebagai referensi.",
    referenceHere:
      "Di sini, generator video menerima file referensi: gambar, klip, atau audio. Di rute yang dilayani lewat OpenRouter, kami meneruskannya sebagai input referensi, dan model yang menentukan cara memakainya. Kami belum mencantumkan dukungan referensi per model, jadi uji dulu dengan klip pendek yang murah. Kalau Anda juga mengatur frame pertama atau terakhir, frame yang diutamakan dan job berjalan sebagai image to video.",
    motionTitle: "Kamera dan gerakan",
    motion:
      "Tidak ada satu pun API yang kami baca punya parameter jalur kamera. Gerakan datang dari prompt: sebutkan gerakannya, kecepatannya, dan arahnya. ByteDance menyebut Seedance 2.0 bisa mengambil gerakan kamera dari video referensi.",
    editTitle: "Mengubah klip yang sudah Anda punya",
    edit: "{{editNames}} menerima video yang sudah ada sebagai input. Pakai untuk mengubah klip alih-alih membuat yang baru.",
    audioTitle: "Suara dalam sekali proses",
    audio:
      "{{audioNames}} bisa menghasilkan suara bersama videonya. Di xAI, Grok Imagine menambahkan track audio secara default.",
  },
  example: {
    title: "Contoh: shot dengan frame awal dan akhir",
    intro: "Pekerjaan yang butuh kedua frame dikunci, ditulis sebagai input.",
    filename: "bookend-shot.txt",
    prompt:
      "Frame pertama: foto pelabuhan kosong saat fajar (unggahan Anda)\nFrame terakhir: pelabuhan yang sama dengan perahu nelayan merah di dermaga (unggahan Anda)\nPrompt: Kamera maju pelan dari ujung dermaga. Perahu nelayan merah masuk dari kiri lalu bersandar. Burung camar, angin sepoi, air tenang. Tidak ada orang di layar.\nDurasi: 8 detik. Rasio aspek: 16:9.",
    step1:
      "Buka generator video dan pilih model dengan Ya di kedua kolom frame.",
    step2:
      "Unggah kedua foto sebagai frame pertama dan terakhir, lalu tempel prompt-nya.",
    step3:
      "Buat draf dengan durasi terpendek di model termurah yang cocok, lalu render yang terbaik.",
    illustrative:
      "Ini contoh input yang kami tulis. Kami tidak menampilkan klip hasil generate: hasilnya berbeda tiap model dan tiap percobaan.",
  },
  wan: {
    title: "Apakah Wan 3.0 tanpa sensor?",
    intro: "Tidak. Ini alasannya, dalam tiga fakta.",
    weights:
      "Wan 3.0 hanya tersedia lewat API. Alibaba menyediakannya di Model Studio sebagai wan3.0-video dan wan3.0-video-prime: 2 sampai 30 detik, hingga 1080p, dengan audio.",
    open: "Tidak ada bobot Wan 3.0 yang bisa diunduh. GitHub Wan-Video milik Alibaba tidak punya repositori Wan 3.0 per {{date}}. Model generasi Wan terbaru dengan bobot terbuka di sana adalah Wan 2.2, berlisensi Apache 2.0.",
    here: "Wan 3.0 berjalan di sini lewat rute hosted, hingga {{wanMax}} detik, dengan frame pertama dan terakhir serta audio. Seperti semua model video di sini, model ini berada di balik moderasi penyedianya.",
    callout:
      "Tanpa sensor di {{appName}} berarti model chat dan gambar. Video berjalan di model mainstream dengan filter penyedianya, termasuk Wan 3.0. Hanya bobot terbuka di hardware Anda sendiri yang berjalan tanpa moderasi host.",
  },
  limits: {
    title: "Batasannya, terus terang",
    intro: "Ketahui ini sebelum mengeluarkan kredit.",
    filters:
      "Setiap model video di sini berasal dari lab besar dan berjalan di balik moderasi penyedianya. Konten seksual eksplisit, tokoh publik sungguhan, anak di bawah umur, dan kekerasan sadis bisa ditolak di sisi penyedia. Job yang gagal tidak dikenai biaya.",
    reference:
      "File referensi harus bisa diakses oleh penyedia. Tautan ke halaman web atau host yang diblokir akan gagal.",
    time: "Satu klip butuh sekitar satu menit sampai beberapa menit.",
    changes:
      "API video berubah cepat. Fitur lab di atas dibaca pada {{date}}. Cek dokumentasi lab sebelum membangun sesuatu di atasnya.",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Apa alternatif Grok terbaik untuk video?",
      a: "Yang punya kontrol yang Anda butuhkan. Frame awal dan akhir: {{bookendNames}}. Take panjang: {{longestName}}, hingga {{longestSeconds}} detik. Edit klip yang sudah ada: {{editNames}}. Semuanya berjalan dengan satu saldo di {{appName}}.",
    },
    bookends: {
      q: "Adakah alternatif Grok Imagine dengan frame pertama dan terakhir?",
      a: "Ada. Di sini, {{bookendNames}} menerima keduanya. Grok Imagine 1.5 mendukungnya di API milik xAI sendiri.",
    },
    here: {
      q: "Bisakah saya memakai video Grok Imagine di {{appName}}?",
      a: "Bisa. {{grokName}} berjalan di sini, hingga {{grokMax}} detik, dengan gambar sebagai frame pertama. Keyframe, referensi multi-gambar, edit, dan perpanjangan adalah fitur API xAI yang tidak kami teruskan untuk Grok.",
    },
    wan: {
      q: "Apakah Wan 3.0 tanpa sensor?",
      a: "Tidak. Wan 3.0 adalah model API hosted dari Alibaba tanpa bobot publik. Setiap host menjalankannya dengan moderasi, termasuk kami. Tanpa sensor di {{appName}} berarti model chat dan gambar.",
    },
    local: {
      q: "Bisakah Wan 3.0 dijalankan secara lokal?",
      a: "Tidak per {{date}}: GitHub Wan-Video milik Alibaba tidak punya bobot Wan 3.0. Model generasi Wan terbaru dengan bobot terbuka di sana adalah Wan 2.2, berlisensi Apache 2.0.",
    },
    reference: {
      q: "Model video mana yang menerima video referensi?",
      a: "Di API para lab: Wan 3.0 dan H3 dari MiniMax menerima video referensi, dan ByteDance menyebut Seedance 2.0 bisa mengambil gerakan kamera dari video referensi. Di sini, klip referensi diteruskan di rute OpenRouter. Uji dengan klip pendek, karena kami belum mencantumkan dukungan per model.",
    },
    compareLink: "Semua generator video AI di sini, dibandingkan",
    grokChatLink: "Alternatif Grok untuk chat",
    imageLink: "Generator gambar AI tanpa sensor: model aktif dan harga",
  },
  sources: {
    title: "Sumber",
    intro:
      "Fakta eksternal di halaman ini, dibaca pada {{date}}. Dukungan frame, durasi klip, dan harga berasal dari registri video kami.",
    xaiGeneration:
      "Dokumentasi xAI, video generation: model, 1 sampai 15 detik, resolusi, rasio aspek, frame terakhir dan keyframe di 1.5, audio secara default, edit dan perpanjangan.",
    xaiReference:
      "Dokumentasi xAI, reference to video: hingga 14 gambar referensi di 1.5, 7 di klasik, suara referensi preset.",
    wanDocs:
      "Alibaba Cloud Model Studio, video generation: wan3.0-video dan wan3.0-video-prime, frame pertama dan terakhir, referensi, 2 sampai 30 detik, audio.",
    wanGithub:
      "Wan-Video di GitHub: repositori terbuka hingga Wan 2.2 (Apache 2.0), tanpa Wan 3.0.",
    minimax:
      "Dokumentasi API MiniMax, video generation V2: frame pertama dan terakhir, hingga 9 gambar referensi, 3 video referensi, 3 klip audio referensi.",
    seedance:
      "ByteDance Seed, Seedance 2.0: referensi gambar, audio, dan video untuk akting, pencahayaan, bayangan, dan gerakan kamera.",
    openrouter:
      "Dokumentasi OpenRouter, video generation: gambar frame dan input referensi, frame diutamakan.",
    own: "Dari sisi kami: registri model video serta logika rute dan penagihan generator, dibaca langsung saat halaman ini dirender.",
  },
  cta: {
    title: "Pilih kontrolnya. Buat shot-nya.",
    subtitle:
      "Semua model di tabel berjalan dengan satu saldo di generator video. Draf murah dulu, lalu render yang terbaik.",
    create: "Buka generator video",
    models: "Bandingkan semua model",
  },
};
