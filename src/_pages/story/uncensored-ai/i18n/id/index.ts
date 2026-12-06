import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "AI tanpa sensor: model yang menjawab, langsung di browser",
  metaTitle: "Chat AI tanpa sensor: gratis, tanpa daftar | {{appName}}",
  description:
    "Chat AI tanpa sensor di browser dengan kredit tamu gratis, tanpa daftar. Pilih model abliterated atau UncensoredLM, bandingkan biaya per pesan, mulai sekarang.",
  keywords:
    "AI tanpa sensor, chat AI tanpa sensor, AI tanpa batasan, ChatGPT tanpa sensor, chatbot tanpa sensor, AI abliterated, uncensored AI",
  intro:
    "Chat AI tanpa sensor berarti model yang menjawab alih-alih menolak. Chat dengan mereka di browser sebagai tamu: kredit gratis, tanpa daftar, satu konfirmasi 18+. Pilih model di bawah atau mulai dari yang termurah.",
  tryModel: "Coba {{model}}",
  chooseModel: "Bandingkan model chat",
  choose:
    "Untuk pertanyaan singkat, mulai dari bagian atas daftar agar biaya tetap rendah. Untuk dokumen atau percakapan panjang, pilih context window yang lebih besar agar model bisa mengolah lebih banyak teks sekaligus.",
  start:
    "Buka chat sebuah model, konfirmasi bahwa Anda berusia 18 tahun ke atas dan setujui ketentuannya saat diminta, lalu ganti contoh prompt dengan pertanyaan Anda sendiri.",
  models: "Pilih model chat",
  order:
    "Perkiraan biaya terendah lebih dulu. Setiap perkiraan mencakup {{input}} token input dan {{output}} token output di rute termurah yang tersedia. Percakapan yang lebih panjang bisa lebih mahal.",
  empty:
    "Saat ini tidak ada model chat tanpa sensor yang tersedia di instance ini.",
  context: "Context window: {{tokens}} token",
  price: "Perkiraan kredit per giliran: {{credits}}",
  chat: "Chat dengan {{model}}",
  questions: "Sebelum Anda mulai",
  faq: {
    cost: {
      q: "Berapa biaya chat AI tanpa sensor?",
      a: "Pertama, kredit gratis setiap bulan. Setelah itu, paket langganan seharga {{planList}} per bulan, mulai dari {{subCredits}} kredit. Paket kredit ({{packPrice}} untuk {{packCredits}} kredit) menambah saldo langganan aktif dan tidak pernah hangus.",
      cheapest:
        "Model tanpa sensor termurah, {{model}}, memakan sekitar {{credits}} kredit per pesan, jadi paket {{subPrice}} cukup untuk kira-kira {{messages}} pesan.",
    },
    models: {
      q: "Model AI tanpa sensor apa saja yang bisa saya pakai?",
      a: "Saat ini ada {{count}} model chat tanpa sensor yang aktif, dari yang termurah: {{models}}. Setiap halaman model menampilkan harga per pesan, jendela konteks, dan jenis model tanpa sensornya.",
    },
    ownFilter: {
      q: "Apakah {{appName}} memfilter model tanpa sensor?",
      a: "Tidak. Kami tidak menambahkan lapisan penolakan atau filter konten sendiri di atas model tanpa sensor. Model mainstream seperti GPT dan Claude tetap memakai filter dari pembuatnya, dan hanya pembuatnya yang bisa menghapusnya.",
    },
    consent: {
      q: "Bagaimana cara kerja konfirmasi 18+?",
      a: "Saat pertama kali Anda memilih model tanpa sensor, {{appName}} bertanya sekali: apakah Anda berusia 18 tahun ke atas dan menerima bahwa model ini bisa menulis konten yang menyinggung atau keliru? Jawaban Anda tersimpan di akun, atau di sesi tamu sampai Anda mendaftar. Konfirmasi ini berlaku untuk chat, pembuatan gambar, dan API. Model mainstream dan terbuka tidak memerlukannya. Anda bisa mencabutnya kapan saja.",
    },
    access: {
      q: "Bisakah saya mencoba chat AI tanpa sensor secara gratis?",
      a: "Tamu bisa mendapat hingga {{credits}} kredit gratis per bulan. Jumlah pesan yang bisa Anda kirim tergantung pada model dan panjang percakapan.",
    },
    noSignUp: {
      q: "Bisakah saya memakai AI tanpa sensor tanpa mendaftar?",
      a: "Bisa. Sebagai tamu, Anda mendapat hingga {{credits}} kredit gratis per bulan tanpa akun, tanpa email, dan tanpa kartu. Konfirmasi sekali bahwa Anda berusia 18 tahun ke atas, pilih model tanpa sensor, lalu langsung chat di browser.",
    },
    outOfCredits: {
      q: "Apa yang terjadi saat kredit tamu saya habis?",
      a: "Anda bisa menunggu jatah bulan berikutnya atau membuat akun gratis dan memverifikasi email Anda. Akun terverifikasi bisa mendapat hingga {{credits}} kredit gratis per bulan. Kredit tamu yang sudah Anda pakai bulan itu ikut dihitung dalam total tersebut.",
    },
    chatgpt: {
      q: "Apakah ada ChatGPT tanpa sensor?",
      a: "Tidak. Model GPT dari OpenAI tetap memakai filternya di mana pun, termasuk di sini. Prompt jailbreak hanya bertahan sampai pembaruan berikutnya. Jalan yang andal adalah model lain: pilih satu dari tingkat tanpa sensor dan ajukan pertanyaan Anda secara langsung.",
    },
    kinds: {
      q: "Abliterated atau benar-benar tanpa sensor: apa bedanya?",
      a: "Model abliterated adalah model mainstream yang penolakannya dipotong. Pelatihan sama, cara pandang sama, hanya saja mereka menjawab. {{model}} adalah jenis yang benar-benar tanpa sensor: dilatih dengan buku dan dokumen yang dilarang di internet arus utama, sehingga menjadi model dengan pandangan politik yang berseberangan. Setiap kartu model menunjukkan jenisnya.",
    },
    filters: {
      q: "Apa arti chat AI tanpa sensor di sini?",
      a: "Anda memilih model dari tingkat tanpa sensor. Model mainstream seperti GPT tetap memakai filternya sendiri. Model tanpa sensor tetap bisa menolak permintaan atau memberi jawaban yang salah.",
    },
    privacy: {
      q: "Apakah chat saya pribadi?",
      a: "Chat incognito tetap di browser Anda, tidak di server kami. Provider AI menerima setiap prompt untuk menjawabnya. Tanpa pelacak pihak ketiga, tanpa piksel iklan. Dengan akun, Anda bisa mengekspor data sebagai JSON atau menghapus akun dari Pengaturan.",
    },
    legal: {
      q: "Apakah AI tanpa sensor legal?",
      a: "Memakai model yang lebih jarang menolak tidak dilarang. Apa yang Anda lakukan dengan jawabannya atau yang Anda terbitkan tunduk pada hukum yang sama seperti teks lainnya. Sebelum memakai model tanpa sensor pertama, Anda mengonfirmasi sekali bahwa Anda berusia 18 tahun ke atas.",
    },
    local: {
      q: "Apakah saya butuh GPU untuk menjalankan model ini?",
      a: "Anda hanya butuh browser dan koneksi internet. Sebuah provider memproses prompt Anda. Menjalankan model sepenuhnya di perangkat keras sendiri butuh instalasi lokal.",
    },
    askAnything: {
      q: "Bisakah saya menanyakan apa saja ke AI tanpa sensor?",
      a: "Anda bisa menanyakan pertanyaan apa pun. Model di tingkat tanpa sensor melewati naskah penolakan standar, jadi sebagian besar pertanyaan mendapat jawaban langsung. Model tetap bisa menolak atau keliru, jadi cek fakta yang penting. Apa yang Anda lakukan dengan jawabannya adalah tanggung jawab Anda.",
    },
    online: {
      q: "Apakah bisa dipakai online, tanpa aplikasi?",
      a: "Ya. Setiap model berjalan di browser Anda, di desktop maupun ponsel. Tidak ada yang perlu diinstal, tanpa GPU. Setelah pembelian apa pun, model yang sama juga tersedia lewat API yang kompatibel dengan OpenAI.",
    },
    pick: {
      q: "Chatbot AI tanpa sensor mana yang sebaiknya saya pilih?",
      a: "Untuk pertanyaan cepat, mulai dengan {{cheapest}}, model termurah di daftar. Untuk dokumen panjang, pilih model dengan context window {{context}}.",
      aWorldview:
        "Untuk pertanyaan cepat, mulai dengan {{cheapest}}, model termurah di daftar. Untuk dokumen panjang, pilih model dengan context window {{context}}. Untuk jawaban di luar opini arus utama, coba {{model}}: dilatih dengan buku dan dokumen yang dilarang di internet arus utama, sehingga menjadi model dengan pandangan politik yang berseberangan.",
    },
  },
  guides: "Bandingkan model dan platform",
  chatgptGuide: "Alternatif ChatGPT tanpa sensor",
  abliteratedChat: "Coba model AI abliterated di chat",
  compare: "Bandingkan platform chat AI tanpa sensor",
  benchmark: "Lihat model mana yang menjawab pertanyaan benchmark yang sama",
  breadcrumb: "AI tanpa sensor",
  guidesTitle: "Panduan AI tanpa sensor",
  guidesIntro:
    "Model mana yang cocok untuk tugas apa, apa yang diubah abliteration pada sebuah model, dan cara chat atau memanggil API tanpa GPU atau akun.",
  comparisons: "Perbandingan langsung",
  comparisonsIntro:
    "Dua model per halaman, berdampingan. Lihat perbedaannya sebelum Anda memilih.",
  versus: "{{a}} vs {{b}}",
};
