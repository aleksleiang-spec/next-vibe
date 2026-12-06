import type { translations as enTranslations } from "../en";

/**
 * Shared analytics vocabulary.
 *
 * Endpoints that use `analyticsWindowFields` spread these translations at the
 * root of their own i18n (`...analyticsTranslations`) so the field labels and
 * enum values resolve in their scope as well.
 */
export const translations: typeof enTranslations = {
  analytics: {
    review: "Tinjau",
    reviewItem: "Tinjau {{item}}",
    range: {
      label: "Periode",
      description: "Rentang waktu laporan",
      last7Days: "7 hari terakhir",
      last30Days: "30 hari terakhir",
      last90Days: "90 hari terakhir",
      last6Months: "6 bulan terakhir",
      last12Months: "12 bulan terakhir",
      allTime: "Sepanjang waktu",
      custom: "Pilih sendiri",
    },
    rangeShort: {
      last7Days: "7 hr",
      last30Days: "30 hr",
      last90Days: "90 hr",
      last6Months: "6 bln",
      last12Months: "12 bln",
      allTime: "Semua",
      custom: "Khusus",
    },
    from: {
      label: "Dari",
      description: "Tanggal mulai, termasuk hari yang dipilih (periode khusus)",
    },
    to: {
      label: "Hingga",
      description: "Tanggal akhir, termasuk hari yang dipilih (periode khusus)",
    },
    granularity: {
      label: "Kelompokkan menurut",
      description: "Ukuran interval pada grafik",
      auto: "Otomatis",
      day: "Hari",
      week: "Minggu",
      month: "Bulan",
    },
    answer: {
      current: "Jumlah {{label}} pada periode ini mencapai {{count}}.",
      steady: "Jumlah {{label}} tetap {{count}}.",
      up: "Jumlah {{label}} naik {{change}} menjadi {{count}}.",
      down: "Jumlah {{label}} turun {{change}} menjadi {{count}}.",
    },
    chart: {
      viewData: "Lihat data grafik",
      dataUnavailable: "Tidak tersedia",
      points: "{{value}} poin persentase",
      vsValue: "dibanding {{value}}",
      comparedTo: "dibanding {{period}}",
      vsPrevious: "dibanding periode sebelumnya",
      noPrevious: "tidak ada data sebelumnya",
      empty: "Tidak ada data pada periode ini.",
      total: "Total",
      other: "Lainnya",
      share: "Proporsi",
      unknown: "Tidak diketahui",
      none: "(tidak ada)",
      ofPrevious: "dari tahap sebelumnya",
      ofFirst: "dari tahap pertama",
      dropOff: "tidak lanjut",
      open: "Buka",
      openList: "Buka daftar",
      period: "Periode",
      showing: "Menampilkan {{count}} dari {{total}}",
      showAll: "Tampilkan semua",
      showLess: "Tampilkan lebih sedikit",
      series: "Deret",
      value: "Nilai",
      apply: "Terapkan",
      clearFilters: "Hapus filter",
      restoreRange: "Kembali ke rentang tanggal sebelumnya",
      filters: "Filter",
      refresh: "Muat ulang",
      byGranularity: "per {{granularity}}",
      groupedBy: {
        day: "per hari",
        week: "per minggu",
        month: "per bulan",
      },
    },
  },
};
