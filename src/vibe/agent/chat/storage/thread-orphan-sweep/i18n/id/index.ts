import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Pemeliharaan",
  },
  post: {
    title: "File obrolan yang dihapus",
    titleShort: "Pembersihan file obrolan",
    description:
      "Mencari file yang obrolannya sudah tidak ada lalu menghapusnya. Selalu untuk obrolan yang ditandai terhapus, yang tidak tertaut hanya jika diminta.",
    container: {
      title: "File obrolan yang dihapus",
      description: "Periksa atau hapus file yang tersisa",
    },
    fields: {
      dryRun: {
        label: "Uji coba",
        description: "Hitung file yatim tanpa menghapus",
      },
      includeUntracked: {
        label: "Sertakan yang tidak tertaut",
        description:
          "Hapus juga file akun di folder yang tidak dirujuk obrolan, hasil Studio, atau tugas API mana pun",
      },
      minAgeDays: {
        label: "Usia minimum (hari)",
        description: "File yang tidak tertaut harus setidaknya seusia ini",
      },
      maxNamespaces: {
        label: "Maks. folder per jalan",
        description: "Berhenti menghapus setelah sebanyak ini folder obrolan",
      },
    },
    response: {
      namespacesScanned: "Folder diperiksa",
      storedThreads: "Obrolan yang ada",
      tombstonedOrphans: "Obrolan terhapus dengan file",
      untrackedOrphans: "Folder tidak tertaut",
      skipped: "Folder dilewati",
      filesMatched: "File yatim",
      bytesMatched: "Byte yatim",
      namespacesDeleted: "Folder dikosongkan",
      filesDeleted: "File dihapus",
      bytesDeleted: "Byte dihapus",
      failed: "Gagal",
      limitReached: "Batas tercapai",
      scanComplete: "Pemeriksaan selesai",
      executionTimeMs: "Durasi (ms)",
    },
    success: {
      title: "Pembersihan selesai",
      description: "Pembersihan file obrolan selesai",
    },
  },
  errors: {
    failed: "Pembersihan file obrolan gagal: {{error}}",
    server: {
      title: "Kesalahan pembersihan",
      description: "Pembersihan file obrolan gagal",
    },
  },
  task: {
    name: "File obrolan yang dihapus",
    description: "Penghapusan harian file obrolan yang dihapus di instans ini",
  },
};
