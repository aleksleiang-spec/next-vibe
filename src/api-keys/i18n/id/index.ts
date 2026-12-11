import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Akun",

  widget: {
    adminOverview:
      "Kelola kunci akun Anda. Buka dokumentasi API untuk menghubungkan aplikasi.",
    loadFailed: "Gagal memuat kunci API",
    retry: "Coba lagi",
    revokeNamed: "Cabut {{name}}",
    revokeConfirm: "Aplikasi yang memakai kunci ini langsung kehilangan akses.",
    cancel: "Batal",
    upgradeTitle:
      "Akses API tersedia di semua paket, mulai dari {{subPrice}} per bulan",
    upgradeBody:
      "Akses kunci API dengan paket apa pun. Kredit gratis dan bonus tidak mencakup akses ini.",
    upgradeCta: "Aktifkan akses API",
    createInactiveHint: "Pilih paket untuk membuat kunci.",
    docsLink: "Baca dokumentasi API",
    back: "Kembali",
    loading: "Memuat kunci API…",
    intro:
      "Panggil {{modelCount}} model dari kode atau agen coding Anda. Mendukung format OpenAI dan Anthropic, dengan tarif kredit yang sama seperti di chat.",
    baseUrlTitle: "URL dasar",
    baseUrlHint: "SDK OpenAI, Codex, OpenCode, Continue, Aider, Cline.",
    anthropicBaseUrlTitle: "URL dasar Anthropic",
    anthropicBaseUrlHint:
      "Claude Code dan SDK Anthropic memakai URL yang sama tanpa /v1 karena keduanya menambahkan /v1/messages sendiri.",
    setupTitle: "Hubungkan alat",
    setupKeyFilled:
      "Kunci baru sudah terisi di setiap blok. Salin, tempel, lalu jalankan. Setelah tampilan kunci ditutup, blok kembali menampilkan nilai contoh.",
    setupKeyMissing:
      "Blok menampilkan {{placeholder}}. Setelah kunci dibuat, blok otomatis mengisinya.",
    copy: "Salin",
    copied: "Disalin",
    keysTitle: "Kunci Anda",
    empty: "Belum ada kunci API",
    emptyHint: "Buat kunci untuk mulai memanggil API.",
    nameLabel: "Nama kunci",
    namePlaceholder: "Contoh: Claude Code laptop",
    create: "Buat kunci",
    creating: "Membuat…",
    createFailed: "Gagal membuat kunci. Coba lagi.",
    newKeyTitle: "Salin kunci sekarang",
    newKeyHint:
      "Kunci lengkap hanya tampil kali ini. Sistem hanya menyimpan hash-nya. Jika kunci hilang, buat kunci baru.",
    dismiss: "Sudah disimpan",
    lastUsed: "Terakhir dipakai",
    neverUsed: "Belum pernah dipakai",
    created: "Dibuat",
    revoke: "Cabut",
    revoking: "Mencabut…",
    revokeFailed: "Gagal mencabut kunci. Coba lagi.",
    maskedKey: "{{prefix}}…",
    meta: "{{lastUsed}} · Dibuat {{created}}",
    uncensoredLabel: "Izinkan model tanpa sensor pada kunci saya",
    uncensoredHint:
      "Saya berusia 18 tahun ke atas dan memahami bahwa model tanpa sensor dapat menghasilkan konten yang menyinggung, palsu, berbahaya, melanggar hukum, atau berniat jahat. Saya bertanggung jawab atas penggunaannya. Tanpa persetujuan ini, permintaan dengan ID model tanpa sensor akan mendapat respons HTTP 403.",
    uncensoredFailed: "Gagal menyimpan. Coba lagi.",
    spendCapped: "Bulan ini: {{spent}} dari {{limit}} kredit",
    spendUncapped: "Bulan ini: {{spent}} kredit · tanpa batas",
    spendTotal: "{{total}} kredit sejak kunci dibuat",
    spendResets: "Diatur ulang pada {{date}}",
    spendCapReached:
      "Batas tercapai. Permintaan mendapat respons HTTP 402 hingga {{date}}.",
    limitSet: "Tetapkan batas",
    limitEdit: "Ubah batas",
    limitLabel: "Batas kredit bulanan",
    limitPlaceholder: "Tanpa batas",
    limitSave: "Simpan",
    limitSaving: "Menyimpan…",
    limitRemove: "Hapus batas",
    limitFailed: "Gagal menyimpan batas. Coba lagi.",
    limitHint:
      "Saat batas tercapai, permintaan mendapat respons HTTP 402. Hitungan kembali ke nol setiap tanggal 1 (UTC). Saldo tetap menjadi batas maksimum.",
    limitMoney: "{{money}} berdasarkan harga paket",
    limitNamed: "Batas pemakaian {{name}}",
    createLimitLabel: "Batas bulanan (opsional)",
    capNote:
      "Buat kunci dan batas bulanan untuk tiap aplikasi. Jika permintaan terus berulang, batas tersebut menghentikannya sebelum saldo habis.",
    billingNote:
      "API tidak membatasi laju permintaan dengan angka tetap. Kredit dipotong per permintaan dan perlindungan terhadap penyalahgunaan tetap berlaku. Saat kredit habis, API mengembalikan HTTP 402. Semua endpoint mendukung streaming.",
  },

  codingTools: {
    blocks: {
      oneCommand: "Satu perintah",
      config: "Pengaturan permanen",
      run: "Lalu jalankan",
      fields: "Pengaturan",
      check: "Periksa kunci",
      request: "Permintaan pertama",
    },
    tested: "Diuji dengan {{name}} {{version}}",
    anyModel:
      "Ganti {{model}} dengan ID dari GET /v1/models, misalnya {{examples}}.",
    tools: {
      codex: {
        hint: "Tempel perintah untuk menjalankan Codex dengan unbottled.ai. Agar pengaturan tersimpan, tambahkan blok ke ~/.codex/config.toml, lalu jalankan Codex dengan --profile unbottled.",
      },
      claudeCode: {
        hint: "Tempel perintah untuk menjalankan Claude Code dengan unbottled.ai. Agar pengaturan tersimpan, masukkan nilai yang sama ke blok env di ~/.claude/settings.json bersama pengaturan yang ada. Hapus baris pengaturan model agar Claude Code memakai model Claude kami dengan nama yang sudah dikenalinya.",
      },
      opencode: {
        hint: "Simpan sebagai opencode.json di proyek, atau sebagai ~/.config/opencode/opencode.json agar berlaku untuk semua proyek. Tambahkan ID model ke pemetaan models.",
      },
      continue: {
        hint: "Perintah ini menjalankan Continue CLI. Ekstensi IDE membaca ~/.continue/config.yaml. Tambahkan entri model yang sama ke file tersebut.",
      },
      aider: {
        hint: "Cukup satu perintah. Aider memerlukan awalan openai/ pada ID model. Cantumkan file yang akan diedit setelah perintah seperti biasa.",
      },
      cline: {
        hint: "Di Cline CLI, jalankan dua perintah. Simpan penyedia sekali, lalu jalankan cline.",
      },
      openaiCompatible: {
        hint: "Pakai alat atau SDK apa pun yang memiliki kolom URL dasar. Alat bergaya OpenAI memakai URL /v1, sedangkan alat bergaya Anthropic memakai URL tanpa /v1. Kunci dan modelnya sama.",
      },
      curl: {
        hint: "Periksa apakah kunci berfungsi dan tampilkan semua ID model yang bisa dipanggil. Lalu kirim permintaan pertama.",
      },
    },
  },

  list: {
    title: "Kunci API",
    titleShort: "Kunci API",
    description:
      "Buat atau cabut kunci API. Lihat URL dasar, contoh konfigurasi yang siap dipakai, dan daftar kunci.",
    tag: "API",
    response: {
      baseUrl: "URL dasar",
      isPaid: "Paket berbayar",
      keys: "Kunci",
      spendResetsAt: "Jadwal pengaturan ulang batas",
      apiUnlock: "Status pembukaan API",
    },
    success: {
      title: "Kunci API dimuat",
      description: "Kunci API Anda berhasil dimuat.",
    },
  },

  create: {
    title: "Buat kunci API",
    titleShort: "Kunci baru",
    description:
      "Buat kunci API yang kompatibel dengan klien OpenAI dan Anthropic. Kunci lengkap hanya ditampilkan sekali.",
    tag: "API",
    form: {
      name: "Nama kunci",
      namePlaceholder: "Untuk apa kunci ini?",
      monthlySpendLimit: "Batas pemakaian bulanan (kredit)",
      monthlySpendLimitDescription:
        "Opsional. Saat pemakaian kunci mencapai batas pada bulan berjalan (UTC), permintaan mendapat respons HTTP 402. Kosongkan agar tidak ada batas.",
      acceptProviderPolicies:
        "Saya akan mematuhi kebijakan penggunaan setiap penyedia model dan tidak memakai hasilnya untuk melatih model pesaing.",
      acceptProviderPoliciesDescription:
        "Wajib, isi dengan true. Menyatakan bahwa Anda mematuhi kebijakan penggunaan setiap penyedia model dan tidak memakai hasilnya untuk melatih model pesaing.",
      acceptProviderPoliciesRequired:
        "Setujui kebijakan penggunaan penyedia model untuk membuat kunci.",
      providerPoliciesLink: "Baca ketentuan",
    },
    response: {
      key: "Kunci API (hanya tampil sekali)",
      id: "ID kunci",
      keyPrefix: "Awalan kunci",
    },
    success: {
      title: "Kunci berhasil dibuat",
      description: "Salin kunci sekarang. Kunci ini hanya tampil sekali.",
    },
    errors: {
      limit:
        "Anda sudah memiliki {{max}} kunci aktif. Cabut salah satunya terlebih dahulu.",
      paidRequired:
        "Akses kunci API dengan pembelian apa pun, mulai dari {{subPrice}} per bulan, atau dengan kredit dari tim kami. Aktifkan di {{url}}.",
    },
  },

  revoke: {
    title: "Cabut kunci API",
    titleShort: "Cabut",
    description:
      "Nonaktifkan kunci API secara permanen. Permintaan yang memakai kunci itu akan langsung gagal.",
    tag: "API",
    response: {
      message: "Kunci dicabut. Semua permintaan dengan kunci ini akan gagal.",
    },
    success: {
      title: "Kunci dicabut",
      description: "Kunci API sudah tidak bisa dipakai.",
    },
    errors: {
      notFound: {
        detail: "Tidak ada kunci aktif dengan ID itu di akun Anda.",
      },
    },
  },

  limit: {
    title: "Tetapkan batas pemakaian kunci API",
    titleShort: "Batas pemakaian",
    description:
      "Tetapkan atau hapus batas kredit bulanan untuk kunci. Saat batas tercapai, permintaan mendapat respons HTTP 402 sampai tanggal 1 bulan berikutnya (UTC).",
    tag: "API",
    form: {
      id: "ID kunci",
      idDescription: "Kunci yang akan dibatasi",
      monthlySpendLimit: "Batas bulanan (kredit)",
      monthlySpendLimitDescription:
        "Jumlah kredit per bulan (UTC). Kirim null untuk menghapus batas.",
    },
    response: {
      message: "Hasil",
      set: "Batas pemakaian disimpan.",
      cleared:
        "Batas pemakaian dihapus. Kunci bisa memakai kredit hingga saldo habis.",
    },
    success: {
      title: "Batas pemakaian disimpan",
      description: "Batas bulanan kunci diperbarui.",
    },
    errors: {
      notFound: {
        detail: "Tidak ada kunci aktif dengan ID itu di akun Anda.",
      },
    },
  },

  errors: {
    validation: {
      title: "Kesalahan validasi",
      description: "Permintaan tidak valid",
    },
    unauthorized: {
      title: "Perlu masuk",
      description: "Perlu autentikasi",
    },
    server: {
      title: "Kesalahan server",
      description: "Kesalahan internal server",
      detail: "Permintaan kunci API gagal: {{error}}",
    },
    unknown: {
      title: "Kesalahan tak dikenal",
      description: "Terjadi kesalahan tak dikenal.",
    },
    network: {
      title: "Gangguan jaringan",
      description: "Terjadi gangguan jaringan.",
    },
    forbidden: { title: "Akses ditolak", description: "Akses ditolak." },
    notFound: {
      title: "Tidak ditemukan",
      description: "Kunci API tidak ditemukan.",
    },
    conflict: {
      title: "Konflik",
      description: "Permintaan bertentangan dengan status saat ini.",
    },
  },
};
