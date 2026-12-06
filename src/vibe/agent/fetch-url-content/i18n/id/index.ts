import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Informasi",
  get: {
    title: "Ambil konten URL",
    titleShort: "Ambil URL",
    description:
      "Ambil dan ekstrak konten dari URL apa pun ke format Markdown yang mudah dibaca. Gunakan untuk membaca atau menganalisis isi halaman web.",
    form: {
      title: "Parameter pengambilan URL",
      description: "Tentukan URL sumber konten",
    },
    fields: {
      url: {
        title: "URL",
        description:
          "URL lengkap yang ingin diambil (harus diawali http:// atau https://)",
        placeholder: "https://example.com",
      },
      query: {
        title: "Kueri pencarian (opsional)",
        description:
          "Filter regex setelah konten diambil. Hanya paragraf yang cocok dengan pola yang dikembalikan, diurutkan menurut jumlah kecocokan hingga batas karakter. Kosongkan untuk mengambil seluruh halaman (bagian tengah dipotong jika terlalu panjang). Gunakan sintaks regex JavaScript apa pun, misalnya 'authentication', '(login|signup)', atau 'class\\s+\\w+'. Jika regex tidak valid, pencarian mencocokkan teks apa adanya.",
        placeholder: "authentication",
      },
    },
    response: {
      message: {
        title: "Pesan",
        description: "Pesan status pengambilan konten",
      },
      content: {
        title: "Konten",
        description: "Konten yang diekstrak dalam format Markdown",
      },
      truncated: {
        title: "Terpotong",
        description: "Menunjukkan apakah konten dipotong karena ukurannya",
      },
      truncatedNote: {
        title: "Catatan pemotongan",
        description:
          "Rincian pemotongan dan cara mengambil lebih banyak konten",
      },
      url: {
        title: "Lihat halaman asli",
        description: "URL sumber konten",
      },
      statusCode: {
        title: "Kode status",
        description: "Kode status HTTP pada respons",
      },
      timeElapsed: {
        title: "Waktu pengambilan (ms)",
        description:
          "Waktu yang dibutuhkan untuk mengambil konten, dalam milidetik",
      },
    },
    errors: {
      validation: {
        title: "Kesalahan validasi",
        description: "URL tidak valid atau belum diisi",
      },
      internal: {
        title: "Gagal mengambil konten",
        description: "Terjadi kesalahan saat mengambil konten dari URL",
        // Dedicated key: `title` doubles as the generic errorTypes label, so the
        // detail placeholder lives here instead of leaking into those labels.
        detail: "Gagal mengambil konten: {{message}}",
      },
      scraperUnavailable:
        "Layanan gagal mengambil halaman ini. Coba lagi nanti atau gunakan sumber lain.",
      target: {
        noContent:
          "Alamat ini tidak mengembalikan konten (HTTP 204). Gunakan tautan langsung ke halaman yang ingin dibaca.",
        httpStatus:
          "Situs mengembalikan HTTP {{status}}. Coba sumber lain atau ulangi nanti.",
        network: {
          timeout:
            "Koneksi ke situs melebihi batas waktu. Coba sumber lain atau ulangi nanti.",
          dns: "Alamat situs tidak dapat ditemukan melalui DNS. Periksa URL atau coba sumber lain.",
          tls: "Koneksi aman ke situs gagal dibuat. Periksa URL atau coba sumber lain.",
          reset:
            "Koneksi ke situs terputus. Coba sumber lain atau ulangi nanti.",
        },
        badRequest:
          "Situs menolak permintaan (HTTP 400). Periksa tautan dan parameternya.",
        authenticationRequired:
          "Situs meminta Anda masuk (HTTP 401). Gunakan tautan publik untuk konten tersebut.",
        accessDenied:
          "Situs menolak akses (HTTP 403). Coba tautan publik atau sumber lain.",
        notFound:
          "Situs tidak menemukan halaman ini (HTTP 404). Periksa tautan atau gunakan alamat terbarunya.",
        methodNotAllowed:
          "Situs menolak permintaan GET (HTTP 405). Gunakan tautan yang langsung membuka konten di browser.",
      },
      notConfigured: {
        title:
          "Kunci API {{label}} belum diatur. Tambahkan {{envKey}}=<your-key> ke berkas .env. Dapatkan kunci di {{url}}",
        description: "Siapkan {{label}} untuk mengambil halaman web",
      },
      timeout: {
        title: "Pengambilan melebihi batas waktu",
        description: "Pengambilan konten dari URL melebihi batas waktu",
        detail:
          "Pengambilan {{url}} melebihi batas waktu. Halaman mungkin terlalu lambat atau tidak tersedia.",
      },
    },
    success: {
      title: "Konten berhasil diambil",
      description: "Konten dari URL sudah berhasil diambil",
      detail: "Konten dari {{url}} diambil",
    },
  },
  tags: {
    scraping: "Pengambilan data web",
    web: "Web",
    content: "Konten",
  },
  cleanup: {
    post: {
      title: "Bersihkan cache URL",
      titleShort: "Bersihkan cache URL",
      description: "Hapus berkas cache URL yang berumur lebih dari 7 hari",
      container: {
        title: "Hasil pembersihan",
        description: "Ringkasan berkas cache yang dihapus",
      },
      response: {
        deletedCount: "Berkas yang dihapus",
        totalScanned: "Total yang dipindai",
        retentionDays: "Masa simpan (hari)",
      },
      success: {
        title: "Cache dibersihkan",
        description: "Berkas cache URL yang kedaluwarsa sudah dihapus",
      },
    },
    errors: {
      server: {
        title: "Pembersihan gagal",
        description: "Terjadi kesalahan saat membersihkan cache URL",
      },
    },
    name: "Bersihkan cache URL",
    description:
      "Pembersihan mingguan berkas cache pengambilan URL yang sudah kedaluwarsa",
  },
};
