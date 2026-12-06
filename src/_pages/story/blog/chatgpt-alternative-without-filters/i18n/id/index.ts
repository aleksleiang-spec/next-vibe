import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternatif ChatGPT Tanpa Sensor yang Menjawab | {{appName}}",
    description:
      "Alternatif ChatGPT tanpa sensor: model tanpa sensor di samping GPT dalam satu chat. Yang mereka jawab saat GPT menolak, perbandingannya, kredit gratis.",
    category: "Panduan",
    imageAlt: "{{appName}}: alternatif ChatGPT tanpa batasan",
    keywords:
      "alternatif ChatGPT tanpa sensor, alternatif chat GPT tanpa sensor, alternatif ChatGPT tanpa batasan, uncensored ChatGPT alternative, uncensored ChatGPT alternatives, alternatif ChatGPT, ChatGPT tanpa batasan, chat AI tanpa sensor, AI tanpa sensor, UncensoredLM, AI tanpa sensor untuk politik, ChatGPT alternative without filters, {{appName}}, Claude, GPT, Gemini, DeepSeek, Venice",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan",
    readTime: "7 menit baca",
    title:
      "Alternatif ChatGPT tanpa sensor: model yang menjawab saat GPT menolak",
    subtitle:
      "GPT membawa pengamannya ke mana pun. Model tanpa sensor menjawab di chat yang sama. Bandingkan model mainstream, terbuka, dan tanpa sensor di {{appName}} beserta biayanya.",
  },
  intro: {
    lead: "Alternatif ChatGPT tanpa sensor yang benar-benar berhasil adalah model lain di chat yang sama jenisnya: di {{appName}}, {{uncensored}} model tanpa sensor ada di samping GPT, dan Anda berpindah dengan satu klik. GPT sendiri tetap membawa pengaman OpenAI, di aplikasinya, lewat API, maupun di {{appName}}, dan prompt jailbreak berhenti bekerja setelah pembaruan berikutnya.",
    p2: "Di {{appName}} Anda bisa memilih dari {{modelCount}} model chat di tiga tingkat konten, dengan satu saldo kredit.",
  },
  exists: {
    title: "Kenapa GPT membawa pengamannya ke mana pun",
    p1: "ChatGPT memakai pengaman OpenAI. Di {{appName}}, memilih GPT tetap berarti Anda mendapat model GPT beserta pengaman penyedianya.",
    p2: "Untuk mencoba chat yang lebih longgar, pilih model lain dari tier tanpa sensor di {{appName}}. Anda bisa mulai di browser sebagai tamu.",
  },
  versus: {
    title: "ChatGPT vs alternatif tanpa sensor",
    intro:
      "Apa yang benar-benar berubah saat Anda mengganti model, bukan aplikasi.",
    colTopic: "Yang berubah",
    colChatgpt: "ChatGPT",
    colUs: "Model tanpa sensor di {{appName}}",
    rows: {
      rules: {
        topic: "Siapa yang menentukan apa yang dijawab",
        chatgpt: "Kebijakan penggunaan dan pengaman OpenAI.",
        us: "Tanpa lapisan penolakan dan tanpa filter tambahan di tier tanpa sensor.",
      },
      models: {
        topic: "Pilihan model",
        chatgpt: "Model GPT dari OpenAI.",
        us: "{{modelCount}} model, {{uncensored}} di antaranya tanpa sensor, termasuk GPT.",
      },
      viewpoint: {
        topic: "Cara pandang yang lain",
        chatgpt: "Data latih dan tuning dari satu lab.",
        us: "UncensoredLM, model dengan opini politik yang berlawanan, di samping model abliterated.",
      },
      switch: {
        topic: "Ganti di tengah chat",
        chatgpt: "Antarversi GPT.",
        us: "Model apa pun untuk pesan berikutnya; riwayatnya ikut terbawa.",
      },
      api: {
        topic: "API",
        chatgpt: "OpenAI API, pengaman yang sama.",
        us: "Endpoint yang kompatibel dengan OpenAI dan Anthropic, API key dengan pembelian apa pun.",
      },
    },
    restrictionsLink: "AI tanpa batasan: apa yang hilang, apa yang tetap",
  },
  tiers: {
    title: 'Apa sebenarnya arti "tanpa sensor"?',
    intro: "Setiap model punya tingkat konten. Ada tiga.",
    mainstream: "Mainstream ({{count}} model). Pengaman penyedia berlaku.",
    open: "Terbuka ({{count}} model). Perilaku menolak berbeda per model.",
    uncensored:
      "Tanpa sensor ({{count}} model). Model ini dikelompokkan menurut cara mereka menangani topik sensitif.",
    vendorRefusals:
      "Di {{appName}}, mengganti model berarti mengganti siapa yang menjawab. Pengaman bawaan model itu tetap berlaku.",
    twoKinds:
      "Sebagian model tanpa sensor memakai abliteration atau fine-tuning untuk mengurangi penolakan. UncensoredLM dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menjadi model dengan pandangan politik yang berseberangan. Cocokkan klaim faktanya dengan sumber Anda.",
    modelsLink: "Jelajahi semua model menurut tingkat filter",
  },
  switch: {
    title: "Bisakah saya ganti model di tengah chat?",
    intro: "Bisa. Anda bisa memilih model untuk pesan berikutnya.",
    p1: "Ganti model di percakapan yang sedang berjalan agar alurnya tetap utuh. Model baru hanya bisa memakai riwayat yang muat di jendela konteksnya.",
    p2: "Anda bisa membuat draf dengan satu model, lalu meminta model lain merevisinya di chat yang sama.",
    caveat:
      "Setiap model menerapkan pengamannya sendiri pada draf dan permintaan Anda berikutnya.",
  },
  picks: {
    title: "Model apa yang sebaiknya dipakai sebagai ganti ChatGPT?",
    intro:
      "Mulai dari tugasnya. Setiap nama menuju halaman model dengan harga dan spesifikasinya.",
    builtUncensored: {
      title: "Politik dan sudut pandang",
      body: "UncensoredLM bisa memberi sudut pandang berbeda soal topik politik dan kontroversial. Cocokkan klaim faktanya dengan sumber Anda.",
    },
    everyday: {
      title: "Pekerjaan sehari-hari",
      body: "Coba model mainstream ini untuk menulis, coding, dan analisis.",
    },
    open: {
      title: "Model terbuka untuk kode dan penalaran",
      body: "Coba model terbuka ini untuk coding dan penalaran. Bandingkan cara masing-masing menangani prompt yang sama.",
    },
    unfiltered: {
      title: "Model tanpa sensor untuk analisis",
      body: "Coba model ini untuk analisis, coding, atau tulisan panjang. Model ini tetap bisa menolak permintaan.",
    },
    fiction: {
      title: "Roleplay dan fiksi kelam",
      body: "Untuk cerita bersambung, bandingkan jendela konteksnya dan cek apakah model mendukung input gambar.",
    },
    cheap: {
      title: "Model berbiaya rendah",
      body: "Cek perkiraan biaya di setiap halaman model. Input dan output yang lebih panjang bisa memakai lebih banyak kredit.",
    },
    compare:
      "Bandingkan pasangan yang tersedia menurut harga, jendela konteks, dan kemampuan.",
    compareLink: "Bandingkan {{a}} dengan {{b}}",
    guideLink: "Baca panduan semua model tanpa sensor",
  },
  privacy: {
    title: "Apakah chat AI tanpa sensor itu privat?",
    intro: "Tergantung foldernya. Ini persisnya yang terjadi.",
    incognito:
      "Chat incognito tersimpan di penyimpanan lokal browser Anda. Percakapannya tidak disimpan di server kami (media yang dibuat disimpan sementara karena alasan teknis). Hapus data browser, dan chat itu hilang.",
    transit:
      "Setiap pesan tetap melewati server kami menuju penyedia model yang menulis jawabannya. Begitulah cara kerja semua AI yang di-hosting. Pemakaian kredit dicatat agar penagihan berjalan.",
    memory:
      "Memori nonaktif di incognito. Memori permanen butuh akun gratis dan folder privat.",
    private:
      "Chat privat disimpan di server dan hanya terlihat oleh akun Anda. Buka dari perangkat mana pun tempat Anda masuk.",
    callout:
      "Singkatnya: incognito menjauhkan riwayat Anda dari server kami. Incognito tidak menyembunyikan pesan Anda dari model yang menjawabnya.",
  },
  pricing: {
    title: "Berapa biayanya?",
    intro: "Kredit. Satu saldo untuk semua model.",
    free: "Gratis: {{guestCredits}} kredit per bulan tanpa akun, {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan akun dan newsletter. Cukup untuk mencoba beberapa model dengan prompt Anda sendiri.",
    sub: "Paket bulanan: empat ukuran, mulai {{subCredits}} kredit seharga {{subPrice}}.",
    pack: "Paket kredit: isi ulang untuk pelanggan, {{packCredits}} kredit seharga {{packPrice}}. Tidak pernah kedaluwarsa. Pembayaran yang diterima saat ini: {{payment}}.",
    oneBalance:
      "Saldo yang sama juga untuk membuat gambar, video, dan musik, input dan output suara, serta pencarian web.",
    metered:
      "Setiap pesan memakai kredit sesuai modelnya. Model Flash hanya sebagian kecil biaya model frontier. Setiap halaman model menampilkan harganya.",
    link: "Lihat paket dan paket kredit",
  },
  chatgptBetter: {
    title: "Kapan ChatGPT pilihan yang lebih baik?",
    intro: "Kadang-kadang. Ini kapan saja.",
    oneVendor:
      "Anda hanya memakai model OpenAI dan tidak pernah kena penolakan. Kalau begitu, satu vendor, satu aplikasi, satu langganan lebih sederhana.",
    flatRate:
      "Anda mau biaya tetap dan tak ingin memikirkan biaya per pesan. Kredit dihitung per pemakaian, dan pemakaian harian berat untuk model frontier lama-lama menumpuk.",
    firstFeatures:
      "Anda ingin fitur aplikasi terbaru sebuah lab di hari peluncurannya. Lab sering merilis fitur baru di aplikasinya sendiri lebih dulu.",
    wantFilter:
      "Anda memang mau filternya. Akun anak atau kantor dengan aturan ketat butuh pembatas. Anda bisa tetap di tier mainstream di sini, tapi produk yang terkunci mungkin lebih cocok.",
  },
  limits: {
    title: "Apa kekurangannya?",
    intro: "Tanpa sensor ada konsekuensinya. Pahami sebelum pindah.",
    smaller:
      "Sebagian besar model tanpa sensor lebih kecil dari model frontier. Beberapa dibuat untuk percakapan dan fiksi, bukan analisis berat. UncensoredLM dibuat untuk jawaban blak-blakan, bukan untuk kode. Untuk penalaran paling sulit dan coding panjang, model mainstream teratas masih unggul.",
    tools:
      "Tidak semua model tanpa sensor mendukung tool call. Cek halaman model sebelum mengandalkan pencarian web atau alat lain.",
    vendor:
      "Model mainstream tetap membawa pengaman penyedianya. Model tanpa sensor juga bisa menolak permintaan.",
    responsibility:
      "Cek klaim penting dan pertimbangkan akibatnya sebelum membagikan atau bertindak berdasarkan jawaban.",
  },
  faq: {
    filters: {
      q: "Bisakah pengaman GPT dimatikan di alternatif ChatGPT?",
      a: "GPT tetap membawa pengaman penyedianya di {{appName}}. Model tanpa sensor adalah pilihan terpisah dengan perilakunya sendiri. Memilihnya berarti mengganti model yang menjawab.",
    },
    title: "FAQ",
    free: {
      q: "Apakah {{appName}} gratis?",
      a: "Tanpa akun: {{guestCredits}} kredit gratis per bulan. Akun gratis: {{freeCredits}}. Akun + newsletter: {{maxCredits}}. Setelah itu: paket, mulai {{subPrice}} per bulan.",
    },
    account: {
      q: "Apakah saya perlu akun?",
      a: "Tidak. Chat incognito bisa tanpa akun. Anda butuh akun untuk memori dan chat yang disimpan di server.",
    },
    api: {
      q: "Bisakah model ini dipakai di alat saya sendiri?",
      a: "Bisa. Setiap paket berbayar sudah termasuk API yang kompatibel dengan OpenAI. Satu kunci, semua model, termasuk yang tanpa sensor.",
    },
    openSource: {
      q: "Apakah {{appName}} open source?",
      a: "Ya. Kodenya open source di bawah MIT dan GPL v3, dan Anda bisa menjalankan instance sendiri.",
    },
    apiLink: "Pasang API di alat coding Anda",
    selfHostLink: "Jalankan instance Anda sendiri",
  },
  partners: {
    body: "Punya channel, newsletter, atau komunitas soal AI? Program partner {{appName}} membayar bagian berulang dari setiap pembayaran yang Anda rujuk.",
    link: "Lihat program partner",
  },
  cta: {
    title: "Pilih model dan mulai chat",
    subtitle:
      "Mulai tanpa akun dengan hingga {{guestCredits}} kredit gratis per bulan.",
    chat: "Coba chat AI tanpa sensor",
    models: "Bandingkan semua model",
  },
};
