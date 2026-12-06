import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  nav: {
    home: "Beranda",
  },
  breadcrumb: "Bantuan",
  meta: {
    contact: {
      title: "Bantuan AI Tanpa Sensor: Kredit, Model & API | {{appName}}",
      description:
        "Bantuan AI tanpa sensor di {{appName}}: jawaban cepat soal model abliterated, kredit gratis, paket, privasi, kunci API, self-hosting, dan dukungan.",
      category: "Dukungan",
      imageAlt: "Pusat bantuan {{appName}}",
      keywords:
        "bantuan {{appName}}, FAQ {{appName}}, dukungan chat AI, bantuan AI tanpa sensor, kredit AI, akses API AI",
      ogTitle: "Pusat Bantuan AI Tanpa Sensor | {{appName}}",
      ogDescription:
        "Jawaban cepat soal model AI tanpa sensor, kredit gratis, privasi, kunci API, dan self-hosting plus dukungan.",
      twitterTitle: "Pusat Bantuan AI Tanpa Sensor | {{appName}}",
      twitterDescription:
        "Jawaban soal model AI tanpa sensor, kredit gratis, API, dan dukungan langsung.",
    },
  },
  pages: {
    help: {
      title: "Ada yang bisa kami bantu?",
      subtitle:
        "Jawaban cepat dulu. Panduan kalau mau lebih dalam. Manusia sungguhan saat Anda butuh.",
      topics: {
        title: "Mulai dari sini",
        models: {
          title: "Model",
          body: "Bandingkan {{modelCount}} model chat berdasarkan harga, konteks, dan tingkat sensor.",
        },
        uncensored: {
          title: "Chat AI tanpa sensor",
          body: "Cari tahu model mana yang menjawab tanpa sensor dan cara mencobanya.",
        },
        skills: {
          title: "Skill",
          body: "Spesialis dan karakter siap pakai. Atau buat sendiri.",
        },
        studio: {
          title: "Media Studio",
          body: "Gambar, video, musik, suara, dan transkripsi dalam satu tempat.",
        },
        pricing: {
          title: "Langganan dan kredit",
          body: "Isi tiap langganan, cara kerja kredit, dan cara isi ulang.",
        },
        api: {
          title: "Dokumentasi API",
          body: "Endpoint yang kompatibel dengan OpenAI dan Anthropic, lengkap dengan contoh siap salin.",
        },
        selfHost: {
          title: "Self-host",
          body: "Jalankan instance sendiri dari kode open source.",
        },
      },
      info: {
        title: "Masih buntu? Hubungi kami",
        intro:
          "Kirim pesan di bawah atau hubungi kami langsung. Kami baca setiap pesan.",
        supportEmail: "Email dukungan",
        discord: "Discord",
        discordUrl: "Gabung komunitas Discord kami",
      },
      guides: {
        title: "Panduan populer",
      },
      faq: {
        title: "Pertanyaan yang sering diajukan",
        more: "Baca selengkapnya",
        questions: {
          q1: {
            question: "Apa itu {{appName}}?",
            answer:
              "{{appName}} adalah platform chat AI dengan {{modelCount}} model: arus utama, terbuka, dan tanpa sensor. Anda memilih modelnya, dan dengan itu seberapa ketat filternya. Masih ada skill, folder, pembuatan media, dan API.",
          },
          q2: {
            question: "Metode pembayaran apa saja yang diterima?",
            answer:
              "Kartu lewat Whop, plus kripto (Bitcoin, Ethereum, stablecoin) lewat NOWPayments. Langganan mulai {{subscriptionPrice}} per bulan. Paket kredit adalah isi ulang khusus pelanggan.",
          },
          q3: {
            question: "Bagaimana sistem kredit bekerja?",
            answer:
              "Setiap model memakai kredit per penggunaan. Kredit gratis untuk memulai. Setiap langganan menambah kredit tiap bulan: {{subscriptionPrice}} untuk {{subscriptionCredits}}, {{plusPrice}} untuk {{plusCredits}}, {{proPrice}} untuk {{proCredits}}, {{ultraPrice}} untuk {{ultraCredits}}. Butuh lebih? Pelanggan bisa isi ulang dengan paket kredit ({{packPrice}} untuk {{packCredits}} kredit). Kredit paket tidak pernah kedaluwarsa dan berlaku untuk semua {{modelCount}} model AI.",
          },
          q4: {
            question: "Apakah data saya privat dan aman?",
            answer:
              "Folder privat hanya bisa dilihat oleh Anda. Mode incognito membuat riwayat chat tidak tersimpan di server kami, tetapi file media yang dihasilkan tetap disimpan di sana. Ekspor semua data Anda atau hapus akun beserta data pribadi yang terkait lewat Pengaturan. Kami tidak pernah menjual data Anda.",
          },
          q5: {
            question: "Bisakah saya mencoba tanpa akun?",
            answer:
              "Bisa. Tamu mendapat hingga {{freeCreditsGuest}} kredit gratis per bulan. Akun gratis yang terverifikasi menaikkannya menjadi {{freeCreditsSignedIn}}, dan langganan newsletter yang dikonfirmasi menjadi {{freeCreditsMax}}.",
          },
          q6: {
            question: "Apa beda model abliterated dan model tanpa sensor?",
            answer:
              "Model abliterated adalah model arus utama yang perilaku menolaknya dihapus, jadi model itu menjawab alih-alih mengelak. Uncensored LM berbeda: model ini dilatih dengan buku dan dokumen yang dilarang di internet arus utama, sehingga menghasilkan model dengan pandangan politik yang berseberangan.",
          },
          q7: {
            question: "Bagaimana cara mendapat akses API?",
            answer:
              "Kunci API aktif setelah pembelian pertama Anda, baik langganan maupun paket kredit. Kredit gratis tidak membuka API. Lalu buat kunci di akun Anda dan arahkan klien OpenAI atau Anthropic mana pun ke base URL kami.",
          },
          q8: {
            question: "Bisakah saya menjalankan {{appName}} di server sendiri?",
            answer:
              "Bisa. Kodenya open source. Clone repositori, jalankan bun i dan vibe dev, lalu selesaikan penyiapan di browser. Instance Anda bisa dihubungkan ke akun {{appName}} Anda.",
          },
          q9: {
            question: "Bisakah AI bekerja sendiri, seperti Codex?",
            answer:
              "Bisa. Di chat, AI menjalankan hingga {{steps}} langkah tool per giliran tanpa berhenti untuk bertanya: mencari di web, membaca halaman, menyimpan ke memori dan dokumen Anda, serta membuat gambar atau video. Atur batasnya dari {{minSteps}} sampai {{maxSteps}} di pengaturan chat. Autopilot menjalankan sesi terjadwal untuk pekerjaan Anda yang masih terbuka saat Anda pergi. Untuk kode, instance self-hosted menyerahkan tugas ke Claude Code, Codex, atau OpenCode di mesin Anda sendiri.",
          },
          q10: {
            question: "Kenapa balasan kadang lama?",
            answer:
              'Beberapa model berpikir dulu sebelum menulis, dan model besar di penyedia yang sibuk menjawab lebih lambat. Selama model bekerja, chat menampilkan "Berpikir…" atau "Menerima respons…", jadi kamu tahu prosesnya masih jalan. Jika penyedia sedang kelebihan beban atau kuotanya habis, kami mencoba ulang secara otomatis. Jika koneksi ke penyedia terputus, kamu langsung melihat pesan yang jelas dan bisa mencoba ulang atau ganti model. Pekerjaan yang sudah selesai tetap tersimpan. Mau cepat? Pilih model yang lebih kecil.',
          },
        },
      },
    },
  },
};
