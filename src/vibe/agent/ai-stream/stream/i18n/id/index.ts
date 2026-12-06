// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../../models/i18n/id";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  guestTerms: {
    before: "Dengan mengirim pesan, Anda menyetujui",
    link: "Ketentuan Layanan",
    after: ".",
  },
  category: "Agen",
  tags: {
    streaming: "Streaming",
    chat: "Obrolan",
    ai: "AI",
  },

  run: {
    task: {
      name: "Pemeriksaan berkala AI",
      description:
        "Agen AI di latar belakang yang memeriksa kondisi sistem, mengerjakan tugas, dan menghubungi pengguna saat diperlukan",
    },
    post: {
      title: "Jalankan agen AI",
      titleShort: "Jalankan agen",
      dynamicTitle: "Eksekusi AI{{suffix}}: {{prompt}}",
      description:
        "Delegasikan tugas ke agen AI spesialis dan dapatkan responsnya. Untuk membuat atau mengedit skill atau persona AI, selalu delegasikan ke skill='skill-creator'. Jangan kerjakan sendiri. Kirim skill dan prompt, lalu agen menangani sisanya. Biaya kredit bergantung pada model.",
      container: {
        title: "Eksekusi agen AI",
        description:
          "Atur panggilan awal dan prompt untuk menjalankan AI tanpa antarmuka",
      },
      fields: {
        favoriteId: {
          label: "ID favorit",
          description:
            "Slug favorit tersimpan, misalnya 'thea-cheap'. Untuk slug skill, gunakan kolom skill. Skill, model, dan konfigurasi alat dimuat sekaligus. Jika lebih dari satu diisi, urutannya model > favoriteId > skill.",
          placeholder: "thea-cheap",
        },
        model: {
          label: "Model (khusus CLI)",
          description:
            "Pilih LLM secara langsung. Di luar CLI, gunakan favoriteId atau skill. Cepat: claude-haiku-4.5, gemini-2.5-flash. Seimbang: claude-sonnet-4.6, gpt-5. Kemampuan tinggi: claude-opus-4.7. Gratis: qwen3_235b-free.",
        },
        skill: {
          label: "Skill",
          description:
            "Slug skill, misalnya 'thea' atau 'thea__cheap-smart'. Untuk slug favorit, gunakan favoriteId. Slug menentukan persona AI dan prompt sistem. Gunakan 'skill-creator' untuk membuat atau mengedit skill.",
          placeholder: "default",
        },
        prompt: {
          label: "Prompt",
          description:
            "Instruksi atau pertanyaan utama untuk AI. Tulis dengan jelas. AI memakai hasil preCalls sebagai konteks jika tersedia.",
          placeholder: "Masukkan prompt...",
        },
        instructions: {
          label: "Instruksi sistem tambahan",
          description:
            "Instruksi opsional yang ditambahkan ke prompt sistem. Gunakan untuk mengatur format, nada, atau panjang keluaran, misalnya 'Be concise. JSON only.'.",
          placeholder: "Tulis singkat. Maksimal satu paragraf.",
        },
        preCalls: {
          label: "Panggilan awal",
          description:
            "Panggilan alat yang dijalankan sebelum prompt. Hasilnya menjadi konteks bagi AI. Gunakan tool-help untuk mencari alat dan argumennya.",
          routeId: {
            label: "ID alat",
            description:
              "Alias atau nama lengkap alat yang akan dipanggil, misalnya 'web-search' atau 'agent_skills_GET'. Cari alat dengan tool-help.",
            placeholder: "web-search",
          },
          args: {
            label: "Argumen",
            description:
              'Argumen alat dalam pasangan kunci dan nilai tanpa struktur bertingkat. Gabungkan urlPathParams dan kolom isi permintaan dalam satu objek, misalnya {"query": "latest news", "maxResults": 5}.',
          },
        },
        availableTools: {
          label: "Alat yang boleh dijalankan",
          description:
            "Alat yang boleh dijalankan pada eksekusi ini. [] membuat model hanya menulis teks, cocok untuk membuat draf. Isi array untuk membatasi eksekusi ke alat dalam daftar beserta alat yang disematkan. Kosongkan atau isi null untuk memakai alat dari skill atau favorit.",
          toolId: {
            label: "ID alat",
            description:
              "Alias atau nama lengkap alat, misalnya 'execute-tool', 'tool-help', atau 'web-search'",
          },
          requiresConfirmation: {
            label: "Perlu konfirmasi",
            description:
              "Jeda dan minta konfirmasi pengguna sebelum menjalankan alat ini",
          },
        },
        pinnedTools: {
          label: "Alat dalam konteks model",
          description:
            "Alat yang selalu dimuat ke konteks model. Isi array untuk memuat persis alat yang disebutkan agar selalu bisa dipanggil. Kosongkan atau isi null untuk memakai setelan bawaan skill atau favorit. Jika akses dibatasi, gunakan daftar availableTools.",
          toolId: {
            label: "ID alat",
            description: "Alias atau nama lengkap alat yang dimuat ke konteks",
          },
          requiresConfirmation: {
            label: "Perlu konfirmasi",
            description:
              "Apakah alat ini perlu konfirmasi pengguna sebelum dijalankan",
          },
        },
        maxTurns: {
          label: "Batas langkah",
          description:
            "Jumlah maksimal langkah model pada eksekusi ini. Kosongkan untuk memakai batas di Pengaturan obrolan.",
        },
        appendThreadId: {
          label: "ID utas yang dilanjutkan",
          description:
            "UUID utas yang ingin dilanjutkan. Pesan baru akan masuk ke obrolan itu. Kosongkan untuk memulai utas baru.",
          placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        },
        rootFolderId: {
          label: "Folder penyimpanan",
          description:
            "Tempat menyimpan utas. Latar belakang mencakup semua eksekusi otomatis (Dreamer, Autopilot, tugas terjadwal). Privat adalah folder Anda. Bersama adalah folder tim. Mode samaran tidak menyimpan utas.",
          placeholder: "background",
          options: {
            background: "Latar belakang",
            private: "Privat",
            shared: "Bersama",
            public: "Publik",
            incognito: "Mode samaran (tanpa penyimpanan)",
          },
        },
        subFolderId: {
          label: "ID subfolder",
          description:
            "UUID opsional untuk subfolder di dalam folder utama. Gunakan hanya jika menata folder secara manual. Kosongkan saat memanggil ai-run dari kode, lewat alat AI, atau dalam proses otomatis maupun agen.",
          placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        },
        excludeMemories: {
          label: "Abaikan memori",
          description:
            "Jangan masukkan memori tersimpan ke konteks. Gunakan untuk bot publik atau tugas terpisah. Nilai bawaan: false.",
        },
      },
      response: {
        text: "Teks respons AI tanpa tag penalaran. Bernilai null jika model tidak menghasilkan keluaran.",
        promptTokens: "Token prompt yang terpakai (biaya input)",
        completionTokens: "Token respons yang dihasilkan (biaya output)",
        creditCost:
          "Kredit yang dipakai dalam eksekusi ini. Bernilai null dalam mode samaran.",
        threadId:
          "UUID utas tempat eksekusi disimpan. Bernilai null jika rootFolderId adalah 'incognito'. Gunakan untuk melanjutkan obrolan lewat appendThreadId.",
        lastAiMessageId:
          "UUID pesan terakhir asisten. Gunakan untuk membuat cabang atau merujuk ke respons itu.",
        threadTitle: "Judul utas yang dibuat otomatis",
        threadCreatedAt: "Waktu pembuatan utas (ISO 8601)",
        preCallResults: {
          title: "Hasil panggilan awal",
          routeId: "Alat yang dipanggil",
          succeeded: "Apakah panggilan berhasil",
          errorMessage: "Pesan kesalahan jika panggilan gagal",
        },
      },
      errors: {
        validation: {
          title: "Kesalahan validasi",
          description: "Parameter yang dikirim tidak valid",
        },
        unauthorized: {
          title: "Perlu masuk",
          description: "Autentikasi diperlukan",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Akses tidak diizinkan",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Rute atau sumber daya tidak ditemukan",
        },
        internal: {
          title: "Kesalahan server",
          description:
            "Terjadi kesalahan internal pada server saat menjalankan AI",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Terjadi gangguan jaringan saat menjalankan AI",
        },
        unknown: {
          title: "Kesalahan tak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        unsaved: {
          title: "Perubahan belum disimpan",
          description: "Konflik pada perubahan yang belum disimpan",
        },
        conflict: {
          title: "Konflik",
          description: "Terjadi konflik data",
        },
      },
      requireFavOrSkill:
        "Isi minimal salah satu dari favoriteId, skill, atau model (khusus CLI). Eksekusi memerlukan model dan skill yang bisa ditemukan.",
      skillNotFound:
        "Skill '{{skill}}' tidak ditemukan. Jika ini slug favorit, misalnya 'thea-cheap', gunakan --favoriteId alih-alih --skill.",
      success: {
        title: "Eksekusi AI selesai",
        description: "Agen AI berhasil menyelesaikan tugas",
      },
      backButton: {
        label: "Kembali",
      },
    },
  },
  route: {
    debug: {
      userObject: "Rute streaming AI: objek pengguna",
      extracted: "Rute streaming AI: nilai yang diambil",
    },
    errors: {
      invalidJson: "JSON dalam isi permintaan tidak valid",
      invalidRequestData: "Data permintaan tidak valid ({{issue}})",
      nativeAgentLocalOnly:
        "{{model}} hanya berjalan di mesin ini, dalam chat biasa. Tidak tersedia di mode penyamaran atau lewat koneksi jarak jauh.",
      nativeAgentQuotaExhausted:
        "Kuota langganan untuk {{model}} sudah habis sampai {{resetsAt}}. Pilih model lain atau tunggu sampai kuota pulih.",
      modelAdminOnly:
        "{{model}} tidak tersedia untuk akun Anda. Pilih model lain.",
      threadPostForbidden:
        "Anda tidak punya izin mengirim pesan di utas ini. Mulai obrolan baru untuk melanjutkan.",
      fileTypeNotAllowed: "Jenis file tidak diizinkan: {{fileType}}",
      uncensoredApiKeyMissing: "Kunci API Uncensored.ai belum dikonfigurasi",
      openrouterApiKeyMissing: "Kunci API OpenRouter belum dikonfigurasi",
      streamCreationFailed: "Gagal terhubung ke layanan AI. Coba lagi.",
      unknownError: "Terjadi kesalahan",
      creditValidationFailed: "Gagal memvalidasi saldo kredit",
      noIdentifier: "ID pengguna atau prospek belum diberikan",
      insufficientCredits:
        "Kredit tidak cukup. Permintaan ini memerlukan {{cost}}, sedangkan saldo Anda {{balance}}. Isi ulang atau pilih model yang lebih murah.",
      noResponseBody: "Tidak ada isi respons yang diterima dari stream",
      authenticationRequired:
        "Masuk untuk memakai folder yang tersimpan. Gunakan mode samaran untuk mengobrol tanpa identitas.",
    },
  },
  post: {
    title: "Obrolan AI dengan streaming",
    titleShort: "Obrolan AI",
    description:
      "Terima respons secara bertahap dari model obrolan seperti Claude, GPT, Gemini, Llama, dan lainnya. Mendukung teks, suara, lampiran file, dan alat yang dijalankan agen.",
    form: {
      title: "Konfigurasi obrolan AI",
      description: "Atur parameter dan pesan obrolan AI",
    },
    operation: {
      label: "Operasi",
      description: "Pilih tindakan untuk pesan ini",
      options: {
        send: "Kirim pesan",
        retry: "Kirim ulang pesan",
        edit: "Edit pesan",
        answerAsAi: "Balas sebagai AI",
      },
    },
    rootFolderId: {
      label: "Folder utama",
      description: "Konteks folder utama untuk pesan ini",
      options: {
        private: "Privat",
        shared: "Bersama",
        public: "Publik",
        incognito: "Mode samaran (tanpa penyimpanan)",
        background: "Latar belakang",
      },
    },
    subFolderId: {
      label: "Subfolder",
      description: "Subfolder opsional di dalam folder utama",
    },
    threadId: {
      label: "ID utas",
      description:
        "UUID utas tujuan pesan ini. Gunakan UUID yang valid. Jika belum punya, buat utas terlebih dahulu.",
    },
    userMessageId: {
      label: "ID pesan pengguna",
      description: "ID pesan pengguna yang dibuat klien",
    },
    parentMessageId: {
      label: "ID pesan induk",
      description: "ID pesan induk untuk membuat cabang atau utas",
    },
    leafMessageId: {
      label: "ID pesan terakhir di cabang",
      description:
        "ID pesan terakhir di cabang aktif. Dipakai untuk melacak cabang aktif tanpa mengandalkan URL.",
    },
    incognitoThreadTitle: {
      label: "Judul utas mode samaran",
      description:
        "Judul utas mode samaran saat ini. Klien mengirimkannya karena utas ini tidak tercatat di server.",
    },
    incognitoThreadDescription: {
      label: "Deskripsi utas mode samaran",
      description: "Deskripsi utas mode samaran saat ini",
    },
    messageHistory: {
      label: "Riwayat pesan",
      description: "Riwayat pesan opsional untuk mode samaran",
      item: {
        title: "Pesan",
        description: "Pesan obrolan dalam riwayat",
        role: {
          label: "Peran",
        },
        content: {
          label: "Isi",
        },
        metadata: {
          toolCall: {
            toolName: {
              label: "Nama alat",
            },
            args: {
              label: "Argumen alat",
            },
            result: {
              label: "Hasil alat",
            },
            error: {
              label: "Kesalahan alat",
            },
            executionTime: {
              label: "Waktu eksekusi (ms)",
            },
            creditsUsed: {
              label: "Kredit terpakai",
            },
          },
        },
      },
    },
    content: {
      label: "Isi pesan",
      description: "Isi pesan yang akan dikirim",
      placeholder: "Tulis pesan...",
    },
    role: {
      label: "Peran",
      description: "Peran pengirim pesan",
      options: {
        user: "Pengguna",
        assistant: "Asisten",
        system: "Sistem",
        tool: "Alat",
        error: "Kesalahan",
      },
    },
    model: {
      label: "Model",
      description: "Model AI yang digunakan untuk membuat respons",
    },
    skill: {
      label: "Skill",
      description:
        'ID atau slug dari daftar skill, bisa berbentuk slug__variant. Kosongkan atau pilih "default" jika tidak memakai skill. ID yang tidak dikenal akan memakai setelan bawaan.',
    },
    systemPrompt: {
      label: "Prompt sistem",
      description: "Instruksi sistem opsional",
      placeholder: "Masukkan prompt sistem...",
      now: "sekarang",
      minutesAgo: "{{minutes}} mnt lalu",
      hoursAgo: "{{hours}} jam lalu",
      daysAgo: "{{days}} hari lalu",
    },
    enableSearch: {
      label: "Aktifkan penelusuran web",
      description: "Izinkan AI menelusuri web untuk mencari informasi terkini",
    },
    timezone: {
      label: "Zona waktu",
      description:
        "Zona waktu pengguna agar stempel waktu tetap konsisten di cache",
    },
    imageSize: {
      label: "Ukuran gambar",
      description:
        "Ukuran gambar yang dihasilkan (misalnya square, landscape, portrait)",
    },
    imageQuality: {
      label: "Kualitas gambar",
      description: "Setelan kualitas gambar yang dihasilkan (standard atau hd)",
    },
    musicDuration: {
      label: "Durasi musik",
      description: "Durasi klip audio yang dihasilkan",
    },
    favoriteConfig: {
      label: "Konfigurasi favorit",
      description:
        "Konfigurasi lengkap favorit aktif, termasuk pilihan model, konfigurasi alat, dan setelan konteks. Gunakan null jika tidak ada favorit aktif agar skill atau sistem memakai setelan bawaannya.",
    },
    enabledToolIds: {
      label: "ID alat yang aktif",
      description: "Daftar ID alat AI yang diaktifkan untuk obrolan ini",
    },
    toolConfirmation: {
      label: "Konfirmasi alat",
      description:
        "Jawaban pengguna atas permintaan konfirmasi penggunaan alat",
      success: "Konfirmasi alat berhasil diproses",
      messageId: {
        label: "ID pesan",
        description: "ID pesan yang memuat panggilan alat",
      },
      confirmed: {
        label: "Dikonfirmasi",
        description: "Apakah pengguna menyetujui eksekusi alat",
      },
      updatedArgs: {
        label: "Argumen terbaru",
        description: "Argumen baru yang opsional untuk panggilan alat",
      },
      errors: {
        messageNotFound: "Pesan alat tidak ditemukan",
        toolCallMissing: "Metadata ToolCall tidak ada",
        toolNotFound: "Alat tidak ditemukan",
      },
    },
    resumeToken: {
      label: "Token untuk melanjutkan",
      description: "Token untuk melanjutkan streaming yang terputus",
    },
    voiceMode: {
      language: "Bahasa yang digunakan",
      label: "Mode suara",
      description: "Konfigurasi interaksi lewat suara",
      enabled: {
        label: "Aktifkan mode suara",
        description:
          "Aktifkan interaksi suara dengan mengubah teks menjadi ucapan",
      },
      voice: {
        label: "Suara",
        description:
          'Pilih jenis suara untuk membacakan teks. Gunakan "voices.MALE" untuk suara pria atau "voices.FEMALE" (bawaan) untuk suara wanita.',
        male: "Suara pria",
        female: "Suara wanita",
      },
    },
    audioInput: {
      language: "Bahasa transkripsi",
      title: "Input audio",
      description: "Unggah file audio untuk mode percakapan suara",
      file: {
        label: "File audio",
        description: "File audio untuk ditranskripsi dan diproses",
      },
    },
    attachments: {
      label: "Lampiran file",
      description:
        "File yang dilampirkan ke pesan, seperti gambar atau dokumen",
    },
    executionContext: {
      label: "Konteks eksekusi",
      description:
        "Cara streaming dijalankan: local, remote relay, atau inference-provider. Permintaan obrolan biasa menggunakan local (bawaan).",
    },
    response: {
      title: "Respons streaming",
      description: "Respons AI yang dikirim bertahap",
      success: "Streaming selesai",
      messageId: "ID pesan",
      threadId: "ID utas",
      totalTokens: "Total token yang digunakan",
      finishReason: "Alasan selesai",
      lastAiMessageContent: "Isi pesan terakhir AI",
      lastGeneratedMediaUrl: "URL media yang dihasilkan",
      totalCreditsDeducted: "Kredit yang dipotong",
    },
    errors: {
      unauthorized: {
        title: "Perlu masuk",
        description: "Autentikasi diperlukan untuk streaming AI",
      },
      validation: {
        title: "Kesalahan validasi",
        description: "Parameter permintaan yang dikirim tidak valid",
      },
      server: {
        title: "Kesalahan server",
        description: "Terjadi kesalahan internal pada server",
      },
      unknown: {
        title: "Kesalahan tak dikenal",
        description: "Terjadi kesalahan yang tidak diketahui",
      },
      network: {
        title: "Gangguan jaringan",
        description: "Terjadi gangguan jaringan saat streaming",
      },
      serviceUnavailable: {
        title: "Instans jarak jauh tidak tersedia",
        description:
          "Gagal menghubungi instans terhubung yang dibutuhkan utas ini",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda tidak memiliki akses ke streaming AI",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Endpoint streaming AI tidak ditemukan",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Simpan perubahan terlebih dahulu",
      },
      conflict: {
        title: "Konflik",
        description: "Terjadi konflik data saat streaming",
      },
    },
    success: {
      title: "Berhasil",
      description: "Streaming AI berhasil dibuat",
    },
  },
  enums: {
    role: {
      user: "Pengguna",
      assistant: "Asisten",
      system: "Sistem",
    },
  },
  streamingErrors: {
    aiStream: {
      error: {
        apiKey: {
          missing: "Kunci API OpenAI belum tersedia",
          invalid: "Kunci API OpenAI tidak valid",
        },
        configuration: "Kesalahan konfigurasi streaming AI",
        processing: "Terjadi kesalahan saat memproses streaming AI",
      },
    },
  },
  debugView: {
    systemPromptTitle: "Prompt sistem",
    copied: "Tersalin!",
  },
  errorTypes: {
    streamError: "Kesalahan streaming",
  },
  errorThread: {
    title: "Kesalahan",
  },
  error: {
    title: "Kesalahan streaming",
  },
  info: {
    streamInterrupted:
      "Pembuatan respons dihentikan. Bagian yang sudah dihasilkan tersimpan.",
    repetitionLoop:
      "Dihentikan: model macet dan terus mengulang hal yang sama. Jawaban sampai titik itu tersimpan.",
    billingFailed:
      "Respons terhenti karena kami gagal memotong kredit. Data tetap tersimpan. Tunggu sebentar, lalu kirim ulang pesan.",
    budgetExceeded:
      "Tugas latar belakang terhenti karena mencapai batas kredit. Naikkan batas di menu Batas anggaran tugas untuk melanjutkan.",
    taskWatchdog:
      "Pemantau tugas menghentikan eksekusi ini karena melampaui batas waktu, langkah, atau jumlah panggilan alat.",
    turnOutputLimit:
      "Jawaban mencapai batas panjang. Pilih Lanjutkan untuk menyambung dari bagian terakhir.",
    turnStepLimit:
      "AI berhenti setelah {{steps}} langkah. Ketik “lanjutkan” untuk menyambung dari langkah terakhir.",
    raiseTurnStepLimit: "Naikkan batas langkah di Pengaturan obrolan",
    turnCreditLimit:
      "AI berhenti sementara: jawaban ini sudah memakai {{used}} kredit (batas: {{limit}}). Ketik “lanjutkan” untuk menyambung dari langkah terakhir.",
    raiseTurnCreditLimit: "Ubah batas kredit di Pengaturan obrolan",
    repeatedToolCall:
      "AI berhenti sementara: ia memanggil “{{tool}}” {{count}} kali dengan input yang sama dan selalu mendapat hasil yang sama. Ketik “lanjutkan” agar ia mencoba cara lain, atau beri tahu apa yang harus dilakukan.",
  },
  errors: {
    toolExecutionError: "Alat gagal berjalan dengan semestinya. Coba lagi.",
    toolExecutionErrorDetail: "Kesalahan alat: {{error}}",
    toolExecutionFailed: "Alat gagal dijalankan. Coba lagi.",
    toolDisabledByUser: "Pengguna menonaktifkan alat ini. Jangan panggil lagi.",
    userDeclinedTool: "Eksekusi alat dibatalkan.",
    streamError: "Respons AI gagal diselesaikan. Coba lagi.",
    pendingToolCall:
      "Ada alat yang masih berjalan di latar belakang. Tunggu sampai selesai untuk melanjutkan.",
    streamProcessingError: "Respons AI gagal diproses. Coba lagi.",
    timeout: "AI berhenti merespons. Coba lagi.",
    providerFirstTokenTimeout:
      "{{model}} sedang lambat merespons. Coba lagi atau pilih model lain.",
    providerStallTimeout:
      "{{model}} berhenti merespons. Coba lagi atau pilih model lain.",
    providerStallTimeoutPartial:
      "{{model}} berhenti di tengah jawaban. Bagian yang sudah ada tersimpan. Lanjutkan, coba lagi, atau pilih model lain.",
    noResponse: "AI tidak menghasilkan respons. Coba lagi.",
    creditBudgetReached:
      "Kredit habis. Jawaban berhenti saat saldo habis. Isi ulang untuk melanjutkan.",
    emptyAnswer:
      "Model selesai tanpa menulis jawaban. Anda hanya membayar biaya dari penyedia, tanpa biaya platform. Coba lagi atau pilih model lain.",
    outputLimitBeforeAnswer:
      "Model mencapai batas output sebelum menulis jawaban. Pemakaian model ini bebas biaya platform. Persingkat prompt atau pilih model lain.",
    outputLimitBeforeAnswerBilled:
      "Model mencapai batas keluaran sebelum sempat menjawab. Percobaan ini memakai kredit. Persingkat pesan atau pilih model lain.",
    emptyAnswerFree:
      "Model selesai tanpa menulis jawaban. Anda tidak dikenai biaya. Coba lagi atau pilih model lain.",
    outputLimitBeforeAnswerFree:
      "Model mencapai batas output sebelum menulis jawaban. Anda tidak dikenai biaya. Persingkat prompt atau pilih model lain.",
    contentFiltered:
      "Filter konten penyedia memblokir respons ini. Coba model lain.",
    contextTooLong:
      "Pesan melebihi kapasitas konteks model ini. Persingkat pesan, mulai obrolan baru, atau pilih model dengan kapasitas konteks yang lebih besar.",
    providerRequestTooLarge:
      "Permintaan melebihi batas ukuran penyedia ini. Persingkat obrolan, hapus lampiran besar, atau ganti model.",
    providerInvalidImage:
      "Model ini gagal membaca gambar di obrolan ini. Unggah ulang dalam format JPEG atau PNG, atau mulai obrolan baru.",
    imageTooLarge:
      "Ukuran gambar ini melebihi batas model. Kirim gambar yang lebih kecil lalu coba lagi.",
    malformedToolCall:
      "Model mengirim panggilan alat yang tidak valid sehingga alat tidak dijalankan. Tekan Lanjutkan agar model mencobanya lagi.",
    providerBusy:
      "Model ini sedang kewalahan. Coba lagi beberapa saat atau pilih model lain.",
    modelRetired:
      "{{model}} sudah dihentikan. Pilih model lain untuk melanjutkan.",
    modelUnavailable:
      "Model AI yang dipilih sedang tidak tersedia. Coba model lain.",
    providerCreditsUnavailable:
      "Kredit API penyedia model ini habis. Pilih model lain untuk melanjutkan.",
    rateLimitExceeded:
      "Terlalu banyak permintaan. Tunggu sebentar, lalu coba lagi.",
    insufficientCredits:
      "Kredit tidak cukup untuk menyelesaikan permintaan ini.",
    balanceStoppedBeforeAnswer:
      "Kredit habis sebelum jawaban ditulis. Jawabannya butuh {{cost}} kredit, sisa kreditmu {{balance}}. Isi ulang atau pilih model yang lebih murah, lalu kirim lagi.",
    connectionFailed:
      "Gagal terhubung ke layanan AI. Periksa koneksi Anda dan coba lagi.",
    upstreamConnectionClosed:
      "Sambungan ke penyedia AI terputus di tengah respons. Coba lagi atau pilih model lain.",
    invalidRequest:
      "Permintaan tidak valid. Periksa isian Anda lalu coba lagi.",
    compactingStreamError:
      "Batas konteks tercapai. Obrolan ini terlalu panjang untuk diringkas otomatis. Buat cabang dari pesan sebelumnya, pilih model dengan kapasitas konteks lebih besar, atau ubah batas konteks di pengaturan favorit.",
    compactingStreamErrorExpensive:
      "Batas konteks tercapai ({{tokens}} token). Anda bisa memperbesar kapasitas konteks, tetapi biayanya mungkin tinggi. Coba buat cabang dari pesan sebelumnya atau ganti model dulu.",
    compactingException:
      "Riwayat obrolan gagal diringkas. Buat cabang dari pesan sebelumnya atau pilih model lain.",
    compactingRebuildFailed:
      "Obrolan gagal disusun kembali setelah diringkas. Coba buat cabang dari pesan sebelumnya.",
    unexpectedError: "Terjadi kesalahan tak terduga: {{error}}. Coba lagi.",
  },
  modelRetiredNotice:
    "{{model}} sudah dihentikan. Penggantinya adalah {{successor}}. Riwayat obrolan Anda masih tersimpan.",
  headless: {
    errors: {
      // Thrown when runHeadlessAiStream() is called without a resolvable model+skill.
      // Either pass model+skill directly, or pass favoriteId pointing to a favorite
      // that has a MANUAL or FILTERS modelSelection (not SKILL_BASED with no skill).
      missingModelOrSkill:
        "model atau skill diperlukan. Berikan salah satunya secara langsung atau masukkan favoriteId yang mengarah ke pilihan model yang tersedia.",
      favoriteNotFound: "Favorit tidak ditemukan atau bukan milik pengguna ini",
      ambiguousModel: "Pilih salah satu: model langsung atau favorit/skill",
    },
  },
  providers: {
    uncensoredHandler: {
      errors: {
        apiError: "Kesalahan API Uncensored.ai ({{status}}): {{errorText}}",
      },
    },
  },
  onboarding: {
    signin: {
      title: "Simpan pengaturan Anda",
      subtitle:
        "Cukup masuk sekali. Semua yang Anda siapkan di sini bisa dibuka di perangkat lain.",
      benefits: {
        sync: {
          title: "Sinkron di semua perangkat",
          body: "Asisten pendamping, spesialis, dan obrolan Anda tersedia di setiap perangkat yang Anda gunakan.",
        },
        keep: {
          title: "Simpan hasil kerja Anda",
          body: "Pengaturan tamu hanya tersimpan di browser ini. Masuk agar pengaturan tetap tersimpan.",
        },
        private: {
          title: "Privat sejak awal",
          body: "Anda selalu memegang kendali atas data dan tingkat penyaringan konten.",
        },
      },
      cta: "Masuk atau buat akun",
      continueAsGuest: "Lanjut sebagai tamu",
      note: "Anda bisa masuk dari menu kapan saja.",
    },
    setup: {
      title: "Siapkan AI Anda",
      subtitle:
        "Pilih siapa yang ingin Anda ajak bicara. Tambahkan spesialis jika perlu. Semua bisa diubah nanti.",
      arrivalTitle: "Mulai dengan {{skill}}",
      arrivalSubtitle:
        "{{skill}} menjawab di obrolan ini. Asisten pendamping Anda menangani sisanya.",
      arrivalLabel: "Skill Anda",
      arrivalBadge: "Sudah termasuk",
      companionLabel: "Asisten pendamping Anda",
      specialistsLabel: "Tambahkan spesialis",
      optional: "opsional",
      start: "Mulai mengobrol",
      saving: "Menyiapkan...",
      failed: "Pengaturan gagal disimpan. Periksa koneksi Anda dan coba lagi.",
      retry: "Coba lagi",
      noProviderAvailable:
        "Belum ada penyedia AI yang dikonfigurasi. Tambahkan OPENROUTER_API_KEY atau aktifkan Claude Code (CLAUDE_CODE_ENABLED=true) untuk melanjutkan.",
    },
    usecases: {
      coding: "Pemrograman dan teknologi",
      research: "Riset dan analisis",
      writing: "Menulis dan menyunting",
      business: "Bisnis dan strategi",
      creative: "Kreasi dan cerita",
      learning: "Belajar dan studi",
      health: "Kesehatan dan karier",
      controversial: "Berpikir bebas",
      roleplay: "Bermain peran dan karakter",
    },
  },
  mediaCompatibility: {
    attachmentBridge:
      "{{model}} bisa memakai deskripsi teks lampiran ini. Ganti model untuk memakai file aslinya.",
    attachmentUnsupported: "{{model}} tidak bisa membuka lampiran ini.",
    imageTool:
      "{{model}} bisa membuat gambar lewat alat pembuat gambar. Anda juga bisa beralih ke model pembuat gambar.",
    imageUnsupported:
      "{{model}} tidak bisa membuat gambar di sini. Gunakan model pembuat gambar untuk melanjutkan.",
    switchModel: "Beralih ke {{model}}",
    openImageGenerator: "Buka pembuat gambar",
    providerMediaUnsupported:
      "Penyedia gagal mengirim lampiran ke model ini. Ganti model untuk mencoba lagi.",
  },
  input: {
    placeholder: "Tulis pesan...",
    imagePlaceholder: "Jelaskan gambar yang ingin dibuat...",
    audioPlaceholder: "Jelaskan audio atau musik yang ingin dibuat...",
    noPermission: "Anda tidak memiliki izin untuk mengirim pesan di sini",
    signInToPost: {
      title: "Buat akun gratis untuk mengirim pesan",
      description:
        "Siapa pun bisa membaca utas publik. Buat akun gratis untuk membuka utas atau membalas. Setelah itu, Anda langsung kembali ke sini.",
    },
    noCredits: {
      title: "Kredit habis",
      addCredits: "Tambah kredit",
      description: "Saldo Anda kosong. Isi ulang untuk melanjutkan obrolan.",
    },
    creditsLoadFailed: {
      title: "Saldo gagal dimuat.",
      retry: "Coba lagi",
    },
    insufficientCredits: {
      title: "Kredit tidak cukup (butuh {{cost}}, tersedia {{balance}})",
      description: "Isi ulang atau pilih model yang lebih murah.",
    },
    noModel: {
      title: "Belum ada model yang dipilih",
      description:
        "Pilih model terlebih dahulu. Jika daftar kosong, periksa kunci API penyedia Anda.",
    },
    keyboardShortcuts: {
      enter: "Enter",
      toSend: "untuk mengirim",
      shiftEnter: "Shift+Enter",
      forNewLine: "untuk baris baru",
      ctrlV: "Ctrl+V",
      orPasteFiles: "atau tempel file",
    },
    speechInput: {
      transcribing: "Mentranskripsi...",
    },
    attachments: {
      uploadFile: "Lampirkan file",
      attachedFiles: "File terlampir",
      addMore: "Tambah lagi",
      unreadable:
        "Browser Anda gagal membaca lampiran. Hapus lampiran lalu pilih kembali filenya.",
    },
  },
  outOfCredits: {
    dismiss: "Tutup",
    dailyLimit: {
      title: "Batas gratis hari ini tercapai",
      requestTitle: "Pesan ini melebihi batas gratis hari ini",
      whyRequest:
        "Pesan ini memerlukan sekitar {{required}} kredit. Saat ini Anda bisa memakai {{remaining}} kredit gratis.",
      whyCaller:
        "Kredit gratis memiliki batas harian per perangkat dan jaringan.",
      whyPool:
        "Semua pengunjung berbagi satu batas kredit gratis harian. Jatah hari ini sudah habis.",
      whyNewcomers:
        "Jatah gratis hari ini hampir habis. Sisanya untuk orang yang baru pertama kali datang.",
      kept: "{{balance}} kredit gratis tetap milik Anda dan bisa dipakai lagi pukul {{time}} ({{relative}}).",
      keptNoBalance:
        "Kredit gratis tetap milik Anda dan bisa dipakai lagi pukul {{time}} ({{relative}}).",
      lighterFits: "Jatah hari ini masih cukup untuk {{model}}.",
      pickLighter: "Pilih model yang lebih hemat",
      guestPlan:
        "Ingin lanjut sekarang? Buat akun gratis untuk memilih paket. Kredit berbayar langsung bisa dipakai.",
    },
    inFlight: {
      title: "Respons masih diproses",
      description:
        "Respons ini memakai kredit gratis Anda. Tunggu sampai selesai, lalu kirim lagi.",
    },
    guest: {
      title: "Kredit gratis habis",
      description:
        "Dapatkan {{signedIn}} kredit per bulan dengan akun gratis, atau {{max}} jika berlangganan buletin. Setelah membuat akun, Anda langsung kembali ke obrolan ini.",
      privacy:
        "Cukup email untuk masuk. Tanpa nomor telepon, kartu, atau pelacak pihak ketiga.",
      signUp: "Buat akun gratis",
      haveAccount: "Sudah punya akun?",
      logIn: "Masuk",
    },
    member: {
      title: "Kredit Anda habis",
      shortTitle: "Kredit tidak cukup untuk pesan ini",
      shortDescription:
        "Saldo Anda {{balance}} kredit. Setiap pesan di obrolan panjang memerlukan lebih banyak kredit. Mulai obrolan baru, pilih model yang lebih murah, atau isi ulang.",
      description:
        "Kredit gratis terisi lagi pada {{date}}. Pilih paket untuk langsung melanjutkan obrolan.",
      subscriberDescription:
        "Kredit paket diperbarui pada {{date}}. Butuh lebih banyak sebelum tanggal itu? Isi ulang atau pilih paket yang lebih tinggi.",
      orTopUp: "Ingin langsung lanjut?",
      newsletter: {
        title: "+{{bonus}} kredit gratis setiap bulan",
        consent:
          "Langganan buletin dengan {{email}} untuk mendapat kabar produk dan model baru. Anda bisa berhenti kapan saja. Kami akan mengirim tautan konfirmasi terlebih dahulu.",
        claim: "Langganan untuk +{{bonus}}/bulan",
        claiming: "Mengirim...",
        pending:
          "Buka kotak masuk {{email}} dan klik tautan konfirmasi untuk mendapat +{{bonus}} kredit per bulan.",
      },
    },
  },
  imageGen: {
    sizeSquare: "Persegi (1024×1024)",
    sizeLandscape: "Mendatar (1792×1024)",
    sizePortrait: "Tegak (1024×1792)",
    qualityStandard: "Standar",
    qualityHD: "HD",
  },
  audioGen: {
    durationShort: "Pendek (~8 dtk)",
    durationMedium: "Sedang (~15 dtk)",
    durationLong: "Panjang (~30 dtk)",
  },
  voiceMode: {
    unconfiguredTitle: "Suara belum dikonfigurasi",
    unconfiguredDescription:
      "Skill ini tidak mendukung pembacaan teks dengan suara.",
    callMode: "Mode panggilan",
    callModeDescription: "AI akan merespons dengan suara",
    tapToRecord: "Ketuk untuk merekam",
    recording: {
      paused: "Dijeda",
      resume: "Lanjutkan",
      pause: "Jeda",
    },
    callOverlay: {
      listening: "Mendengarkan...",
    },
    actions: {
      cancel: "Batal",
      toInput: "Kembali ke kolom pesan",
      sendVoice: "Kirim pesan suara",
      retry: "Coba lagi",
      download: "Unduh audio",
      downloadHint: "Unduh file lalu lampirkan ke pesan berikutnya.",
    },
  },
  actions: {
    cancellingGeneration: "Membatalkan...",
    stopGeneration: "Hentikan",
    sendMessage: "Kirim",
    openThread: "Buka utas",
  },
  toolsButton: {
    title: "Alat AI",
    tools: "Alat",
  },
  config: {
    folders: {
      private: "Privat",
      shared: "Bersama",
      public: "Publik",
      background: "Latar belakang",
      incognito: "Mode samaran",
      remote: "Jarak jauh",
    },
  },
  models: { names: modelTranslations.names },
};
