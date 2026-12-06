import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  post: {
    title: "Simpan berkas",
    titleShort: "Simpan berkas",
    description: "Tentukan jalur dan isi berkas, lalu simpan.",
    dynamicTitle: "Tersimpan: {{path}}",
    status: {
      loading: "Menulis…",
      done: "Tersimpan",
    },
    tags: {
      cortex: "Cortex",
    },
    fields: {
      path: {
        label: "Jalur",
        description:
          "Lokasi penyimpanan. Gunakan folder akar yang sesuai dengan bahasa Anda (misalnya /dokumente/ untuk DE atau /dokumenty/ untuk PL). Contoh: /documents/notes/ideas.md. Ganti % atau _ dengan tanda hubung.",
      },
      content: {
        label: "Isi",
        description: "Isi berkas dalam Markdown",
      },
      createParents: {
        label: "Buat folder",
        description: "Buat folder dalam jalur yang belum ada",
      },
    },
    submitButton: {
      label: "Simpan",
      loadingText: "Menyimpan…",
    },
    response: {
      path: { content: "Jalur" },
      size: { text: "Ukuran" },
      created: { text: "Berkas baru" },
      updated: { text: "Diperbarui" },
      updatedAt: { content: "Diperbarui" },
      content: { content: "Isi" },
    },
    errors: {
      invalidFilePath:
        "Gunakan jalur berkas yang pendek dengan nama folder. Hindari titik berulang dan karakter kontrol.",
      pathWildcards:
        "Ganti setiap karakter % pada jalur berkas dengan tanda hubung.",
      pathNeedsFileName:
        "Tambahkan nama berkas di akhir jalur folder, misalnya notes.md.",
      validation: {
        title: "Masukan tidak valid",
        description: "Periksa jalur dan isi",
      },
      network: {
        title: "Tidak terhubung",
        description: "Server tidak dapat dijangkau",
      },
      unauthorized: {
        title: "Belum masuk",
        description: "Masuk terlebih dahulu",
      },
      forbidden: {
        title: "Hanya-baca",
        description: "Jalur ini hanya bisa dibaca",
      },
      notFound: {
        title: "Folder tidak ditemukan",
        description: "Folder induk tidak ada",
      },
      server: { title: "Kesalahan server", description: "Terjadi kesalahan" },
      unknown: { title: "Kesalahan", description: "Terjadi kesalahan" },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Simpan atau buang perubahan terlebih dahulu",
      },
      conflict: {
        title: "Sudah ada",
        description: "Sudah ada berkas atau folder di jalur ini",
      },
    },
    success: {
      title: "Tersimpan",
      description: "Berkas tersimpan",
    },
  },
};
