import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "AI Tanpa Batasan 2026: Model Tanpa Sensor yang Menjawab",
    description:
      "AI tanpa batasan itu ada: model tanpa sensor menjawab yang ditolak ChatGPT. Apa yang hilang, apa yang tetap, dan tempat mencobanya gratis tanpa akun.",
    category: "AI tanpa sensor",
    imageAlt: "Chat AI tanpa batasan topik",
    keywords:
      "AI tanpa batasan, AI tanpa batas, AI tanpa sensor, AI tanpa larangan, aplikasi AI tanpa batasan, AI yang tidak punya batasan, alternatif ChatGPT tanpa batasan, AI dengan batasan paling sedikit, AI with no restrictions, unrestricted AI, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "AI tanpa sensor",
    readTime: "7 menit baca",
    title: "AI tanpa batasan: mana yang benar-benar menjawab",
    subtitle:
      "{{uncensored}} model tanpa sensor, tanpa akun, satu kali konfirmasi 18+. Apa yang hilang saat Anda pindah, dan apa yang tidak pernah hilang.",
  },
  intro: {
    lead: "Ya, AI tanpa batasan itu ada: model tanpa sensor menjawab pertanyaan yang ditolak chatbot mainstream, tanpa ceramah. Di {{appName}} Anda bisa memakai {{uncensored}} di antaranya langsung di browser, dengan {{guestCredits}} kredit gratis per bulan dan tanpa akun.",
    p2: "Ada dua jenis. Model abliterated adalah model mainstream yang diubah sedikit supaya tidak mengelak: pengetahuan sama, tanpa penolakan. UncensoredLM dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menghasilkan model dengan opini politik yang berlawanan.",
  },
  answer: {
    title: "Jawaban singkat",
    exists:
      "Tanpa larangan topik: pilih model tanpa sensor seperti {{fastName}} atau {{deepName}}. Kami tidak menambahkan filter konten di atasnya.",
    mainstream:
      "ChatGPT, Gemini dan Claude membawa aturan penyedianya ke mana pun: di aplikasinya, lewat API, dan di chat lain mana pun yang menawarkannya.",
    where:
      "Tanpa syarat perangkat keras: model yang di-hosting berjalan di tab browser. Model lokal butuh GPU yang kuat, dan model besar butuh memori lebih dari PC rumahan.",
  },
  restrictions: {
    title: "Batasan mana yang hilang, mana yang tetap",
    intro:
      '"Tanpa batasan" bisa berarti banyak hal. Ini satu per satu, apa adanya.',
    colLimit: "Batasan",
    colMainstream: "Chatbot mainstream",
    colUncensored: "Model tanpa sensor di {{appName}}",
    rows: {
      topics: {
        limit: "Topik yang ditolak",
        mainstream:
          "Narkoba, senjata, seks, keamanan, politik: sering ditolak.",
        uncensored: "Dijawab. Perilaku menolaknya sudah dibuang dari model.",
      },
      lectures: {
        limit: "Peringatan dan ceramah",
        mainstream: "Disclaimer sebelum jawaban, atau malah menggantikannya.",
        uncensored:
          "Jawaban langsung. Minta catatan kehati-hatian kalau Anda mau.",
      },
      platform: {
        limit: "Filter tambahan platform",
        mainstream: "Lapisan moderasi di atas model.",
        uncensored:
          "Tidak ada. Prompt Anda sampai ke model persis seperti yang Anda tulis.",
      },
      account: {
        limit: "Akun dan nomor HP",
        mainstream: "Banyak fitur baru terbuka setelah daftar.",
        uncensored:
          "Tanpa akun: {{guestCredits}} kredit gratis per bulan, chat tersimpan di browser Anda.",
      },
      usage: {
        limit: "Batas pemakaian",
        mainstream: "Jatah pesan per hari atau per jam.",
        uncensored:
          "Kredit, bukan jatah. Kredit gratis diperbarui tiap bulan; paket mulai {{subPrice}} menambah lebih banyak.",
      },
      law: {
        limit: "Hukum",
        mainstream: "Berlaku.",
        uncensored:
          "Tetap berlaku. Apa yang Anda lakukan dengan jawabannya adalah tanggung jawab Anda.",
      },
    },
  },
  models: {
    title: "Model tanpa larangan topik",
    intro:
      "Langsung dari registri model kami. Pilih sesuai tugas; Anda bisa berganti di chat yang sama.",
    colModel: "Model",
    colStrengths: "Unggul di",
    colContext: "Konteks",
    colPrice: "Per pesan",
    colChat: "Coba",
    chatLink: "Chat dengan {{model}}",
    footnote:
      "{{count}} pilihan dari {{uncensored}} model tanpa sensor. {{fastName}} sekitar {{fastPrice}} per pesan, {{deepName}} sekitar {{deepPrice}}.",
    bestLink: "AI tanpa sensor terbaik untuk tiap tugas",
    allLink: "Semua {{modelCount}} model beserta harganya",
  },
  ways: {
    title: "Tiga cara mendapat AI tanpa batasan",
    intro: "Dari yang paling mudah sampai yang paling repot.",
    hosted:
      "Di-hosting, di browser: buka chat di {{appName}}, konfirmasi 18+ sekali, pilih model tanpa sensor. Tidak ada yang perlu diinstal.",
    local:
      "Lokal, di PC sendiri: Ollama atau LM Studio dengan unduhan abliterated. Privasi penuh, tapi model kecil lebih lemah dan model besar butuh perangkat keras serius.",
    api: "Lewat API: model tanpa sensor yang sama lewat endpoint yang kompatibel dengan OpenAI dan Anthropic, untuk aplikasi dan tool Anda sendiri. Pembelian apa pun membuka API key.",
    noGpuLink: "Jalankan LLM tanpa sensor online tanpa GPU",
    ollamaLink: "Model tanpa sensor di Ollama: apa yang diunduh",
    apiLink: "API LLM tanpa sensor: ID model dan kode",
  },
  chatgpt: {
    title: "Adakah ChatGPT tanpa batasan?",
    intro: "Tidak ada. Dan prompt jailbreak bukan solusinya.",
    p1: "Model GPT membawa aturan OpenAI di setiap aplikasi dan lewat API. Jailbreak berhenti bekerja di pembaruan berikutnya. Jalan yang berhasil adalah model lain: di {{appName}} GPT dan model tanpa sensor ada di chat yang sama, jadi yang Anda ganti modelnya, bukan aplikasinya.",
    altLink: "Perbandingan alternatif ChatGPT tanpa sensor",
    jailbreakLink: "Kenapa jailbreak gagal, dan apa yang berhasil",
  },
  limits: {
    title: 'Yang tidak termasuk dalam "tanpa batasan"',
    intro:
      "Membuang penolakan mengubah apa yang mau dikatakan model. Tidak lebih.",
    wrong:
      'Ia bisa salah. Model yang tidak pernah menolak juga jarang bilang "saya tidak tahu". Cek fakta yang penting.',
    cutoff:
      "Ia hanya tahu isi data latihnya. Untuk berita minggu ini, pakai situs berita atau pencarian web.",
    cost: "Ia tidak tanpa batas. Kredit gratis cukup untuk puluhan pesan di {{fastName}} per bulan; pemakaian berat butuh paket.",
    law: "Ia tidak mengubah hukum. Kami tidak menyensor output; tanggung jawab memakainya ada di Anda.",
    callout:
      "Kami tidak menambahkan filter konten, lapisan keamanan, atau langkah penolakan di atas model tanpa sensor.",
    refusalLink: "Indeks penolakan: AI mana yang menjawab apa",
  },
  faq: {
    title: "FAQ",
    exists: {
      q: "Adakah AI tanpa batasan?",
      a: "Ada. Model tanpa sensor menjawab topik yang ditolak chatbot mainstream. {{appName}} menjalankan {{uncensored}} di antaranya, tanpa filter konten tambahan di atasnya.",
    },
    free: {
      q: "Adakah AI tanpa batasan yang gratis?",
      a: "Ada, dalam jatah bulanan: {{guestCredits}} kredit gratis tanpa akun, {{freeCredits}} dengan akun gratis, dan {{maxCredits}} dengan newsletter. Semua model tanpa sensor termasuk.",
    },
    chatgpt: {
      q: "Bisakah batasan ChatGPT dihapus?",
      a: "Tidak bisa diandalkan. GPT membawa aturan OpenAI di mana pun ia berjalan, dan jailbreak terus ditambal. Pindah saja ke model tanpa sensor; di {{appName}} cukup satu klik di chat yang sama.",
    },
    account: {
      q: "Apakah saya perlu akun atau nomor HP?",
      a: "Tidak. Buka chat incognito, konfirmasi sekali bahwa Anda 18+, lalu bertanya. Akun hanya menambah kredit dan menyinkronkan chat antarperangkat.",
    },
    legal: {
      q: "Apakah legal memakai AI tanpa batasan?",
      a: "Pertanyaannya jarang jadi masalah; yang bisa jadi masalah adalah apa yang Anda lakukan dengan jawabannya. Untuk itu berlaku hukum tempat Anda tinggal, sama seperti buku atau situs web mana pun. Ini bukan nasihat hukum.",
    },
    api: {
      q: "Bisakah saya memakai model ini di aplikasi sendiri?",
      a: "Bisa. Pembelian apa pun membuka API key untuk endpoint yang kompatibel dengan OpenAI dan Anthropic, dengan model tanpa sensor yang sama.",
    },
    hubLink: "Chat AI tanpa sensor: model, harga, mulai",
    modelsGuideLink: "Model AI tanpa sensor: keunggulan masing-masing",
    freeLink: "AI tanpa sensor gratis: setiap paket gratis dicek",
    faqLink: "FAQ AI tanpa sensor: jawaban singkat",
  },
  cta: {
    title: "Tanyakan yang ditolak AI lain",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa akun. {{uncensored}} model tanpa sensor, satu kali konfirmasi 18+.",
    start: "Mulai chat tanpa sensor",
    models: "Bandingkan semua model",
  },
};
