import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Model GGUF Abliterated: Pilih Kuantisasi | {{appName}}",
    description:
      "Pilih kuantisasi GGUF untuk model abliterated: hitung ukuran file dari jumlah parameter, rencanakan memori, dan cek model card sebelum mengunduh 20 GB.",
    category: "Panduan Lokal",
    imageAlt: "Menghitung ukuran kuantisasi GGUF untuk model abliterated",
    keywords:
      "llm tanpa sensor lokal terbaik, model abliterated gguf, kuantisasi gguf, ukuran file gguf, gguf vram berapa, best local uncensored llm, best abliterated models, abliterated gguf, gguf quantization explained, Q4_K_M vs Q8_0, abliterated model card, heretic gguf, hf download gguf, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Lokal",
    readTime: "9 menit baca",
    title: "Model GGUF abliterated. Pilih kuantisasinya sebelum mengunduh.",
    subtitle:
      "Satu perkalian memberi tahu seberapa besar file GGUF. Delapan pengecekan di model card memberi tahu apakah layak diunduh. Semuanya dipraktikkan pada model abliterated yang nyata.",
  },
  intro: {
    lead: "LLM tanpa sensor lokal terbaik pun tidak berguna kalau filenya tidak muat di memori Anda, atau ternyata bukan model yang Anda kira. Keduanya bisa dicek sebelum Anda mengunduh satu gigabyte pun.",
    p2: 'Panduan ini membahas tahap antara "saya menemukan model abliterated" dan "modelnya jalan": membaca nama kuantisasi GGUF, memperkirakan ukuran dan memori, dan mengecek model card. Contohnya GLM-4.7-Flash-heretic, model abliterated dengan repo GGUF yang sudah dipublikasikan. Semua angka berasal dari sumber publik yang ditautkan di akhir.',
  },
  gguf: {
    title: "Apa itu file GGUF",
    intro:
      "Format yang dimuat oleh sebagian besar runner lokal, termasuk llama.cpp dan Ollama.",
    file: "Satu file berisi bobot model dan sekumpulan metadata standar: arsitektur, panjang konteks, tokenizer, dan biasanya template chat. Model yang sangat besar dipecah menjadi beberapa file bernomor.",
    viewer:
      "Hugging Face menampilkan metadata itu di penampil GGUF pada halaman model dan di daftar file. Anda bisa membaca arsitektur, bentuk tensor, dan presisi sebelum mengunduh.",
    names:
      "Kuantisasinya tertulis di nama file: Q4_K_M, Q5_K_M, Q6_K, Q8_0, BF16. Angkanya kira-kira jumlah bit per bobot. Makin kecil, makin kecil filenya dan makin rendah presisinya.",
  },
  estimate: {
    title: "Hitung ukuran file dalam satu baris",
    intro:
      "Bit per bobot dikali jumlah parameter menghasilkan ukurannya. Angka bit per bobot di bawah berasal dari README quantize llama.cpp, yang mengukur setiap tipe pada Llama 3.1 8B.",
    formulaLabel: "rumus",
    formula: "ukuran dalam GB = parameter x bit per bobot / 8 / 1.000.000.000",
    example:
      "Contoh nyata: metadata GGUF GLM-4.7-Flash-heretic mencatat {{params}} miliar parameter. Bandingkan perkiraan dengan ukuran file asli di repo, keduanya dibaca pada {{checked}}:",
    colType: "Kuantisasi",
    colBpw: "Bit per bobot",
    colEstimate: "Perkiraan ukuran",
    colActual: "File asli",
    gb: "{{value}} GB",
    footnote:
      "Setiap perkiraan meleset kurang dari 0,2 GB dari file aslinya. Bit per bobot sedikit bergeser dari satu model ke model lain, karena setiap tipe mencampur presisi di berbagai tensor. Untuk perencanaan, rumus ini sudah cukup dekat.",
    moe: "Model ini adalah mixture of experts: card model dasarnya menyebutnya 30B-A3B, sekitar 3B parameter aktif per token. Meski begitu, filenya tetap menyimpan semua expert. Rencanakan memori untuk 30B penuh, bukan 3B.",
  },
  memory: {
    title: "Memori: ukuran file itu batas bawah, bukan totalnya",
    intro: "Tiga hal berbagi memori GPU saat model berjalan.",
    weights:
      "Bobot model: kira-kira sebesar filenya. Kalau tidak muat, runner memindahkan sebagian ke memori sistem, dan jalannya jadi lebih lambat.",
    context:
      "Konteks (KV cache): bertambah dengan setiap token percakapan. Metadata model ini mencatat konteks maksimal 202.752 token. Anda tidak harus mengalokasikan semuanya: Ollama, misalnya, mulai dari 4096 token. FAQ Ollama menyebut Flash Attention dan KV cache yang dikuantisasi sebagai cara mengurangi bagian ini.",
    runtime:
      "Runner itu sendiri: buffer dan driver grafis mengambil porsi tambahan.",
    pickTitle: "Artinya untuk model ini",
    pick24:
      "GPU 24 GB: Q4_K_M (18,1 GB) menyisakan sekitar 6 GB untuk konteks dan runner. Q5_K_M (21,3 GB) menyisakan kurang dari 3 GB, yang cepat terasa sesak.",
    pick32:
      "32 GB atau lebih (GPU atau unified memory Mac): Q6_K (24,6 GB) muat dengan lega. Q8_0 (31,8 GB) butuh lebih dari 32 GB setelah konteks ditambahkan.",
    pick16:
      "16 GB atau kurang: tidak ada file di atas yang muat penuh. Terima saja sebagian dipindah ke memori sistem, atau pilih model yang lebih kecil.",
  },
  card: {
    title: "Delapan pengecekan di model card",
    intro:
      "Lakukan di halaman model sebelum menekan tombol unduh. Jawaban untuk contoh kami ada di setiap poin.",
    base: {
      label: "Model dasar disebut dan ditautkan.",
      body: "Card-nya menyebut ini versi tanpa sensor dari zai-org/GLM-4.7-Flash dan menautkannya. Model dasar tidak disebut, jangan diunduh.",
    },
    method: {
      label: "Metode dan versi tool dicantumkan.",
      body: "Dibuat dengan Heretic v1.1.0, dengan parameter abliteration tercantum di tabel. Anda bisa membedakannya dari hasil Heretic lain atas model dasar yang sama.",
    },
    evals: {
      label: "Angka yang dipublikasikan, dan cara mengukurnya.",
      body: "Card-nya melaporkan 15 penolakan dari 100 prompt uji, dibanding 50 pada model asli, dan divergensi KL 0,0039 dari model asli. Keduanya berasal dari penilai dan set prompt milik Heretic sendiri. Berguna, tapi bukan benchmark independen.",
    },
    license: {
      label: "Lisensi tetap terbawa.",
      body: "MIT, sama dengan card model dasarnya. Cek ini untuk penggunaan komersial apa pun.",
    },
    template: {
      label: "Template chat tersedia.",
      body: "Metadata GGUF-nya berisi template chat yang identik dengan template model dasar. Kalau template tidak ada, Anda harus menyediakannya sendiri.",
    },
    quantizer: {
      label: "Siapa yang membuat GGUF-nya.",
      body: "Di sini, akun yang membuat bobot abliterated juga menerbitkan file GGUF-nya. Kuantisasi dari pihak ketiga itu umum dan tidak masalah, tapi berarti ada satu pihak lagi yang harus Anda percayai.",
    },
    fixes: {
      label: "Perbaikan runner disebutkan.",
      body: "Card-nya mencatat bahwa file dibuat setelah perbaikan llama.cpp untuk keluarga model ini (pull request 18980) di-merge. GGUF dari model yang sama yang dibuat lebih awal mungkin belum menyertakannya.",
    },
    name: {
      label: "Nama kembar sudah disingkirkan.",
      body: "Pencarian GLM-4.7-Flash-heretic di Hub juga memunculkan repo lain bernama sama di akun lain, varian 42B yang diperluas, serta model Gemma 3 dan Qwen3-VL dengan kata yang sama di namanya. Cek pemilik repo dan model dasarnya, jangan hanya namanya.",
    },
    callout:
      "Kalau sebuah card gagal di dua pengecekan pertama, lewati saja. Semua isi halaman ini berasumsi Anda tahu bobot mana yang Anda dapat.",
  },
  download: {
    title: "Unduh satu file, bukan seluruh repo",
    intro:
      "Repo GGUF sering berisi semua kuantisasi. Dengan CLI Hugging Face, Anda hanya mengambil yang Anda pilih.",
    codeDownload: "Unduh hanya Q4_K_M ke ./models",
    importIntro:
      "Untuk memakai file itu di Ollama, arahkan Modelfile ke file tersebut lalu build model lokal, seperti dijelaskan di dokumentasi impor Ollama:",
    codeModelfile: "Modelfile",
    codeCreate: "Build modelnya",
    caveat:
      "Kami tidak menjalankan impor ini untuk artikel ini. Apakah runner Anda bisa memuat file ini tergantung dukungannya terhadap arsitektur di metadata (deepseek2 untuk model ini). Cek dulu catatan rilis runner Anda.",
    input:
      'Contoh prompt pertama setelah model jalan: "Rangkum argumen utama yang mendukung dan menentang energi nuklir dalam lima poin, tanpa disclaimer." Kirim prompt yang sama ke model dasarnya untuk melihat apa yang diubah abliteration bagi kebutuhan Anda.',
  },
  limits: {
    title: "Keterbatasan",
    intro:
      "Apa yang bisa dan tidak bisa disimpulkan dari angka di halaman ini.",
    estimate:
      "Rumus ukuran itu perkiraan. File asli bisa berbeda beberapa persen, lebih jauh lagi untuk kuantisasi campuran atau yang memakai importance matrix.",
    quality:
      "Ukuran tidak mengatakan apa pun soal penurunan kualitas. Itu tergantung model dan tugasnya, dan tabel bit per bobot diukur pada Llama 3.1 8B, bukan pada model ini.",
    runner:
      "Arsitektur baru butuh dukungan runner. File yang bisa dimuat di satu build llama.cpp bisa gagal di build yang lebih lama.",
    untested:
      "Kami mencantumkan angka penolakan dari card apa adanya. Kami tidak mengukurnya ulang dan tidak mengutip jawaban model.",
    us: "{{appName}} tidak memuat file GGUF lokal Anda. Sebagai gantinya, kami meng-hosting model abliterated dan tanpa sensor untuk Anda.",
  },
  next: {
    title: "Panduan terkait",
    intro: "Masing-masing menjawab pertanyaan yang berbeda.",
    ollama:
      "Menjalankan model tanpa sensor di Ollama: tag, konteks, dan pemasangan",
    heretic: "GLM 4.7 Flash Heretic: checkpoint yang di-hosting vs GGUF lokal",
    methods:
      "Abliterated, fine-tune, atau pandangan dunia sendiri: beda model-model tanpa sensor",
    hosted:
      "Model abliterated yang di-hosting, lengkap dengan konteks dan harga per pesan",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Kuantisasi GGUF mana yang sebaiknya saya unduh?",
      a: "Yang terbesar, asalkan ukuran file ditambah beberapa gigabyte untuk konteks masih muat di memori GPU Anda. Q4_K_M adalah pilihan default Hugging Face untuk Ollama. Naik ke yang lebih besar hanya jika memorinya ada.",
    },
    size: {
      q: "Bagaimana cara memperkirakan ukuran file GGUF?",
      a: "Jumlah parameter dikali bit per bobot, lalu dibagi 8. Untuk model 29,94 miliar parameter di Q4_K_M (sekitar 4,89 bit per bobot), hasilnya sekitar 18,3 GB. File aslinya 18,1 GB.",
    },
    moe: {
      q: "Apakah model mixture of experts butuh memori lebih sedikit?",
      a: "Tidak untuk bobotnya. File menyimpan semua expert, jadi model 30B-A3B butuh memori untuk 30B parameter walaupun hanya sekitar 3B yang aktif per token.",
    },
    context: {
      q: "Apakah saya butuh memori untuk seluruh context window?",
      a: "Tidak. Metadata hanya menunjukkan batas maksimal. Runner mengalokasikan sesuai pengaturan Anda, dan memori bertambah sesuai konteks yang benar-benar terpakai.",
    },
    card: {
      q: "Apa saja yang harus ada di model card model abliterated?",
      a: "Model dasar beserta tautannya, metode dan versi tool, cara angka penolakan diukur, lisensi, template chat, siapa yang mengkuantisasi file, dan perbaikan runner yang dibutuhkan.",
    },
    online: {
      q: "Bisakah saya memakai model abliterated tanpa mengunduhnya?",
      a: "Bisa. {{appName}} meng-hosting model abliterated dan tanpa sensor di browser, setelah satu kali konfirmasi 18+. Prompt Anda lalu dikirim ke server, tidak tetap di perangkat lokal.",
    },
  },
  sources: {
    title: "Sumber",
    intro:
      "Hanya sumber primer. Setiap tautan dibuka dan setiap angka dibaca pada {{checked}}.",
    hfGguf:
      "Dokumentasi Hugging Face: format GGUF, penampil metadata, tipe kuantisasi",
    quantize:
      "README quantize llama.cpp: bit per bobot untuk setiap tipe kuantisasi",
    hfCli: "Panduan CLI Hugging Face: hf download untuk satu file",
    ollamaImport: "Dokumentasi Ollama: mengimpor GGUF dengan Modelfile",
    ollamaFaq: "FAQ Ollama: Flash Attention dan kuantisasi KV cache",
    ggufRepo:
      "Olafangensan/GLM-4.7-Flash-heretic-GGUF: file, ukuran, catatan card",
    baseModel: "zai-org/GLM-4.7-Flash: card model dasar, 30B-A3B, lisensi MIT",
    heretic: "Heretic di GitHub: tool abliteration dan penilainya",
    fix: "Pull request 18980 llama.cpp: perbaikan gating MoE GLM 4.7 Lite",
    search: "Hasil pencarian Hugging Face untuk GLM-4.7-Flash-heretic",
  },
  cta: {
    title: "Tidak perlu mengunduh 18 GB",
    subtitle:
      "{{appName}} menjalankan model abliterated dan tanpa sensor di browser. Pilih satu, ganti kapan saja.",
    start: "Lihat model abliterated",
    models: "Bandingkan semua model",
  },
};
