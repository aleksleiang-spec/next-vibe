import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    publicCap: "public-cap",
    admin: "admin",
  },
  get: {
    perDayUnit: "kredit/hari",
    lead: "Pengunjung",
    ip: "Alamat IP",
    globalCap: "Batas harian tercapai",
    leadCap: "Batas pengunjung tercapai",
    ipCap: "Batas IP tercapai",
    singleRequest: "Permintaan terlalu mahal",
    taper: "Pembatasan: model lebih ringan ditawarkan",
    newcomerOnly: "Khusus pengguna baru",
    failClosed: "Diblokir, pemeriksaan batas gagal",
    poolReserved: "Kredit dicadangkan",
    threshold80: "80% batas terpakai",
    threshold100: "Batas terpakai penuh",
    other: "Lainnya",
    changeCap: "Ubah batas",
    limits: "Batas",
    capHint: "Dibagi bersama semua pengunjung tanpa paket berbayar",
    usedOfCap: "{{used}} dari {{cap}} terpakai",
    exceededHint: "Pengunjung gratis diblokir hingga reset harian.",
    resetAt: "Reset terakhir {{time}}",
    title: "Batas paket gratis",
    titleShort: "Batas gratis",
    description: "Lihat pemakaian dan batas kredit gratis global hari ini",
    container: {
      title: "Batas harian paket gratis",
      description: "Batas pemakaian harian global untuk pengguna non-berbayar",
    },
    spendToday: {
      content: "Terpakai hari ini",
    },
    capAmount: {
      content: "Batas harian",
    },
    remainingToday: {
      content: "Sisa hari ini",
    },
    percentUsed: {
      content: "Terpakai",
    },
    lastResetAt: {
      content: "Reset terakhir",
    },
    capExceeded: {
      content: "Batas terlampaui",
    },
    perLeadCap: { content: "Per pengunjung" },
    perIpCap: { content: "Per alamat IP" },
    topSpenders: { content: "Pemakai kredit gratis terbanyak hari ini" },
    recentEvents: { content: "Aktivitas batas terbaru" },
    noData: "Belum ada data hari ini.",
    success: {
      title: "Status batas dimuat",
      description: "Status batas kredit gratis publik berhasil diambil",
    },
    errors: {
      validation: {
        title: "Periksa formulir",
        description: "Parameter permintaan tidak valid",
      },
      network: {
        title: "Gangguan jaringan",
        description: "Koneksi jaringan gagal",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Autentikasi diperlukan",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Diperlukan akses admin",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Konfigurasi batas tidak ditemukan",
      },
      server: {
        title: "Kesalahan server",
        description: "Gagal mengambil status batas",
      },
      unknown: {
        title: "Kesalahan tak terduga",
        description: "Terjadi kesalahan yang tidak terduga",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Ada perubahan yang belum disimpan",
      },
      conflict: {
        title: "Konflik",
        description: "Terjadi konflik data",
      },
    },
  },
  post: {
    perDayUnit: "kredit per hari",
    back: "Kembali",
    decrease: "Kurangi 100",
    increase: "Tambah 100",
    title: "Ubah batas paket gratis",
    titleShort: "Ubah batas",
    description:
      "Perbarui batas pemakaian kredit harian global untuk pengguna non-berbayar",
    capAmount: {
      label: "Batas harian (kredit)",
      description:
        "Maksimum kredit yang dapat dipakai bersama oleh pengguna non-berbayar per hari",
      placeholder: "mis. 500",
    },
    perLeadCap: {
      label: "Per pengunjung per hari (kredit)",
      description:
        "Maksimum kredit gratis yang bisa dipakai satu tamu/prospek per hari",
      placeholder: "mis. 20",
    },
    perIpCap: {
      label: "Per alamat IP per hari (kredit)",
      description: "Maksimum kredit gratis yang bisa dipakai satu IP per hari",
      placeholder: "mis. 40",
    },
    message: {
      content: "Hasil",
    },
    success: {
      title: "Batas diperbarui",
      description: "Batas harian berhasil diperbarui",
    },
    errors: {
      validation: {
        title: "Periksa formulir",
        description: "Jumlah batas harus berupa angka positif",
      },
      network: {
        title: "Gangguan jaringan",
        description: "Koneksi jaringan gagal",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Autentikasi diperlukan",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Diperlukan akses admin",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Konfigurasi batas tidak ditemukan",
      },
      server: {
        title: "Kesalahan server",
        description: "Gagal memperbarui batas",
      },
      unknown: {
        title: "Kesalahan tak terduga",
        description: "Terjadi kesalahan yang tidak terduga",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Ada perubahan yang belum disimpan",
      },
      conflict: {
        title: "Konflik",
        description: "Terjadi konflik data",
      },
    },
  },
  repository: {
    capUpdated: "Batas harian diatur ke {{capAmount}} kredit",
    capExceeded:
      "Jatah gratis hari ini tidak cukup untuk permintaan ini. Coba lagi besok atau gunakan kredit berbayar.",
    leadCapExceeded:
      "Batas gratis harian di perangkat atau jaringan ini sudah tercapai. Kredit gratis tetap tersimpan di akun Anda dan bisa dipakai lagi besok. Kredit berbayar bisa langsung dipakai.",
    newcomersOnly:
      "Kredit gratis hari ini hampir habis, jadi sisanya untuk orang yang baru pertama kali datang. Kredit gratismu kembali setelah reset harian. Kredit berbayar langsung bisa dipakai.",
    reservedByRunningReply:
      "Kredit gratis Anda masih dipakai untuk balasan yang sedang berjalan. Tunggu hingga selesai, lalu kirim lagi.",
    heldByRunningReply:
      "Balasan lain masih menggunakan kredit Anda. Tunggu hingga selesai, lalu kirim lagi.",
    capUnavailable:
      "Kredit gratis sedang tidak tersedia untuk sementara. Coba lagi nanti.",
    getCapFailed: "Gagal mengambil konfigurasi batas paket gratis",
    updateCapFailed: "Gagal memperbarui batas paket gratis",
    incrementFailed: "Gagal mencatat pemakaian paket gratis",
  },
};
