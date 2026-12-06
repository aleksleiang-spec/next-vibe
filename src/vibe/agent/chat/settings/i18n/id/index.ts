// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../../models/i18n/id";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Obrolan",
  tags: {
    settings: "Pengaturan",
  },
  voices: {
    MALE: "Suara pria",
    FEMALE: "Suara wanita",
  },
  enums: {
    viewMode: {
      linear: "Linear",
      threaded: "Per utas",
      flat: "Daftar datar",
      debug: "Debug",
    },
    detailsDisplay: {
      auto: "Otomatis (terbuka selama AI bekerja)",
      compact: "Ringkas (Beta)",
      expanded: "Selalu terbuka",
      collapsed: "Selalu tertutup",
      hidden: "Disembunyikan (hanya tanya jawab)",
    },
    provider: {
      AUTO: "Otomatis",
      BRAVE: "Brave",
      MOJEEK: "Mojeek",
      YEP: "Yep",
      KAGI: "Kagi",
    },
  },
  get: {
    automationTitle: "Otomatisasi di latar belakang",
    fields: {
      section: {
        label: "Bagian",
      },
    },
    title: "Pengaturan",
    titleShort: "Pengaturan obrolan",
    description: "Lihat pengaturan dan preferensi obrolan pengguna",
    errors: {
      validation: {
        title: "Kesalahan validasi",
        description: "Parameter permintaan tidak valid",
      },
      network: {
        title: "Gangguan jaringan",
        description: "Gagal tersambung ke server",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Masuk untuk mengakses pengaturan",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda tidak memiliki izin untuk mengakses sumber daya ini",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Pengaturan tidak ditemukan",
      },
      server: {
        title: "Gangguan server",
        description: "Terjadi kesalahan saat memuat pengaturan",
      },
      unknown: {
        title: "Kesalahan tak dikenal",
        description: "Terjadi kesalahan tak terduga",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Ada perubahan yang belum disimpan",
      },
      conflict: {
        title: "Konflik",
        description: "Terjadi konflik dengan kondisi saat ini",
      },
    },
    success: {
      title: "Berhasil",
      description: "Pengaturan berhasil dimuat",
    },
  },
  post: {
    title: "Simpan pengaturan",
    titleShort: "Simpan pengaturan",
    description: "Perbarui pengaturan dan preferensi obrolan pengguna",
    container: {
      title: "Pengaturan obrolan",
    },
    selectedModel: {
      label: "Model terpilih",
    },
    selectedSkill: {
      label: "Keahlian terpilih",
    },
    activeFavoriteId: {
      label: "Favorit aktif",
    },
    ttsLanguage: "Bahasa suara",
    sttLanguage: "Bahasa transkripsi",
    ttsAutoplay: {
      label: "Putar suara TTS otomatis",
    },
    viewMode: {
      label: "Mode tampilan",
    },
    contextMemory: {
      title: "Batas memori percakapan",
      description:
        "Seberapa jauh AI mengingat percakapan sebelum mulai meringkasnya.",
      costNote: "Lebih kecil, lebih hemat",
      costExplain:
        "Sampai batas tertentu, mengurangi memori bisa menekan biaya per pesan.",
      tooltipTitle: "Seberapa banyak riwayat percakapan yang diingat AI",
      tooltipBody:
        "Jika percakapan melampaui batas ini, pesan lama diringkas otomatis. AI tetap memahami konteks sambil memakai lebih sedikit token, sehingga biaya turun.",
      tooltipModelCap: "Model saat ini mendukung hingga {cap} token.",
      default: "bawaan",
      tokens: "token",
      modelMax: "maksimum model",
      resetToDefault: "Kembalikan ke bawaan ({value})",
      cheaper: "lebih hemat",
      moreMemory: "memori lebih besar",
      barCheap: "Biaya lebih rendah · memori lebih pendek",
      barBalanced: "Biaya dan memori seimbang",
      barRich: "Memori lebih besar · biaya lebih tinggi",
      barMax: "Memori maksimum · biaya tertinggi",
      tools: "Alat",
      toolsInherited: "diwarisi",
    },
    detailsDisplay: {
      label: "Penalaran dan alat",
      description:
        "Atur tampilan langkah penalaran dan pemanggilan alat di chat. Mode “Ringkas” merangkum semua langkah dalam satu baris di atas jawaban.",
      compactName: "Ringkas",
      beta: "Beta",
    },
    turnStepLimit: {
      save: "Simpan",
      label: "Langkah per giliran",
      description:
        "Jumlah putaran pemanggilan alat sebelum AI berhenti sementara. Pilih antara 5 dan 500.",
    },
    turnCreditLimit: {
      label: "Kredit per giliran",
      description:
        "Jumlah kredit yang boleh dipakai satu jawaban, termasuk pemanggilan alat, sebelum AI berhenti sementara. 0 berarti tanpa batas.",
      save: "Simpan",
      noLimit: "Tanpa batas",
    },
    searchProvider: {
      label: "Penyedia pencarian",
      description:
        "Mesin pencari web pilihan Anda. Mode otomatis mencoba Brave, lalu Mojeek, Yep, dan Kagi, serta memakai yang pertama sudah diatur dan mengembalikan hasil.",
    },
    codingAgent: {
      label: "Agen coding",
      description:
        "Pilih CLI yang dipakai saat AI memanggil alat agen coding. Khusus admin.",
      options: {
        claudeCode: "Claude Code (bawaan)",
        openCode: "OpenCode",
        nextVibeCoder: "Next Vibe Coder",
      },
    },
    dreaming: {
      title: "Dreaming",
      description:
        "Saat Anda tidur, AI merangkum ingatan, merapikan dokumen, dan menampilkan hal yang perlu diperhatikan.",
      toggle: {
        label: "Aktifkan Dreaming",
      },
      schedule: {
        label: "Jadwal",
        options: {
          nightlyAt2: "Setiap malam pukul 02.00",
          weekdaysAt2: "Hari kerja pukul 02.00",
          weekdaysAt8: "Hari kerja pukul 08.00",
          every6h: "Setiap 6 jam",
          every12h: "Setiap 12 jam",
        },
      },
      favoriteId: {
        label: "Slot favorit",
        defaultOption: "Bawaan (Thea)",
      },
      prompt: {
        label: "Prompt sesi",
        placeholder:
          "Apa yang perlu Thea utamakan dalam sesi ini? Kosongkan untuk memakai prompt bawaan.",
        defaultPrompt:
          "Jalankan sesi Dreaming. Tata ulang dan satukan isi cortex, termasuk ingatan, dokumen, dan utas. Rapikan semuanya agar mudah ditemukan.",
      },
      lastRun: "Terakhir dijalankan:",
      neverRun: "Belum pernah dijalankan",
      folderLink: "Buka folder Dreams",
      sessionCost:
        "Maksimal {{steps}} langkah per sesi. Sesi berhenti setelah melewati {{cap}} kredit.",
      runNow: "Jalankan sekarang",
    },
    autopilot: {
      title: "Autopilot",
      description:
        "Saat Anda pergi, AI mengerjakan antrean, melanjutkan proyek, dan menangani tugas yang menunggu.",
      toggle: {
        label: "Aktifkan Autopilot",
      },
      schedule: {
        label: "Jadwal",
        options: {
          nightlyAt2: "Setiap malam pukul 02.00",
          weekdaysAt2: "Hari kerja pukul 02.00",
          weekdaysAt8: "Hari kerja pukul 08.00",
          every6h: "Setiap 6 jam",
          every12h: "Setiap 12 jam",
        },
      },
      favoriteId: {
        label: "Slot favorit",
        defaultOption: "Bawaan (Thea)",
      },
      prompt: {
        label: "Prompt sesi",
        placeholder:
          "Apa yang perlu Hermes utamakan dalam sesi ini? Kosongkan untuk memakai prompt bawaan.",
        defaultPrompt:
          "Jalankan sesi Autopilot. Lanjutkan proyek aktif dari tahap terakhir. Kerjakan langkah berikutnya dan selesaikan tugas dalam antrean.",
      },
      lastRun: "Terakhir dijalankan:",
      neverRun: "Belum pernah dijalankan",
      folderLink: "Buka folder Autopilot",
      sessionCost:
        "Maksimal {{steps}} langkah per sesi. Sesi berhenti setelah melewati {{cap}} kredit.",
      runNow: "Jalankan sekarang",
    },
    mama: {
      title: "Pemantauan platform",
      description:
        "Thea memantau instans produksi, memeriksa kesehatan layanan, melanjutkan pengembangan fitur, menangani pemasaran, dan mengirim kabar. Satu slot dipakai bersama oleh semua admin.",
      toggle: {
        label: "Aktifkan mode Mama",
      },
      schedule: {
        label: "Jadwal",
        options: {
          every4h: "Setiap 4 jam",
          every6h: "Setiap 6 jam",
          every12h: "Setiap 12 jam",
          daily: "Setiap hari pukul 00.00",
        },
      },
      prompt: {
        label: "Prompt sesi",
        placeholder:
          "Apa yang perlu Thea utamakan? Kosongkan untuk memakai prompt bawaan.",
        defaultPrompt:
          "Jalankan sesi Mama. Periksa kondisi platform dan log kesalahan, lanjutkan pengembangan fitur yang tertunda, lalu siapkan draf pengumuman bila perlu. Simpan ringkasannya di /documents/mama/log/.",
      },
      lastRun: "Terakhir dijalankan:",
      neverRun: "Belum pernah dijalankan",
      runNow: "Jalankan sekarang",
    },
    webPinnedTools: {
      label: "Alat yang disematkan di bilah samping web",
    },
    errors: {
      validation: {
        title: "Kesalahan validasi",
        description: "Pengaturan yang diberikan tidak valid",
      },
      network: {
        title: "Gangguan jaringan",
        description: "Gagal menyimpan pengaturan",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Masuk untuk mengubah pengaturan",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda tidak memiliki izin untuk mengubah pengaturan",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Pengaturan tidak ditemukan",
      },
      server: {
        title: "Gangguan server",
        description: "Gagal menyimpan pengaturan",
      },
      unknown: {
        title: "Kesalahan tak dikenal",
        description: "Terjadi kesalahan tak terduga",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Ada perubahan yang belum disimpan",
      },
      conflict: {
        title: "Konflik",
        description: "Terjadi konflik pada pengaturan",
      },
    },
    success: {
      title: "Pengaturan disimpan",
      description: "Pengaturan berhasil disimpan",
    },
  },
  patch: {
    chatModel: {
      label: "Model obrolan",
      placeholder: "Bawaan sistem",
    },
  },
  models: { names: modelTranslations.names },
};
