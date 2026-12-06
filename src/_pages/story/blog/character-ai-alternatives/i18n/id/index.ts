import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternatif Character.AI tanpa sensor untuk roleplay (2026)",
    category: "Roleplay AI",
    description:
      "Bandingkan alternatif Character.AI tanpa sensor untuk roleplay dan fiksi: {{appName}}, Janitor AI, SpicyChat, DreamGen, SillyTavern. Memori, aturan, harga.",
    imageAlt: "Alternatif Character.AI untuk roleplay dan teman AI",
    keywords:
      "alternatif Character AI, Character AI tanpa sensor, roleplay AI, Janitor AI, SillyTavern",
  },
  hero: {
    backToBlog: "Kembali ke blog",
    category: "Roleplay AI",
    readTime: "9 menit baca",
    title: "Alternatif Character.AI untuk roleplay",
    subtitle:
      "Temukan pustaka karakter, teman AI yang ingat, atau model yang bisa Anda pilih sendiri. Harga dicek {{date}}.",
  },
  intro: {
    lead: "Mulai dari Janitor AI jika Anda ingin menjelajah karakter dan langsung masuk ke adegan. Jalankan SillyTavern secara lokal jika ingin mengatur seluruh setup sendiri. Pilih Kindroid atau Nomi jika ingin satu teman AI yang mengingat Anda.",
    p2: "Kami yang membangun {{appName}}. Di sini ia ada di urutan pertama karena pilihan model dan impor karakter. Setiap harga berbayar di bawah berasal dari halaman resmi atau listing penerbit yang ditautkan, dicek pada {{date}}. Harga pesaing dalam dolar AS.",
  },
  characterAi: { title: "Yang ditawarkan Character.AI saat ini" },
  switch: {
    title: "Kenapa orang mencari alternatif",
    intro:
      "Dalam diskusi publik, pembaca menyebut tiga alasan berbeda untuk pindah.",
    reasons: {
      filtering: {
        body: "Adegan terputus. Dalam pembaruan komunitas Agustus 2025, Character.AI mengakui masukan bahwa filternya terlalu sering mengganggu.",
        source: "Pembaruan komunitas Character.AI di Reddit",
      },
      continuity: {
        body: "Alur yang hilang. Seorang pembaca yang mencari alternatif ingin memori lebih baik dan dialog yang meyakinkan di adegan lambat, dengan ruang untuk menulis gilirannya sendiri.",
        source: "Diskusi roleplay dan memori di Reddit",
      },
      oldSite: {
        body: "Pengalaman yang berubah. Dalam diskusi tentang alasan bertahan atau pergi, seorang pengguna bilang penghapusan situs lama yang membuatnya pindah sepenuhnya.",
        source: "Diskusi tentang meninggalkan Character.AI di Reddit",
      },
    },
  },
  criteria: {
    title: "Yang perlu dicek sebelum pindah",
    intro:
      "Coba adegan yang sama di dua aplikasi. Buka lagi keesokan harinya dan tanyakan detail di awal.",
    filter:
      "Cek topik apa saja yang diizinkan model dan apakah platform mewajibkan verifikasi usia.",
    memory:
      "Tanyakan bagaimana aplikasi menangani detail yang sudah keluar dari konteks aktif model. Cari memori tersimpan, ringkasan, atau lorebook.",
    price:
      "Bandingkan jumlah pesan atau kredit yang dipakai model pilihan Anda, termasuk percobaan ulang.",
    privacy: "Cek di mana transkrip disimpan dan siapa yang memproses prompt.",
    characters:
      "Tentukan apakah Anda ingin pemeran siap pakai, kartu karakter yang bisa diedit, atau satu teman AI yang selalu Anda datangi.",
  },
  table: {
    title: "Character.AI vs alternatifnya",
  },
  us: {
    title: "1. {{appName}}: bawa karakter dan pilih modelnya",
    intro:
      "Mulai adegan baru di browser atau bangun karakter tetap sebagai skill.",
    models:
      "{{modelCount}} model chat mencakup {{uncensored}} tanpa sensor, {{mainstream}} arus utama, dan {{open}} model terbuka. Anda bisa ganti model di tengah adegan.",
    characters:
      "Skill Roleplay membantu model tetap dalam karakter. Jelajahi skill yang dipublikasikan, bangun karakter di editor, atau tulis dengan Skill Creator.",
    consent:
      "Model tanpa sensor memerlukan konfirmasi satu kali bahwa Anda berusia 18 tahun ke atas dan menerima output tanpa sensor.",
    import:
      "Impor tautan karakter publik Character.AI atau Talkie. Salinannya mencantumkan kreator aslinya.",
    privacy:
      "Chat incognito berjalan tanpa akun dan menyimpan transkrip di browser Anda. Penyedia yang meng-host model tetap menerima setiap prompt.",
    price:
      "{{guestCredits}} kredit tamu per bulan atau {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter. Langganan mulai {{subPrice}} per bulan. Pemakaian model memotong kredit.",
    weak: "Character.AI dan Janitor AI menawarkan penjelajahan karakter yang lebih dalam. Pengguna berat juga bisa mendapat tagihan yang lebih terprediksi dari paket flat di layanan khusus roleplay.",
    skillsLink: "Jelajahi skill bawaan dan komunitas",
    roleplayLink: "Buka skill Roleplay",
    creatorLink: "Bangun karakter dengan Skill Creator",
  },
  list: {
    title: "Sembilan alternatif secara rinci",
    intro:
      "Pilih sesuai cara Anda bermain, lalu ikuti tautannya untuk mengecek detail yang penting bagi Anda.",
    heading: "{{number}}. {{name}}: {{bestFor}}",
    filter: "Aturan konten.",
    price: "Harga.",
    pro: "Kelebihan.",
    con: "Kekurangan.",
    versusLink: "{{appName}} vs {{name}}",
  },
  options: {
    characterAi: {
      summary:
        "Character.AI menampung karakter publik dan kustom untuk roleplay teks, dengan suara dan panggilan. Tier gratis tetap memberi pesan standar tanpa batas bagi pengguna yang memenuhi syarat.",
      pricing:
        "Chat standar gratis. Paket di AS: {{plans}}. Lite mencakup sebagian fitur premium dan masih ada iklan. Plus menambahkan paket memori lengkap dan menghapus iklan.",
      filter:
        "Konten pornografi dilarang. Chat karakter bebas tidak tersedia untuk pengguna di bawah 18 tahun.",
      privacy: "Ada pengaturan pelatihan model",
      pro: "Pustaka besar karakter buatan penggemar, dengan suara dan panggilan bawaan.",
      con: "Paket berbayar menambah fitur, tapi aturan konten eksplisitnya tetap sama.",
    },
    janitorAi: {
      bestFor: "karakter komunitas",
      summary:
        "Layanan chat karakter dengan jutaan bot komunitas, persona yang bisa diedit, dan koneksi model eksternal opsional.",
      pricing: "Chat standar tanpa batas. App Store AS mencantumkan {{plans}}.",
      filter:
        "Karakter Limitless bisa memuat tema dewasa. Di ponsel dimulai dalam mode aman.",
      privacy: "Proxy eksternal bisa menerima prompt",
      pro: "Pustaka karakter yang dalam dan chat standar gratis tanpa batas. Janitor+ menambah konteks lima kali lipat, balasan prioritas, dan reroll model premium.",
      con: "Konteks gratis sekitar 9.000 token. Proxy terpisah bisa menambah biaya setup dan pemakaian.",
    },
    sillyTavern: {
      bestFor: "kontrol lokal",
      summary:
        "Antarmuka open source gratis untuk model lokal atau ter-host. Bisa mengimpor kartu karakter dan mendukung lorebook serta preset prompt.",
      pricing:
        "Perangkat lunak gratis. Model lokal memakai perangkat keras Anda. API ter-host ditagih terpisah.",
      filter: "Model dan backend yang menentukan apa yang difilter.",
      privacy: "File chat lokal. API ter-host menerima prompt.",
      pro: "Anda mengatur kartu karakter, lorebook, prompt, dan model. Seluruh setup bisa dijalankan secara lokal.",
      con: "Anda memasang dan merawat frontend serta menyediakan backend. Model lokal butuh perangkat keras yang memadai.",
    },
    chub: {
      bestFor: "lorebook dan alur bercabang",
      summary:
        "Katalog kartu karakter dan frontend roleplay ter-host dengan lorebook berbasis kata kunci, beberapa karakter per chat, dan pohon chat bercabang.",
      pricing:
        "Chub menyebut adanya kredit uji coba satu kali sesekali. Langganan ter-host-nya {{plans}}. Tarif model eksternal bervariasi.",
      filter:
        "Chub menyebut modelnya sendiri tanpa sensor. Penyedia eksternal punya aturan masing-masing.",
      privacy:
        "Chat yang dibagikan bisa tampil publik. API eksternal menerima prompt.",
      pro: "Cabangkan adegan, pasang lorebook, dan ekspor chat ke format JSONL SillyTavern atau teks biasa.",
      con: "Main ter-host butuh langganan atau setup backend. Kredit uji coba terbatas dan tidak dijanjikan ke semua pengguna baru.",
      free: "Kredit uji coba sesekali",
    },
    crushOn: {
      bestFor: "roleplay dewasa siap main",
      summary:
        "Karakter komunitas, adegan grup, preset suara, dan ganti model tanpa perlu kunci API sendiri.",
      pricing:
        "Chat tanpa batas di model gratis dan 100 kredit per bulan untuk model Pro. Opsi bulanannya {{plans}}.",
      filter:
        "Roleplay dewasa tersedia. Model lanjutan punya batas akses dan kredit sendiri.",
      privacy:
        "Akses kreator tidak jelas dalam kebijakan privasi yang kami tinjau",
      pro: "Mulai dengan karakter komunitas, susun adegan grup, dan ganti model di tengah chat.",
      con: "Akses Pro dan Ultra bekerja berbeda. Berlangganan tidak membuat semua model jadi tanpa batas.",
    },
    spicyChat: {
      bestFor: "karakter dan persona dewasa",
      summary:
        "Layanan roleplay dewasa ter-host dengan karakter komunitas, beberapa persona pengguna, dan alat memori berbayar.",
      pricing:
        "Tier gratis dengan konteks 4.096 token. Opsi tahunan di AS: {{plans}}. Cek situsnya untuk tagihan bulanan.",
      filter: "Roleplay dewasa didukung. Karakter publik dimoderasi.",
      privacy:
        "Ter-host. Chat yang sedang berjalan memberi konteks untuk balasan.",
      pro: "Paket berbayar membebaskan Anda dari antrean dan bisa mengedit memori. Paket lebih tinggi menambah memori semantik dan gambar percakapan.",
      con: "Pengguna gratis menghadapi iklan dan antrean. Text-to-speech dan kontrol generasi hanya di tier teratas.",
    },
    kindroid: {
      bestFor: "teman AI dengan panggilan langsung",
      summary:
        "Bangun teman AI dengan latar belakang, memori yang menetap, selfie, serta panggilan suara atau video.",
      pricing:
        "Pratinjau satu kali memberi 50 pesan, atau 15 di beberapa wilayah. App Store AS mencantumkan {{plans}}. Checkout via web bisa lebih murah.",
      filter:
        "Untuk dewasa. Kindroid menyebut mereka memoderasi bahaya serius di dunia nyata di tingkat akun.",
      privacy: "Terenkripsi saat disimpan dan saat dikirim",
      pro: "Panggilan suara dan video, pesan proaktif, chat grup, dan selfie, semuanya dibangun di sekitar satu teman AI yang menetap.",
      con: "Akun jadi hanya-baca setelah pratinjau atau langganan berakhir. Tier memori tambahan lebih mahal.",
      free: "Pratinjau satu kali",
    },
    nomi: {
      bestFor: "teman AI dengan chat gratis harian",
      summary:
        "Layanan teman AI dengan memori jangka panjang, selfie, chat grup, dan suara di paket berbayar.",
      pricing: "50 pesan per hari gratis. Opsi berbayarnya {{plans}}.",
      filter:
        "Untuk dewasa. Nomi menyebut teksnya tidak difilter. Gambar punya batas tersendiri.",
      privacy: "Nomi menyatakan tidak menjual atau menyewakan data pribadi",
      pro: "Terus mengobrol dengan teman AI yang sama dari waktu ke waktu, atau ajak beberapa sekaligus dalam grup.",
      con: "Chat gratis punya batas harian. Suara butuh langganan.",
    },
    venice: {
      bestFor: "chat karakter privat dan media",
      summary:
        "Venice menawarkan chat karakter di samping chat AI umum, pembuatan gambar, dan banyak model.",
      pricing:
        "Paket gratis memberi 10 prompt teks dan 15 prompt gambar per hari di model dasar. {{plans}}. Karakter kustom butuh Pro.",
      filter:
        "Filter konten dewasa aktif secara bawaan. Pengguna Pro yang memenuhi syarat bisa mematikannya.",
      privacy: "Riwayat chat tetap di perangkat secara bawaan",
      pro: "Pakai karakter bersama chat umum dan pembuatan gambar, dengan cadangan terenkripsi opsional di paket berbayar.",
      con: "Pemakaian teks gratis terbatas. Model premium dan sebagian media memotong kredit.",
    },
    nanoGpt: {
      bestFor: "pilihan model bayar per pakai",
      summary:
        "Chat web dan API untuk berpindah antarmodel teks dan media. Pakai preset atau bawa prompt karakter Anda sendiri.",
      pricing:
        "Satu model web gratis. Deposit pertama mulai $0.10 dengan kripto atau $1 dengan kartu. {{plans}}. PRO mencakup model terbuka pilihan.",
      filter: "Untuk dewasa. Batasan berbeda per model dan penyedia.",
      privacy: "Riwayat lokal secara bawaan. Kebijakan penyedia berbeda-beda.",
      pro: "Bayar hanya untuk pemakaian yang Anda butuhkan. API-nya juga bisa dipakai dengan frontend seperti SillyTavern.",
      con: "Anda yang menyiapkan karakter atau frontend. Sebagian besar model memakai saldo Anda.",
    },
  },
  import: {
    title: "Bawa karakter Character.AI Anda",
    intro:
      "Mulai cerita baru dengan bagian karakter yang dipublikasikan oleh kreatornya.",
    steps: {
      account: {
        title: "Masuk",
        body: "Pakai akun gratis agar karakter yang diimpor bisa Anda edit nanti.",
      },
      create: {
        title: "Buka editor karakter",
        body: "Di halaman Skills, buat skill kustom dan pilih opsi impor tautan.",
      },
      paste: {
        title: "Tempel tautan publiknya",
        body: "Pakai tautan Character.AI atau Talkie. Impor menyalin kolom yang tersedia di halaman publik, seperti nama, avatar, sapaan, dan deskripsi. Definisinya ikut tersalin jika bersifat publik.",
      },
      model: {
        title: "Pilih modelnya",
        body: "Mulai percakapan dengan salinan Anda. Anda bisa ganti model tanpa keluar dari thread yang sama.",
      },
    },
    callout:
      "Impor mencantumkan kreator asli dan menautkan kembali. Riwayat chat lama Anda tetap di layanan aslinya.",
  },
  privacy: {
    title: "Ke mana chat Anda pergi",
    intro: "Begini cara kerja incognito di {{appName}}.",
    incognito:
      "Transkrip disimpan di penyimpanan browser. Menghapus penyimpanan itu berarti menghapusnya.",
    transit:
      "Setiap prompt melewati layanan kami ke penyedia model ter-host. Kami mencatat pemakaian kredit untuk penagihan.",
    callout:
      "Untuk setup yang sepenuhnya lokal, pakai SillyTavern dengan model yang berjalan di perangkat keras Anda sendiri.",
  },
  stay: {
    title: "Kapan tetap di Character.AI",
    intro:
      "Character.AI masih cocok untuk yang ingin pemeran yang sudah akrab dan chat santai yang dimoderasi.",
    library:
      "Anda sudah punya karakter komunitas favorit dan memakai panggilan suara bawaan.",
    flat: "Anda terutama memakai chat standar dan lebih menghargai pesan gratis tanpa batas daripada pilihan model.",
    callout:
      "Aplikasi aslinya masuk akal jika alat kreatif dan aturan kontennya cocok dengan cerita yang Anda tulis.",
  },
  faq: {
    title: "Pertanyaan umum",
    best: {
      q: "Apa alternatif Character.AI terbaik?",
      a: "Untuk pustaka karakter yang besar, mulai dari Janitor AI. Untuk kontrol lokal dan lorebook, pakai SillyTavern. Untuk teman AI yang menetap, coba Kindroid atau Nomi. {{appName}} cocok jika Anda ingin mengimpor karakter publik dan berganti antarmodel.",
    },
    free: {
      q: "Adakah alternatif Character.AI yang gratis?",
      a: "Janitor AI memberi chat standar tanpa batas. Nomi memberi 50 pesan per hari. SillyTavern adalah perangkat lunak gratis dan butuh model terpisah. {{appName}} memberi {{guestCredits}} kredit tamu per bulan atau {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter.",
    },
    import: {
      q: "Bisakah saya memindahkan karakter dan percakapan Character.AI?",
      a: "{{appName}} bisa mengimpor kolom karakter yang tersedia dari tautan publik Character.AI atau Talkie dengan akun gratis. Definisi privat dan percakapan lama tetap di layanan aslinya.",
    },
    nsfw: {
      q: "Alternatif Character.AI mana yang mengizinkan roleplay teks dewasa?",
      a: "Kategori Limitless di Janitor AI, CrushOn, dan SpicyChat mendukung teks dewasa dengan aturan masing-masing. Dengan SillyTavern, backend yang menentukan apa yang diizinkan model. {{appName}} membuka model tanpa sensor setelah konfirmasi 18+.",
    },
    private: {
      q: "Alternatif Character.AI mana yang bisa berjalan lokal?",
      a: "SillyTavern bisa berjalan dengan model lokal dan menyimpan chat di mesin Anda sendiri. Venice dan incognito {{appName}} menyimpan riwayat di perangkat Anda, sementara penyedia ter-host tetap memproses prompt.",
    },
    account: {
      q: "Bisakah saya mencoba {{appName}} tanpa akun?",
      a: "Bisa. Mulai di chat incognito dengan kredit tamu Anda. Masuk untuk mengimpor karakter atau menyinkronkan chat tersimpan antarperangkat.",
    },
    memory: {
      q: "Alternatif mana yang terbaik untuk adegan panjang?",
      a: "Chub dan SillyTavern punya lorebook yang membawa detail cerita ke konteks saat dibutuhkan. Kindroid dan Nomi fokus pada memori teman AI. Buka lagi adegan awal sebelum membayar untuk melihat apa yang benar-benar diingat tiap model.",
    },
    roleplayLink: "Roleplay AI tanpa sensor",
    kindsLink: "Beda jenis model AI tanpa sensor",
    sillyTavernLink: "Alternatif SillyTavern online, tanpa instal",
  },
  partners: {
    body: "Mengelola komunitas roleplay? Program partner {{appName}} membayar {{referralPercent}}% dari setiap pembayaran yang Anda rujuk.",
    link: "Lihat program partner",
  },
  cta: {
    title: "Pilih model dan mulai adegan",
    subtitle:
      "Mulai dengan {{guestCredits}} kredit gratis per bulan sebagai tamu.",
    start: "Mulai roleplay",
    skills: "Jelajahi skill",
  },
};
