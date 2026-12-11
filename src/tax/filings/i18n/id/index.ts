import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  back: "Kembali",
  list: {
    title: "Register pelaporan resmi",
    description:
      "Lihat pelaporan wajib dan tanda terima asli berdasarkan perusahaan dan periode.",
    empty: "Belum ada pelaporan untuk pilihan ini.",
    chooseCompany: "Pilih perusahaan untuk melihat riwayat pelaporannya.",
    loading: "Memuat riwayat pelaporan…",
    clearPeriod: "Semua periode",
    previous: "Sebelumnya",
    page: "Halaman {{page}}",
    next: "Berikutnya",
    total: "Pelaporan",
  },
  draft: {
    title: "Draf pelaporan baru",
    description:
      "Pilih jenis laporan, periode, dan cara pengajuan. Register menyimpan salinan tetap berkasnya.",
    save: "Simpan draf",
    saved: "Draf tercatat",
    statementDates: "Masukkan kedua tanggal dengan format YYYY-MM-DD.",
    vatPeriod:
      "Gunakan YYYY-MM, YYYY-Q1 hingga YYYY-Q4, atau YYYY untuk pelaporan tahunan.",
    controlHelp:
      "Kosongkan kolom berkas untuk membuat KVDPH biasa dari laporan. Lampirkan XML resmi untuk membetulkan atau mengganti pengajuan yang sudah dikonfirmasi.",
    attachmentHelp:
      "Lampirkan PDF atau XML yang benar-benar akan diajukan. Masukkan kode formulir yang tercantum di dalamnya. Maksimum 2 MiB.",
  },
  actions: {
    title: "Tindakan pelaporan",
    description: "Pilih tindakan dan periksa rincian pengajuan.",
    export: "Siapkan unduhan",
    simulate: "Jalankan simulasi",
    confirm: "Catat tanda terima resmi",
    saved: "Data pelaporan diperbarui",
    save: "Terapkan",
    exportHelp:
      "Ajukan berkas yang disimpan melalui portal resmi. Simpan tanda terima dari instansi dan catat di sini.",
    simulationHelp:
      "Simulasi berjalan secara lokal dan hanya menghasilkan nomor rujukan uji.",
    confirmedHelp:
      "Petugas mencatat tanda terima dari instansi yang disebutkan.",
    receiptHelp:
      "Masukkan tanggal dengan format YYYY-MM-DD dan lampirkan tanda terima asli dalam PDF atau XML, maksimum 2 MiB.",
    attest:
      "Saya telah mencocokkan tanda terima resmi dengan perusahaan, periode, dan berkas yang diajukan ini.",
    saveOriginal: "Simpan berkas asli",
    portal: "Portal pelaporan",
    guide: "Panduan resmi eDane",
    form: "Formulir atau panduan resmi",
    report: "Buka laporan sumber",
    replace: "Buat pengajuan pengganti",
    correct: "Buat pembetulan",
  },
  original: {
    title: "Tanda terima resmi asli",
    description:
      "Unduh berkas asli yang dilampirkan saat tanda terima dicatat.",
  },
  fields: {
    company: "Perusahaan",
    filing: "ID pengajuan",
    country: "Negara",
    kind: "Jenis laporan",
    mode: "Cara pengajuan",
    status: "Status",
    source: "Sumber berkas",
    period: "Masa PPN",
    from: "Awal periode",
    to: "Akhir periode",
    form: "Kode formulir",
    formFrom: "Formulir berlaku mulai",
    formTo: "Formulir berlaku sampai",
    previous: "ID pengajuan sebelumnya",
    relation: "Hubungan pengajuan",
    artifact: "Berkas pengajuan",
    mediaType: "Jenis berkas",
    original: "Berkas asli",
    sha256: "SHA-256",
    created: "Waktu pencatatan draf",
    operator: "Penanggung jawab",
    platform: "Saluran akses",
    downloaded: "Unduhan disediakan pada",
    resolved: "Hasil dicatat pada",
    successor: "ID pengajuan berikutnya",
    simulation: "Rujukan simulasi",
    reference: "Nomor tanda terima",
    issuer: "Instansi penerbit",
    submitted: "Tanggal pengajuan",
    acknowledged: "Tanggal tanda terima",
    receipt: "Tanda terima resmi",
    page: "Halaman",
  },
  kinds: {
    vat: "SPT PPN",
    control: "Laporan kontrol PPN",
    statements: "Laporan keuangan",
  },
  modes: {
    manual: "Pengajuan manual",
    sandbox: "Lingkungan uji lokal",
  },
  statuses: {
    draft: "Draf",
    downloaded: "Diunduh",
    simulated: "Disimulasikan",
    confirmed: "Dikonfirmasi petugas",
  },
  relations: {
    correction: "Pembetulan atas",
    replacement: "Pengganti untuk",
  },
  sources: {
    report: "Dibuat dari laporan",
    operator: "Berkas asli dilampirkan petugas",
  },
  errors: {
    invalid: "Periksa data pengajuan.",
    forbidden: "Tindakan ini memerlukan izin dari perusahaan.",
    missing:
      "Tidak ada pengajuan atau berkas asli dengan ID ini untuk perusahaan tersebut.",
    conflict:
      "Tindakan ini bertentangan dengan status pengajuan, pengajuan terkait, atau tanda terima.",
    server: "Tindakan gagal. Coba lagi.",
    unsaved: "Periksa perubahan yang belum disimpan.",
    period: "Masukkan periode yang sesuai untuk jenis laporan ini.",
    previous:
      "Pilih pengajuan sebelumnya dengan perusahaan, formulir, periode, dan cara pengajuan yang sama.",
    artifact:
      "Lampirkan PDF atau XML yang akan diajukan dan periksa kode formulir.",
    control:
      "Laporan kontrol harus sesuai dengan formulir resmi, perusahaan, periode, dan jenis pengajuan serta lolos validasi XSD.",
    receipt:
      "Lampirkan tanda terima resmi. Periksa nomor rujukan, tanggal, dan sidik digital berkas pengajuan.",
  },
};
