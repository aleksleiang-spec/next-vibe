import { translations as analyticsTranslations } from "next-vibe/unified-ui/analytics/i18n/id";

import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  ...analyticsTranslations,
  get: {
    title: "Penerimaan pembayaran",
    titleShort: "Penerimaan",
    description:
      "Lihat pembayaran yang diterima, pengembalian dana, dan penerimaan setelah pengembalian dana per hari atau bulan. Tinjau pendapatan berulang pada akhir periode.",
    tags: {
      revenue: "Pendapatan",
      mrr: "MRR",
    },
    fields: {
      kind: {
        label: "Jenis",
        description: "Paket kredit, langganan baru, perpanjangan, atau semua",
      },
      provider: {
        label: "Pemroses pembayaran",
        description: "Hanya pembayaran melalui pemroses ini",
      },
      currency: {
        label: "Mata uang",
        description: "Hanya pembayaran dalam mata uang ini (USD, EUR, PLN)",
      },
      plan: {
        label: "Paket langganan",
        description: "Hanya pembayaran dan langganan untuk paket ini",
      },
      includeInternal: {
        label: "Sertakan akun admin",
        description: "Hitung juga pembayaran dari akun admin",
      },
    },
    response: {
      window: "Periode",
      appliedFilters: "Filter aktif",
      kpis: "Angka utama",
      revenueByKind: "Pendapatan menurut jenis",
      revenueByProcessor: "Pendapatan menurut pemroses",
      subscriptionFlow: "Langganan baru dan berakhir",
      byPlan: "Menurut paket atau produk",
      byCurrency: "Menurut mata uang",
      byProcessor: "Menurut pemroses pembayaran",
      recentPayments: "Pembayaran terbaru",
      fxRates: "Kurs ke USD",
    },
    errors: {
      validation: {
        title: "Filter tidak valid",
        description: "Periksa periode dan filter, lalu coba lagi.",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Masuk sebagai admin untuk melihat pendapatan.",
      },
      forbidden: {
        title: "Khusus admin",
        description: "Hanya admin yang dapat melihat pendapatan.",
      },
      notFound: {
        title: "Tidak ada hasil",
        description: "Tidak ada pembayaran yang cocok.",
      },
      server: {
        title: "Laporan gagal dimuat",
        description: "Gagal menyusun laporan pendapatan. Coba lagi.",
      },
      unknown: {
        title: "Kesalahan tak terduga",
        description: "Terjadi kesalahan saat memuat laporan.",
      },
      network: {
        title: "Gangguan koneksi",
        description: "Server tidak dapat dijangkau.",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Terapkan atau buang perubahan filter terlebih dahulu.",
      },
      conflict: {
        title: "Konflik data",
        description: "Data berubah saat dimuat. Muat ulang laporan.",
      },
    },
    success: {
      title: "Laporan siap",
      description: "Data pendapatan dimuat",
    },
  },
  widget: {
    answer: "Dana bersih yang diterima pada periode ini sebesar {{amount}}.",
    loadingReport: "Memuat pendapatan operasional…",
    operatingTitle: "Penerimaan pembayaran",
    currencyBasis:
      "Nominal berupa perkiraan dalam USD. Tanggal menggunakan UTC.",
    today: "Hari ini",
    todayInProgress: "Data hari ini masih berjalan.",
    collectionsTrend: "Tren penerimaan dan pengembalian dana",
    collectionsTrendHint:
      "Pembayaran mengikuti tanggal transaksi yang tercatat. Pengembalian dana mengikuti tanggal pengembalian yang tercatat.",
    showMetrics: "Tampilkan lebih banyak metrik",
    hideMetrics: "Tampilkan lebih sedikit metrik",
    emptyHint:
      "Ubah tanggal atau hapus filter untuk memperluas cakupan laporan.",
    filterDisclosure: "Filter",
    extra: {
      grossHint: "Langganan {{subs}} · paket {{packs}} · perkiraan USD",
      newSubsHint:
        "Langganan dimulai pada periode ini · {{count}} pembayaran pertama",
      churn30Hint:
        "Berakhir pada periode ini · tingkat berhenti 30 hari {{rate}}",
      notLoaded: "Laporan gagal dimuat. Muat ulang untuk mencoba lagi.",
      firstPayments: "Pembayaran pertama langganan",
      openAll: "Buka semua pembayaran",
      churnChart: "Tingkat berhenti langganan 30 hari",
      churnNote:
        "Langganan yang berakhir dalam 30 hari sebelum tiap titik ÷ langganan aktif pada awal 30 hari tersebut",
      kindPack: "Paket kredit",
      kindNew: "Pembayaran pertama langganan",
      kindRenewal: "Perpanjangan",
      paid: "Dibayar",
      subscriptionNote:
        "Angka langganan mengabaikan filter jenis dan mata uang.",
      netHint:
        "Penerimaan kotor dikurangi pengembalian dana pada periode ini. Sengketa dan biaya pemroses belum dikurangkan.",
      mrrHint:
        "Langganan aktif pada akhir periode, tarif paket tahunan dibagi 12",
      mrrChart: "Tren MRR",
      mrrNote: "Pendapatan berulang dari langganan yang aktif pada tiap titik.",
      churnRate: "{{rate}} dari langganan yang aktif pada awal periode",
      seriesMrr: "MRR",
      seriesActive: "Langganan aktif",
      packUnknown: "Paket kredit, jumlah kredit tidak tercatat",
      filterIgnored: "Filter jenis dan mata uang tidak memengaruhi angka ini",
      processorAll: "Semua pemroses pembayaran",
      currencyAll: "Semua mata uang",
    },
    group: {
      money: "Keuangan",
      customers: "Pelanggan dan langganan",
      volume: "Volume pembayaran",
    },
    kpi: {
      grossRevenueUsd: "Penerimaan kotor",
      netRevenueUsd: "Penerimaan bersih",
      refundsUsd: "Pengembalian dana",
      mrrUsd: "MRR",
      payingCustomers: "Pelanggan yang membayar",
      activeSubscriptions: "Langganan aktif",
      newSubscriptions: "Langganan baru",
      churnedSubscriptions: "Berakhir",
      renewals: "Perpanjangan",
      packPurchases: "Pembelian paket",
      disputes: "Sengketa pembayaran",
      failedPayments: "Pembayaran gagal",
    },
    hint: {
      grossRevenueUsd: "Dana yang diterima sebelum pengembalian dana",
      netRevenueUsd:
        "Penerimaan kotor dikurangi pengembalian dana pada periode ini",
      refundsUsd: "Pengembalian dana yang berhasil pada periode yang dipilih",
      mrrUsd: "Langganan aktif pada akhir periode, tarif tahunan dibagi 12",
      payingCustomers: "Akun dengan minimal satu pembayaran yang diterima",
      activeSubscriptions: "Aktif pada akhir periode",
      newSubscriptions: "Langganan yang dimulai pada periode ini",
      churnedSubscriptions: "Langganan yang berakhir pada periode ini",
      renewals: "Pembayaran perpanjangan yang diterima",
      packPurchases: "Pembayaran paket kredit yang diterima",
      disputes: "Sengketa tagihan balik yang dibuka pada periode ini",
      failedPayments: "Pembayaran yang gagal pada periode ini",
    },
    chart: {
      kind: "Pendapatan menurut jenis",
      processor: "Pendapatan menurut pemroses",
      flow: "Langganan baru dan berakhir",
    },
    series: {
      pack: "Paket kredit",
      newSubscription: "Langganan baru",
      renewal: "Perpanjangan",
      new: "Baru",
      churned: "Berakhir",
    },
    breakdown: {
      byPlan: "Menurut paket atau produk",
      byCurrency: "Menurut mata uang",
      byProcessor: "Menurut pemroses pembayaran",
      recent: "Pembayaran terbaru",
      recentHint:
        "Klik pembayaran untuk membukanya di daftar transaksi pemroses.",
      drillHint: "Klik baris untuk memfilter laporan.",
      plan: "Paket atau produk",
      currency: "Mata uang",
      processor: "Pemroses pembayaran",
      payment: "Pembayaran",
    },
    column: {
      revenueUsd: "Pendapatan",
      amount: "Nominal dalam mata uang asli",
      payments: "Pembayaran",
      customers: "Pelanggan",
      failed: "Gagal",
      refundsUsd: "Dana dikembalikan",
      usd: "USD",
    },
    label: {
      creditPack: "Paket kredit ({{credits}})",
      creditPackLarge: "Paket kredit (2,500)",
      pack: "Paket kredit",
      newSubscription: "Langganan baru, paket tidak tercatat",
      renewal: "Perpanjangan, paket tidak tercatat",
      rate: "1 {{currency}} = {{rate}} USD",
    },
    fxNote:
      "Total berupa perkiraan dalam USD dengan kurs tetap berikut: {{rates}}.",
    subscriptionNote:
      "Angka langganan hanya mengikuti filter pemroses dan paket.",
    filter: {
      kind: "Jenis",
      provider: "Pemroses pembayaran",
      currency: "Mata uang",
      plan: "Paket langganan",
      internal: "Termasuk admin",
    },
    empty: "Tidak ada penerimaan atau pengembalian dana pada periode ini",
    includeInternal: "Sertakan admin",
  },
  enums: {
    kind: {
      all: "Semua",
      pack: "Paket",
      newSubscription: "Pembayaran pertama",
      renewal: "Perpanjangan",
    },
    paymentProvider: {
      stripe: "Stripe",
      nowpayments: "NOWPayments",
      whop: "Whop",
    },
    paymentStatus: {
      pending: "Menunggu",
      processing: "Diproses",
      succeeded: "Berhasil",
      failed: "Gagal",
      canceled: "Dibatalkan",
      refunded: "Dana dikembalikan",
      expired: "Kedaluwarsa",
    },
    plan: {
      subscription: "Starter",
      plus: "Plus",
      pro: "Pro",
      ultra: "Ultra",
    },
  },
};
