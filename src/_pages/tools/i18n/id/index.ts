import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Alat AI",
  backToChat: "Kembali ke chat",
  description:
    "Pilih alat yang bisa dipakai AI. Sematkan alat agar selalu tersedia dalam konteks.",
  openFullPage: "Buka halaman penuh",
  modal: {
    title: "Alat AI",
    description:
      "Pilih alat yang bisa dipakai AI. Sematkan alat agar selalu tersedia dalam konteks.",
  },
  widget: {
    tools: "Alat",
    overrideForSlot: "Ubah pengaturan alat untuk slot ini",
    inheritedDefaults:
      "Slot ini mengikuti pengaturan bawaan. Aktifkan opsi ini untuk mengaturnya sendiri.",
    customToolsConfigured: "Slot ini memakai pengaturan alat khusus.",
    deselectAll: "Hapus semua pilihan",
    selectAll: "Pilih semua",
    reset: "Setel ulang",
    pinnedToContext: "disematkan ke konteks",
    requiresConfirmation: "perlu konfirmasi",
    loadingTools: "Memuat alat...",
  },
  guest: {
    description: "Kelola akun, cek saldo kredit, dan buat konten dengan AI.",
    signIn: "Masuk untuk melihat alat Anda",
    publicTools: "Bisa diakses tanpa masuk",
  },
  loadError: {
    title: "Halaman admin gagal dimuat",
    message:
      "Sesi Anda gagal diperiksa. Muat ulang halaman. Jika masih gagal, masuk lagi.",
    reload: "Muat ulang",
    signIn: "Masuk",
  },
};
