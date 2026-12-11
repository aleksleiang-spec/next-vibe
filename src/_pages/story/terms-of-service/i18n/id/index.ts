import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Ketentuan Layanan: {{appName}}",
    category: "Hukum",
    description:
      "Ketentuan Layanan {{appName}}: langganan, paket kredit tanpa masa berlaku, hak pembatalan 14 hari, berhenti berlangganan, tanggung jawab, hukum Jerman.",
    imageAlt: "Ketentuan Layanan",
    keywords:
      "ketentuan layanan, syarat dan ketentuan, perjanjian pengguna, ketentuan {{appName}}",
    ogTitle: "Ketentuan Layanan: {{appName}}",
    ogDescription:
      "Ketentuan Layanan {{appName}}: langganan, paket kredit tanpa masa berlaku, hak pembatalan 14 hari, berhenti berlangganan, tanggung jawab, hukum Jerman.",
    twitterTitle: "Ketentuan Layanan: {{appName}}",
    twitterDescription:
      "Ketentuan Layanan {{appName}}: langganan, paket kredit tanpa masa berlaku, hak pembatalan 14 hari, berhenti berlangganan, tanggung jawab, hukum Jerman.",
  },
  printAriaLabel: "Cetak ketentuan layanan",
  onThisPage: "Di halaman ini",
  printButton: "Cetak",
  title: "Ketentuan Layanan",
  lastUpdated: "Terakhir diperbarui: 8 Desember 2026",
  bindingVersionNotice:
    "Terjemahan ini hanya untuk informasi. Versi bahasa Jerman dari dokumen ini adalah versi yang mengikat secara hukum.",
  introduction:
    "Ketentuan Layanan ini berlaku untuk platform chat AI {{appName}}, yang disediakan oleh {{operator}} di Jerman.",
  sections: {
    agreement: {
      title: "Berlakunya Ketentuan",
      content:
        "Anda menerima Ketentuan Layanan ini saat mendaftar melalui formulir pendaftaran. Jika Anda menggunakan {{appName}} tanpa akun, kami menautkan Ketentuan Layanan tepat di samping kotak chat. Dengan mengirim pesan, Anda menyetujuinya.",
    },
    description: {
      title: "Deskripsi Layanan",
      content:
        "{{appName}} menyediakan akses ke model chat AI dari berbagai penyedia. Kami menawarkan paket gratis dan berbayar dengan fitur yang berbeda. Model AI dapat memberikan jawaban yang salah atau tidak lengkap. Periksa sendiri informasi penting sebelum Anda mengandalkannya.",
    },
    age: {
      title: "Usia Minimum dan Anak di Bawah Umur",
      content:
        "Anda harus berusia minimal 13 tahun untuk menggunakan {{appName}}. Model tanpa sensor, termasuk model abliterated, dan konten untuk orang dewasa hanya diperuntukkan bagi orang dewasa (18 tahun ke atas). Sebelum menggunakan model tanpa sensor untuk pertama kali, Anda mengonfirmasi satu kali bahwa Anda berusia minimal 18 tahun. Jika Anda lebih muda, Anda tidak boleh memberikan konfirmasi ini atau meminta konten untuk orang dewasa.",
      minors:
        "Jika Anda berusia di bawah 18 tahun, Anda hanya boleh membuat kontrak berbayar (langganan dan paket kredit) dengan persetujuan orang tua atau wali sah lainnya (Pasal 106 dst. Kitab Undang-Undang Hukum Perdata Jerman, BGB). Jika Anda berusia di bawah 16 tahun, persetujuan Anda atas pemrosesan data, misalnya untuk buletin, hanya sah jika diberikan atau disetujui oleh orang tua atau pemegang tanggung jawab orang tua lainnya (Pasal 8 GDPR). Rinciannya ada di kebijakan privasi.",
    },
    subscriptions: {
      title: "Langganan dan Penagihan",
      plans: {
        title: "Paket Langganan",
        content:
          "Kami menawarkan langganan dalam beberapa tingkat serta paket kredit. Paket kredit tidak pernah kedaluwarsa, bahkan setelah langganan berakhir.",
      },
      billing: {
        title: "Penagihan",
        content:
          "Langganan ditagih bulanan atau tahunan; paket tahunan menerima kredit bulanannya setiap bulan. Paket kredit adalah isi ulang satu kali untuk pelanggan aktif dan tidak pernah kedaluwarsa. Pembayaran kartu baru diproses melalui Whop, mata uang kripto melalui NOWPayments. Langganan yang sebelumnya dimulai melalui Stripe tetap ditagih oleh Stripe hingga berakhir atau dipindahkan ke Whop.",
      },
      cancellation: {
        title: "Berhenti Berlangganan",
        content:
          "Anda dapat berhenti berlangganan kapan saja. Penghentian berlaku pada akhir periode penagihan yang sedang berjalan. Paket kredit tidak dapat dikembalikan dananya, kecuali berlaku hak pembatalan menurut undang-undang (lihat bagian Hak Pembatalan bagi Konsumen). Jika terdapat cacat yang relevan secara hukum, berlaku hak atas cacat menurut undang-undang. Bagi pelanggan bisnis, ketentuan dalam Tanggung Jawab dan Cacat bagi Pelanggan Bisnis juga berlaku.",
      },
    },
    withdrawal: {
      title: "Hak Pembatalan bagi Konsumen",
      intro:
        "Jika Anda adalah konsumen (Pasal 13 Kitab Undang-Undang Hukum Perdata Jerman, BGB), Anda memiliki hak pembatalan menurut undang-undang untuk kontrak paket kredit dan langganan yang Anda buat dengan kami melalui {{appName}}, sebagaimana diatur dalam pemberitahuan pembatalan berikut.",
      notice: {
        title: "Pemberitahuan Hak Pembatalan",
        right:
          "Anda berhak membatalkan kontrak ini dalam waktu empat belas hari tanpa menyebutkan alasan. Jangka waktu pembatalan adalah empat belas hari sejak hari kontrak dibuat.",
        exercise:
          "Untuk menggunakan hak pembatalan, Anda harus memberi tahu kami ({{operator}}, {{address}}, email: {{email}}) tentang keputusan Anda untuk membatalkan kontrak ini melalui pernyataan yang jelas (misalnya surat yang dikirim melalui pos atau email). Anda dapat menggunakan contoh formulir pembatalan di bawah, tetapi tidak wajib. Email biasa sudah cukup.",
        deadline:
          "Untuk memenuhi batas waktu pembatalan, cukup Anda mengirimkan pemberitahuan tentang penggunaan hak pembatalan sebelum jangka waktu pembatalan berakhir.",
      },
      effects: {
        title: "Akibat Pembatalan",
        refund:
          "Jika Anda membatalkan kontrak ini, kami akan mengembalikan semua pembayaran yang kami terima dari Anda tanpa penundaan yang tidak semestinya dan paling lambat dalam empat belas hari sejak hari kami menerima pemberitahuan pembatalan kontrak ini. Pengembalian dana dilakukan dengan metode pembayaran yang sama dengan yang Anda gunakan untuk transaksi awal, kecuali secara tegas disepakati lain dengan Anda; dalam hal apa pun, Anda tidak dikenai biaya apa pun atas pengembalian dana ini.",
        compensation:
          "Jika Anda meminta agar layanan dimulai selama jangka waktu pembatalan, Anda wajib membayar kepada kami jumlah yang wajar sesuai dengan porsi layanan yang telah diberikan hingga saat Anda memberi tahu kami tentang penggunaan hak pembatalan atas kontrak ini, dibandingkan dengan keseluruhan layanan yang diatur dalam kontrak.",
        end: "Akhir pemberitahuan hak pembatalan",
      },
      expiry: {
        title: "Catatan tentang Berakhirnya Hak Pembatalan Lebih Awal",
        digitalContent:
          "Untuk kontrak penyediaan konten digital yang tidak berada pada media fisik, hak pembatalan berakhir berdasarkan Pasal 356 ayat (5) BGB jika kami telah mulai melaksanakan kontrak setelah Anda secara tegas menyetujui bahwa kami mulai melaksanakannya sebelum jangka waktu pembatalan berakhir, Anda telah mengonfirmasi bahwa Anda mengetahui persetujuan tersebut membuat Anda kehilangan hak pembatalan begitu pelaksanaan dimulai, dan kami telah memberikan konfirmasi kontrak kepada Anda.",
        services:
          "Untuk kontrak layanan, hak pembatalan berakhir berdasarkan Pasal 356 ayat (4) BGB jika kami telah memberikan layanan sepenuhnya dan baru mulai melaksanakannya setelah Anda memberikan persetujuan tegas sekaligus mengonfirmasi bahwa Anda mengetahui hak pembatalan Anda berakhir begitu kami melaksanakan kontrak sepenuhnya.",
        credits:
          "Jika hak pembatalan Anda belum berakhir berdasarkan ketentuan ini, berlaku hal berikut untuk kredit: kami mengembalikan sepenuhnya harga yang menjadi bagian kredit yang belum terpakai dari kontrak yang dibatalkan, dan kredit tersebut dihapus dari akun Anda saat pembatalan. Untuk kredit yang sudah terpakai, sejauh diizinkan oleh hukum, kami mengenakan jumlah proporsional berdasarkan perbandingan kredit yang terpakai dengan kredit yang diperoleh melalui kontrak. Membatalkan langganan juga mengakhiri langganan tersebut.",
      },
      form: {
        title: "Contoh Formulir Pembatalan",
        intro:
          "(Jika Anda ingin membatalkan kontrak, isi formulir ini dan kirimkan kembali kepada kami.)",
        recipient: "Kepada {{operator}}, {{address}}, email: {{email}}",
        statement:
          "Dengan ini saya/kami (*) membatalkan kontrak yang saya/kami (*) buat untuk penyediaan konten digital berikut (*)/pemberian layanan berikut (*):",
        orderedOn: "Dipesan pada (*)/diterima pada (*)",
        name: "Nama konsumen",
        address: "Alamat konsumen",
        signature:
          "Tanda tangan konsumen (hanya jika formulir ini dikirim di atas kertas)",
        date: "Tanggal",
        footnote: "(*) Coret yang tidak sesuai.",
        accountHint:
          "Agar kami dapat menemukan pembelian Anda dengan cepat, sebutkan alamat email akun Anda. Ini bukan syarat sahnya pembatalan.",
      },
    },
    userAccounts: {
      title: "Akun Pengguna",
      creation: {
        title: "Pembuatan Akun",
        content:
          "Anda harus memberikan informasi yang akurat saat membuat akun. Anda bertanggung jawab menjaga keamanan data login akun Anda.",
      },
      responsibilities: {
        title: "Tanggung Jawab Pengguna",
        content:
          "Anda bertanggung jawab atas aktivitas di akun Anda jika hal itu disebabkan oleh kesalahan Anda, misalnya karena Anda membagikan data login atau tidak menyimpannya dengan aman. Anda tidak boleh membagikan akun Anda kepada orang lain.",
      },
    },
    userContent: {
      title: "Konten Pengguna",
      ownership: {
        title: "Hak atas Konten Anda",
        content:
          "Anda tetap memegang semua hak atas percakapan dan data Anda. Folder pribadi Anda hanya dapat diakses oleh Anda.",
      },
      guidelines: {
        title: "Pedoman Konten",
        intro:
          "Meskipun kami menyediakan akses AI tanpa sensor, Anda tidak boleh menggunakan layanan ini untuk:",
        items: {
          item1: "Melakukan kegiatan ilegal",
          item2: "Melecehkan, mengancam, atau merugikan orang lain",
          item3: "Melanggar hak kekayaan intelektual",
          item4: "Mencoba meretas atau membobol platform",
        },
      },
    },
    illegalUse: {
      title: "Penggunaan Ilegal dan Orang Nyata",
      stance:
        "Kami tidak menambahkan filter konten atau lapisan penolakan kami sendiri. Anda yang memutuskan apa yang Anda tanyakan, baca, dan buat, dalam batas aturan usia di bagian Usia Minimum dan Anak di Bawah Umur. Konten yang menyinggung, provokatif, atau kontroversial tetapi legal diperbolehkan. Anda bertanggung jawab atas apa yang Anda hasilkan dan apa yang Anda lakukan dengannya, terutama saat Anda memublikasikannya.",
      intro:
        "Beberapa penggunaan tetap ilegal, apa pun perilaku modelnya. Penggunaan berikut dilarang di {{appName}}:",
      items: {
        csam: "Penggambaran seksual anak di bawah umur dalam bentuk apa pun, termasuk yang digambar, fiktif, atau dibuat dengan AI.",
        intimate:
          "Gambar, video, atau audio intim atau seksual dari orang nyata yang dapat dikenali tanpa persetujuan orang tersebut, termasuk deepfake.",
        deepfakes:
          "Deepfake atau kloning suara orang nyata yang disajikan seolah asli untuk menipu, mencemarkan nama baik, melecehkan, atau memeras.",
        impersonation:
          "Menyamar sebagai orang nyata, perusahaan, atau otoritas untuk melakukan penipuan, phishing, atau bentuk pengelabuan lainnya.",
        otherLaw:
          "Penggunaan lain apa pun yang melanggar hukum yang berlaku bagi Anda atau bagi kami, misalnya hasutan untuk melakukan kekerasan.",
      },
      labelling:
        "Jika Anda memublikasikan gambar, video, atau audio realistis yang dibuat atau diubah dengan AI tentang orang, tempat, atau peristiwa nyata, beri label sebagai buatan AI jika diwajibkan oleh hukum (misalnya berdasarkan Pasal 50 Undang-Undang AI Uni Eropa).",
      enforcement:
        "Jika kami mengetahui penggunaan semacam itu, kami dapat menghapus konten dan menutup akun tanpa pemberitahuan. Jika diwajibkan oleh hukum, terutama untuk materi pelecehan seksual anak, kami melaporkannya kepada pihak berwenang.",
    },
    aiOutput: {
      title: "Hasil Buatan AI",
      ownership:
        "Kami tidak mengklaim kepemilikan atas teks, gambar, video, audio, atau hasil lain yang Anda buat di {{appName}}. Hak apa pun yang ada atas hasil tersebut adalah milik Anda.",
      licenses:
        "Hasil dibuat oleh model pihak ketiga. Lisensi masing-masing model dan ketentuan penyedianya berlaku sebagai tambahan atas ketentuan ini. Beberapa model hanya mengizinkan penggunaan nonkomersial atau membatasi penggunaan tertentu. Kami menandai model-model ini di aplikasi.",
      copyright:
        "Hasil AI mungkin tidak dilindungi hak cipta dan dapat menyerupai karya yang sudah ada atau hasil yang dibuat untuk pengguna lain. Anda bertanggung jawab memeriksa lisensi model yang Anda gunakan sebelum memakai hasilnya, terutama untuk tujuan komersial.",
    },
    providerPolicies: {
      title: "Kebijakan Penyedia Model",
      compliance:
        "Saat menggunakan model pihak ketiga, baik di chat maupun melalui API, Anda juga wajib mematuhi kebijakan penggunaan dari penyedia model tersebut (misalnya Anthropic, OpenAI, atau Google).",
      training:
        "Anda tidak boleh menggunakan hasil untuk mengembangkan atau melatih model yang bersaing dengan penyedia tersebut.",
    },
    intellectualProperty: {
      title: "Kekayaan Intelektual",
      content:
        "Platform {{appName}}, termasuk desain, fitur, dan kodenya, dilindungi oleh undang-undang kekayaan intelektual.",
    },
    limitation: {
      title: "Batasan Tanggung Jawab",
      content:
        "Kami bertanggung jawab tanpa batas atas kesengajaan dan kelalaian berat, atas cedera terhadap nyawa, tubuh, atau kesehatan, berdasarkan Undang-Undang Tanggung Jawab Produk Jerman (Produkthaftungsgesetz), atas cacat yang kami sembunyikan dengan curang, dan jika kami telah memberikan jaminan. Untuk kelalaian ringan, kami hanya bertanggung jawab jika kami melanggar kewajiban kontrak yang esensial (kewajiban kardinal). Kewajiban ini adalah kewajiban yang pemenuhannya memungkinkan kontrak dilaksanakan dengan benar sejak awal dan yang pemenuhannya biasanya dapat Anda andalkan. Dalam hal ini, tanggung jawab kami terbatas pada kerugian yang dapat diperkirakan saat kontrak dibuat dan lazim untuk jenis kontrak ini. Di luar itu, kami tidak bertanggung jawab atas kelalaian ringan. Aturan ini juga berlaku bagi perwakilan hukum kami dan orang yang kami libatkan untuk melaksanakan kontrak. Hak menurut undang-undang atas cacat tetap berlaku. Bagi pelanggan bisnis, paragraf berikut juga berlaku.",
      businessTitle: "Tanggung jawab dan cacat bagi pelanggan bisnis",
      businessLiability:
        "Aturan tanggung jawab di atas juga berlaku bagi pelanggan bisnis dalam arti Pasal 14 Kitab Undang-Undang Hukum Perdata Jerman (BGB). Dalam hal kelalaian ringan, kami hanya bertanggung jawab atas pelanggaran kewajiban kontrak yang esensial dan hanya atas kerugian yang lazim untuk kontrak tersebut dan dapat diperkirakan saat kontrak dibuat. Kasus tanggung jawab tanpa batas yang disebutkan di atas tetap berlaku sepenuhnya.",
      businessWarranty:
        "Klaim pelanggan bisnis atas cacat kedaluwarsa satu tahun setelah jangka waktu kedaluwarsa menurut undang-undang dimulai. Jangka waktu yang lebih singkat ini tidak berlaku untuk cacat yang kami sembunyikan dengan curang, jaminan yang kami berikan, atau klaim ganti rugi dalam kasus tanggung jawab tanpa batas yang disebutkan di atas. Jangka waktu wajib yang lebih panjang menurut undang-undang tetap berlaku.",
    },
    indemnification: {
      title: "Pembebasan dari Klaim Pihak Ketiga",
      content:
        "Jika pihak ketiga mengajukan klaim terhadap kami karena Anda dengan sengaja atau lalai melanggar ketentuan ini atau hukum yang berlaku, misalnya melalui konten yang Anda publikasikan, Anda membebaskan kami dari klaim tersebut. Ini termasuk biaya wajar pembelaan hukum kami.",
    },
    termination: {
      title: "Penangguhan Akun dan Berakhirnya Kontrak",
      content:
        "Jika Anda melanggar ketentuan ini, kami dapat menangguhkan akun Anda untuk sementara atau mengakhiri kontrak karena alasan penting tanpa jangka waktu pemberitahuan. Untuk pelanggaran yang tidak terlalu berat, kami mengirimkan peringatan terlebih dahulu. Anda dapat menghapus akun kapan saja di pengaturan. Hak Anda menurut undang-undang tidak terpengaruh.",
    },
    changes: {
      title: "Perubahan Ketentuan",
      content:
        "Kami dapat mengubah Ketentuan Layanan ini untuk ke depannya. Perubahan hanya berlaku untuk kontrak yang sudah Anda buat dengan kami jika Anda menyetujuinya. Sampai saat itu, ketentuan sebelumnya tetap berlaku untuk kontrak tersebut.",
    },
    governingLaw: {
      title: "Hukum yang Berlaku",
      content:
        "Ketentuan Layanan ini tunduk pada hukum Republik Federal Jerman. Jika Anda adalah konsumen, pilihan hukum ini tidak menghilangkan perlindungan dari ketentuan wajib hukum negara tempat Anda biasa bertempat tinggal. Jika Anda adalah pedagang (Kaufmann dalam arti Kitab Undang-Undang Hukum Dagang Jerman, HGB), badan hukum publik, atau dana khusus berdasarkan hukum publik, tempat yurisdiksi untuk semua sengketa yang timbul dari ketentuan ini adalah kedudukan operator di Simbach am Inn, Jerman. Dalam semua kasus lain, berlaku tempat yurisdiksi menurut undang-undang.",
    },
  },
  post: {
    title: "Ketentuan Layanan",
    description: "Endpoint Ketentuan Layanan",
    form: {
      title: "Konfigurasi Ketentuan Layanan",
      description: "Atur parameter ketentuan layanan",
    },
    response: {
      title: "Respons",
      description: "Data respons Ketentuan Layanan",
    },
    errors: {
      unauthorized: {
        title: "Tidak diizinkan",
        description: "Autentikasi diperlukan",
      },
      validation: {
        title: "Kesalahan validasi",
        description: "Parameter permintaan tidak valid",
      },
      server: {
        title: "Kesalahan server",
        description: "Terjadi kesalahan server internal",
      },
      unknown: {
        title: "Kesalahan tidak dikenal",
        description: "Terjadi kesalahan yang tidak dikenal",
      },
      network: {
        title: "Kesalahan jaringan",
        description: "Terjadi kesalahan jaringan",
      },
      forbidden: {
        title: "Dilarang",
        description: "Akses ditolak",
      },
      notFound: {
        title: "Tidak ditemukan",
        description: "Sumber daya tidak ditemukan",
      },
      conflict: {
        title: "Konflik",
        description: "Terjadi konflik data",
      },
    },
    success: {
      title: "Berhasil",
      description: "Operasi berhasil diselesaikan",
    },
  },
};
