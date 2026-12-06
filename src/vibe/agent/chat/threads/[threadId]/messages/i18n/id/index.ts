import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Obrolan",
  config: {
    folders: {
      private: "Obrolan pribadi",
      shared: "Obrolan bersama",
      public: "Obrolan publik",
      incognito: "Obrolan penyamaran",
      background: "Utas latar belakang",
      remote: "Obrolan jarak jauh",
    },
  },
  tags: {
    messages: "Pesan",
  },
  generationProgress: {
    thinking: "Berpikir…",
    receiving: "Menerima respons…",
  },
  loadingOlderMessages: "Memuat pesan sebelumnya...",
  loadingNewerMessages: "Memuat pesan lebih baru...",
  scrollUpForOlderMessages: "Gulir ke atas untuk pesan sebelumnya",
  showOlderMessages: "Tampilkan pesan sebelumnya",
  showNewerMessages: "Tampilkan pesan lebih baru",
  transcribing: "Mentranskripsi audio...",
  uploadingAttachments: "Mengunggah berkas...",
  gapFill: {
    transcribingAudio: "Mentranskripsi audio…",
    analyzingImage: "Menganalisis gambar…",
    describingVideo: "Mendeskripsikan video…",
    processingMedia: "Memproses media…",
    variantUsing: "melalui {{model}}",
    variantCost: "{{cost}} kredit",
    transcription: "Transkripsi",
    imageDescription: "Deskripsi gambar",
    videoDescription: "Deskripsi video",
    showTranscription: "Tampilkan transkripsi",
    hideTranscription: "Sembunyikan transkripsi",
    showImageDescription: "Tampilkan deskripsi gambar",
    hideImageDescription: "Sembunyikan deskripsi gambar",
    showVideoDescription: "Tampilkan deskripsi video",
    hideVideoDescription: "Sembunyikan deskripsi video",
  },
  errorCode: "Kode galat",
  errorActions: {
    retry: "Coba lagi",
    tryAnotherModel: "Coba model lain",
    continue: "Lanjutkan",
    /** Sent as the user message when Continue is pressed */
    continuePrompt: "Lanjutkan",
  },
  streamInterrupted: {
    label: "Pembuatan respons terhenti",
    hint: "Sebagian respons tersimpan. Kirim pesan baru untuk melanjutkan.",
  },
  repetitionLoop: {
    label: "Dihentikan: model terus mengulang kalimat yang sama",
    hint: "Jawaban sampai titik itu tersimpan. Coba lagi atau kirim pesan baru.",
  },
  errorFeedback: {
    autoReported: "Galat dilaporkan secara otomatis",
    helpFix: "Bantu kami memperbaikinya",
    autoContext: "[Laporan galat otomatis]",
    errorLabel: "Galat",
    causeLabel: "Penyebab",
    userContextLabel: "Tambahkan konteks lain di sini (opsional)",
    separator: "·",
  },
  compacting: {
    title: "Riwayat diringkas",
    loading: "Meringkas riwayat...",
    summarizing: "Meringkas percakapan...",
    failed: "Gagal meringkas riwayat",
  },
  get: {
    title: "Daftar pesan utas",
    titleShort: "Pesan",
    description: "Ambil semua pesan dalam satu utas obrolan",
    container: {
      title: "Pesan",
      description: "Daftar pesan utas",
    },
    threadId: {
      label: "ID utas",
      description: "ID utas tempat pesan diambil",
    },
    rootFolderId: {
      label: "Folder utama",
      description: "Folder utama utas (dipakai untuk perutean klien)",
    },
    leafMessageId: {
      label: "ID pesan terakhir",
      description: "ID pesan ujung pada cabang saat ini",
    },
    response: {
      title: "Respons pesan",
      description: "Daftar pesan dalam utas",
      messages: {
        message: {
          title: "Pesan",
          id: {
            content: "ID pesan",
          },
          threadId: {
            content: "ID utas",
          },
          role: {
            content: "Peran",
          },
          content: {
            content: "Isi",
          },
          parentId: {
            content: "ID pesan induk",
          },
          authorId: {
            content: "ID penulis",
          },
          isAI: {
            content: "Dari AI",
          },
          model: {
            content: "Model",
          },
          skill: {
            content: "Skill",
          },
          tokens: {
            content: "Token",
          },
          sequenceId: {
            content: "ID urutan",
          },

          toolCalls: {
            content: "Pemanggilan alat",
          },
          createdAt: {
            content: "Dibuat pada",
          },
          updatedAt: {
            content: "Diperbarui pada",
          },
        },
      },
    },
    errors: {
      validation: {
        title: "Galat validasi",
        description: "Parameter permintaan tidak valid",
      },
      network: {
        title: "Galat jaringan",
        description: "Tidak dapat terhubung ke server",
      },
      unauthorized: {
        title: "Tidak diizinkan",
        description: "Anda harus masuk untuk melihat pesan",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda tidak memiliki izin untuk melihat pesan ini",
        incognitoNotAllowed: "Utas penyamaran tidak dapat diakses di server",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Utas tidak ditemukan",
      },
      server: {
        title: "Galat server",
        description: "Terjadi kesalahan internal pada server",
        detail: "Galat server: {{error}}",
      },
      unknown: {
        title: "Galat tidak diketahui",
        description: "Terjadi kesalahan tak terduga",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Ada perubahan yang belum Anda simpan",
      },
      conflict: {
        title: "Konflik",
        description: "Terjadi konflik data",
      },
    },
    success: {
      title: "Berhasil",
      description: "Pesan berhasil diambil",
    },
  },
  post: {
    title: "Buat pesan",
    titleShort: "Buat pesan",
    description: "Buat pesan baru dalam utas obrolan",
    form: {
      title: "Pesan baru",
      description: "Buat pesan di dalam utas",
    },
    sections: {
      message: {
        title: "Detail pesan",
        description: "Isi dan pengaturan pesan",
      },
    },
    threadId: {
      label: "ID utas",
      description: "ID utas tujuan untuk menambahkan pesan",
    },
    rootFolderId: {
      label: "Folder utama",
      description: "Folder utama utas (dipakai untuk perutean klien)",
    },
    id: {
      label: "ID pesan",
      description: "ID pesan yang dibuat oleh klien",
    },
    content: {
      label: "Isi",
      description: "Isi pesan",
      placeholder: "Tulis isi pesan...",
    },
    role: {
      label: "Peran",
      description: "Peran pesan (pengguna, asisten, sistem)",
    },
    parentId: {
      label: "Pesan induk",
      description: "ID pesan induk untuk percabangan",
    },
    model: {
      label: "Model",
      description: "Model AI yang digunakan untuk merespons",
    },
    skill: {
      label: "Skill",
      description: "Skill atau persona AI untuk pesan ini",
    },
    metadata: {
      label: "Metadata",
      description: "Metadata pesan (lampiran, token, dll.)",
    },
    response: {
      title: "Pesan dibuat",
      description: "Detail pesan yang baru dibuat",
      message: {
        title: "Pesan",
        id: {
          content: "ID pesan",
        },
        threadId: {
          content: "ID utas",
        },
        role: {
          content: "Peran",
        },
        content: {
          content: "Isi",
        },
        parentId: {
          content: "ID pesan induk",
        },
        createdAt: {
          content: "Dibuat pada",
        },
        updatedAt: {
          content: "Diperbarui pada",
        },
      },
    },
    errors: {
      validation: {
        title: "Galat validasi",
        description: "Data pesan yang diberikan tidak valid",
        parentNotFound: "Pesan induk tidak ditemukan",
      },
      network: {
        title: "Galat jaringan",
        description: "Tidak dapat terhubung ke server",
      },
      unauthorized: {
        title: "Tidak diizinkan",
        description: "Anda harus masuk untuk membuat pesan",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda tidak memiliki izin untuk membuat pesan",
        incognitoNotAllowed: "Utas penyamaran tidak dapat diakses di server",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Utas tidak ditemukan",
      },
      server: {
        title: "Galat server",
        description: "Terjadi kesalahan internal pada server",
        detail: "Galat server: {{error}}",
      },
      unknown: {
        title: "Galat tidak diketahui",
        description: "Terjadi kesalahan tak terduga",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Ada perubahan yang belum Anda simpan",
      },
      conflict: {
        title: "Konflik",
        description: "Terjadi konflik data",
      },
      createFailed: {
        title: "Gagal membuat pesan",
        description: "Terjadi kesalahan saat membuat pesan",
      },
    },
    success: {
      title: "Berhasil",
      description: "Pesan berhasil dibuat",
    },
  },
  enums: {
    role: {
      user: "Pengguna",
      assistant: "Asisten",
    },
  },
  debugView: {
    systemPromptTitle: "Prompt sistem",
    copied: "Disalin!",
    systemMessageHint: "Pesan sistem (tersembunyi dari pengguna)",
    systemPromptLabel: "prompt sistem · awal · tersimpan di cache",
    upcomingContextLabel: "konteks asisten berikutnya · pesan terakhir",
  },
  widget: {
    common: {
      send: "Kirim",
      sending: "Mengirim...",
      cancel: "Batal",
      close: "Tutup",
      copyButton: {
        copied: "Disalin!",
        copyToClipboard: "Salin ke papan klip",
        copyAsMarkdown: "Salin sebagai Markdown",
        copyAsText: "Salin sebagai teks biasa",
      },
      viewModeToggle: {
        linearView: "Tampilan linear",
        threadedView: "Tampilan berutas",
        flatView: "Tampilan datar",
        debugView: "Tampilan debug",
      },
      userMessageActions: {
        branch: "Cabangkan",
        retry: "Coba lagi",
        deleteMessage: "Hapus pesan",
        cancelLoading: "Batalkan pemuatan",
        stopAudio: "Hentikan audio",
        playAudio: "Putar audio ({{cost}} kredit)",
      },
      assistantMessageActions: {
        answerAsAI: "Jawab sebagai AI",
        cancelLoading: "Batalkan pemuatan",
        stopAudio: "Hentikan audio",
        playAudio: "Putar audio ({{cost}} kredit)",
        actualCostUsed: "Biaya aktual yang terpakai",
        credits: "Kredit",
        tokens: "Token",
        tokensUsed: "Token terpakai",
        inputTokens: "Input",
        outputTokens: "Output",
        cachedTokens: "Dari cache",
        cachedPercent: "{{percent}}% dari cache",
        cachedPercentTitle:
          "{{percent}}% token input disajikan dari cache sehingga biaya lebih hemat",
        cached: "dari cache",
        pipeline: "Alur proses",
        timeToFirstToken: "{{seconds}} dtk ke token pertama",
        timeToFirstTokenTitle: "Waktu ke token pertama",
        streamingTime: "{{seconds}} dtk streaming",
        streamingTimeTitle: "Total durasi streaming",
        cacheWriteTokens: "Penulisan cache",
        cacheWrite: "{{tokens}} ditulis ke cache",
        cacheWriteTitle:
          "{{tokens}} token ditulis ke cache pada permintaan ini (ditagih dengan tarif penulisan cache)",
        deleteMessage: "Hapus pesan",
        upvote: "Dukung naik",
        downvote: "Dukung turun",
      },
      generatedMediaActions: {
        copy: "Salin",
        copied: "Disalin",
        download: "Unduh",
        showPrompt: "Tampilkan prompt",
        hidePrompt: "Sembunyikan prompt",
      },
    },
    messages: {
      assistant: "Asisten",
      anonymous: "Anonim",
      you: "Anda",
      edited: "disunting",
      branch: {
        previous: "Cabang sebelumnya",
        next: "Cabang berikutnya",
      },
      authorWithId: "{{name}} ({{id}})",
      aiBadge: "AI",
      aiBadgeTitle: "Ditulis oleh model AI, bukan manusia",
    },
    linearView: {
      answerModal: {
        title: "Jawab sebagai AI",
        description: "Buat respons AI untuk pesan ini",
        inputPlaceholder: "Tambahkan konteks untuk AI...",
        confirmLabel: "Buat",
      },
      retryModal: {
        title: "Coba lagi dengan model lain",
        description: "Buat ulang respons ini menggunakan model berbeda",
        confirmLabel: "Coba lagi",
      },
    },
    threadedView: {
      replyModal: {
        title: "Balas",
        description: "Kirim pesan untuk membalas kiriman ini",
        inputPlaceholder: "Tulis balasan Anda...",
        confirmLabel: "Balas",
      },
      actions: {
        reply: "Balas",
        replyToMessage: "Balas pesan ini",
        branch: "Cabangkan",
        branchMessage: "Edit & cabangkan",
        retry: "Coba lagi",
        retryWithDifferent: "Coba lagi dengan model lain",
        answerAsAI: "Jawab sebagai AI",
        generateAIResponse: "Buat respons AI",
        cancelLoading: "Batalkan pemuatan",
        stop: "Hentikan",
        stopAudio: "Hentikan audio",
        playAudio: "Putar audio ({{cost}} kredit)",
        delete: "Hapus",
        deleteMessage: "Hapus pesan",
        share: "Bagikan",
        copyPermalink: "Salin tautan permanen",
        upvote: "Dukung naik",
        downvote: "Dukung turun",
        play: "Putar",
        cancel: "Batal",
        parent: "Ke pesan induk",
      },
      answerModal: {
        title: "Jawab sebagai AI",
        description: "Buat respons AI untuk pesan ini",
        inputPlaceholder: "Tambahkan konteks untuk AI...",
        confirmLabel: "Buat",
      },
      retryModal: {
        title: "Coba lagi dengan model lain",
        description: "Buat ulang respons ini menggunakan model berbeda",
        confirmLabel: "Coba lagi",
      },
      anonymous: "Anonim",
      assistantFallback: "Asisten",
      userFallback: "Pengguna",
      youLabel: "Anda",
      authorWithId: "{{name}} ({{id}})",
      reply: "balasan",
      replies: "balasan",
      expandReplies: "Buka balasan",
      collapseReplies: "Tutup balasan",
      continueThread: "Lanjutkan utas ({{count}} {{replyText}})",
    },
    flatView: {
      replyModal: {
        title: "Balas",
        description: "Kirim pesan untuk membalas kiriman ini",
        inputPlaceholder: "Tulis balasan Anda...",
        confirmLabel: "Balas",
      },
      actions: {
        reply: "Balas",
        replyToMessage: "Balas pesan ini",
        branch: "Cabangkan",
        branchMessage: "Edit & cabangkan",
        retry: "Coba lagi",
        retryWithDifferent: "Coba lagi dengan model lain",
        answerAsAI: "Jawab sebagai AI",
        generateAIResponse: "Buat respons AI",
        delete: "Hapus",
        deleteMessage: "Hapus pesan",
        copyReference: "Salin referensi",
        upvote: "Dukung naik",
        downvote: "Dukung turun",
      },
      answerModal: {
        title: "Jawab sebagai AI",
        description: "Buat respons AI untuk pesan ini",
        inputPlaceholder: "Tambahkan konteks untuk AI...",
        confirmLabel: "Buat",
      },
      retryModal: {
        title: "Coba lagi dengan model lain",
        description: "Buat ulang respons ini menggunakan model berbeda",
        confirmLabel: "Coba lagi",
      },
      anonymous: "Anonim",
      assistantFallback: "Asisten",
      youLabel: "Anda",
      replyingTo: "Membalas",
      replies: "Balasan:",
      clickToCopyRef: "Klik untuk menyalin referensi",
      postsById: "{{count}} kiriman dari ID ini",
      idLabel: "ID: {{id}}",
    },
    debugView: {
      systemMessageHint: "Pesan sistem (tersembunyi dari pengguna)",
    },
    userProfile: {
      recentPosts: "Kiriman terbaru",
      noPostsYet: "Belum ada kiriman",
      postCount: "{{count}} kiriman",
    },
    screenshot: {
      capture: "Ambil tangkapan layar",
      capturing: "Mengambil tangkapan layar...",
    },
    shareDialog: {
      title: "Bagikan utas",
    },
    messageEditor: {
      titles: {
        branch: "Edit & cabangkan",
        reply: "Balas",
        cancel: "Batal",
      },
      hint: {
        branch: "Menyunting akan membuat cabang baru",
        reply: "Tulis balasan Anda",
      },
    },
    input: {
      keyboardShortcuts: {
        press: "Tekan",
        enter: "Enter",
        shiftEnter: "Shift+Enter",
        forNewLine: "untuk baris baru",
      },
    },
    voiceMode: {
      callMode: "Mode panggilan",
      callModeDescription: "AI akan membalas dengan suara",
      tapToRecord: "Ketuk untuk merekam",
    },
    steps: {
      thinking: "Berpikir",
      working: "Sedang bekerja",
      runningTool: "Memakai {{tool}}",
      thoughtProcess: "Proses berpikir",
      thoughtFor: "Berpikir selama {{duration}}",
      usedTools_one: "Memakai {{count}} alat",
      usedTools_other: "Memakai {{count}} alat",
      usedToolsIn_one: "Memakai {{count}} alat dalam {{duration}}",
      usedToolsIn_other: "Memakai {{count}} alat dalam {{duration}}",
      failed_one: "{{count}} gagal",
      failed_other: "{{count}} gagal",
      done: "Selesai",
      show: "Tampilkan langkah",
      hide: "Sembunyikan langkah",
      durationSeconds: "{{seconds}} dtk",
      durationMinutes: "{{minutes}} mnt {{seconds}} dtk",
    },
    batchToolConfirmation: {
      title: "Konfirmasi pemanggilan alat massal",
    },
    queue: {
      badge: "Dalam antrean",
      cancelTooltip: "Hapus dari antrean dan kembalikan ke kolom input",
    },
  },
  flatView: {
    timestamp: {
      sun: "Min",
      mon: "Sen",
      tue: "Sel",
      wed: "Rab",
      thu: "Kam",
      fri: "Jum",
      sat: "Sab",
      format:
        "{{day}}/{{month}}/{{year}} ({{dayName}}) {{hours}}:{{mins}}:{{secs}}",
    },
  },
};
