import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  checkedAt: "Diperiksa pada {{time}} (UTC)",
  checkedAtLocal: "Diperiksa pada {{time}}",
  title: "Ringkasan hari ini",
  preview: "Ringkasan tidak tersedia saat melihat pratinjau peran.",
  loading: "Memuat ringkasan…",
  refreshing: "Memperbarui…",
  unavailable: "Ringkasan sedang tidak tersedia.",
  retry: "Coba lagi",
  operations: {
    title: "Kondisi sistem",
    scope: "Instans ini",
    briefing:
      "Periksa galat yang belum terselesaikan dan tugas terjadwal yang gagal pada eksekusi terakhir.",
    errorAlert: "Jenis galat yang belum terselesaikan",
    taskAlert: "Tugas terjadwal yang gagal",
    reviewErrors: "Periksa galat",
    reviewTasks: "Periksa tugas",
    clear: "Tidak ada galat terbuka atau tugas terjadwal yang gagal.",
    partial: "Sebagian hasil pemeriksaan tidak tersedia.",
  },
  account: {
    title: "Ringkasan akun Anda",
    unread: "Notifikasi belum dibaca",
    latestUnread: "Notifikasi terbaru yang belum dibaca",
    showingLatest: "Menampilkan {{shown}} notifikasi terbaru dari {{total}}",
    notification: "Notifikasi akun",
    clear: "Tidak ada notifikasi yang belum dibaca.",
    open: "Buka notifikasi",
  },
};
