import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  dates: "{{from}} sampai {{through}}",
  asOf: "Per {{day}}",
  fiscalPeriod: "Periode buku {{period}}",
  comparison: "Dibandingkan dengan {{dates}}",
  comparisonUnavailable: "Data pembanding belum tersedia",
  readAt: "Dibaca pada {{time}} UTC",
  watermarkUnavailable:
    "Batas waktu pencatatan dan pemeriksaan belum diketahui",
  account: "Akun",
  debitCredit: "Debit {{debit}} · Kredit {{credit}}",
  ledgerTitle: "Entri jurnal untuk pos ini",
  accountCode: "Akun {{code}}",
  operatingPopulation:
    "Transaksi tercatat selain jurnal penutup dan pembaliknya",
  postedPopulation: "Transaksi tercatat termasuk jurnal pembalik",
  originalCurrency: "Hanya mata uang asal {{currency}}",
  loadingEvidence: "Memuat buku besar akun…",
  reconciled: "Jumlah entri jurnal sesuai dengan angka di laporan",
  noEntries: "Tidak ada transaksi tercatat dalam cakupan ini",
  originalAmount: "Nilai dalam mata uang asal: {{amount}}",
  bookedRate: "Kurs yang dicatat {{rate}}",
  mismatch:
    "Jumlah di buku besar berbeda dari laporan. Muat ulang laporan lalu coba lagi.",
  evidenceUnavailable:
    "Entri buku besar untuk mendukung angka ini belum lengkap.",
  retryEvidence: "Muat ulang buku besar",
  profitLossQuestion: "Apakah {{company}} mencetak laba?",
  balanceSheetQuestion: "Apa saja aset dan kewajiban {{company}}?",
  trialBalanceQuestion: "Apakah debit dan kredit {{company}} seimbang?",
  profit: "Pendapatan lebih besar daripada beban sebesar {{amount}}.",
  loss: "Beban lebih besar daripada pendapatan sebesar {{amount}}.",
  breakEven: "Pendapatan dan beban sama besar.",
  revenueExplanation:
    "Penjualan dan pendapatan lain setelah dikurangi pengembalian dana dan pembalikan.",
  expenseExplanation:
    "Beban tercatat setelah dikurangi pengembalian dana dan pembalikan.",
  balanceMatches: "Aset sama dengan jumlah kewajiban dan ekuitas.",
  balanceMismatch:
    "Aset berbeda dari jumlah kewajiban dan ekuitas. Periksa pencatatannya.",
  trialMatches: "Total debit sama dengan total kredit.",
  trialMismatch: "Total debit dan kredit berbeda. Periksa pencatatannya.",
};
