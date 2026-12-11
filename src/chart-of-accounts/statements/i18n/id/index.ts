import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Laporan keuangan",
  description:
    "Susun neraca dan laporan laba rugi dari jurnal yang telah dibukukan. Periksa kedua tahun buku sebelum mengekspor.",
  company: "Perusahaan",
  year: "Tahun awal tahun buku",
  classification: "Ukuran entitas menurut aturan setempat",
  country: "Negara",
  currency: "Mata uang fungsional",
  current: "Tahun buku berjalan",
  previous: "Tahun buku sebelumnya",
  form: "Formulir resmi",
  lines: "Pos laporan",
  accounts: "Akun buku besar",
  checks: "Selisih rekonsiliasi (berjalan / sebelumnya)",
  blockers: "Hal yang perlu diselesaikan",
  downloadWorksheet: "Unduh lembar kerja dan bukti",
  downloadXml: "Unduh XML terverifikasi",
  reviewToken: "Sidik digital lembar kerja",
  preparedAt: "Tanggal penyusunan lembar kerja",
  ready: "Lembar kerja laporan siap",
  export: "Tinjau sebelum ekspor XML",
  exportDescription:
    "Cantumkan rujukan pemeriksaan akuntan dan validasi angka laporan dengan skema XML resmi.",
  review: "Rujukan pemeriksaan akuntan",
  notes: "Rujukan catatan yang telah disetujui",
  largeSchedules: "Rujukan laporan arus kas dan perubahan ekuitas",
  reviewed:
    "Saya telah meninjau kedua tahun buku dan data untuk penyampaian laporan.",
  nace: "SK NACE (mis. 62.01.0)",
  street: "Jalan alamat terdaftar",
  buildingNumber: "Nomor bangunan",
  registrationReference: "Daftar perusahaan dan nomor pendaftaran",
  preparedOn: "Tanggal penyusunan laporan",
  approvedOn: "Tanggal persetujuan (jika disetujui)",
  prepare: "Susun lembar kerja",
  validate: "Validasi dan buat XML",
  validated: "XML sesuai dengan skema resmi",
  attachNotes:
    "Lampirkan catatan yang telah disetujui secara terpisah saat menyampaikan laporan. Simpan lembar kerja bersama XML.",
  filing: "Buka draf di register penyampaian laporan",
  checklist:
    "Periksa ukuran entitas, dasar penyusunan, kewajiban audit dan pengungkapan, saldo awal dan angka pembanding, rincian akun, larangan saling hapus, kurs penutupan, serta penyesuaian pajak dan penilaian. Untuk formulir biasa, pastikan penjualan yang dipetakan mencakup seluruh omzet neto menurut aturan. Cantumkan rujukan kertas kerja terverifikasi dan catatan yang telah selesai.",
  sources: "Sumber resmi",
  effectiveFrom: "Formulir berlaku sejak",
  mappedDates: "Rentang tanggal pemetaan terverifikasi",
  rules: "Aturan akuntansi",
  measure: "Peraturan Kementerian Keuangan",
  act: "Undang-Undang Akuntansi",
  instructions: "Petunjuk resmi",
  schema: "XSD resmi dan SHA-256",
  copied: "Tersalin",
  copyFailed: "Gagal menyalin",
  copyWorksheet: "Salin lembar kerja",
  copyXml: "Salin XML",
  unavailable: "Tidak tersedia",
  balance: "Neraca",
  income: "Laporan laba rugi",
  trace: "Akun sumber",
  turnover: "Omzet neto",
  size: {
    micro: "Entitas mikro",
    small: "Entitas kecil (formulir biasa)",
    large: "Entitas besar (formulir biasa)",
  },
  check: {
    trial: "Selisih debit dan kredit neraca saldo",
    balance: "Aset dikurangi liabilitas, ekuitas, dan laba atau rugi periode",
    result: "Selisih hasil neraca dan laporan laba rugi",
  },
  errors: {
    forbidden:
      "Akses memerlukan keanggotaan aktif sebagai akuntan, administrator, atau pemilik perusahaan.",
    invalid: "Periksa perusahaan, tahun buku, dan data penyampaian.",
    missing: "Perusahaan atau cakupan laporan tidak tersedia.",
    conflict: "Data ini belum cukup untuk menyusun laporan keuangan.",
    server: "Penyusunan laporan keuangan gagal. Coba lagi.",
    changed: "Susun ulang lembar kerja dan periksa angka terbaru.",
  },
  blocker: {
    entity:
      "Formulir ini berlaku untuk perusahaan yang memenuhi syarat. Untuk usaha perseorangan, gunakan lembar kerja buku besar.",
    country:
      "Belum ada format resmi yang terverifikasi untuk negara ini. Tinjau lembar kerja buku besar.",
    fiscal:
      "Pastikan awal tahun buku dan pilih tahun buku yang telah berakhir.",
    classification:
      "Pastikan ukuran entitas menurut standar akuntansi yang berlaku.",
    effective:
      "Formulir atau pemetaan akun belum terverifikasi untuk tanggal ini.",
    comparative:
      "Periode akuntansi pada tahun buku sebelumnya belum lengkap atau bertumpang tindih.",
    periods:
      "Periode akuntansi pada tahun buku berjalan belum lengkap atau bertumpang tindih.",
    open: "Tutup periode akuntansi ini sebelum mengekspor XML.",
    draft: "Bukukan atau selesaikan draf jurnal ini sebelum mengekspor.",
    empty:
      "Belum ada jurnal yang dibukukan pada tahun buku ini untuk mendukung angka laporan.",
    limit:
      "Jumlah jurnal melebihi batas. Rekonsiliasi seluruh buku belum tersedia.",
    currency:
      "Pastikan mata uang fungsional. Formulir Slovakia mensyaratkan EUR.",
    valuation:
      "Baris jurnal ini tidak memiliki nilai mata uang fungsional yang dapat dipakai. Periksa kurs dan valuasinya.",
    journal:
      "Periksa keutuhan jurnal, tautan perusahaan dan periode, serta keseimbangan debit dan kredit.",
    mapping: "Pemetaan akun ini ke pos resmi perlu diperiksa.",
    maturity:
      "Sertakan bukti jatuh tempo, pihak lawan, serta rincian saldo debit dan kredit.",
    correction:
      "Sertakan bukti nilai bruto, penyusutan, penurunan nilai, atau penilaian akun ini.",
    allocation:
      "Rekonsiliasikan pembukaan, penutupan, atau alokasi laba rugi sebelumnya pada akun ini.",
    sign: "Saldo akun bertanda terbalik. Periksa reklasifikasi dan penyajian saling hapus.",
    trial: "Debit dan kredit yang dibukukan berbeda.",
    balance:
      "Aset berbeda dari sumber pendanaan setelah hasil periode diperhitungkan.",
    result:
      "Hasil neraca dan laporan laba rugi tidak sesuai dengan buku besar.",
    rounding:
      "Jumlah dalam euro bulat tidak cocok. Tinjau pembulatan untuk formulir tanpa mengubah buku besar.",
    review: "Isi rujukan pemeriksaan akuntan dan konfirmasikan peninjauan.",
    notes: "Isi rujukan catatan atas laporan keuangan yang disusun terpisah.",
    largeSchedules:
      "Isi rujukan laporan arus kas dan perubahan ekuitas pada catatan laporan keuangan entitas besar.",
    identity:
      "Periksa nama resmi, DIČ, IČO, alamat, SK NACE, pendaftaran, dan tanggal laporan.",
    validator:
      "XML gagal divalidasi terhadap XSD resmi. Tidak ada XML yang dibuat.",
    changed:
      "Perusahaan, cakupan, atau pembukuan berubah setelah ditinjau. Susun ulang lembar kerja.",
  },
};
