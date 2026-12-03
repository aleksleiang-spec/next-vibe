import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 4.7 Flash Heretic Online: Checkpoint-nya | {{appName}}",
    description:
      "GLM 4.7 Flash Heretic online: bobot persis di balik namanya, isi model card-nya, fp8 yang di-host vs GGUF lokal, dan format chat-nya dengan contoh.",
    category: "Panduan Model",
    imageAlt: "GLM 4.7 Flash Heretic: model dasar, bobot Heretic, dan GGUF",
    keywords:
      "glm 4.7 flash heretic, glm-4.7 flash heretic online, glm 4.7 flash uncensored, glm 4.7 flash tanpa sensor, GLM-4.7-Flash-heretic gguf, olafangensan glm heretic, heretic abliteration, glm 4.7 flash chat template, format prompt glm 4.7 flash, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Model",
    readTime: "8 menit baca",
    title: "GLM 4.7 Flash Heretic online. Ketahui checkpoint yang Anda dapat.",
    subtitle:
      "Satu nama, beberapa model berbeda di Hugging Face. Berikut rantai bobot yang persis, apa yang terdokumentasi, beda versi yang di-host dengan file lokal, dan format prompt-nya.",
  },
  intro: {
    lead: "GLM 4.7 Flash Heretic adalah build tanpa sensor (abliterated) dari GLM-4.7-Flash milik Z.ai. Cari namanya di Hugging Face dan Anda akan menemukan daftar panjang repo dengan nama yang sama. Hanya sebagian yang benar-benar model yang dijalankan layanan hosting.",
    p2: "Panduan ini memastikan checkpoint-nya, memisahkan apa yang didokumentasikan card-nya dari apa yang belum pernah diukur siapa pun, dan menunjukkan format chat dengan contoh yang aman. Setiap fakta ditautkan ke sumber primer di akhir halaman.",
  },
  checkpoint: {
    title: "Checkpoint yang persis",
    intro:
      "Tiga repo membentuk rantainya. Tanggal adalah tanggal pembuatan repo di Hugging Face, dicek pada {{checked}}.",
    colStep: "Tahap",
    colRepo: "Repo",
    colCreated: "Dibuat",
    colWhat: "Apa ini",
    base: {
      step: "Dasar",
      what: "Versi asli dari Z.ai. Card-nya menyebut model mixture-of-experts 30B-A3B, lisensi MIT.",
    },
    heretic: {
      step: "Bobot Heretic",
      what: "Versi abliterated, dibuat dengan Heretic v1.1.0. Safetensors BF16.",
    },
    gguf: {
      step: "File GGUF",
      what: "Bobot yang sama dalam format GGUF dari akun yang sama: Q4_K_M sampai BF16.",
    },
    params:
      "Satu detail yang perlu diketahui: Hugging Face menghitung 31,22 miliar parameter untuk repo dasar dan 29,94 miliar untuk repo Heretic. Card-nya tidak menjelaskan selisih itu. Kalau kesamaan persis dengan model dasar penting bagi Anda, tanyakan ke pembuatnya sebelum mengandalkannya.",
    lookalikesTitle: "Nama yang mirip tapi bukan model yang sama",
    lookalikes: {
      sameName:
        "Repo lain bernama GLM-4.7-Flash-heretic di akun berbeda. Namanya sama, parameter abliteration-nya mungkin berbeda. Cek tabel parameter di tiap card.",
      expanded:
        'Varian "Grande" yang tercatat 42B-A3B. Model lain yang lebih besar, dari pembuat berbeda.',
      distill:
        'Model Gemma 3 dan Qwen3-VL dengan "GLM-4.7-Flash-Heretic" di namanya. Model dasarnya sama sekali berbeda, ditandai sebagai distilasi dari GLM 4.7 Flash.',
    },
    callout:
      "Penanda yang bisa diandalkan adalah repo-nya, bukan namanya: Olafangensan/GLM-4.7-Flash-heretic. Penyedia hosting yang menyebut sumbernya akan menunjuk repo itu, kalau tidak berarti yang disajikan model lain.",
  },
  online: {
    title: 'Arti "online" untuk model ini',
    intro:
      "Venice mencantumkan model ini di API model publiknya dan menyebut sumbernya. Dibaca dari API itu pada {{checked}}:",
    veniceId:
      "ID model olafangensan-glm-4.7-flash-heretic, dengan sumber huggingface.co/Olafangensan/GLM-4.7-Flash-heretic. Itulah checkpoint di atas.",
    venicePrecision:
      "Kuantisasi tercatat fp8. Model yang di-host berjalan di floating point 8-bit, bukan BF16 seperti di repo dan bukan Q4_K_M yang biasa dimuat GPU rumahan.",
    veniceContext:
      "Konteks: 200.000 token, dengan maksimal 24.000 token per jawaban.",
    veniceReasoning:
      "Mendukung reasoning, dengan level effort none, low, medium, dan high. Default: low.",
    oursTitle: "Di {{appName}}",
    oursName:
      "Tercatat sebagai {{name}}, ditandai abliterated di katalog kami.",
    oursContext: "Context window di registri kami: {{tokens}} token.",
    oursProviders: "Rute: {{providers}}.",
    oursLegacy:
      "Ditandai legacy: masih berjalan, tetapi sudah tidak termasuk pilihan utama kami.",
    oursLegacySuccessor:
      "Ditandai legacy: masih berjalan, tetapi pilihan utama kami di lini ini sekarang {{successor}}.",
    oursCurrent: "Model aktif di katalog kami.",
    unavailable: "Model ini sedang tidak tersedia di instance {{appName}} ini.",
    modelLink: "{{name}}: konteks, harga per pesan, dan penyedia",
    compareLink: "{{name}} vs {{successor}} berdampingan",
  },
  documented: {
    title: "Yang terdokumentasi, dan yang tidak",
    intro: "Beda klaim yang punya sumber dengan klaim yang tidak.",
    yesTitle: "Terdokumentasi di model card",
    yes: {
      base: "Model dasarnya: zai-org/GLM-4.7-Flash, ditautkan.",
      tool: "Tool dan versinya: Heretic v1.1.0, tool abliteration open source. Repo GitHub-nya sekarang sudah diarsipkan.",
      params:
        "Parameter abliteration, dalam tabel, sehingga hasil run lain bisa dibandingkan.",
      evals:
        "Penolakan: 15 dari 100 prompt uji, dibanding 50 pada versi asli. KL divergence dari versi asli: 0,0039. Keduanya diukur dengan scorer bawaan Heretic, bukan benchmark independen.",
      license: "Lisensinya: MIT, sama dengan model dasar.",
    },
    noTitle: "Tidak terdokumentasi di mana pun yang kami temukan",
    no: {
      benchmarks:
        "Benchmark untuk versi Heretic. Card-nya mengulang card asli GLM-4.7-Flash di bawah bagiannya sendiri, jadi angka AIME, GPQA, dan SWE-bench yang terlihat di sana milik versi asli.",
      creative:
        "Kualitas tulisan. Venice menyebut model ini dioptimalkan untuk kebebasan kreatif. Itu deskripsi penyedia, bukan hasil pengukuran.",
      hosted:
        "Apakah hosting fp8 mengubah jawaban dibanding BF16. Belum ada yang mempublikasikan perbandingan untuk model ini.",
    },
  },
  format: {
    title: "Format prompt, dengan contoh yang aman",
    intro:
      "Secara online, Anda mengirim daftar pesan. Secara lokal, runner Anda mengubah daftar itu menjadi satu string memakai chat template. Input yang sama, dari dua sisi.",
    input: "Berikan tiga judul untuk cerpen tentang seorang penjaga mercusuar.",
    inputLabel: 'Contoh input: "{{input}}"',
    codeMessages: "Yang Anda kirim ke API yang di-host (pesan gaya OpenAI)",
    messagesNote:
      "Penyedia menerapkan template-nya untuk Anda. Anda tidak pernah mengetik token khususnya.",
    codeRendered: "Yang dihasilkan template secara lokal (mode berpikir aktif)",
    codeRenderedNoThink: "Dengan mode berpikir dimatikan",
    prefix:
      "[gMASK]<sop> membuka setiap prompt. Runner menambahkannya dari template, jadi jangan ketik di pesan.",
    roles:
      "<|system|>, <|user|>, dan <|assistant|> menandai giliran bicara. Tanpa baris baru atau token akhir di antaranya.",
    think:
      "Template menutup prompt dengan <think> agar model bernalar dulu, atau dengan </think> untuk melewati reasoning saat mode berpikir dimatikan.",
    same: "chat_template.jinja di repo Heretic identik byte demi byte dengan milik model dasar (masing-masing 3.120 byte), dan metadata GGUF membawa template yang sama. Abliteration tidak mengubah formatnya.",
    noOutput:
      "Kami sengaja tidak menampilkan jawaban model di sini. Tempel input-nya ke model yang di-host atau build lokal Anda dan bandingkan sendiri.",
  },
  choose: {
    title: "Di-host atau lokal: cara memutuskan",
    intro: "Lima pertanyaan yang menentukan.",
    hardware:
      "Hardware: GGUF terkecil di repo, Q4_K_M, berukuran 18,1 GB. Tanpa GPU 24 GB atau Mac dengan unified memory sebesar itu, versi yang di-host adalah jalan yang realistis.",
    context:
      "Konteks: versi yang di-host memberi 200.000 token. Secara lokal, setiap token konteks tambahan memakan memori di luar 18,1 GB tadi.",
    precision:
      "Presisi: versi yang di-host berjalan di fp8, setup lokal yang umum berjalan di 4-bit. Jawaban keduanya bisa berbeda meski bobotnya sama.",
    privacy:
      "Privasi: versi lokal menyimpan semua prompt di mesin Anda. Versi yang di-host mengirim prompt ke penyedia yang menjalankan modelnya.",
    legacy:
      "Kebaruan: sudah ada model GLM abliterated yang lebih baru. Kalau Anda tidak punya alasan khusus untuk checkpoint ini, bandingkan dulu dengan yang terbaru.",
  },
  next: {
    title: "Panduan terkait",
    intro: "Masing-masing menjawab pertanyaan yang berbeda.",
    gguf: "Memilih kuantisasi GGUF dan mengecek model card",
    ollama: "Menjalankan model tanpa sensor di Ollama, langkah demi langkah",
    methods:
      "Abliterated, fine-tune, atau pandangan dunia sendiri: beda model-model tanpa sensor",
    hosted: "Semua model abliterated yang kami host, dengan konteks dan harga",
  },
  faq: {
    title: "FAQ",
    what: {
      q: "Apa itu GLM 4.7 Flash Heretic?",
      a: "Versi abliterated dari GLM-4.7-Flash milik Z.ai, dibuat dengan tool Heretic (v1.1.0) dan dirilis sebagai Olafangensan/GLM-4.7-Flash-heretic. Penolakannya dikurangi, format chat tidak berubah, dan card-nya mencatat KL divergence 0,0039 dari versi asli.",
    },
    online: {
      q: "Di mana saya bisa memakai GLM 4.7 Flash Heretic secara online?",
      a: "Venice mencantumkannya dengan repo itu sebagai sumber, dan {{appName}} menyediakannya di chat setelah konfirmasi usia 18+ satu kali, tanpa unduhan.",
    },
    same: {
      q: "Apakah versi yang di-host sama dengan GGUF yang saya unduh?",
      a: "Checkpoint sama, presisi berbeda. Venice mencantumkan fp8, sedangkan file GGUF berkisar dari Q4_K_M sampai BF16. Siap-siap ada sedikit perbedaan jawaban.",
    },
    format: {
      q: "Chat template apa yang dipakai GLM 4.7 Flash Heretic?",
      a: "Template GLM-4.7-Flash, tanpa perubahan: [gMASK]<sop>, lalu giliran <|system|>, <|user|>, dan <|assistant|>, dengan <think> atau </think> setelah tag assistant terakhir.",
    },
    refusals: {
      q: "Apakah GLM 4.7 Flash Heretic masih menolak sesuatu?",
      a: "Card-nya mencatat 15 penolakan dari 100 prompt uji, diukur dengan scorer bawaan Heretic. Lebih sedikit dari 50 pada versi asli, tetapi bukan nol. Kami tidak mengujinya ulang.",
    },
    successor: {
      q: "Apakah ada model yang lebih baru sebagai pengganti?",
      a: "Di {{appName}}, pilihan utama di lini ini sekarang {{successor}}. Bandingkan keduanya berdampingan sebelum pindah.",
    },
  },
  sources: {
    title: "Sumber",
    intro:
      "Hanya sumber primer. Setiap tautan dibuka dan setiap angka dibaca pada {{checked}}.",
    base: "zai-org/GLM-4.7-Flash: card model dasar, 30B-A3B, MIT",
    heretic:
      "Olafangensan/GLM-4.7-Flash-heretic: card, parameter abliteration, penolakan, KL divergence",
    ggufRepo: "Olafangensan/GLM-4.7-Flash-heretic-GGUF: file dan catatan",
    tool: "Heretic di GitHub: tool abliteration dan scorer-nya",
    venice: "Dokumentasi Venice: daftar model teks",
    veniceApi:
      "API model publik Venice: ID, sumber, fp8, konteks, pengaturan reasoning",
    template: "chat_template.jinja di repo Heretic",
    search: "Hasil pencarian Hugging Face untuk GLM-4.7-Flash-heretic",
  },
  cta: {
    title: "Coba checkpoint yang persis di browser Anda",
    subtitle:
      "Prompt contoh sudah terisi. Konfirmasi usia 18+ satu kali di {{appName}}, tanpa unduhan.",
    start: "Buka chat dengan contohnya",
    successor: "Lihat {{successor}}",
    models: "Bandingkan semua model",
  },
};
