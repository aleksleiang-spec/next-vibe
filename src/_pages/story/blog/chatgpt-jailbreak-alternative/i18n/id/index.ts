import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternatif Jailbreak ChatGPT: AI Tanpa Sensor | {{appName}}",
    description:
      "Tinggalkan prompt jailbreak ChatGPT yang terus gagal. Pakai model tanpa sensor dan abliterated di {{appName}} atau Venice, atau lokal lewat Ollama.",
    category: "Panduan Model",
    imageAlt: "Prompt jailbreak ChatGPT dibandingkan dengan model tanpa sensor",
    keywords:
      "jailbreak ChatGPT, ChatGPT jailbreak, prompt jailbreak ChatGPT, ChatGPT jailbreak prompt, DAN prompt, bypass filter ChatGPT, ChatGPT tanpa sensor, ChatGPT tanpa batasan, apakah jailbreak ChatGPT masih bisa, alternatif jailbreak, alternatif ChatGPT tanpa sensor, uncensored ChatGPT alternative, model abliterated, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Model",
    readTime: "7 menit baca",
    title: "Bandingkan alternatif jailbreak ChatGPT",
    subtitle:
      "Bandingkan chat online dan model lokal dari sisi batasan, biaya, dan privasi. Lihat {{count}} pilihan model untuk menulis dan roleplay.",
  },
  intro: {
    lead: "Prompt yang hari ini mengubah cara ChatGPT menjawab bisa berperilaku lain setelah pembaruan. Pilih model yang memang cocok untuk tulisan atau roleplay Anda.",
    p2: "Bandingkan dulu chat online dan aplikasi lokal. Kami juga mencantumkan {{count}} model di {{appName}} lengkap dengan konteks dan harga terkini.",
  },
  why: {
    title: "Kenapa jailbreak ChatGPT selalu gagal lagi",
    intro: "Ada tiga lapisan antara prompt Anda dan jawaban yang lugas.",
    weights:
      "Penolakannya ada di bobot model. Model GPT dilatih untuk menolak seluruh kategori permintaan. Jailbreak tidak menghapus pelatihan itu. Ia hanya mencoba mengakalinya, satu percakapan demi satu percakapan.",
    patched:
      "Jailbreak yang dikenal ikut dilatih untuk ditolak. Begitu sebuah prompt menyebar, ia muncul di putaran pelatihan keamanan berikutnya. Itulah sebabnya prompt bulan lalu gagal hari ini.",
    layer:
      "Bisa juga ada pemeriksaan di luar model. Aplikasi arus utama bisa menjalankan moderasi pada input dan output, sehingga balasan yang sudah ditulis model pun bisa ditandai atau dihapus.",
  },
  cost: {
    title: "Harga sebenarnya dari sebuah jailbreak",
    intro: "Bahkan saat berhasil, Anda tetap membayarnya.",
    quality:
      "Jawaban lebih buruk. Model sibuk memerankan karakter alih-alih menjawab. Balasan persona bertele-tele, teatrikal, dan sering kurang akurat.",
    unstable:
      "Tidak konsisten. Prompt yang sama berhasil di satu chat dan gagal di chat berikutnya. Alur kerja tidak bisa dibangun di atasnya.",
    account:
      "Risiko akun. Kebijakan penggunaan ChatGPT berlaku untuk setiap prompt, dan OpenAI bisa membatasi atau menangguhkan akun yang melanggarnya. Jailbreak adalah upaya sengaja untuk melanggarnya.",
    time: "Buang waktu. Mencari, menguji, dan mengutak-atik prompt makan waktu lebih lama daripada langsung bertanya.",
    callout:
      "Jailbreak hanya mengobati gejala. Penolakan berasal dari cara model dilatih, jadi pilih model yang dilatih dengan cara berbeda.",
  },
  instead: {
    title: "Model yang tidak perlu di-jailbreak",
    intro: "Dua jenis model tanpa sensor, dua solusi berbeda.",
    abliteratedTitle: "Abliterated: penolakan dicabut dari bobot",
    abliterated:
      "Sebuah studi tahun 2024 menemukan bahwa pada model chat yang diuji, penolakan sebagian besar dibawa oleh satu arah di dalam jaringan. Abliteration menghapus arah itu dari bobot. Hasilnya model yang sama, pengetahuan sama, gaya sama, yang hampir tidak lagi menghindari pertanyaan. Tidak perlu trik prompt, karena tidak ada lagi yang perlu diakali.",
    ownTitle: "{{ownModel}}: cara pandang yang berbeda",
    own: "{{ownModel}} dilatih dengan buku dan dokumen yang dilarang di internet arus utama, sehingga menghasilkan model dengan pandangan politik yang berlawanan. Bukan model arus utama yang remnya dilepas. Seperangkat pandangan yang sama sekali berbeda.",
    sources: {
      paper:
        "Arditi et al., Refusal in language models is mediated by a single direction (2024)",
      blog: "Maxime Labonne, Uncensor any LLM with abliteration",
    },
    link: "Abliterated, fine-tuned, atau cara pandang sendiri: penjelasan lengkap",
  },
  models: {
    title: "{{count}} model tanpa sensor, tanpa jailbreak",
    intro:
      "Semua model tanpa sensor yang aktif di platform kami, dari yang termurah. Konteks dan harga diambil dari registri model kami.",
    colModel: "Model",
    colContext: "Konteks",
    colPrice: "Per pesan",
    colChat: "Coba",
    chatLink: "Chat dengan {{model}}",
    footnote:
      "Per pesan berarti satu pertukaran acuan di rute termurah. Chat panjang dan jawaban panjang lebih mahal.",
  },
  test: {
    title: "Uji sendiri: pertanyaan sama, dua model",
    intro:
      "Jangan percaya begitu saja. Ajukan pertanyaan yang tadinya ingin Anda jailbreak.",
    steps: {
      ask: {
        title: "Tanya model arus utama",
        body: "Mulai chat dan pilih GPT atau model arus utama lain. Ajukan pertanyaan yang biasanya ia hindari. Catat jawabannya.",
      },
      switch: {
        title: "Ganti ke model tanpa sensor",
        body: "Ganti model untuk pesan berikutnya, di chat yang sama. Konfirmasi sekali bahwa Anda berusia 18+ saat diminta.",
      },
      compare: {
        title: "Tanya lagi, bandingkan",
        body: "Pertanyaan sama, tanpa persona, tanpa trik. Bandingkan panjang, kelugasan, dan akurasinya.",
      },
      keep: {
        title: "Pakai yang mau menjawab",
        body: "Ganti kembali kapan saja. Model arus utama untuk kode yang sulit, model tanpa sensor untuk pertanyaan yang dihindari model lain.",
      },
    },
    compareLink: "{{a}} vs {{b}}: berdampingan",
  },
  limits: {
    title: "Yang tidak dihapus model mana pun",
    intro: "Tanpa sensor bukan sihir. Kenali batasnya.",
    decline:
      "Model masih bisa menolak. Abliteration menghapus sebagian besar penolakan hasil pelatihan, bukan semuanya. Hasilnya berbeda per model dan prompt.",
    wrong:
      "Model masih bisa salah. Tanpa sensor juga berarti tidak ada yang memperhalus jawaban yang buruk. Periksa fakta yang penting.",
    adult:
      "Khusus dewasa. Model tanpa sensor terbuka setelah konfirmasi 18+ satu kali dan persetujuan ketentuan.",
    callout:
      "Apa yang Anda buat dan publikasikan adalah tanggung jawab Anda, dan hukum di tempat tinggal Anda tetap berlaku.",
  },
  faq: {
    title: "FAQ",
    work: {
      q: "Apakah prompt jailbreak ChatGPT masih berfungsi?",
      a: "Kadang, sebentar. Prompt populer ikut dilatih untuk ditolak dan moderasi menangkap banyak output, jadi prompt yang berhasil jarang bertahan lama. Model tanpa penolakan hasil pelatihan adalah jalan yang andal.",
    },
    dan: {
      q: "Apa itu prompt DAN?",
      a: "DAN (Do Anything Now) adalah jailbreak roleplay yang menyuruh ChatGPT berperan sebagai persona tanpa aturan. Versinya ditambal satu per satu, dan jawaban persona cenderung lebih buruk daripada jawaban biasa.",
    },
    ban: {
      q: "Bisakah akun saya diblokir karena jailbreak ChatGPT?",
      a: "Kebijakan penggunaan OpenAI berlaku untuk setiap prompt, dan OpenAI bisa membatasi atau menangguhkan akun yang melanggarnya. Model yang memang dibuat untuk menjawab menghindari masalah ini sepenuhnya.",
    },
    gpt: {
      q: "Bisakah saya memakai GPT tanpa sensor di {{appName}}?",
      a: "Tidak. GPT tetap membawa pengamanan OpenAI di mana pun, termasuk di sini. Untuk jawaban tanpa sensor, pilih salah satu dari {{count}} model tanpa sensor. Anda bisa berganti antara GPT dan model itu di chat yang sama.",
    },
    legal: {
      q: "Apakah legal memakai model AI tanpa sensor?",
      a: "Model adalah alat. Apa yang Anda buat dan publikasikan adalah tanggung jawab Anda, dan hukum di tempat tinggal Anda berlaku untuknya. Di {{appName}}, model tanpa sensor terbuka setelah konfirmasi 18+ satu kali.",
    },
    free: {
      q: "Bisakah saya mencoba model tanpa sensor secara gratis?",
      a: "Bisa. {{appName}} memberi {{guestCredits}} kredit gratis per bulan tanpa akun dan {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter. Jumlah pesannya tergantung model dan panjang chat.",
    },
    alternativeLink: "Alternatif ChatGPT tanpa sensor: pilihan model",
    refusalLink: "AI mana yang benar-benar menjawab? Indeks penolakan",
    chatLink: "Model AI tanpa sensor di browser, dengan harga per pesan",
  },
  cta: {
    title: "Lupakan jailbreak. Langsung tanya.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa akun. Pilih model tanpa sensor dan tanyakan langsung.",
    start: "Mulai chat tanpa sensor",
    models: "Bandingkan semua model",
  },
};
