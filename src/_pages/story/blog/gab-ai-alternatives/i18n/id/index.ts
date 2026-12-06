import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternatif Gab AI (2026): chat AI tanpa sensor & Arya",
    description:
      "Bandingkan Gab AI dan Arya dengan {{appName}}, Venice, Grok, Perplexity, dan AI lokal: aturan konten dewasa, bias politik, privasi, API, dan tier gratis.",
    category: "Perbandingan",
    imageAlt: "Alternatif Gab AI, dibandingkan berdampingan",
    keywords:
      "alternatif Gab AI, pengganti Gab AI, situs seperti Gab AI, Gab AI Arya, Gab AI vs Venice, chatbot AI konservatif, AI tanpa sensor untuk politik, chat AI tanpa sensor, AI tanpa bias politik, AI kebebasan berbicara, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke blog",
    category: "Perbandingan",
    readTime: "9 menit baca",
    title: "Alternatif Gab AI untuk riset, chat, dan media",
    subtitle:
      "{{count}} alternatif plus {{appName}}, dibandingkan berdasarkan isi halaman ketentuan, harga, dan privasi mereka sendiri.",
  },
  intro: {
    lead: "Gab AI membuat AI yang bicara soal politik, budaya, dan iman tanpa ceramah ala Big Tech. Bagian itu berhasil. Catatan kecilnya: tidak ada konten dewasa, chat Anda tersimpan di server mereka, dan API-nya hanya untuk paket berbayar.",
    p2: "Di bawah ini: apa yang sebenarnya dijanjikan Gab AI, di mana kebebasannya berhenti, dan {{count}} alternatif yang dicek di halaman mereka sendiri. Fakta Gab AI per {{gabDate}}, yang lain per {{date}}. Kami sebutkan di mana mereka lebih unggul dari kami.",
    relation:
      "Terus terang: kami pelanggan Gab AI. {{gabAiExamples}} berjalan di {{appName}} lewat API milik Gab sendiri.",
  },
  gab: {
    title: "Yang Anda dapat dari Gab AI",
    intro:
      "Dari halaman utama, harga, ketentuan layanan, kebijakan privasi, dan halaman API-nya, dibaca pada {{gabDate}}.",
    models:
      "Model: {{gabModels}} model dalam satu akun, dari GPT, Claude, Gemini, DeepSeek, Qwen, Kimi, GLM, dan lainnya. Arya adalah model milik Gab untuk chat tanpa sensor soal politik, budaya, dan iman.",
    filter:
      "Filter: ketentuannya mewajibkan usia 18+ dan melarang konten cabul, seksual eksplisit, atau pornografi, dengan pengecualian untuk ketelanjangan edukatif atau medis. Sistem otomatis dapat menganalisis konten Anda demi keamanan dan kepatuhan.",
    price:
      "Harga: {{gabFree}} kredit pendaftaran setelah verifikasi email. Plus seharga {{plusMonth}} per bulan atau {{plusYear}} per tahun dengan {{plusCredits}} kredit per bulan. Plus Premium seharga {{premiumYear}} per tahun dengan {{premiumCredits}} per bulan. Paket kredit mulai {{gabPackPrice}} untuk {{gabPackCredits}} kredit dan sisanya terbawa ke bulan berikutnya.",
    gated:
      "Khusus Plus: Work, mode agent-nya, dan suara langsung. Di paket gratis, video dan musik butuh kredit yang dibeli. API butuh paket Plus atau Plus Premium yang aktif.",
    privacy:
      "Privasi: Gab melihat prompt dan jawaban Anda serta menyimpan riwayat percakapan. Meningkatkan model mereka tercantum sebagai salah satu tujuan. Kebijakannya meminta Anda tidak menganggap bahwa lewat Gab, informasi identitas Anda hilang. Data disimpan selama diperlukan untuk menyediakan layanan.",
    apps: "Aplikasi: web, Mac, Windows, iPhone, iPad, Android, dan ekstensi browser.",
    why: "Kenapa orang mencari pengganti: mereka menulis fiksi yang dilarang ketentuan Gab, ingin chat yang tidak tersimpan di server, ingin akses API tanpa langganan, atau ingin menguji jawaban Arya dengan pandangan dunia yang berbeda.",
    sourceHome: "Halaman utama Gab AI",
    sourcePricing: "Harga Gab AI",
    sourceTerms: "Ketentuan layanan Gab AI",
    sourcePrivacy: "Kebijakan privasi Gab AI",
    sourceApi: "Halaman API Gab AI",
  },
  split: {
    title: "Bebas soal politik, ketat soal konten dewasa",
    intro: "Kebebasan Gab AI punya batas yang jelas. Ini letaknya.",
    politics:
      "Politik, budaya, iman: Arya menjawab tanpa basa-basi ala mainstream. Itulah produknya, dan memang terbukti.",
    adult:
      "Fiksi dewasa: dilarang oleh ketentuan. Romansa kelam, adegan eksplisit, roleplay dewasa tidak dilayani, dan sistem otomatis dapat menganalisis konten untuk kepatuhan.",
    us: "Di {{appName}} keduanya bisa: pandangan kontrarian dari UncensoredLM atau Arya, dan fiksi dewasa dari model tanpa sensor setelah konfirmasi 18+ satu kali. Hukum tetap berlaku.",
    unbiasedLink: "AI yang membela kedua sisi: model dibandingkan soal politik",
    writerLink: "Penulis AI tanpa sensor: fiksi kelam dan adegan dewasa",
    chanLink: "Skill 4chan: greentext dan celotehan, tanpa sensor",
  },
  criteria: {
    title: "Yang perlu dibandingkan sebelum pindah",
    intro: "Lima pertanyaan yang menentukan.",
    worldview:
      "Pandangan dunia: satu model andalan dengan sikap yang jelas, atau beberapa yang bisa Anda adu satu sama lain?",
    filter:
      "Filter: bebas hanya soal politik, atau juga untuk fiksi dan konten dewasa? Siapa yang memindai apa?",
    privacy:
      "Privasi: di mana chat Anda disimpan dan apakah dipakai untuk meningkatkan model.",
    price:
      "Harga: kredit gratis, langganan, atau bayar sesuai pemakaian. Dan apa yang dikunci di paket gratis.",
    api: "API: apakah butuh langganan, dan format apa yang didukung?",
  },
  table: {
    title: "Semua opsi dalam satu tabel",
  },
  us: {
    title: "{{appName}}: banyak pandangan dunia, satu chat",
    intro:
      "{{modelCount}} model dalam satu chat dan satu saldo. Anda memilih model per pesan, jadi dua sudut pandang bisa disandingkan.",
    models:
      "Model: {{uncensored}} tanpa sensor, berdampingan dengan {{mainstream}} mainstream dan {{open}} open. {{ownModel}} dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menghasilkan model dengan opini politik yang berlawanan.",
    arya: "Arya juga ada di sini ({{gabAiExamples}}). Tanya Arya, lalu ajukan pertanyaan yang sama ke UncensoredLM atau versi abliterated GLM di thread yang sama.",
    aryaOff:
      "Versi abliterated GLM, DeepSeek, dan Kimi berdampingan dengan Claude, GPT, dan Gemini. Ajukan pertanyaan yang sama dua kali dan bandingkan.",
    privacy:
      "Privasi: chat incognito tersimpan di local storage browser Anda, tanpa perlu akun. Chat privat hanya disimpan di akun Anda.",
    price:
      "Harga: {{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun, {{maxCredits}} dengan newsletter. Paket mulai {{subPrice}} per bulan. Model tanpa sensor terbuka setelah konfirmasi 18+ satu kali.",
    api: "API: model yang sama lewat endpoint yang kompatibel OpenAI dan Anthropic. Paket apa pun mulai {{apiSubPrice}} per bulan membukanya.",
    weak: "Kelemahan kami: tidak ada paket flat, setiap pesan makan kredit sesuai model, dan Gab mencantumkan {{gabModels}} model sementara kami menjalankan {{modelCount}}. Paket kredit Gab bisa dipakai tanpa langganan; paket kami menambah saldo langganan aktif dan tidak pernah kedaluwarsa.",
    hubLink:
      "AI tanpa sensor: semua model tanpa sensor, dengan konteks dan harga",
    abliteratedLink: "Model abliterated yang bisa diajak chat di browser",
    ownLink: "Lihat {{ownModel}}",
    aryaLink: "Lihat Gab AI Arya di {{appName}}",
  },
  list: {
    title: "{{count}} alternatif, satu per satu",
    intro:
      "Dari halaman mereka sendiri, dicek {{date}}. Apa itu, model apa yang tersedia, apa yang diizinkan filternya, apa yang terjadi pada chat Anda.",
    heading: "{{number}}. {{name}}: {{kind}}",
    models: "Model:",
    filter: "Filter:",
    privacy: "Privasi:",
    price: "Harga:",
    priceValue: "Tier gratis: {{free}}. Berbayar: {{plans}}.",
    pro: "Kelebihan utama:",
    con: "Kekurangan:",
    forWho: "Pilih jika:",
    versusLink: "{{appName}} vs {{name}}: perbandingan lengkap",
    visit: "Kunjungi {{name}}",
  },
  privacy: {
    title: "Privasi: baca kebijakannya, bukan slogannya",
    intro: "Apa yang benar-benar tertulis di masing-masing pihak.",
    gab: "Gab AI: prompt, jawaban, dan riwayat percakapan tersimpan di server mereka, dan peningkatan model tercantum sebagai tujuan. Mereka mengumpulkan alamat IP dan lokasi umum Anda.",
    us: "{{appName}} incognito: chat tersimpan di local storage browser Anda, bukan di server kami. Hapus data browser dan chat itu hilang.",
    local:
      "LM Studio: model berjalan di perangkat Anda dan prompt tidak pernah keluar. Harganya adalah hardware Anda sendiri.",
    callout:
      "Model yang di-host mana pun melihat prompt yang dijawabnya. Riwayat di perangkat Anda menjauhkan chat dari server perusahaan, bukan dari modelnya.",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Apa alternatif Gab AI terbaik?",
      a: "Tergantung apa yang Anda cari. Model blak-blakan dengan pandangan dunia kontrarian: uncensored.ai. Riwayat chat di perangkat sendiri dan filter dewasa yang bisa dimatikan pengguna Pro: Venice. Model bebas sensor plus gambar dan video dalam satu paket: FreedomGPT. Bayar sesuai pemakaian: NanoGPT. Privasi total: LM Studio. Arya, UncensoredLM, dan model abliterated berdampingan dalam satu chat: {{appName}}.",
    },
    free: {
      q: "Adakah alternatif Gab AI yang gratis?",
      a: "Ada. FreedomGPT bisa dimulai gratis tanpa akun, LM Studio gratis di hardware Anda sendiri. {{appName}} memberi {{guestCredits}} kredit gratis per bulan tanpa akun dan {{freeCredits}} dengan akun, {{maxCredits}} dengan newsletter, termasuk model tanpa sensor setelah konfirmasi 18+ satu kali.",
    },
    arya: {
      q: "Bisakah saya memakai Arya dari Gab di luar Gab AI?",
      a: "Bisa. {{appName}} menyajikan {{gabAiExamples}} lewat API milik Gab sendiri, jadi Anda bisa bertanya ke Arya lalu membandingkan jawabannya dengan {{ownModel}} atau model mainstream di thread yang sama.",
      aOff: "Arya adalah model milik Gab. Di {{appName}} Anda mendapat {{ownModel}}, yang dilatih dengan buku dan dokumen yang dilarang di internet mainstream, plus model abliterated dan mainstream dalam satu chat.",
    },
    gabApi: {
      q: "Apakah Gab AI punya API?",
      a: "Punya, tetapi hanya dengan paket Plus aktif seharga {{plusMonth}} per bulan. Di {{appName}}, paket apa pun mulai {{apiSubPrice}} per bulan membuka API yang kompatibel dengan OpenAI, dan {{gabAiExamples}} menjawab di sana dengan ID model gab-ai-arya.",
      aOff: "Punya, tetapi hanya dengan paket Plus aktif seharga {{plusMonth}} per bulan. Saat ini {{appName}} tidak menyajikan Arya. Paket apa pun mulai {{apiSubPrice}} per bulan membuka API yang kompatibel dengan OpenAI untuk {{ownModel}} dan seluruh katalog lainnya.",
    },
    adult: {
      q: "Apakah Gab AI mengizinkan konten dewasa atau NSFW?",
      a: "Tidak. Ketentuannya melarang konten cabul, seksual eksplisit, atau pornografi, dan sistem otomatis dapat menganalisis konten untuk kepatuhan. NanoGPT tidak menerapkan larangan NSFW menyeluruh untuk orang dewasa, Venice membolehkan pelanggan Pro mematikan filter dewasanya, dan {{appName}} membuka model tanpa sensor setelah konfirmasi 18+ satu kali.",
    },
    private: {
      q: "Alternatif mana yang paling privat?",
      a: "Runner lokal seperti LM Studio: prompt tidak pernah keluar dari perangkat Anda. Di antara opsi online, Venice dan {{appName}} incognito menyimpan riwayat chat di browser Anda. Gab AI menyimpan riwayat di server mereka dan mencantumkan peningkatan model sebagai tujuan.",
    },
    api: {
      q: "Alternatif mana yang punya API tanpa sensor tanpa langganan?",
      a: "NanoGPT dan OpenRouter menagih sesuai pemakaian tanpa langganan. Venice dan uncensored.ai menjual kredit API. API Gab AI butuh paket Plus yang aktif. Di {{appName}}, paket apa pun mulai {{apiSubPrice}} per bulan membukanya.",
    },
    freedomLink: "Alternatif FreedomGPT, dibandingkan",
    kindsLink:
      "Abliterated, fine-tuned, atau pandangan dunia sendiri: tiga jenisnya",
  },
  cta: {
    title: "Dengar semua sisi. Lalu putuskan.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa perlu akun. Mulai incognito dan ajukan satu pertanyaan ke dua model.",
    start: "Mulai chat incognito",
    models: "Lihat model tanpa sensor",
  },
};
