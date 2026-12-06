import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Generator Musik AI, Suara, dan Transkripsi | {{appName}}",
    description:
      "{{musicCount}} model musik AI, {{voiceCount}} suara text to speech, {{sttCount}} model transkripsi. Alternatif Suno dengan harga nyata per klip dan menit. Kredit gratis.",
    category: "Perbandingan Model",
    imageAlt:
      "{{appName}}: perbandingan model musik, suara, dan transkripsi AI",
    keywords:
      "generator musik AI, AI music generator, alternatif Suno, Suno alternative, generator lagu AI, generator beat AI, Lyria 3, ElevenLabs Music, Sonauto, MusicGen, text to speech AI, generator suara AI, generator suara AI kredit gratis, suara text to speech, alternatif ElevenLabs, Kokoro TTS, Gemini TTS, speech to text, transkripsi AI, Whisper, Whisper Large V3, Deepgram Nova-2, GPT-4o Mini Transcribe, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke Blog",
    category: "Perbandingan Model",
    readTime: "11 menit baca",
    title: "Lagu, beat, suara, transkrip. Satu akun.",
    subtitle:
      "{{musicCount}} model musik, {{voiceCount}} suara, {{sttCount}} model transkripsi dalam satu saldo {{appName}}. Harga nyata per klip, per menit, per jam. Plus mana yang cocok untuk tiap tugas.",
  },
  intro: {
    lead: "Satu aplikasi musik. Satu aplikasi suara. Satu aplikasi transkripsi. Tiga langganan, tiga login, tiga tumpuk kredit yang bisa hangus. Padahal Anda cuma butuh jingle, voiceover, dan transkrip.",
    p2: "{{appName}} menjalankan {{modelCount}} model audio dari {{labCount}} lab dengan satu saldo kredit. Semua angka di bawah diambil langsung dari katalog model kami: durasi, suara, kategori, harga nyata. Empat tugas, empat jawaban:",
    songs:
      "Lagu dengan vokal: Sonauto, ElevenLabs Music, Lyria 3 Pro. Klip hingga {{longestMusic}} detik.",
    beats:
      "Beat dan instrumental: MusicGen Stereo, ModelsLab Music Gen, Lyria 3.",
    voiceovers:
      "Voiceover dan bacakan teks: {{voiceCount}} suara, {{cheapVoiceMinute}} sampai {{priceyVoiceMinute}} per menit ucapan.",
    transcription:
      "Transkripsi: {{sttCount}} model, {{cheapSttHour}} sampai {{priceySttHour}} per jam audio.",
  },
  tiers: {
    mainstream: "Mainstream",
    open: "Terbuka",
    uncensored: "Tanpa sensor",
  },
  music: {
    title: "Generator musik AI: semua {{musicCount}} model",
    intro:
      "Klip termurah di atas. Harga sudah termasuk markup {{markup}}% kami. 1 kredit = {{creditValue}}.",
    colModel: "Model",
    colLength: "Durasi klip",
    colTier: "Kategori",
    colCredits: "Kredit / klip",
    colPrice: "Harga / klip",
    lengthChoice: "{{lengths}} dtk",
    lengthFixed: "{{seconds}} dtk",
    footnote:
      "Satu harga per klip, berapa pun durasi yang Anda pilih. Minta durasi yang tidak tersedia, permintaan otomatis disesuaikan ke durasi terdekat.",
    factLine: "{{credits}} kredit ({{price}}) per klip · {{length}}",
    picks: {
      songs: {
        title: "Lagu dengan vokal",
        body: "Ada penyanyi, ada hook. Jelaskan genre, suasana, suara, dan isi lagunya. Model ini dibuat untuk lagu yang dinyanyikan.",
      },
      beats: {
        title: "Beat dan instrumental",
        body: 'Musik latar, loop untuk video, beat untuk nge-rap. Tanpa vokal. Sebut genre, tempo, dan instrumen: "lo-fi hip hop, 85 bpm, dusty piano, vinyl crackle".',
      },
      short: {
        title: "Klip pendek, sting, jingle",
        body: "Intro, suara notifikasi, sting podcast. Pendek dan murah. Buat sepuluh, simpan satu.",
      },
    },
    suno: "Cari alternatif Suno? Suno dan Udio tidak ada di {{appName}}. Gantinya: {{musicCount}} model musik dalam satu saldo, mulai {{cheapMusicPrice}} per klip, tanpa langganan tambahan. Kekurangannya, terus terang: klip berhenti di {{longestMusic}} detik. Lagu penuh tiga menit tetap lebih cocok di aplikasi lagu khusus.",
    toolLink: "Buka generator musik",
  },
  voices: {
    title: "Text to speech AI: perbandingan {{voiceCount}} suara",
    intro:
      "Termurah di atas. Ditagih per karakter teks. Kolom terakhir memperkirakan satu menit ucapan sekitar {{charsPerMinute}} karakter.",
    colVoice: "Suara",
    colCharacter: "Karakter suara",
    colTier: "Kategori",
    colCredits: "Kredit / 1.000 karakter",
    colMinute: "Sekitar 1 menit ucapan",
    gender: {
      male: "Pria",
      female: "Wanita",
      neutral: "Netral",
    },
    style: {
      conversational: "santai",
      warm: "hangat",
      deep: "berat",
      expressive: "ekspresif",
      calm: "tenang",
      friendly: "ramah",
      authoritative: "berwibawa",
      clear: "jernih",
      soft: "lembut",
      steady: "mantap",
      confident: "percaya diri",
      british: "Inggris",
      lively: "hidup",
      bright: "cerah",
      upbeat: "bersemangat",
    },
    footnote:
      "Tarif sudah termasuk markup {{markup}}% kami. Menitnya hanya perkiraan: pembicara cepat dan kata panjang bisa menggesernya. Anda membayar karakter yang dikirim, bukan detik yang dihasilkan.",
    factLine:
      "{{credits}} kredit / 1.000 karakter · sekitar {{minute}} per menit · {{character}}",
    picks: {
      everyday: {
        title: "Bacakan teks sehari-hari",
        body: "Bersih, jernih, cukup murah untuk dipakai terus. {{defaultVoice}} adalah suara bawaan untuk membacakan jawaban.",
      },
      natural: {
        title: "Paling alami: voiceover untuk dipublikasikan",
        body: "Rentang emosi luas, tempo seperti manusia. Untuk narasi YouTube, iklan, sampel audiobook. Suara termahal di sini, jadi rampungkan naskah dulu dan render sekali.",
      },
      multilingual: {
        title: "Banyak bahasa, satu suara",
        body: "Suara Gemini menguasai 100+ bahasa dan mengikuti arahan penyampaian: lebih pelan, berbisik, antusias.",
      },
      expressive: {
        title: "Tokoh dan narasi",
        body: "Lebih dramatis, lebih luas jangkauannya. Dibuat untuk fiksi, karakter game, dan adegan roleplay.",
      },
      budget: {
        title: "Termurah, tanpa sensor",
        body: "Kokoro adalah model open-weight 82M. {{uncensoredVoiceCount}} suara Kokoro ada di kategori tanpa sensor kami: membaca naskah Anda apa adanya, tanpa penolakan. Ini juga suara termurah di platform.",
      },
    },
    languages:
      "Setiap suara di sini disetel untuk bahasa Inggris. Suara Gemini menangani 100+ bahasa. Sisanya bisa membaca bahasa lain, sering dengan aksen. Uji satu kalimat sebelum merender seluruh naskah.",
    toolLink: "Buka text to speech",
  },
  stt: {
    title: "Transkripsi AI: {{sttCount}} model speech to text",
    intro:
      "Termurah per menit di atas. Ditagih per detik audio. Harga sudah termasuk markup {{markup}}% kami.",
    colModel: "Model",
    colTier: "Kategori",
    colCredits: "Kredit / menit",
    colHour: "Harga / jam",
    footnote:
      "Jika penyedia melaporkan biaya aktual suatu tugas, kami menagih biaya itu plus markup. Tagihan akhir bisa sedikit berbeda dari tabel.",
    factLine: "{{credits}} kredit / menit · {{hour}} per jam",
    picks: {
      cheapest: {
        title: "Termurah: berjam-jam audio dengan biaya receh",
        body: "Whisper open-weight, 99 bahasa. Satu langganan cukup untuk sekitar {{subSttHours}} jam audio dengan tarif ini.",
      },
      accuracy: {
        title: "Akurasi nomor satu",
        body: "Lebih sedikit kata keliru, deteksi bahasa lebih baik. Untuk wawancara, kutipan, apa pun yang Anda publikasikan. {{defaultStt}} adalah bawaan untuk input suara.",
      },
      languages: {
        title: "Banyak bahasa",
        body: "Whisper mencakup 99 bahasa, Nemotron 40 lokal. Voxtral adalah model transkripsi Mistral, dibuat untuk rekaman hingga 10 menit.",
      },
      fast: {
        title: "Cepat dan tahan bising",
        body: "Latensi rendah, tetap andal di ruangan ramai. Dibuat untuk catatan suara singkat dan dikte.",
      },
    },
    toolLink: "Buka speech to text",
  },
  chat: {
    title: "Cara kerjanya di chat",
    intro:
      "Tidak perlu aplikasi terpisah. Musik, suara, dan transkripsi ada di setiap chat di {{appName}}.",
    steps: {
      song: {
        title: "Minta sebuah lagu",
        body: 'Ketik "buat intro synthwave 30 detik untuk podcast saya". AI memanggil generator musik dengan model musik skill Anda, {{defaultMusic}} kecuali Anda menggantinya. Sebut model lain di prompt untuk beralih.',
      },
      voice: {
        title: "Dengarkan jawaban apa pun",
        body: "Tekan ikon speaker di sebuah balasan dan teksnya dibacakan dengan suara skill Anda, {{defaultVoice}} secara bawaan. Atur suara berbeda untuk tiap skill.",
      },
      dictate: {
        title: "Bicara, tak perlu mengetik",
        body: "Ketuk mikrofon dan bicaralah. {{defaultStt}} mentranskripsi ucapan Anda ke kolom input, atau rekamannya langsung dikirim ke model yang memahami audio.",
      },
      transcribe: {
        title: "Transkripsi file utuh",
        body: "Rapat, wawancara, memo suara: unggah hingga {{sttMaxFiles}} file di halaman speech to text lalu pilih modelnya.",
      },
      call: {
        title: "Mode panggilan",
        body: "Tanpa tangan. Anda bicara, AI menjawab dengan suara, Anda membalas. Suara masuk, suara keluar, saldo yang sama.",
      },
    },
    toolPages:
      "Mau kendali penuh? Setiap tugas punya halamannya sendiri: pilih model atau suara, atur durasi klip, tempel naskah panjang.",
  },
  pricing: {
    title: "Biaya musik dan suara AI di sini",
    intro:
      "Tiga rumus, satu saldo. Setiap harga terdiri dari tagihan penyedia ke kami plus margin kami. 1 kredit = {{creditValue}}.",
    music:
      "Musik: harga tetap per klip. Mulai {{cheapMusicCredits}} kredit ({{cheapMusicPrice}}) di {{cheapMusicName}} hingga {{priceyMusicCredits}} kredit ({{priceyMusicPrice}}) di {{priceyMusicName}}.",
    voice:
      "Suara: per karakter. Mulai {{cheapVoiceCredits}} kredit per 1.000 karakter di {{cheapVoiceName}} hingga {{priceyVoiceCredits}} di {{priceyVoiceName}}.",
    stt: "Transkripsi: per detik audio. Mulai {{cheapSttCredits}} kredit per menit di {{cheapSttName}} hingga {{priceySttCredits}} di {{priceySttName}}.",
    failed:
      "Kredit baru terpotong setelah hasilnya ada di tangan Anda. Tugas gagal, timeout, prompt ditolak: Anda tidak membayar apa pun.",
    free: "Gratis: {{guestCredits}} kredit per bulan tanpa akun, {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter. {{freeCredits}} kredit cukup untuk {{freeClips}} klip di {{cheapMusicName}}, atau sekitar {{freeVoiceMinutes}} menit {{cheapVoiceName}}.",
    sub: "Langganan bulanan: empat ukuran, mulai {{subCredits}} kredit seharga {{subPrice}}.",
    pack: "Paket kredit: isi ulang untuk pelanggan, {{packCredits}} kredit seharga {{packPrice}}. Tidak pernah kedaluwarsa. Pembayaran yang diterima saat ini: {{payment}}.",
    link: "Lihat langganan dan paket kredit",
  },
  limits: {
    title: "Batasannya, terus terang",
    intro: "Pahami batasnya sebelum memakai satu kredit pun.",
    musicLength:
      "Klip musik paling lama {{longestMusic}} detik. Tidak ada lagu tiga menit, tidak bisa memperpanjang klip.",
    musicFlat:
      "Satu klip harganya sama di semua durasi. Klip pendek adalah cara murah untuk menguji prompt, bukan diskon.",
    noSuno:
      "Tidak ada Suno, tidak ada Udio. API mereka tidak tersedia di {{appName}}.",
    ttsLength:
      "Text to speech menerima hingga {{ttsMaxChars}} karakter per permintaan. Naskah lebih panjang: pecah jadi beberapa bagian.",
    sttFiles:
      "Transkripsi menerima hingga {{sttMaxFiles}} file per permintaan, masing-masing {{sttMaxMb}} MB.",
    noCloning:
      "Tidak ada kloning suara. Anda memilih dari suara di tabel. Anda tidak bisa mengunggah suara sendiri.",
    filters:
      "Sebagian besar model musik dan suara berjalan di balik moderasi penyedianya. Prompt bisa ditolak di sisi penyedia. Penolakan itu tidak dikenai biaya.",
    callout:
      "Sebelum dipublikasikan: periksa ketentuan penyedia soal penggunaan komersial musik dan suara hasil AI. Aturannya berbeda di tiap lab, dan bisa berubah.",
  },
  faq: {
    title: "FAQ",
    bestMusic: {
      q: "Apa generator musik AI terbaik?",
      a: "Tergantung lagunya. Lagu dengan vokal: Sonauto atau ElevenLabs Music. Lagu pendek yang rapi: Lyria 3 Pro. Beat dan loop: MusicGen Stereo. Termurah: {{cheapMusicName}} seharga {{cheapMusicPrice}} per klip. Ke-{{musicCount}} model berjalan di satu saldo {{appName}}, jadi Anda bisa ganti model tiap klip.",
    },
    suno: {
      q: "Adakah alternatif Suno yang bagus?",
      a: "Untuk lagu pendek dan beat, ada: Sonauto, ElevenLabs Music, dan Lyria 3 dari Google berjalan di sini dengan satu saldo, mulai {{cheapMusicPrice}} per klip, tanpa langganan tambahan. Untuk lagu penuh tiga menit, belum: klip di sini berhenti di {{longestMusic}} detik.",
    },
    vocals: {
      q: "Bisakah AI membuat lagu dengan vokal?",
      a: "Bisa. Minta lagu ke Sonauto, ElevenLabs Music, atau Lyria 3 Pro dan jelaskan topik, suasana, dan penyanyinya. Model instrumental seperti MusicGen Stereo membuat musik tanpa suara vokal.",
    },
    bestVoice: {
      q: "Generator suara AI mana yang paling alami?",
      a: "Untuk membacakan teks sehari-hari, suara OpenAI seperti {{defaultVoice}} terdengar bersih dan murah. Paling ekspresif: xAI Eve dan Inworld. Untuk banyak bahasa: Gemini. Untuk harga terendah dan ucapan tanpa sensor: Kokoro.",
    },
    free: {
      q: "Adakah generator suara AI dengan kredit gratis?",
      a: "Ada. {{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun gratis, {{maxCredits}} dengan newsletter. Di {{cheapVoiceName}} itu setara sekitar {{freeVoiceMinutes}} menit ucapan. Kredit yang sama juga membayar musik dan transkripsi.",
    },
    transcribeCost: {
      q: "Berapa biaya transkripsi AI?",
      a: "Mulai {{cheapSttHour}} per jam audio di {{cheapSttName}} hingga {{priceySttHour}} di {{priceySttName}}. Ditagih per detik. Tugas yang gagal tidak dikenai biaya.",
    },
    cloning: {
      q: "Bisakah saya mengkloning suara sendiri?",
      a: "Tidak. {{appName}} menyediakan {{voiceCount}} suara siap pakai. Tidak ada kloning, tidak bisa mengunggah suara sendiri.",
    },
    uncensored: {
      q: "Adakah text to speech tanpa sensor?",
      a: "Ada. {{uncensoredVoiceCount}} suara Kokoro ada di kategori tanpa sensor kami: model open-weight tanpa sensor yang membaca naskah apa adanya. Sebagian besar model musik dan suara lainnya berjalan di balik filter penyedianya.",
    },
    modelsLink: "Lihat semua model beserta spesifikasi dan harga",
    imageLink:
      "Generator gambar AI tanpa sensor: semua model dan harga per gambar",
    videoLink: "Butuh video juga? Perbandingan generator video AI",
    pricingLink: "Lihat langganan dan harga",
  },
  partners: {
    body: "Membuat musik, podcast, atau konten voiceover? Program partner {{appName}} memberi Anda bagian berulang dari setiap pembayaran yang Anda rujuk.",
    link: "Gabung program partner",
  },
  cta: {
    title: "Pilih model. Tekan play.",
    subtitle:
      "Lagu, beat, suara, dan transkrip dari satu saldo. Mulai dengan {{guestCredits}} kredit gratis, tanpa perlu akun.",
    music: "Buat musik",
    voice: "Buat suara",
    transcribe: "Transkripsi audio",
    models: "Lihat semua model",
  },
};
