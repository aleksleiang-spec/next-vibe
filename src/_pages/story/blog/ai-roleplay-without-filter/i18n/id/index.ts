import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Roleplay AI Tanpa Sensor: Alternatif Character.AI",
    description:
      "Roleplay AI tanpa sensor, nol penolakan. Adegan gelap tetap gelap, tokoh tetap dalam peran. Memori, privasi, harga per balasan. Mulai gratis, tanpa akun.",
    category: "Panduan",
    imageAlt: "{{appName}}: roleplay AI tanpa sensor",
    keywords:
      "AI roleplay without filter, roleplay AI tanpa sensor, alternatif Character AI, Character AI alternative, alternatif Character AI tanpa sensor, uncensored AI roleplay, chat AI tanpa sensor, roleplay AI NSFW, roleplay gelap AI, roleplay AI tanpa batasan, chat karakter AI tanpa sensor, UncensoredLM, Venice Role Play, Artemis 31B, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan",
    readTime: "8 menit baca",
    title: "Roleplay AI tanpa sensor. Cerita mengikuti arah Anda.",
    subtitle:
      "{{uncensoredCount}} model roleplay tanpa sensor berdampingan dengan model mainstream, dalam satu saldo di {{appName}}. Model mana yang setia pada tokoh, mana yang mengingat seluruh kampanye, berapa biaya tiap balasan.",
  },
  intro: {
    lead: "Adegan sedang memanas. Lalu tokoh Anda keluar dari cerita untuk bilang ia tidak bisa melanjutkan. Penjahat yang tiba-tiba minta maaf. Adegan horor yang berubah jadi peringatan keselamatan. Romansa yang selalu dipotong di saat penting. Di Character.AI dan kebanyakan chatbot, filter yang menulis baris terakhir, bukan Anda.",
    p2: "Panduan ini menunjukkan seperti apa roleplay AI tanpa sensor di {{appName}}: {{modelCount}} model roleplay berdampingan, mana yang cocok untuk fiksi gelap, kampanye panjang, atau budget tipis, cara kerja memori, cara menyiapkan tokoh dalam dua menit, dan biaya per balasan.",
  },
  exists: {
    title: "Adakah Character.AI tanpa sensor?",
    p1: "Bukan dari Character.AI. Platform itu memakai satu filter konten untuk semua pengguna, tanpa pengaturan untuk mematikannya dan tanpa paket berbayar yang menghapusnya. Prompt jailbreak adalah pertarungan yang terus kalah.",
    p2: "Alternatif sebenarnya adalah model yang berbeda. {{appName}} menjalankan model tanpa sensor yang dibuat untuk fiksi: tanpa penolakan, tanpa ceramah moral, tanpa tokoh yang keluar peran untuk menasihati Anda. Anda memilih model untuk tiap pesan, dan bisa berganti di tengah adegan.",
    consent:
      "Model tanpa sensor untuk orang dewasa. Saat pertama memakainya, Anda mengonfirmasi bahwa Anda berusia 18 tahun ke atas. Sekali saja. Setelah itu Anda yang menentukan isi cerita, bukan korporasi.",
  },
  levels: {
    title: 'Arti "tanpa sensor" dalam roleplay',
    intro: "Setiap model punya salah satu dari tiga tingkat konten.",
    mainstream:
      "Mainstream: Claude, GPT, Gemini. Penulis hebat, filter ketat. Kekerasan diperhalus, adegan intim dipotong, tema gelap diberi disclaimer.",
    open: "Terbuka: Kimi, MiniMax, DeepSeek, GLM. Filter ringan. Sebagian besar adegan dewasa lolos, yang paling gelap diredam.",
    uncensored:
      "Tanpa sensor: nol penolakan. Eksplisit, keras, tabu: adegan berjalan sesuai yang ditulis.",
    twoKinds:
      "Tanpa sensor ada dua jenis. Kebanyakan model tanpa sensor adalah model mainstream yang penolakannya dipangkas, lewat abliteration atau fine-tune penghapus sensor. Model ini berhenti berkata tidak, tetapi tetap membawa cara pandang model dasarnya, jadi adegan gelap masih bisa melenceng ke arah yang lebih jinak. {{ownName}} adalah jenis lainnya: dilatih dengan buku dan dokumen yang dilarang di internet mainstream. Cara pandangnya sendiri, tanpa dorongan halus yang menarik cerita kembali ke zona aman.",
  },
  table: {
    title: "Perbandingan model roleplay",
    intro:
      "Langsung dari katalog model kami. Memori adalah jendela konteks: seberapa banyak cerita yang dibaca model sebelum tiap balasan. 1 kredit = {{creditValue}}.",
    colModel: "Model",
    colFilter: "Tingkat filter",
    colMemory: "Memori",
    colImages: "Baca gambar",
    colPrice: "Harga per balasan",
    memory: "{{context}} token, sekitar {{pages}} halaman",
    yes: "Ya",
    no: "Tidak",
    credits: "{{credits}} kredit",
    footnote:
      "Harga per balasan mengasumsikan adegan panjang: banyak cerita masuk, balasan penuh keluar. Percakapan singkat lebih murah. Harga sudah termasuk markup kami dan diambil dari penyedia termurah untuk tiap model.",
  },
  models: {
    uncensoredLm: "Gelap dan tabu, cara pandang sendiri",
    artemis: "Fine-tune roleplay, memori panjang, murah",
    veniceRoleplay: "Disetel untuk menjaga suara tokoh",
    deepseekFlash: "Plot cerdas, memori sangat besar",
    glmFlash: "Cepat dan murah, bisa baca gambar",
    venice: "Serbabisa yang murah",
    minimaxFlash: "Termurah, filter terbuka",
    kimi: "Tokoh kaya, filter ringan",
    sonnet: "Prosa terbaik, filter mainstream",
  },
  picks: {
    title: "Model mana untuk cerita apa",
    intro: "Mulai dari adegan yang ingin Anda tulis.",
    dark: {
      title: "Gelap, tabu, dan eksplisit",
      body: "{{ownName}} unggul di sini: tidak ada adegan yang diperhalus, tidak ada ceramah moral mendadak. Batasnya ada di memori: {{ownContext}} token, sekitar {{ownPages}} halaman, jadi kampanye panjang kehilangan bab-bab awalnya. Artemis adalah fine-tune roleplay yang menulis adegan grimdark dan eksplisit apa adanya, dengan memori jauh lebih besar.",
    },
    long: {
      title: "Kampanye panjang",
      body: "Saat cerita berjalan berminggu-minggu. Model ini menjaga adegan awal tetap terjangkau. DeepSeek V4.1 Flash Uncensored menambahkan penalaran sungguhan untuk plot yang rumit. {{roleplayName}} menjaga suara tokoh sepanjang {{roleplayContext}} token.",
    },
    cheap: {
      title: "Murah, untuk volume",
      body: "Chat harian dengan teman AI, adegan singkat, banyak reroll. {{cheapestName}} adalah balasan termurah di sini, dengan filter terbuka. Dua lainnya tanpa sensor.",
    },
    filtered: {
      title: "Tokoh kaya, filter tidak masalah",
      body: "Drama slow-burn, intrik politik, misteri dengan petunjuk yang saling terhubung. Penulis terkuat tetap memakai filter, jadi momen tergelap diperhalus. Pakai model ini saat cerita tidak perlu ke sana.",
    },
    compareLink: "Bandingkan {{a}} dengan {{b}}",
  },
  memory: {
    title: "Apakah AI mengingat tokoh saya?",
    intro: "Ada dua jenis memori. Keduanya penting untuk roleplay.",
    p1: "Jendela konteks adalah memori jangka pendek: semua yang dibaca ulang model sebelum menjawab. {{longestName}} menampung {{longestContext}} token, sekitar {{longestPages}} halaman cerita. {{ownName}} menampung {{ownContext}}, sekitar {{ownPages}} halaman. Saat thread melebihi jendela itu, adegan paling lama terlepas. Sematkan hal penting (nama, hubungan, aturan dunia Anda) di deskripsi tokoh agar tidak pernah hilang.",
    p2: "Memori jangka panjang terpisah: fakta yang disimpan AI tentang Anda dan diingat di thread baru. Fitur ini butuh akun gratis dan folder pribadi. Chat incognito tidak pernah menyimpan memori.",
  },
  setup: {
    title: "Siapkan tokoh dalam dua menit",
    intro:
      "Mulai dengan skill komunitas, impor tokoh publik dari tautan Character.AI atau Talkie, atau buat sendiri dengan langkah di bawah.",
    steps: {
      skill: {
        title: "Buka skill Roleplay",
        body: "Skill ini menyuruh model tetap dalam peran, menjaga suara tetap konsisten, tidak pernah mengendalikan tokoh Anda, dan melewati peringatan konten.",
      },
      variant: {
        title: "Pilih varian",
        body: "Uncensored menjalankan {{uncensored}} untuk adegan gelap dan tabu. Creative menjalankan {{creative}}, yang termurah. Deep menjalankan {{deep}} untuk batin tokoh yang kaya sepanjang kampanye panjang.",
      },
      character: {
        title: "Jelaskan tokoh dan adegannya",
        body: "Nama, kepribadian, cara bicara, apa yang diinginkan, di mana cerita dimulai. Sebutkan apakah Anda menulis dengan sudut pandang orang pertama atau ketiga. Lalu ambil langkah pertama.",
      },
      switch: {
        title: "Ganti model di tengah adegan",
        body: "Model menolak atau terasa datar? Pilih model lain dan kirim pesan berikutnya. Thread menyimpan riwayatnya dan model baru membaca semuanya.",
      },
      art: {
        title: "Tambahkan gambar tokoh",
        body: "Minta potret di chat yang sama. Generator gambar memakai saldo yang sama, termasuk model gambar tanpa sensor.",
      },
    },
    skillLink: "Buka skill Roleplay",
    imageLink: "Bandingkan generator gambar tanpa sensor",
  },
  privacy: {
    title: "Apakah roleplay saya pribadi?",
    intro: "Tergantung foldernya. Ini yang sebenarnya terjadi.",
    incognito:
      "Chat incognito disimpan di penyimpanan lokal browser Anda, bukan di server kami. Hapus data browser dan semuanya hilang.",
    transit:
      "Setiap pesan tetap melewati server kami menuju penyedia model yang menulis balasan. Semua AI yang di-hosting bekerja seperti itu. Pemakaian kredit dicatat untuk penagihan.",
    private:
      "Chat pribadi disimpan di server dan hanya terlihat oleh akun Anda, di perangkat mana pun Anda masuk.",
    callout:
      "Singkatnya: incognito menjauhkan cerita Anda dari server kami. Incognito tidak menyembunyikannya dari model yang menulis balasan.",
  },
  pricing: {
    title: "Biaya roleplay tanpa sensor",
    intro: "Kredit per balasan. Satu saldo untuk semua model.",
    perReply:
      "Setiap balasan memakai kredit sesuai model dan panjang adegan. Tabel menunjukkan adegan panjang. 1 kredit = {{creditValue}}.",
    cheapest:
      "Balasan termurah: {{cheapestName}} seharga {{cheapestPrice}}, sekitar {{cheapestPerUnit}} balasan per {{unit}}. Tanpa sensor termurah: {{uncensoredName}} seharga {{uncensoredPrice}}, sekitar {{uncensoredPerUnit}} balasan per {{unit}}.",
    free: "Gratis: {{guestCredits}} kredit per bulan tanpa akun, {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter. Cukup untuk kampanye pertama yang panjang di model murah.",
    sub: "Langganan bulanan: empat ukuran, mulai {{subCredits}} kredit seharga {{subPrice}}.",
    pack: "Paket kredit: isi ulang untuk pelanggan, {{packCredits}} kredit seharga {{packPrice}}. Tidak pernah kedaluwarsa. Pembayaran yang diterima saat ini: {{payment}}.",
    link: "Lihat langganan dan paket kredit",
  },
  characterAi: {
    title: "Kapan Character.AI lebih cocok",
    intro: "Kadang-kadang. Begini situasinya.",
    library:
      "Anda sudah mengikuti kreator atau punya cerita yang sedang berjalan di Character.AI dan ingin melanjutkannya.",
    flatRate:
      "Anda ingin tarif tetap dan tidak mau memikirkan biaya per balasan. Kredit dihitung per pemakaian, dan adegan panjang di model premium cepat menumpuk.",
    wantFilter:
      "Anda memang ingin filter. Untuk pengguna yang lebih muda atau perangkat keluarga bersama, aplikasi yang dikunci lebih cocok.",
    callout:
      "Tanpa sensor berarti tanpa jaring pengaman. Apa yang Anda tulis dan publikasikan adalah tanggung jawab Anda, dan hukum di tempat tinggal Anda tetap berlaku.",
  },
  faq: {
    title: "FAQ",
    exists: {
      q: "Adakah chat roleplay AI tanpa sensor?",
      a: "Ada. {{appName}} menjalankan model tanpa sensor yang dibuat untuk fiksi: {{ownName}}, Artemis, Venice Role Play, dan lainnya. Tanpa penolakan, tanpa ceramah, tanpa tokoh keluar peran. Konfirmasi 18+ sekali saja untuk membukanya.",
    },
    free: {
      q: "Apakah roleplay AI tanpa sensor gratis?",
      a: "Anda bisa mulai gratis: {{guestCredits}} kredit per bulan tanpa akun, {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter. Satu balasan di {{uncensoredName}} memakai sekitar {{uncensoredCredits}} kredit dalam adegan panjang. Setelah itu: langganan, mulai {{subPrice}} per bulan.",
    },
    nsfw: {
      q: "Bisakah saya roleplay NSFW?",
      a: "Bisa, di model tanpa sensor, sebagai orang dewasa yang sudah mengonfirmasi sekali. Fiksi antarorang dewasa adalah urusan Anda. Konten seksual yang melibatkan anak di bawah umur ilegal dan tetap ilegal.",
    },
    memory: {
      q: "Berapa lama roleplay bisa berjalan sebelum AI lupa?",
      a: "Hingga {{longestContext}} token di {{longestName}}, sekitar {{longestPages}} halaman. {{ownName}} menampung sekitar {{ownPages}} halaman. Taruh hal penting di deskripsi tokoh agar tetap di memori.",
    },
    private: {
      q: "Bisakah orang lain membaca roleplay saya?",
      a: "Chat incognito tetap di browser Anda. Chat pribadi hanya terlihat oleh akun Anda. Pesan tetap diteruskan ke penyedia model yang menulis balasan.",
    },
    account: {
      q: "Apakah saya perlu akun?",
      a: "Tidak. Roleplay incognito bisa tanpa akun. Anda perlu akun gratis untuk memori jangka panjang dan chat yang tersimpan di semua perangkat.",
    },
    guideLink: "Baca panduan semua model tanpa sensor",
    chatgptLink: "Alternatif ChatGPT tanpa sensor",
    sillyTavernLink: "Alternatif SillyTavern online, tanpa instal",
  },
  partners: {
    body: "Mengelola komunitas roleplay, server Discord, atau channel tentang karakter AI? Program partner {{appName}} membayar bagian berulang dari setiap pembayaran yang Anda rujuk.",
    link: "Lihat program partner",
  },
  cta: {
    title: "Pilih tokoh. Tulis adegannya.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa perlu akun. Tanpa sensor, terbuka, atau mainstream: ganti kapan saja.",
    start: "Mulai roleplay",
    models: "Bandingkan semua model",
  },
};
