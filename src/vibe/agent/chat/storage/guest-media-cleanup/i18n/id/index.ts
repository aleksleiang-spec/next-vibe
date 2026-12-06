import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Pemeliharaan",
  },
  post: {
    title: "Pembersihan media samaran dan tamu",
    titleShort: "Masa simpan media",
    description:
      "Media dari obrolan samaran dan alat yang digunakan sebagai tamu dihapus setelah empat bulan. Batas ini juga berlaku untuk file samaran yang dibuat saat masuk ke akun.",
    container: {
      title: "Pembersihan media samaran dan tamu",
      description: "Tinjau pembersihan terjadwal",
    },
    fields: {
      batchSize: {
        label: "Maks. penghapusan",
        description:
          "Jumlah maksimum file yang dihapus setiap kali tugas berjalan. Sisanya menunggu pembersihan berikutnya.",
      },
      dryRun: {
        label: "Simulasi",
        description:
          "Hitung jumlah file dan byte yang memenuhi syarat tanpa menghapusnya",
      },
    },
    response: {
      cutoff: "Batas waktu penyimpanan",
      namespacesScanned: "Namespace yang diperiksa",
      storedThreadNamespaces: "Percakapan tersimpan yang dilewati",
      filesScanned: "File yang diperiksa",
      eligibleFiles: "File yang memenuhi syarat",
      eligibleBytes: "Byte yang memenuhi syarat",
      filesDeleted: "File yang dihapus",
      bytesDeleted: "Byte yang dihapus",
      skippedTooNew: "Disimpan: masa penyimpanan belum habis",
      skippedUserOwned: "Disimpan: milik akun",
      skippedUnowned: "Disimpan: tidak ada pemilik",
      skippedAccountLead: "Dipertahankan: media Studio yang tertaut ke akun",
      deferred: "Ditunda hingga pembersihan berikutnya",
      failed: "Gagal",
      rowsDeleted: "Baris Studio yang dihapus",
      scanComplete: "Pemeriksaan selesai",
      executionTimeMs: "Waktu eksekusi (ms)",
    },
    success: {
      title: "Pembersihan selesai",
      description: "Pemeriksaan masa simpan media selesai",
    },
  },
  errors: {
    scheduledOnly:
      "Hanya tugas terjadwal di produksi yang dapat menghapus file.",
    failed: "Pembersihan media gagal: {{error}}",
    server: {
      title: "Kesalahan pembersihan",
      description: "Pembersihan media gagal",
    },
  },
  task: {
    name: "Pembersihan media samaran dan tamu",
    description:
      "Setiap hari, hapus media dari obrolan samaran dan alat yang digunakan sebagai tamu jika masa simpannya sudah habis.",
  },
};
