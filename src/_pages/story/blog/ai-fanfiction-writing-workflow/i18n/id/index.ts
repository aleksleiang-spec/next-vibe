import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Fanfiction dengan AI: Story Bible ke Revisi | {{appName}}",
    description:
      "Tulis fanfic AI yang tetap sesuai canon: story bible yang dibaca model tiap giliran, cek kontinuitas per bab, dan revisi di tangan Anda. Prompt disertakan.",
    category: "Panduan Menulis",
    imageAlt:
      "Story bible, cek kontinuitas, dan tahap revisi untuk fanfiction AI",
    keywords:
      "AI penulis fanfiction, menulis fanfic dengan AI, generator fanfic AI, AI pembuat fanfic, AI fanfic writer, AI fanfic writer no filter, AI penulis cerita tanpa sensor, AI tanpa sensor untuk cerita, story bible AI, kontinuitas cerita AI, konsistensi cerita AI, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Menulis",
    readTime: "9 menit baca",
    title: "Fanfiction AI yang tetap sesuai canon: bible, cek, revisi",
    subtitle:
      "Alur kerja empat langkah untuk fanfic panjang dengan penulis AI tanpa sensor, diperagakan dengan contoh orisinal. Semua prompt siap disalin.",
  },
  intro: {
    lead: "Fanfic AI selalu melenceng karena alasan yang sama. Model hanya ingat canon setengah-setengah, karakter pelan-pelan keluar dari suaranya, dan hari keenam terjadi sebelum hari ketiga. Prompt satu baris yang lebih bagus tidak menyelesaikan itu. Story bible, cek kontinuitas setelah setiap bab, dan tahap revisi yang Anda kendalikan bisa.",
    p2: "Di bawah: alur kerja empat langkah, dijalankan di dunia orisinal yang dibuat khusus untuk panduan ini, lengkap dengan prompt-nya. Lalu model mana dari {{fictionCount}} model fiksi di {{appName}} yang dipakai untuk langkah apa, apa kata arsip fanfic dan hukum hak cipta soal fanfic yang dibantu AI, dan di mana metode ini masih gagal.",
  },
  problems: {
    title: "Kenapa fanfic AI yang panjang berantakan",
    intro: "Empat kegagalan, semuanya bisa diatasi dengan struktur.",
    canon:
      "Canon melenceng. Ingatan model tentang sebuah fandom bolong-bolong, dan celahnya diisi dengan karangan yang terdengar yakin. Warna mata yang salah di bab dua bisa jadi poin plot di bab sepuluh.",
    voice:
      "Karakter OOC. Tanpa panduan suara tertulis, semua karakter lama-lama terdengar seperti narator sopan yang sama.",
    timeline:
      "Timeline rusak. Chat yang panjang mendorong bab-bab awal keluar dari ingatan model. Kejadian terulang atau terjadi dengan urutan yang salah.",
    soften:
      "Canon diperhalus. Kalau karya aslinya berisi perang, duka, atau penjahat yang brutal, asisten AI mainstream memangkasnya. Model tanpa sensor menulis canon segelap aslinya.",
  },
  example: {
    title: "Contohnya: dunia orisinal",
    intro:
      "Kami memakai serial karangan supaya tidak ada karakter milik orang lain yang dipinjam di sini.",
    premise:
      "Tidewater Lanterns adalah serial fiktif tentang mercusuar di Pulau Gullrock. Di canon, Wren, penjaga mercusuar magang, meninggalkan pulau setelah penjaga Maren Hale tewas dalam badai. Fanfic kita adalah alternate universe: Wren tetap tinggal dan menjaga mercusuar sendirian. Rating Teen. Duka, badai, satu kematian di luar layar.",
    note: "Ganti dengan fandom Anda sendiri. Strukturnya tetap sama: fakta canon yang tidak akan Anda langgar, titik di mana cerita Anda bercabang, dan aturan untuk setiap karakter.",
  },
  workflow: {
    title: "Alur kerjanya dalam empat langkah",
    intro: "Satu chat per cerita. Bible masuk duluan, bab-babnya menyusul.",
    branch:
      "Sebelum adegan yang berisiko, buka menu di sebuah pesan lalu buat cabang percakapan dari titik itu. Utas aslinya tetap seperti semula, dan cabangnya mencoba versi lain. Untuk membandingkan model, jalankan ulang satu jawaban dengan model lain dari menu yang sama.",
    illustrative:
      "Semua prompt di halaman ini adalah contoh input yang kami tulis. Kami tidak menampilkan output model: hasilnya berbeda tiap model dan tiap percobaan.",
  },
  bible: {
    title: "Tulis story bible",
    body: "Bible adalah satu-satunya sumber kebenaran yang dibaca model di setiap giliran. Buat cukup pendek agar bisa dikirim setiap kali, sekitar satu halaman. Fakta ditulis sebagai aturan, bukan sebagai prosa.",
    filename: "story-bible.txt",
    template:
      'STORY BIBLE: Tidewater Lanterns, "Menjaga Cahaya" (AU)\nSumber: serial karangan (contoh untuk panduan ini)\n\nTITIK CABANG\nCanon, season 2, episode 9: Wren meninggalkan Gullrock setelah pemakaman Maren.\nCerita ini: Wren tetap tinggal dan menjaga mercusuar sendirian.\n\nRATING: Teen. Duka, badai, satu kematian di luar layar. Tidak ada yang eksplisit.\n\nFAKTA CANON (jangan pernah diubah)\n- Maren Hale menjaga mercusuar Gullrock selama 22 tahun. Ia tewas dalam badai Oktober.\n- Lampunya memakai minyak. Radio pulau mati sejak episode 4.\n- Wren berusia 17 tahun, kidal, takut pada ruang bawah tanah.\n\nKARAKTER\n- Wren: kalimat pendek, humor kering, tidak pernah bilang "Aku baik-baik saja".\n  Ingin: membuktikan ia sanggup menjaga mercusuar. Rahasia: ia melewatkan peringatan badai.\n- Tobias Reed: penyelundup. Sopan. Hanya berbohong soal hal kecil.\n\nTIMELINE\nHari 1 pemakaman. Hari 3 kapal pemasok tidak datang. Hari 6 Tobias mendarat.\n\nGAYA\nBentuk lampau, sudut pandang orang ketiga dekat dengan Wren, maksimal 2.500 kata per bab.\n\nBENANG TERBUKA (jangan diselesaikan dulu)\n- Siapa yang memotong kabel radio.\n- Halaman terakhir buku log Maren yang hilang.',
    where:
      "Ada dua tempat untuk menyimpannya. Tempel sebagai pesan pertama di chat cerita. Atau buat skill dengan bible sebagai system prompt dan model menulis Anda dipasang tetap, supaya setiap chat bab baru langsung dimulai dengan bible yang sudah dimuat.",
    skillLink: "Cara membuat skill",
  },
  scene: {
    title: "Satu adegan per permintaan",
    body: "Sebutkan sudut pandang, kejadian utama, panjang, dan apa yang harus tetap terbuka. Permintaan kecil menjaga suara tetap rapat dan membuat cek di langkah 3 murah.",
    filename: "scene-prompt.txt",
    prompt:
      "Berdasarkan story bible, tulis bab 3, adegan 2.\nSudut pandang: Wren.\nKejadian: Tobias minta izin menginap. Wren membiarkannya masuk tapi menyembunyikan buku log.\nPanjang: sekitar 900 kata.\nAkhiri dengan satu baris dialog.\nJangan selesaikan benang soal kabel radio.",
  },
  check: {
    title: "Jalankan cek kontinuitas",
    body: "Setelah setiap bab, minta daftar masalah, bukan tulisan ulang. Daftar menunjukkan apa yang salah. Tulisan ulang menyembunyikannya.",
    filename: "continuity-check.txt",
    prompt:
      "Periksa bab di bawah terhadap story bible. Jangan menulis ulang apa pun.\nDaftarkan setiap masalah dengan format ini:\nkutipan | baris bible yang dilanggar | alasannya\nPeriksa: fakta canon, hari di timeline, suara setiap karakter, benang terbuka yang selesai terlalu cepat.\nKalau tidak menemukan apa pun, katakan saja.\n\n[tempel bab di sini]",
    secondModel:
      "Jalankan cek di model yang berbeda dari yang menulis bab itu. Model cenderung tidak melihat kesalahannya sendiri.",
  },
  revise: {
    title: "Revisi dalam tiga tahap",
    body: "Satu fokus per tahap. Kalau dicampur, model akan menulis ulang semuanya sekaligus.",
    pass1: "Kontinuitas: perbaiki hanya yang ditandai oleh cek.",
    pass2:
      "Suara: apakah setiap baris terdengar sesuai deskripsi karakter itu di bible?",
    pass3:
      "Line edit: ritme, pengulangan, kata kerja yang lemah. Plot tidak disentuh.",
    filename: "revision-pass.txt",
    prompt:
      "Tahap 2, hanya suara.\nTandai setiap baris di mana Wren tidak terdengar seperti di story bible.\nSarankan satu pengganti untuk masing-masing.\nPlot dan panjangnya jangan diubah.",
  },
  models: {
    title: "Model mana untuk langkah apa",
    intro:
      "{{fictionCount}} model tanpa sensor di {{appName}} ditandai untuk fiksi. Dua pekerjaan paling penting di sini. Data langsung dari registri model kami.",
    longTitle: "Bible plus banyak bab: {{longestName}}",
    long: "Memori terbesar di antara model fiksi: sekitar {{longestPages}} halaman. Bible, kerangka cerita, dan semua bab sejauh ini muat sekaligus. {{longestPrice}} per pesan referensi.",
    cheapTitle: "Draf dan cek yang murah: {{cheapestName}}",
    cheap:
      "Yang termurah di antara model fiksi lainnya, dengan memori sekitar {{cheapestPages}} halaman. Cocok untuk sepuluh versi pembuka atau cek kontinuitas sebagai pendapat kedua. {{cheapestPrice}} per pesan referensi.",
    chatLink: "Menulis dengan {{model}}",
    ruleFit:
      "Uji muat: bible plus bab-bab terakhir harus muat di memori model. Kalau tidak, ganti ke model dengan halaman lebih banyak atau buat ringkasan.",
    ruleSummary:
      "Setiap beberapa bab, minta ringkasan kejadian lalu tambahkan ke timeline di bible. Setelah itu mulai chat baru dengan bible yang sudah diperbarui.",
    ruleDark:
      "Canon dengan perang, duka, atau kekejaman: tulis draf adegan itu di model tanpa sensor supaya tidak ada yang dipotong, lalu revisi seperti biasa.",
    writerSkill: "Skill Uncensored Writer: fiksi gelap tanpa diperhalus",
    storytellerSkill:
      "Skill Storyteller: struktur dan tempo untuk cerita panjang",
  },
  posting: {
    title: "Mengunggah fanfic yang dibantu AI: apa kata aturannya",
    intro: "Cek aturan tempat Anda mengunggah. Dua acuan terbaru.",
    ao3: "Archive of Our Own: postingan kebijakan tanggal 13 Mei 2023 menyatakan tidak ada isi Terms of Service yang melarang fanwork yang seluruhnya atau sebagian dibuat dengan alat AI, asalkan selebihnya memenuhi syarat sebagai fanwork.",
    spam: "Postingan yang sama memperingatkan bahwa karya buatan AI bisa melanggar aturan anti-spam, misalnya banyak karya diunggah dalam waktu singkat.",
    copyright:
      "US Copyright Office, Januari 2025: prompt saja tidak memberi kendali yang cukup untuk mendapat hak cipta. Tulisan Anda sendiri, serta seleksi, susunan, dan suntingan kreatif Anda atas output AI, bisa dilindungi.",
    canon:
      "Fanfic memakai dunia milik orang lain. Pertanyaan itu ada dengan atau tanpa AI, dan kebijakan pemegang hak yang menentukan. Halaman ini bukan nasihat hukum.",
  },
  limits: {
    title: "Di mana metode ini masih gagal",
    intro: "Struktur membantu. Tapi tidak membuat model bisa diandalkan.",
    invent:
      "Model tetap bisa mengarang canon. Apa pun yang tidak tertulis di bible hanyalah tebakan. Tuliskan fakta yang penting bagi Anda.",
    miss: "Cek kontinuitas bisa melewatkan masalah atau menandai masalah yang sebenarnya tidak ada. Keputusan akhir ada di tangan Anda.",
    memory:
      "Cerita yang sangat panjang akan melebihi memori model mana pun. Ringkasan kehilangan detail. Perbarui terus bible Anda, jangan mengandalkan riwayat chat.",
    privacy:
      "Chat incognito disimpan di browser Anda, bukan di server kami. Penyedia yang menjalankan model tetap melihat setiap prompt untuk bisa menjawabnya.",
    callout:
      "Model tanpa sensor memerlukan konfirmasi usia 18+ satu kali. Syarat kami tetap melarang konten ilegal dan apa pun yang menyasar orang sungguhan, apa pun fandomnya.",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Apa AI tanpa sensor terbaik untuk menulis fanfic?",
      a: "Untuk fic panjang, yang bisa menampung bible dan bab-bab terbaru sekaligus: di {{appName}} itu {{longestName}}, sekitar {{longestPages}} halaman. Untuk draf dan cek, model yang lebih murah seperti {{cheapestName}} sudah cukup. Semua {{fictionCount}} model fiksi tanpa sensor dan berjalan di chat yang sama.",
    },
    canon: {
      q: "Bagaimana cara mencegah AI melanggar canon?",
      a: "Tulis fakta canon di story bible dan perintahkan model untuk tidak pernah mengubahnya. Setelah setiap bab, jalankan cek kontinuitas yang mendaftar masalah berdasarkan bible, alih-alih menulis ulang.",
    },
    length: {
      q: "Seberapa panjang fanfic AI sebelum mulai kehilangan arah?",
      a: "Selama bible plus bab-bab terbaru masih muat di memori model. Model fiksi terbesar di sini menampung sekitar {{longestPages}} halaman. Lebih dari itu, ringkas bab-bab lama ke timeline di bible lalu mulai chat baru.",
    },
    ao3: {
      q: "Bolehkah saya mengunggah fanfic yang dibantu AI di AO3?",
      a: "Postingan kebijakan AO3 tanggal 13 Mei 2023 menyatakan tidak ada isi Terms of Service yang melarang fanwork yang seluruhnya atau sebagian dibuat dengan AI, asalkan memenuhi syarat sebagai fanwork. Mengunggah banyak karya dalam waktu singkat bisa dianggap spam. Cek aturan terbaru sebelum mengunggah.",
    },
    rights: {
      q: "Apakah fanfic yang dibantu AI milik saya?",
      a: "Di {{appName}}, hak atas teks Anda tetap milik Anda. Menurut panduan US Copyright Office dari Januari 2025, tulisan Anda sendiri dan suntingan kreatif Anda dihitung, prompt saja tidak. Karakternya tetap milik pemegang hak.",
    },
    adult: {
      q: "Bisakah saya menulis fanfic dewasa atau gelap?",
      a: "Bisa, setelah konfirmasi usia 18+ satu kali. Model tanpa sensor menulis canon yang gelap tanpa memangkasnya. Konten ilegal tetap dilarang oleh syarat kami, apa pun fandomnya.",
    },
    writerLink: "AI penulis cerita tanpa sensor: model dan harga",
    roleplayLink: "Roleplay AI tanpa sensor",
    bestLink: "LLM tanpa sensor terbaik, dipilih per pekerjaan",
  },
  sources: {
    title: "Sumber",
    intro:
      "Fakta eksternal di halaman ini, dibaca pada {{date}}. Nama model, halaman, dan harga berasal dari registri model kami.",
    ao3Policy:
      'Archive of Our Own, "AI and Data Scraping on the Archive", 13 Mei 2023: fanwork buatan AI diizinkan, dengan catatan soal spam.',
    ao3Content:
      "Content Policy Archive of Our Own, berlaku sejak 19 November 2024: karya harus berupa fanwork, aturan spam.",
    copyright:
      "US Copyright Office, Copyright and Artificial Intelligence, Part 2: Copyrightability, Januari 2025.",
    own: "Dari sisi kami: registri model serta skill bawaan Writer dan Storyteller, dibaca langsung saat halaman ini dirender.",
  },
  cta: {
    title: "Tulis bible-nya. Lalu tulis ceritanya.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa perlu akun. Mulai dengan model yang menampung halaman paling banyak.",
    start: "Mulai fanfic Anda",
    skills: "Lihat skill menulis",
  },
};
