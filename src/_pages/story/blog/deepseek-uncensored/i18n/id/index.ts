import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "DeepSeek V4 Tanpa Sensor: Abliterated Online, Tanpa GPU",
    description:
      "DeepSeek V4.1 Flash tanpa sensor online, tanpa GPU atau akun: build V4 mana yang bebas penolakan, bagaimana dengan V4 Pro, dan harga live. Coba gratis.",
    category: "Panduan model",
    imageAlt:
      "DeepSeek tanpa sensor: DeepSeek standar di samping build abliterated-nya",
    keywords:
      "DeepSeek tanpa sensor, DeepSeek V4 tanpa sensor, DeepSeek V4 Pro tanpa sensor, DeepSeek V4.1 tanpa sensor, DeepSeek Flash tanpa sensor, DeepSeek uncensored, DeepSeek V4 uncensored, DeepSeek abliterated, DeepSeek tanpa penyensoran, DeepSeek V4.1 Flash Uncensored, sensor DeepSeek, DeepSeek Tiananmen, DeepSeek tanpa sensor online, alternatif jailbreak DeepSeek, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke blog",
    category: "Panduan model",
    readTime: "7 menit baca",
    title: "DeepSeek tanpa sensor: build V4 mana yang melepas filternya",
    subtitle:
      "{{count}} build DeepSeek tanpa sensor, berdampingan dengan DeepSeek standar. Mulai {{buildPrice}} per pesan, langsung di browser.",
  },
  intro: {
    lead: "DeepSeek tanpa sensor saat ini berarti DeepSeek V4.1 Flash: {{count}} build yang penolakannya dihapus, mulai dari {{buildName}} seharga {{buildPrice}} per pesan, langsung di browser Anda. {{proName}} belum punya build tanpa sensor; ia berjalan standar, lengkap dengan penolakan hasil pelatihannya.",
    leadNone:
      "DeepSeek cepat, murah dan tajam untuk kode. Tanyakan topik yang salah, dan ia diam, mengalihkan pembicaraan atau menghapus jawabannya sendiri.",
    p2: "Perilaku itu punya dua sumber, dan kebanyakan solusi hanya menyentuh satu. Di bawah ini: di mana sensornya berada, tiga cara mengatasinya, dan build DeepSeek tanpa sensor yang berjalan di {{appName}} saat ini, lengkap dengan harga langsung.",
  },
  versions: {
    title: "Versi DeepSeek mana yang punya build tanpa sensor?",
    intro: "Versi singkatnya, model demi model.",
    flash:
      "{{flashName}}: ya. {{count}} build tanpa sensor, tercantum di bawah dengan harga live. Jendela konteks sama dengan aslinya, penolakannya dihapus.",
    pro: "{{proName}}: belum ada build tanpa sensor. Ia berjalan standar di tier {{proTier}} kami: kami tidak menambahkan filter, tapi penolakan yang dilatihkan ke modelnya tetap ada.",
    proUnlisted:
      "{{proName}}: belum ada build tanpa sensor. Pakai build V4.1 Flash tanpa sensor sebagai gantinya.",
    r1: "DeepSeek R1: kini model lawas. Model DeepSeek yang lebih baru mengambil alih tugas penalarannya, dan build tanpa sensor di atas dibangun dari model-model itu.",
    api: "Lewat API: kirim ID model {{buildId}} ke endpoint yang kompatibel dengan OpenAI. Pembelian apa pun membuka API key.",
    r1Link: "DeepSeek R1 tahun 2026: masih layak?",
    apiLink: "API DeepSeek tanpa sensor: request pertama dalam lima menit",
    glmLink: "GLM 5.3 Flash vs DeepSeek V4.1 Flash tanpa sensor",
  },
  where: {
    title: "Di mana sensor DeepSeek berada",
    intro: "Dua lapis. Cara melepasnya berbeda.",
    app: "Lapisan aplikasi. Aplikasi chat dan situs web DeepSeek sendiri menjalankan lapisan moderasi di atas model. Jawaban tentang topik sensitif di Tiongkok terpotong di tengah kalimat atau diganti balasan baku.",
    weights:
      "Bobot model. Modelnya sendiri dilatih untuk menghindari sebagian topik dan menolak yang lain, seperti semua model mainstream. Itu terbawa ke mana pun model dijalankan.",
    hosts:
      "Host pihak ketiga. Karena DeepSeek merilis bobotnya, perusahaan lain menjalankan model yang sama tanpa lapisan aplikasi DeepSeek. Penghapusan langsung berhenti. Penolakan hasil pelatihan tetap ada.",
    callout:
      "Menjalankan DeepSeek di tempat lain menghilangkan filter aplikasi. Hanya build yang dimodifikasi yang menghilangkan penolakan hasil pelatihan model.",
  },
  ways: {
    title: "Tiga cara mendapatkan DeepSeek tanpa sensor",
    intro: "Dari yang paling repot ke yang paling mudah.",
    localTitle: "1. Jalankan bobot terbukanya sendiri",
    local:
      "Model DeepSeek penuh terlalu besar untuk GPU rumahan. Sebagian besar unduhan kecil bernama DeepSeek adalah distill: basis Qwen atau Llama yang dilatih dengan output DeepSeek. Berguna, tapi model yang berbeda dengan penolakan yang berbeda.",
    hostedTitle: "2. Pakai DeepSeek standar dari host lain",
    hosted:
      "Menghentikan penghapusan langsung, tapi pengalihan hasil pelatihan tetap ada. Cukup untuk kode dan pekerjaan sehari-hari. Bukan solusi jika penolakan adalah masalah Anda.",
    buildTitle: "3. Pakai build tanpa sensor",
    build:
      "Seseorang mengambil bobot DeepSeek dan menghapus perilaku menolaknya, biasanya lewat abliteration. Model sama, kecepatan sama, jendela konteks sama. Ia berhenti mengelak. Sudah di-hosting, jadi tidak ada yang perlu dipasang.",
    noGpuLink: "Jalankan LLM tanpa sensor online, tanpa GPU",
  },
  models: {
    title: "Model DeepSeek di platform ini",
    intro:
      "Build tanpa sensor lebih dulu, lalu model standar asalnya. Langsung dari katalog kami.",
    colModel: "Model",
    colContext: "Konteks",
    colStrengths: "Unggul di",
    colPrice: "Per pesan",
    colChat: "Coba",
    chatLink: "Chat dengan {{model}}",
    footnote:
      "Harga satu pesan acuan, sudah termasuk markup {{markup}}% kami. Label di bawah tiap nama menunjukkan cara build itu dibuat.",
  },
  builds: {
    title: "{{count}} build DeepSeek tanpa sensor",
    intro: "Keluarga basis yang sama, pembuat yang berbeda.",
    venice:
      "Disajikan oleh Venice.ai, dengan penolakan dihapus dan tool call tetap utuh. Ditandai untuk {{strengths}}. Satu pesan acuan seharga {{price}}.",
    csf: "Build abliterated dari pengembang independen jcartu, dengan penalaran dan tool call. Ditandai untuk {{strengths}}. Satu pesan acuan seharga {{price}}.",
    chatLink: "Chat dengan {{model}}",
    abliteration:
      "Abliteration mencari arah di aktivasi model yang memicu penolakan, lalu menghapusnya dari bobot. Sisa yang dipelajari model tetap di tempatnya. Karena itu DeepSeek yang di-abliterate tetap coding seperti DeepSeek.",
    explainerLink: "Model abliterated vs tanpa sensor, dijelaskan",
  },
  compare: {
    title: "Standar vs tanpa sensor, berdampingan",
    intro:
      "Konteks, harga, keunggulan dan perilaku menolak dalam satu halaman. Lalu kirim prompt yang sama ke keduanya.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "Yang tidak diubah oleh build tanpa sensor",
    intro: "Menghapus penolakan adalah satu perbaikan. Bukan semua perbaikan.",
    knowledge:
      "Pengetahuan. Model tahu apa yang ada di data pelatihannya. Menghapus penolakan tidak menambah fakta yang tidak pernah ia lihat.",
    slant:
      "Kecenderungan. Abliteration menghapus penolakan, bukan kecenderungan data pelatihan. Jika Anda ingin model yang sengaja berbeda pendapat dengan arus utama: {{ownModel}} dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menjadi model dengan opini politik yang berlawanan.",
    mistakes:
      "Kesalahan. Model tanpa sensor sama seringnya salah dengan aslinya. Cek fakta yang penting.",
    callout:
      "Model tanpa sensor terbuka setelah konfirmasi 18+ satu kali. Apa yang Anda lakukan dengan jawabannya adalah keputusan Anda.",
  },
  faq: {
    title: "FAQ",
    censored: {
      q: "Apakah DeepSeek disensor?",
      a: "Ya, dalam dua lapis. Aplikasi DeepSeek sendiri memoderasi jawaban tentang topik sensitif di Tiongkok, dan modelnya dilatih untuk mengelak dan menolak sebagian permintaan. Host lain menghilangkan lapis pertama. Hanya build tanpa sensor yang menghilangkan lapis kedua.",
    },
    exists: {
      q: "Adakah DeepSeek tanpa sensor?",
      a: "Ada. {{appName}} menjalankan {{count}} build DeepSeek tanpa sensor, dimulai dengan {{buildName}}. Kemampuan dan jendela konteks DeepSeek tetap, dan berhenti mengelak.",
    },
    local: {
      q: "Bisakah DeepSeek tanpa sensor dijalankan secara lokal?",
      a: "Hanya dengan perangkat keras serius. Model penuh butuh memori jauh lebih besar daripada PC gaming. Unduhan DeepSeek kecil kebanyakan adalah distill di basis lain. Build yang di-hosting melewati urusan perangkat keras.",
    },
    china: {
      q: "Apakah DeepSeek tanpa sensor mau menjawab pertanyaan tentang Tiongkok?",
      a: "Pengalihan hasil pelatihan untuk topik itu persis jenis penolakan yang dihapus abliteration. Kualitas jawabannya tetap bergantung pada apa yang dipelajari model. Ajukan pertanyaan yang sama ke {{stockName}} dan build tanpa sensor, lalu bandingkan.",
    },
    api: {
      q: "Bisakah DeepSeek tanpa sensor dipakai lewat API?",
      a: "Bisa. Build yang sama berjalan lewat endpoint yang kompatibel dengan OpenAI dan Anthropic. Pembelian pertama membuka API key, paket mulai {{apiSubPrice}} per bulan.",
    },
    free: {
      q: "Bisakah saya mencobanya gratis?",
      a: "Bisa. {{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter. Cukup untuk banyak pesan di build yang lebih murah.",
    },
    directoryLink: "Semua model abliterated, dengan konteks dan harga",
    bestLink: "LLM tanpa sensor terbaik, dipilih per tugas",
    refusalLink: "Refusal Index: siapa menjawab, siapa menolak",
  },
  cta: {
    title: "Otak DeepSeek. Tanpa mengelak.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa akun. Mulai dengan {{buildName}}.",
    start: "Chat dengan DeepSeek tanpa sensor",
    models: "Bandingkan semua model",
  },
};
