import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  collection: { dueWeek: "Jatuh tempo dalam 7 hari" },
  tags: {
    payment: "pembayaran",
    bill: "tagihan",
    ap: "utang-usaha",
  },
  get: {
    title: "Tagihan pemasok",
    titleShort: "Tagihan pemasok",
    description:
      "Cari utang usaha berdasarkan nomor tagihan, nama pemasok, atau ID tagihan. Saring hasil menurut perusahaan atau status.",
    errors: {
      validation: {
        title: "Kesalahan validasi",
        description: "Periksa parameter filter",
      },
      unauthorized: {
        title: "Belum masuk",
        description: "Masuk untuk melihat tagihan",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Anda bukan anggota perusahaan ini",
      },
      conflict: { title: "Konflik", description: "Konflik data" },
      server: {
        title: "Kesalahan server",
        description: "Gagal memuat tagihan",
      },
      unknown: {
        title: "Kesalahan tidak dikenal",
        description: "Terjadi kesalahan tak terduga",
      },
      network: {
        title: "Kesalahan jaringan",
        description: "Periksa koneksi Anda",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Perusahaan tidak ditemukan",
      },
      unsavedChanges: {
        title: "Perubahan belum disimpan",
        description: "Ada perubahan yang belum disimpan",
      },
    },
    success: {
      title: "Tagihan berhasil dimuat",
      description: "Daftar tagihan pemasok tersedia",
    },
    response: {
      totalCount: "Total",
      id: "ID",
      supplierName: "Pemasok",
      billNumber: "Nomor tagihan",
      billDate: "Tanggal tagihan",
      dueDate: "Jatuh tempo",
      currency: "Mata uang",
      billTotal: "Jumlah",
      status: "Status",
      createdAt: "Dibuat",
    },
  },
  companyId: {
    label: "Perusahaan",
    description: "Saring menurut perusahaan",
    placeholder: "UUID perusahaan",
  },
  search: {
    label: "Cari dokumen",
    description:
      "Cari utang usaha berdasarkan nomor tagihan, nama pemasok, atau ID tagihan. Saring hasil menurut perusahaan atau status.",
    placeholder: "Nomor tagihan atau pemasok",
  },
  status: {
    label: "Status",
    description: "Saring menurut status tagihan",
    placeholder: "Semua status",
  },
  page: { label: "Halaman", description: "Nomor halaman" },
  pageSize: { label: "Per halaman", description: "Hasil per halaman" },
  enums: {
    billStatus: {
      DRAFT: "Draf",
      RECEIVED: "Diterima",
      APPROVED: "Disetujui",
      PAID: "Lunas",
      DISPUTED: "Dalam sengketa",
    },
  },
  widget: {
    incomingBills: "Faktur yang diterima lewat email",
    filters: "Filter",
    pageCount: "Jumlah halaman",
    back: "Kembali",
    title: "Tagihan pemasok",
    newBill: "Catat tagihan",
    loading: "Memuat tagihan...",
    empty: {
      title: "Tidak ada tagihan pemasok",
      hint: "Catat tagihan saat menerima faktur dari pemasok.",
      cta: "Catat tagihan",
    },
    company: {
      select: "Pilih perusahaan",
      selected: "Perusahaan dipilih",
    },
    due: "Jatuh tempo",
    overdue: "Lewat jatuh tempo",
    view: "Lihat",
  },
};
