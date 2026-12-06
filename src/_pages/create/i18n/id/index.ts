import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    category: "Generasi AI",
    imageAlt: "{{appName}} {{title}}",
  },
  studio: "Media Studio",
  navName: "Studio",
  hub: {
    metaTitle: "Media Studio AI tanpa sensor: gambar, video, suara, musik",
    metaDescription:
      "Buat gambar, klip video, musik, efek suara, sulih suara, dan transkrip AI di satu studio. Bandingkan model tanpa sensor dan mainstream, bayar per hasil, tanpa ikatan.",
    keywords:
      "media studio AI, generator gambar AI tanpa sensor, generator video AI, generator musik AI, teks ke suara, suara ke teks",
    title: "Media Studio",
    subtitle:
      "{{count}} alat. Semua model besar, termasuk yang tanpa sensor. Bayar per hasil, semua buatan Anda tetap milik Anda.",
    from: "Mulai {{price}}",
    free: "Gratis",
    models: "{{count}} model",
    voices: "{{count}} suara",
    open: "Buka",
  },
  asyncProgress:
    "Sedang berjalan. Video, musik, dan efek suara biasanya butuh satu sampai tiga menit. Progresnya juga tampil di riwayat Anda.",
  ooc: {
    title: "Kredit gratis tidak cukup",
    need: "Proses ini butuh {{amount}} kredit.",
    description:
      "Akun gratis dapat {{signedIn}} kredit per bulan, {{max}} dengan newsletter. Buat akun, lalu Anda kembali ke sini dengan pengaturan tetap tersimpan.",
    signUp: "Buat akun gratis",
    defaults: "Coba pengaturan lebih murah",
    haveAccount: "Sudah punya akun?",
    logIn: "Masuk",
  },
  moreOptions: "Opsi lainnya",
  modelDefault: "Otomatis",
  model: "Model",
  voice: "Suara",
  estimate: "Perkiraan biaya",
  credits: "{{amount}} kredit",
  failed: "Generasi gagal",
  historyError: "Riwayat Studio tidak bisa dibuka. Silakan coba lagi.",
  unavailable: "Saat ini belum ada model yang tersedia untuk generator ini.",
  file: "File audio",
  language: "Bahasa rekaman",
  languageAuto: "Deteksi otomatis",
  needsImage: "Perlu gambar input",
  commercialUse: {
    compare: "Semua model menurut lisensi",
    title: "Penggunaan komersial per model",
    intro:
      "Lisensi tiap model menentukan apa yang boleh Anda lakukan dengan hasilnya, misalnya untuk iklan atau proyek klien. Cek statusnya sebelum Anda publikasikan.",
    showAll:
      "Semua {{count}} model menurut lisensi ({{allowed}} boleh dipakai komersial)",
  },
  referenceAudio: "URL audio referensi",
  durationSeconds: "Durasi rekaman dalam detik",
  duration: "Durasi",
  ratio: "Rasio aspek",
  size: "Ukuran",
  quality: "Kualitas",
  reference: "URL gambar referensi",
  startImageRequired:
    "Model ini menganimasikan gambar. Tambahkan gambar awal untuk mulai.",
  lastFrame: "URL frame terakhir",
  creating: "Membuat · {{seconds}} dtk",
  submitImage: "Buat gambar",
  submitVideo: "Buat video",
  submitMusic: "Buat musik",
  submitSound: "Buat efek suara",
  submitEdit: "Edit gambar",
  submitUpscale: "Perbesar gambar",
  imageModes: {
    label: "Alat gambar",
    generate: "Buat",
    edit: "Edit",
    upscale: "Perbesar",
  },
  editSource: "Gambar yang mau diedit",
  upscaleSource: "Gambar yang mau diperbesar",
  sourceHint:
    "Tempel tautan langsung ke file PNG, JPEG, atau WebP, atau buka hasil di riwayat Anda lalu ketuk Edit atau Perbesar.",
  noEditModels: "Saat ini belum ada model edit gambar yang tersedia.",
  submitSpeech: "Buat suara",
  submitTranscribe: "Transkripsikan audio",
  meteredCost: "Tagihan akhir mengikuti pemakaian yang dilaporkan penyedia.",
  estimatePending: "Tambahkan audio untuk memperkirakan biaya.",
  needsCredits: "Butuh {{amount}} kredit",
  units: {
    image: "{{amount}} kredit / gambar",
    video: "{{amount}} kredit / dtk",
    music: "{{amount}} kredit / lagu",
    sound: "{{amount}} kredit / dtk",
    speech: "{{amount}} kredit / 1.000 karakter",
    transcribe: "{{amount}} kredit / mnt",
    tokenImage: "≈ {{amount}} kredit / gambar",
  },
  kinds: {
    image: {
      label: "Gambar",
      tab: "Gambar",
      pitch:
        "Teks jadi gambar, edit foto, atau perbesar hingga 4x. Fotorealistis, anime, seni, apa pun yang Anda gambarkan.",
      title: "Buat gambar",
      metaTitle: "Generator gambar AI tanpa sensor | {{appName}}",
      metaDescription:
        "Buat gambar dari teks atau edit foto dengan model AI tanpa sensor, terbuka, dan mainstream berdampingan. Bayar per gambar, ada kredit tamu gratis.",
      description:
        "Buat gambar dari teks, edit foto, atau perbesar resolusinya dengan model tanpa sensor, terbuka, dan mainstream, semua dari satu saldo kredit.",
      keywords: "generator gambar AI tanpa sensor, seni AI, teks ke gambar",
    },
    video: {
      label: "Video",
      tab: "Video",
      pitch:
        "Dari teks atau frame pertama jadi klip. Atur durasi, rasio, dan resolusi.",
      title: "Buat video",
      metaTitle: "Generator video AI: model aktif | {{appName}}",
      metaDescription:
        "Ubah prompt atau frame pertama jadi klip video dengan model terdepan, tanpa watermark dari kami. Atur durasi, rasio, dan resolusi. Bayar per hasil.",
      description:
        "Ubah prompt atau frame referensi jadi klip video dengan kendali penuh atas durasi, rasio aspek, dan resolusi.",
      keywords:
        "generator video AI, generator video AI tanpa sensor, teks ke video, gambar ke video",
    },
    music: {
      label: "Musik",
      tab: "Musik",
      pitch: "Satu lagu utuh dari prompt: suasana, genre, instrumen, durasi.",
      title: "Buat musik",
      metaTitle: "Generator musik AI: {{appName}}",
      metaDescription:
        "Buat lagu utuh dari prompt: suasana, genre, instrumen, dan durasi. Beberapa model musik dalam satu studio. Bayar per hasil, tanpa langganan wajib.",
      description: "Jelaskan suasana, instrumen, dan durasi lagu Anda.",
      keywords: "generator musik AI, teks ke musik, lagu AI",
    },
    sound: {
      label: "Efek suara",
      tab: "Efek",
      pitch:
        "Langkah kaki, hujan, ledakan, klik UI. Jelaskan suaranya, klipnya langsung jadi.",
      title: "Buat efek suara",
      metaTitle: "Generator efek suara AI | {{appName}}",
      metaDescription:
        "Jelaskan suara yang Anda mau dan dapatkan klipnya dalam hitungan detik: foley, suasana, benturan, klik UI. ElevenLabs dan model terbuka berdampingan. Bayar per detik audio.",
      description: "Jelaskan suaranya, pilih durasi, unduh klipnya.",
      keywords:
        "generator efek suara AI, teks ke efek suara, generator SFX, foley",
    },
    speech: {
      label: "Suara",
      tab: "Suara",
      pitch: "Naskah Anda dibacakan suara alami dalam banyak bahasa.",
      title: "Beri suara pada teks",
      metaTitle: "Teks ke suara AI: {{appName}}",
      metaDescription:
        "Tempel naskah, pilih suara, unduh audionya. Suara AI alami dalam banyak bahasa dari beberapa penyedia sekaligus. Bayar per hasil, mulai dari kredit gratis.",
      description: "Pilih suara untuk membacakan naskah Anda.",
      keywords: "teks ke suara, suara AI, TTS",
    },
    transcribe: {
      label: "Transkripsi",
      tab: "Transkripsi",
      pitch: "Unggah rekaman, dapatkan teks yang rapi. Unduh sebagai file.",
      title: "Transkripsikan audio",
      metaTitle: "Transkripsi audio AI online | {{appName}}",
      metaDescription:
        "Unggah audio dan ubah ucapan jadi teks rapi yang bisa diunduh, dalam puluhan bahasa. Bandingkan Whisper, Deepgram, dan model lain. Bayar per hasil.",
      description: "Ubah rekaman jadi transkrip yang bisa Anda unduh.",
      keywords: "suara ke teks, transkripsi AI, audio ke teks",
    },
  },
  answer: {
    faqTitle: "Pertanyaan yang sering diajukan",
    table: {
      colModel: "Model",
      colTier: "Tingkat filter",
      colInput: "Input",
      colCost: "Harga",
      imageRequired: "Wajib gambar",
      textOrImage: "Prompt teks",
    },
    links: {
      abliterated: "Model abliterated online: coba langsung di browser",
      noSignUp: "Chat AI tanpa sensor tanpa daftar: kredit tamu",
      api: "API AI tanpa sensor: kompatibel dengan OpenAI dan Anthropic",
      faq: "FAQ AI tanpa sensor: jawaban lugas",
    },
    image: {
      heading: "Generator gambar AI tanpa sensor: model, tingkat, dan harga",
      lead: "{{appName}} menjalankan {{uncensoredCount}} model gambar AI tanpa sensor di samping model terbuka dan mainstream, total {{modelCount}}, mulai {{uncensoredPrice}} per gambar tanpa sensor. Tanpa blur. Mulai dengan {{guestCredits}} kredit tamu gratis per bulan tanpa daftar, atau panggil model yang sama lewat API gambar /v1 dengan paket apa pun mulai {{subPrice}} per bulan. Chat dengan saldo yang sama menjalankan model abliterated dan UncensoredLM, yang dilatih dengan buku dan dokumen yang dilarang di internet mainstream.",
      tableTitle: "Perbandingan semua {{modelCount}} model gambar aktif",
      guideLink:
        "Panduan lengkap generator gambar AI tanpa sensor dan pilihan per tugas",
      faq: {
        uncensored: {
          q: "Model gambar mana yang benar-benar tanpa sensor?",
          a: "Ada {{uncensoredCount}} model bertanda Tanpa sensor di tabel di atas. Yang termurah adalah {{uncensoredName}} seharga {{uncensoredPrice}} per gambar. Model ini terbuka setelah konfirmasi 18+ satu kali.",
        },
        free: {
          q: "Bisakah saya memakai generator gambar AI tanpa sensor tanpa daftar?",
          a: "Bisa. Tamu dapat {{guestCredits}} kredit gratis tiap bulan tanpa akun. Akun gratis menambah hingga {{freeCredits}} kredit per bulan ({{maxCredits}} dengan newsletter).",
        },
        api: {
          q: "Apakah model gambar ini tersedia lewat API?",
          a: "Ya. Model gambar yang sama berjalan di endpoint /v1/images/generations dan /v1/images/edits kami yang kompatibel dengan OpenAI. Pembelian apa pun membuka kunci API, paket mulai {{subPrice}} per bulan.",
        },
      },
    },
    video: {
      heading: "Ada generator video AI tanpa sensor di sini?",
      lead: "Ya, untuk ketelanjangan dan adegan sensual. Seedance 2.5 Uncensored dan versi cepatnya, Flash, menampilkan apa yang ditolak model video arus utama, setelah konfirmasi 18+ satu kali. Adegan seks eksplisit tetap keluar dalam versi yang diperhalus. Semua model video lain berjalan di balik filter lab dan penyedianya. Video mulai {{cheapestPrice}} per detik dengan {{cheapestName}}, tanpa watermark dari kami. Untuk konten yang sepenuhnya eksplisit dengan saldo yang sama, pakai model gambar tanpa sensor atau chat tanpa sensor: model abliterated dan UncensoredLM, yang dilatih dengan buku dan dokumen yang dilarang di internet arus utama.",
      tableTitle: "Perbandingan semua {{modelCount}} model video aktif",
      guideLink:
        "Perbandingan lengkap generator video AI: durasi klip, audio, dan frame",
      faq: {
        uncensored: {
          q: "Ada generator video AI tanpa sensor di {{appName}}?",
          a: "Ya. Seedance 2.5 Uncensored dan Seedance 2.5 Flash Uncensored menampilkan ketelanjangan dan adegan sensual setelah konfirmasi 18+ satu kali. Adegan seks eksplisit keluar dalam versi yang diperhalus. Setiap model video lain berjalan di balik filter penyedianya, dan pekerjaan yang ditolak tidak ditagih.",
        },
        free: {
          q: "Bisakah saya mencoba generasi video AI tanpa akun?",
          a: "Bisa. Tamu dapat {{guestCredits}} kredit gratis per bulan, {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter. Model termurah saat ini adalah {{cheapestName}} dengan {{cheapestCredits}} kredit per detik.",
        },
        api: {
          q: "Bisakah saya membuat video lewat API?",
          a: "Bisa. Model video yang sama berjalan asinkron di POST /v1/videos, ditagih dari kredit yang sama. Pembelian apa pun membuka kunci API, paket mulai {{subPrice}} per bulan.",
        },
      },
    },
  },
};
