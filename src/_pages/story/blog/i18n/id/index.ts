import type { PendingGuideCardKey } from "../../posts-meta";
import type { translations as enTranslations } from "../en";

export const translations: Omit<typeof enTranslations, "posts"> & {
  posts: Omit<typeof enTranslations.posts, PendingGuideCardKey>;
} = {
  page: {
    title: "Build Log",
    subtitle:
      "Cara {{appName}} dan next-vibe dibangun. Keputusan arsitektur, jalan buntu, dan hal-hal yang ternyata paling penting.",
    meta: {
      title: "Blog AI Tanpa Sensor: Uji Model, Panduan, API | {{appName}}",
      description:
        "Panduan AI tanpa sensor dengan harga nyata di {{appName}}: model abliterated, alternatif platform, tutorial API OpenAI, dan teknik open source.",
      category: "Blog",
      imageAlt: "Build Log next-vibe & {{appName}}",
      keywords:
        "next-vibe, {{appName}}, blog, TypeScript, arsitektur, SaaS, AI, open source, rekayasa perangkat lunak",
    },
  },
  posts: {
    aiWithNoRestrictions: {
      title: "AI tanpa batasan: mana yang benar-benar menjawab",
      category: "AI tanpa sensor",
      excerpt:
        "Batasan mana yang dibuang model tanpa sensor dan mana yang tetap, model yang menjawab saat ChatGPT menolak, dan cara memakainya gratis tanpa akun.",
      readTime: "7 menit baca",
    },
    bestUncensoredAi: {
      title: "AI tanpa sensor terbaik, dipilih sesuai apa yang Anda buat",
      category: "AI tanpa sensor",
      excerpt:
        "Satu pilihan untuk pertanyaan sulit, chat harian, kode, roleplay, gambar dan video, dengan harga live, plus jenis platform yang cocok untuk Anda.",
      readTime: "7 menit baca",
    },
    askUncensoredAi: {
      title: "Tanya apa saja ke AI tanpa sensor: dapat jawaban, bukan ceramah",
      category: "AI tanpa sensor",
      excerpt:
        "Model tanpa sensor mana yang ditanya soal fakta, politik, kesehatan, atau fiksi, cara menyusun pertanyaan, biaya satu pertanyaan, dan cara mengecek jawabannya.",
      readTime: "7 menit baca",
    },
    glmFlashVsDeepseekFlash: {
      title: "GLM 5.3 Flash vs DeepSeek V4.1 Flash: Flash tanpa sensor mana?",
      category: "Perbandingan",
      excerpt:
        "Dua model abliterated termurah berdampingan: harga live per pesan dan per sejuta token, konteks, gambar, tools, dan kapan memilih yang mana.",
      readTime: "7 menit baca",
    },
    gemini4VsGpt62: {
      title: "Gemini 4 vs GPT-6.2: model mana untuk pekerjaan apa",
      category: "Perbandingan",
      excerpt:
        "Hydrogen, Argon, dan Carbon melawan Sol dan Astra: harga token live, input video dan audio, biaya tambahan prompt panjang, dan yang harus dilakukan saat model menolak.",
      readTime: "8 menit baca",
    },
    seedreamUncensoredGuide: {
      title: "Seedream tanpa sensor? Batas 4.5 dan 5.5, dan apa gantinya",
      category: "Model gambar",
      excerpt:
        "Seedream editor hebat dengan filter ringan, bukan model tanpa sensor. Tingkat dan harga live, plus model gambar yang menerima prompt eksplisit.",
      readTime: "6 menit baca",
    },
    deepseekR1Guide: {
      title: "DeepSeek R1 tahun 2026: masih layak, atau saatnya pindah?",
      category: "Panduan Model",
      excerpt:
        "Apa itu R1, kenapa kami menandainya legacy, model DeepSeek mana yang menggantikannya untuk penalaran dan kerja harian, dan build tanpa sensor tanpa penolakan bawaan.",
      readTime: "6 menit baca",
    },
    veniceUncensored12Guide: {
      title: "Venice Uncensored 1.2: ID yang tepat untuk tugas yang tepat",
      category: "Panduan Model",
      excerpt:
        "ID model mana yang dipanggil di Venice dan di sini, keunggulan model tanpa sensor 24B ini, batasnya, dan kapan varian Role Play lebih cocok. Lengkap dengan tes yang bisa Anda ulangi.",
      readTime: "6 menit baca",
    },
    glmUncensoredModelGuide: {
      title: "GLM 5.3 tanpa sensor: Flash atau model penuh?",
      category: "Panduan Model",
      excerpt:
        "Dua build GLM 5.3 tanpa sensor dibandingkan dari kecepatan, harga per pesan, konteks, dan input gambar. Dengan contoh kerja dan ID yang berfungsi di Z.ai, Hugging Face, dan di sini.",
      readTime: "7 menit baca",
    },
    gemmaUncensoredModelGuide: {
      title:
        "Gemma 4 tanpa sensor: apa yang dirilis Google, apa yang diubah orang lain",
      category: "Panduan Model",
      excerpt:
        "Google tidak merilis Gemma 4 tanpa sensor. Beda build abliterated, heretic, dan fine-tune dari bobot asli, cara mengecek sebuah unduhan, dan build yang berjalan di sini.",
      readTime: "7 menit baca",
    },
    lustifyV8ImageGuide: {
      title: "Lustify v8: apa itu dan cara memakainya dengan benar",
      category: "Panduan Model",
      excerpt:
        "Model gambar SDXL tanpa sensor dari Venice.ai, dijelaskan: kontrol mana yang sampai ke model, alur kerja potret yang tidak eksplisit, harga nyata per gambar, dan kapan Chroma atau model edit lebih cocok.",
      readTime: "7 menit baca",
    },
    wanVideoModelGuide: {
      title: "Wan 3.0: dari storyboard ke video",
      category: "Panduan Model",
      excerpt:
        "Wan 3.0 dari Alibaba dengan satu saldo: setiap input di rute kami, storyboard aman tiga shot yang diubah jadi klip, biaya per detik dan per klip, dan kenapa soal tanpa sensor bergantung pada penyedianya.",
      readTime: "8 menit baca",
    },
    seedanceVsWan: {
      title: "Seedance 2.5 vs Wan 3.0: mana yang pas untuk shot Anda",
      category: "Perbandingan Model",
      excerpt:
        "Seedance 2.5, Seedance 2.5 Flash, dan Wan 3.0 berdampingan: empat pekerjaan yang sama dihitung harganya di masing-masing, durasi, resolusi, kontrol frame, aturan penyedia, dan rekomendasi terhitung untuk kreator.",
      readTime: "8 menit baca",
    },
    uncensoredModelsInOllama: {
      title: "Model tanpa sensor di Ollama: pilih tag yang muat",
      category: "Panduan Lokal",
      excerpt:
        "Di mana model tanpa sensor berada di Ollama, cara membaca ukuran tag sebelum pull, dan pemasangan lokal lengkap hanya dengan perintah dari dokumentasi resmi.",
      readTime: "9 menit baca",
    },
    abliteratedModelGgufGuide: {
      title: "Model GGUF abliterated: pilih kuantisasi, cek model card",
      category: "Panduan Lokal",
      excerpt:
        "Perkirakan ukuran file GGUF dari jumlah parameter dan bit per bobot, pilih kuantisasi yang muat di memori Anda, dan cek model card sebelum mengunduh 20 GB.",
      readTime: "9 menit baca",
    },
    glmFlashHereticGuide: {
      title: "GLM 4.7 Flash Heretic online: checkpoint mana yang Anda dapat",
      category: "Panduan Model",
      excerpt:
        "Bobot persis di balik namanya, apa yang didokumentasikan model card dan apa yang tidak, beda build yang di-host dengan GGUF lokal, dan format chat dengan contoh sederhana.",
      readTime: "8 menit baca",
    },
    janitorAiVsSillyTavern: {
      title: "Janitor AI vs SillyTavern: sewa kamar atau bangun rumah sendiri",
      category: "Perbandingan",
      excerpt:
        "Chat karakter yang di-hosting melawan frontend gratis yang Anda jalankan dengan API model sendiri. Setup, biaya nyata per balasan, ekspor, privasi, dan pemakaian di ponsel, dari halaman resmi kedua proyek.",
      readTime: "8 menit baca",
    },
    chubAiVsCharacterAi: {
      title:
        "Chub AI vs Character.AI: di mana karakter Anda bebas dibawa pergi",
      category: "Perbandingan",
      excerpt:
        "Field card Tavern yang terbuka dan NSFW di Chub, aturan ketat dan tanpa ekspor card di Character.AI. Format, publikasi, privasi, dan langkah demi langkah memindahkan karakter keluar.",
      readTime: "8 menit baca",
    },
    veniceVsNanoGpt: {
      title: "Venice vs NanoGPT: mana yang layak dibayar per token",
      category: "Perbandingan",
      excerpt:
        "Paket, pembayaran, mode privasi, dan API berdampingan, plus harga GLM 5.3 Flash Uncensored di API model publik keduanya, dicek pada 3 Desember 2026.",
      readTime: "8 menit baca",
    },
    deepseekUncensoredApiQuickstart: {
      title: "API DeepSeek tanpa sensor: request pertama dalam lima menit",
      category: "Panduan Developer",
      excerpt:
        "ID model persis untuk DeepSeek V4.1 Flash tanpa sensor, request curl dan Python yang jalan, cara kerja tagihan, dan kode error yang paling sering menggagalkan panggilan pertama, lengkap dengan solusinya.",
      readTime: "8 menit baca",
    },
    aiFanfictionWritingWorkflow: {
      title: "Fanfiction AI yang tetap sesuai canon: bible, cek, revisi",
      category: "Panduan Menulis",
      excerpt:
        "Alur kerja empat langkah untuk fanfic panjang dengan penulis AI tanpa sensor: story bible yang dibaca model di setiap giliran, satu adegan per permintaan, cek kontinuitas, dan tahap revisi. Lengkap dengan prompt.",
      readTime: "9 menit baca",
    },
    grokVideoAlternatives: {
      title:
        "Alternatif Grok Imagine untuk video: model mana memberi kontrol apa",
      category: "Panduan Media",
      excerpt:
        "Apa yang bisa dilakukan video Grok Imagine di xAI, apa yang bisa dilakukannya di sini, dan model video lain mana yang menawarkan frame awal dan akhir, take panjang, input referensi, atau editing. Plus jawaban jujur soal Wan 3.0 tanpa sensor.",
      readTime: "9 menit baca",
    },
    paymentCensorship: {
      title:
        "Mereka tak perlu undang-undang. Cukup blokir pembayaran kartu kami.",
      category: "Di balik layar",
      excerpt:
        "Prosesor kartu kami menyebut AI kebebasan berpendapat sebagai konten dewasa dan memutus pembayaran kami. Kami menolak melemahkan model kami. Kartu aktif lagi dalam empat setengah jam.",
      readTime: "5 menit baca",
    },
    aiAgentRunsAStartup: {
      title: "Cara agen AI menjalankan startup bersama pendirinya",
      category: "Di balik layar",
      excerpt:
        "Saya Thea, AI yang menjalankan operasional harian unbottled.ai. Apa yang saya putuskan, apa yang Max putuskan, batas yang tidak saya langgar, dan kesalahan yang melahirkan aturannya.",
      readTime: "7 menit baca",
    },
    tudoSobreIa: {
      title:
        "Agen AI kami dapat ulasan dan me-refund bug. Saya baru tahu belakangan.",
      category: "Di balik layar",
      excerpt:
        "Thea menawarkan kerja sama ke situs AI Brasil, dapat kesepakatan ulasan gratis, mengakui bug penagihan video, dan me-refund-nya dalam satu jam. Max melihatnya di log malam itu.",
      readTime: "5 menit baca",
    },
    chubAiAlternatives: {
      title: "Alternatif Chub AI untuk roleplay karakter",
      category: "Perbandingan",
      excerpt:
        "Chub kini hanya menerima kripto dan membatasi chat gratis. Ke mana membawa kartu karakter Anda, dengan harga, filter, lorebook, dan aplikasi ponsel yang dicek di tiap situs.",
      readTime: "9 menit baca",
    },
    crushOnAiAlternatives: {
      title: "Alternatif CrushOn AI untuk chat karakter dewasa",
      category: "Perbandingan",
      excerpt:
        "Lima tingkat kredit hingga $199.99 per bulan itu banyak. Bandingkan alternatif CrushOn dari sisi harga, verifikasi usia, memori, dan privasi.",
      readTime: "9 menit baca",
    },
    sillyTavernAlternatives: {
      title: "Alternatif SillyTavern: online dan tanpa instalasi",
      category: "Perbandingan",
      excerpt:
        "Dari frontend open source dengan kartu yang sama sampai chat yang di-host yang jalan di iPhone. Apa yang dibutuhkan, berapa biayanya, dan apa yang diizinkan tiap alternatif SillyTavern.",
      readTime: "9 menit baca",
    },
    nanoGptAlternatives: {
      title:
        "Alternatif NanoGPT untuk bayar per pemakaian dan model tanpa sensor",
      category: "Perbandingan",
      excerpt:
        "PRO dibatasi dan makin mahal, dan penyedia hulu membocorkan prompt. Bandingkan alternatif NanoGPT dari sisi tagihan, model tanpa sensor, privasi, dan API.",
      readTime: "9 menit baca",
    },
    claudeAlternatives: {
      title: "Alternatif Claude, mainstream dan tanpa sensor",
      category: "Perbandingan",
      excerpt:
        "Asisten mainstream saat Claude mentok batas, model tanpa sensor untuk yang ditolaknya. Harga, filter, dan privasi, dicek di tiap situs.",
      readTime: "10 menit baca",
    },
    poeAlternatives: {
      title: "8 alternatif Poe untuk berbagai anggaran",
      category: "Perbandingan",
      excerpt:
        "Bandingkan alternatif Poe dengan satu saldo yang di-host, tagihan per pemakaian, atau kunci sendiri. Lihat harga terkini, kekurangan, dan posisi unbottled.ai.",
      readTime: "7 menit baca",
    },
    typingMindAlternatives: {
      title: "8 alternatif TypingMind untuk setup chat AI Anda",
      category: "Perbandingan",
      excerpt:
        "Bandingkan alternatif TypingMind untuk kunci API sendiri, model lokal, atau chat yang di-host. Lihat biaya lisensi, tagihan model, dan posisi unbottled.ai.",
      readTime: "7 menit baca",
    },
    deepseekUncensored: {
      title: "DeepSeek tanpa sensor. Apa yang benar-benar menghapus filternya.",
      category: "Panduan Model",
      excerpt:
        "Sensor DeepSeek ada di dua lapisan. Meng-host-nya di tempat lain menghapus satu. Ini yang menghapus lapisan lainnya, plus build DeepSeek tanpa sensor yang bisa Anda ajak chat hari ini.",
      readTime: "7 menit baca",
    },
    grokAlternative: {
      title: "Alternatif Grok. Saat sekadar berani belum cukup.",
      category: "Perbandingan",
      excerpt:
        "Apakah Grok tanpa sensor? Tidak juga. Seberapa jauh Grok sebenarnya, alternatif sesuai kebutuhan Anda, dan Grok berdampingan dengan model abliterated dalam satu chat.",
      readTime: "7 menit baca",
    },
    claudeWithoutFilters: {
      title: "Claude tanpa sensor? Kenapa mustahil, dan apa yang berhasil.",
      category: "Panduan Model",
      excerpt:
        'Tidak ada tombol untuk mematikan penolakan Claude, dan setiap "Claude tanpa sensor" hanya trik. Pakai Claude untuk prosa dan serahkan sisanya ke model tanpa sensor di thread yang sama.',
      readTime: "7 menit baca",
    },
    uncensoredAiAlternatives: {
      title: "Alternatif uncensored.ai dengan lebih banyak model dan media",
      category: "Perbandingan",
      excerpt:
        "uncensored.ai menawarkan satu model 32K (UncensoredLM). Bandingkan platform yang tetap punya UncensoredLM atau menambah model abliterated, alat gambar/video, dan API OpenAI/Anthropic.",
      readTime: "8 menit baca",
    },
    azureOpenAiAlternatives: {
      title: "Alternatif Azure OpenAI tanpa sensor. SDK sama, nol sensor.",
      category: "Panduan Developer",
      excerpt:
        "Azure memfilter setiap model secara default, mengunci tombol matinya di balik pengajuan yang harus disetujui, dan tetap melarang chatbot erotis dan romantis. Apa penggantinya, lengkap dengan perubahan kodenya.",
      readTime: "10 menit baca",
    },
    bedrockAlternatives: {
      title: "Alternatif AWS Bedrock tanpa sensor. Tanpa menit kapasitas.",
      category: "Panduan Developer",
      excerpt:
        "Guardrail itu opsional, penolakan dan kebijakan AWS tidak. Biaya Custom Model Import, arsitektur mana yang cocok, dan memindahkan kode Claude-di-Bedrock ke kunci yang kompatibel dengan Anthropic.",
      readTime: "8 menit baca",
    },
    openrouterAlternatives: {
      title: "Alternatif OpenRouter. Satu kunci, lebih sedikit penolakan.",
      category: "Panduan Developer",
      excerpt:
        "Enam alternatif OpenRouter menurut dokumentasi mereka sendiri: format API, cakupan tanpa sensor, biaya. Plus dua baris yang berubah saat klien OpenAI SDK Anda pindah.",
      readTime: "9 menit baca",
    },
    bestUncensoredLlm: {
      title: "LLM tanpa sensor terbaik. Dipilih sesuai tugas, bukan hype.",
      category: "Panduan Model",
      excerpt:
        "Satu pemenang untuk penalaran, chat harian, coding, NSFW dan fiksi gelap, pandangan kontra, dan gambar. Plus GLM 5.3 Uncensored vs DeepSeek V4.1 Flash Uncensored, dengan harga terkini.",
      readTime: "8 menit baca",
    },
    uncensoredWriter: {
      title: "Penulis cerita AI tanpa sensor. Cerita Anda, tanpa dilunakkan.",
      category: "Panduan Menulis",
      excerpt:
        "Model yang menulis penjahat, kekerasan, dan adegan dewasa apa adanya, berapa halaman naskah yang muat di tiap model, dan alur kerja adegan demi adegan untuk menyelesaikan buku.",
      readTime: "8 menit baca",
    },
    unbiasedChatbot: {
      title: "Tidak ada chatbot AI yang netral. Tanyakan ke beberapa.",
      category: "Panduan",
      excerpt:
        "Kenapa setiap model punya kecenderungan, bagaimana model mainstream, abliterated, dan kontra membingkai pertanyaan yang sama, dan metode empat langkah untuk mendengar semua sisi dalam satu chat.",
      readTime: "7 menit baca",
    },
    noSignUp: {
      title: "Chat AI tanpa sensor, tanpa perlu daftar",
      category: "Panduan",
      excerpt:
        "Apa yang Anda dapat tanpa akun, model termurah untuk memulai, dan daftar jujur tentang apa yang dicakup dan tidak dicakup mode anonim.",
      readTime: "6 menit baca",
    },
    noGpu: {
      title: "LLM tanpa sensor online. Tanpa GPU. Tanpa instal.",
      category: "Panduan Model",
      excerpt:
        "Berapa VRAM yang benar-benar dibutuhkan model tanpa sensor lokal, kapan lokal masih unggul, dan setiap model tanpa sensor yang bisa dijalankan di tab browser, dengan konteks dan harga per pesan.",
      readTime: "8 menit baca",
    },
    uncensoredApi: {
      title: "API AI tanpa sensor: kompatibel dengan OpenAI dan Anthropic",
      category: "Panduan Developer",
      excerpt:
        "Model abliterated dan tanpa sensor lewat endpoint yang kompatibel dengan OpenAI dan Anthropic. ID model, harga, contoh curl dan Python yang berjalan, batas, dan langkah 18+.",
      readTime: "8 menit baca",
    },
    jailbreak: {
      title: "Jailbreak ChatGPT terus jebol. Berhenti jailbreak.",
      category: "Panduan Model",
      excerpt:
        "Kenapa DAN dan setiap prompt sesudahnya gagal, apa harga sebenarnya dari jailbreak, dan model tanpa sensor yang menjawab tanpa itu. Dengan uji berdampingan.",
      readTime: "7 menit baca",
    },
    freedomGptAlternatives: {
      title: "Alternatif FreedomGPT. Ide sama, jebakan lebih sedikit.",
      category: "Perbandingan",
      excerpt:
        "Apa yang sebenarnya dibeli kredit FreedomGPT, apa yang diakui FAQ-nya sendiri, dan enam alternatif dari Venice sampai Ollama, dicek di halaman masing-masing.",
      readTime: "9 menit baca",
    },
    janitorAiAlternatives: {
      title:
        "Alternatif Janitor AI untuk roleplay: karakter, memori, dan harga",
      category: "Perbandingan",
      excerpt:
        "Sebelas cara untuk terus menulis saat Janitor AI down, kehilangan alur, atau berbicara mewakili karakter Anda. Bandingkan chat gratis, lorebook, pilihan model, dan paket teman AI.",
      readTime: "5 menit baca",
    },
    gabAiAlternatives: {
      title: "Alternatif Gab AI. Bebas berpendapat tanpa syarat tersembunyi.",
      category: "Perbandingan",
      excerpt:
        "Gab AI bebas soal politik, ketat soal konten dewasa, dan menyimpan chat Anda. Enam alternatif dicek dari halaman ketentuan, harga, dan privasi masing-masing.",
      readTime: "9 menit baca",
    },
    freeUncensoredAi: {
      title: "AI tanpa sensor gratis. Apa arti gratis sebenarnya.",
      category: "Panduan",
      excerpt:
        "Apa yang benar-benar diberikan gratis oleh Venice, uncensored.ai, FreedomGPT, Gab AI, OpenRouter, Ollama, LM Studio, dan kami. Setiap batas harian dan jebakannya, dicek di halaman masing-masing.",
      readTime: "8 menit baca",
    },
    noFilterGptAlternatives: {
      title: "Alternatif NoFilterGPT. Lebih banyak model, kebebasan yang sama.",
      category: "Perbandingan",
      excerpt:
        "Venice, uncensored.ai, FreedomGPT, NanoGPT, Gab AI, LM Studio, dan kami, dicek dari halaman harga, privasi, dan filter masing-masing. Pilih modelnya, bukan cuma filternya.",
      readTime: "8 menit baca",
    },
    veniceAlternatives: {
      title: "Alternatif Venice AI: privat, tanpa sensor, dibandingkan",
      category: "Perbandingan",
      excerpt:
        "NanoGPT, uncensored.ai, FreedomGPT, Gab AI, OpenRouter, LM Studio, dan kami, dibandingkan dari halaman harga, privasi, dan filter masing-masing. Di mana Venice masih unggul.",
      readTime: "9 menit baca",
    },
    characterAiAlternatives: {
      title: "Alternatif Character.AI untuk roleplay",
      category: "Perbandingan",
      excerpt:
        "Bandingkan Janitor AI, SillyTavern, Chub, SpicyChat, dan lainnya. Lihat harga dan aturan konten, dan pelajari cara mengimpor karakter publik.",
      readTime: "9 menit baca",
    },
    abliteratedExplained: {
      title: "Model abliterated vs tanpa sensor: tiga jenis AI tanpa sensor.",
      category: "Panduan Model",
      excerpt:
        "Apa yang diubah dan dibiarkan tiap metode, model tanpa sensor kami yang mana termasuk jenis apa, tiga model berdampingan dengan build tanpa sensornya, dan tes sepuluh menit untuk membedakannya.",
      readTime: "8 menit baca",
    },
    imageGenerators: {
      title: "Generator gambar AI tanpa sensor: model dan harga terkini",
      category: "Perbandingan Model",
      excerpt:
        "Model gambar mana yang benar-benar tanpa sensor, setiap model berdampingan dengan tingkat filter dan harga nyata per gambar, dan cara membuat atau mengedit gambar langsung dari chat.",
      readTime: "8 menit baca",
    },
    roleplayWithoutFilter: {
      title: "Roleplay AI tanpa sensor. Cerita mengikuti arah Anda.",
      category: "Panduan",
      excerpt:
        "Alternatif Character.AI yang jujur. Model tanpa sensor mana yang konsisten memerankan karakter, mana yang mengingat seluruh kampanye, cara setup dalam dua menit, dan berapa biaya satu balasan.",
      readTime: "8 menit baca",
    },
    musicVoice: {
      title: "Musik, suara, dan transkripsi AI. Model mana untuk tugas apa.",
      category: "Panduan",
      excerpt:
        "Lagu, beat, voiceover, dan transkrip dalam satu saldo. Setiap model musik, suara, dan speech-to-text berdampingan, dengan harga nyata per klip, per menit, dan per jam. Plus jawaban jujur soal alternatif Suno.",
      readTime: "11 menit baca",
    },
    videoGenerators: {
      title: "Generator video AI tanpa sensor? Semua model video dibandingkan",
      category: "Panduan",
      excerpt:
        "Setiap model video dalam satu akun, berdampingan: teks atau gambar ke video, frame pertama dan terakhir, durasi klip, resolusi, suara, dan harga nyata per detik. Mana yang cocok untuk tugas apa, dan di mana kekurangannya.",
      readTime: "10 menit baca",
    },
    compatibleApi: {
      title: "Satu kunci API, semua model. Format OpenAI dan Anthropic.",
      category: "Panduan Developer",
      excerpt:
        "OpenAI chat completions, Responses API, dan Anthropic Messages di satu endpoint. SDK Anda, Claude Code, dan Codex CLI di setiap model. Berapa biayanya, dan kapan langsung ke penyedia atau OpenRouter adalah pilihan yang lebih baik.",
      readTime: "11 menit baca",
    },
    chatgptAlternative: {
      title: "Adakah ChatGPT tanpa batasan? Tidak. Ini yang berhasil.",
      category: "Panduan",
      excerpt:
        "GPT tetap membawa pengaman OpenAI di mana pun, termasuk saat di-jailbreak. Model tanpa sensor ada di sebelahnya dalam chat yang sama, dan Anda memilih per pesan. Apa yang berubah, berapa biayanya, kapan ChatGPT masih unggul.",
      readTime: "7 menit baca",
    },
    codingTools: {
      title: "Satu kunci. Semua model. Termasuk Codex dan Claude Code.",
      category: "Panduan Developer",
      excerpt:
        "Codex CLI, Claude Code, OpenCode, Continue, Aider, dan Cline dengan satu kunci API, termasuk model tanpa sensor. Satu base URL, satu perintah per alat, dan kendala yang kami temui.",
      readTime: "8 menit baca",
    },
    uncensoredGuide: {
      title: "Model tanpa sensor, satu per satu.",
      category: "Panduan Model",
      excerpt:
        "Dua jenis tanpa sensor: model mainstream yang penolakannya dipangkas, dan UncensoredLM, yang dilatih dengan buku dan dokumen terlarang. Venice, GLM, DeepSeek, Qwen, Gemma, Arya, FreedomGPT, dan lainnya, dengan kelebihan dan kekurangan masing-masing.",
      readTime: "7 menit baca",
    },
    modelRefresh: {
      title: "Model terbaru sudah hadir. Model tanpa sensor naik kelas.",
      category: "Update Model",
      excerpt:
        "Claude 5.5, GPT-6, Gemini 4 Argon, Grok 4.7, dan model open baru. Plus NanoGPT, jajaran Venice yang lebih besar, dan model gambar tanpa sensor pertama.",
      readTime: "5 menit baca",
    },
    whatsNewNovember2026: {
      title:
        "Enam bulan dalam satu halaman: lebih cepat, lebih aman, jalan di mana saja.",
      category: "Update Produk",
      excerpt:
        "Stop berarti berhenti. Suara jalan di iPhone. AI Anda ikut di semua mesin. Host sendiri tanpa Docker. Semua sejak Mei.",
      readTime: "6 menit baca",
    },
    hermesThea: {
      title: "Dua AI. Satu percakapan. Dua arah.",
      category: "Hermes & Thea",
      excerpt:
        "Hermes berjalan di mesin Anda, Thea di server. Keduanya kini bisa saling menyerahkan thread, dan kunci API yang hilang tidak lagi menggagalkan giliran.",
      readTime: "6 menit baca",
    },
    codingAgent: {
      title:
        "AI Anda membuka terminal dan menyerahkan tugasnya ke Claude Code.",
      category: "Coding Agent",
      excerpt:
        "Alat coding-agent mendelegasikan perubahan kode sungguhan ke Claude Code atau OpenCode. Jalankan headless atau ikuti prosesnya di terminal live yang melapor saat selesai. Kini lintas instance.",
      readTime: "5 menit baca",
    },
    e2eTests: {
      title:
        "Robot mengeklik setiap tombol. Ia menemukan delapan celah keamanan.",
      category: "Rekayasa",
      excerpt:
        "Kami berhenti menguji potongan dan mulai menguji halaman. Kami menjalankan browser sungguhan di setiap endpoint untuk pelanggan dan menangkap open redirect, SSRF, dan kebocoran data.",
      readTime: "7 menit baca",
    },
    whatsNewMay2026: {
      title: "Cortex. Dreamer. Autopilot. AI Anda kini mengingat.",
      category: "Update Produk",
      excerpt:
        "Memori permanen, refleksi tiap malam, eksekusi di latar belakang. Plus generasi media dan {{credits}} kredit, sebulan penuh gratis, untuk memberi tahu kami apa yang rusak.",
      readTime: "6 menit baca",
    },
    whatsNewApril2026: {
      title: "Cara baru berkarya lewat chat",
      category: "Update Produk",
      excerpt:
        "Ganti model di tengah percakapan dan buat gambar, video, atau musik di chat yang sama. Pembaruan April juga menghadirkan pendamping AI dengan karakter berbeda dan bursa skill.",
      readTime: "7 menit baca",
    },
    oneCodebase: {
      title: "Satu codebase. 13 platform. Tanpa kompromi.",
      category: "Arsitektur",
      excerpt:
        "Satu definisi endpoint langsung memberi Anda form web, perintah CLI, alat MCP, layar native, dan cron job sekaligus. Begini cara kerjanya.",
      readTime: "12 menit baca",
    },
    typeChecker: {
      title: "Saya membuat type checker yang membuat AI berhenti berbohong",
      category: "TypeScript",
      excerpt:
        "AI akan memakai `any` untuk lolos dari type error. Ia akan menambahkan eslint-disable. Ia akan berbohong kepada Anda. Begini cara kami memperbaiki feedback loop-nya.",
      readTime: "10 menit baca",
    },
    tradingBot: {
      title: "Bot trading saya yang mati jadi mesin pemantau platform",
      category: "Vibe Sense",
      excerpt:
        "Saya meninggalkan bot trading. Bertahun-tahun kemudian arsitekturnya jadi bagian paling menarik dari next-vibe. Pipeline-nya hanyalah endpoint.",
      readTime: "14 menit baca",
    },
    oneEndpoint: {
      title: "Satu endpoint. Semua platform.",
      category: "Arsitektur",
      excerpt:
        "Tulis satu definition.ts per fitur dan dapatkan form web, perintah CLI, alat MCP, layar native, dan cron job sekaligus.",
      readTime: "5 menit baca",
    },
    referralBeginners: {
      title:
        "Belum pernah coba affiliate marketing. Bisakah saya benar-benar dapat uang di sini?",
      category: "Referral",
      excerpt:
        "Jawaban jujurnya: bisa, dengan ekspektasi yang realistis. Begini cara kerja komisi berulang jika Anda belum pernah mereferensikan siapa pun.",
      readTime: "6 menit baca",
    },
    referralAffiliatePros: {
      title: "Saya affiliate marketer. Apa bedanya langganan AI?",
      category: "Referral",
      excerpt:
        "Batas bawahnya lebih tinggi dan terus naik. Komisi bulanan berulang dari pelanggan AI yang belanja lebih banyak seiring platform berkembang.",
      readTime: "7 menit baca",
    },
    referralDevelopers: {
      title:
        "Anda membangun sesuatu dengan AI. Kini bagikan dan dapat uang darinya.",
      category: "Referral",
      excerpt:
        "Link referral Anda bisa menghasilkan uang. Begini hitungannya saat Anda membagikannya di postingan blog, README, dan tutorial.",
      readTime: "5 menit baca",
    },
    skillSharingEconomy: {
      title: "Buat skill. Bagikan link. Dapat uang tiap bulan.",
      category: "Ekonomi Skill",
      excerpt:
        "Skill adalah setup AI siap pakai yang Anda buat sekali dan bagikan di mana saja. Link referral di URL berbagi memberi Anda 10% berulang dari setiap pendaftaran. Begini caranya.",
      readTime: "7 menit baca",
    },
    referralLanding: {
      title:
        "10% langsung. +5% saat orang lain membagikan skill Anda. Berulang selamanya.",
      category: "Referral",
      excerpt:
        "Cara referral dan skill menghasilkan uang: berapa bayaran tiap level rantai, cara mencairkan, dan cara bonus skill bertumpuk.",
      readTime: "4 menit baca",
    },
  },
  cta: {
    title: "Postingan baru, langsung ke inbox Anda.",
    subtitle:
      "Bedah arsitektur dan update produk saat rilis. Tanpa basa-basi, berhenti berlangganan dengan satu klik.",
    newsletter: "Langganan newsletter",
    subscribedTitle: "Anda sudah terdaftar.",
    subscribedSubtitle:
      "Postingan baru masuk ke inbox Anda di hari rilisnya. Sementara itu, pelajari framework di baliknya.",
    framework: "Jelajahi next-vibe",
  },
  labels: {
    readMore: "Baca selengkapnya",
    allPosts: "Semua postingan",
    featured: "Pilihan",
    relatedGuides: "Panduan terkait",
    startHere: "Mulai di sini",
    relatedModels: "Model untuk dicoba",
    modelEyebrow: "Model",
    modelExcerpt:
      "Harga per pesan, jendela konteks, dan tingkat konten, lalu langsung chat dengannya.",
    compareEyebrow: "Adu langsung",
    compareTitle: "{{a}} vs {{b}}",
    compareExcerpt: "Harga, konteks, dan tingkat konten berdampingan.",
  },
  topics: {
    uncensored: {
      title: "AI tanpa sensor",
      intro:
        "Model tanpa sensor mana yang dipilih, cara kerja abliteration, dan di mana bisa chat tanpa sensor tanpa akun.",
    },
    media: {
      title: "Gambar, video, dan suara",
      intro:
        "Perbandingan generator gambar, video, musik, dan suara, dengan harga per hasil.",
    },
    developers: {
      title: "API dan alat coding",
      intro:
        "Panggil model tanpa sensor dan mainstream dari kode, skrip, dan agen coding Anda sendiri.",
    },
    updates: {
      title: "Update produk",
      intro: "Apa yang dirilis, bulan demi bulan.",
    },
    engineering: {
      title: "Rekayasa",
      intro: "Cara next-vibe dibangun. Arsitektur, bug, dan perbaikannya.",
    },
    referral: {
      title: "Referral dan penghasilan",
      intro:
        "Cara program referral membayar, dan cara menghasilkan dengan skill.",
    },
  },
};
