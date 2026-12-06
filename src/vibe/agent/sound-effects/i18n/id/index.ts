import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    soundEffects: "Efek suara",
    audio: "Audio",
    generation: "Pembuatan",
    ai: "AI",
  },
  post: {
    title: "Buat Efek Suara",
    titleShort: "Efek Suara",
    dynamicTitle: "Suara: {{prompt}}",
    description:
      "Membuat efek suara pendek dari deskripsi teks: langkah kaki, hujan, pintu dibanting, klik UI, ledakan, suasana. Bukan untuk musik atau ucapan (pakai generate_music atau teks ke suara). Kirim durationSeconds (1-30, bawaan 5) dan opsional model serta loop. Mengembalikan audioUrl, durationSeconds, dan creditCost.",
    form: {
      title: "Efek suara",
      description: "Jelaskan suaranya dan pilih durasi",
    },
    prompt: {
      label: "Deskripsi suara",
      description:
        "Seperti apa bunyinya? Sebutkan sumber, ruang, dan suasananya, misalnya hujan deras di atap seng, guntur di kejauhan.",
      placeholder: "Hujan deras di atap seng, guntur bergemuruh di kejauhan...",
    },
    model: {
      label: "Model",
      description:
        "ID model efek suara. Kosongkan untuk memakai ElevenLabs Sound Effects v2.",
    },
    durationSeconds: {
      label: "Durasi dalam detik",
      description:
        "Durasi klip dalam detik (1-30). Tiap model punya batas maksimum sendiri; permintaan yang lebih panjang dipotong ke batas itu.",
    },
    loop: {
      label: "Loop mulus",
      description:
        "Klip berakhir seperti awalnya, jadi bisa diulang tanpa jeda. Khusus ElevenLabs.",
    },
    backButton: {
      label: "Kembali",
    },
    submitButton: {
      label: "Buat efek suara",
      loadingText: "Sedang dibuat...",
    },
    response: {
      audioUrl: "File suara",
      creditCost: "Kredit terpakai",
      generatedSeconds: "Durasi dalam detik",
    },
    errors: {
      validation_failed: {
        title: "Periksa input Anda",
        description: "Jelaskan suaranya dan pilih durasi 1 sampai 30 detik.",
      },
      network_error: {
        title: "Kesalahan jaringan",
        description: "Layanan efek suara tidak dapat dihubungi.",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Masuk untuk membuat efek suara.",
      },
      forbidden: {
        title: "Tidak diizinkan",
        description: "Anda tidak punya izin untuk memakai alat ini.",
      },
      not_found: {
        title: "Model tidak ditemukan",
        description: "Model efek suara ini tidak ada.",
      },
      server_error: {
        title: "Kesalahan server",
        description: "Terjadi masalah saat membuat suara.",
      },
      unknown_error: {
        title: "Kesalahan tidak dikenal",
        description: "Suara tidak dapat dibuat.",
      },
      unsaved_changes: {
        title: "Perubahan belum disimpan",
        description: "Simpan perubahan Anda dulu.",
      },
      conflict: {
        title: "Konflik",
        description: "Permintaan lain mengubah ini pada saat yang sama.",
      },
      providerUnavailable:
        "{{model}} sedang tidak tersedia di server ini. Pilih model lain.",
      promptTooLong:
        "{{model}} menerima maksimal {{limit}} karakter. Persingkat deskripsinya.",
      generationFailed: "Suara tidak dapat dibuat: {{error}}",
      contentRejected:
        "Penyedia menolak deskripsi ini. Ubah kalimatnya lalu coba lagi.",
      noAudio: "Penyedia tidak mengembalikan audio. Anda tidak dikenai biaya.",
    },
    success: {
      title: "Suara siap",
      description: "Efek suara Anda siap diputar dan diunduh.",
    },
  },
  widget: {
    perSecond: "{{amount}} kredit / dtk",
    seconds: "{{count}} dtk",
    range: "{{min}} sampai {{max}} dtk",
    download: "Unduh",
    creating: "Efek suara Anda sedang dibuat...",
  },
  models: {
    names: {
      ELEVENLABS_SFX_V2: "ElevenLabs Sound Effects v2",
      SONILO_SFX_V1_1: "Sonilo Sound Effects v1.1",
      MMAUDIO_V2: "MMAudio V2",
    },
  },
};
