import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    billing: "Penagihan",
  },
  post: {
    title: "Rekonsiliasi biaya penyedia",
    titleShort: "Biaya penyedia",
    description:
      "Mengambil biaya OpenRouter yang sebenarnya untuk permintaan yang berakhir sebelum biayanya tiba (dihentikan, gagal, dikirim ulang) dan menandai mana yang tercatat di buku kredit. Pengguna tidak ditagih dari sini.",
    container: {
      title: "Rekonsiliasi biaya penyedia",
      description: "Cek biaya generasi yang masih terbuka",
    },
    fields: {
      batchSize: {
        label: "Maks. permintaan",
        description: "Batas permintaan yang diproses per jalan",
      },
      dryRun: {
        label: "Uji coba",
        description:
          "Hanya hitung permintaan yang jatuh tempo, tanpa cek atau mengubah apa pun",
      },
    },
    response: {
      claimed: "Permintaan jatuh tempo",
      settled: "Biaya diketahui",
      lookedUp: "Dicek di OpenRouter",
      retrying: "Coba lagi nanti",
      notFound: "Tidak pernah ditagih",
      failed: "Pengecekan dihentikan",
      ledgered: "Tercatat di buku",
      absorbedCostUsd: "Biaya di luar buku ($)",
      executionTimeMs: "Waktu eksekusi (ms)",
    },
    success: {
      title: "Biaya direkonsiliasi",
      description: "Biaya generasi yang terbuka sudah dicek",
    },
  },
  errors: {
    failed: "Rekonsiliasi biaya penyedia gagal: {{error}}",
    server: {
      title: "Kesalahan rekonsiliasi",
      description: "Rekonsiliasi biaya penyedia gagal",
    },
  },
  task: {
    name: "Rekonsiliasi biaya penyedia",
    description:
      "Setiap 10 menit: mengambil biaya OpenRouter yang sebenarnya untuk permintaan yang berakhir tanpa biaya",
  },
};
