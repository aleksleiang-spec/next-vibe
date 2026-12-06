import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedream 4.5 NSFW? Apa yang Diizinkan, Apa Gantinya",
    description:
      "Apakah Seedream tanpa sensor? Cara Seedream 4.5 dan 5.5 menangani prompt NSFW, kenapa kami menyebutnya Open, dan model gambar mana untuk konten eksplisit.",
    category: "Model gambar",
    imageAlt: "Model gambar Seedream di samping model gambar tanpa sensor",
    keywords:
      "Seedream 4.5 NSFW, Seedream tanpa sensor, Seedream uncensored, Seedream 5.5, Seedream v4.5, Seedream NSFW, alternatif Seedream NSFW, generator gambar tanpa sensor, Lustify v8, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Model gambar",
    readTime: "6 menit baca",
    title: "Seedream tanpa sensor? Batas 4.5 dan 5.5, dan apa gantinya",
    subtitle:
      "Seedream editor yang hebat, bukan model tanpa sensor. Tingkat dan harga per gambar secara live, plus model yang menerima prompt eksplisit.",
  },
  intro: {
    lead: "Seedream tidak tanpa sensor. {{newName}} dan {{oldName}} adalah model gambar ByteDance dengan filter ringan; untuk gambar eksplisit, {{appName}} punya model gambar tanpa sensor di aplikasi yang sama.",
    p2: "Bukan berarti Seedream tidak berguna bagi kreator konten dewasa. Ia sangat bagus untuk edit, wajah, dan menggabungkan beberapa gambar referensi. Pakai untuk yang ia kuasai, dan ganti model untuk sisanya.",
  },
  answer: {
    title: "Jawaban singkat",
    tier: "Kedua model Seedream ada di tingkat Open kami: lebih sedikit batasan dibanding model mainstream, tetapi tidak tanpa sensor. Prompt eksplisit bisa ditolak di sisi penyedia.",
    instead:
      "Untuk gambar NSFW pakai {{lustifyName}} (sekitar {{lustifyPrice}} per gambar) atau {{chromaName}} (sekitar {{chromaPrice}}). Keduanya ada di tingkat Tanpa sensor.",
    edit: "Untuk mengedit gambar yang sudah ada tanpa sensor, pakai {{editName}}. Model ini menerima gambar Anda sebagai input.",
  },
  models: {
    title: "Model-modelnya, dengan harga live",
    intro:
      "Tingkat, dukungan edit, dan harga per gambar dibaca dari registri media kami saat halaman ini dimuat.",
    colModel: "Model",
    colTier: "Tingkat",
    colEdits: "Menerima gambar",
    colPrice: "Per gambar",
    colTry: "Coba",
    yes: "Ya",
    no: "Tidak",
    legacy: "Lama: digantikan model yang lebih baru",
    tryLink: "Buka di Create",
    footnote:
      "Nama model menautkan ke halaman spesifikasi lengkap. Harga per gambar yang dihasilkan pada ukuran default.",
  },
  seedream: {
    title: "Keunggulan Seedream",
    intro:
      "Pakai Seedream di bidang kekuatannya: {{newName}} sekitar {{newPrice}} per gambar.",
    edit: "Edit yang menjaga subjek tetap konsisten: ganti latar, cahaya, atau pakaian tanpa mengubah wajah.",
    refs: "{{newName}} menerima beberapa gambar referensi sekaligus dan menyusunnya jadi satu gambar: produk, model, dan lokasi.",
    old: "{{oldName}} adalah versi lama. Kami mempertahankannya untuk alur kerja yang sudah ada; {{newName}} menggantikannya dan lebih murah.",
    weak: "Batasnya: ketelanjangan eksplisit dan konten seksual. Prompt seperti itu bisa kembali dengan penolakan.",
  },
  tiers: {
    title: "Open vs Tanpa sensor: arti labelnya",
    intro:
      "Setiap model di katalog kami punya salah satu dari tiga tingkat. Seedream dan model NSFW ada di tingkat yang berbeda.",
    openTitle: "Open (Seedream)",
    open: "Filter ringan. Menerima sebagian besar topik yang berani, tetapi ByteDance dan host yang kami pakai tetap punya aturan konten sendiri. Kami tidak menambahkan apa pun, dan kami tidak bisa mematikan aturan mereka.",
    uncensoredTitle:
      "Tanpa sensor ({{lustifyName}}, {{chromaName}}, {{editName}})",
    uncensored:
      "Tanpa batasan konten dari sisi model. Model ini dilatih atau disetel untuk konten dewasa dan menerima prompt eksplisit apa adanya, setelah konfirmasi usia 18+ satu kali.",
    callout:
      "Kami tidak pernah menambahkan filter konten atau lapisan penolakan. Kalau model Open menolak, itu dari model atau host di hulu, bukan dari kami. Ganti ke model Tanpa sensor, jangan menulis ulang prompt.",
  },
  workflow: {
    title: "Alur kerja yang memakai keduanya",
    intro:
      "Banyak kreator memadukan editor yang kuat dengan generator tanpa sensor. Empat langkah.",
    oneTitle: "Buat adegannya",
    one: "Pakai {{lustifyName}} atau {{chromaName}} untuk gambar eksplisit. Jelaskan pose, cahaya, dan gaya dengan kata-kata sederhana.",
    twoTitle: "Perbaiki detail tanpa sensor",
    two: "Perlu mengubah gambar itu? Kirim ke {{editName}}: ia mengedit gambar Anda, bukan mulai dari nol.",
    threeTitle: "Pakai Seedream untuk bagian yang aman",
    three:
      "Foto produk, sampul, teaser, dan apa pun yang harus lolos di platform mainstream: {{newName}} murah dan menjaga wajah tetap konsisten.",
    fourTitle: "Ubah satu hal per percobaan",
    four: "Model gambar itu acak. Pertahankan prompt, ubah satu detail, bandingkan. Hasilnya lebih baik daripada menulis ulang semuanya.",
    createLink: "Buka {{lustifyName}} di Create",
    chatLink: "Atau minta gambar langsung di chat",
  },
  price: {
    title: "Biayanya",
    intro:
      "Gambar dibayar dari kredit yang sama dengan chat. {{newName}} sekitar {{newPrice}}, {{lustifyName}} sekitar {{lustifyPrice}} per gambar.",
    guest:
      "Tanpa akun: {{guestCredits}} kredit gratis per bulan, cukup untuk beberapa gambar uji coba.",
    free: "Akun gratis: {{freeCredits}} kredit per bulan, {{maxCredits}} dengan newsletter.",
    plans:
      "Paket: {{planList}} per bulan. Setiap paket mencakup semua model gambar.",
    consent:
      "Model tanpa sensor meminta konfirmasi usia 18+ satu kali sebelum pemakaian pertama.",
    pricingLink: "Lihat paket dan harga kredit",
    modelLink: "{{model}}: spesifikasi dan harga live",
  },
  faq: {
    title: "FAQ",
    nsfw: {
      q: "Bisakah Seedream 4.5 membuat gambar NSFW?",
      a: "Tidak bisa diandalkan. Kami mencantumkan {{oldName}} dan {{newName}} di tingkat Open: filter ringan, dan model serta host di hulu punya aturan konten sendiri. Untuk gambar eksplisit pakai {{lustifyName}} atau {{chromaName}}.",
    },
    filter: {
      q: "Apakah {{appName}} menambahkan filter ke Seedream?",
      a: "Tidak. Kami tidak menambahkan filter konten ke model mana pun. Penolakan di Seedream datang dari model atau host di belakangnya.",
    },
    which: {
      q: "Model gambar mana yang tanpa sensor?",
      a: "{{lustifyName}} dan {{chromaName}} untuk gambar baru, {{editName}} untuk edit. Ketiganya ada di tingkat Tanpa sensor kami.",
    },
    legacy: {
      q: "Seedream 4.5 atau 5.5?",
      a: "{{newName}}. Ia menggantikan {{oldName}}, menerima beberapa gambar referensi, dan lebih murah per gambar.",
    },
    edit: {
      q: "Bisakah saya mengedit foto sendiri tanpa sensor?",
      a: "Bisa, dengan {{editName}}. Unggah gambarnya, sebutkan apa yang diubah. Model ini meminta konfirmasi usia 18+ satu kali terlebih dulu.",
    },
    free: {
      q: "Bisakah saya mencobanya gratis?",
      a: "Bisa. {{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun. Cukup untuk beberapa gambar uji coba di model yang lebih murah.",
    },
    lustifyLink: "Panduan Lustify v8: kontrol, harga, batas",
    imageLink: "Generator gambar AI tanpa sensor beserta harganya",
    videoLink: "Seedance 2.5 vs Wan 3.0 untuk video",
  },
  sources: {
    title: "Sumber",
    intro:
      "Asal fakta di halaman ini. Tingkat dan harga dibaca live dari registri kami.",
    registry:
      "Registri model gambar kami (open source): tingkat, status lama, batas gambar referensi, dan rute.",
    openrouter:
      "API model OpenRouter: model Seedream dan harga resmi per gambarnya.",
    veniceModels:
      "Daftar model gambar Venice: Lustify v8, Chroma, dan model edit tanpa sensor.",
  },
  cta: {
    title: "Buat gambar yang ditolak Seedream",
    subtitle:
      "{{lustifyName}} dan {{chromaName}} menerima prompt eksplisit. {{guestCredits}} kredit gratis per bulan, tanpa perlu akun.",
    start: "Buka {{lustifyName}}",
    chat: "Mulai chat",
  },
};
