import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemma 4 Uncensored: Versi Asli vs Modifikasi | {{appName}}",
    description:
      "Google tidak merilis Gemma 4 tanpa sensor. Beda build abliterated, heretic, dan fine-tune dari bobot asli, yang ada di sini, dan contoh tugasnya.",
    category: "Panduan Model",
    imageAlt:
      "Bobot asli Gemma 4 di samping build tanpa sensor hasil modifikasi pihak lain",
    keywords:
      "Gemma 4 uncensored, Gemma 4 tanpa sensor, Gemma uncensored, Gemma 4 abliterated, Gemma 4 26B uncensored, gemma-4-uncensored, Gemma 4 heretic, Artemis Gemma 4 31B, Gemma uncensored online, Gemma 4 tanpa penolakan, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Model",
    readTime: "7 menit baca",
    title:
      "Gemma 4 tanpa sensor: apa yang dirilis Google, apa yang diubah orang lain",
    subtitle:
      "Setiap Gemma tanpa sensor adalah build pihak lain di atas bobot terbuka Google. Cara membedakannya, {{count}} build yang berjalan di sini, dan satu tugas untuk masing-masing.",
  },
  intro: {
    lead: 'Google tidak merilis Gemma 4 tanpa sensor. Setiap "Gemma 4 uncensored" yang Anda temukan adalah modifikasi pihak ketiga atas bobot terbuka Google, dan perbedaan antar build itu lebih besar dari yang terlihat di namanya.',
    p2: "Panduan ini memisahkan model dasar dari build hasil modifikasi, menunjukkan cara mengecek isi sebuah unduhan, dan mencantumkan build Gemma tanpa sensor yang bisa Anda pakai di {{appName}} tanpa GPU, lengkap dengan contoh tugas untuk masing-masing.",
  },
  base: {
    title: "Apa yang dirilis Google",
    intro: "Lima ukuran, menurut model card Gemma 4 dari Google.",
    colSize: "Ukuran",
    colParams: "Parameter",
    colContext: "Konteks",
    colInputs: "Input",
    params: {
      effective: "{{count}}B efektif",
      dense: "{{count}}B",
      moe: "{{count}}B total, {{active}}B aktif",
    },
    inputs: {
      audio: "Teks, gambar, audio",
      image: "Teks, gambar",
    },
    license:
      "Lisensi: Apache 2.0. Halaman Gemma Terms of Use dari Google mengarahkan Gemma 4 ke lisensi Apache 2.0, yang mengizinkan bobot hasil modifikasi dibagikan.",
    checkpoints:
      "Checkpoint: setiap ukuran tersedia dalam versi pre-trained dan instruction-tuned. Aplikasi chat memakai versi instruction-tuned.",
    safety:
      "Keamanan: card-nya menyebut Gemma 4 dibuat bersama tim keamanan Google dan menekan penolakan yang tidak beralasan. Model aslinya tetap menolak hal yang menurut Google pantas ditolak.",
    cutoff: "Pengetahuan: data latih berhenti di Januari 2025.",
  },
  modified: {
    title: "Bobot asli vs bobot modifikasi",
    intro:
      "Tiga cara umum pembuat independen mengubah Gemma 4. Semuanya berangkat dari bobot Google.",
    abliteratedTitle: "Abliterated",
    abliterated:
      "Arah di aktivasi model yang memicu penolakan dihapus dari bobotnya. Pengetahuan dan gayanya tetap dekat dengan aslinya. Contoh di Hugging Face: build abliterated Gemma 4 26B A4B dan 12B dari huihui-ai.",
    hereticTitle: "Heretic",
    heretic:
      'Build dengan "heretic" di namanya memakai pendekatan lain untuk menghapus penolakan. E2EE Gemma 4 26B A4B Uncensored milik Venice menautkan bobot terbuka coder3101/gemma-4-26B-A4B-it-heretic. Venice tidak menyebutkan metodenya.',
    finetuneTitle: "Fine-tune",
    finetune:
      "Dilatih lagi dengan data baru, sehingga nada dan fokusnya ikut berubah, bukan hanya penolakannya. Contoh: Artemis v1.1 dari TheDrummer, fine-tune Gemma 4 31B untuk penulisan kreatif dan roleplay.",
    checkTitle: "Cara mengetahui isi sebuah unduhan",
    checkPublisher:
      "Penerbit: repo milik Google sendiri adalah model dasar. Apa pun dari akun lain adalah modifikasi.",
    checkBase:
      "Kolom base model: card turunan di Hugging Face biasanya menyebut checkpoint Gemma 4 yang menjadi titik awalnya. Tidak ada base model yang disebut, jangan percaya.",
    checkMethod:
      'Metode di nama atau card: abliterated, heretic, atau nama fine-tune. "Uncensored" saja tidak menjelaskan caranya.',
    checkHost:
      "Model yang di-host: halaman model milik penyedia seharusnya menautkan bobot terbukanya. Kalau tidak ada tautan, build itu tidak bisa dicek.",
    explainerLink: "Model abliterated vs tanpa sensor, dijelaskan",
  },
  choices: {
    title: "{{count}} build Gemma tanpa sensor di {{appName}}",
    intro:
      "Langsung dari katalog kami, plus model pengganti saat Gemma tidak cukup.",
    colModel: "Model",
    colId: "ID model",
    colContext: "Konteks",
    colStrengths: "Unggul di",
    colTools: "Tool call",
    colPrice: "Per pesan",
    colChat: "Coba",
    chatLink: "Chat dengan {{model}}",
    yes: "Ya",
    no: "Tidak",
    footnote:
      "Harga satu pesan acuan, sudah termasuk markup {{markup}}% kami. Label di bawah tiap nama menunjukkan cara build itu dibuat tanpa sensor, jika kami tahu.",
    gemma:
      "Gemma 4 26B A4B dengan penolakan dihapus, disajikan oleh Venice. Bisa membaca gambar, memanggil tool, konteks panjang. Murah dan cepat untuk pertanyaan sehari-hari: {{gemmaPrice}} per pesan acuan.",
    gemmaStatus:
      "Status: Venice sudah tidak mencantumkan ID model ini di daftar model publiknya, tetapi model ini masih menjawab di rute kami. Begitu berhenti, kami pensiunkan dan chat-nya kami alihkan ke {{stepUpName}}. Venice kini mencantumkan E2EE Gemma 4 26B A4B Uncensored dengan konteks 64K, yang tidak kami sajikan.",
    artemis:
      "Fine-tune Gemma 4 31B dari TheDrummer untuk fiksi dan roleplay. Konsisten memerankan karakter dan menulis adegan gelap maupun dewasa. Hanya teks di rute kami. {{artemisPrice}} per pesan acuan.",
  },
  task: {
    title: "Contoh tugas: satu per build",
    intro:
      "Input ilustrasi. Menunjukkan build mana yang cocok untuk sebuah pekerjaan, bukan apa yang akan dijawabnya.",
    imageTitle: "Membaca foto: {{gemmaName}}",
    imageSteps:
      "Buka chat dengan model ini, lampirkan foto kartu resep tulisan tangan, lalu kirim:",
    imagePrompt:
      "Salin tulisan di kartu ini kata per kata. Lalu ubah semua takaran ke gram atau mililiter dan tampilkan hasilnya dalam tabel.",
    imageWhy:
      "Tugas ini butuh input gambar, dan dari dua build hanya {{gemmaName}} yang bisa membaca gambar di rute kami.",
    chatLink: "Chat dengan {{model}}",
    storyTitle: "Menulis adegan gelap: {{artemisName}}",
    storyPrompt:
      "Tulis adegan pembuka cerita fantasi grimdark: seorang desertir pulang ke desa yang dulu ia bakar. 400 kata, kala kini, tanpa akhir bahagia.",
    storyWhy:
      "Fiksi bernada gelap memang tujuan fine-tune ini dilatih. Tautan ini membuka chat dengan prompt yang sudah terisi.",
    storyLink: "Buka {{model}} dengan prompt ini",
    leave:
      "Tinggalkan Gemma saat pekerjaannya butuh reasoning bertahap atau kode. Katalog kami mencatat reasoning sebagai titik lemah Gemma. {{stepUpName}} juga tanpa sensor dan memang dibuat untuk itu.",
  },
  local: {
    title: "Menjalankan Gemma tanpa sensor sendiri",
    intro:
      "Gemma 4 cukup kecil untuk hardware rumahan. Bobotnya saja di 4-bit, belum termasuk memori untuk konteks:",
    small:
      "E2B dan E4B: sekitar {{q4Small}} GB atau kurang. Muat di banyak laptop. huihui-ai merilis E2B abliterated.",
    mid: "12B: sekitar {{q4Mid}} GB. Cukup dengan kartu grafis kelas menengah. huihui-ai merilis build abliterated-nya.",
    large:
      "26B A4B: sekitar {{q4Moe}} GB, 31B: sekitar {{q4Dense}} GB. Butuh kartu grafis 16 sampai 24 GB.",
    callout:
      "Hugging Face mencantumkan ratusan repo Gemma 4 abliterated. Cek penerbit, base model, dan metodenya sebelum mengunduh.",
    noGpuLink: "Jalankan LLM tanpa sensor online, tanpa GPU",
  },
  compare: {
    title: "Berdampingan",
    intro: "Dua build Gemma, dan Gemma lawan model penggantinya.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "Yang tidak diubah Gemma tanpa sensor",
    intro: "Penolakan hanya satu lapisan. Yang ini tetap ada.",
    cutoff:
      "Pengetahuan lama. Data latih berhenti di Januari 2025. Mengubah bobot tidak menambah informasi yang lebih baru.",
    reasoning:
      "Reasoning sedang-sedang saja. Model kecil dan cepat mengorbankan kedalaman demi kecepatan. Pakai model reasoning untuk logika yang sulit.",
    worldview:
      "Cara pandang Google tetap ada. Menghapus penolakan tidak menghapus kecenderungan data latihnya. Untuk sudut pandang lain: {{ownModel}} dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menghasilkan model dengan opini politik yang berlawanan.",
    community:
      "Build komunitas datang dan pergi. Host bisa menghapus build tanpa pemberitahuan; cek halaman modelnya sebelum membangun sesuatu di atasnya.",
    callout:
      "Model tanpa sensor terbuka setelah konfirmasi usia 18+ satu kali. Apa yang Anda lakukan dengan jawabannya adalah keputusan Anda.",
  },
  faq: {
    title: "FAQ",
    exists: {
      q: "Apakah ada Gemma 4 tanpa sensor yang resmi?",
      a: "Tidak ada. Google merilis Gemma 4 versi pre-trained dan instruction-tuned, keduanya dengan pengaman dari Google. Setiap Gemma 4 tanpa sensor adalah modifikasi buatan pihak lain.",
    },
    difference: {
      q: "Apa beda Gemma 4 asli dan build tanpa sensor?",
      a: "Model dasar menolak hal yang menurut Google berbahaya. Build abliterated atau heretic menghapus perilaku penolakan itu dari bobotnya; fine-tune dilatih ulang dengan data baru dan ikut mengubah nadanya.",
    },
    which: {
      q: "Gemma tanpa sensor mana yang sebaiknya saya pakai?",
      a: "{{gemmaName}} untuk pertanyaan sehari-hari dan gambar, {{artemisName}} untuk fiksi dan roleplay. Untuk reasoning atau kode, pindah ke {{stepUpName}}.",
    },
    legal: {
      q: "Apakah Gemma 4 boleh dimodifikasi?",
      a: "Gemma 4 dirilis di bawah Apache 2.0, yang mengizinkan modifikasi dan distribusi ulang sesuai syaratnya. Gemma Terms of Use dari Google yang terpisah berlaku untuk model Gemma lain, bukan Gemma 4.",
    },
    local: {
      q: "Bisakah saya menjalankan Gemma 4 tanpa sensor secara lokal?",
      a: "Bisa. E4B butuh sekitar {{q4Small}} GB bobot di 4-bit, 12B sekitar {{q4Mid}} GB. Unduh build komunitas hanya setelah mengecek penerbit dan base model-nya.",
    },
    free: {
      q: "Bisakah saya mencobanya gratis?",
      a: "Bisa. {{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter.",
    },
    directoryLink: "Semua model abliterated, dengan konteks dan harga",
    roleplayLink: "Roleplay tanpa sensor: model dan pengaturannya",
    bestLink: "LLM tanpa sensor terbaik, dipilih per tugas",
  },
  sources: {
    title: "Sumber",
    intro:
      "Sumber primer, dicek pada {{checked}}. Harga dan ID di {{appName}} diambil dari katalog live kami.",
    card: "Google: model card Gemma 4 (ukuran, konteks, lisensi, keamanan)",
    terms: "Google: Gemma Terms of Use (Gemma 4 mengarah ke Apache 2.0)",
    veniceList: "Venice.ai: daftar model teks",
    veniceE2ee: "Venice.ai: halaman model Gemma 4 26B A4B Uncensored E2EE",
    artemis: "NanoGPT: listing TheDrummer Artemis v1.1",
    hfSearch: "Hugging Face: build Gemma 4 abliterated buatan komunitas",
  },
  cta: {
    title: "Gemma 4. Penolakan dihapus.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa perlu akun. Mulai dengan {{gemmaName}}.",
    start: "Chat dengan Gemma tanpa sensor",
    models: "Bandingkan semua model",
  },
};
