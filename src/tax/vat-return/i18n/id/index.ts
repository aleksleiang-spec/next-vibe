import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: { tax: "Pajak", vatReturn: "Pelaporan PPN" },
  title: "Draf laporan PPN",
  titleShort: "Draf laporan PPN",
  description: "Siapkan draf laporan PPN dan ekspor angkanya untuk ditinjau.",
  company: {
    label: "Perusahaan",
    description: "Perusahaan yang akan dilaporkan",
  },
  period: {
    label: "Periode",
    description:
      "Bulan atau kuartal. Usaha kecil di Jerman juga dapat memilih tahun kalender.",
    month: "{{month}} {{year}}",
    quarter: "Q{{quarter}} {{year}}",
  },
  disclaimer: "Periksa angkanya sebelum mengirim laporan lewat portal pajak.",
  summary: "{{company}}, {{from}} sampai {{to}}",
  formats: {
    DE_UST_ANNUAL: "SPT PPN tahunan Jerman (§ 13b)",
    SK_DPH: "Baris laporan DPH (DPHv25)",
    DE_USTVA: "Umsatzsteuer-Voranmeldung (UStVA)",
    DE_EUR_SMALL_BUSINESS: "Ringkasan EÜR untuk usaha kecil (§ 19 UStG)",
    AT_UVA: "Umsatzsteuervoranmeldung (U30)",
    AT_EA_SMALL_BUSINESS:
      "Ringkasan penerimaan dan pengeluaran (§ 6 Abs. 1 Z 27 UStG)",
    GENERIC_VAT: "Ringkasan laporan PPN menurut tarif",
  },
  dueByFormat: {
    DE_UST_ANNUAL:
      "Laporkan SPT tahunan melalui ELSTER setelah mencocokkan angsuran yang terutang.",
    SK_DPH:
      "Tenggat pengiriman elektronik jatuh pada tanggal 25 bulan berikutnya.",
    DE_USTVA: "Kirim melalui ELSTER paling lambat tanggal 10 bulan berikutnya.",
    DE_EUR_SMALL_BUSINESS:
      "Ajukan EÜR tahunan bersama laporan pajak penghasilan.",
    AT_UVA:
      "Kirim melalui FinanzOnline paling lambat tanggal 15 pada bulan kedua setelah periode pelaporan.",
    AT_EA_SMALL_BUSINESS:
      "Ringkasan penerimaan dan pengeluaran tahunan untuk usaha kecil.",
    GENERIC_VAT:
      "Periksa tenggat pelaporan yang ditetapkan otoritas pajak setempat.",
  },
  smallBusiness: {
    title: "Usaha kecil yang mendapat pembebasan ini tidak wajib melapor PPN",
    body: {
      DE_UST_ANNUAL: "",
      SK_DPH: "Perusahaan ini tidak terdaftar sebagai wajib PPN.",
      DE_USTVA: "Perusahaan tidak wajib mengajukan UStVA berkala.",
      DE_EUR_SMALL_BUSINESS:
        "Pengecualian § 19 berlaku untuk penjualan. Laporkan PPN yang terutang berdasarkan § 13b untuk periode terkait. Ringkasan EÜR ada di bawah.",
      AT_UVA: "Perusahaan tidak wajib mengajukan UVA berkala.",
      AT_EA_SMALL_BUSINESS:
        "Perusahaan ini memakai skema pembebasan usaha kecil berdasarkan § 6 Abs. 1 Z 27 UStG. Ringkasan penerimaan dan pengeluaran untuk periode ini tersedia di bawah.",
      GENERIC_VAT: "Rezim pajak ini tidak mewajibkan pelaporan PPN.",
    },
  },
  xmlSection: {
    SK_DPH: "Laporan kontrol (KV DPH)",
    DE_USTVA: "XML UStVA untuk ELSTER",
    DE_EUR_SMALL_BUSINESS: "Ekspor XML",
    AT_UVA: "XML UVA (U30) untuk FinanzOnline",
    AT_EA_SMALL_BUSINESS: "Ekspor XML",
    GENERIC_VAT: "Ekspor XML",
  },
  xmlNote: {
    SK_DPH: "Unggah XML KVDPHv25 ke portal eDane.",
    DE_USTVA:
      "XML ELSTER Anmeldungssteuern UStVA siap diimpor oleh konsultan pajak atau dikirim melalui ERiC. Pengiriman otomatis langsung ke ELSTER memerlukan sertifikat ERiC. Anda juga bisa menyalin Kennzahlen di atas ke Mein ELSTER atau mengunduh CSV.",
    DE_EUR_SMALL_BUSINESS:
      "Gunakan file CSV terstruktur di atas untuk EÜR Anda.",
    AT_UVA:
      "XML U30 untuk FinanzOnline siap diunggah ke portal atau diperiksa oleh konsultan pajak. Anda juga bisa mengunduh file CSV terstruktur di atas.",
    AT_EA_SMALL_BUSINESS: "Gunakan file CSV terstruktur di atas.",
    GENERIC_VAT:
      "Gunakan file CSV terstruktur di atas untuk pelaporan pajak setempat.",
  },
  lines: {
    title: "Baris laporan",
    line: "Baris",
    meaning: "Keterangan",
    base: "Dasar pengenaan pajak",
    amount: "Jumlah",
    r01: "Dasar pengenaan pajak 19 %",
    r02: "PPN 19 %",
    r01a: "Dasar pengenaan pajak 5 %",
    r02a: "PPN 5 %",
    r03: "Dasar pengenaan pajak 23 %",
    r04: "PPN 23 %",
    r09: "Dasar pengenaan pajak reverse charge 19 % (penerima wajib membayar pajak)",
    r10: "PPN reverse charge 19 %",
    r09a: "Dasar pengenaan pajak reverse charge 5 %",
    r10a: "PPN reverse charge 5 %",
    r09b: "Dasar pengenaan pajak reverse charge 23 %",
    r10b: "PPN reverse charge 23 %",
    r13: "Penyerahan yang dibebaskan dari pajak",
    r14: "bagian penyerahan barang di dalam Uni Eropa (§ 43)",
    r15: "bagian ekspor (§§ 46, 47)",
    r17: "Total PPN keluaran",
    r18: "PPN masukan yang dikreditkan 19 %",
    r18a: "PPN masukan yang dikreditkan 5 %",
    r19: "PPN masukan yang dikreditkan 23 %",
    r20: "bagian faktur domestik 19 %",
    r20a: "bagian faktur domestik 5 %",
    r21: "bagian faktur domestik 23 %",
    r24: "Koreksi dasar pengenaan pajak (nota kredit, § 25)",
    r25: "Koreksi PPN (nota kredit, § 25)",
    r32: "PPN kurang bayar",
    r33: "PPN lebih bayar (pengembalian)",
  },
  sections: {
    title: "Laporan kontrol",
    section: "Bagian",
    count: "Baris",
    A1: "A.1 Faktur keluaran untuk wajib PPN",
    A2: "A.2 Faktur keluaran dengan reverse charge domestik",
    B1: "B.1 Faktur masukan dengan pajak terutang oleh penerima",
    B2: "B.2 Faktur masukan domestik dengan pengkreditan PPN",
    B31: "B.3.1 Faktur sederhana yang diterima (total)",
    C1: "C.1 Nota kredit yang diterbitkan",
    D1: "D.1 Omzet yang tercatat di mesin kasir fiskal",
    D2: "D.2 Penyerahan lainnya (pelanggan tanpa ID PPN)",
  },
  warnings: {
    unclassifiedReverseCharge:
      "Periksa dasar pajak dalam EUR dan negara pemasok pada {{count}} transaksi pungut sendiri sebelum melapor.",
    noVatId:
      "Perusahaan belum memiliki ID PPN yang valid di pengaturan. Tambahkan ID sebelum mengirim laporan.",
    noTaxId:
      "Nomor pajak (Steuernummer) belum tercantum. Tambahkan di pengaturan perusahaan sebelum mengekspor laporan untuk ELSTER.",
    customerVatIds:
      "{{count}} faktur untuk pelanggan tanpa ID PPN dilaporkan di D.2.",
    unmappedRates:
      "{{count}} baris dengan tarif pajak nonstandar tidak tercantum dalam baris laporan yang dipetakan. Periksa baris tersebut.",
    b32Required:
      "PPN masukan yang dikreditkan dari faktur sederhana sudah mencapai 3.000 EUR. Rinci per pemasok di B.3.2 sebelum mengirim laporan.",
  },
  actions: {
    downloadEur: "Unduh CSV EÜR",
    openPortal: "Buka {{portal}}",
    downloadXml: "Unduh XML",
    downloadCsv: "Unduh CSV",
    openCompanySettings: "Buka pengaturan perusahaan",
    showXml: "Tampilkan XML",
    hideXml: "Sembunyikan XML",
    copy: "Salin",
    copied: "Tersalin",
    copyError: "Gagal menyalin. Pilih teks, lalu salin secara manual.",
    openLedgerVat: "Buka PPN di buku besar",
    openJournal: "Buka jurnal",
  },
  back: "Kembali",
  loading: "Menyiapkan draf laporan PPN…",
  pickCompany: "Pilih perusahaan untuk menyiapkan draf laporan PPN.",
  empty: "Tidak ada dokumen terkait pada periode ini.",
  errors: {
    validation: {
      title: "Permintaan tidak valid",
      description: "Pilih perusahaan dan bulan atau kuartal yang valid.",
    },
    unauthorized: {
      title: "Perlu masuk",
      description: "Masuk untuk menyiapkan laporan PPN.",
    },
    forbidden: {
      title: "Akses ditolak",
      description: "Anda bukan anggota perusahaan ini.",
    },
    notFound: {
      title: "Perusahaan tidak ditemukan",
      description: "Perusahaan tidak ada atau berstatus nonaktif.",
    },
    conflict: {
      title: "Konflik",
      description: "Data berubah saat laporan disiapkan. Coba lagi.",
    },
    server: {
      title: "Gagal menyiapkan laporan",
      description: "Gagal menyiapkan laporan PPN. Coba lagi.",
    },
    network: {
      title: "Gangguan jaringan",
      description: "Periksa koneksi, lalu coba lagi.",
    },
    unknown: {
      title: "Kesalahan tak terduga",
      description: "Terjadi kesalahan. Coba lagi.",
    },
    unsavedChanges: {
      title: "Perubahan belum disimpan",
      description: "Simpan atau buang perubahan terlebih dahulu.",
    },
  },
  success: {
    title: "Laporan PPN siap",
    description:
      "Baris laporan dan file ekspor sesuai dengan dokumen yang tersimpan.",
  },
};
