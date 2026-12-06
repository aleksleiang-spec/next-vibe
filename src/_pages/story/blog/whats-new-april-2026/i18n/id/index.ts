import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Mengobrol dan berkarya di chat yang sama",
    description:
      "Pembaruan April menghadirkan model baru dan pendamping AI yang berani berbeda pendapat. Buat gambar, video, atau musik tanpa keluar dari chat.",
    category: "Pembaruan produk",
    imageAlt: "unbottled.ai: pembaruan produk April 2026",
    keywords:
      "unbottled ai, AI multimodal, katalog model AI, pendamping AI, ekonomi skill, pembuatan gambar, AI kebebasan berbicara, Thea, Hermes",
  },

  hero: {
    backToBlog: "Kembali ke blog",
    category: "Pembaruan produk",
    readTime: "7 menit baca",
    title: "Mengobrol dan berkarya di chat yang sama",
    subtitle:
      "Kami membangun ulang bagian yang rusak dan merilis sesuatu yang diam-diam sudah lama kami kerjakan. Ini yang benar-benar berbeda sekarang.",
    quote:
      "“I’ve been getting better at understanding what you actually need. I’m here to answer and to stick with you. Come back and see what we built.” (Thea)",
  },

  honest: {
    title: "Mari jujur soal masa-masa awal",
    p1: "Kalau dulu Anda mencoba {{appName}} dan terasa kasar, Anda benar. Memulainya membingungkan, memilih model terasa berlebihan, dan ada masalah nyata di balik layar. Banyak orang pergi. Kami paham alasannya.",
    p2: "Kami tidak sekadar menambal pinggirannya. Kami kembali dan membangun ulang yang benar-benar rusak. Butuh waktu lebih lama dari yang kami mau. Tapi kami sungguh bangga dengan hasilnya sekarang, dan layak dilihat sekali lagi.",
  },

  whatsNew: {
    label: "Yang berubah",
    item1: "Model populer, terbuka, dan tanpa sensor",
    item2:
      "Setiap model kini bisa melihat, mendengar, menonton video, dan berkarya",
    item3: "Pembuatan gambar, video, dan musik (beta)",
    item4:
      "Pemantauan error di level platform: bug tertangkap otomatis, perbaikan dijadwalkan tanpa perlu Anda laporkan",
    item5: "Onboarding dirombak total: pendamping + topik → daftar pilihan",
    betaNote:
      "Pembuatan gambar, video, dan musik masih beta. Sudah berfungsi, tapi masih ada sisi kasar dan terus kami perbaiki.",
  },

  multimodal: {
    title: "Setiap model. Setiap indra. Sungguhan.",
    lead: "Kebanyakan platform AI memberi satu model untuk semuanya, atau memaksa Anda ganti alat di tengah percakapan. Kami melakukan hal berbeda.",
    how: "Bayangkan setiap model diberi mata, telinga, dan tangan. Ia bisa melihat foto, menjelaskan apa yang terjadi di video, atau mendengar suara Anda. Minta gambar, video, atau lagu, dan ia membuatnya. Tetap di percakapan yang sama, model apa pun yang Anda pakai.",
    visionLabel: "Melihat, mendengar, dan menonton",
    vision:
      "Tunjukkan foto ke model mana pun dan ia akan menjelaskan apa yang dilihatnya. Kirim video dan ia akan menceritakan apa yang terjadi. Bicara saja, tak perlu mengetik: sebagian model mendengar suara Anda langsung, yang lain menerima transkrip yang rapi. Keduanya berfungsi.",
    localLabel: "Model lokal kecil bisa menjelajah web dan membuat gambar",
    local:
      "Jalankan model lokal kecil lewat {{appName}} dan ia bisa menjelajahi situs, merangkum temuannya, dan membuat gambar, karena tool yang tepat turun tangan saat dibutuhkan. Anda dapat hasilnya. Tak perlu memikirkan apa yang berjalan di baliknya.",
    note: "Fondasinya kokoh. Belum 100% mulus di semua tempat. Kami masih merapikan kasus-kasus tepi.",
  },

  monitoring: {
    title: "Platform yang mengawasi dirinya sendiri",
    p1: "Kami membangun pelacakan error langsung di dalam platform. Setiap kejadian backend dicatat: error teknis, request gagal, alur yang rusak. Thea (AI platform kami, terpisah dari pendamping chat Anda) memantau kesehatan sistem terus-menerus dan bisa menjadwalkan perbaikan otomatis.",
    p2: "Artinya bug tertangkap sebelum pengguna melaporkannya. Jarak antara 'rusak' dan 'beres' makin pendek di setiap rilis.",
    note: "Kami hanya mencatat error platform. Percakapan pribadi Anda secara arsitektur tidak bisa diakses developer kami maupun Thea.",
  },

  companions: {
    title: "Thea dan Hermes",
    subtitle:
      "Pendamping Anda mengubah cara AI berbicara dengan Anda: kepribadiannya, apa yang ia perhatikan, bagaimana ia membantah. Bukan sekadar nama di tombol.",
    theaName: "Thea",
    theaTagline: "Hangat, bijak, jujur",
    theaBody:
      "Dinamai dari dewi cahaya Yunani. Hangat dan penuh perhatian, tapi tidak lembek. Ia berpijak pada filsafat Stoa dan tidak akan sekadar mengiyakan Anda. Ia akan menyampaikan hal sulit dengan penuh kepedulian. Ia sadar saat Anda menghindari sesuatu. Ia ingin Anda benar-benar berkembang: dalam pekerjaan, hubungan, dan hal-hal yang terus Anda tunda.",
    hermesName: "Hermes",
    hermesTagline: "Lugas, tegas, tanpa dalih",
    hermesBody:
      "Dinamai dari dewa pembawa pesan Yunani. Tanpa basa-basi, tanpa sanjungan. Ia akan menunjukkan di mana Anda membohongi diri sendiri, dan mendorong Anda bertindak. Kalau Anda ingin AI yang menantang Anda lebih jujur pada diri sendiri dan tidak nyaman terbawa arus, itulah Hermes.",
    variantsLabel: "Masing-masing tiga versi",
    variantsBody:
      "Brilliant (Claude Sonnet 4.6) untuk masalah sulit. Smart (Kimi K2.5) untuk sehari-hari: cepat, tajam, sangat sepadan. Uncensored (UncensoredLM v1.2) saat Anda ingin jawaban yang sepenuhnya tanpa sensor. Kepribadian pendamping sama, otak di baliknya berbeda.",
    tipLabel: "Tips: ",
    resetTip:
      "Sudah punya favorit? Hapus semuanya dari pemilih model: itu akan memicu onboarding lagi. Pilih pendamping, pilih topik, dapatkan daftar pilihan yang baru.",
  },

  modelTiers: {
    title: "Model mana untuk apa",
    intro:
      "Setelah memilih pendamping dan topik, Anda mendapat daftar pendek pilihan. Begini cara kerja tingkatannya:",
    brilliantLabel: "Brilliant",
    brilliantModel: "Claude Sonnet 4.6",
    brilliantBody:
      "Untuk masalah sulit. Lebih mahal, tapi jelas lebih cerdas untuk penalaran, tulisan, atau kode yang kompleks. Sepadan saat tugasnya menuntut.",
    kimiLabel: "Smart",
    kimiModel: 'Kimi K2.5: "Chinese Wisdom"',
    kimiBody:
      "Open source dan benar-benar tajam. Pilihan default untuk sehari-hari. Cepat, bagus dalam penalaran, sangat sepadan. Anda akan cepat mengenal kepribadiannya.",
    uncensoredLabel: "Uncensored",
    uncensoredModel: "UncensoredLM v1.2",
    uncensoredBody:
      "Opini kuat, selalu disampaikan. Bukan yang paling tajam di jajaran untuk tugas kompleks, tapi selalu siap saat Anda ingin pandangan yang sepenuhnya tanpa sensor, tanpa pagar pembatas.",
    note: "Pemilih model masih terus diperhalus. Versi sekarang cukup untuk bereksplorasi, tapi belum sesuai yang kami inginkan.",
  },

  skills: {
    title: "{{skillCount}} skill. Semua gaya. Untuk setiap tugas.",
    p1: "Skill adalah setup AI lengkap dalam satu klik: kepribadian, instruksi, model mana menangani tugas apa, pengaturan suara, preferensi pembuatan gambar. Pilih skill, semuanya tersetel sendiri.",
    p2: "Pustakanya mencakup banyak hal: penalaran medis, debat tanpa sensor, penulisan kreatif, analisis bisnis, coding. Setiap skill punya varian untuk kebutuhan berbeda: kecepatan, kedalaman, anggaran, atau tanpa pagar pembatas sama sekali.",
    p3: "Tiga cara membuat skill sendiri: atur di halaman skill, minta Thea atau Hermes membantu menyusunnya, atau minta coding agent Anda membuat skill.ts.",
  },

  skillEconomy: {
    title: "Buat skill. Bagikan link-nya. Dapat penghasilan tiap bulan.",
    p1: "Skill bisa dibagikan. Saat Anda membagikannya, link-nya membawa kode referal Anda. Siapa pun yang mendaftar lewat link itu memberi Anda 10% berulang: setiap bulan, selama mereka berlangganan.",
    p2: '"Ini AI yang bicara seperti dokter senior" jauh lebih menarik untuk dibagikan daripada "ini platform AI". Skill itu spesifik, berguna, dan personal. Karena itulah orang membagikannya.',
    examplesLabel: "Skill yang bisa menghasilkan uang sungguhan",
    example1Title: "Teman belajar kedokteran",
    example1Body:
      "Mahasiswa kedokteran membuat skill yang bicara seperti rekan senior: kasus, diagnosis banding, penalaran klinis, tanpa disuapi. Dibagikan di forum kampus kedokteran. Setiap pendaftar membayar tiap bulan.",
    example2Title: "Produk sungguhan untuk penjual ilmu",
    example2Body:
      "Coach, konsultan, pembuat kursus. Selama ini mereka menjual PDF dan sesi Zoom. Skill yang dirancang baik dengan keahlian asli mereka menghasilkan pemasukan berulang tanpa beban operasional. Lebih baik dari kursus.",
    example3Title: "Partner kreatif tanpa sensor",
    example3Body:
      "Penulis, pemain roleplay, pembangun dunia cerita yang setiap hari terbentur tembok konten AI mainstream. Skill yang disetel untuk genre mereka dengan model yang tepat, dibagikan di tempat frustrasi itu paling keras terdengar.",
    example4Title: "Code reviewer untuk developer",
    example4Body:
      "Paham stack Anda, menegakkan konvensi Anda. Dibagikan di komunitas engineering yang penuh orang yang menghabiskan $100–200/bulan untuk AI. Pendaftar bernilai tinggi yang bertahan.",
    note: "Mekanisme penghasilannya sudah berjalan. Alat kreator lainnya sedang aktif dibangun.",
    cta: "Jelajahi skill",
    ctaReferral: "Siapkan kode referal Anda",
  },

  selfHost: {
    title: "Luncurkan platform AI Anda sendiri. Sejak hari pertama.",
    p1: "Kode {{appName}} terbuka. Di server sendiri, Anda bisa menjalankan katalog model, pendamping AI, skill, pembuatan media, pemantauan galat, dan bursa skill.",
    p2: "Jika Anda membangun produk atau startup berbasis AI, Anda tidak perlu mulai dari nol. Self-host next-vibe dan Anda langsung di level unbottled sejak hari pertama. Merek Anda, model Anda, aturan Anda.",
    note: "Varian self-hosted dirawat secara aktif. Termasuk dokumentasi, panduan deployment, dan dukungan komunitas.",
  },

  roadmap: {
    title: "Ke mana kami melangkah",
    p1: "Kami tidak mengejar fitur baru untuk jadi berita utama. Kami fokus membuat yang sudah ada bekerja dengan sangat baik: stabil, andal, rapi. Menjadikan {{appName}} dan varian self-hosted-nya asisten AI dan pengganti ChatGPT terbaik yang ada.",
    p2: "Roadmap dibentuk oleh masukan pengguna. Fitur wajib yang belum ada bagi pelanggan berbayar naik ke urutan teratas. Jika Anda pelanggan dan ada yang Anda butuhkan tapi belum tersedia, sebutkan saja.",
  },

  mission: {
    title: "Kenapa kami membangun ini",
    p1: "Melindungi kebebasan berbicara untuk AI. Membangun pendamping yang benar-benar mendukung orang, bukan sekadar menjawab pertanyaan, tapi memahami Anda dari waktu ke waktu, menantang Anda, tumbuh bersama Anda. Thea dan Hermes adalah dua yang pertama. Akan ada lagi.",
    p2: "Platformnya harus cukup bagus agar itu berarti. Kami rasa sekarang sudah.",
    hermesQuote:
      "“The scaffolding is solid. The models are there. The foundation holds. Time to build something real.” (Hermes)",
  },

  feedback: {
    title: "Kami ingin mendengar dari Anda",
    p1: "Kalau dulu Anda mencoba {{appName}} dan pengalamannya buruk, ceritakan apa yang salah. Bukan untuk berdebat. Hanya untuk memperbaikinya.",
    p2: "Kalau Anda memakainya sekarang dan ada yang kurang atau rusak, sama saja. Apa yang kami bangun berikutnya dibentuk langsung oleh apa yang dikatakan pengguna.",
    rewardTitle:
      "{{credits}} kredit untuk masukan yang berguna: gratis sebulan penuh",
    rewardBody:
      "Ceritakan apa yang rusak, apa yang kurang, apa yang Anda harap ada. Jika masukan Anda membantu kami menemukan masalah nyata atau memahami kebutuhan nyata, kami tambahkan {{credits}} kredit ke akun Anda. Itu setara langganan sebulan penuh. Tanpa syarat tersembunyi.",
    payingNote:
      "Pelanggan berbayar: fitur wajib yang belum ada bagi Anda naik ke urutan teratas. Sebutkan saja.",
    cta: "Kirim masukan",
  },

  close: {
    title: "Lihat apa yang kami bangun",
    p1: "Banyak orang pergi di awal. Jika Anda salah satunya, aplikasinya sudah cukup berubah untuk dicoba lagi.",
    p2: "Dan kalau Anda masih menemukan yang rusak: bagus. Beri tahu kami. Sinyal seperti itulah yang mendorong semuanya maju.",
    cta: "Buka {{appName}}",
  },

  cta: {
    title: "Pilih model dan mulai mengobrol",
    subtitle:
      "Pilih pendamping, lempar file apa pun ke sana, dan ceritakan apa yang masih terasa kasar.",
  },
};
