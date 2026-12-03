import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Pengguna",
  tag: "Pengelolaan pengguna",

  id: {
    roles: {
      post: {
        title: "Tambahkan peran pengguna",
        description: "Berikan peran ke akun pengguna tertentu",
        container: {
          title: "Tambahkan peran",
          description: "Pilih peran yang akan diberikan ke pengguna ini",
        },
        id: {
          label: "ID pengguna",
          description: "ID unik pengguna yang akan menerima peran",
          placeholder: "Masukkan ID pengguna...",
        },
        role: {
          label: "Peran",
          description: "Peran yang akan diberikan kepada pengguna",
          placeholder: "Pilih peran...",
        },
        submit: {
          label: "Tambahkan peran",
        },
        response: {
          roleId: {
            content: "ID penetapan peran",
          },
          userId: {
            content: "ID pengguna",
          },
          assignedRole: {
            content: "Peran yang diberikan",
          },
        },
        errors: {
          unauthorized: {
            title: "Perlu otorisasi",
            description: "Masuk untuk mengelola peran pengguna",
          },
          validation: {
            title: "Validasi gagal",
            description: "Masukkan ID pengguna dan peran yang valid",
          },
          forbidden: {
            title: "Akses ditolak",
            description: "Hanya admin yang dapat mengelola peran pengguna",
          },
          notFound: {
            title: "Pengguna tidak ditemukan",
            description: "Pengguna yang diminta tidak ditemukan",
          },
          conflict: {
            title: "Peran sudah diberikan",
            description: "Pengguna ini sudah memiliki peran tersebut",
          },
          network: {
            title: "Gangguan jaringan",
            description: "Tidak dapat terhubung ke server",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Perubahan yang belum disimpan akan hilang",
          },
          server: {
            title: "Galat server",
            description: "Peran gagal ditambahkan karena galat server",
          },
          unknown: {
            title: "Galat tidak diketahui",
            description: "Terjadi galat tak terduga saat menambahkan peran",
          },
        },
        success: {
          title: "Peran ditambahkan",
          description: "Pengguna berhasil mendapatkan peran",
        },
      },
      delete: {
        title: "Cabut peran pengguna",
        description: "Cabut peran dari akun pengguna tertentu",
        container: {
          title: "Cabut peran",
          description: "Pilih peran pengguna ini yang ingin dicabut",
        },
        id: {
          label: "ID pengguna",
          description: "ID unik pengguna yang perannya akan dicabut",
          placeholder: "Masukkan ID pengguna...",
        },
        role: {
          label: "Peran",
          description: "Peran pengguna yang akan dicabut",
          placeholder: "Pilih peran...",
        },
        submit: {
          label: "Cabut peran",
        },
        response: {
          success: {
            content: "Peran dicabut",
          },
        },
        errors: {
          unauthorized: {
            title: "Perlu otorisasi",
            description: "Masuk untuk mengelola peran pengguna",
          },
          validation: {
            title: "Validasi gagal",
            description: "Masukkan ID pengguna dan peran yang valid",
          },
          forbidden: {
            title: "Akses ditolak",
            description: "Hanya admin yang dapat mengelola peran pengguna",
          },
          notFound: {
            title: "Pengguna tidak ditemukan",
            description: "Pengguna yang diminta tidak ditemukan",
          },
          conflict: {
            title: "Galat konflik",
            description:
              "Peran masih diperlukan oleh data lain sehingga tidak bisa dicabut",
          },
          network: {
            title: "Gangguan jaringan",
            description: "Tidak dapat terhubung ke server",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Perubahan yang belum disimpan akan hilang",
          },
          server: {
            title: "Galat server",
            description: "Peran gagal dicabut karena galat server",
          },
          unknown: {
            title: "Galat tidak diketahui",
            description: "Terjadi galat tak terduga saat mencabut peran",
          },
        },
        success: {
          title: "Peran dicabut",
          description: "Peran pengguna berhasil dicabut",
        },
      },
    },
    get: {
      title: "Ambil data pengguna",
      titleShort: "Detail pengguna",
      description: "Ambil informasi lengkap tentang pengguna tertentu",
      container: {
        title: "Detail pengguna",
        description: "Lihat informasi lengkap pengguna",
      },
      id: {
        label: "ID pengguna",
        description: "ID unik pengguna",
        placeholder: "Masukkan ID pengguna...",
      },
      response: {
        userProfile: {
          title: "Profil pengguna",
          description: "Informasi lengkap profil pengguna",
          basicInfo: {
            title: "Informasi dasar",
            description: "Informasi utama pengguna",
            id: {
              content: "ID pengguna",
            },
            email: {
              content: "Alamat email",
            },
            privateName: {
              content: "Nama privat",
            },
            publicName: {
              content: "Nama publik",
            },
            firstName: {
              content: "Nama depan",
            },
            lastName: {
              content: "Nama belakang",
            },
            company: {
              content: "Perusahaan",
            },
          },
          contactDetails: {
            title: "Detail kontak",
            description: "Informasi kontak pengguna",
            phone: {
              content: "Nomor telepon",
            },
            preferredContactMethod: {
              content: "Cara menghubungi yang dipilih",
            },
            website: {
              content: "Situs web",
            },
          },
        },
        profileDetails: {
          title: "Detail profil",
          description: "Informasi tambahan profil",
          imageUrl: {
            content: "Foto profil",
          },
          bio: {
            content: "Bio",
          },
          jobTitle: {
            content: "Jabatan",
          },
          leadId: {
            content: "ID prospek terkait",
          },
        },
        accountStatus: {
          title: "Status akun",
          description: "Informasi status akun pengguna",
          isActive: {
            content: "Status aktif",
          },
          emailVerified: {
            content: "Email terverifikasi",
          },
          stripeCustomerId: {
            content: "ID pelanggan Stripe",
          },
          userRoles: {
            content: "Peran pengguna",
          },
        },
        timestamps: {
          title: "Waktu",
          description: "Waktu pembuatan dan pembaruan",
          createdAt: {
            content: "Dibuat pada",
          },
          updatedAt: {
            content: "Diperbarui pada",
          },
        },
        referralInfo: {
          title: "Informasi rujukan",
          description: "Rantai rujukan dan penghasilan",
          referredByUserId: {
            content: "Dirujuk oleh (ID pengguna)",
          },
          referredByCode: {
            content: "Kode rujukan yang digunakan",
          },
          totalReferrals: {
            content: "Pengguna yang dirujuk",
          },
          totalEarnedCents: {
            content: "Total penghasilan (sen)",
          },
          confirmedEarnedCents: {
            content: "Penghasilan terkonfirmasi (sen)",
          },
          pendingEarnedCents: {
            content: "Penghasilan tertunda (sen)",
          },
        },
        engagement: {
          title: "Kredit dan aktivitas",
          description: "Saldo, pengeluaran, penghasilan, dan aktivitas",
          creditBalance: {
            content: "Saldo kredit",
          },
          freeAllowance: {
            content: "Kuota gratis",
          },
          lifetimeCreditsSpent: {
            content: "Total pengeluaran sejak awal",
          },
          favoritesCount: {
            content: "Favorit",
          },
          customSkillsCount: {
            content: "Keterampilan khusus",
          },
          newsletterConsent: {
            content: "Persetujuan langganan buletin",
          },
          hasConfirmedNewsletter: {
            content: "Langganan buletin terkonfirmasi",
          },
          paymentsCount: {
            content: "Pembayaran",
          },
          creditEntriesCount: {
            content: "Catatan kredit",
          },
          threadsCount: {
            content: "Percakapan",
          },
        },
        leadId: {
          content: "ID prospek terkait",
        },
        email: {
          content: "Alamat email",
        },
        privateName: {
          content: "Nama privat",
        },
        publicName: {
          content: "Nama publik",
        },
        firstName: {
          content: "Nama depan",
        },
        lastName: {
          content: "Nama belakang",
        },
        company: {
          content: "Perusahaan",
        },
        phone: {
          content: "Nomor telepon",
        },
        preferredContactMethod: {
          content: "Cara menghubungi yang dipilih",
        },
        imageUrl: {
          content: "Foto profil",
        },
        bio: {
          content: "Bio",
        },
        website: {
          content: "Situs web",
        },
        jobTitle: {
          content: "Jabatan",
        },
        emailVerified: {
          content: "Email terverifikasi",
        },
        isActive: {
          content: "Status aktif",
        },
        stripeCustomerId: {
          content: "ID pelanggan Stripe",
        },
        userRoles: {
          content: "Peran pengguna",
        },
        createdAt: {
          content: "Dibuat pada",
        },
        updatedAt: {
          content: "Diperbarui pada",
        },
      },
      errors: {
        unauthorized: {
          title: "Akses tanpa otorisasi",
          description: "Masuk untuk melihat detail pengguna",
        },
        validation: {
          title: "Validasi gagal",
          description: "ID pengguna yang dimasukkan tidak valid",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki izin untuk melihat pengguna ini",
        },
        notFound: {
          title: "Pengguna tidak ditemukan",
          description: "Pengguna yang diminta tidak ditemukan",
          detail: "Tidak ada pengguna dengan ID {{userId}}.",
        },
        conflict: {
          title: "Galat konflik",
          description: "Data pengguna gagal diambil karena ada konflik",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Tidak dapat terhubung ke server",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Perubahan yang belum disimpan akan hilang",
        },
        server: {
          title: "Galat server",
          description: "Data pengguna gagal diambil karena galat server",
          detail: "Gagal memuat data pengguna ini: {{error}}",
        },
        unknown: {
          title: "Galat tidak diketahui",
          description: "Terjadi galat tak terduga saat mengambil data pengguna",
        },
      },
      success: {
        title: "Data pengguna berhasil diambil",
        description: "Detail pengguna berhasil diambil",
      },
    },
    put: {
      title: "Perbarui pengguna",
      titleShort: "Perbarui pengguna",
      description: "Perbarui informasi dan detail profil pengguna",
      container: {
        title: "Perbarui pengguna",
        description: "Ubah informasi dan pengaturan pengguna",
      },
      id: {
        label: "ID pengguna",
        description: "ID unik pengguna yang datanya akan diperbarui",
        placeholder: "Masukkan ID pengguna...",
      },
      sections: {
        basicInfo: {
          title: "Informasi dasar",
          description: "Perbarui informasi dasar pengguna",
        },
        contactInfo: {
          title: "Informasi kontak",
          description: "Perbarui detail kontak",
        },
        profileDetails: {
          title: "Detail profil",
          description: "Perbarui informasi tambahan profil",
        },
        adminSettings: {
          title: "Pengaturan admin",
          description: "Perbarui pengaturan admin",
        },
      },
      email: {
        label: "Alamat email",
        description: "Alamat email pengguna untuk masuk dan menerima pesan",
        placeholder: "Masukkan alamat email...",
      },
      privateName: {
        label: "Nama privat",
        description: "Nama lengkap resmi pengguna (hanya terlihat oleh admin)",
      },
      publicName: {
        label: "Nama publik",
        description: "Nama tampilan pengguna (terlihat oleh semua pengguna)",
      },
      firstName: {
        label: "Nama depan",
        description: "Nama depan pengguna",
        placeholder: "Masukkan nama depan...",
      },
      lastName: {
        label: "Nama belakang",
        description: "Nama belakang pengguna",
        placeholder: "Masukkan nama belakang...",
      },
      company: {
        label: "Perusahaan",
        description: "Perusahaan atau organisasi pengguna",
        placeholder: "Masukkan nama perusahaan...",
      },
      phone: {
        label: "Nomor telepon",
        description: "Nomor telepon pengguna",
        placeholder: "Masukkan nomor telepon...",
      },
      preferredContactMethod: {
        label: "Cara menghubungi yang dipilih",
        description: "Cara yang dipilih pengguna untuk dihubungi",
      },
      bio: {
        label: "Bio",
        description: "Deskripsi singkat tentang pengguna",
        placeholder: "Tulis bio singkat...",
      },
      website: {
        label: "Situs web",
        description: "Situs web pribadi pengguna atau situs perusahaannya",
        placeholder: "Masukkan URL situs web...",
      },
      jobTitle: {
        label: "Jabatan",
        description: "Jabatan atau posisi pengguna",
        placeholder: "Masukkan jabatan...",
      },
      emailVerified: {
        label: "Email terverifikasi",
        description: "Status verifikasi email pengguna",
      },
      isActive: {
        label: "Status aktif",
        description: "Status aktif akun pengguna",
      },
      leadId: {
        label: "ID prospek",
        description: "ID prospek terkait",
        placeholder: "Masukkan ID prospek...",
      },
      isBanned: {
        label: "Diblokir",
        description: "Status pemblokiran pengguna di platform",
      },
      bannedReason: {
        label: "Alasan pemblokiran",
        description: "Alasan pengguna diblokir",
      },
      response: {
        leadId: {
          content: "ID prospek terkait",
        },
        email: {
          content: "Alamat email",
        },
        privateName: {
          content: "Nama privat",
        },
        publicName: {
          content: "Nama publik",
        },
        firstName: {
          content: "Nama depan",
        },
        lastName: {
          content: "Nama belakang",
        },
        company: {
          content: "Perusahaan",
        },
        phone: {
          content: "Nomor telepon",
        },
        preferredContactMethod: {
          content: "Cara menghubungi yang dipilih",
        },
        imageUrl: {
          content: "Foto profil",
        },
        bio: {
          content: "Bio",
        },
        website: {
          content: "Situs web",
        },
        jobTitle: {
          content: "Jabatan",
        },
        emailVerified: {
          content: "Email terverifikasi",
        },
        isActive: {
          content: "Status aktif",
        },
        stripeCustomerId: {
          content: "ID pelanggan Stripe",
        },
        userRoles: {
          content: "Peran pengguna",
        },
        createdAt: {
          content: "Dibuat pada",
        },
        updatedAt: {
          content: "Diperbarui pada",
        },
      },
      errors: {
        unauthorized: {
          title: "Akses tanpa otorisasi",
          description: "Masuk untuk memperbarui data pengguna",
        },
        validation: {
          title: "Validasi gagal",
          description: "Periksa isian formulir, lalu coba lagi",
        },
        forbidden: {
          title: "Akses ditolak",
          description:
            "Anda tidak memiliki izin untuk memperbarui pengguna ini",
        },
        notFound: {
          title: "Pengguna tidak ditemukan",
          description: "Pengguna yang datanya akan diperbarui tidak ditemukan",
          detail: "Tidak ada pengguna dengan ID {{userId}}.",
        },
        conflict: {
          title: "Konflik pembaruan",
          description:
            "Data pengguna bertentangan dengan catatan yang sudah ada",
        },
        server: {
          title: "Galat server",
          description: "Data pengguna gagal diperbarui karena galat server",
          detail: "Gagal menyimpan perubahan pada pengguna ini: {{error}}",
        },
        unknown: {
          title: "Galat tidak diketahui",
          description:
            "Terjadi galat tak terduga saat memperbarui data pengguna",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Tidak dapat terhubung ke server",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Perubahan yang belum disimpan akan hilang",
        },
      },
      success: {
        title: "Data pengguna berhasil diperbarui",
        description: "Informasi pengguna berhasil diperbarui",
      },
    },
    delete: {
      title: "Hapus pengguna",
      titleShort: "Hapus pengguna",
      description: "Hapus akun pengguna secara permanen",
      container: {
        title: "Hapus pengguna",
        description: "Hapus pengguna dari sistem secara permanen",
      },
      id: {
        label: "ID pengguna",
        description: "ID unik pengguna yang akan dihapus",
        placeholder: "Masukkan ID pengguna...",
        helpText: "Peringatan. Tindakan ini tidak dapat dibatalkan",
      },
      submitButton: {
        label: "Hapus akun",
        loadingText: "Sedang menghapus...",
      },
      response: {
        deletionResult: {
          title: "Hasil penghapusan",
          description: "Hasil operasi penghapusan",
          success: {
            content: "Status penghapusan",
          },
          message: {
            content: "Pesan penghapusan",
          },
          deletedAt: {
            content: "Dihapus pada",
          },
        },
        success: {
          content: "Status penghapusan",
        },
        message: {
          content: "Pesan penghapusan",
        },
      },
      errors: {
        unauthorized: {
          title: "Akses tanpa otorisasi",
          description: "Masuk untuk menghapus pengguna",
        },
        validation: {
          title: "Validasi gagal",
          description: "ID pengguna yang hendak dihapus tidak valid",
        },
        forbidden: {
          title: "Akses ditolak",
          description: "Anda tidak memiliki izin untuk menghapus pengguna",
        },
        notFound: {
          title: "Pengguna tidak ditemukan",
          description: "Pengguna yang hendak dihapus tidak ditemukan",
          detail: "Tidak ada pengguna dengan ID {{userId}}.",
        },
        server: {
          title: "Galat server",
          description: "Pengguna gagal dihapus karena galat server",
          detail: "Gagal menghapus pengguna ini: {{error}}",
        },
        unknown: {
          title: "Galat tidak diketahui",
          description: "Terjadi galat tak terduga saat menghapus pengguna",
        },
        conflict: {
          title: "Galat konflik",
          description:
            "Pengguna masih terkait dengan data lain sehingga tidak bisa dihapus",
        },
        network: {
          title: "Gangguan jaringan",
          description: "Tidak dapat terhubung ke server",
        },
        unsavedChanges: {
          title: "Perubahan belum disimpan",
          description: "Perubahan yang belum disimpan akan hilang",
        },
      },
      success: {
        title: "Pengguna berhasil dihapus",
        description: "Data pengguna berhasil dihapus",
      },
    },
    widget: {
      recordAnswer: "Akun ini memiliki {{count}} kredit yang tersedia.",
      recordTimeline: "Riwayat akun",
      userProfile: "Profil pengguna",
      active: "Aktif",
      inactive: "Nonaktif",
      leadId: "ID prospek",
      viewLead: "Lihat prospek",
      created: "Bergabung pada",
      lastUpdated: "Terakhir diperbarui",
      relatedRecords: "Catatan terkait",
      relatedPayments: "Pembayaran",
      relatedThreadActivity: "Aktivitas percakapan",
      confirmBan: "Blokir akses akun untuk {{name}}?",
      confirmUnban: "Pulihkan akses akun untuk {{name}}?",
      editAccountNamed: "Ubah {{name}}",
      saveAccount: "Simpan perubahan",
      fullProfile: "Buka profil lengkap",
      referrals: "Rujukan",
      subscription: "Langganan",
      creditHistory: "Riwayat kredit",
      identifiers: "Detail teknis",
      engagementTitle: "Kredit dan aktivitas",
      balance: "Saldo kredit",
      freeAllowance: "Kuota kredit gratis",
      lifetimeSpend: "Kredit terpakai",
      earned: "Penghasilan dari rujukan",
      earnedPending: "Tertunda:",
      referred: "Pengguna yang dirujuk",
      favorites: "Favorit",
      skills: "Keterampilan",
      newsletter: "Buletin",
      newsletterConfirmed: "Terkonfirmasi",
      newsletterConsent: "Setuju berlangganan",
      newsletterNone: "Tidak ada",
      deleteUser: "Hapus pengguna",
      userDeletedSuccessfully: "Pengguna berhasil dihapus",
      deletedAt: "Dihapus pada",
      dangerZone: "Tindakan berisiko",
      deleteAccountHint: "Hapus akun {{name}} secara permanen.",
      cancelDeletion: "Batal",
      confirmDeletion: "Konfirmasi penghapusan",
      confirmDeletionMessage:
        "Penghapusan akun ini bersifat permanen. Akun tidak dapat dipulihkan.",
      titleReferralCodes: "Lihat kode dan statistik rujukan",
      titleSubscription: "Lihat langganan",
      copyLeadId: "Salin ID prospek",
      noEarnings: "Belum ada",
      earningUnitsUnavailable: "Rincian penghasilan belum tersedia",
      titleCopyUserId: "Salin ID pengguna",
      creditsAmount: "{{count}} kredit",
      freeAllowanceHint: "Kuota gratis {{count}} kredit per bulan",
      moreActions: "Lainnya",
      editAccount: "Ubah akun",
      deleteAccount: "Hapus akun",
      deleteDialogTitle: "Hapus akun {{name}}?",
      accountTitle: "Akun",
      publicName: "Nama publik",
      roles: "Peran",
      savedItems: "Item tersimpan",
      savedItemsValue: "{{favorites}} favorit, {{skills}} keterampilan",
      userId: "ID pengguna",
      stripeCustomer: "Pelanggan Stripe",
    },
    getCrm: {
      get: {
        title: "Ambil profil CRM pengguna",
        titleShort: "Profil CRM",
        description: "Ambil data penagihan dan jumlah catatan pengguna",
        fields: {
          userId: {
            label: "ID pengguna",
            description: "Pengguna yang ingin dicari",
            placeholder: "UUID pengguna",
          },
        },
        errors: {
          validation: {
            title: "Galat validasi",
            description: "ID pengguna tidak valid",
          },
          unauthorized: {
            title: "Perlu otorisasi",
            description: "Masuk untuk melanjutkan",
          },
          forbidden: {
            title: "Akses ditolak",
            description: "Anda tidak memiliki akses ke data CRM pengguna ini",
          },
          notFound: {
            title: "Tidak ditemukan",
            description: "Pengguna tidak ditemukan",
          },
          conflict: {
            title: "Konflik",
            description: "Terjadi konflik",
          },
          network: {
            title: "Gangguan jaringan",
            description: "Permintaan gagal karena gangguan jaringan",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Ada perubahan yang belum disimpan",
          },
          internal: {
            title: "Galat internal",
            description: "Terjadi galat server. Coba lagi.",
          },
          unknown: {
            title: "Galat tidak diketahui",
            description: "Terjadi galat tak terduga",
          },
        },
        success: {
          title: "Profil CRM berhasil dimuat",
          description: "Data CRM pengguna berhasil diambil",
        },
        widget: {
          addNote: "Tambahkan catatan",
          viewNotes: "Lihat catatan",
        },
        response: {
          id: "ID pengguna",
          email: "Email",
          privateName: "Nama",
          companyBillingName: "Nama perusahaan atau nama penagihan",
          vatNumber: "Nomor PPN",
          taxId: "Nomor identitas pajak",
          phone: "Telepon",
          addressLine1: "Alamat baris 1",
          addressLine2: "Alamat baris 2",
          city: "Kota",
          region: "Wilayah",
          postalCode: "Kode pos",
          billingCountry: "Negara",
          defaultCurrency: "Mata uang bawaan",
          paymentTermsDays: "Tenggat pembayaran (hari)",
          notesCount: "Total catatan",
        },
      },
      tag: "CRM",
    },
    notesCreate: {
      post: {
        title: "Buat catatan pengguna",
        titleShort: "Buat catatan",
        description:
          "Tambahkan catatan CRM, log panggilan, riwayat email, rapat, atau tugas untuk pengguna",
        fields: {
          userId: {
            label: "Pengguna",
            description: "Pengguna yang terkait dengan catatan ini",
            placeholder: "Pilih pengguna",
          },
          type: {
            label: "Jenis aktivitas",
            description: "Jenis interaksi yang dicatat",
            placeholder: "Pilih jenis",
          },
          content: {
            label: "Isi",
            description: "Detail aktivitas",
            placeholder: "Tulis apa yang terjadi...",
          },
          isPrivate: {
            label: "Pribadi",
            description: "Hanya Anda yang dapat melihat catatan pribadi",
          },
        },
        errors: {
          validation: {
            title: "Galat validasi",
            description: "Periksa isian, lalu coba lagi",
          },
          unauthorized: {
            title: "Perlu otorisasi",
            description: "Masuk untuk melanjutkan",
          },
          forbidden: {
            title: "Akses ditolak",
            description: "Anda tidak memiliki akses ke pengguna ini",
          },
          notFound: {
            title: "Tidak ditemukan",
            description: "Pengguna tidak ditemukan",
          },
          conflict: {
            title: "Konflik",
            description: "Terjadi konflik",
          },
          network: {
            title: "Gangguan jaringan",
            description: "Permintaan gagal karena gangguan jaringan",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Ada perubahan yang belum disimpan",
          },
          internal: {
            title: "Galat internal",
            description: "Terjadi galat server. Coba lagi.",
          },
          unknown: {
            title: "Galat tidak diketahui",
            description: "Terjadi galat tak terduga",
          },
        },
        success: {
          title: "Catatan dibuat",
          description: "Catatan sudah disimpan",
        },
        widget: {
          created: "Catatan dibuat",
          noteId: "ID catatan",
          backToNotes: "Kembali ke catatan",
        },
        response: {
          id: "ID catatan",
          userId: "ID pengguna",
          authorUserId: "ID penulis",
          type: "Jenis",
          content: "Isi",
          isPrivate: "Pribadi",
          createdAt: "Dibuat pada",
          updatedAt: "Diperbarui pada",
        },
      },
      tag: "CRM",
    },
    notesList: {
      get: {
        title: "Tampilkan daftar catatan pengguna",
        titleShort: "Catatan pengguna",
        description:
          "Tampilkan catatan CRM pengguna dengan filter jenis dan visibilitas",
        fields: {
          userId: {
            label: "ID pengguna",
            description: "Pengguna yang catatannya akan ditampilkan",
            placeholder: "UUID pengguna",
          },
          type: {
            label: "Jenis",
            description: "Saring berdasarkan jenis aktivitas",
            placeholder: "Semua jenis",
          },
          isPrivate: {
            label: "Hanya catatan pribadi",
            description: "Tampilkan hanya catatan pribadi Anda",
          },
        },
        errors: {
          validation: {
            title: "Galat validasi",
            description: "Periksa filter, lalu coba lagi",
          },
          unauthorized: {
            title: "Perlu otorisasi",
            description: "Masuk untuk melanjutkan",
          },
          forbidden: {
            title: "Akses ditolak",
            description: "Anda tidak memiliki akses ke catatan ini",
          },
          notFound: {
            title: "Tidak ditemukan",
            description: "Pengguna tidak ditemukan",
          },
          conflict: {
            title: "Konflik",
            description: "Terjadi konflik",
          },
          network: {
            title: "Gangguan jaringan",
            description: "Permintaan gagal karena gangguan jaringan",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Ada perubahan yang belum disimpan",
          },
          internal: {
            title: "Galat internal",
            description: "Terjadi galat server. Coba lagi.",
          },
          unknown: {
            title: "Galat tidak diketahui",
            description: "Terjadi galat tak terduga",
          },
        },
        success: {
          title: "Catatan berhasil dimuat",
          description: "Catatan berhasil diambil",
        },
        widget: {
          addNote: "Tambahkan catatan",
          total: "Total",
          empty: "Belum ada catatan",
          delete: "Hapus",
          private: "Pribadi",
          ago: "yang lalu",
        },
        response: {
          notes: "Catatan",
          total: "Total",
          note: {
            id: "ID catatan",
            userId: "ID pengguna",
            authorUserId: "ID penulis",
            type: "Jenis",
            content: "Isi",
            isPrivate: "Pribadi",
            createdAt: "Dibuat pada",
            updatedAt: "Diperbarui pada",
          },
        },
      },
      tag: "CRM",
    },
    noteDelete: {
      post: {
        title: "Hapus catatan pengguna",
        titleShort: "Hapus catatan",
        description:
          "Hapus catatan CRM. Hanya penulis atau admin yang bisa melakukannya.",
        fields: {
          noteId: {
            label: "ID catatan",
            description: "Catatan yang akan dihapus",
            placeholder: "UUID catatan",
          },
        },
        errors: {
          validation: {
            title: "Galat validasi",
            description: "ID catatan tidak valid",
          },
          unauthorized: {
            title: "Perlu otorisasi",
            description: "Masuk untuk melanjutkan",
          },
          forbidden: {
            title: "Akses ditolak",
            description:
              "Hanya penulis atau admin yang dapat menghapus catatan ini",
          },
          notFound: {
            title: "Tidak ditemukan",
            description: "Catatan tidak ditemukan",
          },
          conflict: {
            title: "Konflik",
            description: "Terjadi konflik",
          },
          network: {
            title: "Gangguan jaringan",
            description: "Permintaan gagal karena gangguan jaringan",
          },
          unsavedChanges: {
            title: "Perubahan belum disimpan",
            description: "Ada perubahan yang belum disimpan",
          },
          internal: {
            title: "Galat internal",
            description: "Terjadi galat server. Coba lagi.",
          },
          unknown: {
            title: "Galat tidak diketahui",
            description: "Terjadi galat tak terduga",
          },
        },
        success: {
          title: "Catatan dihapus",
          description: "Catatan telah dihapus secara permanen",
        },
        widget: {
          warning: "Catatan ini akan dihapus secara permanen.",
          deleted: "Catatan sudah dihapus.",
          backToNotes: "Kembali ke catatan",
        },
        response: {
          deleted: "Dihapus",
        },
      },
      tag: "CRM",
    },
  },
};
