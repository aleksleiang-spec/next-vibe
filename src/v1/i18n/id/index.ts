import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  promptCache: {
    label: "Cache prompt",
    description:
      "Simpan bagian awal prompt yang dipakai bersama ke cache. Durasi penyimpanan bisa diatur.",
  },
  category: "AI",

  tags: {
    api: "API yang kompatibel dengan OpenAI",
  },

  openai: {
    missingKey:
      "Kunci API belum disertakan. Kirim lewat 'Authorization: Bearer <key>' atau 'x-api-key: <key>'. Buat kunci melalui Setelan > Kunci API.",
    invalidKey:
      "Kunci API tidak valid atau sudah dicabut. Periksa kunci atau buat yang baru melalui Setelan > Kunci API.",
    authUnavailable:
      "Kunci API belum bisa diverifikasi saat ini. Kunci Anda tidak ditolak. Coba lagi dalam {{seconds}} detik.",
    modelNotFound:
      "Model '{{model}}' tidak ada atau tidak tersedia untuk Anda. Lihat model yang tersedia lewat GET /v1/models.",
    paidRequired:
      "Akses API tersedia setelah pembelian apa pun, mulai dari {{subPrice}} per bulan, atau jika tim kami memberi Anda kredit. Aktifkan di {{url}}.",
    imagesUnsupportedByModel:
      "Model ini tidak menerima gambar. Pilih model yang mendukung masukan gambar atau hapus gambarnya.",
    toolsUnsupportedByModel:
      "Model ini tidak mendukung pemanggilan alat. Pilih model yang mendukungnya atau hapus 'tools'.",
    badToolArguments:
      "Argumen panggilan alat '{{name}}' bukan JSON yang valid.",
    toolChoiceUnknown:
      "tool_choice merujuk ke '{{name}}' yang tidak tercantum di 'tools'.",
    toolMessageNeedsId: "Pesan alat {{param}} memerlukan tool_call_id.",
    nUnsupported: "Hanya n=1 yang didukung.",
    badImageUrl: "image_url harus berupa URL http(s) atau URL data: base64.",
    insufficientCredits:
      "Kredit kurang. Panggilan ini perlu sekitar {{cost}}, sedangkan saldo Anda {{balance}}. Isi ulang untuk melanjutkan.",
    rateLimited:
      "Kunci ini mengirim terlalu banyak permintaan dalam waktu singkat. Coba lagi dalam {{seconds}} detik.",
    tooManyStreams:
      "Terlalu banyak stream aktif pada kunci ini (batas {{limit}}). Tutup salah satunya atau coba lagi dalam {{seconds}} detik.",
    apiUnlockRequired:
      "Kredit yang dibayar dengan kartu bisa dipakai di API tanpa batas {{days}} hari setelah pembayaran kartu pertama (pada {{unlocksAt}} UTC), atau langsung setelah verifikasi identitas. Sampai saat itu, API menagih paling banyak {{cap}} kredit per hari, dan jatah hari ini sudah habis (diatur ulang {{resetsAt}} UTC). Chat di aplikasi tidak dibatasi. Buka aksesnya sekarang di {{url}}.",
    apiUnlockRequiredNoId:
      "Kredit yang dibayar dengan kartu membuka pemakaian API tanpa batas {{days}} hari setelah pembayaran kartu pertama (pada {{unlocksAt}} UTC). Sampai saat itu API menagih maksimal {{cap}} kredit per hari, dan jatah hari ini sudah habis (reset {{resetsAt}} UTC). Chat di aplikasi tidak dibatasi. Detail di {{url}}.",
    apiUnlockRejected:
      "Pemakaian API di akun ini dibatasi {{cap}} kredit per hari karena verifikasi identitasnya ditolak. Jatah hari ini sudah habis (reset {{resetsAt}} UTC). Chat di aplikasi tidak dibatasi. Minta peninjauan di {{url}}.",
    apiUnlockAfterRefund:
      "Ada pembayaran kartu di akun ini yang di-refund atau disengketakan, jadi API menagih maksimal {{cap}} kredit per hari sampai {{days}} hari setelah pembayaran kartu berikutnya. Jatah hari ini sudah habis (reset {{resetsAt}} UTC). Chat di aplikasi tidak dibatasi. Detail di {{url}}.",
    keySpendLimitReached:
      "Kunci ini sudah mencapai batas bulanan {{limit}} kredit (terpakai {{spent}}). Kunci bisa dipakai lagi pada {{resetsAt}}. Batas juga bisa dinaikkan di {{url}}.",
    upstreamRateLimited:
      "Penyedia model sedang membatasi laju permintaan: {{error}}",
    upstreamFailed: "Terjadi kesalahan di penyedia model: {{error}}",
    balanceCheckFailed:
      "Saldo kredit belum bisa diverifikasi. Permintaan belum dijalankan. Coba lagi.",
  },

  models: {
    get: {
      title: "Model yang kompatibel dengan OpenAI",
      titleShort: "Model v1",
      description:
        "Tampilkan model yang bisa dipanggil dengan kunci API Anda. Daftar memakai format OpenAI. Gunakan Authorization: Bearer <key> untuk autentikasi.",
      response: { object: "Jenis objek" },
      success: {
        title: "Daftar model siap",
        description: "Model yang tersedia untuk kunci API ini",
      },
    },
  },

  completions: {
    post: {
      title: "Respons obrolan yang kompatibel dengan OpenAI",
      titleShort: "Respons obrolan v1",
      description:
        "Panggil model apa pun dengan format OpenAI Chat Completions. Biaya dipotong dari saldo kredit sesuai tarif obrolan. Mendukung stream: true.",
      fields: {
        model: {
          label: "Model",
          description: "ID model dari GET /v1/models",
        },
        messages: {
          label: "Pesan",
          description: "Array pesan OpenAI (system, user, assistant)",
        },
        stream: {
          label: "Streaming",
          description: "Kirim jawaban sebagai server-sent events",
        },
        streamOptions: {
          label: "Opsi streaming",
          description:
            "{ include_usage: true } menambahkan data pemakaian di akhir stream",
        },
        maxTokens: {
          label: "Batas token",
          description: "Batas jumlah token yang dihasilkan",
        },
        maxCompletionTokens: {
          label: "Batas token jawaban",
          description:
            "Fungsinya sama dengan max_tokens dan nilainya diprioritaskan",
        },
        temperature: {
          label: "Suhu",
          description: "Suhu pengambilan sampel, dari 0 hingga 2",
        },
        topP: {
          label: "Top P",
          description: "Pengambilan sampel nukleus, dari 0 hingga 1",
        },
        stop: {
          label: "Henti",
          description: "Satu urutan henti atau daftar urutan henti",
        },
        n: {
          label: "Jumlah pilihan",
          description: "Hanya mendukung 1",
        },
        tools: {
          label: "Alat",
          description:
            "Alat fungsi OpenAI yang dapat dipanggil model: [{type:'function', function:{name, description, parameters}}]",
        },
        toolChoice: {
          label: "Pilihan alat",
          description:
            "none, auto, required, atau {type:'function', function:{name}}",
        },
        parallelToolCalls: {
          label: "Panggilan alat paralel",
          description:
            "Diterima untuk kompatibilitas. Model yang menentukan penggunaannya.",
        },
      },
      response: { object: "Jenis objek" },
      success: {
        title: "Jawaban sudah dibuat",
        description: "Model sudah menjawab",
      },
    },
  },

  responses: {
    previousResponseUnsupported:
      "previous_response_id tidak didukung karena respons tidak disimpan. Kirim seluruh percakapan lewat 'input' dengan store: false. Codex CLI melakukannya secara bawaan.",
    badInputItem:
      "{{param}} tidak dapat dipakai. Gambar harus memakai URL http(s) atau URL data: base64. Item alat perlu call_id.",
    post: {
      title: "API OpenAI Responses",
      titleShort: "Respons v1",
      description:
        "Panggil model apa pun dengan format OpenAI Responses yang dipakai Codex CLI. Kirim seluruh percakapan di input karena riwayat tidak disimpan. Mendukung streaming, alat function, custom, dan local_shell, serta item penalaran.",
      fields: {
        model: { label: "Model", description: "ID model dari GET /v1/models" },
        input: {
          label: "Masukan",
          description:
            "String atau percakapan dalam bentuk item Responses (message, function_call, function_call_output, reasoning, ...)",
        },
        instructions: {
          label: "Instruksi",
          description: "Instruksi sistem untuk model",
        },
        stream: {
          label: "Streaming",
          description:
            "Kirim jawaban sebagai server-sent events berformat Responses",
        },
        tools: {
          label: "Alat",
          description:
            "Alat function, custom, dan local_shell. Alat yang berjalan di penyedia (web_search, ...) dilewati.",
        },
        toolChoice: {
          label: "Pilihan alat",
          description: "none, auto, required, atau {type:'function', name}",
        },
        parallelToolCalls: {
          label: "Panggilan alat paralel",
          description:
            "Diterima untuk kompatibilitas. Model yang menentukan penggunaannya.",
        },
        maxOutputTokens: {
          label: "Batas token keluaran",
          description: "Batas jumlah token yang dihasilkan",
        },
        temperature: {
          label: "Suhu",
          description: "Suhu pengambilan sampel, dari 0 hingga 2",
        },
        topP: {
          label: "Top P",
          description: "Pengambilan sampel nukleus, dari 0 hingga 1",
        },
        reasoning: {
          label: "Penalaran",
          description:
            "Diterima untuk kompatibilitas. Model penalaran tetap mengembalikan item penalaran.",
        },
        text: {
          label: "Format teks",
          description:
            "Gunakan {format:{type:'json_schema', schema}} untuk meminta keluaran JSON",
        },
        store: {
          label: "Simpan respons",
          description: "Selalu kirim false. Respons tidak disimpan.",
        },
        previousResponseId: {
          label: "ID respons sebelumnya",
          description: "Kolom ini tidak didukung. Kirim seluruh percakapan.",
        },
        include: {
          label: "Sertakan",
          description:
            "Diterima untuk kompatibilitas. Item penalaran selalu memuat encrypted_content agar dapat diputar ulang.",
        },
      },
      response: { object: "Jenis objek" },
      success: {
        title: "Respons sudah dibuat",
        description: "Model sudah menjawab",
      },
    },
  },

  messages: {
    badContentBlock:
      "{{param}} berisi blok konten yang tidak dapat dipakai. Gambar harus dalam base64 atau URL http(s).",
    post: {
      title: "API Anthropic Messages",
      titleShort: "Pesan v1",
      description:
        "Panggil model apa pun dengan format Anthropic Messages yang dipakai Claude Code. Kirim kunci lewat x-api-key atau Authorization: Bearer. Mendukung streaming, pemanggilan alat, dan blok penalaran.",
      fields: {
        model: {
          label: "Model",
          description:
            "ID model dari GET /v1/models. ID Claude seperti claude-sonnet-4-5-20250929 dipetakan ke model Claude yang sesuai.",
        },
        messages: {
          label: "Pesan",
          description:
            "Pesan Anthropic: giliran user dan assistant berisi blok text, image, tool_use, tool_result, dan thinking",
        },
        system: {
          label: "Sistem",
          description: "Prompt sistem berupa string atau blok teks",
        },
        maxTokens: {
          label: "Batas token",
          description: "Batas jumlah token yang dihasilkan",
        },
        stream: {
          label: "Streaming",
          description:
            "Kirim jawaban sebagai server-sent events berformat Anthropic",
        },
        tools: {
          label: "Alat",
          description:
            "Alat di klien: [{name, description, input_schema}]. Alat di server (web_search, ...) dilewati.",
        },
        toolChoice: {
          label: "Pilihan alat",
          description: "{type: auto | any | none | tool, name}",
        },
        stopSequences: {
          label: "Urutan henti",
          description: "String yang mengakhiri jawaban",
        },
        temperature: {
          label: "Suhu",
          description: "Suhu pengambilan sampel",
        },
        topP: {
          label: "Top P",
          description: "Pengambilan sampel nukleus, dari 0 hingga 1",
        },
        thinking: {
          label: "Penalaran",
          description:
            "Diterima untuk kompatibilitas. Model penalaran tetap mengembalikan blok thinking.",
        },
      },
      response: { type: "Jenis objek" },
      success: {
        title: "Pesan sudah dibuat",
        description: "Model sudah menjawab",
      },
    },
  },

  countTokens: {
    post: {
      title: "Hitung token Anthropic",
      titleShort: "Hitung token v1",
      description:
        "Perkirakan jumlah token masukan untuk permintaan Anthropic Messages. Model tidak dipanggil dan saldo kredit tidak terpotong.",
      fields: {
        action: {
          label: "Tindakan",
          description: "Selalu gunakan count_tokens",
        },
        model: { label: "Model", description: "ID model" },
        messages: { label: "Pesan", description: "Pesan Anthropic" },
        system: { label: "Sistem", description: "Prompt sistem" },
        tools: { label: "Alat", description: "Definisi alat" },
      },
      response: { inputTokens: "Token masukan" },
      success: {
        title: "Token sudah dihitung",
        description: "Perkiraan jumlah token masukan",
      },
    },
  },

  embeddings: {
    post: {
      title: "Embedding yang kompatibel dengan OpenAI",
      titleShort: "Embedding v1",
      description:
        "Ubah teks menjadi vektor untuk pencarian, RAG, dan pengelompokan. Format embedding OpenAI menerima satu atau beberapa masukan per panggilan. Biaya mengikuti tarif penyedia ditambah margin.",
      fields: {
        model: {
          label: "Model",
          description:
            "ID model embedding dari GET /v1/models (modality: embedding), misalnya text-embedding-3-small atau baai/bge-m3",
        },
        input: {
          label: "Masukan",
          description: "Satu string atau array berisi maksimal 2048 string",
        },
        dimensions: {
          label: "Dimensi",
          description:
            "Vektor yang lebih pendek untuk model yang mendukungnya (text-embedding-3, Qwen3, Gemini)",
        },
        encodingFormat: {
          label: "Format pengodean",
          description: "float (bawaan) atau base64 (float32 little-endian)",
        },
        user: {
          label: "Pengguna",
          description:
            "ID pengguna akhir Anda. Diterima untuk kompatibilitas dan tidak disimpan.",
        },
      },
      response: { object: "Jenis objek" },
      success: {
        title: "Embedding sudah dibuat",
        description: "Satu vektor per masukan, sesuai urutan masukan",
      },
    },
    errors: {
      modelNotFound:
        "Model embedding '{{model}}' tidak tersedia. Lihat daftar model lewat GET /v1/models (modality: embedding), misalnya text-embedding-3-small atau baai/bge-m3.",
      unavailable:
        "Embedding belum dikonfigurasi di instans ini. Saldo kredit tidak terpotong.",
      dimensionsTooLarge:
        "{{model}} menghasilkan maksimal {{max}} dimensi. Permintaan Anda berisi {{dimensions}}.",
      inputTooLong:
        "Masukan {{index}} berisi sekitar {{tokens}} token. {{model}} menerima maksimal {{limit}} token per masukan. Pecah masukan tersebut.",
      callTooLarge:
        "Total panggilan ini sekitar {{tokens}} token. Batasnya {{limit}} per panggilan. Kurangi jumlah masukan per panggilan.",
      rejected:
        "Penyedia menolak masukan: {{error}}. Saldo kredit tidak terpotong.",
    },
  },

  media: {
    images: {
      generations: {
        title: "Pembuatan gambar yang kompatibel dengan OpenAI",
        titleShort: "Gambar v1",
        description:
          "Buat gambar dengan model gambar dari GET /v1/models. Format gambar OpenAI: url (bertanda tangan, berlaku 7 hari) atau b64_json. Biaya dihitung per gambar.",
        success: {
          title: "Gambar sudah dibuat",
          description: "Gambar tersimpan dan tautannya tersedia",
        },
      },
      edits: {
        title: "Pengeditan gambar yang kompatibel dengan OpenAI",
        titleShort: "Edit gambar v1",
        description:
          "Edit satu gambar dengan prompt pada model yang menerima masukan gambar. Unggah lewat kolom multipart 'image' atau kirim 'image_url'. Biaya dihitung per gambar.",
        success: {
          title: "Gambar sudah diedit",
          description: "Hasil edit tersimpan dan tautannya tersedia",
        },
      },
    },
    speech: {
      title: "Sintesis suara yang kompatibel dengan OpenAI",
      titleShort: "Sintesis suara v1",
      description:
        "Ubah teks menjadi ucapan. Respons berisi data audio dalam format mp3 secara bawaan. Biaya dihitung per karakter.",
      success: { title: "Ucapan sudah dibuat", description: "Berkas audio" },
    },
    transcriptions: {
      title: "Transkripsi yang kompatibel dengan OpenAI",
      titleShort: "Transkripsi v1",
      description:
        "Transkripsikan audio lewat kolom multipart 'file', maksimal 25 MB. Format yang tersedia: JSON, teks, SRT, WebVTT, atau JSON lengkap dengan segmen. Biaya dihitung per detik audio.",
      success: {
        title: "Audio sudah ditranskripsikan",
        description: "Hasil transkripsi",
      },
    },
    translations: {
      title: "Terjemahan audio yang kompatibel dengan OpenAI",
      titleShort: "Terjemahan v1",
      description:
        "Transkripsikan audio langsung ke bahasa Inggris dengan Whisper. Format dan biayanya sama dengan transkripsi.",
      success: {
        title: "Audio sudah diterjemahkan",
        description: "Transkrip bahasa Inggris",
      },
    },
    videos: {
      create: {
        title: "Buat video (asinkron)",
        titleShort: "Video v1",
        description:
          "Mulai tugas pembuatan video dengan format API video OpenAI. ID tugas langsung tersedia. Cek lewat GET /v1/videos/{id} dan unduh lewat GET /v1/videos/{id}/content. Biaya dikenakan saat video siap.",
        success: {
          title: "Tugas video masuk antrean",
          description: "Cek status lewat ID tugas",
        },
      },
      get: {
        title: "Status tugas video",
        titleShort: "Status video v1",
        description:
          "Lihat status, progres, dan URL hasil tugas video. Pengecekan berkala gratis dan tidak dihitung dalam batas pencegahan penyalahgunaan.",
        success: { title: "Tugas video", description: "Status tugas saat ini" },
      },
      content: {
        title: "Unduh video",
        titleShort: "Konten video v1",
        description: "Berkas video dari tugas yang sudah selesai.",
        success: { title: "Berkas video", description: "Data MP4" },
      },
    },
    music: {
      create: {
        title: "Buat musik (asinkron)",
        titleShort: "Musik v1",
        description:
          "Mulai tugas pembuatan musik. ID tugas langsung tersedia. Cek lewat GET /v1/music/{id} dan unduh lewat GET /v1/music/{id}/content. Biaya dikenakan per klip saat klip siap.",
        success: {
          title: "Tugas musik masuk antrean",
          description: "Cek status lewat ID tugas",
        },
      },
      get: {
        title: "Status tugas musik",
        titleShort: "Status musik v1",
        description:
          "Lihat status dan URL hasil tugas musik. Pengecekan berkala gratis dan tidak dihitung dalam batas pencegahan penyalahgunaan.",
        success: { title: "Tugas musik", description: "Status tugas saat ini" },
      },
      content: {
        title: "Unduh musik",
        titleShort: "Konten musik v1",
        description: "Berkas audio dari tugas musik yang sudah selesai.",
        success: { title: "Berkas musik", description: "Data audio" },
      },
    },
    file: {
      title: "Unduh berkas media",
      titleShort: "Berkas media v1",
      description:
        "Unduh berkas hasil panggilan media. URL bertanda tangan berlaku selama 7 hari tanpa kunci. Kunci API dapat dipakai kapan saja.",
      success: { title: "Berkas", description: "Data berkas" },
    },
    fields: {
      model: {
        label: "Model",
        imageDescription:
          "ID model gambar dari GET /v1/models (modality: image)",
        speechDescription:
          "ID suara dari GET /v1/models (modality: speech), misalnya openai-nova. Bisa juga gunakan tts-1 beserta pilihan suara.",
        transcriptionDescription:
          "ID model transkripsi dari GET /v1/models (modality: transcription). Salah satu pilihannya whisper-1.",
        translationDescription:
          "Model Whisper yang disediakan OpenAI: whisper-1 atau openai-whisper",
        videoDescription:
          "ID model video dari GET /v1/models (modality: video)",
        musicDescription:
          "ID model musik dari GET /v1/models (modality: music)",
      },
      prompt: {
        label: "Prompt",
        imageDescription:
          "Isi gambar yang ingin dibuat, maksimal 2000 karakter",
        editDescription: "Bagian gambar yang ingin diubah",
        transcriptionDescription:
          "Diterima untuk kompatibilitas. Hanya diteruskan ke penyedia tertentu.",
        videoDescription: "Kejadian dalam klip, maksimal 2000 karakter",
        musicDescription: "Gaya, suasana, alat musik, dan tempo",
      },
      n: {
        label: "Jumlah gambar",
        description:
          "Buat 1 hingga 4 gambar. Biaya dihitung untuk setiap gambar.",
      },
      size: {
        label: "Ukuran",
        imageDescription:
          "WIDTHxHEIGHT seperti 1024x1024 atau 1536x1024, atau auto. Model memilih ukuran dan rasio terdekat yang didukungnya.",
        videoDescription:
          "WIDTHxHEIGHT seperti 1280x720. Menetapkan rasio aspek dan resolusi jika model mendukungnya.",
      },
      aspectRatio: {
        label: "Rasio aspek",
        imageDescription:
          "1:1, 16:9, 9:16, 4:3, 3:4, 3:2, 2:3, atau 21:9. Nilai ini diprioritaskan di atas size.",
        videoDescription:
          "16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9, atau 9:21. Nilai ini diprioritaskan di atas size.",
      },
      quality: {
        label: "Kualitas",
        description:
          "standard, hd, low, medium, high, atau auto. Gunakan hd atau high untuk hasil lebih detail jika model mendukungnya.",
      },
      style: {
        label: "Gaya",
        description:
          "Diterima untuk kompatibilitas. Tulis gaya yang diinginkan dalam prompt.",
      },
      responseFormat: {
        label: "Format respons",
        imageDescription:
          "url (bawaan, tautan bertanda tangan yang berlaku 7 hari) atau b64_json",
        speechDescription:
          "mp3 (bawaan), opus, aac, flac, wav, atau pcm. Format yang tersedia bergantung pada penyedia suara.",
        transcriptionDescription:
          "json (bawaan), text, srt, verbose_json, atau vtt",
      },
      user: {
        label: "Pengguna",
        description: "ID pengguna akhir Anda. Diterima untuk kompatibilitas.",
      },
      image: {
        label: "Gambar",
        description:
          "Gambar yang ingin diedit, diunggah sebagai berkas multipart",
      },
      imageUrl: {
        label: "URL gambar",
        description:
          "Gambar yang ingin diedit, dikirim sebagai URL http(s) atau URL data: base64 untuk permintaan JSON",
        videoDescription:
          "Bingkai pertama sebagai URL http(s) atau URL data: base64 (gambar ke video)",
      },
      mask: {
        label: "Masker",
        description: "Masker tidak didukung. Jelaskan perubahan di prompt.",
      },
      input: {
        label: "Masukan",
        description: "Teks yang akan dibacakan, maksimal 4096 karakter",
      },
      voice: {
        label: "Suara",
        description:
          "Jika memakai nama model OpenAI (tts-1), pilih alloy, nova, onyx, echo, shimmer, atau fable. Bisa juga ID suara dari GET /v1/models, atau ID salah satu suara kloning Anda.",
      },
      speed: {
        label: "Kecepatan",
        description:
          "0.25 hingga 4.0. Berlaku untuk suara dari OpenAI, NanoGPT, dan ElevenLabs.",
      },
      instructions: {
        label: "Instruksi",
        description:
          "Diterima untuk kompatibilitas. Suara membacakan masukan persis seperti yang tertulis.",
      },
      file: {
        label: "Berkas",
        description:
          "Berkas audio: mp3, mp4, m4a, wav, webm, ogg, atau flac, maksimal 25 MB",
      },
      language: {
        label: "Bahasa",
        description:
          "Tag bahasa atau wilayah, seperti pt-BR atau pt-PT. Secara bawaan, bahasa terdeteksi otomatis.",
        speechDescription:
          "Tag bahasa atau wilayah untuk suara, seperti pt-BR atau pt-PT. Secara bawaan, suara mengikuti bahasa antarmuka.",
      },
      temperature: {
        label: "Suhu",
        description: "Diterima untuk kompatibilitas",
      },
      seconds: {
        label: "Detik",
        videoDescription:
          "Durasi klip. Nilainya disesuaikan ke durasi terdekat yang tersedia pada model.",
        musicDescription:
          "Durasi yang diinginkan: sekitar 8, 20, atau 30 detik. Model bisa membulatkannya.",
      },
      resolution: {
        label: "Resolusi",
        description: "Misalnya 720p atau 1080p jika model menyediakan pilihan",
      },
      negativePrompt: {
        label: "Prompt negatif",
        description:
          "Hal yang tidak boleh muncul dalam klip, jika model mendukungnya",
      },
      inputReference: {
        label: "Referensi masukan",
        description:
          "Bingkai pertama, diunggah sebagai gambar multipart (gambar ke video)",
      },
      jobId: {
        label: "ID tugas",
        description: "id yang dikembalikan oleh POST",
      },
      threadId: {
        label: "Folder",
        description: "Folder tempat berkas tersimpan",
      },
      filename: {
        label: "Nama berkas",
        description: "Nama berkas yang tersimpan",
      },
      expires: {
        label: "Kedaluwarsa",
        description: "Waktu Unix saat tautan bertanda tangan kedaluwarsa",
      },
      sig: { label: "Tanda tangan", description: "Tanda tangan tautan" },
    },
    response: {
      created: "Dibuat",
      object: "Jenis objek",
      text: "Teks",
      id: "ID tugas",
      status: "Status",
    },
    errors: {
      badSize:
        "size '{{size}}' harus berupa WIDTHxHEIGHT (misalnya 1024x1024) atau auto.",
      maskUnsupported: "Masker tidak didukung. Jelaskan perubahan di prompt.",
      oneImageOnly: "Satu gambar per pengeditan. Kirim satu 'image'.",
      imageTooLarge: "Ukuran gambar melebihi {{max}} MB.",
      imageRequired:
        "Kirim gambar yang ingin diedit lewat kolom multipart 'image' atau 'image_url' di JSON.",
      modelCannotEdit:
        "{{model}} tidak menerima gambar sebagai masukan. Pilih model gambar ke gambar dari GET /v1/models dengan image di input_modalities.",
      storageFailed: "Berkas sudah dibuat, tetapi gagal disimpan. Coba lagi.",
      voiceNotFound:
        "Suara '{{voice}}' tidak tersedia untuk Anda. Lihat pilihan suara lewat GET /v1/models (modality: speech), atau gunakan tts-1 dengan suara nova.",
      formatUnsupported:
        "{{voice}} mendukung {{supported}}. Pilih salah satunya sebagai response_format.",
      audioTooLarge: "Ukuran berkas audio melebihi 25 MB.",
      fileRequired: "Unggah audio lewat kolom multipart 'file'.",
      translationUnsupported:
        "{{model}} tidak mendukung terjemahan. Gunakan whisper-1 untuk terjemahan ke bahasa Inggris.",
      jobNotFound:
        "Tugas {{kind}} dengan ID '{{id}}' tidak ditemukan di akun ini.",
      jobNotReady:
        "Status tugas {{kind}} dengan ID '{{id}}' adalah {{status}}. Unduh setelah statusnya completed.",
      jobInterrupted:
        "Tugas terhenti saat server dimulai ulang. Saldo kredit tidak terpotong. Kirim lagi.",
      jobNotCreated:
        "Tugas gagal disimpan. Saldo kredit tidak terpotong. Coba lagi.",
      mediaNotFound:
        "Berkas tidak ditemukan atau tautan sudah kedaluwarsa. Ambil tautan baru dari tugas atau kirim kunci API Anda.",
      modelNoImageInput:
        "{{model}} tidak menerima gambar sebagai bingkai pertama. Pilih model gambar ke video dari GET /v1/models atau hapus gambar.",
      modelNeedsImage:
        "{{model}} membuat animasi dari gambar. Kirim input_reference atau image_url.",
      resolutionUnsupported:
        "{{model}} mendukung resolusi {{supported}}. Pilih salah satunya sebagai resolution.",
    },
  },

  errors: {
    validation: {
      title: "Kesalahan validasi",
      description: "Permintaan tidak valid",
    },
    unauthorized: {
      title: "Autentikasi gagal",
      description: "Kunci API yang valid diperlukan",
    },
    server: {
      title: "Kesalahan server",
      description: "Kesalahan internal server",
    },
    unknown: {
      title: "Kesalahan tak dikenal",
      description: "Terjadi kesalahan yang tidak diketahui",
    },
    network: {
      title: "Gangguan jaringan",
      description: "Terjadi gangguan jaringan",
    },
    forbidden: { title: "Akses ditolak", description: "Akses ditolak" },
    notFound: {
      title: "Tidak ditemukan",
      description: "Model tidak ditemukan",
    },
    conflict: {
      title: "Konflik",
      description: "Permintaan bertentangan dengan status saat ini",
    },
  },
};
