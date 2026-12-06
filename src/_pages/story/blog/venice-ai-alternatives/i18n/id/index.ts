import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternatif Venice AI: AI Tanpa Sensor Mirip Venice AI",
    description:
      "Alternatif Venice AI dibandingkan dari harga, privasi, filter, dan API: {{appName}}, NanoGPT, LM Studio, FreedomGPT, dan lainnya. Pilih AI tanpa sensor.",
    category: "Perbandingan",
    imageAlt: "Alternatif Venice AI, dibandingkan berdampingan",
    keywords:
      "alternatif Venice AI, Venice AI alternatives, Venice AI alternative, situs seperti Venice AI, alternatif Venice.ai, AI privat tanpa sensor, alternatif chat AI tanpa sensor, Venice AI vs NanoGPT, Venice AI vs FreedomGPT, AI tanpa sensor dengan API, chat AI privat, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Perbandingan",
    readTime: "10 menit baca",
    title: "Alternatif Venice AI: privat, tanpa sensor, dibandingkan",
    subtitle:
      "{{count}} alternatif dan {{appName}}, dibandingkan berdasarkan halaman harga, privasi, dan filter milik mereka sendiri. Dicek {{date}}.",
  },
  intro: {
    answer:
      "Alternatif Venice AI terbaik tergantung alasan Anda pindah. NanoGPT untuk bayar sesuai pakai dan pilihan model yang sangat banyak, LM Studio untuk privasi total di perangkat sendiri, {{appName}} untuk model tanpa sensor, terbuka, dan arus utama dalam satu chat dengan satu saldo. Di bawah, semua {{count}} dibandingkan dari harga, privasi, filter, dan API.",
    lead: "Venice dikenal karena dua janji: privat dan tanpa sensor. Keduanya sebagian besar ditepati. Tapi tier gratisnya hanya 10 prompt teks per hari, filter dewasa butuh Pro, dan API-nya tidak punya endpoint Anthropic native.",
    p2: "Jadi berikut alternatifnya, dicek dari halaman harga, privasi, dan filter mereka sendiri pada {{date}}. Pengungkapan penuh: kami membeli dari Venice. {{appName}} saat ini menjalankan {{veniceModels}} model lewat Venice, {{veniceUncensored}} di antaranya tanpa sensor. Kami juga menyebut di mana Venice unggul.",
  },
  criteria: {
    title: "Yang perlu dibandingkan sebelum pindah",
    intro: "Lima pertanyaan yang menentukan.",
    privacy:
      "Privasi: di mana chat Anda disimpan, dan apakah ada yang melatih model dengannya? Di perangkat, di server, atau dipakai untuk peningkatan model.",
    models:
      "Model: berapa banyak yang tanpa sensor, jenis apa, dan apakah Anda masih bisa menjangkau Claude, GPT, dan Gemini di tempat yang sama?",
    filter:
      "Filter: apa yang diizinkan di tier gratis, apa yang butuh paket berbayar, dan apakah ada verifikasi usia?",
    price:
      "Harga: jatah gratis, langganan, atau bayar sesuai pakai. Dan apa yang terjadi saat Anda mencapai batas.",
    api: "API: bisakah Anda memanggil model yang sama dari kode, dan dalam format apa?",
  },
  table: {
    title: "Semuanya, berdampingan",
  },
  us: {
    title: "{{appName}}: satu chat, semua jenis model",
    intro:
      "{{modelCount}} model dalam satu chat dan satu saldo. Anda memilih tingkat filter per pesan.",
    models:
      "Model: {{uncensored}} tanpa sensor di samping {{mainstream}} arus utama dan {{open}} terbuka. Ganti di tengah chat. {{ownModel}} dilatih dengan buku dan dokumen yang dilarang di internet arus utama, sehingga menghasilkan model dengan pandangan politik yang berlawanan.",
    venice:
      "Venice di dalamnya: {{veniceModels}} model kami berjalan lewat Venice, termasuk {{veniceExamples}}. Model yang sama, satu akun bersama yang lainnya.",
    privacy:
      "Privasi: chat incognito tetap di penyimpanan lokal browser Anda, tanpa perlu akun. Chat privat hanya disimpan di akun Anda.",
    price:
      "Harga: {{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun, {{maxCredits}} dengan newsletter. Paket mulai {{subPrice}} per bulan. Paket kredit menambah saldo paket aktif dan tidak pernah kedaluwarsa.",
    api: "API: model yang sama lewat endpoint yang kompatibel dengan OpenAI dan Anthropic. Paket apa pun mulai {{apiSubPrice}} per bulan membukanya.",
    weak: "Di mana kami lebih lemah: katalog Venice lebih besar, dan untuk model miliknya sendiri Venice lebih murah per token, karena kami menambahkan markup {{markup}}% di atas harga beli kami. Tidak ada bayar per request x402 dan tidak ada lapisan token seperti VVV atau DIEM: API kami butuh akun dan pembelian.",
    directoryLink: "Semua model abliterated, dengan konteks dan harga",
    ownLink: "Lihat {{ownModel}}",
  },
  veniceApi: {
    title: "API Venice, dicek {{veniceDate}}",
    intro: "Apa yang didapat developer sebelum mencari di tempat lain.",
    formats:
      "Format: chat yang kompatibel dengan OpenAI plus endpoint Responses. Tidak ada API Anthropic Messages native: panduan Claude Code miliknya menjalankan proxy penerjemah lokal.",
    payment:
      "Pembayaran: kunci API butuh akun, atau x402 memungkinkan bayar per request dari dompet USDC tanpa akun sama sekali.",
    models:
      "Model sendiri: Venice Uncensored 1.2 dan Venice Role Play Uncensored, fine-tune buatannya sendiri, di samping build abliterated GLM, DeepSeek, Gemma, dan Qwen.",
    terms:
      "Ketentuan: tidak boleh menjual ulang akses dan tidak boleh memakai API untuk keperluan berisiko tinggi.",
    us: "Di {{appName}}, satu kunci melayani OpenAI chat completions, Responses, dan Anthropic Messages. Claude Code terhubung langsung, termasuk ke model Venice.",
    apiLink: "API LLM tanpa sensor: ID model, kode, dan batasan",
  },
  list: {
    title: "{{count}} AI mirip Venice AI, satu per satu",
    intro:
      "Dari halaman mereka sendiri, dicek {{date}}. Apa itu, model apa saja, apa yang diizinkan filternya, apa yang terjadi pada chat Anda.",
    heading: "{{number}}. {{name}}: {{kind}}",
    models: "Model:",
    filter: "Filter:",
    privacy: "Privasi:",
    price: "Harga:",
    priceValue: "Tier gratis: {{free}}. Berbayar: {{plans}}.",
    pro: "Kelebihan:",
    con: "Kekurangan:",
    forWho: "Pilih jika:",
    versusLink: "{{appName}} vs {{name}}: perbandingan lengkap",
    visit: "Kunjungi {{name}}",
  },
  privacy: {
    title: "Privasi: kartu terkuat Venice",
    intro:
      "Kebanyakan orang melirik Venice karena privasi. Begini perbandingannya.",
    us: "Di {{appName}}, chat incognito tersimpan di penyimpanan lokal browser Anda, bukan di server kami. Hapus data browser dan chat-nya hilang.",
    transit:
      "Setiap model yang di-hosting tetap melihat prompt Anda. Venice, NanoGPT, kami: pesan harus sampai ke server yang menjalankan model. Hanya runner lokal yang menyimpannya di perangkat Anda.",
    callout:
      "Riwayat di perangkat menjauhkan chat Anda dari server perusahaan. Tapi tidak menyembunyikannya dari model yang menulis balasan.",
  },
  stay: {
    title: "Kapan Venice tetap pilihan yang tepat",
    intro: "Kadang yang asli memang lebih menguntungkan.",
    crypto:
      "Anda memegang VVV atau DIEM, atau ingin bayar per request API dari dompet USDC tanpa akun. Tidak ada platform lain di daftar ini yang melakukannya dengan cara yang sama.",
    versusLink: "{{appName}} vs Venice: perbandingan langsung lengkap",
  },
  faq: {
    title: "FAQ",
    like: {
      q: "AI apa yang mirip Venice AI?",
      a: "Layanan apa pun yang menjalankan model terbuka tanpa sensor dan menjaga chat Anda tetap privat. NanoGPT dan mode incognito {{appName}} menyimpan riwayat di browser Anda, dan keduanya punya model milik Venice. FreedomGPT bisa dipakai gratis tanpa akun. LM Studio menjalankan jenis model terbuka yang sama di perangkat Anda sendiri.",
    },
    best: {
      q: "Apa alternatif Venice AI terbaik?",
      a: "Tergantung alasan Anda pindah. Bayar sesuai pakai dan daftar model yang sangat banyak: NanoGPT. Privasi total: LM Studio di perangkat Anda sendiri. Satu model blak-blakan dengan cara pandangnya sendiri: uncensored.ai. Model tanpa sensor, terbuka, dan arus utama plus media dalam satu chat dan satu saldo: {{appName}}.",
    },
    free: {
      q: "Apakah ada alternatif Venice AI yang gratis?",
      a: "Ada. Tier gratis Venice sendiri berisi 10 prompt teks dan 15 prompt gambar per hari. FreedomGPT mulai gratis tanpa akun. LM Studio gratis di perangkat Anda sendiri. {{appName}} memberi {{guestCredits}} kredit gratis per bulan tanpa akun dan {{freeCredits}} dengan akun, {{maxCredits}} dengan newsletter, termasuk model tanpa sensor setelah konfirmasi 18+ satu kali.",
    },
    private: {
      q: "Alternatif Venice mana yang paling privat?",
      a: "Runner lokal seperti LM Studio: model berjalan di perangkat Anda dan prompt tidak pernah keluar. Di antara opsi yang di-hosting, NanoGPT dan incognito {{appName}} menyimpan riwayat chat di browser Anda. Model yang di-hosting tetap melihat prompt yang dijawabnya.",
    },
    api: {
      q: "Alternatif mana yang punya API tanpa sensor?",
      a: "NanoGPT, uncensored.ai, Gab AI, OpenRouter, dan {{appName}} semuanya menawarkan API yang kompatibel dengan OpenAI. Untuk bobot abliterated khusus lewat API, OpenUncensored dan NEAR AI Cloud menjualnya dengan harga penyedia. Cakupannya sangat berbeda: OpenRouter tidak punya model abliterated, NanoGPT punya puluhan. Di {{appName}} paket apa pun mulai {{apiSubPrice}} per bulan membuka API.",
    },
    same: {
      q: "Bisakah saya memakai model Venice di tempat lain?",
      a: "Sebagian. {{appName}} menjalankan {{veniceModels}} model lewat Venice, termasuk {{veniceExamples}}, di chat yang sama dengan Claude, GPT, dan lainnya. OpenRouter, NanoGPT, dan OpenUncensored juga mencantumkan Venice Uncensored.",
    },
    account: {
      q: "Apakah saya perlu akun untuk mencobanya?",
      a: "Tidak di {{appName}}: chat incognito berjalan tanpa akun. Akun gratis menyimpan chat di semua perangkat dan menaikkan jatah gratis menjadi {{freeCredits}} kredit per bulan.",
    },
    noGpuLink: "Jalankan LLM tanpa sensor online, tanpa GPU",
    apiLink: "API LLM tanpa sensor: ID model, kode, dan batasan",
    openRouterLink: "Alternatif OpenRouter tanpa sensor, dibandingkan",
  },
  cta: {
    title: "Privat saat Anda mau. Tanpa sensor saat Anda butuh.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa akun. Mulai incognito dan pilih model apa pun.",
    start: "Mulai chat incognito",
    models: "Bandingkan semua model",
  },
};
