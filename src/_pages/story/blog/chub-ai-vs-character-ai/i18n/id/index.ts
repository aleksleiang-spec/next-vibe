import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Chub AI vs Character.AI: Karakter Anda Bisa Dibawa Pindah?",
    description:
      "Chub memakai field card Tavern terbuka dan mengizinkan NSFW. Character.AI melarang pornografi, tanpa ekspor card. Bandingkan format, privasi, dan cara pindah.",
    category: "Perbandingan",
    imageAlt:
      "Chub AI vs Character.AI: portabilitas karakter, publikasi, dan privasi",
    keywords:
      "Chub AI vs Character.AI, Character.AI vs Chub, Chub AI atau Character.AI, alternatif Character.AI, ekspor karakter Character.AI, unduh data Character.AI, Character.AI NSFW, Chub character card, Tavern card V2, pindah karakter dari Character.AI, chat karakter tanpa sensor, uncensored character chat, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Perbandingan",
    readTime: "8 menit baca",
    title: "Chub AI vs Character.AI: di mana karakter Anda bebas dibawa pergi",
    subtitle:
      "Format card, publikasi, aturan konten dewasa, dan privasi, dari dokumentasi dan pusat bantuan kedua platform pada {{date}}.",
  },
  intro: {
    lead: "Anda bisa menghabiskan berbulan-bulan untuk satu karakter. Pertanyaan pentingnya bukan situs mana yang chat-nya lebih bagus hari ini. Tapi apakah karakter itu bisa ikut Anda saat aturan atau harganya berubah.",
    p2: "Chub AI membangun karakter dari field yang sama dengan format card Tavern yang terbuka, yang dibaca SillyTavern dan RisuAI. Character.AI memakai format sendiri dan menyimpannya di platformnya. Panduan ini membandingkan keduanya dari sisi portabilitas, publikasi, konten dewasa, dan privasi, lengkap dengan satu contoh cara memindahkan karakter keluar.",
  },
  answer: {
    title: "Jawaban singkat",
    a: "Pilih Chub AI kalau Anda ingin roleplay dewasa dan karakter yang dibangun di atas field card terbuka. Model Mars milik Chub seharga {{mars}} per bulan, atau Anda menyambungkan API key sendiri.",
    b: "Pilih Character.AI kalau Anda ingin aplikasi mainstream besar dengan suara dan tanpa setup, dan Anda menerima aturannya: tidak ada konten pornografi, dan verifikasi usia untuk setiap pengguna.",
    c: "Kalau portabilitas penting, simpan salinan setiap karakter sebagai file, situs mana pun yang Anda pakai.",
  },
  table: {
    title: "Berdampingan",
    intro:
      "Per {{date}}, dari dokumentasi Chub dan pusat bantuan Character.AI.",
    colTopic: "Topik",
    colA: "Chub AI",
    colB: "Character.AI",
    rows: {
      what: {
        label: "Apa itu",
        a: "Platform karakter dan frontend chat. Menyebut dirinya tanpa sensor.",
        b: "Aplikasi chat karakter mainstream di web, iOS, dan Android.",
      },
      adult: {
        label: "Konten dewasa",
        a: "Diizinkan. Setiap karakter diberi rating SFW atau NSFW.",
        b: "Konten pornografi melanggar ketentuan dan, menurut Character.AI sendiri, tidak akan didukung kapan pun di masa depan.",
      },
      age: {
        label: "Verifikasi usia",
        a: "Dokumentasinya tidak menyebut batas usia minimal.",
        b: "Setiap pengguna menjalani verifikasi usia lewat Persona. Pengguna di bawah 18 tahun mendapat mode baca tanpa chat karakter.",
      },
      models: {
        label: "Model",
        a: "Model Mars milik Chub, atau key Anda sendiri untuk OpenAI, Anthropic, OpenRouter, Google, atau NovelAI, atau backend lokal Kobold atau Ooba.",
        b: "Gaya chat milik Character.AI sendiri, seperti PipSqueak 2 di semua paket serta DeepSqueak dan LongSqueak di paket berbayar.",
      },
      price: {
        label: "Harga",
        a: "Gratis dengan backend Anda sendiri. Mars: {{mars}} per bulan, pesan tanpa batas.",
        b: "Gratis dengan pesan tanpa batas dan iklan. lite dan c.ai+ menambahkan gaya chat premium, memori, dan iklan yang lebih sedikit atau tanpa iklan. c.ai+ seharga {{caiPlus}} per tahun.",
      },
      format: {
        label: "Format karakter",
        a: "Field card Tavern: description, scenario, example dialogs, system prompt, character book. Field V2 butuh toggle Use V2 Spec.",
        b: "Format sendiri. Field Definition menampung hingga {{definitionChars}} karakter, dan Anda memilih apakah orang lain bisa melihatnya.",
      },
      publish: {
        label: "Publikasi",
        a: "Public, Unlisted (hanya lewat link), atau Private.",
        b: "Public, Unlisted (hanya lewat link), atau Private. Bisa diubah kapan saja.",
      },
      export: {
        label: "Mengeluarkan data",
        a: "Chat bisa diekspor sebagai JSONL untuk SillyTavern, PNG, atau teks.",
        b: "Ajukan permintaan ekspor data akun. Prosesnya {{exportWeeks}} minggu, dan link unduhannya berlaku {{linkDays}} hari.",
      },
      training: {
        label: "Pelatihan dari chat",
        a: "Kebijakan privasi Chub tidak bisa dimuat saat kami cek, jadi kami tidak membuat klaim.",
        b: "Isi chat dipakai untuk melatih model. Pengguna di EEA dan Inggris bisa mematikannya di pengaturan.",
      },
    },
  },
  cost: {
    title: "Cara memindahkan karakter keluar",
    intro:
      "Tiga langkah yang sama berlaku untuk kedua platform. Hanya langkah pertama yang berbeda.",
    a: "Ambil teks mentahnya. Di Chub, buka editor karakter dan salin field definisinya, atau ekspor chat sebagai JSONL untuk SillyTavern. Di Character.AI, salin Definition milik Anda sendiri, atau ajukan ekspor data dan tunggu {{exportWeeks}} minggu.",
    b: "Masukkan ke dalam card. File Character Card V2 atau V3 (JSON, atau PNG dengan data di dalamnya) adalah format yang dibaca SillyTavern, RisuAI, dan Chub. Nama, deskripsi, kepribadian, skenario, pesan pertama, dan contoh dialog cocok satu per satu.",
    c: "Simpan filenya. Card di disk Anda sendiri tetap aman dari perubahan harga, perubahan aturan, dan akun yang dihapus.",
    math: "Character.AI bisa mengimpor lorebook dalam format JSON atau teks biasa hingga {{lorebookMb}} MB, tapi tidak mendokumentasikan ekspor karakter. Chub mendokumentasikan ekspor chat tapi tidak unduhan file card, jadi cek halaman karakternya sebelum mengandalkan fitur itu.",
  },
  example: {
    title: "Contoh: satu karakter, dua platform",
    intro:
      "Misalnya Anda menulis karakter ini dan ingin memasangnya di kedua situs, plus satu cadangan:",
    inputLabel: "Contoh input pengguna, bukan balasan model",
    input:
      "Suster Ilse, biarawati pengarsip di biara yang kebanjiran, yang menukar buku terlarang dengan gosip. Bicaranya pendek dan datar. Sapaan: Anda meneteskan air ke naskah-naskah saya.",
    aTitle: "Di Chub AI",
    aOne: "Buka Create Character, isi description, scenario, initial message, dan example dialogs, lalu beri rating SFW atau NSFW.",
    aTwo: "Pilih Public, Unlisted, atau Private, lalu pakai Mars atau sambungkan API key Anda sendiri.",
    aThree:
      "Field Anda sudah sesuai tata letak card Tavern, jadi teks yang sama bisa langsung dipakai di SillyTavern atau RisuAI.",
    bTitle: "Di Character.AI",
    bOne: "Buat karakternya, tulis sapaan dan Definition, lalu pilih suara.",
    bTwo: "Jangan masukkan konten seksual ke Definition: platform ini tidak mengizinkannya.",
    bThree:
      "Tentukan apakah Definition bisa dilihat orang lain. Kalau disembunyikan, hanya Anda yang bisa menyalinnya nanti.",
    bFour:
      "Tempelkan teks yang sama ke file card Anda sendiri sebagai cadangan.",
  },
  criteria: {
    title: "Cara memutuskan",
    aTitle: "Chub AI cocok jika",
    aOne: "Anda menulis fiksi dewasa atau kelam dan tidak ingin ada filter konten pada karakter Anda.",
    aTwo: "Anda sudah memakai SillyTavern atau RisuAI dan ingin field card yang sama di mana-mana.",
    aThree:
      "Anda ingin memilih model sendiri, termasuk dengan API key Anda atau model lokal.",
    bTitle: "Character.AI cocok jika",
    bOne: "Anda ingin aplikasi ponsel yang rapi, pilihan suara, dan penonton mainstream yang sangat besar untuk karakter publik.",
    bTwo: "Cerita Anda tetap berada dalam aturan kontennya.",
    bThree: "Anda tidak keberatan karakter Anda tetap tinggal di Character.AI.",
  },
  limits: {
    title: "Yang tidak bisa dijawab perbandingan ini",
    intro:
      "Kami hanya menyampaikan apa yang dipublikasikan platformnya. Sebagian informasi tidak ada.",
    one: "Halaman kebijakan privasi dan ketentuan Chub hanya tampil lewat skrip di browser dan tidak mengembalikan teks apa pun kepada kami, jadi lama penyimpanan chat di Chub belum terverifikasi di sini.",
    two: "Dokumentasi Chub tidak menjelaskan cara mengunduh file card. Banyak pengguna melaporkan ada tombolnya di halaman karakter; kami tidak memverifikasinya.",
    three:
      "Harga bulanan Character.AI dan harga lite tidak tampil dalam bentuk yang bisa dibaca di halaman paket publiknya. Kami hanya mengutip harga tahunan c.ai+.",
    four: "Menyalin karakter publik milik orang lain ke situs lain adalah soal izin pembuatnya dan ketentuan tiap situs. Karakter Anda sendiri bebas Anda pindahkan.",
  },
  us: {
    title: "Posisi {{appName}}",
    intro:
      "Sengaja dibuat mudah dipindah. {{modelCount}} model dalam satu chat, {{uncensored}} di antaranya tanpa sensor.",
    cards:
      "Card masuk: impor Character Card V1, V2, atau V3 dalam format .json atau .png. Lorebook dan skrip di dalam card tidak ikut diimpor, dan tidak ada isinya yang dijalankan.",
    models:
      "Character.AI masuk: tempelkan link karakter publik Character.AI atau Talkie. Kami menyalin apa yang ditampilkan halaman itu secara publik (nama, avatar, sapaan, deskripsi, definisi, tag) dan mencantumkan pembuat aslinya. Perlu login.",
    privacy:
      "Card keluar: ekspor karakter Anda mana pun sebagai file Character Card V2 dalam PNG dan JSON, untuk SillyTavern, RisuAI, atau Chub.",
    api: "Publikasi: Private, Unlisted, atau Public, sama seperti kedua platform itu. Model tanpa sensor butuh satu kali konfirmasi 18+, dan chat incognito tetap di browser Anda.",
    weak: "Di mana yang lain unggul: perpustakaan card Chub dan katalog publik Character.AI jauh lebih besar dari milik kami, dan aplikasi ponsel Character.AI lebih rapi.",
    skillsLink: "Jelajahi karakter dan skill",
    buildLink: "Buat atau impor karakter",
    modelLink: "Panduan: roleplay AI tanpa sensor",
    versusLink: "{{appName}} vs Character.AI: perbandingan lengkap",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Mana yang lebih bagus, Chub AI atau Character.AI?",
      a: "Untuk roleplay dewasa dan format card terbuka, Chub AI. Untuk aplikasi mainstream dengan suara yang mengikuti aturan konten ketat, Character.AI. Keduanya menjawab kebutuhan yang berbeda.",
    },
    export: {
      q: "Bisakah saya mengekspor karakter dari Character.AI?",
      a: "Character.AI tidak mendokumentasikan ekspor card karakter. Anda bisa meminta data akun, yang memakan waktu {{exportWeeks}} minggu, atau menyalin Definition karakter Anda sendiri secara manual.",
    },
    move: {
      q: "Bagaimana cara memindahkan karakter dari Character.AI ke Chub atau SillyTavern?",
      a: "Salin nama, sapaan, dan Definition ke card karakter baru. Sapaan menjadi pesan pertama, Definition menjadi deskripsi dan contoh dialog. Lalu impor card itu ke tempat yang Anda mau.",
    },
    adult: {
      q: "Apakah Character.AI mengizinkan NSFW?",
      a: "Tidak. Pusat bantuannya menyatakan konten pornografi melanggar ketentuan dan tidak akan didukung. Chub mengizinkan karakter NSFW dan memberi rating SFW atau NSFW pada setiap karakter.",
    },
    private: {
      q: "Apakah Character.AI melatih model dengan chat saya?",
      a: "Ya, pusat bantuannya menyebut isi chat dipakai untuk melatih modelnya. Pengguna di EEA dan Inggris bisa mematikan Improve the Model for Everyone di pengaturan.",
    },
  },
  sources: {
    title: "Sumber",
    intro: "Hanya sumber primer, masing-masing dibaca pada {{date}}.",
    items: {
      chubStart: "Dokumentasi Chub: memulai.",
      chubApi: "Dokumentasi Chub: koneksi API dan harga Mars.",
      chubCreate:
        "Dokumentasi Chub: pembuatan karakter, visibilitas, dan field V2.",
      chubLore: "Dokumentasi Chub: lorebook.",
      chubChat: "Dokumentasi Chub: halaman chat dan ekspor chat.",
      chubThirdParty: "Dokumentasi Chub: model Chub di UI pihak ketiga.",
      caiNsfw: "Bantuan Character.AI: What about NSFW?",
      caiAge: "Bantuan Character.AI: verifikasi usia.",
      caiPlans: "Halaman paket Character.AI.",
      caiLite: "Bantuan Character.AI: About (c.ai) lite.",
      caiDefinition: "Bantuan Character.AI: Character Definition.",
      caiSharing: "Bantuan Character.AI: berbagi dan visibilitas.",
      caiDownload: "Bantuan Character.AI: mengunduh data Anda.",
      caiLorebook: "Bantuan Character.AI: mengimpor lorebook.",
      caiTraining: "Bantuan Character.AI: pengaturan pelatihan model.",
      cardV2: "Spesifikasi Character Card V2.",
      cardV3: "Spesifikasi Character Card V3 (draf).",
    },
  },
  cta: {
    title: "Karakter Anda. File Anda.",
    subtitle:
      "Impor card, pilih model, mulai chat. {{guestCredits}} kredit gratis per bulan, tanpa akun untuk mencoba.",
    start: "Mulai roleplay",
    chat: "Buka chat incognito",
  },
};
