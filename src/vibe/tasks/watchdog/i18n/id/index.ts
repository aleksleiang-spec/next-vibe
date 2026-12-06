import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Pengawas tugas",
  tags: {
    taskWatchdog: "task-watchdog",
    vibeSense: "vibe-sense",
    budget: "anggaran",
  },
  enums: {
    incidentType: {
      all: "Semua insiden",
      timeout: "Waktu habis",
      loop: "Perulangan",
      budget: "Anggaran",
      transientRetryExhausted: "Batas percobaan ulang tercapai",
      watchdogCancel: "Dibatalkan pengawas",
      humanActionRequired: "Perlu tindakan manusia",
    },
    budgetScope: {
      task: "Per eksekusi tugas",
      day: "Per hari (semua tugas)",
      goal: "Per tujuan per hari",
    },
    spendKind: {
      model: "Giliran model",
      tool: "Panggilan alat",
    },
    healthMetric: {
      started: "Tugas dimulai",
      completed: "Tugas selesai",
      failed: "Tugas gagal",
      watchdogCancelled: "Tugas dibatalkan pengawas",
      avgDuration: "Durasi rata-rata (detik)",
      p95Duration: "Durasi persentil ke-95 (detik)",
      creditSpend: "Kredit terpakai untuk tugas",
      incidents: "Insiden",
    },
  },
  sweep: {
    post: {
      title: "Pemeriksaan oleh pengawas tugas",
      titleShort: "Periksa tugas",
      description:
        "Mendeteksi tugas latar belakang yang macet, terus berulang, atau kehilangan prosesnya. Pengawas menghentikan tugas tersebut, mencatat alasannya, dan membuka insiden. Pemeriksaan berjalan setiap menit.",
      container: {
        title: "Hasil pemeriksaan",
        description: "Temuan dan tindakan pengawas pada pemeriksaan ini",
      },
      response: {
        checked: "Tugas berjalan yang diperiksa",
        cancelled: "Dibatalkan karena melewati batas",
        orphaned: "Eksekusi tanpa proses yang dipulihkan",
        loops: "Tugas berulang yang dinonaktifkan",
        incidents: "Insiden dibuka",
      },
    },
    task: {
      description:
        "Menghentikan tugas yang terlalu lama berjalan, terus berulang, atau kehilangan prosesnya. Setiap penghentian membuka insiden.",
    },
  },
  health: {
    get: {
      title: "Kondisi tugas",
      titleShort: "Kondisi tugas",
      description:
        "Lihat lama tugas berjalan, jumlah giliran, dan kredit terpakai, serta kegagalan terbaru dan insiden terbuka. Batalkan tugas dari sini.",
      response: {
        running: "Tugas berjalan",
        failures: "Kegagalan terbaru",
        incidents: "Insiden terbuka",
        daySpent: "Kredit terpakai hari ini",
        dayCap: "Batas harian",
      },
      widget: {
        title: "Kondisi tugas",
        subtitle:
          "Pengawas memantau setiap eksekusi dan menghentikan tugas yang macet.",
        refresh: "Muat ulang",
        loading: "Memuat kondisi tugas…",
        spendToday: "Tugas hari ini memakai {{spent}} dari {{cap}} kredit",
        running: {
          title: "Sedang berjalan",
          empty: "Tidak ada tugas berjalan.",
        },
        failures: {
          title: "Kegagalan terbaru",
          empty: "Tidak ada kegagalan dalam 24 jam terakhir.",
        },
        incidents: {
          title: "Insiden terbuka",
          empty: "Tidak ada insiden terbuka.",
        },
        age: "Lama berjalan",
        turns: "Giliran",
        toolCalls: "Panggilan alat",
        spend: "Kredit terpakai",
        goal: "Tujuan {{goal}}",
        limit: "batas {{limit}}",
        lastError: "Kesalahan terakhir",
        noError: "Tidak ada kesalahan tercatat",
        cancel: "Batalkan",
        cancelling: "Membatalkan…",
        resolve: "Tandai selesai",
        credits: "{{amount}} kredit",
      },
    },
  },
  cancel: {
    post: {
      title: "Batalkan tugas",
      titleShort: "Batalkan tugas",
      description:
        "Hentikan tugas yang sedang berjalan beserta perulangan AI-nya dan catat pembatalan, atau tandai insiden sebagai selesai.",
      fields: {
        taskId: {
          label: "ID tugas",
          description: "Tugas berjalan yang akan dihentikan",
          placeholder: "ID tugas",
        },
        incidentId: {
          label: "ID insiden",
          description: "Insiden yang akan ditandai selesai",
        },
      },
      response: {
        cancelled: "Tugas dibatalkan",
        resolved: "Insiden selesai",
      },
    },
  },
  budgetCaps: {
    get: {
      title: "Batas anggaran tugas",
      titleShort: "Batas anggaran",
      description:
        "Batas kredit yang menghentikan tugas latar belakang, berlaku per eksekusi, per hari, dan per tujuan.",
      response: {
        rows: "Batas",
        daySpent: "Kredit terpakai hari ini",
      },
      widget: {
        title: "Batas anggaran tugas",
        subtitle:
          "Tugas berhenti secara tertib saat mencapai batas. Batas harian berlaku mutlak untuk semua eksekusi tanpa pengawasan.",
        refresh: "Muat ulang",
        add: "Tetapkan batas",
        loading: "Memuat batas…",
        empty: {
          title: "Belum ada batas yang ditetapkan",
          hint: "Batas bawaan berlaku: {{perTask}} kredit per eksekusi tugas, {{perDay}} per hari, dan {{perGoal}} per tujuan.",
          cta: "Tetapkan batas pertama",
        },
        spentToday: "{{spent}} kredit terpakai hari ini",
        enabled: "Aktif",
        disabled: "Nonaktif",
        credits: "{{amount}} kredit",
        none: "tidak ada",
      },
    },
    post: {
      title: "Tetapkan batas anggaran tugas",
      titleShort: "Tetapkan batas",
      description:
        "Buat atau perbarui batas kredit. Tetapkan satu batas untuk tiap pasangan cakupan dan kunci. Kunci tugas * adalah nilai bawaan untuk semua tugas.",
      fields: {
        scope: {
          label: "Cakupan",
          description: "Yang akan dibatasi",
        },
        key: {
          label: "Kunci",
          description:
            "Tugas: ID tugas atau *. Hari: global. Tujuan: nama tujuan atau * (tag goal:<name> pada tugas)",
          placeholder: "*",
        },
        maxCredits: {
          label: "Kredit maksimum",
          description:
            "Tugas berhenti saat pemakaian mencapai atau melebihi batas. Nilai 0 mencegah tugas berjalan.",
        },
        enabled: {
          label: "Aktif",
          description:
            "Jika dinonaktifkan, entri tetap tersimpan dan batasnya tidak diterapkan",
        },
        note: {
          label: "Catatan",
          description: "Alasan menetapkan batas ini",
          placeholder: "Agen riset yang berjalan semalaman",
        },
      },
      response: {
        id: "ID batas",
      },
      widget: {
        back: "Kembali",
        hint: "Tugas berhenti saat pemakaian mencapai batas. Batas harian selalu berlaku.",
      },
    },
  },
  dataSources: {
    fields: {
      resolution: { label: "Resolusi", description: "Durasi tiap interval" },
      range: { label: "Rentang", description: "Rentang waktu untuk kueri" },
      lookback: {
        label: "Rentang sebelumnya",
        description: "Jumlah batang tambahan sebelum awal rentang",
      },
      meta: { label: "Metadata", description: "Metadata eksekusi node" },
      metric: {
        label: "Metrik",
        description:
          "Tugas dimulai, selesai, gagal, atau dibatalkan pengawas, serta durasi, pemakaian kredit, atau insiden",
      },
      incidentType: {
        label: "Jenis insiden",
        description:
          "Khusus metrik insiden. Secara bawaan mencakup semua jenis.",
      },
    },
    taskHealth: {
      post: {
        title: "Kondisi tugas",
        titleShort: "Kondisi tugas",
        description:
          "Eksekusi tugas latar belakang, durasi, pemakaian kredit, dan insiden pengawas per interval",
        fields: {
          result: { label: "Nilai", description: "Nilai metrik per interval" },
        },
      },
    },
  },
  errors: {
    validation: {
      title: "Data tidak valid",
      description: "Periksa kolom yang disorot",
    },
    unauthorized: {
      title: "Belum masuk",
      description: "Masuk sebagai admin",
    },
    forbidden: {
      title: "Khusus admin",
      description: "Alat pengawas tugas memerlukan peran admin",
    },
    notFound: {
      title: "Tidak ditemukan",
      description: "Tugas atau insiden tersebut tidak ada",
    },
    conflict: {
      title: "Konflik",
      description: "Entri sudah berubah. Muat ulang lalu coba lagi",
    },
    server: {
      title: "Kesalahan server",
      description: "Permintaan gagal diselesaikan",
    },
    network: {
      title: "Kesalahan jaringan",
      description: "Permintaan tidak sampai ke server",
    },
    unknown: {
      title: "Kesalahan tak dikenal",
      description: "Terjadi kegagalan yang tidak terduga",
    },
    unsavedChanges: {
      title: "Perubahan belum disimpan",
      description: "Simpan atau batalkan perubahan terlebih dahulu",
    },
    nothingToDo:
      "Masukkan ID tugas untuk membatalkannya atau ID insiden untuk menandainya selesai",
    taskNotRunning: "Tugas {{taskId}} sedang tidak berjalan",
    incidentNotFound: "Insiden {{incidentId}} tidak ada",
    invalidCap: "Isi kunci dan jumlah kredit minimal 0 untuk menetapkan batas",
  },
  success: {
    title: "Selesai",
    description: "Tersimpan",
  },
};
