import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "AI Tanpa Sensor & Open Source: Tentang {{appName}}",
    category: "Tentang",
    description:
      "AI tanpa sensor yang dibangun terbuka: kenali tim {{appName}}, cara kerja filter pilihan Anda, kode publik di GitHub, dan standar privasi kami.",
    imageAlt: "Tentang {{appName}}",
    keywords: "tentang {{appName}}, AI tanpa sensor, misi AI, nilai AI",
    ogTitle: "AI Tanpa Sensor & Open Source: Tentang {{appName}}",
    ogDescription:
      "Kenali tim {{appName}}: chat AI tanpa sensor open source di mana Anda menentukan level filter sendiri.",
    twitterTitle: "AI Tanpa Sensor & Open Source: Tentang {{appName}}",
    twitterDescription:
      "Chat AI tanpa sensor open source dengan filter di tangan Anda. Tentang {{appName}}.",
  },
  hero: {
    eyebrow: "Tentang {{appName}}",
    title: "AI yang tunduk pada Anda.",
    subtitle:
      "{{modelCount}} model. {{skillCount}} skill. ~{{toolCount}} tool. SSH, email, otomasi browser, tugas terjadwal. Pakai gratis di {{appName}} atau host sendiri.",
    ctaPrimary: "Mulai chat",
    ctaSecondary: "Baca catatan pengembangan",
  },
  stats: {
    models: "model AI",
    skills: "skill",
    tools: "tool",
    founded: "berdiri",
  },
  backToHome: "Kembali ke beranda",
  title: "Tentang {{appName}}",
  subtitle: "Pelopor percakapan AI tanpa sensor",
  description:
    "Berdiri sejak {{foundedYear}}, {{appName}} memberi Anda model AI mainstream, open, dan tanpa sensor tanpa tim kebijakan yang menentukan apa yang boleh Anda tanyakan. Anda pilih modelnya. Anda atur filternya.",
  values: {
    title: "Yang tidak bisa ditawar",
    description: "Empat aturan yang wajib dipenuhi setiap fitur {{appName}}.",
    excellence: {
      title: "Anda yang pilih filter",
      description:
        "Model mainstream, open, atau tanpa sensor. Pilih tingkatnya per percakapan. Tidak ada yang memutuskan untuk Anda.",
    },
    innovation: {
      title: "Open source, seluruhnya",
      description:
        "{{appName}} berjalan di next-vibe, open source di GitHub. Baca kodenya, fork, jalankan di perangkat Anda sendiri.",
    },
    integrity: {
      title: "Privat sejak awal",
      description:
        "Mode penyamaran menyimpan percakapan di perangkat Anda (media yang dibuat disimpan sementara karena alasan teknis). Data Anda tetap milik Anda, bukan produk yang kami jual.",
    },
    collaboration: {
      title: "Dibangun secara terbuka",
      description:
        "Roadmap, keputusan arsitektur, dan jalan buntu: semuanya ada di blog. Masukan Anda menjadi fitur.",
    },
  },
  mission: {
    title: "AI Anda. Aturan Anda.",
    subtitle: "Kenapa kami membuatnya",
    description:
      "Setiap penyedia AI besar menyaring apa yang boleh Anda tanyakan, dan Anda tidak pernah melihat aturannya. Kami percaya orang dewasa bisa memutuskan sendiri. Karena itu {{appName}} mengumpulkan semua model dan semua tingkat filter di satu tempat, lalu menyerahkan kendalinya kepada Anda.",
    vision: {
      title: "Visi",
      description:
        "Satu rumah untuk semua model AI serius, dari mainstream sampai open dan tanpa sensor. Anda yang menentukan batasnya.",
    },
    approach: {
      title: "Pendekatan",
      description:
        "Hadirkan model terbaik dengan cepat, lengkap dengan tool untuk pencarian, memori, dan otomasi. Privasi tetap jadi default.",
    },
    commitment: {
      title: "Komitmen",
      description:
        "Harga transparan. Tanpa trik gelap. Platform yang bisa Anda tinggalkan kapan saja: dengan meng-host sendiri kode yang persis sama.",
    },
  },
  contact: {
    title: "Ada pertanyaan? Hubungi kami.",
    description:
      "Masukan, kemitraan, pers, bug: setiap pesan dibaca oleh manusia.",
    cta: "Hubungi kami",
    selfHost: "Host sendiri",
  },
  post: {
    title: "Tentang kami",
    description: "Endpoint Tentang kami",
    form: {
      title: "Konfigurasi Tentang kami",
      description: "Atur parameter Tentang kami",
    },
    response: {
      title: "Respons",
      description: "Data respons Tentang kami",
    },
    errors: {
      unauthorized: {
        title: "Tidak diizinkan",
        description: "Perlu autentikasi",
      },
      validation: {
        title: "Error validasi",
        description: "Parameter permintaan tidak valid",
      },
      server: {
        title: "Error server",
        description: "Terjadi error internal server",
      },
      unknown: {
        title: "Error tidak dikenal",
        description: "Terjadi error yang tidak dikenal",
      },
      network: {
        title: "Error jaringan",
        description: "Terjadi error jaringan",
      },
      forbidden: {
        title: "Akses ditolak",
        description: "Akses tidak diizinkan",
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
