import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  reverseChargeServices:
    "Hitung sendiri PPN Jerman tarif standar atas jasa pemasok ini",
  category: "Pembelian",
  orderAction: {
    backToOrder: "Kembali ke pesanan",
    keepOrder: "Pertahankan pesanan",
    openOrder: "Buka pesanan",
    expected: "Perkiraan tiba",
    total: "Total pesanan",
    notAvailable: "Tidak tersedia untuk pesanan ini",
  },
  tags: {
    purchasing: "Pembelian",
    vendor: "Pemasok",
    order: "Pesanan pembelian",
    receipt: "Penerimaan barang",
    create: "Buat",
    list: "Daftar",
    get: "Ambil",
    update: "Perbarui",
    deactivate: "Nonaktifkan",
    send: "Kirim",
    confirm: "Konfirmasi",
    receive: "Terima",
    cancel: "Batalkan",
    convertToBill: "Buat tagihan dari pesanan",
    addLine: "Tambah item",
    removeLine: "Hapus item",
  },
  endpointCategories: {
    purchasing: "Pembelian",
    vendors: "Pemasok",
    purchaseOrders: "Pesanan pembelian",
    purchasingOrders: "Pesanan pembelian",
    purchasingVendors: "Pemasok",
  },
  enums: {
    poStatus: {
      draft: "Draf",
      sent: "Terkirim",
      confirmed: "Terkonfirmasi",
      partiallyReceived: "Diterima sebagian",
      received: "Diterima",
      billed: "Sudah ditagih",
      cancelled: "Dibatalkan",
    },
  },

  // Vendor create
  vendorCreate: {
    post: {
      title: "Tambah pemasok",
      titleShort: "Tambah pemasok",
      description: "Daftarkan pemasok baru untuk perusahaan Anda.",
      widget: {
        back: "Kembali",
        viewVendor: "Buka data pemasok",
        createAnother: "Tambah pemasok lagi",
        subtitle:
          "Cukup daftarkan pemasok sekali. Setelah itu, pilih namanya saat membuat pesanan pembelian atau tagihan.",
        cancel: "Batalkan",
        allVendors: "Semua pemasok",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "Periksa semua kolom, lalu coba lagi",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk menambah pemasok",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Perlu peran anggota atau lebih tinggi",
        },
        conflict: {
          title: "Kode sudah digunakan",
          description: "Sudah ada pemasok dengan kode ini",
        },
        server: {
          title: "Kesalahan server",
          description: "Gagal menambah pemasok. Coba lagi.",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Perusahaan tidak ditemukan",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Pemasok ditambahkan",
        description: "Pemasok berhasil didaftarkan",
      },
      response: {
        id: "ID pemasok",
        name: "Nama",
        code: "Kode",
        email: "Email",
        isActive: "Aktif",
        createdAt: "Dibuat",
      },
    },
    companyId: {
      label: "Perusahaan",
      description: "Perusahaan yang mencatat pemasok ini",
      placeholder: "UUID perusahaan",
    },
    name: {
      label: "Nama pemasok",
      description: "Nama resmi pemasok",
      placeholder: "Acme GmbH",
    },
    code: {
      label: "Kode",
      description: "Kode internal singkat (opsional)",
      placeholder: "ACM-001",
    },
    email: {
      label: "Email",
      description: "Email pemasok",
      placeholder: "orders@acme.com",
    },
    phone: {
      label: "Telepon",
      description: "Nomor telepon pemasok",
      placeholder: "+49 30 12345678",
    },
    website: {
      label: "Situs web",
      description: "Situs web pemasok",
      placeholder: "https://acme.com",
    },
    vatNumber: {
      label: "Nomor PPN",
      description: "Nomor registrasi PPN pemasok",
      placeholder: "DE123456789",
    },
    taxId: {
      label: "Nomor pajak",
      description: "Nomor identifikasi pajak pemasok",
      placeholder: "12345678",
    },
    addressLine1: {
      label: "Alamat baris 1",
      description: "Nama jalan dan nomor",
      placeholder: "123 Main Street",
    },
    addressLine2: {
      label: "Alamat baris 2",
      description: "Unit, lantai, dan sebagainya",
      placeholder: "Lantai 2",
    },
    city: { label: "Kota", description: "Kota", placeholder: "Berlin" },
    region: {
      label: "Wilayah atau provinsi",
      description: "Wilayah atau provinsi",
      placeholder: "Berlin",
    },
    postalCode: {
      label: "Kode pos",
      description: "Kode pos setempat",
      placeholder: "10115",
    },
    country: {
      label: "Negara",
      description: "Kode negara (ISO 3166-1 alpha-2)",
      placeholder: "DE",
    },
    defaultCurrency: {
      label: "Mata uang bawaan",
      description: "Mata uang untuk pesanan pembelian ke pemasok ini",
      placeholder: "EUR",
    },
    defaultPaymentTermsDays: {
      label: "Tenggat pembayaran (hari)",
      description: "Jumlah hari yang biasanya diberikan untuk membayar",
      placeholder: "30",
    },
    notes: {
      label: "Catatan",
      description: "Catatan internal tentang pemasok ini",
      placeholder: "Pemasok utama untuk barang elektronik",
    },
  },

  // Vendor list
  vendorList: {
    get: {
      title: "Pemasok",
      titleShort: "Pemasok",
      description: "Tampilkan semua pemasok untuk satu perusahaan.",
      widget: {
        back: "Kembali",
        active: "Aktif",
        inactive: "Nonaktif",
        total: "total",
        createVendor: "Pemasok baru",
        empty: "Belum ada pemasok",
        vatLabel: "PPN",
        vatPrefix: "PPN:",
        paymentTerms: "Bayar dalam {{days}} hari",
        paymentTermsPrefix: "Tenggat",
        paymentTermsSuffix: "h",
        loading: "Memuat…",
        subtitle: "Lihat pemasok, syarat pembayaran, dan kontaknya.",
        filterAll: "Semua",
        statusFilter: "Status pemasok",
        search: "Cari nama, kode, email, atau nomor PPN",
        colVendor: "Pemasok",
        colContact: "Email",
        colCurrency: "Mata uang",
        colStatus: "Status",
        emptyHint:
          "Daftarkan pemasok Anda, lalu pilih namanya saat membuat pesanan pembelian atau tagihan pemasok.",
        noMatch: "Tidak ada pemasok yang cocok dengan filter ini",
        clearFilters: "Hapus filter",
        count: "{{shown}} dari {{total}} pemasok",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "Periksa kolom yang wajib diisi",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk melihat daftar pemasok",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki akses ke perusahaan ini",
        },
        conflict: { title: "Konflik", description: "Konflik data" },
        server: {
          title: "Kesalahan server",
          description: "Gagal menampilkan daftar pemasok",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Perusahaan tidak ditemukan",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Daftar pemasok dimuat",
        description: "Daftar pemasok berhasil diambil",
      },
      response: {
        id: "ID pemasok",
        name: "Nama",
        code: "Kode",
        email: "Email",
        vatNumber: "PPN",
        defaultCurrency: "Mata uang",
        defaultPaymentTermsDays: "Syarat pembayaran",
        isActive: "Aktif",
        createdAt: "Dibuat",
      },
    },
    companyId: {
      label: "Perusahaan",
      description: "Perusahaan yang daftar pemasoknya ingin ditampilkan",
    },
  },

  // Vendor get
  vendorGet: {
    get: {
      title: "Ambil data pemasok",
      titleShort: "Detail pemasok",
      description: "Ambil detail lengkap pemasok.",
      widget: {
        companyName: "Perusahaan",
        orderCount: "Pesanan pembelian",
        receivingCount: "Menunggu penerimaan barang",
        details: "Detail pemasok",
        related: "Tindakan untuk pemasok",
        backToList: "Pemasok",
        back: "Kembali",
        edit: "Edit pemasok",
        createOrder: "Pesanan pembelian baru",
        viewOrders: "Lihat pesanan",
        deactivate: "Nonaktifkan",
        select: "Pilih pemasok",
        paymentTerms: "Syarat pembayaran",
        dueOnReceipt: "Bayar saat tagihan diterima",
        netDays: "Bayar dalam {{days}} hari",
        address: "Alamat",
        deactivateTitle: "Nonaktifkan {{name}}?",
        deactivateMessage:
          "Pemasok ini tidak bisa dipilih untuk pesanan baru. Pesanan pembelian dan tagihan yang sudah ada tetap berlaku.",
        deactivateFailed: "Pemasok gagal dinonaktifkan",
        loadFailed: "Gagal memuat data pemasok ini",
        retry: "Coba lagi",
        loading: "Memuat data pemasok",
      },
      vendorId: {
        label: "ID pemasok",
        description: "Pemasok yang ingin ditampilkan",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "ID pemasok tidak valid",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk melihat pemasok",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki akses ke pemasok ini",
        },
        conflict: { title: "Konflik", description: "Konflik data" },
        server: {
          title: "Kesalahan server",
          description: "Gagal memuat data pemasok",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Pemasok tidak ditemukan",
          description: "Data pemasok tidak ada",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Data pemasok dimuat",
        description: "Detail pemasok berhasil diambil",
      },
      response: {
        id: "ID pemasok",
        companyId: "ID perusahaan",
        name: "Nama",
        code: "Kode",
        email: "Email",
        phone: "Telepon",
        website: "Situs web",
        vatNumber: "Nomor PPN",
        taxId: "Nomor pajak",
        addressLine1: "Alamat",
        addressLine2: "Alamat baris 2",
        city: "Kota",
        region: "Wilayah",
        postalCode: "Kode pos",
        country: "Negara",
        defaultCurrency: "Mata uang",
        defaultPaymentTermsDays: "Tenggat pembayaran (hari)",
        isActive: "Aktif",
        notes: "Catatan",
        createdAt: "Dibuat",
        updatedAt: "Diperbarui",
      },
    },
  },

  // Vendor update
  vendorUpdate: {
    patch: {
      title: "Perbarui pemasok",
      titleShort: "Perbarui pemasok",
      description: "Perbarui detail pemasok.",
      isActive: {
        label: "Aktif",
        description:
          "Hanya pemasok aktif yang bisa dipilih untuk pesanan pembelian baru.",
      },
      widget: {
        backToVendor: "Kembali ke data pemasok",
        viewVendor: "Lihat pemasok",
        sectionStatus: "Status",
        title: "Edit pemasok",
        cancel: "Batalkan",
        save: "Simpan perubahan",
        sectionCompany: "Perusahaan dan pajak",
        sectionContact: "Kontak",
        sectionAddress: "Alamat",
        sectionTerms: "Syarat pembelian",
      },
      vendorId: {
        label: "ID pemasok",
        description: "Pemasok yang ingin diperbarui",
      },
      name: {
        label: "Nama pemasok",
        description: "Nama resmi pemasok",
        placeholder: "Acme GmbH",
      },
      code: {
        label: "Kode",
        description: "Kode internal singkat",
        placeholder: "ACM-001",
      },
      email: {
        label: "Email",
        description: "Email pemasok",
        placeholder: "orders@acme.com",
      },
      phone: {
        label: "Telepon",
        description: "Nomor telepon pemasok",
        placeholder: "+49 30 12345678",
      },
      website: {
        label: "Situs web",
        description: "Situs web pemasok",
        placeholder: "https://acme.com",
      },
      vatNumber: {
        label: "Nomor PPN",
        description: "Nomor registrasi PPN pemasok",
        placeholder: "DE123456789",
      },
      taxId: {
        label: "Nomor pajak",
        description: "Nomor identifikasi pajak",
        placeholder: "12345678",
      },
      addressLine1: {
        label: "Alamat baris 1",
        description: "Nama jalan dan nomor",
        placeholder: "123 Main Street",
      },
      addressLine2: {
        label: "Alamat baris 2",
        description: "Unit, lantai, dan sebagainya",
        placeholder: "Lantai 2",
      },
      city: { label: "Kota", description: "Kota", placeholder: "Berlin" },
      region: {
        label: "Wilayah atau provinsi",
        description: "Wilayah atau provinsi",
        placeholder: "Berlin",
      },
      postalCode: {
        label: "Kode pos",
        description: "Kode pos setempat",
        placeholder: "10115",
      },
      country: {
        label: "Negara",
        description: "Kode negara (ISO 3166-1 alpha-2)",
        placeholder: "DE",
      },
      defaultCurrency: {
        label: "Mata uang bawaan",
        description: "Mata uang untuk pesanan pembelian ke pemasok ini",
        placeholder: "EUR",
      },
      defaultPaymentTermsDays: {
        label: "Tenggat pembayaran (hari)",
        description: "Jumlah hari yang diberikan untuk membayar secara bawaan",
        placeholder: "30",
      },
      notes: {
        label: "Catatan",
        description: "Catatan internal tentang pemasok ini",
        placeholder: "Pemasok utama",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "Periksa kolom yang wajib diisi",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk memperbarui pemasok",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki akses ke pemasok ini",
        },
        conflict: {
          title: "Konflik kode",
          description: "Kode pemasok itu sudah digunakan",
        },
        server: {
          title: "Kesalahan server",
          description: "Gagal memperbarui data pemasok",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Pemasok tidak ditemukan",
          description: "Data pemasok tidak ada",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Data pemasok diperbarui",
        description: "Data pemasok berhasil diperbarui",
      },
      response: {
        id: "ID pemasok",
        name: "Nama",
        isActive: "Aktif",
        updatedAt: "Diperbarui",
      },
    },
  },

  // Vendor deactivate
  vendorDeactivate: {
    post: {
      title: "Nonaktifkan pemasok",
      titleShort: "Nonaktifkan",
      description:
        "Tandai pemasok sebagai nonaktif. Pesanan pembelian yang sudah ada tetap berlaku.",
      vendorId: {
        label: "ID pemasok",
        description: "Pemasok yang ingin dinonaktifkan",
      },
      widget: {
        warning:
          "Pemasok ini tidak bisa dipilih untuk pesanan pembelian baru. Pesanan, penerimaan barang, dan tagihan yang sudah ada tetap berlaku. Untuk mengaktifkannya kembali, buka Edit pemasok.",
        backToList: "Kembali ke daftar pemasok",
        backToVendor: "Kembali ke data pemasok",
        subtitle: "Berhenti memesan dari pemasok ini.",
        cancel: "Batalkan",
        openVendor: "Buka data pemasok",
        alreadyInactive: "Pemasok ini sudah nonaktif",
        reactivateHint:
          "Untuk memesan lagi dari pemasok ini, buka datanya, pilih Edit pemasok, lalu aktifkan kembali.",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "ID pemasok tidak valid",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk menonaktifkan pemasok",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki akses ke pemasok ini",
        },
        conflict: { title: "Konflik", description: "Konflik data" },
        server: {
          title: "Kesalahan server",
          description: "Gagal menonaktifkan pemasok",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Pemasok tidak ditemukan",
          description: "Data pemasok tidak ada",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Pemasok dinonaktifkan",
        description: "Pemasok kini nonaktif",
      },
      response: {
        id: "ID pemasok",
        isActive: "Aktif",
      },
    },
  },

  // PO create
  orderCreate: {
    post: {
      title: "Buat pesanan pembelian",
      titleShort: "Buat pesanan",
      description: "Buat draf pesanan pembelian baru.",
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "Periksa semua kolom, lalu coba lagi",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk membuat pesanan pembelian",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Perlu peran anggota atau lebih tinggi",
        },
        conflict: { title: "Konflik", description: "Konflik data" },
        server: {
          title: "Kesalahan server",
          description: "Gagal membuat pesanan pembelian. Coba lagi.",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Pemasok atau perusahaan tidak ditemukan",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Pesanan pembelian dibuat",
        description: "Pesanan pembelian disimpan sebagai draf",
      },
      widget: {
        browseVendors: "Lihat daftar pemasok",
        browseWarehouses: "Lihat daftar gudang",
        viewOrder: "Buka pesanan pembelian",
        backToList: "Kembali ke daftar",
        subtitle:
          "Pilih pemasok dan tujuan pengiriman. Tambahkan barang di layar berikutnya.",
        cancel: "Batalkan",
        nextStep:
          "Draf sudah siap. Tambahkan barang, lalu tandai pesanan sebagai terkirim.",
        sectionSupplier: "Pemasok",
        sectionDelivery: "Pengiriman",
      },
      response: {
        id: "ID pesanan pembelian",
        poNumber: "Nomor pesanan pembelian",
        status: "Status",
        subtotal: "Subtotal",
        taxAmount: "Pajak",
        total: "Total",
        createdAt: "Dibuat",
      },
    },
    companyId: {
      label: "Perusahaan",
      description: "Perusahaan yang menerbitkan pesanan pembelian ini",
      placeholder: "UUID perusahaan",
    },
    vendorId: {
      label: "Pemasok",
      description: "Pemasok yang menerima pesanan pembelian ini",
      placeholder: "UUID pemasok",
    },
    currency: {
      label: "Mata uang",
      description: "Mata uang pesanan pembelian",
      placeholder: "EUR",
    },
    expectedDeliveryDate: {
      label: "Perkiraan pengiriman",
      description: "Perkiraan tanggal pengiriman (opsional)",
      placeholder: "2024-03-01",
    },
    deliveryWarehouseId: {
      label: "Gudang tujuan",
      description: "Gudang penerima barang (opsional)",
      placeholder: "UUID gudang",
    },
    notes: {
      label: "Catatan",
      description: "Catatan internal untuk pesanan pembelian ini",
      placeholder: "Pesanan mendesak",
    },
    lines: {
      label: "Daftar item",
      description: "Produk dan jumlah yang ingin dipesan",
    },
    lineDescription: {
      label: "Deskripsi",
      description: "Deskripsi item",
      placeholder: "Kursi kantor",
    },
    lineProductId: {
      label: "ID produk",
      description: "Produk dari katalog (opsional)",
      placeholder: "UUID produk",
    },
    lineQuantity: {
      label: "Jumlah",
      description: "Jumlah unit",
      placeholder: "10",
    },
    lineUnitPrice: {
      label: "Harga satuan",
      description: "Harga per unit",
      placeholder: "99.00",
    },
    lineTaxRate: {
      label: "Tarif pajak",
      description: "Tarif pajak dalam desimal (mis. 0.19 = 19%)",
      placeholder: "0.19",
    },
    lineSortOrder: {
      label: "Urutan",
      description: "Posisi item dalam daftar",
      placeholder: "0",
    },
  },

  // PO list
  orderList: {
    get: {
      title: "Pesanan pembelian",
      titleShort: "Pesanan",
      description:
        "Tampilkan pesanan pembelian untuk satu perusahaan. Jika perlu, filter berdasarkan status.",
      widget: {
        newOrder: "Pesanan pembelian baru",
        empty: "Tidak ada pesanan pembelian.",
        statusAll: "Semua",
        orders: "pesanan pembelian",
        order: "pesanan pembelian",
        colPoVendor: "Pesanan pembelian / pemasok",
        colDate: "Tanggal",
        colAmount: "Jumlah",
        colStatus: "Status",
        deliveryArrow: "→",
        overdue: "terlambat",
        readyToBill: "Barang diterima, siap ditagih",
        openAttentionOrder: "Buka pesanan {{reference}}",
        attentionCount: "Pesanan yang perlu ditinjau: {{count}}",
        actionNeeded: "pesanan pembelian perlu ditinjau",
        back: "Kembali",
        loading: "Memuat…",
      },
      companyId: {
        label: "Perusahaan",
        description:
          "Perusahaan yang daftar pesanan pembeliannya ingin ditampilkan",
      },
      status: {
        label: "Filter status",
        description: "Filter berdasarkan status pesanan pembelian (opsional)",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "Periksa kolom yang wajib diisi",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk melihat daftar pesanan pembelian",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki akses ke perusahaan ini",
        },
        conflict: { title: "Konflik", description: "Konflik data" },
        server: {
          title: "Kesalahan server",
          description: "Gagal menampilkan daftar pesanan pembelian",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Perusahaan tidak ditemukan",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Pesanan pembelian dimuat",
        description: "Daftar pesanan pembelian berhasil diambil",
      },
      response: {
        id: "ID pesanan pembelian",
        poNumber: "Nomor pesanan pembelian",
        vendorId: "Pemasok",
        vendorName: "Pemasok",
        status: "Status",
        currency: "Mata uang",
        total: "Total",
        expectedDeliveryDate: "Perkiraan pengiriman",
        createdAt: "Dibuat",
      },
    },
  },

  // PO get
  orderGet: {
    get: {
      title: "Ambil pesanan pembelian",
      titleShort: "Detail pesanan",
      description:
        "Ambil pesanan pembelian beserta semua item dan riwayat penerimaan barang.",
      widget: {
        precision:
          "Total tiap item dihitung dari harga satuan asli pemasok, sebelum angka dibulatkan untuk ditampilkan.",
        back: "Kembali",
        send: "Tandai sebagai terkirim",
        confirm: "Tandai sebagai terkonfirmasi",
        receive: "Terima barang",
        convertToBill: "Buat tagihan dari pesanan",
        viewBill: "Lihat tagihan",
        addLine: "+ Tambah item",
        cancel: "Batalkan pesanan",
        edit: "Edit",
        select: "Pilih pesanan pembelian",
        linesHeader: "Daftar item",
        receiptsHeader: "Riwayat penerimaan barang",
        noLines: "Belum ada item.",
        noReceipts: "Belum ada penerimaan barang.",
        colDescription: "Deskripsi",
        colQtyPrice: "Jml. × harga",
        colLineTotal: "Total",
        delivery: "Perkiraan pengiriman:",
        overdue: "(terlambat)",
        received: "diterima",
        billCreated: "Tagihan utang usaha dibuat dari pesanan pembelian ini.",
        vendorLabel: "Pemasok:",
      },
      poId: {
        label: "ID pesanan pembelian",
        description: "Pesanan pembelian yang ingin ditampilkan",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "ID pesanan pembelian tidak valid",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk melihat pesanan pembelian",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki akses ke pesanan pembelian ini",
        },
        conflict: { title: "Konflik", description: "Konflik data" },
        server: {
          title: "Kesalahan server",
          description: "Gagal memuat pesanan pembelian",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Pesanan pembelian tidak ditemukan",
          description: "Pesanan pembelian tidak ada",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Pesanan pembelian dimuat",
        description: "Detail pesanan pembelian berhasil diambil",
      },
      response: {
        id: "ID pesanan pembelian",
        companyId: "ID perusahaan",
        vendorId: "ID pemasok",
        poNumber: "Nomor pesanan pembelian",
        status: "Status",
        currency: "Mata uang",
        expectedDeliveryDate: "Perkiraan pengiriman",
        deliveryWarehouseId: "Gudang tujuan",
        notes: "Catatan",
        subtotal: "Subtotal",
        taxAmount: "Pajak",
        total: "Total",
        billId: "ID tagihan",
        confirmedAt: "Terkonfirmasi",
        receivedAt: "Diterima",
        createdAt: "Dibuat",
        updatedAt: "Diperbarui",
        lines: "Item",
        lineId: "ID item",
        lineProductId: "ID produk",
        lineDescription: "Deskripsi",
        lineQuantity: "Jml.",
        lineUnitPrice: "Harga satuan",
        lineTaxRate: "Tarif pajak",
        lineTaxAmount: "Pajak",
        lineTotal: "Total",
        lineQuantityReceived: "Diterima",
        receipts: "Penerimaan barang",
        receiptId: "ID penerimaan barang",
        receiptReceivedAt: "Waktu penerimaan",
        receiptNotes: "Catatan",
      },
    },
  },

  // PO update
  orderUpdate: {
    patch: {
      title: "Perbarui pesanan pembelian",
      titleShort: "Perbarui pesanan",
      description: "Edit detail dan daftar item pada draf pesanan pembelian.",
      widget: {
        backToPO: "Kembali ke pesanan pembelian",
        title: "Edit pesanan pembelian",
        cancel: "Batalkan",
        save: "Simpan perubahan",
        lockedTitle: "Hanya draf yang bisa diedit",
        lockedMessage:
          "Pesanan ini sudah dikirim. Untuk mengganti pemasok, mata uang, atau detail pengiriman, batalkan pesanan ini dan buat yang baru.",
      },
      poId: {
        label: "ID pesanan pembelian",
        description: "Pesanan pembelian yang ingin diperbarui",
      },
      vendorId: {
        label: "Pemasok",
        description: "Ganti pemasok (opsional)",
        placeholder: "UUID pemasok",
      },
      currency: {
        label: "Mata uang",
        description: "Mata uang pesanan pembelian",
        placeholder: "EUR",
      },
      expectedDeliveryDate: {
        label: "Perkiraan pengiriman",
        description: "Perkiraan tanggal pengiriman",
        placeholder: "2024-03-01",
      },
      deliveryWarehouseId: {
        label: "Gudang tujuan",
        description: "Gudang penerima barang",
        placeholder: "UUID gudang",
      },
      notes: {
        label: "Catatan",
        description: "Catatan internal untuk pesanan pembelian ini",
        placeholder: "Pesanan mendesak",
      },
      lines: {
        label: "Daftar item",
        description: "Ganti semua item (opsional)",
      },
      lineDescription: {
        label: "Deskripsi",
        description: "Deskripsi item",
        placeholder: "Kursi kantor",
      },
      lineProductId: {
        label: "ID produk",
        description: "Produk dari katalog (opsional)",
        placeholder: "UUID produk",
      },
      lineQuantity: {
        label: "Jumlah",
        description: "Jumlah unit",
        placeholder: "10",
      },
      lineUnitPrice: {
        label: "Harga satuan",
        description: "Harga per unit",
        placeholder: "99.00",
      },
      lineTaxRate: {
        label: "Tarif pajak",
        description: "Tarif pajak dalam desimal",
        placeholder: "0.19",
      },
      lineSortOrder: {
        label: "Urutan",
        description: "Posisi item dalam daftar",
        placeholder: "0",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "Periksa kolom yang wajib diisi",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk memperbarui pesanan pembelian",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki akses ke pesanan pembelian ini",
        },
        conflict: {
          title: "Pesanan bukan draf",
          description:
            "Hanya pesanan pembelian berstatus draf yang bisa diedit",
        },
        server: {
          title: "Kesalahan server",
          description: "Gagal memperbarui pesanan pembelian",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Pesanan pembelian tidak ditemukan",
          description: "Pesanan pembelian tidak ada",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Pesanan pembelian diperbarui",
        description: "Pesanan pembelian diperbarui",
      },
      response: {
        id: "ID pesanan pembelian",
        status: "Status",
        subtotal: "Subtotal",
        taxAmount: "Pajak",
        total: "Total",
        updatedAt: "Diperbarui",
      },
    },
  },

  // PO send
  orderSend: {
    post: {
      title: "Tandai pesanan pembelian sebagai terkirim",
      titleShort: "Tandai sebagai terkirim",
      description: "Catat bahwa pesanan pembelian sudah dikirim.",
      poId: {
        label: "ID pesanan pembelian",
        description: "Pesanan pembelian yang ingin dikirim",
      },
      widget: {
        back: "Kembali",
        consequence:
          "Status pesanan berubah menjadi terkirim. Setelah pemasok membalas, konfirmasikan pesanan, lalu catat penerimaan barang.",
        blocked: "Hanya draf pesanan yang bisa ditandai sebagai terkirim.",
        noLines: "Tambahkan minimal satu item sebelum mengirim pesanan.",
        backToPO: "Kembali ke pesanan pembelian",
        warning:
          "Tindakan ini mengubah status pesanan menjadi terkirim di ruang kerja ini.",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "ID pesanan pembelian tidak valid",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk mengirim pesanan pembelian",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki akses ke pesanan pembelian ini",
        },
        conflict: {
          title: "Pesanan bukan draf",
          description:
            "Hanya pesanan pembelian berstatus draf yang bisa dikirim",
        },
        server: {
          title: "Kesalahan server",
          description: "Gagal mengirim pesanan pembelian",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Pesanan pembelian tidak ditemukan",
          description: "Pesanan pembelian tidak ada",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Pesanan pembelian ditandai sebagai terkirim",
        description: "Pesanan pembelian kini berstatus terkirim.",
      },
      response: {
        id: "ID pesanan pembelian",
        status: "Status",
      },
    },
  },

  // PO confirm
  orderConfirm: {
    post: {
      title: "Konfirmasi pesanan pembelian",
      titleShort: "Konfirmasi pesanan",
      description: "Catat konfirmasi pesanan pembelian dari pemasok.",
      poId: {
        label: "ID pesanan pembelian",
        description: "Pesanan pembelian yang ingin dikonfirmasi",
      },
      widget: {
        back: "Kembali",
        consequence:
          "Pemasok sudah menyetujui pesanan. Pesanan tetap terbuka sampai semua barang diterima.",
        blocked: "Hanya pesanan yang sudah terkirim yang bisa dikonfirmasi.",
        backToPO: "Kembali ke pesanan pembelian",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "ID pesanan pembelian tidak valid",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk mengonfirmasi pesanan pembelian",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki akses ke pesanan pembelian ini",
        },
        conflict: {
          title: "Status tidak valid",
          description:
            "Hanya pesanan pembelian yang sudah terkirim yang bisa dikonfirmasi",
        },
        server: {
          title: "Kesalahan server",
          description: "Gagal mengonfirmasi pesanan pembelian",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Pesanan pembelian tidak ditemukan",
          description: "Pesanan pembelian tidak ada",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Pesanan pembelian dikonfirmasi",
        description: "Pesanan pembelian ditandai sebagai terkonfirmasi",
      },
      response: {
        id: "ID pesanan pembelian",
        status: "Status",
        confirmedAt: "Waktu konfirmasi",
      },
    },
  },

  // PO receive
  orderReceive: {
    post: {
      title: "Terima barang",
      titleShort: "Terima barang",
      description:
        "Catat penerimaan barang untuk pesanan pembelian. Sistem akan mencatat pergerakan stok.",
      widget: {
        retry: "Coba lagi",
        loading: "Memuat pesanan…",
        remaining: "Sisa {{quantity}}",
        noOpenLines: "Semua barang yang dipesan sudah diterima.",
        backToPO: "Kembali ke pesanan pembelian",
      },
      poId: {
        label: "ID pesanan pembelian",
        description: "Pesanan pembelian untuk penerimaan barang",
      },
      warehouseId: {
        label: "Gudang",
        description: "Gudang penerima barang (opsional)",
        placeholder: "UUID gudang",
      },
      notes: {
        label: "Catatan",
        description: "Catatan pengiriman ini",
        placeholder: "Surat jalan #12345",
      },
      lines: {
        label: "Barang yang diterima",
        description: "Jumlah yang diterima per item",
      },
      linePoLineId: { label: "ID item", description: "Item pesanan pembelian" },
      lineQuantityReceived: {
        label: "Jumlah diterima",
        description: "Jumlah yang diterima untuk item ini",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "Periksa semua kolom dan jumlah barang",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk mencatat penerimaan barang",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki akses ke pesanan pembelian ini",
        },
        conflict: {
          title: "Status tidak valid",
          description:
            "Pesanan pembelian harus sudah terkirim atau terkonfirmasi agar penerimaan barang bisa dicatat",
        },
        server: {
          title: "Kesalahan server",
          description: "Gagal mencatat penerimaan barang",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Pesanan pembelian tidak ditemukan",
          description: "Pesanan pembelian atau item tidak ditemukan",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Barang diterima",
        description: "Penerimaan barang dicatat dan stok diperbarui",
      },
      response: {
        receiptId: "ID penerimaan barang",
        status: "Status pesanan pembelian",
        receivedAt: "Waktu penerimaan",
      },
    },
  },

  // PO convert to bill
  orderConvertToBill: {
    post: {
      title: "Buat tagihan dari pesanan",
      titleShort: "Buat tagihan dari pesanan",
      description:
        "Buat tagihan pemasok setelah semua barang dalam pesanan diterima. Setujui tagihan untuk membukukannya sebagai utang usaha.",
      widget: {
        back: "Kembali",
        consequence:
          "Tagihan pemasok dibuat sesuai jumlah barang yang diterima dan belum dibukukan. Buka daftar tagihan untuk meninjau dan menyetujuinya.",
        blocked:
          "Tagihan hanya bisa dibuat untuk pesanan yang barangnya sudah diterima semua dan belum memiliki tagihan.",
        viewBill: "Lihat tagihan",
      },
      poId: {
        label: "ID pesanan pembelian",
        description: "Pesanan pembelian yang akan dibuatkan tagihan",
      },
      errors: {
        validation: {
          title: "Periksa mata uang dan total pesanan",
          description:
            "Gunakan mata uang yang didukung dan pastikan setiap total sesuai dengan item pesanan.",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk membuat tagihan",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki akses ke pesanan pembelian ini",
        },
        conflict: {
          title: "Pesanan ini belum bisa ditagih",
          description:
            "Tagihan hanya bisa dibuat jika semua barang sudah diterima dan belum ada tagihan untuk pesanan tersebut.",
        },
        server: {
          title: "Kesalahan server",
          description: "Gagal membuat tagihan",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Pesanan pembelian tidak ditemukan",
          description: "Pesanan pembelian tidak ada",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Tagihan dibuat",
        description: "Tagihan utang usaha dibuat dari pesanan pembelian",
      },
      response: {
        billId: "ID tagihan",
        billNumber: "Nomor tagihan",
        poId: "ID pesanan pembelian",
      },
    },
  },

  // PO line add
  orderLineAdd: {
    post: {
      widget: {
        productSearch: "Cari produk berdasarkan nama atau SKU",
        search: "Cari",
        noProducts: "Tidak ada produk yang cocok.",
        clearProduct: "Hapus pilihan produk",
        backToOrder: "Kembali ke pesanan",
        lineAdded: "Item ditambahkan",
      },
      title: "Tambah item",
      titleShort: "Tambah item",
      description: "Tambahkan item ke pesanan pembelian.",
      poId: {
        label: "ID pesanan pembelian",
        description: "Pesanan pembelian yang ingin ditambahi item",
      },
      productId: {
        label: "Produk",
        description: "Produk dari katalog (opsional)",
        placeholder: "UUID produk",
      },
      itemDescription: {
        label: "Deskripsi",
        description: "Deskripsi item",
        placeholder: "Kursi kantor",
      },
      quantity: {
        label: "Jumlah",
        description: "Jumlah unit",
        placeholder: "10",
      },
      unitPrice: {
        label: "Harga satuan",
        description: "Harga per unit",
        placeholder: "99.00",
      },
      taxRate: {
        label: "Tarif pajak",
        description: "Tarif pajak dalam desimal (mis. 0.19 = 19%)",
        placeholder: "0.19",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "Periksa semua kolom, lalu coba lagi",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk menambah item",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki akses ke pesanan pembelian ini",
        },
        conflict: {
          title: "Pesanan bukan draf",
          description:
            "Hanya pesanan pembelian berstatus draf yang bisa diubah",
        },
        server: {
          title: "Kesalahan server",
          description: "Gagal menambah item",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Pesanan pembelian tidak ditemukan",
          description: "Pesanan pembelian tidak ada",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Item ditambahkan",
        description: "Item ditambahkan ke pesanan pembelian",
      },
      response: {
        lineId: "ID item",
        subtotal: "Subtotal",
        taxAmount: "Pajak",
        total: "Total",
      },
    },
  },

  // PO line remove
  orderLineRemove: {
    post: {
      title: "Hapus item",
      titleShort: "Hapus item",
      description: "Hapus item dari pesanan pembelian.",
      poId: {
        label: "ID pesanan pembelian",
        description: "Pesanan pembelian yang itemnya ingin dihapus",
      },
      lineId: { label: "ID item", description: "Item yang ingin dihapus" },
      widget: {
        updatedOrderTotals: "Total pesanan terbaru",
        cancel: "Batalkan",
        verifying: "Memeriksa item yang dipilih…",
        unavailable:
          "Buka kembali draf pesanan dan pilih item yang ingin dihapus.",
        backToOrder: "Kembali ke pesanan pembelian",
        warning: "Item akan dihapus permanen dari pesanan pembelian.",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "ID tidak valid",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk menghapus item",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki akses ke pesanan pembelian ini",
        },
        conflict: {
          title: "Pesanan bukan draf",
          description:
            "Hanya pesanan pembelian berstatus draf yang bisa diubah",
        },
        server: {
          title: "Kesalahan server",
          description: "Gagal menghapus item",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Pesanan pembelian atau item tidak ditemukan",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Item dihapus",
        description: "Item dihapus dari pesanan pembelian",
      },
      response: {
        subtotal: "Subtotal",
        taxAmount: "Pajak",
        total: "Total",
      },
    },
  },

  // Purchasing Dashboard
  dashboard: {
    get: {
      title: "Ringkasan pembelian",
      titleShort: "Ringkasan",
      description:
        "Pantau pesanan pembelian dan aktivitas pemasok perusahaan Anda secara langsung.",
      widget: {
        openValue: "Nilai pesanan terbuka",
        settledBills: "Tagihan yang lunas bulan ini",
        deliveries: "Pengiriman mendatang",
        order: "Pesanan",
        supplier: "Pemasok",
        expected: "Perkiraan",
        orderTotal: "Total pesanan",
        noDeliveries:
          "Tidak ada pengiriman yang tertunda. Pesanan yang sudah terkirim atau terkonfirmasi akan muncul di sini sampai barangnya diterima.",
        overdue: "Pengiriman terlambat",
        dueSeven: "Dijadwalkan dalam 7 hari ke depan",
        kpiDraft: "Draf",
        kpiConfirmed: "Terkonfirmasi",
        kpiAwaitingReceipt: "Menunggu penerimaan barang",
        kpiActiveVendors: "Pemasok aktif",
        warningDueThisWeek:
          "Satu pesanan pembelian dijadwalkan tiba minggu ini. Periksa tanggal pengirimannya.",
        warningDueThisWeekPlural:
          "Ada {{count}} pesanan pembelian yang dijadwalkan tiba minggu ini. Periksa tanggal pengirimannya.",
        navNewPo: "Pesanan pembelian baru",
        navAllPos: "Semua pesanan pembelian",
        navVendors: "Pemasok",
        navNewVendor: "Pemasok baru",
        loading: "Memuat…",
      },
      companyId: {
        label: "Perusahaan",
        description:
          "Perusahaan yang statistik pembeliannya ingin dilihat (opsional)",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "Periksa kolom yang wajib diisi",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk melihat ringkasan pembelian",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki akses ke perusahaan ini",
        },
        conflict: { title: "Konflik", description: "Konflik data" },
        server: {
          title: "Kesalahan server",
          description: "Gagal memuat ringkasan pembelian",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Tidak ditemukan",
          description: "Perusahaan tidak ditemukan",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Dasbor dimuat",
        description: "Ringkasan pembelian berhasil diambil",
      },
      response: {
        draftCount: "Draf pesanan pembelian",
        confirmedCount: "Pesanan pembelian terkonfirmasi",
        awaitingReceiptCount: "Menunggu penerimaan barang",
        activeVendorCount: "Pemasok aktif",
        dueThisWeekCount: "Dijadwalkan minggu ini",
      },
    },
  },

  // PO cancel
  orderCancel: {
    post: {
      title: "Batalkan pesanan pembelian",
      titleShort: "Batalkan pesanan",
      description:
        "Batalkan pesanan pembelian yang masih berupa draf atau sudah terkirim.",
      poId: {
        label: "ID pesanan pembelian",
        description: "Pesanan pembelian yang ingin dibatalkan",
      },
      widget: {
        back: "Kembali",
        blocked:
          "Hanya pesanan berstatus draf atau terkirim yang bisa dibatalkan.",
        warning:
          "Pesanan akan ditutup permanen. Penerimaan barang dan pembuatan tagihan untuk pesanan ini tidak dapat dilakukan lagi.",
      },
      errors: {
        validation: {
          title: "Validasi gagal",
          description: "ID pesanan pembelian tidak valid",
        },
        unauthorized: {
          title: "Belum masuk",
          description: "Masuk untuk membatalkan pesanan pembelian",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki akses ke pesanan pembelian ini",
        },
        conflict: {
          title: "Tidak bisa dibatalkan",
          description:
            "Hanya pesanan pembelian berstatus draf atau terkirim yang bisa dibatalkan",
        },
        server: {
          title: "Kesalahan server",
          description: "Gagal membatalkan pesanan pembelian",
        },
        unknown: {
          title: "Kesalahan tidak dikenal",
          description: "Terjadi kesalahan tak terduga",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Periksa koneksi, lalu coba lagi",
        },
        notFound: {
          title: "Pesanan pembelian tidak ditemukan",
          description: "Pesanan pembelian tidak ada",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Masih ada perubahan yang belum disimpan",
        },
      },
      success: {
        title: "Pesanan pembelian dibatalkan",
        description: "Pesanan pembelian dibatalkan",
      },
      response: {
        id: "ID pesanan pembelian",
        status: "Status",
      },
    },
  },
};
