import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "API LLM Tanpa Sensor: OpenAI & Anthropic | {{appName}}",
    description:
      "API AI tanpa sensor dengan endpoint OpenAI dan Anthropic: ID model abliterated aktif, UncensoredLM, harga per token jelas, dan kode SDK siap pakai.",
    category: "Panduan Developer",
    imageAlt:
      "API AI tanpa sensor dengan endpoint yang kompatibel dengan OpenAI dan Anthropic",
    keywords:
      "API AI tanpa sensor, uncensored AI API, API LLM tanpa sensor, uncensored LLM API, API model abliterated, abliterated LLM API, API LLM tanpa sensor konten, LLM API no content filter, API kompatibel OpenAI tanpa sensor, API LLM NSFW, Gemini API safety settings off, Vertex AI uncensored, Together AI uncensored, alternatif Azure OpenAI tanpa sensor, alternatif Bedrock tanpa sensor, model abliterated yang di-hosting, alternatif Venice API, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Panduan Developer",
    readTime: "12 menit baca",
    title: "API AI tanpa sensor: kompatibel dengan OpenAI dan Anthropic",
    subtitle:
      "{{count}} model tanpa sensor di balik satu kunci yang kompatibel dengan OpenAI dan Anthropic. ID model, paket, konteks, dan harga dibaca langsung dari konfigurasi kami.",
  },
  intro: {
    lead: "{{appName}} menjalankan API AI tanpa sensor: {{count}} model chat tanpa sensor di endpoint /v1 yang kompatibel dengan OpenAI dan Anthropic, plus model gambar, video, dan audio dengan kunci yang sama. Pembelian apa pun membuka kunci API, paket mulai {{subPrice}} per bulan. Kredit gratis berlaku di aplikasi, tidak pernah di API. Ada dua jenis tanpa sensor: model abliterated yang penolakannya dipangkas, dan UncensoredLM, yang dilatih dengan buku dan dokumen yang dilarang di internet mainstream.",
    p2: "Ganti base URL, tetap pakai SDK OpenAI atau Anthropic, pilih ID model tanpa sensor. Di bawah ini: paket aktif dan tingkat akses API, setiap model tanpa sensor yang bisa dipanggil lewat API, cuplikan curl dan Python yang berfungsi, harga dibanding host lain, apa yang diizinkan cloud besar, dan batasannya secara jujur.",
    access:
      "Sejak awal: API butuh pembelian. Paket apa pun, mulai {{subPrice}} per bulan, membukanya. Kredit gratis dan bonus tidak.",
    accessLink: "Buka akses API",
  },
  plans: {
    title: "Paket dan tingkat akses API",
    intro:
      "Harga dan kredit dibaca langsung dari konfigurasi harga kami. Satu saldo untuk chat, media, dan setiap endpoint /v1.",
    colPlan: "Tingkat",
    colPrice: "Harga",
    colCredits: "Kredit / bulan",
    colApi: "Akses API",
    freeTier: "Gratis (tamu atau akun gratis)",
    freePrice: "Gratis",
    freeCreditsRange: "{{guestCredits}} sampai {{maxCredits}}",
    apiLocked: "Terkunci (HTTP 402)",
    perMonth: "{{price}} / bln",
    apiUnlocked: "Terbuka (OpenAI + Anthropic)",
    packNote:
      "Butuh lebih? Pelanggan bisa isi ulang kapan saja dengan paket {{packCreditsFormatted}} kredit seharga {{packPrice}}. Kredit paket tidak pernah kedaluwarsa.",
  },
  models: {
    title: "{{count}} model tanpa sensor di API",
    intro:
      "Setiap model teks tanpa sensor saat ini, termurah di atas. Pakai ID persis seperti yang tertera di kolom model.",
    colModel: "Model",
    colId: "ID model",
    colContext: "Konteks",
    colTools: "Tools",
    colPrice: "Per pesan",
    yes: "Ya",
    no: "Tidak",
    footnote:
      "Per pesan adalah satu pertukaran acuan di rute termurah. API menagih per token, dan setiap respons melaporkan biaya persisnya di usage.credits_charged. GET /v1/models mengembalikan daftar yang sama dengan harga per token.",
  },
  code: {
    title: "Satu permintaan",
    intro:
      "Model tanpa sensor termurah saat ini adalah {{example}}. Ganti dengan ID mana pun dari tabel.",
    prompt:
      "Berikan argumen terkuat untuk dan melawan tenaga nuklir. Tanpa disclaimer.",
    curl: "curl",
    python: "OpenAI Python SDK",
    anthropic:
      "Lebih suka Anthropic SDK atau Claude Code? Arahkan ke base URL yang sama tanpa /v1, lalu keduanya memanggil /v1/messages dengan model dan kunci yang sama.",
  },
  consent: {
    title: "Satu langkah 18+",
    intro:
      "Model tanpa sensor hanya untuk orang dewasa. API mengeceknya sekali.",
    where:
      "Konfirmasi sekali bahwa Anda berusia 18 tahun ke atas, di halaman kunci API.",
    link: "Buka kunci API",
    error:
      "Tanpa konfirmasi, permintaan ke model tanpa sensor mengembalikan 403 uncensored_consent_required, dan tidak ada biaya.",
    once: "Setelah itu, kunci Anda bisa memanggil model tanpa sensor.",
  },
  kinds: {
    title: "Model tanpa sensor mana untuk tugas apa",
    intro: "Ada tiga jenis di tabel itu. Perilakunya berbeda.",
    abliterated:
      "Abliterated: model mainstream atau terbuka yang perilaku penolakannya dipangkas dari bobotnya. Pelatihan sama, pengetahuan sama, cara pandang sama. Ia hanya menjawab. Pilihan bawaan untuk kebanyakan aplikasi.",
    fineTuned:
      "Fine-tuned: model terbuka yang dilatih lebih lanjut dengan data tanpa sensor. Nadanya sering lebih longgar, populer untuk fiksi dan roleplay.",
    own: "{{ownModel}} dari uncensored.ai: dilatih dengan buku dan dokumen yang dilarang di internet mainstream. Hasilnya, model dengan opini politik yang berlawanan, sudut pandang yang tidak akan Anda dapat dari mainstream.",
    link: "Abliterated, fine-tuned, atau cara pandang sendiri: penjelasan lengkap",
  },
  limits: {
    title: "Batasan yang perlu Anda tahu",
    intro: "Batas tegasnya, sebelum Anda rilis.",
    stateless:
      "Stateless. Tidak ada percakapan yang disimpan di sisi kami. Kirim seluruh riwayat setiap giliran.",
    maxTokens: "Output dibatasi {{maxTokens}} token per permintaan.",
    rateLimit:
      "Tidak ada rate limit tetap. Pemakaian ditagih per permintaan dari kredit Anda, dan perlindungan penyalahgunaan yang longgar berlaku. Error 429 dari penyedia diteruskan dengan header Retry-After.",
    tools:
      "Tool call hanya berfungsi di model yang mendukungnya. Tabel menunjukkan model mana saja. Selain itu Anda mendapat 400 tools_not_supported.",
    refusals:
      "Tanpa sensor bukan berarti sempurna. Model tetap bisa menolak permintaan atau salah fakta. Uji prompt Anda di dua model sebelum memutuskan.",
  },
  privacy: {
    title: "Apa yang terjadi pada prompt Anda",
    intro: "API menyimpan tagihan, bukan riwayat chat.",
    noStore:
      "API tidak membuat thread chat. Yang dicatat adalah entri tagihan: model apa, berapa kredit.",
    upstream:
      "Setiap prompt melewati kami menuju penyedia yang menjalankan modelnya. Ketentuan penyedia berlaku untuk apa yang diterimanya. Kebijakan privasi kami tidak memuat janji terpisah soal tanpa log atau tanpa pelatihan, jadi nilai kami dari apa yang memang tertulis di sana.",
    callout:
      "Jika prompt sama sekali tidak boleh keluar dari infrastruktur Anda, jalankan bobot abliterated di perangkat keras sendiri. Selebihnya: API lebih cepat untuk dirilis.",
  },
  abliterated: {
    title: "API model abliterated: siapa menyediakan bobot apa",
    intro:
      "Bobot abliterated yang sama tersedia di beberapa host. Ini tarif per token masing-masing, dibaca hari ini dari daftar model publik mereka.",
    honest:
      "Jujur saja: router menang soal harga. OpenUncensored dan Refuseless menjual GLM 5.3 Flash dan DeepSeek V4.1 Flash abliterated seharga $0.12 untuk input. Harga yang kami cantumkan sudah termasuk markup {{markup}}%. Anda membayarnya untuk satu kunci yang mencakup model tanpa sensor, terbuka, dan mainstream, media, format Anthropic, dan chat yang bisa dipakai tim Anda.",
  },
  noFilter: {
    title: "API LLM cloud dengan filter dimatikan: apa arti sebenarnya",
    intro:
      "Setiap cloud besar membolehkan Anda menurunkan filter. Tidak satu pun menghapus penolakan hasil pelatihan model atau kebijakan penggunaannya.",
    vertex:
      "Vertex AI dan Gemini API: ambang keamanan bisa diatur ke OFF, dan OFF adalah bawaan di Vertex sejak gemini-3.5-flash. Perlindungan anak dan bahaya inti lainnya tetap diblokir, dan alignment Gemini tetap menolak. Prohibited Use Policy Google melarang konten seksual eksplisit dan upaya mengakali filter keamanan, dengan pengecualian untuk karya edukasi, dokumenter, ilmiah, atau seni. Bobot sendiri: self-deploy di Model Garden dengan container vLLM atau TGI.",
    together:
      "Together AI: 24 model chat serverless, tidak ada yang tanpa sensor. Ketentuannya melarang konten cabul dan pornografi. Bobot sendiri berjalan di endpoint khusus mulai $5.49 per jam H100, dan unggahan harus berupa fine-tune dari arsitektur yang sudah didukung Together.",
    azure:
      "Azure OpenAI: filter aktif secara bawaan, hanya bisa dimatikan setelah pengajuan disetujui, dan Code of Conduct-nya tetap melarang chatbot erotis dan romantis.",
    bedrock:
      "AWS Bedrock: tidak ada filter kecuali Anda memasang Guardrail, tetapi penolakan dan kebijakan AWS tetap berlaku. Bobot abliterated butuh Custom Model Import, ditagih per menit kapasitas.",
    azureLink: "Alternatif Azure OpenAI tanpa sensor, selengkapnya",
    bedrockLink: "Alternatif AWS Bedrock tanpa sensor, selengkapnya",
  },
  others: {
    title: "API tanpa sensor lainnya, secara jujur",
    intro:
      "Kami bukan satu-satunya pilihan. Kami sendiri membeli dari beberapa di antaranya. Fakta dari dokumentasi, daftar model, dan halaman harga mereka sendiri, dibaca {{date}}.",
    versusLink: "{{appName}} vs {{name}}: perbandingan lengkap",
    routerLink:
      "Pindah dari OpenRouter: satu kunci untuk semua model, tiga format API",
    openRouterAlternatives: "Perbandingan alternatif OpenRouter",
    veniceAlternatives: "Perbandingan alternatif Venice AI",
    freedomGptAlternatives: "Perbandingan alternatif FreedomGPT",
  },
  faq: {
    title: "FAQ",
    free: {
      q: "Adakah API LLM tanpa sensor yang gratis?",
      a: "Tidak di sini. Aplikasi chat punya kredit gratis, API tidak. Paket apa pun, mulai {{subPrice}} per bulan, membuka kunci API. Runner lokal seperti Ollama memberi API lokal gratis jika perangkat keras Anda sanggup menampung modelnya.",
    },
    ids: {
      q: "ID model mana yang tanpa sensor?",
      a: "Saat ini ada {{count}}, tercantum di tabel di atas beserta ID persisnya. GET /v1/models mengembalikan setiap model yang bisa dipanggil kunci Anda, lengkap dengan harga dan dukungan tools.",
    },
    sdk: {
      q: "Apakah API tanpa sensor ini bisa dipakai dengan OpenAI SDK?",
      a: "Bisa. Atur base_url ke base URL {{appName}}, pakai kunci Anda, dan isi kolom model dengan ID model tanpa sensor. Anthropic SDK juga bisa, dengan base URL yang sama tanpa /v1.",
    },
    refuse: {
      q: "Apakah model tanpa sensor tidak akan pernah menolak?",
      a: "Penolakannya jauh lebih sedikit, bukan nol. Model abliterated kehilangan refleks penolakan hasil pelatihan, tetapi masih bisa menolak atau keliru. Uji dengan prompt Anda yang sebenarnya.",
    },
    logs: {
      q: "Apakah {{appName}} mencatat prompt API saya?",
      a: "API tidak menulis thread chat, hanya catatan tagihan: model dan kredit yang dipotong. Setiap prompt melewati kami menuju penyedia yang menjalankan modelnya, di bawah ketentuan penyedia itu. Kebijakan privasi kami tidak memuat janji terpisah soal tanpa log. Jika Anda butuh itu secara kontraktual, host sendiri.",
    },
    abliterated: {
      q: "API mana yang menyediakan model abliterated?",
      a: "OpenUncensored, Refuseless, NEAR AI Cloud, NanoGPT, Venice, dan {{appName}} semuanya menyediakan bobot abliterated lewat API yang kompatibel dengan OpenAI. Router paling murah per token. {{appName}} menambahkan model mainstream, media, dan chat web dengan kunci yang sama.",
    },
    noFilter: {
      q: "Bisakah saya mematikan filter konten di API LLM cloud?",
      a: "Bedrock tanpa Guardrail dan Gemini dengan safety settings OFF tidak menambah lapisan filter, tetapi modelnya tetap membawa penolakan hasil pelatihan dan kebijakannya melarang konten seksual. Azure butuh pengajuan yang disetujui untuk mematikan filter. Untuk model yang tidak menolak, pakai bobot abliterated atau fine-tuned: di-hosting di sini atau di router di atas, atau di GPU Anda sendiri.",
    },
    vertex: {
      q: "Bisakah saya mematikan filter keamanan Gemini?",
      a: "Bisa. Di Gemini API, kategori yang tidak Anda atur otomatis Off untuk Gemini 2.5 ke atas, dan di Vertex OFF adalah bawaan sejak gemini-3.5-flash. Bahaya inti seperti perlindungan anak tetap diblokir, penolakan hasil pelatihan Gemini tetap ada, dan kebijakan Google melarang konten seksual eksplisit serta upaya mengakali filter keamanan.",
    },
    local: {
      q: "Sebaiknya saya meng-host model abliterated sendiri?",
      a: "Jika Anda punya GPU dan aturan data yang ketat, ya. Runner lokal menyediakan API yang kompatibel dengan OpenAI di mesin Anda sendiri. Jika Anda ingin model tanpa sensor berukuran frontier tanpa menyewa perangkat keras, API yang di-hosting lebih murah untuk memulai.",
    },
    docsLink: "Baca referensi API lengkap",
    directoryLink: "Coba model abliterated online di browser",
    noSignUpLink: "Chat AI tanpa sensor dan tanpa daftar: kredit tamu",
    imageLink: "Generator gambar AI tanpa sensor: model aktif dan harga",
    faqLink: "FAQ AI tanpa sensor: jawaban lugas",
  },
  cta: {
    title: "Coba modelnya dulu. Lalu sambungkan.",
    subtitle:
      "Setiap model di tabel juga berjalan di aplikasi chat. Uji prompt Anda di sana, lalu salin ID-nya ke kode Anda.",
    chat: "Uji model tanpa sensor di chat",
    docs: "Baca dokumentasi API",
  },
};
