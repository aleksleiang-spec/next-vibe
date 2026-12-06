import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Generator Gambar AI Tanpa Sensor: Tanpa Blur, Coba Gratis",
    description:
      "{{uncensoredCount}} model gambar tanpa sensor plus edit foto tanpa sensor. Tanpa blur, harga per gambar terlihat di awal, kredit gratis untuk mulai. Bandingkan semua {{modelCount}}.",
    category: "Perbandingan Model",
    imageAlt: "{{appName}}: perbandingan generator gambar AI tanpa sensor",
    keywords:
      "generator gambar AI tanpa sensor, uncensored AI image generator, generator gambar AI tanpa batasan, generator gambar AI NSFW, edit gambar tanpa sensor, Chroma, Lustify, Qwen Edit Uncensored, FLUX.3, Seedream 5.5, GPT Image, Recraft, harga generator gambar AI per gambar, generator gambar AI termurah, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Perbandingan Model",
    readTime: "8 menit baca",
    title: "Generator gambar AI tanpa sensor: tanpa blur, harga live",
    subtitle:
      "{{modelCount}} model gambar dari {{labCount}} lab dalam satu saldo, {{uncensoredCount}} di antaranya tanpa sensor. Apa yang dilakukan tiap model, berapa biayanya per gambar, dan di mana kelemahannya.",
  },
  intro: {
    lead: "{{appName}} menjalankan {{uncensoredCount}} model gambar AI tanpa sensor di samping {{openCount}} model terbuka dan {{mainstreamCount}} model mainstream, mulai {{uncensoredPrice}} per gambar tanpa sensor. Tanpa blur. Coba di browser dengan {{guestCredits}} kredit tamu gratis per bulan tanpa daftar, atau panggil model yang sama lewat API gambar /v1 dengan paket apa pun mulai {{subPrice}} per bulan. Untuk chat, saldo yang sama menjalankan model abliterated dan UncensoredLM, yang dilatih dengan buku dan dokumen yang dilarang di internet mainstream.",
    p2: "Mana yang sebaiknya dipakai? Chroma untuk gambar tanpa sensor dengan gaya seni apa pun, Lustify untuk tubuh fotorealistis, Qwen Edit Uncensored untuk mengubah foto yang sudah Anda punya. Di bawah ini: semua model aktif berdampingan dengan tingkat filter dan harga nyata per gambar, pilihan untuk tiap tugas, dan cara membuat atau mengedit gambar dari chat atau halaman generator gambar.",
  },
  exists: {
    title: "Adakah generator gambar AI tanpa sensor?",
    intro:
      "Ada. {{uncensoredCount}} model gambar tanpa sensor berjalan di sini, tercantum di halaman model aktif kami tanpa blur dari kami. Dua membuat gambar dari teks, dua mengedit gambar yang Anda berikan. Anda memilih tingkat filter per gambar; model mainstream tetap memakai filter penyedianya.",
    models: {
      lustify:
        "Gambar dewasa fotorealistis. Dibuat untuk tubuh dan kulit. Lemah untuk teks di gambar dan adegan rumit.",
      chroma:
        "Bobot terbuka, dilatih ulang tanpa sensor. Prompt panjang, ragam gaya seni yang luas, termasuk konten eksplisit.",
      qwenEdit:
        "Edit tanpa sensor. Berikan gambar dan instruksi: ganti pakaian, ubah gaya, rombak adegannya.",
      fireRed:
        "Edit presisi. Mengubah yang Anda jelaskan dan membiarkan bagian lain gambar apa adanya.",
      other:
        "Model gambar tanpa sensor. Lihat halaman modelnya untuk keunggulannya.",
    },
    consent:
      "Model tanpa sensor untuk orang dewasa. Saat pertama memakainya, Anda mengonfirmasi bahwa Anda berusia 18 tahun ke atas. Sekali saja. Setelah itu Anda yang menentukan apa yang dibuat, bukan korporasi.",
  },
  levels: {
    title: "Arti tingkat filter untuk gambar",
    intro: "Setiap model gambar punya salah satu dari tiga tingkat.",
    mainstream:
      "Mainstream ({{mainstreamCount}} model): OpenAI dan Recraft. Filter ketat. Hebat untuk teks dan desain, tak berguna untuk apa pun yang akan ditandai tim brand safety.",
    open: "Terbuka ({{openCount}} model): FLUX, Seedream, Qwen, Grok Imagine, Wan, dan lainnya. Filter lebih ringan, cocok untuk seni gelap dan tema dewasa, tetapi tidak eksplisit.",
    uncensored:
      "Tanpa sensor ({{uncensoredCount}} model): tanpa lapisan sensor dari kami. Model gambar khusus tanpa sensor yang tercantum di halaman model aktif kami, dibuat untuk output eksplisit saat Anda memilih tingkat filter ini.",
    p1: "Pilih tingkatnya per gambar, bukan per akun. Butuh foto produk yang bersih? Pakai model terbuka. Butuh adegan yang memang dituntut cerita Anda? Pakai model tanpa sensor. Saldo sama, chat sama.",
  },
  table: {
    title: "Perbandingan {{modelCount}} model gambar",
    intro:
      "Tanpa sensor dulu, lalu terbuka, lalu mainstream. Termurah di atas dalam tiap tingkat. Harga sudah termasuk markup {{markup}}% kami. 1 kredit = {{creditValue}}.",
    colModel: "Model",
    colFilter: "Tingkat filter",
    colInput: "Input",
    colCredits: "Kredit / gambar",
    colPrice: "Harga / gambar",
    inputText: "Teks",
    inputEdit: "Teks atau gambar",
    perUnit: "{{perUnit}} gambar per {{unit}}",
    footnote:
      '"Teks atau gambar" berarti model menerima gambar referensi: edit, gambar ke gambar, tokoh yang konsisten. Harga untuk ukuran bawaan; beberapa model mengenakan biaya lebih untuk ukuran lebih besar. Model yang ditagih per token, bukan per gambar, ada di daftar model lengkap.',
    allModels: "Lihat semua model dengan spesifikasi lengkap",
  },
  picks: {
    title: "Generator gambar AI terbaik untuk tiap tugas",
    intro:
      "Tidak ada satu model yang menang di semua hal. Enam tugas, model yang cocok, dan fakta di balik masing-masing.",
    factLine:
      "{{credits}} kredit ({{price}}) · {{perUnit}} per {{unit}} · {{tier}} · {{input}}",
    uncensored: {
      title: "Tanpa sensor: eksplisit dan tabu",
      body: "Dari teks, tanpa blur. Chroma untuk keragaman: ilustrasi, lukisan, fantasi, prompt panjang dan detail. Lustify untuk tubuh fotorealistis. Keduanya termasuk model termurah di platform.",
    },
    uncensoredEdit: {
      title: "Tanpa sensor: edit gambar Anda sendiri",
      body: "Unggah gambar, sebutkan perubahannya. Qwen Edit Uncensored adalah yang ditandai untuk output eksplisit. FireRed yang paling presisi. Untuk edit sulit, jalankan keduanya.",
    },
    cheap: {
      title: "Termurah: draf dan volume",
      body: "Thumbnail, mood board, uji prompt sebelum render final. {{cheapestName}} seharga {{cheapestCredits}} kredit, {{cheapestPerUnit}} gambar per {{unit}}.",
    },
    quality: {
      title: "Detail terbaik: render final",
      body: "Saat gambarnya adalah hasil akhir. Detail lebih tajam, lebih patuh pada prompt. Buat draf di model murah, render yang terpilih di sini.",
    },
    text: {
      title: "Teks di gambar: poster, logo, iklan",
      body: "Kebanyakan model merusak huruf. Model ini tidak. Recraft dibuat untuk kerja desain. GPT Image menjaga tata letak padat tetap utuh. Qwen Image 3 Pro adalah pilihan terbuka. Semuanya memakai filter.",
    },
    references: {
      title: "Gambar referensi dan tokoh yang konsisten",
      body: "Wajah sama, produk sama, dari gambar ke gambar. Model ini menerima satu atau lebih gambar referensi. {{editCount}} model di sini menerima gambar sebagai input.",
    },
  },
  chat: {
    title: "Buat gambar dari chat mana pun",
    intro:
      "Tidak perlu aplikasi terpisah. Minta di chat mana pun di {{appName}} dan AI memanggil generator gambar untuk Anda.",
    steps: {
      ask: {
        title: "Jelaskan gambarnya",
        body: "Subjek, gaya, cahaya, komposisi. Kata-kata biasa. AI yang menulis prompt pembuatannya.",
      },
      model: {
        title: "Pakai bawaan, atau sebut modelnya",
        body: 'Pengaturan gambar skill Anda yang memilih model: {{defaultModel}} kecuali Anda menggantinya. Mau yang lain? Sebutkan saja: "pakai FLUX.3".',
      },
      edit: {
        title: "Lampirkan gambar untuk diedit",
        body: "Masukkan gambar dan sebutkan perubahannya. Edit butuh model yang menerima gambar, seperti Qwen Edit Uncensored atau Seedream. Model khusus teks tidak bisa membaca gambar Anda.",
      },
      result: {
        title: "Lihat, lalu simpan",
        body: "Gambar muncul di chat dalam hitungan detik dan tersimpan di penyimpanan Anda. Lanjutkan chat untuk menyempurnakannya.",
      },
    },
    toolPage:
      "Mau kendali penuh? Halaman generator gambar mengatur model, ukuran, rasio aspek, dan kualitas secara langsung.",
    toolLink: "Buka generator gambar",
    roleplayLink:
      "Gambar tokoh untuk roleplay Anda: panduan roleplay tanpa sensor",
  },
  pricing: {
    title: "Biaya satu gambar AI di sini",
    intro: "Kredit per gambar. Satu saldo untuk semua model.",
    perImage:
      "Setiap model punya harga per gambar: tagihan penyedia ke kami plus margin kami, dibulatkan ke atas ke sepersepuluh kredit. 1 kredit = {{creditValue}}.",
    range:
      "Termurah saat ini: {{cheapestName}} seharga {{cheapestPrice}}. Tanpa sensor termurah: {{uncensoredName}} seharga {{uncensoredPrice}}. Termahal: {{priciestName}} seharga {{priciestPrice}}.",
    failed:
      "Kredit baru terpotong setelah gambar dikirim. Tugas gagal atau ditolak di sisi penyedia: Anda tidak membayar apa pun.",
    free: "Gratis: {{guestCredits}} kredit per bulan tanpa akun, {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter. Di {{uncensoredName}} itu berarti {{freeUncensoredImages}} gambar per bulan tanpa biaya.",
    sub: "Langganan bulanan: empat ukuran, mulai {{subCredits}} kredit seharga {{subPrice}}.",
    pack: "Paket kredit: isi ulang untuk pelanggan, {{packCredits}} kredit seharga {{packPrice}}. Tidak pernah kedaluwarsa. Pembayaran yang diterima saat ini: {{payment}}.",
    link: "Lihat langganan dan paket kredit",
  },
  limits: {
    title: "Batasannya, terus terang",
    intro: "Pahami batasnya sebelum membayar.",
    textOnly:
      "Dua generator tanpa sensor hanya menerima teks. Untuk mengedit gambar yang sudah ada tanpa sensor, beralih ke model edit tanpa sensor.",
    specialists:
      "Model tanpa sensor adalah spesialis. Untuk tipografi, logo, dan foto produk yang bersih, model mainstream dan terbuka lebih baik.",
    upstream:
      "Model terbuka dan mainstream berjalan di balik moderasi penyedianya. Jika salah satunya menolak, tidak ada biaya. Beralih ke model tanpa sensor alih-alih mengubah kata-kata.",
    video:
      "Video berbeda. Setiap model video di sini berasal dari lab mainstream dengan filter penyedianya. Tanpa sensor berhenti di gambar diam.",
    law: "Tanpa sensor berarti tanpa jaring pengaman. Apa yang Anda buat dan publikasikan adalah tanggung jawab Anda, dan hukum di tempat tinggal Anda tetap berlaku. Gambar seksual anak di bawah umur ilegal di mana pun. Di banyak negara, begitu pula gambar seksual orang sungguhan yang dibuat tanpa persetujuannya.",
    callout:
      "Orang dewasa menentukan sendiri apa yang mereka lihat. Kami memberi alat dan faktanya, bukan ceramah.",
  },
  faq: {
    title: "FAQ",
    exists: {
      q: "Adakah generator gambar AI tanpa batasan?",
      a: "Ada. {{appName}} menjalankan {{uncensoredCount}} model gambar tanpa sensor di halaman model aktif kami: Chroma dan Lustify membuat gambar dari teks, Qwen Edit Uncensored dan FireRed mengedit gambar Anda sendiri. Anda memilih tingkat filter per gambar; model mainstream tetap memakai filternya sendiri. Konfirmasi 18+ sekali saja membuka kategori tanpa sensor.",
    },
    best: {
      q: "Model gambar tanpa sensor apa yang terbaik?",
      a: "Tergantung gambarnya. Chroma mencakup gaya paling beragam dan kuat di prompt panjang. Lustify dibuat untuk tubuh fotorealistis. Untuk mengedit foto sendiri, Qwen Edit Uncensored, atau FireRed untuk perubahan yang presisi. Model tanpa sensor termurah saat ini: {{uncensoredName}}, {{uncensoredPrice}} per gambar.",
    },
    free: {
      q: "Adakah generator gambar AI tanpa sensor yang gratis?",
      a: "Anda bisa mulai gratis. {{guestCredits}} kredit per bulan tanpa akun, {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter. {{uncensoredName}} memakai {{uncensoredCredits}} kredit per gambar. Setelah itu: langganan, mulai {{subPrice}} per bulan.",
    },
    cheapest: {
      q: "Apa generator gambar AI termurah?",
      a: "Saat ini {{cheapestName}} seharga {{cheapestCredits}} kredit ({{cheapestPrice}}) per gambar. Semua {{modelCount}} harga ada di tabel di atas, dibaca langsung dari katalog model kami.",
    },
    edit: {
      q: "Bisakah saya mengedit foto dengan model tanpa sensor?",
      a: "Bisa. Lampirkan gambar di chat dan jelaskan perubahannya, lalu sebut Qwen Edit Uncensored atau FireRed. Model edit mainstream dan terbuka menerapkan filter penyedianya.",
    },
    consent: {
      q: "Kenapa saya harus mengonfirmasi usia 18 tahun?",
      a: "Model tanpa sensor bisa menghasilkan konten eksplisit. Anda cukup mengonfirmasi sekali bahwa Anda orang dewasa, selesai. Tanpa unggah KTP, tanpa peringatan berulang.",
    },
    watermark: {
      q: "Apakah gambarnya diberi watermark?",
      a: "Tidak dari kami. Tanpa logo, tanpa overlay. Beberapa lab menyematkan data asal-usul yang tak terlihat atas inisiatif mereka sendiri; itu berasal dari lab.",
    },
    api: {
      q: "Bisakah saya membuat gambar lewat API?",
      a: "Bisa. API yang kompatibel dengan OpenAI menyediakan model gambar yang sama di POST /v1/images/generations dan POST /v1/images/edits, termasuk model tanpa sensor setelah konfirmasi 18+ sekali. Pembelian apa pun membuka kunci API, paket mulai {{subPrice}} per bulan.",
    },
    videoLink: "Generator video AI tanpa sensor? Bandingkan semua model video",
    abliteratedLink: "Model abliterated online: coba langsung di browser",
    noSignUpLink: "Chat AI tanpa sensor dan tanpa daftar: kredit tamu",
    apiLink: "API AI tanpa sensor: kompatibel dengan OpenAI dan Anthropic",
    faqLink: "FAQ AI tanpa sensor: jawaban lugas",
    chatLink: "Baca panduan semua model chat tanpa sensor",
  },
  partners: {
    body: "Mengelola channel atau komunitas seni AI? Program partner {{appName}} membayar bagian berulang dari setiap pembayaran yang Anda rujuk.",
    link: "Lihat program partner",
  },
  cta: {
    title: "Pilih model. Buat gambarnya.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa perlu akun. Tanpa sensor, terbuka, atau mainstream, per gambar.",
    generate: "Buat gambar",
    models: "Lihat semua model",
  },
};
