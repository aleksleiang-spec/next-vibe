import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    studio: "Media Studio",
    history: "Riwayat",
  },
  get: {
    title: "Karya Anda",
    titleShort: "Karya",
    description:
      "Gambar, video, musik, efek suara, sulih suara, dan transkrip yang Anda buat di Studio, lewat chat, atau melalui API. Hasil terbaru tampil lebih dulu.",
    fields: {
      kind: {
        label: "Jenis",
        description:
          "image, video, music, sound, speech, atau transcribe. Kosongkan untuk menampilkan semua jenis.",
      },
      cursor: {
        label: "Kursor halaman",
        description:
          "Kosongkan untuk melihat hasil terbaru. Untuk melanjutkan, kirim nextCursor dari halaman sebelumnya.",
      },
    },
    response: {
      deletable: "Bisa dihapus",
      items: "Karya",
      id: "ID",
      kind: "Jenis",
      title: "Prompt",
      createdAt: "Dibuat",
      status: "Status",
      url: "Berkas",
      transcript: "Transkrip",
      credits: "Kredit",
      model: "Model",
      settings: "Pengaturan",
      source: "Dibuat di",
      threadId: "Utas",
      rootFolderId: "Folder",
      nextCursor: "Kursor halaman berikutnya",
    },
    success: {
      title: "Riwayat berhasil dimuat",
      description: "Daftar karya Anda sudah tampil.",
    },
    errors: {
      validation: {
        title: "Filter tidak valid",
        description: "Periksa jenis dan halaman, lalu coba lagi.",
      },
      unauthorized: {
        title: "Belum masuk",
        description: "Masuk untuk melihat karya Anda.",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda hanya bisa melihat karya sendiri.",
      },
      notFound: {
        title: "Belum ada hasil",
        description: "Tidak ada karya yang sesuai dengan filter ini.",
      },
      server: {
        title: "Riwayat tidak tersedia",
        description: "Riwayat gagal dimuat. Coba lagi sesaat lagi.",
      },
      network: {
        title: "Koneksi terputus",
        description: "Periksa koneksi, lalu coba lagi.",
      },
      unknown: {
        title: "Terjadi kesalahan",
        description: "Riwayat gagal dimuat. Coba lagi.",
      },
      conflict: {
        title: "Riwayat berubah",
        description: "Muat ulang untuk melihat hasil terbaru.",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Simpan atau batalkan perubahan terlebih dahulu.",
      },
    },
  },
  delete: {
    title: "Hapus media",
    action: "Hapus",
    description: "Hapus satu karya Anda dari Media Studio secara permanen.",
    confirmTitle: "Hapus karya ini?",
    confirmDescription:
      "Kami akan menghapus karya ini secara permanen dari koleksi beserta semua berkas terkait yang kami simpan.",
    cancel: "Batal",
    deleted: "Media dihapus",
    failed: "Karya ini gagal dihapus. Coba lagi.",
    notFound: "Karya ini tidak ditemukan atau Anda tidak punya akses.",
    inProgress: "Tunggu proses pembuatan selesai sebelum menghapus karya ini.",
    invalid: "Gunakan ID dan sumber karya dari media-history.",
    idHint: "ID karya di riwayat media.",
    sourceHint: "Tempat karya dibuat.",
    unavailable: "Media dihapus atau tidak tersedia",
  },
  widget: {
    title: "Karya Anda",
    titles: {
      image: "Gambar Anda",
      video: "Video Anda",
      music: "Musik Anda",
      sound: "Efek suara Anda",
      speech: "Sulih suara Anda",
      transcribe: "Transkrip Anda",
    },
    count: "Total {{count}}",
    error: "Riwayat gagal dimuat.",
    retry: "Coba lagi",
    loadMore: "Muat lainnya",
    loadingMore: "Memuat",
    loadMoreFailed: "Hasil berikutnya gagal dimuat.",
    endOfList: "Semua hasil sudah tampil.",
    moreHint:
      "Menampilkan {{shown}} dari {{count}}. Kursor hasil lebih lama: {{cursor}}",
    emptyTitle: "Belum ada karya",
    emptyHint:
      "Semua hasil yang Anda buat akan muncul di sini dan siap diunduh.",
    emptyKindHint: "Hasil pertama akan muncul di sini begitu selesai.",
    runAgain: "Buat ulang",
    editImage: "Edit gambar ini",
    upscaleImage: "Perbesar gambar ini",
    upscaled: "Diperbesar {{title}}",
    download: "Unduh",
    copyPrompt: "Salin prompt",
    copied: "Tersalin",
    copyFailed: "Penyalinan diblokir",
    openInChat: "Buka di chat",
    continueInChat: "Lanjutkan di chat",
    chatPrompt: "Ini hasil yang saya buat: {{url}}\n\nPrompt: {{prompt}}",
    open: "Buka dalam ukuran penuh",
    credits: "{{amount}} kredit",
    source: {
      studio: "lewat Studio",
      chat: "lewat chat",
      api: "lewat API",
    },
    status: {
      queued: "Dalam antrean",
      running: "Sedang dibuat",
      saving: "Menyimpan berkas",
      completed: "Selesai",
      failed: "Gagal",
    },
    pendingHint: "Video dan musik bisa memerlukan beberapa menit.",
    kinds: {
      image: "Gambar",
      video: "Video",
      music: "Musik",
      sound: "Efek suara",
      speech: "Suara",
      transcribe: "Transkrip",
    },
  },
};
