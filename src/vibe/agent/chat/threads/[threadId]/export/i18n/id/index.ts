import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Chat",
  tags: {
    export: "Ekspor",
  },
  get: {
    title: "Ekspor percakapan",
    titleShort: "Ekspor",
    description:
      "Unduh percakapan dalam format JSON (setiap pesan, setiap panggilan tool beserta hasilnya, model, dan waktu) serta transkrip Markdown yang mudah dibaca. Kunci dan kredensial dihapus.",
    threadId: {
      label: "Percakapan",
      description: "Percakapan yang ingin diekspor",
    },
    rootFolderId: {
      label: "Folder",
      description:
        "Folder utama percakapan. Percakapan penyamaran diekspor dari browser ini.",
    },
    response: {
      title: "Judul",
      messageCount: "Pesan",
      json: "Ekspor JSON",
      jsonFilename: "Nama file JSON",
      markdown: "Transkrip Markdown",
      markdownFilename: "Nama file Markdown",
    },
    errors: {
      validation: {
        title: "Permintaan tidak valid",
        description: "Periksa ID percakapan lalu coba lagi",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Masuk dulu untuk mengekspor percakapan ini",
      },
      forbidden: {
        title: "Tidak ada akses",
        description:
          "Kamu hanya bisa mengekspor percakapan yang bisa kamu baca",
      },
      notFound: {
        title: "Percakapan tidak ditemukan",
        description:
          "Percakapan ini sudah dihapus atau memang tidak pernah ada",
      },
      network: {
        title: "Kesalahan jaringan",
        description: "Ekspor tidak bisa terhubung ke server",
      },
      server: {
        title: "Ekspor gagal",
        description: "Percakapan tidak bisa diekspor. Coba lagi.",
      },
      unknown: {
        title: "Kesalahan tak terduga",
        description: "Ekspor tiba-tiba berhenti. Coba lagi.",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Simpan atau buang perubahanmu dulu",
      },
      conflict: {
        title: "Konflik",
        description: "Percakapan berubah saat diekspor. Coba lagi.",
      },
    },
    success: {
      title: "Ekspor siap",
      description: "Percakapanmu siap diunduh",
    },
  },
  markdown: {
    untitled: "Percakapan tanpa judul",
    threadId: "ID percakapan",
    folder: "Folder",
    created: "Dibuat",
    updated: "Aktivitas terakhir",
    exported: "Diekspor",
    messages: "Pesan",
    model: "Model",
    toolCall: "Panggilan tool",
    arguments: "Input",
    result: "Hasil",
    error: "Kesalahan",
    roles: {
      user: "Kamu",
      assistant: "Asisten",
      system: "Sistem",
      tool: "Tool",
      error: "Kesalahan",
    },
    folders: {
      private: "Pribadi",
      shared: "Dibagikan",
      public: "Publik",
      incognito: "Penyamaran",
      background: "Latar belakang",
      remote: "Jarak jauh",
    },
  },
  widget: {
    intro:
      "JSON berisi semuanya, termasuk panggilan tool dan waktu. Markdown terbaca seperti chat biasa.",
    downloadJson: "Unduh JSON",
    downloadMarkdown: "Unduh Markdown",
    messageCount: "{{count}} pesan",
  },
  menu: {
    export: "Ekspor",
    exportJson: "JSON (semua data)",
    exportMarkdown: "Markdown (mudah dibaca)",
    sendToSupport: "Kirim ke dukungan",
  },
  support: {
    dialogTitle: "Kirim percakapan ini ke tim dukungan",
    dialogDescription:
      '"{{title}}" sudah terlampir. Ceritakan apa yang salah, atau langsung kirim saja.',
    preparing: "Melampirkan percakapan...",
  },
};
