import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  get: {
    title: "Baca file",
    titleShort: "Baca file",
    description:
      "Buka file apa saja, mulai dari catatan, utas, memori, skill, hingga tugas Anda.",
    dynamicTitle: "Baca {{path}}",
    status: {
      loading: "Membaca...",
      done: "Dimuat",
    },
    tags: {
      cortex: "Cortex",
    },
    fields: {
      path: {
        label: "Jalur",
        description:
          "File yang ingin dibuka. Gunakan root bahasa Anda (mis. /erinnerungen/ untuk DE, /wspomnienia/ untuk PL). Contoh: /documents/notes/ideas.md",
      },
      startLine: {
        label: "Baris awal",
        description: "Mulai baca dari baris ini. Baris pertama bernomor 1.",
      },
      maxLines: {
        label: "Maksimum baris",
        description: "Hanya tampilkan sebanyak jumlah baris ini",
      },
      download: {
        label: "Unduh",
        description: "Mengirim file itu sendiri, bukan menampilkannya",
      },
    },
    submitButton: {
      label: "Baca",
      loadingText: "Membaca...",
    },
    download: {
      label: "Unduh file",
    },
    emptyFile: "File ini kosong.",
    response: {
      path: { content: "Jalur" },
      content: { content: "Isi" },
      size: { text: "Ukuran" },
      truncated: { text: "Terpotong" },
      readonly: { text: "Hanya baca" },
      nodeType: { text: "Jenis" },
      updatedAt: { content: "Diperbarui" },
      downloadUrl: { content: "Tautan unduhan" },
    },
    errors: {
      validation: {
        title: "Masukan tidak valid",
        description: "Periksa jalur file",
      },
      network: { title: "Luring", description: "Server tidak dapat dijangkau" },
      unauthorized: {
        title: "Belum masuk",
        description: "Masuk terlebih dahulu",
      },
      forbidden: {
        title: "Tidak ada akses",
        description: "Anda tidak dapat membaca ini",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Tidak ada file di jalur ini",
      },
      server: {
        title: "Kesalahan server",
        description: "Terjadi gangguan pada server",
      },
      unknown: { title: "Kesalahan", description: "Terjadi kesalahan" },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Simpan atau buang perubahan terlebih dahulu",
      },
      conflict: { title: "Konflik", description: "Versi tidak cocok" },
    },
    success: {
      title: "Berhasil",
      description: "File dimuat",
    },
  },
};
