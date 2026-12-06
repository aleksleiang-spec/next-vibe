import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternatif SillyTavern: Online, Tanpa Instal, Tanpa Sensor",
    description:
      "Alternatif SillyTavern yang jalan online tanpa instalasi, plus frontend lokal lebih simpel: {{appName}}, RisuAI, KoboldCpp, dan Janitor AI dibandingkan.",
    category: "Perbandingan",
    imageAlt: "Perbandingan alternatif SillyTavern, hosted dan lokal",
    keywords:
      "alternatif SillyTavern, SillyTavern alternative, aplikasi seperti SillyTavern, SillyTavern untuk iPhone, SillyTavern online, SillyTavern tanpa instalasi, RisuAI vs SillyTavern, KoboldCpp, Agnaistic, frontend roleplay AI, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke blog",
    category: "Perbandingan",
    readTime: "9 menit baca",
    title: "Alternatif SillyTavern: online dan tanpa instalasi",
    subtitle:
      "{{count}} alternatif plus {{appName}}, dari frontend open source lain hingga chat yang di-hosting. Dicek di halaman masing-masing pada {{date}}.",
  },
  intro: {
    answer:
      "Alternatif SillyTavern online yang paling mudah adalah chat hosted dengan model yang sudah tersedia: {{appName}} jalan di browser apa pun, termasuk iPhone, tanpa perlu menempel API key. Klon open source yang paling mirip adalah RisuAI, dan untuk model lokal dengan setup lebih ringan ada KoboldCpp atau LM Studio. Di bawah, semua {{count}} opsi dibandingkan.",
    lead: "SillyTavern adalah alat andalan roleplay AI. Gratis, open source, bisa dikonfigurasi tanpa habis. Tapi ia juga butuh Node.js, backend model, file konfigurasi dan, di ponsel, Termux.",
    p2: "Sebagian orang menyukainya. Yang lain hanya ingin menulis. Berikut alternatifnya, dari klon open source dengan kartu yang sama hingga aplikasi hosted tanpa instalasi, dicek pada {{date}}.",
  },
  subject: {
    title: "SillyTavern saat ini",
    intro:
      "Rilis 1.19.1 keluar pada 19 November 2026. Isi dokumentasi proyeknya sendiri.",
    plans:
      "Harga: gratis dan open source (AGPL-3.0). Pengembangnya tidak menjalankan layanan hosted, jadi Anda membayar API model yang Anda sambungkan, atau nol dengan model lokal.",
    filter:
      "Filter: tidak ada filter sendiri. Model atau penyedia yang tersambung yang menentukan apa yang diizinkan.",
    privacy:
      "Privasi: chat tersimpan di folder data instalasi Anda sendiri. Apa pun yang Anda kirim ke API cloud mengikuti kebijakan penyedia itu.",
    extra:
      "Setup: Node.js 20 atau lebih baru, Git, lalu backend. Android menjalankannya lewat Termux, iPhone sama sekali tidak bisa memasangnya. Akses jarak jauh butuh whitelist atau kata sandi, dan dokumentasinya memperingatkan agar tidak membukanya ke internet.",
  },
  why: {
    title: "Kenapa orang mencari yang lain",
    intro: "Empat keluhan yang sama, dengan kata-kata proyek itu sendiri.",
    setup:
      "Setup backend. Backend lokal bisa rumit, dan tim tidak memberi dukungan untuknya.",
    mobile:
      "Ponsel. Android butuh Termux dan bisa mematikan server di latar belakang. iPhone tidak punya cara instalasi.",
    security:
      "Urusan keamanan jadi tanggung jawab Anda. Rilis 1.19.1 memperbaiki skrip yang berjalan dari kartu karakter dan chat yang diimpor.",
    cost: "Bayar dua kali. Host terkelola menagih untuk hosting saja, dan API model ditagih terpisah.",
  },
  criteria: {
    title: "Yang perlu dicek sebelum pindah",
    intro: "Lima pertanyaan memilah pilihannya.",
    one: "Instalasi: browser, aplikasi desktop, atau server yang Anda jalankan dan tambal sendiri.",
    two: "Kartu: bisakah kartu PNG atau JSON dan lorebook dari SillyTavern dan Chub diimpor?",
    three:
      "Model: pakai API key sendiri, jalankan lokal, atau model sudah termasuk.",
    four: "Fitur: chat grup, lorebook, pembuatan gambar dan suara.",
    five: "Biaya: software gratis plus biaya API, paket tetap, atau bayar per pesan.",
  },
  table: {
    title: "Semuanya dalam satu tabel",
  },
  us: {
    title: "{{appName}}: alternatif SillyTavern online, model sudah termasuk",
    intro:
      "Buka browser di perangkat apa pun, termasuk iPhone. {{modelCount}} model sudah tersambung, jadi tidak ada API key yang perlu ditempel.",
    models:
      "Model: {{uncensored}} tanpa sensor di samping {{mainstream}} mainstream dan {{open}} terbuka. {{ownModel}} dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menjadi model dengan opini politik yang berlawanan.",
    fit: "Karakter: skill roleplay atau karakter Anda sendiri sebagai skill. Memori menyimpan fakta lintas chat, dan {{imageModels}} model gambar bisa mengilustrasikan adegan di thread yang sama.",
    privacy:
      "Privasi: chat incognito tersimpan di penyimpanan lokal browser Anda, tanpa akun.",
    price:
      "Harga: {{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun, {{maxCredits}} dengan newsletter. Paket: {{planList}}. Satu saldo untuk semua model.",
    api: "API: endpoint yang kompatibel dengan OpenAI dan Anthropic, jadi Anda tetap bisa mengarahkan SillyTavern ke model kami. Pembelian apa pun membukanya.",
    weak: "Di mana SillyTavern unggul: kendali penuh atas prompt, preset dan ekstensi, chat grup, lorebook dan impor kartu. Kami juga open source, tapi kami platform, bukan toolkit roleplay.",
    ownLink: "Lihat {{ownModel}}",
    skillLink: "Mulai skill roleplay",
  },
  list: {
    title: "Alternatif SillyTavern yang terdokumentasi, satu per satu",
    intro:
      "Platform dengan profil lengkap di data perbandingan kami, dicek di halaman masing-masing. Frontend open source ada di tabel di atas.",
    heading: "{{number}}. {{name}}: {{kind}}",
    models: "Model:",
    filter: "Filter:",
    price: "Harga:",
    priceValue: "Paket gratis: {{free}}. Berbayar: {{plans}}.",
    pro: "Kelebihan:",
    con: "Kekurangan:",
    forWho: "Pilih ini jika:",
    versusLink: "{{appName}} vs {{name}}: perbandingan lengkap",
    visit: "Kunjungi {{name}}",
  },
  stay: {
    title: "Kapan SillyTavern masih pilihan tepat",
    intro: "Bagi banyak pengguna mahir, memang begitu.",
    one: "Anda menjalankan model secara lokal dan tidak ingin apa pun keluar dari mesin Anda.",
    two: "Anda hidup di ekstensi, preset, aturan regex dan chat grup.",
    three:
      "Anda sudah punya API key dan ingin satu front end untuk semuanya. Key kami bisa jadi salah satunya.",
  },
  faq: {
    title: "FAQ",
    easy: {
      q: "Apa alternatif SillyTavern yang paling mudah?",
      a: "Chat hosted. {{appName}} tidak perlu instalasi, API key, atau akun untuk mulai: buka browser lalu jalankan skill Roleplay. Kalau Anda mau model lokal, LM Studio cukup satu aplikasi desktop dan KoboldCpp cuma satu file, jauh lebih ringan daripada SillyTavern plus backend.",
    },
    best: {
      q: "Apa alternatif SillyTavern terbaik?",
      a: "Klon paling mirip: RisuAI, open source dengan lorebook, chat grup dan versi web. Lokal dan sederhana: KoboldCpp atau LM Studio. Perpustakaan karakter hosted: Janitor AI atau Chub. Tanpa instalasi dengan model sudah termasuk: {{appName}}.",
    },
    free: {
      q: "Adakah alternatif SillyTavern yang gratis?",
      a: "RisuAI, Agnaistic, KoboldCpp dan Talemate adalah software gratis. Anda tetap membayar model, kecuali menjalankannya di perangkat sendiri. {{appName}} memberi {{guestCredits}} kredit gratis per bulan tanpa akun dan {{freeCredits}} dengan akun, {{maxCredits}} dengan newsletter, model sudah termasuk.",
    },
    filter: {
      q: "Alternatif mana yang mengizinkan roleplay tanpa sensor?",
      a: "Frontend mewarisi aturan model, jadi pilih model tanpa sensor. Secara lokal, KoboldCpp atau LM Studio menjalankan model abliterated. Untuk yang hosted, {{appName}} menawarkan {{uncensored}} model tanpa sensor setelah konfirmasi 18+ satu kali. Janitor AI dan Chub mengizinkan roleplay dewasa sesuai ketentuan masing-masing.",
    },
    privacy: {
      q: "Apakah alternatif hosted seprivat SillyTavern?",
      a: "Tidak sepenuhnya. Model lokal menyimpan semuanya di mesin Anda. Model hosted selalu melihat prompt yang dijawabnya. Mode incognito {{appName}} menyimpan riwayat di browser Anda, bukan di server.",
    },
    move: {
      q: "Apakah ada SillyTavern untuk iPhone?",
      a: "Tidak secara langsung. Anda meng-host-nya di PC atau server lalu membukanya di Safari, yang berarti harus menyiapkan akses jarak jauh. Aplikasi web seperti {{appName}} atau Janitor AI jalan di iPhone tanpa langkah itu.",
    },
  },
  cta: {
    title: "Lewati setupnya. Tetap pegang ceritanya.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa akun dan tanpa API key.",
    start: "Mulai roleplay",
    chat: "Buka chat incognito",
  },
};
