import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  widgets: {
    errorBoundary: {
      title: "Terjadi kesalahan",
      defaultMessage: "Terjadi kesalahan yang tidak terduga",
      errorDetails: "Detail kesalahan",
    },
    error: {
      title: "Kesalahan",
    },
    chart: {
      noDataAvailable: "Data tidak tersedia",
      noDataToDisplay: "Tidak ada data untuk ditampilkan",
    },
    codeQualityFiles: {
      affectedFiles: "File terdampak",
      andMoreFiles: "... dan {{count}} file lainnya",
    },
    codeQualityList: {
      noIssues: "Tidak ada masalah yang ditemukan",
    },
    codeQualitySummary: {
      errors: "Kesalahan",
      files: "File",
      issues: "Masalah",
      of: "dari",
      summary: "Ringkasan",
    },
    container: {
      noContent: "Tidak ada konten",
    },
    adminForm: {
      advanced: "Opsi lainnya",
      confirmDescription: "Perubahan ini mungkin permanen.",
    },
    endpointRenderer: {
      cancel: "Batal",
      submit: "Kirim",
      submitting: "Mengirim...",
      showResults: "Tampilkan hasil",
      saveChanges: "Simpan perubahan",
      saving: "Menyimpan...",
      result: "Hasil",
      fixFields: "Periksa kolom yang disorot, lalu coba lagi.",
      hiddenInvalid:
        "“{{field}}” belum diisi atau tidak valid. Muat ulang halaman, lalu coba lagi.",
    },
    toolUnavailable: {
      permissionTitle: "Anda tidak punya akses ke alat ini",
      permissionMessage:
        "Peran Anda tidak mengizinkan penggunaan alat ini. Minta akses kepada pemilik ruang kerja.",
      instanceTitle: "Alat ini tidak tersedia di instans ini",
      instanceMessage:
        "Alat ini berjalan di instans lain yang terhubung. Ganti instans di bilah samping untuk membukanya.",
      setupTitle: "Siapkan alat ini terlebih dahulu",
      setupMessage:
        "Ada pengaturan wajib yang belum diisi. Selesaikan pengaturan, lalu buka alat ini lagi.",
      unknownTitle: "Tautan alat tidak ditemukan",
      unknownMessage: "Tautannya mungkin sudah kedaluwarsa atau salah ketik.",
    },
    recordState: {
      loading: "Memuat",
      notFoundMessage:
        "Data mungkin sudah dihapus atau tautannya sudah kedaluwarsa.",
      loadFailed: "Gagal memuat {{title}}",
      serverError: "Terjadi kesalahan di sisi kami. Coba lagi sebentar lagi.",
      technicalDetails: "Detail teknis",
      moreActions: "Tindakan lainnya",
      more: "Lainnya",
      confirmCancel: "Batal",
      details: "Detail",
      emptyTitle: "Belum ada isi",
      copy: "Salin",
    },
    formField: {
      requiresContext: "Kolom ini memerlukan konteks",
    },
    markdown: {
      noContent: "Tidak ada konten",
    },
    pagination: {
      itemsPerPage: "Item per halaman",
      page: "Halaman {{current}} dari {{total}}",
      showing: "Menampilkan {{start}} sampai {{end}} dari {{total}}",
    },
    rangeSlider: {
      max: "Maks",
      min: "Min",
    },
    toolCall: {
      creditsUsed_one: "{{count}} kredit terpakai",
      creditsUsed_other: "{{count}} kredit terpakai",
      actions: {
        confirm: "Konfirmasi",
        deny: "Tolak",
        runInBackground: "Jalankan di latar belakang",
        resumeWhenDone: "Lanjutkan setelah selesai",
      },
      status: {
        complete: "Selesai",
        confirmed: "Dikonfirmasi",
        confirmedWakeUp: "Dikonfirmasi (lanjut otomatis)",
        deferred: "Ditunda",
        denied: "Ditolak",
        deniedWakeUp: "Ditolak (lanjut otomatis)",
        error: "Kesalahan",
        executing: "Sedang berjalan",
        pendingCancellation: "Menunggu pembatalan",
        pendingConfirmation: "Menunggu konfirmasi",
        sentToBackground: "Dijalankan di latar belakang",
        waitingForConfirmation: "Menunggu konfirmasi",
        waitingForConfirmationWakeUp: "Menunggu konfirmasi (lanjut otomatis)",
        waitingForRemote: "Menunggu instans jarak jauh",
        wakeUpBackground: "Lanjut otomatis (latar belakang)",
      },
      messages: {
        confirmationRequired: "Perlu konfirmasi",
        confirmationRequiredWakeUp: "Perlu konfirmasi (lanjut otomatis)",
        deferredResult: "Hasil ditunda",
        errorLabel: "Kesalahan",
        executingTool: "Menjalankan alat...",
        nativeInput: "Masukan",
        nativeResult: "Hasil",
      },
    },
    formFields: {
      common: {
        enterPhoneNumber: "Masukkan nomor telepon",
        required: "Wajib diisi",
        selectDate: "Pilih tanggal",
        openCalendar: "Buka kalender",
        time: "Waktu",
        startDate: "Tanggal mulai",
        endDate: "Tanggal akhir",
        decreaseValue: "Kurangi nilai",
        increaseValue: "Tambah nilai",
        unknownFieldType: "Jenis kolom tidak dikenal",
      },
      entityPicker: {
        change: "Ubah",
        loading: "Memuat...",
        noItems: "Tidak ada item yang ditemukan",
        required: "Wajib diisi",
        select: "Pilih...",
        selectLabel: "Pilih {{label}}",
        useToFind: "Cari dengan {{alias}}",
      },
      markdownTextarea: {
        edit: "Edit",
        preview: "Pratinjau",
        toolbar: {
          blockquote: "Kutipan blok",
          bold: "Tebal",
          bulletList: "Daftar berpoin",
          code: "Kode",
          heading1: "Judul tingkat 1",
          heading2: "Judul tingkat 2",
          heading3: "Judul tingkat 3",
          horizontalRule: "Garis pemisah",
          italic: "Miring",
          link: "Tautan",
          linkPrompt: "Masukkan URL",
          orderedList: "Daftar bernomor",
          strike: "Coret",
        },
      },
    },
  },
  formErrors: {
    required: "Masukkan nilai",
    invalid: "Nilai ini tidak valid",
    minLength: "Gunakan minimal {{min}} karakter",
    maxLength: "Gunakan maksimal {{max}} karakter",
    minNumber: "Masukkan {{min}} atau lebih",
    maxNumber: "Masukkan {{max}} atau kurang",
    minItems: "Tambahkan minimal {{min}}",
    email: "Masukkan alamat email yang valid",
    url: "Masukkan tautan lengkap, seperti https://example.com",
    choose: "Pilih salah satu opsi",
  },
  localstorage: {
    noCallback: "Operasi localStorage tidak menerima callback",
  },
  apiUtils: {
    errors: {
      uploadRejected:
        "Server menolak unggahan karena ukurannya terlalu besar. Kurangi jumlah atau ukuran file, lalu coba lagi.",
      netFreeBlocked:
        "NetFree memblokir permintaan ini. Hubungi administrator jaringan Anda.",
      networkPortalBlocked:
        "Jaringan Anda atau halaman masuk Wi-Fi mencegat permintaan ini. Masuk ke jaringan Anda atau ganti koneksi, lalu coba lagi.",
      // Bare labels - kept placeholder-free for generic rendering.
      http_error: "Kesalahan HTTP",
      validation_error: "Kesalahan validasi",
      internal_error: "Kesalahan internal",
      auth_required: "Perlu masuk",
      missingUrlParam:
        'Parameter URL "{{param}}" tidak tersedia untuk {{path}}',
      httpStatus: "Permintaan ke {{url}} gagal dengan status {{status}}",
      responseValidation: "Respons server gagal divalidasi: {{error}}",
      malformedResponse: "Format respons dari {{url}} tidak valid",
      recordTimeout: "Pemuatan data ini terlalu lama. Coba lagi.",
      requestFailed: "Permintaan ke {{path}} gagal: {{error}}",
      /**
       * `reason` is the endpoint's own declared error-type description, already
       * translated in its scope - this frame only adds the where and the cause.
       */
      endpointFailed: "{{reason}}. Detail untuk {{path}}: {{error}}",
    },
  },
  mutationForm: {
    post: {
      errors: {
        mutation_failed: {
          title: "Perubahan data gagal",
        },
        validation_error: {
          title: "Kesalahan validasi",
          detail: "Validasi formulir gagal: {{errors}}",
        },
      },
    },
  },
  queryForm: {
    errors: {
      network_failure: "Kesalahan jaringan pada formulir {{formId}}: {{error}}",
      validation_failed: "Validasi gagal",
      validationFailedDetail:
        "Validasi gagal pada formulir {{formId}}: {{error}}",
    },
  },
  store: {
    errors: {
      validation_failed: "Validasi gagal",
      request_failed: "Permintaan gagal",
      mutation_failed: "Perubahan data gagal",
      unexpected_failure: "Kegagalan tak terduga",
      refetch_failed: "Gagal mengambil ulang data",
    },
    status: {
      loading_data: "Memuat data...",
      cached_data: "Menggunakan data dari cache",
      success: "Berhasil",
      mutation_pending: "Menunggu perubahan data...",
      mutation_success: "Data berhasil diubah",
    },
  },
};
