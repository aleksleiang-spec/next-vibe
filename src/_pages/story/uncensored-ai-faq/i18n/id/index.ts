import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "FAQ AI Tanpa Sensor: Model, Gratis & API | {{appName}}",
    description:
      "Jawaban langsung soal AI tanpa sensor: model terbaik, abliterated vs fine-tune, kredit gratis, harga nyata, privasi, kunci API, dan self-hosting.",
    category: "FAQ",
    imageAlt: "Pertanyaan seputar AI tanpa sensor, terjawab",
    keywords:
      "FAQ AI tanpa sensor, chat AI tanpa sensor terbaik, chatbot AI tanpa sensor terbaik, ChatGPT tanpa batasan, abliterated vs tanpa sensor, apa itu abliterated, AI tanpa sensor gratis, API AI tanpa sensor, AI tanpa sensor self-hosted, UncensoredLM, uncensored AI FAQ, {{appName}}",
  },
  breadcrumb: "FAQ",
  card: "Chat AI tanpa sensor terbaik, ChatGPT tanpa batasan, abliterated vs tanpa sensor, harga, dan API. Masing-masing dijawab dalam satu kalimat.",
  linkLabel: "FAQ AI tanpa sensor: jawaban lugas",
  footerLabel: "FAQ AI tanpa sensor",
  back: "AI tanpa sensor",
  hero: {
    category: "FAQ",
    readTime: "5 menit baca",
    updated: "Diperbarui {{date}}",
    title: "AI tanpa sensor: jawaban lugas",
    subtitle:
      "Pertanyaan yang sering diajukan soal chat AI tanpa sensor, dijawab di kalimat pertama. Setiap angka di halaman ini dibaca langsung dari katalog model dan daftar harga kami.",
  },
  lead: "{{appName}} adalah platform chat AI tanpa sensor dengan {{modelCount}} model chat dari {{labCount}} lab, {{uncensored}} di antaranya di tier tanpa sensor. Tamu dapat {{guestCredits}} kredit gratis per bulan tanpa akun. Paket berbayar mulai {{subPrice}} per bulan.",
  disclosure:
    "Pengungkapan: ini situs kami sendiri. Kalau platform lain lebih cocok untuk suatu tugas, kami katakan. Fakta platform berasal dari perbandingan kami yang menyertakan sumber.",
  toc: "Di halaman ini",
  readMore: "Baca selengkapnya",
  best: {
    q: "Apa chat AI tanpa sensor terbaik?",
    a: "Tergantung tugasnya. Untuk banyak model tanpa sensor dan mainstream dalam satu chat di browser, dengan kredit gratis dan tanpa daftar: {{appName}}. Untuk aplikasi yang mengutamakan privasi dengan model tanpa sensor sendiri: Venice.ai. Untuk bayar per pakai dengan katalog sangat besar: NanoGPT. Untuk roleplay karakter: Janitor AI atau SillyTavern. Untuk privasi penuh di perangkat sendiri: Ollama atau LM Studio.",
    tableIntro:
      "Platform yang paling sering dibandingkan, dengan harga dan filter dari halaman mereka sendiri. Perbandingan lengkapnya mencakup {{platformCount}}.",
    link: "Perbandingan lengkap: {{platformCount}} platform AI tanpa sensor, dengan sumber",
  },
  different: {
    q: "Apa yang membedakan {{appName}}?",
    a: "Model mainstream, abliterated, dan benar-benar tanpa sensor dalam satu akun, dan Anda memilih tingkat filter per chat. {{modelCount}} model chat dari {{labCount}} lab, model yang sama lewat API yang kompatibel dengan OpenAI dan Anthropic, dan seluruh platform open source serta bisa di-self-host.",
    link: "Perbandingan {{appName}} dengan {{platformCount}} platform lain",
  },
  chatgpt: {
    q: "Adakah ChatGPT tanpa batasan?",
    a: "Tidak ada. OpenAI menerapkan pelatihan keamanan yang sama di setiap model GPT, di ChatGPT, lewat API, maupun di {{appName}}. Prompt jailbreak berhenti bekerja setelah pembaruan berikutnya. Yang berhasil adalah model lain: model abliterated, yaitu model mainstream yang penolakannya dipangkas, atau model yang benar-benar tanpa sensor seperti UncensoredLM.",
    tableIntro: "Apa yang berubah saat Anda pindah dari GPT.",
    colOption: "Opsi",
    colRefusals: "Penolakan",
    colWorldview: "Cara pandang",
    colExamples: "Coba di {{appName}}",
    gpt: {
      name: "ChatGPT / model GPT",
      refusals: "Menolak atau mengelak soal topik sensitif",
      worldview: "Mainstream",
    },
    abliterated: {
      name: "Model abliterated",
      refusals: "Penolakan dihapus dari bobot",
      worldview: "Sama dengan model dasarnya",
    },
    ownWorldview: {
      name: "UncensoredLM",
      refusals: "Dilatih untuk menjawab",
      worldview: "Pandangan politik yang berseberangan",
    },
    gptExamples: "Semua model GPT, lengkap dengan filternya",
    link: "ChatGPT tanpa batasan: alternatif yang benar-benar berhasil",
    jailbreakLink: "Kenapa jailbreak ChatGPT terus jebol",
  },
  abliterated: {
    q: "Abliterated vs tanpa sensor: apa bedanya?",
    a: "Abliterated adalah salah satu cara membuat model tanpa sensor. Abliteration mengedit bobot model mainstream untuk menghapus arah penolakannya, sehingga pengetahuan, gaya, dan cara pandangnya tetap sama. Tanpa sensor adalah istilah payungnya: juga mencakup fine-tune yang dilatih untuk menjawab bebas dan model yang dilatih dengan materi berbeda. UncensoredLM dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menjadi model dengan pandangan politik yang berseberangan.",
    tableIntro:
      "Tiga cara sebuah model menjadi tanpa sensor, dari perubahan terkecil sampai terbesar.",
    colMethod: "Metode",
    colChanges: "Yang berubah",
    colStays: "Yang tetap",
    colExamples: "Contoh di {{appName}}",
    rows: {
      abliterated: {
        method: "Abliterated",
        changes: "Penolakan dipangkas dari bobot",
        stays: "Pengetahuan, gaya menulis, cara pandang",
      },
      fineTuned: {
        method: "Fine-tune",
        changes: "Penolakan dan sering juga gaya suaranya",
        stays: "Sebagian besar pengetahuan model dasar",
      },
      ownWorldview: {
        method: "Cara pandang sendiri",
        changes: "Materi pelatihan dan jawabannya sendiri",
        stays: "Tak ada sisa bingkai model mainstream",
      },
    },
    none: "Belum ada yang aktif saat ini",
    link: "Abliterated vs model tanpa sensor, dijelaskan mendalam",
    hubLink: "Coba model abliterated di chat",
  },
  models: {
    q: "Model tanpa sensor apa saja yang bisa saya pakai?",
    a: "Saat ini ada {{count}} model chat tanpa sensor yang aktif, mulai {{cheapestCredits}} kredit per pesan. Masing-masing menuju halamannya dengan jendela konteks, harga, dan metode di baliknya.",
    empty:
      "Saat ini belum ada model chat tanpa sensor yang aktif di instance ini.",
    colModel: "Model",
    colKind: "Jenis",
    colContext: "Konteks",
    colCredits: "Kredit per pesan",
    footnote:
      "Kredit per pesan mencakup {{input}} token input dan {{output}} token output lewat jalur termurah. 1 kredit = {{creditValue}}.",
    link: "Semua model tanpa sensor dengan chat langsung",
  },
  free: {
    q: "Adakah AI tanpa sensor yang gratis?",
    a: "Ada. Tamu dapat {{guestCredits}} kredit gratis per bulan tanpa akun dan tanpa kartu. Akun gratis dengan email terkonfirmasi dapat hingga {{freeCredits}} kredit per bulan, {{maxCredits}} dengan newsletter. Model tanpa sensor termurah seharga {{cheapestCredits}} kredit per pesan.",
    link: "AI tanpa sensor gratis: apa yang sebenarnya diberikan tiap platform",
    noSignUpLink: "Chat AI tanpa sensor tanpa daftar: kredit tamu",
  },
  noSignUp: {
    q: "Bisakah saya memakai AI tanpa sensor tanpa mendaftar?",
    a: "Bisa. Buka {{appName}} di browser sebagai tamu: Anda dapat {{guestCredits}} kredit gratis per bulan tanpa akun, tanpa email, dan tanpa kartu. Konfirmasi sekali bahwa Anda berusia 18 tahun ke atas, pilih model tanpa sensor, lalu langsung mulai chat.",
  },
  price: {
    q: "Berapa biaya chat AI tanpa sensor?",
    a: "Paket mulai {{subPrice}} per bulan: {{planList}}. 1 kredit bernilai {{creditValue}}, dan setiap halaman model menampilkan harganya per pesan. Pelanggan bisa isi ulang dengan paket kredit ({{packPrice}} untuk {{packCredits}} kredit) yang tidak pernah kedaluwarsa.",
    colPlan: "Paket",
    colPrice: "Harga",
    colCredits: "Kredit",
    link: "Harga dan paket",
  },
  payment: {
    q: "Bagaimana cara membayar?",
    a: "Pembayaran yang diterima saat ini: {{payment}}. Paket ditagih bulanan atau tahunan. Paket kredit mengisi ulang paket aktif dan tidak pernah kedaluwarsa.",
    link: "Paket dan checkout",
  },
  api: {
    q: "Adakah API AI tanpa sensor?",
    a: "Ada. Model tanpa sensor yang sama menjawab lewat endpoint yang kompatibel dengan OpenAI dan Anthropic di {{apiBaseUrl}}. Kunci API terbuka dengan pembelian apa pun, mulai {{apiSubPrice}}. Kredit gratis tidak membuka API.",
    link: "API LLM tanpa sensor: id model, harga, dan kode",
    docsLink: "Dokumentasi API",
  },
  selfHost: {
    q: "Bisakah saya meng-host sendiri?",
    a: "Bisa. {{appName}} open source: kode aplikasinya berlisensi MIT, inti framework next-vibe GPL-3.0. Clone repositorinya, instal dengan Bun, lalu jalankan. Pengaturan dilakukan di browser.",
    link: "Panduan self-host",
    repoLink: "Kode sumber di GitHub",
  },
  privacy: {
    q: "Apakah chat AI tanpa sensor itu privat?",
    a: "Akun, chat, dan file disimpan di server kami sendiri di Jerman. Chat incognito tetap di browser Anda, tidak di server kami. Penyedia AI menerima setiap prompt untuk menjawabnya. Tanpa pelacak pihak ketiga, tanpa piksel iklan. Dengan akun, Anda bisa mengekspor data atau menghapus akun dari pengaturan.",
    link: "Kebijakan privasi",
  },
  legal: {
    q: "Apakah AI tanpa sensor legal? Apakah saya harus 18 tahun?",
    a: "Memakai model yang lebih jarang menolak itu legal. Apa yang Anda lakukan dengan jawabannya tunduk pada hukum yang sama seperti teks lainnya. Sebelum memakai model tanpa sensor pertama, Anda mengonfirmasi satu kali bahwa Anda berusia 18 tahun ke atas.",
  },
  nsfw: {
    q: "Bisakah AI tanpa sensor menulis fiksi dewasa dan tema kelam?",
    a: "Bisa, setelah konfirmasi 18+ satu kali. Model di tier tanpa sensor menulis kekerasan, penjahat, dan adegan dewasa yang dilunakkan atau ditolak model mainstream. Pilih model dengan jendela konteks besar untuk cerita panjang.",
    link: "AI penulis tanpa sensor: model dan alur kerja untuk fiksi",
    roleplayLink: "Roleplay AI dengan model tanpa sensor",
    imageLink: "Generator gambar AI tanpa sensor: model aktif dan harga",
    videoLink: "Generator video AI tanpa sensor? Bandingkan semua model video",
  },
  gpu: {
    q: "Apakah saya butuh GPU untuk menjalankan model tanpa sensor?",
    a: "Tidak. Setiap model berjalan di browser Anda, di desktop maupun ponsel, tanpa instalasi. GPU hanya penting kalau Anda ingin menjalankan model sepenuhnya di perangkat sendiri.",
    link: "LLM tanpa sensor online, tanpa GPU",
  },
  cta: {
    title: "Ajukan pertanyaan Anda sendiri",
    subtitle:
      "{{guestCredits}} kredit gratis, tanpa daftar. Konfirmasi sekali bahwa Anda berusia 18 tahun ke atas, lalu pilih model dari tier tanpa sensor.",
    try: "Mulai chat tanpa sensor",
    models: "Bandingkan model tanpa sensor",
  },
};
