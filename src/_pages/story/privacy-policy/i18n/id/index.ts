import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Kebijakan Privasi: {{appName}}",
    category: "Hukum",
    description:
      "Cara {{appName}} melindungi privasi Anda, menyimpan chat, menangani sesi penyamaran, dan mencantumkan setiap penyedia AI dan pembayaran kami.",
    imageAlt: "Kebijakan Privasi",
    keywords:
      "kebijakan privasi, perlindungan data, privasi pengguna, privasi {{appName}}",
    ogTitle: "Kebijakan Privasi: {{appName}}",
    ogDescription:
      "Cara {{appName}} melindungi privasi Anda, menyimpan chat, menangani sesi penyamaran, dan mencantumkan setiap penyedia AI dan pembayaran kami.",
    twitterTitle: "Kebijakan Privasi: {{appName}}",
    twitterDescription:
      "Cara {{appName}} melindungi privasi Anda, menyimpan chat, menangani sesi penyamaran, dan mencantumkan setiap penyedia AI dan pembayaran kami.",
  },
  printAriaLabel: "Cetak kebijakan privasi",
  onThisPage: "Di halaman ini",
  printButton: "Cetak",
  title: "Kebijakan Privasi",
  lastUpdated: "Terakhir diperbarui: 5 Desember 2026",
  bindingVersionNotice:
    "Terjemahan ini hanya untuk informasi. Versi bahasa Jerman dari dokumen ini adalah versi yang mengikat secara hukum.",
  introduction:
    "Di {{appName}}, kami menjaga privasi Anda dengan serius. Kebijakan Privasi ini menjelaskan cara kami mengumpulkan, menggunakan, dan melindungi informasi pribadi Anda saat Anda menggunakan platform chat AI tanpa sensor kami.",
  sections: {
    informationCollect: {
      title: "Informasi yang Kami Kumpulkan",
      description:
        "Kami mengumpulkan informasi yang Anda berikan langsung kepada kami dan informasi yang terkumpul otomatis saat Anda menggunakan layanan kami.",
    },
    personalData: {
      title: "Data Pribadi",
      description: "Kami dapat mengumpulkan informasi pribadi berikut:",
      items: {
        name: "Nama dan informasi kontak",
        email: "Alamat email",
        phone: "Nomor telepon (opsional)",
        company: "Nama perusahaan (opsional)",
        billing: "Informasi penagihan dan pembayaran",
        payment: "Metode pembayaran dan detail transaksi",
        idDocument:
          "Foto dokumen identitas dan swafoto sambil memegangnya (hanya jika Anda memilih verifikasi identitas untuk API; dihapus segera setelah keputusan)",
      },
    },
    socialMediaData: {
      title: "Data Media Sosial",
      description:
        "Jika Anda menghubungkan akun media sosial, kami dapat mengumpulkan informasi profil dan data terkait.",
    },
    derivativeData: {
      title: "Data Turunan",
      description:
        "Kami dapat membuat data agregat yang dianonimkan dari penggunaan Anda untuk meningkatkan layanan kami.",
    },
    useOfInformation: {
      title: "Penggunaan Informasi Anda",
      description:
        "Kami menggunakan informasi yang kami kumpulkan untuk berbagai tujuan, termasuk:",
      items: {
        provide: "Menyediakan dan memelihara layanan chat AI kami",
        process: "Memproses transaksi Anda dan mengelola akun Anda",
        send: "Mengirimkan pembaruan, buletin, dan komunikasi pemasaran",
        respond: "Menjawab pertanyaan Anda dan memberikan dukungan pelanggan",
        monitor: "Memantau dan menganalisis pola penggunaan",
        personalize: "Menyesuaikan pengalaman Anda",
        fraud:
          "Untuk mencegah penipuan pembayaran dan chargeback, termasuk batas API untuk pembayaran kartu baru dan verifikasi identitas sukarela yang diperiksa oleh asisten AI kami",
      },
    },
    hosting: {
      title: "Tempat Data Anda Disimpan",
      servers:
        "Akun, chat, memori, file, dan catatan pembayaran Anda disimpan di server virtual yang kami sewa dari Hostinger di pusat data di Jerman. Database (PostgreSQL), penyimpanan file (MinIO), dan cache (Redis) berjalan di server ini dan dioperasikan oleh kami sendiri. Kami tidak menggunakan penyimpanan cloud lain.",
      replica:
        "Cadangan harian disimpan di perangkat keras yang dikendalikan operator di Jerman.",
      email:
        "Server email kami berjalan di server virtual di Swiss. Komisi Eropa mengakui bahwa Swiss memberikan tingkat perlindungan data yang memadai.",
    },
    disclosure: {
      title: "Pengungkapan Informasi",
      description:
        "Kami dapat mengungkapkan informasi Anda jika diwajibkan oleh hukum.",
    },
    businessTransfers: {
      title: "Pergantian Operator",
      description:
        "Jika layanan diserahkan kepada operator baru, data Anda dapat dialihkan kepada operator tersebut.",
    },
    thirdParty: {
      title: "Layanan Pihak Ketiga",
      description:
        "Selain pengungkapan yang diwajibkan oleh hukum atau saat pergantian operator seperti dijelaskan di atas, kami hanya membagikan data pribadi kepada penyedia yang tercantum di bawah, sejauh diperlukan untuk layanan mereka. Akun, chat, dan file Anda disimpan di server kami sendiri di Jerman.",
      aiNotice:
        "Saat Anda chat atau membuat media, permintaan dikirim ke penyedia model yang Anda pilih. Permintaan itu berisi apa yang dibutuhkan model untuk menjawab: pesan Anda, pesan sebelumnya dalam percakapan, lampiran, instruksi dan memori yang digunakan AI, serta nama tampilan yang Anda atur di profil. Kami tidak mengirimkan alamat email atau ID akun Anda. Perantara seperti OpenRouter, NanoGPT, dan Venice meneruskan permintaan ke perusahaan yang menjalankan model, misalnya OpenAI, Anthropic, Google, xAI, DeepSeek, atau Mistral. Berapa lama penyedia menyimpan permintaan dan apa yang boleh dilakukannya dengan permintaan tersebut diatur oleh ketentuan penyedia itu. Kami tidak melatih model AI dengan chat Anda (lihat bagian tentang pelatihan AI).",
      transfers:
        "Untuk transfer ke hosttech GmbH di Swiss dan Mojeek Limited di Britania Raya, kami mengandalkan keputusan kecukupan Komisi Eropa (Pasal 45 GDPR). Stripe Payments Europe, Ltd. berkedudukan di Irlandia. Untuk transfer lanjutan ke entitas AS bersertifikat Stripe, LLC, Stripe menggunakan keputusan kecukupan berdasarkan EU-US Data Privacy Framework sejauh sertifikasi tersebut mencakup data yang bersangkutan. Google LLC dapat menerima permintaan dari perantara AI sebagai operator model hilir. Google LLC juga bersertifikat berdasarkan kerangka tersebut.",
      transferClauses:
        "Ketentuan pemrosesan data publik dari OpenRouter, Inc., Brave Search API (Brave Software, Inc.), dan Yep (Ahrefs Pte. Ltd.) mengatur penggunaan klausul kontrak standar Komisi Eropa untuk transfer ke negara ketiga, sejauh ketentuan tersebut berlaku untuk transfer yang bersangkutan (Pasal 46 ayat (2) huruf c GDPR). Eden AI SAS berkedudukan di Prancis. Perjanjian pemrosesan datanya mengatur klausul ini, antara lain, untuk transfer lanjutan yang diperlukan ke luar EEA. Perlindungan untuk transfer lanjutan bergantung pada penerima yang sebenarnya dan jalur transfernya. Kirim email ke {{email}} untuk meminta salinan klausul yang berlaku atau rincian perlindungan yang digunakan.",
      transferExceptions:
        "NanoGPT LLC menyatakan tidak menawarkan klausul kontrak standar. Untuk Venice.ai, Uncensored AI (uncensored.ai), OpenUncensored, FreedomGPT Inc., Gab AI Inc., ModelsLab, Kagi Inc., dan NOWPayments (FD Transfers LLC), kami tidak dapat memastikan, berdasarkan dokumen yang tersedia untuk umum, adanya sertifikasi atau perlindungan memadai yang berlaku untuk transfer kami. Whop, Inc. menyebut klausul kontrak standar sebagai kemungkinan perlindungan. Kebijakan privasinya tidak mengonfirmasi bahwa klausul tersebut berlaku untuk pembayaran yang bersangkutan. Jika tidak ada keputusan kecukupan atau perlindungan yang memadai, Pasal 49 ayat (1) huruf b GDPR hanya dapat digunakan sebagai pengecualian: transfer harus bersifat sesekali dan diperlukan untuk melaksanakan kontrak Anda dengan kami atau untuk langkah pra-kontrak atas permintaan Anda. Dasar ini tidak mencakup transfer rutin. Otoritas di AS, India, serta Saint Vincent dan Grenadine dapat mengakses data berdasarkan hukum setempat. Hak dan upaya hukum Anda di sana mungkin terbatas.",
      labels: {
        purpose: "Tujuan",
        data: "Data yang dibagikan",
        privacyPolicy: "Kebijakan privasi",
        training: "Penyimpanan dan pelatihan",
      },
      groups: {
        hosting: "Hosting dan penyimpanan",
        email: "Email",
        payments: "Pembayaran",
        ai: "Model AI",
        web: "Pencarian web dan pemuatan halaman",
      },
      providers: {
        hostinger: {
          purpose:
            "Menyewakan server virtual yang menjalankan platform kepada kami. Kami sendiri yang mengoperasikan database, penyimpanan file (MinIO), dan cache (Redis) di server ini. Tidak ada layanan penyimpanan cloud terpisah yang terlibat.",
          data: "Semua yang disimpan di platform: detail akun, chat, memori, file yang diunggah dan dihasilkan, catatan pembayaran.",
          location: "Server di Jerman, perusahaan di Lituania (UE)",
        },
        hosttech: {
          purpose:
            "Menyewakan server virtual tempat kami menjalankan server email kami sendiri (mailcow). Server ini mengirim kode pendaftaran, tanda terima, dan buletin, serta menerima email yang Anda kirim kepada kami.",
          data: "Alamat email, nama, isi email. Untuk verifikasi identitas untuk API, juga foto dokumen dan swafoto Anda sampai ada keputusan.",
          location: "Swiss (keputusan kecukupan UE)",
        },
        whop: {
          purpose:
            "Pembayaran kartu untuk langganan dan paket kredit, beserta fakturnya. Untuk verifikasi identitas untuk API, kami mengambil nama pemegang kartu dan data kartu yang dicatat Whop untuk pembayaran Anda.",
          data: "Nama, alamat email, alamat penagihan, detail pembayaran, jumlah, ID akun Anda. Kami tidak pernah melihat nomor kartu Anda secara lengkap.",
          location: "AS",
        },
        stripe: {
          purpose:
            "Pembayaran kartu untuk langganan yang dibuat melalui Stripe. Checkout baru saat ini diproses melalui Whop.",
          data: "Nama, alamat email, alamat penagihan, detail pembayaran, jumlah, ID akun Anda. Kami tidak pernah melihat nomor kartu Anda secara lengkap.",
          location:
            "Stripe Payments Europe, Ltd., Irlandia (UE); perusahaan induk di AS",
        },
        paypal: {
          purpose: "Hanya jika Anda membayar dengan PayPal di checkout Stripe.",
          data: "Nama, alamat email, detail pembayaran, jumlah.",
          location: "PayPal (Europe) S.à r.l. et Cie, S.C.A., Luksemburg (UE)",
        },
        nowpayments: {
          purpose: "Pembayaran dengan mata uang kripto.",
          data: "ID akun Anda dalam nomor pesanan, produk dan jumlah, data dompet dan transaksi. Untuk pembayaran kripto berulang, juga alamat email Anda.",
          location: "Saint Vincent dan Grenadine",
        },
        anthropic: {
          purpose:
            "Asisten AI kami, Thea, berjalan di model Claude dari Anthropic. Thea melakukan verifikasi identitas untuk API dan memutuskannya.",
          data: "Pada verifikasi: foto dokumen, swafoto, data akun dan data pembayaran kartu, seperti dijelaskan di bagian Verifikasi identitas untuk API.",
          location: "AS",
          training:
            "Anthropic menyatakan tidak melatih model AI dengan data dari API komersialnya dan menghapusnya setelah masa simpan yang terbatas.",
        },
        openrouter: {
          purpose:
            "Meneruskan sebagian besar model chat (misalnya dari OpenAI, Anthropic, Google, xAI, DeepSeek, Mistral, dan Qwen) serta beberapa model gambar dan video ke perusahaan yang menjalankannya.",
          data: "Isi permintaan AI seperti dijelaskan di atas. Perusahaan yang menjalankan model menerima isi yang sama.",
          location: "AS",
          training:
            "OpenRouter menyatakan tidak melatih model dengan permintaan. Perusahaan yang menjalankan model dapat menyimpan permintaan dan, untuk beberapa model, menggunakannya untuk pelatihan berdasarkan ketentuannya sendiri. Saat ini kami tidak membatasi perutean hanya ke penyedia yang mengecualikan penyimpanan atau pelatihan.",
        },
        nanogpt: {
          purpose: "Model chat, gambar, dan video, teks ke suara.",
          data: "Isi permintaan AI, teks yang ingin Anda dengarkan.",
          location: "AS",
          training:
            "NanoGPT menyatakan tidak melatih model dengan permintaan dan secara default tidak menyimpan isi prompt. Menurut NanoGPT, beberapa model dan rute yang ditandai khusus menjadi pengecualian.",
        },
        venice: {
          purpose: "Model chat, gambar, dan video tanpa sensor.",
          data: "Isi permintaan AI.",
          location: "AS",
          training:
            "Venice menyatakan tidak menyimpan isi prompt atau hasil. Untuk beberapa model, Venice meneruskan permintaan ke penyedia lain, yang dapat menyimpannya berdasarkan ketentuan mereka sendiri.",
        },
        uncensoredAi: {
          purpose: "Model chat UncensoredLM.",
          data: "Isi permintaan AI.",
          location: "AS",
          training:
            "uncensored.ai menyatakan bahwa data Anda tidak digunakan untuk melatih model AI. uncensored.ai meneruskan permintaan ke penyedia komputasinya, Parasail AI, yang dapat menyimpan data untuk sementara.",
        },
        openuncensored: {
          purpose: "Model chat abliterated dan tanpa sensor.",
          data: "Isi permintaan AI.",
          location: "AS",
          training:
            "OpenUncensored menyatakan tidak mencatat teks prompt atau balasan, hanya metadata permintaan seperti waktu, model, dan jumlah token. Kebijakannya tidak membahas pelatihan; host yang menjadi tujuan perutean menerapkan ketentuan mereka sendiri.",
        },
        freedomgpt: {
          purpose: "Model chat FreedomGPT.",
          data: "Isi permintaan AI.",
          location: "AS",
          training:
            "Kebijakan FreedomGPT tidak menyebutkan apakah permintaan API disimpan atau digunakan untuk pelatihan. FreedomGPT menyatakan menggunakan data untuk meningkatkan layanannya.",
        },
        gabAi: {
          purpose: "Model chat Gab AI.",
          data: "Isi permintaan AI.",
          location: "AS",
          training:
            "Gab AI menyatakan menggunakan data percakapan untuk meningkatkan modelnya. Kebijakan privasinya tidak menyebutkan jangka waktu penyimpanan khusus untuk permintaan API.",
        },
        modelslab: {
          purpose: "Model gambar, video, dan musik.",
          data: "Prompt Anda dan gambar yang Anda lampirkan.",
          location: "India",
          training:
            "Kebijakan ModelsLab tidak membahas penyimpanan permintaan atau pelatihan dengan permintaan tersebut.",
        },
        edenAi: {
          purpose:
            "Suara ke teks dan teks ke suara. Meneruskan audio atau teks ke mesin suara yang digunakannya.",
          data: "Rekaman suara yang Anda transkripsikan, teks yang ingin Anda dengarkan.",
          location: "Prancis (UE)",
          training:
            "Eden AI menyatakan bahwa data pelanggan tidak pernah digunakan untuk melatih model AI dan isi permintaan secara default tidak disimpan. Eden AI bersertifikat ISO/IEC 27001.",
        },
        braveSearch: {
          purpose: "Pencarian web saat AI mencari di internet.",
          data: "Kueri pencarian yang ditulis AI. Tanpa data akun.",
          location: "AS",
          training:
            "Brave menyimpan kueri pencarian paling lama 90 hari. Kebijakannya tidak membahas pelatihan.",
        },
        mojeekSearch: {
          purpose: "Pencarian web saat AI mencari di internet.",
          data: "Kueri pencarian yang ditulis AI. Tanpa data akun.",
          location: "Britania Raya",
          training:
            "Mojeek menyatakan tidak menggunakan kueri API untuk kepentingannya sendiri dan menyimpannya paling lama 90 hari untuk memperbaiki gangguan.",
        },
        yepSearch: {
          purpose: "Pencarian web saat AI mencari di internet.",
          data: "Kueri pencarian yang ditulis AI. Tanpa data akun.",
          location: "Singapura",
          training:
            "Kami tidak dapat memverifikasi apa yang dipublikasikan Yep tentang penyimpanan kueri; ketentuan Yep sendiri yang berlaku.",
        },
        kagi: {
          purpose:
            "Pencarian web dan jawaban web singkat saat AI mencari di internet.",
          data: "Kueri pencarian yang ditulis AI. Tanpa data akun.",
          location: "AS",
          training:
            "Kagi menyatakan hanya mencatat kueri API untuk sementara dan tanpa mengaitkannya dengan akun. Kebijakannya tidak membahas pelatihan.",
        },
        scrappey: {
          purpose: "Memuat halaman web saat AI membaca tautan.",
          data: "Alamat halaman. Tanpa data akun.",
          location: "UE",
          training:
            "Scrappey memproses alamat halaman sebagai prosesor di UE. Kebijakannya tidak membahas pelatihan.",
        },
      },
    },
    training: {
      title: "Pelatihan AI dengan Konten Anda",
      ours: "Kami tidak melatih atau melakukan fine-tuning model AI dengan chat, file, rekaman suara, atau konten Anda lainnya, dan kami tidak menjual atau melisensikan konten Anda kepada siapa pun untuk pelatihan. Konten Anda hanya digunakan untuk menjawab permintaan Anda.",
      providers:
        "Setiap permintaan dikirim ke penyedia model yang Anda pilih. Apa yang boleh disimpan atau digunakan penyedia itu untuk pelatihan ditentukan oleh ketentuannya sendiri. Daftar penyedia layanan di atas menyebutkan untuk setiap penyedia AI dan pencarian apa yang dipublikasikannya tentang penyimpanan permintaan dan pelatihan dengan permintaan tersebut, beserta tautan ke kebijakannya.",
      optOut:
        "Tidak ada yang perlu Anda tolak di pihak kami, karena kami tidak melatih model. Agar permintaan tidak sampai ke penyedia tertentu, pilih model dari penyedia lain: pemilih model menunjukkan siapa yang menjalankan setiap model. Jangan masukkan data yang tidak ingin Anda bagikan kepada penyedia model yang Anda gunakan.",
    },
    retention: {
      title: "Jangka Waktu Penyimpanan dan Penghapusan",
      description: "Berapa lama kami menyimpan apa:",
      items: {
        account:
          "Data akun, chat, memori, dan file: selama akun Anda ada. Anda dapat menghapus chat, folder, dan memori satu per satu kapan saja.",
        deletion:
          "Penghapusan akun di Pengaturan langsung berlaku. Profil, chat, memori, alamat, langganan, data referral, dan langganan buletin Anda dihapus. File yang Anda unggah atau hasilkan terhapus otomatis dalam waktu satu jam. Detail pribadi pada catatan pengunjung dan permintaan kontak yang terkait dihapus. Buku besar kredit tetap disimpan tanpa keterkaitan apa pun dengan Anda. Faktur dan catatan pembayaran disimpan selama 8 tahun tanpa keterkaitan dengan akun Anda, karena diwajibkan oleh hukum pajak.",
        backups:
          "Cadangan: data yang dihapus hilang dari semua cadangan paling lambat setelah 35 hari.",
        guestMedia:
          "Media yang dibuat tanpa akun: dihapus 4 bulan setelah dibuat jika Anda tidak pernah membuat akun.",
        leads:
          "Catatan pengunjung untuk orang tanpa akun (ID browser, bahasa, data kedatangan dari pengukuran kunjungan, dan, jika Anda menggunakan formulir kontak, detail yang Anda kirim): belum ada batas waktu penghapusan yang tetap untuk catatan ini. Anda dapat meminta penghapusan melalui formulir kontak di browser yang bersangkutan atau dengan menyebutkan alamat email yang sebelumnya Anda gunakan untuk menghubungi kami.",
        logs: "Log kesalahan, yang dapat berisi ID akun Anda: 180 hari. Saat Anda menghapus akun, ID Anda di dalamnya diganti dengan pseudonim acak.",
        billing:
          "Faktur dan catatan pembayaran: disimpan oleh penyedia pembayaran kami dan dalam pembukuan kami selama jangka waktu yang diwajibkan oleh hukum pajak dan hukum dagang. Kami menyimpannya selama 8 tahun, setelah penghapusan akun tanpa keterkaitan apa pun dengan akun Anda.",
        idCheck:
          "Verifikasi identitas untuk API: email berisi gambar dokumen Anda dihapus dari kotak email pemeriksaan segera setelah keputusan. Keputusan, tanggalnya, bukti persetujuan, dan hash file disimpan selama akun Anda ada.",
      },
    },
    legal: {
      title: "Dasar Hukum Pemrosesan",
      description:
        "Kami memproses data pribadi Anda berdasarkan dasar hukum GDPR berikut:",
      items: {
        contract:
          "Kontrak (Pasal 6 ayat (1) huruf b GDPR): akun, chat, file, dan memori Anda, penggunaan sebagai tamu termasuk kredit tamu, pengiriman permintaan Anda ke penyedia model yang dipilih, pembayaran, dukungan pelanggan dan pertanyaan terkait kontrak, serta penyimpanan konfirmasi 18+ Anda untuk model tanpa sensor.",
        consent:
          "Persetujuan (Pasal 6 ayat (1) huruf a GDPR): buletin. Anda dapat menarik persetujuan kapan saja dengan efek untuk ke depannya.",
        legalObligation:
          "Kewajiban hukum (Pasal 6 ayat (1) huruf c GDPR): penyimpanan faktur dan catatan pembayaran sesuai hukum pajak dan hukum dagang, serta pengungkapan kepada otoritas jika diwajibkan oleh hukum.",
        legitimateInterests:
          "Kepentingan yang sah (Pasal 6 ayat (1) huruf f GDPR): keamanan platform, pencegahan penyalahgunaan dan penipuan, log kesalahan, peningkatan layanan berdasarkan data penggunaan agregat, dan perhitungan referral saat Anda memasukkan kode referral ketika mendaftar.",
        idCheck:
          "Persetujuan eksplisit (Pasal 6 ayat (1) huruf a, Pasal 9 ayat (2) huruf a, dan Pasal 22 ayat (2) huruf c GDPR): verifikasi identitas untuk API, termasuk pemeriksaan otomatis oleh asisten AI kami dan pencocokan wajah. Kepentingan sah (Pasal 6 ayat (1) huruf f GDPR): batas API untuk pembayaran kartu baru serta penyimpanan hasil, bukti persetujuan, dan hash file dari verifikasi.",
      },
    },
    security: {
      title: "Langkah Keamanan",
      description:
        "Kami menerapkan langkah keamanan teknis dan organisasi yang sesuai untuk melindungi data pribadi Anda.",
      certificates:
        "Langkah kami mencakup: akses administrator ke server hanya dengan kunci SSH, database dan penyimpanan file tidak dapat dijangkau dari internet, HTTPS untuk setiap koneksi, dan kata sandi yang hanya disimpan sebagai hash Argon2id. Kami tidak memiliki sertifikasi sendiri, seperti ISO 27001. Menurut penyedia hosting kami, Hostinger Operations, UAB bersertifikat ISO/IEC 27001:2022.",
    },
    rights: {
      title: "Hak Perlindungan Data Anda",
      description:
        "Berdasarkan undang-undang perlindungan data, Anda memiliki hak tertentu atas informasi pribadi Anda:",
      items: {
        access: "Hak untuk mengakses data pribadi Anda",
        correction:
          "Hak untuk memperbaiki data yang tidak akurat dan melengkapi data yang tidak lengkap",
        deletion:
          "Hak atas penghapusan: hapus akun Anda di Pengaturan dan data pribadi Anda akan dihapus",
        restriction: "Hak atas pembatasan pemrosesan",
        portability:
          "Hak atas portabilitas data: ekspor data Anda sebagai JSON di Pengaturan, dengan tautan unduhan untuk file yang Anda unggah dan hasilkan",
        complaint:
          "Hak untuk mengajukan pengaduan kepada otoritas pengawas. Otoritas yang berwenang atas kami adalah Kantor Negara Bagian Bavaria untuk Pengawasan Perlindungan Data (BayLDA), Ansbach.",
      },
      objectionTitle: "Hak untuk menolak",
      objection:
        "Anda dapat menolak kapan saja pemrosesan berdasarkan kepentingan yang sah karena alasan yang timbul dari situasi khusus Anda (Pasal 21 ayat (1) GDPR). Anda dapat menolak pemrosesan untuk pemasaran langsung kapan saja tanpa menyebutkan alasan (Pasal 21 ayat (2) GDPR).",
      request:
        "Gunakan Pengaturan untuk mengekspor data atau menghapus akun Anda. Untuk hal lainnya, atau jika Anda lebih suka email, tulis kepada kami. Kami menjawab dalam waktu satu bulan.",
    },
    business: {
      title: "Pelanggan Bisnis",
      description:
        "Jika Anda menggunakan {{appName}} untuk bisnis dan memproses data pribadi orang lain melaluinya, kami membuat perjanjian pemrosesan data berdasarkan Pasal 28 GDPR dengan Anda. Perjanjian itu menjelaskan hosting, subprosesor, dan langkah keamanan kami.",
      link: "Perjanjian pemrosesan data (templat)",
    },
    cookies: {
      title: "Cookie dan kode referral",
      description:
        "Cookie tamu berisi ID browser yang dibuat secara acak. Kami menggunakannya untuk mengaitkan kredit tamu dan konfirmasi 18+ Anda dengan sesi browser Anda serta melindungi akses gratis dari penyalahgunaan. Kami menyimpan cookie ini hingga 10 tahun. Browser Anda dapat menghapusnya lebih awal. Cookie lain yang secara teknis diperlukan membuat Anda tetap masuk, mengingat bahasa Anda, atau melindungi permintaan dari pemalsuan (Pasal 25 ayat (2) angka 2 TDDDG Jerman). Untuk pengukuran kunjungan, kami menggunakan ID browser ini untuk mengaitkan kedatangan dengan catatan pengunjung browser Anda. Saat Anda mendaftar, kami menggunakan kode referral dari tautan atau formulir Anda untuk menghitung hadiah referral.",
    },
    visitMeasurement: {
      title: "Pengukuran kunjungan",
      details:
        "Saat Anda tiba di halaman publik tertentu tanpa masuk, kami mencatat waktu dan jalur halaman tujuan tanpa parameter kueri. Jika ada, kami juga menyimpan nama host perujuk (seperti google.com), tag kampanye tertentu (parameter UTM), dan kode referral. Kami menyimpan detail ini di server kami dalam catatan pengunjung browser Anda agar dapat menghubungkan pendaftaran di kemudian hari dengan kunjungan tersebut.",
      purpose:
        "Kepentingan sah kami adalah memahami halaman dan mitra mana yang mendatangkan pengunjung dan pendaftaran (Pasal 6 ayat (1) huruf f GDPR). Untuk ini kami tidak menggunakan cookie tambahan, fingerprinting, atau layanan analitik pihak ketiga. Kami tidak meneruskan detail ini ke situs perujuk atau mitra. Kami menghapus detail ini bersama catatan pengunjung. Lihat bagian Jangka Waktu Penyimpanan dan Penghapusan untuk meminta penghapusan.",
      objection:
        "Anda dapat menolak pengukuran kunjungan untuk browser ini kapan saja (Pasal 21 GDPR). Kami menyimpan pilihan Anda di catatan pengunjung dan berhenti mencatat kedatangan baru untuk catatan tersebut. Kredit tamu dan akses Anda tetap berfungsi. Jika browser Anda menghapus cookie tamu, kami tidak dapat mengenali catatan tersebut pada kunjungan berikutnya.",
      action: "Jangan ukur kunjungan saya",
      saved: "Pengukuran kunjungan nonaktif untuk browser ini.",
      error:
        "Penolakan Anda tidak dapat disimpan. Muat ulang halaman dan coba lagi.",
    },
    apiIdCheck: {
      title: "Verifikasi identitas untuk API",
      details:
        "Untuk mencegah penipuan kartu dan chargeback, kredit yang dibayar dengan kartu di akun baru hanya bisa dipakai lewat API (/v1) sampai batas harian selama 7 hari pertama setelah pembayaran kartu pertama. Chat tidak terpengaruh, dan kredit yang dibayar dengan kripto atau diberikan oleh kami tidak dibatasi. Setelah pengembalian dana atau chargeback, hitungan 7 hari dimulai lagi dari pembayaran kartu Anda berikutnya. Jika tidak ingin menunggu, Anda dapat membuka API lebih awal dengan verifikasi identitas di halaman kunci API. Verifikasi ini bersifat sukarela.",
      review:
        "Untuk verifikasi, Anda mengunggah foto paspor, kartu identitas, atau SIM, serta swafoto saat Anda memegang dokumen di samping kode sekali pakai yang kami tampilkan di layar dan Anda tulis tangan. Swafoto itu membuktikan bahwa Anda sendiri yang memegang dokumen saat ini dan bahwa foto diambil khusus untuk verifikasi ini. Nomor dokumen dan semua data lain selain nama dan foto Anda boleh ditutup. Kami mengirim gambar-gambar tersebut lewat email ke kotak email pemeriksaan milik kami di server email kami di Swiss, bersama alamat email Anda, nama akun, tanggal pembuatan akun dan ID pengguna, kode yang ditampilkan, informasi apakah file dokumen yang sama sudah pernah dikirim dari akun lain, serta data yang dicatat penyedia pembayaran kami Whop untuk pembayaran kartu Anda: tanggal, jumlah, status, nama pemegang kartu, merek kartu, empat digit terakhir, negara penerbit dan negara penagihan, hasil 3-D Secure, dan peringatan sengketa.",
      aiReview:
        "Pemeriksaan dilakukan oleh asisten AI kami, Thea, bukan oleh manusia. Thea membaca nama di dokumen dan mencocokkannya dengan nama pemegang kartu dari pembayaran kartu Anda. Thea memeriksa apakah file menunjukkan paspor, kartu identitas, atau SIM yang terbaca dan masih berlaku, mencocokkan wajah di swafoto dengan foto di dokumen, memeriksa kode tulisan tangan, dan mempertimbangkan data pembayaran di atas. Setelah itu Thea menyetujui atau menolak verifikasi secara mandiri. Penolakan selalu menyebut salah satu alasan berikut: nama tidak cocok, foto tidak terbaca, file bukan dokumen identitas, dokumen sudah kedaluwarsa, atau verifikasi tidak dapat dipastikan. Persetujuan langsung membuka API penuh; setelah penolakan, batas harian tetap berlaku. Ini adalah keputusan yang semata-mata didasarkan pada pemrosesan otomatis sebagaimana dimaksud dalam Pasal 22 GDPR. Kami tidak memakai layanan verifikasi identitas pihak ketiga.",
      provider:
        "Thea berjalan di model Claude dari penyedia model AI kami, Anthropic, PBC (AS). Untuk pemeriksaan, email berisi gambar Anda dan data di atas dikirim ke Anthropic, secara langsung atau melalui OpenRouter, Inc. (AS). Anthropic memproses konten ini hanya untuk melakukan pemeriksaan dan, menurut ketentuan komersialnya, tidak memakainya untuk melatih model AI. Ketentuan komersial Anthropic mencakup perjanjian pemrosesan data dengan klausul kontrak standar Komisi Eropa (Pasal 46 ayat (2) huruf c GDPR); untuk OpenRouter, lihat daftar penyedia layanan. Otoritas di AS dapat mengakses data berdasarkan hukum setempat. Kami tidak menyimpan gambar di database atau penyimpanan file kami.",
      purpose:
        "Dasar hukum untuk pengunggahan, pengiriman ke penyedia model AI kami, dan pemeriksaan dokumen serta data pembayaran Anda adalah persetujuan eksplisit Anda (Pasal 6 ayat (1) huruf a GDPR). Mencocokkan wajah di swafoto dengan foto di dokumen dapat merupakan pemrosesan data biometrik (Pasal 9 ayat (1) GDPR); untuk itu kami meminta persetujuan eksplisit tersendiri (Pasal 9 ayat (2) huruf a GDPR). Keputusan otomatis diperbolehkan karena Anda secara eksplisit menyetujuinya (Pasal 22 ayat (2) huruf c dan ayat (4) GDPR). Anda memberikan kedua persetujuan dengan mencentang dua kotak terpisah yang tidak dicentang sebelumnya; tanpa keduanya kami tidak menerima unggahan. Kami menyimpan versi teks persetujuan yang Anda setujui dan waktunya. Jika Anda tidak memberikan persetujuan, satu-satunya akibatnya adalah Anda menunggu sampai 7 hari berlalu.",
      rights:
        'Anda berhak memperoleh campur tangan manusia, menyampaikan pendapat, dan menggugat keputusan (Pasal 22 ayat (3) GDPR). Jika Thea menolak verifikasi Anda, kami memberi tahu alasannya lewat email. Anda lalu dapat meminta peninjauan di halaman kunci API dan menjelaskan mengapa keputusan itu keliru: seorang manusia, yaitu pengelola layanan, meninjau keputusan itu secara langsung dan mengirim hasilnya lewat email. Anda juga dapat meminta peninjauan oleh manusia lewat email. Hak Anda lainnya tercantum di bagian "Hak Perlindungan Data Anda".',
      withdrawal:
        "Anda dapat menarik persetujuan kapan saja dengan efek untuk ke depannya, lewat email atau dengan menghapus akun Anda. Jika belum ada keputusan, kami menghapus email berisi gambar Anda tanpa memeriksanya. Jika verifikasi sudah membuka API Anda, pembukaan itu berakhir dan aturan biasa berlaku lagi: API terbuka 7 hari setelah pembayaran kartu pertama Anda. Penarikan persetujuan tidak memengaruhi keabsahan pemrosesan sebelumnya.",
      retention:
        "Segera setelah keputusan, disetujui atau ditolak, kami menghapus email berisi gambar Anda dari semua folder kotak email pemeriksaan. Anthropic menghapus permintaan pemeriksaan setelah masa simpan yang ditetapkan dalam ketentuan komersialnya. Kami hanya menyimpan keputusan, alasannya jika ditolak, jenis dokumen, apakah swafoto dilampirkan, tanggal pengiriman, keputusan dan penghapusan, versi dan waktu persetujuan Anda, serta hash SHA-256 dari file dokumen. Hash tidak dapat diubah kembali menjadi gambar; kami memakainya hanya untuk mendeteksi file dokumen yang sama di beberapa akun. Data ini kami simpan selama akun Anda ada dan kami hapus bersama akun tersebut. Dasar hukum untuk menyimpannya, untuk batas harian, dan untuk menyimpan bukti persetujuan Anda (Pasal 7 ayat (1) GDPR) adalah kepentingan sah kami dalam mencegah penipuan pembayaran dan chargeback (Pasal 6 ayat (1) huruf f GDPR). Anda dapat mengajukan keberatan berdasarkan Pasal 21 GDPR.",
    },
    guestMedia: {
      title: "Media yang Dibuat Tanpa Akun",
      description:
        "Gambar, audio, dan video yang dibuat tanpa akun, termasuk dalam mode penyamaran, disimpan di server kami agar dapat ditampilkan dan diunduh. Jika Anda tidak pernah membuat akun, file ini terhapus otomatis setelah 4 bulan.",
    },
    thirdPartySites: {
      title: "Situs Web Pihak Ketiga",
      description:
        "Layanan kami dapat berisi tautan ke situs web pihak ketiga. Kami tidak bertanggung jawab atas praktik privasi situs tersebut.",
    },
    children: {
      title: "Anak-Anak dan Remaja",
      description:
        "Layanan kami ditujukan untuk orang berusia 13 tahun ke atas. Kami tidak dengan sengaja mengumpulkan data dari anak di bawah 13 tahun. Jika kami mengetahui hal itu terjadi, kami menghapus data tersebut.",
      consent:
        "Jika kami memproses data berdasarkan persetujuan, misalnya untuk buletin, persetujuan dari orang di bawah 16 tahun hanya sah jika diberikan atau disetujui oleh orang tua atau pemegang tanggung jawab orang tua lainnya (Pasal 8 GDPR).",
      adult:
        "Model tanpa sensor hanya untuk orang dewasa. Sebelum penggunaan pertama, Anda mengonfirmasi satu kali bahwa Anda berusia minimal 18 tahun. Kami menyimpan bahwa Anda telah mengonfirmasinya, kapan, dan versi teks konfirmasi mana yang Anda terima, bersama akun Anda atau, jika Anda tidak memiliki akun, bersama sesi browser Anda. Anda dapat menarik konfirmasi ini di pengaturan.",
    },
    changes: {
      title: "Perubahan Kebijakan Ini",
      description:
        "Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Kami akan memberi tahu Anda tentang setiap perubahan penting.",
    },
    controller: {
      description:
        "Pengendali yang bertanggung jawab atas data Anda berdasarkan GDPR adalah {{operator}}, {{address}}.",
    },
    gdpr: {
      title: "Kepatuhan GDPR",
      description:
        "Bagi pengguna di Uni Eropa, kami menghormati hak GDPR Anda. Ekspor data Anda kapan saja di Pengaturan. Apa yang terjadi saat Anda menghapus akun dan berapa lama data lain disimpan dijelaskan di bagian Jangka Waktu Penyimpanan dan Penghapusan. Statistik agregat anonim tetap disimpan. Hubungi kami untuk hal apa pun yang tidak tercakup di Pengaturan.",
    },
  },
  post: {
    title: "Kebijakan Privasi",
    description: "Endpoint Kebijakan Privasi",
    form: {
      title: "Konfigurasi Kebijakan Privasi",
      description: "Atur parameter kebijakan privasi",
    },
    response: {
      title: "Respons",
      description: "Data respons Kebijakan Privasi",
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
