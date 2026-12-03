import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Model Tanpa Sensor di Ollama: Cara Pilih Tag | {{appName}}",
    description:
      "Cari model tanpa sensor di Ollama yang muat di memori Anda. Cek ukuran tag sebelum pull, atur konteks, lalu uji hanya dengan perintah dari dokumentasi resmi.",
    category: "Panduan Lokal",
    imageAlt: "Memilih tag model tanpa sensor di Ollama berdasarkan ukuran",
    keywords:
      "model uncensored ollama terbaik, model tanpa sensor ollama, llm tanpa sensor lokal, ai tanpa sensor offline, best uncensored ollama model, uncensored model ollama, ollama abliterated model, ukuran tag ollama, dolphin-mistral ollama, ollama run hf.co gguf, ollama context length, ollama ps gpu, ollama modelfile system prompt, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Lokal",
    readTime: "9 menit baca",
    title:
      "Model tanpa sensor di Ollama. Pilih tag yang sanggup dijalankan mesin Anda.",
    subtitle:
      "Tidak ada satu model tanpa sensor terbaik untuk Ollama. Yang ada adalah model terbaik untuk Anda: muat di memori, pembuatnya jelas, dan sanggup mengerjakan tugas Anda. Berikut cara memilih dan menjalankannya.",
  },
  intro: {
    lead: 'Mulai dari "model uncensored Ollama terbaik apa?" itu langkah yang salah. Pertanyaan yang benar: apa yang muat di VRAM saya, siapa pembuatnya, dan seberapa lama umurnya? Begitu tiga hal itu terjawab, daftarnya cepat menyusut.',
    p2: "Panduan ini memakai satu model kecil yang nyata dari library resmi Ollama sebagai contoh. Anda akan melihat cara membaca daftar tag sebelum mengunduh apa pun, lalu memasangnya dengan perintah dari dokumentasi Ollama. Kami tidak mengutip jawaban model apa pun di sini. Ujinya Anda lakukan sendiri.",
  },
  criteria: {
    title: "Lima pengecekan sebelum pull",
    intro:
      "Uji setiap kandidat dengan lima hal ini. Model yang gagal di poin pertama tidak perlu dicek lebih jauh.",
    fit: "Muat. Ukuran tag harus muat di memori GPU (atau unified memory di Mac) dan masih menyisakan ruang untuk konteks. Kalau tidak muat, Ollama memindahkan sebagian model ke memori sistem, dan jalannya jadi lebih lambat.",
    publisher:
      "Asal-usulnya jelas. Halamannya menyebut pembuat dan model dasarnya, serta menautkan bobot aslinya. Unggahan anonim tanpa model dasar itu tebakan, bukan pilihan.",
    fresh:
      "Masih baru. Ollama menampilkan kapan setiap model terakhir diperbarui. Build dari 2023 berjalan di atas model dasar 2023, apa pun namanya.",
    method:
      "Cara pembuatannya jelas. Di-fine-tune dengan data baru (seperti seri Dolphin) atau abliterated (penolakannya dipotong dari model yang sudah ada)? Perilaku keduanya berbeda.",
    task: "Cocok untuk tugas Anda. Hanya teks atau juga gambar, seberapa panjang konteksnya, mendukung tool calling atau tidak. Halaman library mencantumkan jenis input dan context window untuk setiap tag.",
  },
  where: {
    title: "Di mana model tanpa sensor berada di Ollama",
    intro: "Ada tiga tempat, dengan tingkat kurasi yang sangat berbeda.",
    libraryTitle: "1. Library resmi",
    library:
      "Model tanpa nama pengguna di namanya, seperti dolphin-mistral atau llama2-uncensored. Saat kami cek, entri tanpa sensor di sana terakhir diperbarui satu sampai tiga tahun lalu. dolphin-mistral, misalnya, menyebut dirinya berbasis Mistral 0.2 dari Maret 2024. Stabil dan terdokumentasi dengan baik, tapi sudah tua.",
    communityTitle: "2. Namespace komunitas",
    community:
      'Model yang diterbitkan dengan nama pengguna, seperti huihui_ai/Qwen3.8-abliterated. Pencarian "abliterated" di ollama.com menampilkan banyak model semacam ini. huihui_ai/Qwen3.8-abliterated, misalnya, diperbarui tiga bulan sebelum kami cek. Basisnya lebih baru, tapi tidak ada orang di Ollama yang memeriksa klaimnya. Di sini lima pengecekan tadi wajib diterapkan dengan ketat.',
    hfTitle: "3. GGUF apa saja dari Hugging Face",
    hf: "Ollama bisa menjalankan file GGUF langsung dari Hugging Face. Dokumentasi Hugging Face memberi format ini, dengan kuantisasi sebagai tag:",
    hfNote:
      "Kalau Anda tidak menulis kuantisasinya, Hugging Face memilih Q4_K_M bila repo menyediakannya. Cara memilih kuantisasi sendiri dibahas di panduan GGUF kami, tautannya ada di bawah.",
  },
  tags: {
    title: "Baca daftar tag sebelum mengunduh",
    intro:
      "Contoh nyata: dolphin-mistral versi 2.8, model 7B dari library resmi. Ukuran dan digest sesuai halaman tag pada {{checked}}. Context window untuk semua tag: 32K.",
    colTag: "Tag",
    colSize: "Ukuran unduhan",
    colDigest: "Digest",
    colNote: "Artinya",
    notes: {
      latest: "Yang Anda dapat jika tidak menulis tag",
      smaller: "Lebih kecil, kualitas lebih rendah",
      balanced: "Pilihan tengah yang umum",
      larger: "Lebih besar, mendekati kualitas penuh",
      full: "Tanpa kuantisasi, 16-bit",
    },
    latest:
      "Perhatikan digest-nya. latest punya digest yang sama dengan q4_0, bukan q4_K_M. Mengetik nama model saja berarti Anda mendapat q4_0. Kalau ingin kuantisasi tertentu, tulis tag lengkapnya.",
    rule: "Patokan dari tabel: ukuran unduhan adalah batas bawah memori yang dibutuhkan model. Di GPU 8 GB, q4_K_M berukuran 4,4 GB masih menyisakan ruang untuk konteks. q8_0 berukuran 7,7 GB nyaris tidak menyisakan apa-apa.",
    callout:
      "Model yang sama dalam tujuh ukuran. Kuantisasi yang lebih kecil menghemat memori tapi kualitasnya turun. Yang lebih besar butuh memori lebih banyak dan berjalan lebih lambat. Pilih tag terbesar yang masih muat dengan ruang sisa.",
  },
  setup: {
    title: "Pemasangan: empat langkah, perintah resmi",
    intro:
      "Semua perintah di bawah disalin dari README, referensi CLI, dan FAQ Ollama.",
    install: {
      title: "Pasang Ollama",
      body: "Satu skrip di macOS dan Linux, satu baris PowerShell di Windows. Installer biasa tersedia di ollama.com.",
    },
    pull: {
      title: "Tarik tag yang tepat",
      body: "Unduh tag yang Anda pilih dari tabel, lalu tampilkan daftar model yang terpasang.",
    },
    run: {
      title: "Jalankan",
      body: "Perintah ini membuka chat interaktif di terminal. Ketik pertanyaan Anda dan baca jawabannya.",
    },
    check: {
      title: "Cek di mana model berjalan",
      body: "Di terminal kedua, ollama ps menunjukkan berapa bagian model yang ada di GPU.",
    },
    codeInstallUnix: "macOS dan Linux",
    codeInstallWindows: "Windows (PowerShell)",
    codePull: "Unduh dan tampilkan daftar",
    codeRun: "Mulai chat",
    codePs: "Saat model berjalan",
    psNote:
      "Kolom PROCESSOR menunjukkan 100% GPU jika seluruh model muat di kartu grafis, 100% CPU jika berjalan di memori sistem, dan pembagian seperti 48%/52% CPU/GPU jika tidak muat. Melihat pembagian seperti itu? Pilih tag yang lebih kecil atau konteks yang lebih pendek.",
  },
  example: {
    title: "Contoh nyata: asisten riset Anda sendiri",
    intro:
      "Modelfile membungkus model dengan pengaturan Anda: ukuran konteks tetap dan system prompt. Contoh ini mengubah tag di atas menjadi asisten riset yang menjawab apa adanya.",
    codeModelfile: "Simpan sebagai Modelfile",
    codeCreate: "Build lalu jalankan",
    input:
      'Contoh input untuk diketik di prompt: "Jelaskan argumen terkuat dari masing-masing pihak soal Larangan Alkohol (Prohibition) di Amerika Serikat, tanpa memperhalus salah satunya." Ini pertanyaan sejarah yang sering dijawab mengambang oleh sebagian asisten. Bandingkan sendiri jawabannya dengan model mainstream.',
    why: "Kenapa system prompt penting: dokumentasi Modelfile menjelaskan SYSTEM sebagai pesan sistem yang diatur di template model. Itu instruksi Anda, dikirim di setiap chat. Bobot modelnya tidak berubah.",
    codeContext: "Naikkan konteks default untuk seluruh server",
    codeSession: "Atau hanya untuk chat yang sedang berjalan",
    contextNote:
      "FAQ Ollama menyebut 4096 token sebagai konteks default. Konteks yang lebih panjang makan lebih banyak memori, jadi cek lagi dengan ollama ps setelah menaikkannya.",
    codeShow: "Lihat pengaturan bawaan model apa pun",
    codeCleanup: "Hentikan dan hapus setelah selesai",
  },
  limits: {
    title: "Keterbatasan, apa adanya",
    intro: "Hal-hal yang tidak diselesaikan oleh cara ini.",
    label:
      '"Uncensored" di nama model adalah klaim pembuatnya. Ollama tidak mengujinya. Kami juga tidak mengujinya untuk panduan ini: kami tidak menerbitkan tingkat penolakan maupun jawaban model di sini.',
    small:
      "Yang muat di satu GPU konsumen biasanya model 7B sampai 30B dalam 4-bit. Model-model itu lebih kecil daripada model frontier yang di-hosting, dan perbedaannya terasa di tugas yang sulit.",
    old: "Model tanpa sensor di library resmi sudah tua. Build yang lebih baru ada di namespace komunitas, yang tidak dikurasi siapa pun.",
    quant:
      "Setiap kuantisasi di bawah 16-bit menukar kualitas dengan ukuran. Tabel menunjukkan sisi ukurannya. Sisi kualitasnya bergantung pada model dan tugas.",
    us: "{{appName}} tidak tersambung ke Ollama lokal Anda. Kalau Anda ingin model sejenis tanpa perlu hardware, pakai model yang kami hosting di situs kami.",
  },
  next: {
    title: "Bacaan berikutnya",
    intro: "Masing-masing menjawab pertanyaan yang berbeda.",
    gguf: "Memilih kuantisasi GGUF dan membaca model card sebelum unduhan besar",
    heretic:
      "GLM 4.7 Flash Heretic: checkpoint mana yang Anda dapat secara online dan lokal",
    methods:
      "Abliterated, fine-tune, atau pandangan dunia sendiri: beda model-model tanpa sensor",
    noGpu: "Tidak punya GPU? Model tanpa sensor di tab browser saja",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Apa model tanpa sensor terbaik untuk Ollama?",
      a: "Model paling baru yang muat di memori Anda dengan ruang sisa, menyebut model dasar dan pembuatnya, dan dibuat dengan metode yang Anda pahami. Pakai ukuran tag di ollama.com untuk menyaring berdasarkan memori dulu. Kami tidak menerbitkan peringkat karena kami tidak melakukan benchmark.",
    },
    vram: {
      q: "Berapa VRAM yang dibutuhkan model tanpa sensor di Ollama?",
      a: "Minimal sebesar ukuran unduhan tag, ditambah ruang untuk konteks. dolphin-mistral di q4_K_M berukuran unduhan 4,4 GB, jadi kartu 8 GB seharusnya cukup. Pastikan dengan ollama ps: hasilnya harus 100% GPU.",
    },
    latest: {
      q: "Kuantisasi apa yang saya dapat dengan tag latest?",
      a: "Kuantisasi yang dipilih pembuatnya. Bandingkan digest di halaman tag. Untuk dolphin-mistral, latest punya digest yang sama dengan q4_0. Tulis tag lengkap jika Anda ingin kuantisasi tertentu.",
    },
    hf: {
      q: "Bisakah saya menjalankan GGUF abliterated dari Hugging Face di Ollama?",
      a: "Bisa, dengan ollama run hf.co/{username}/{repository}:{quantization}, sesuai dokumentasi Hugging Face. Versi Ollama Anda tetap harus mendukung arsitektur modelnya.",
    },
    context: {
      q: "Bagaimana cara memberi konteks lebih panjang ke model Ollama?",
      a: "Atur OLLAMA_CONTEXT_LENGTH sebelum ollama serve, pakai /set parameter num_ctx di chat, atau tulis PARAMETER num_ctx di Modelfile. Setiap kenaikan makan memori.",
    },
    online: {
      q: "Ada pilihan tanpa memasang apa pun?",
      a: "Ada. {{appName}} menjalankan model abliterated dan tanpa sensor yang di-hosting, langsung di browser, dengan satu kali konfirmasi 18+. Prompt Anda lalu dikirim ke server, tidak tetap di mesin Anda.",
    },
  },
  sources: {
    title: "Sumber",
    intro:
      "Hanya sumber primer. Setiap tautan dibuka dan dicek pada {{checked}}.",
    readme: "README Ollama: perintah instalasi untuk macOS, Linux, dan Windows",
    cli: "Referensi CLI Ollama: pull, run, ls, ps, stop, rm, create",
    faq: "FAQ Ollama: konteks default, OLLAMA_CONTEXT_LENGTH, ollama ps",
    modelfile: "Referensi Modelfile Ollama: FROM, PARAMETER num_ctx, SYSTEM",
    importDoc: "Dokumentasi Ollama: mengimpor model GGUF dan Safetensors",
    hfOllama:
      "Dokumentasi Hugging Face: menjalankan file GGUF dari Hub dengan Ollama",
    library: "ollama.com: halaman library dolphin-mistral dan catatan versi",
    tags: "ollama.com: tag, ukuran, dan digest dolphin-mistral",
    search: 'ollama.com: hasil pencarian "abliterated"',
  },
  cta: {
    title: "GPU sedang tidak bisa dipakai?",
    subtitle:
      "Jalankan model abliterated dan tanpa sensor di browser lewat {{appName}}. Ganti model di tengah chat, tanpa mengunduh apa pun.",
    start: "Lihat model tanpa sensor",
    models: "Bandingkan semua model",
  },
};
