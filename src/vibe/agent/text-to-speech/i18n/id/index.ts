// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../models/i18n/id";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Agen",
  tags: {
    speech: "Ucapan",
    tts: "Teks ke suara",
    ai: "AI",
  },

  post: {
    title: "Ubah teks jadi suara",
    titleShort: "Ubah teks jadi suara",
    dynamicTitle: "Bacakan: {{text}}",
    description:
      "Ubah teks menjadi suara. Lewati voiceId untuk memakai suara yang sudah diatur. Lihat ID suara dan tarif per karakter di alat models (modelType=audio). Hasilnya dikembalikan sebagai audioUrl.",
    form: {
      title: "Konversi teks ke suara",
      description: "Masukkan teks yang ingin dibacakan",
    },
    text: {
      label: "Teks",
      description: "Teks yang akan dibacakan (maksimal 5000 karakter)",
      placeholder: "Tulis teks yang ingin dibacakan...",
    },
    language: {
      label: "Bahasa ucapan",
      description:
        "Pilih bahasa dan aksen suara, lalu masukkan teks dalam bahasa tersebut.",
      defaultOption: "Ikuti bahasa antarmuka",
    },
    voice: {
      label: "Suara",
      description:
        "ID model suara. Gunakan alat models (modelType=audio) untuk melihat pilihan suara dan ID-nya.",
    },
    customVoice: {
      label: "Suara Anda",
      description:
        "ID salah satu suara kloning Anda (alat voices). Jika diisi, menggantikan voiceId dan teks dibacakan dengan suara itu.",
      group: "Suara kloning Anda",
      cloned: "Suara kloning",
    },
    download: "Unduh",
    response: {
      title: "Hasil audio",
      description: "Audio pembacaan teks",
      success: "Berhasil",
      audioUrl: "URL audio",
      creditCost: "Kredit terpakai",
      clonedVoiceId: "Suara kloning yang dipakai",
    },
    submitButton: {
      label: "Bacakan teks",
      loadingText: "Membuat audio...",
    },
    errors: {
      validation_failed: {
        title: "Kesalahan validasi",
        description: "Teks atau parameter tidak valid",
      },
      network_error: {
        title: "Kesalahan jaringan",
        description: "Gagal terhubung ke server",
      },
      unauthorized: {
        title: "Perlu masuk",
        description: "Masuk untuk mengubah teks menjadi suara",
      },
      forbidden: {
        title: "Akses ditolak",
        description:
          "Anda tidak memiliki izin untuk mengubah teks menjadi suara",
      },
      not_found: {
        title: "Tidak ditemukan",
        description: "Sumber daya yang diminta tidak ditemukan",
      },
      server_error: {
        title: "Kesalahan server",
        description: "Terjadi kesalahan saat mengubah teks menjadi suara",
      },
      unknown_error: {
        title: "Kesalahan tak dikenal",
        description: "Terjadi kesalahan yang tidak terduga",
      },
      unsaved_changes: {
        title: "Perubahan belum disimpan",
        description: "Ada perubahan yang belum disimpan",
      },
      conflict: {
        title: "Konflik",
        description: "Terjadi konflik",
      },
      noTtsProviderConfigured:
        "Penyedia teks ke suara belum diatur. Tambahkan OPENAI_API_KEY, EDEN_AI_API_KEY, atau ELEVENLABS_API_KEY, atau hubungkan penyedia inferensi sistem.",
      notConfigured:
        "Kunci API {{label}} belum diatur. Tambahkan {{envKey}}=<your-key> ke file .env. Dapatkan kuncinya di {{url}}",
      conversionFailed: "Gagal membuat suara: {{error}}",
      unsupportedLanguage:
        "Suara yang sudah diatur belum mendukung bahasa ini.",
      providerUnavailable:
        "Penyedia suara sedang tidak tersedia. Kredit Anda tetap utuh. Coba lagi sebentar lagi atau pilih suara lain.",
      noText: "Belum ada teks",
      noAudioUrl: "Penyedia tidak mengirim URL audio",
      audioFetchFailed: "Gagal membuat file audio. Coba lagi",
      providerError: "Kesalahan penyedia: {{error}}",
      internalError: "Kesalahan internal server",
      unsupportedProvider:
        "Penyedia TTS untuk suara ini tidak didukung: {{voiceId}}",
      creditsFailed: "Gagal memotong kredit: {{error}}",
      balanceCheckFailed: "Gagal memeriksa saldo kredit. Coba lagi",
      insufficientCredits:
        "Kredit tidak cukup untuk konversi ini. Saldo {{balance}}, perlu minimal {{minimum}}. Isi ulang kredit untuk melanjutkan",
    },
    success: {
      title: "Berhasil",
      description: "Teks berhasil diubah menjadi suara",
      conversionComplete: "Audio berhasil dibuat",
    },
  },
  languages: {
    en: "Inggris",
    de: "Jerman",
    pl: "Polandia",
    es: "Spanyol",
    sk: "Slowakia",
    hi: "Hindi",
    pt: "Portugis",
    id: "Bahasa Indonesia",
    fr: "Prancis",
    it: "Italia",
  },
  models: {
    descriptions: {
      qwen3Ryan:
        "Ryan bisa membacakan teks dalam 10 bahasa, termasuk bahasa Jerman, dengan model suara terbuka Qwen3.",
      orpheusTara:
        "Tara membaca teks bahasa Inggris dengan tempo dan intonasi ekspresif.",
      openaiAlloy:
        "OpenAI Alloy. Suara seimbang dan netral untuk konten profesional.",
      openaiNova:
        "OpenAI Nova. Suara hangat dan ramah untuk aplikasi percakapan.",
      openaiOnyx: "OpenAI Onyx. Suara rendah dan tegas untuk konten formal.",
      openaiEcho:
        "OpenAI Echo. Suara jelas dengan pelafalan tegas dan ritme alami.",
      openaiShimmer:
        "OpenAI Shimmer. Suara ekspresif dengan intonasi yang bervariasi.",
      openaiFable: "OpenAI Fable. Suara ekspresif untuk bercerita.",
      elevenlabsRachel:
        "ElevenLabs Rachel. Suara wanita yang alami dengan beragam ekspresi emosi.",
      elevenlabsJosh:
        "ElevenLabs Josh. Suara pria yang alami dengan nada percakapan.",
      elevenlabsBella:
        "ElevenLabs Bella. Suara wanita yang hangat dengan pembawaan lembut.",
      elevenlabsAdam:
        "ElevenLabs Adam. Suara pria bernada profesional untuk membuat konten.",
      elevenlabsRachelTurbo:
        "ElevenLabs Rachel Turbo. Suara yang sama di v4 Turbo. Setengah harga, respons nyaris seketika.",
      elevenlabsJoshTurbo:
        "ElevenLabs Josh Turbo. Suara yang sama di v4 Turbo. Setengah harga, respons nyaris seketika.",
      elevenlabsBellaTurbo:
        "ElevenLabs Bella Turbo. Suara yang sama di v4 Turbo. Setengah harga, respons nyaris seketika.",
      elevenlabsAdamTurbo:
        "ElevenLabs Adam Turbo. Suara yang sama di v4 Turbo. Setengah harga, respons nyaris seketika.",
      kokoroBella:
        "Kokoro Bella. Model 82M dengan bobot terbuka dan suara wanita Amerika yang hangat. Tanpa sensor.",
      kokoroSarah:
        "Kokoro Sarah. Model 82M dengan bobot terbuka dan suara wanita Amerika yang jelas. Tanpa sensor.",
      kokoroNicole:
        "Kokoro Nicole. Model 82M dengan bobot terbuka dan suara wanita yang lembut dan tenang. Tanpa sensor.",
      kokoroAdam:
        "Kokoro Adam. Model 82M dengan bobot terbuka dan suara pria Amerika dengan tempo stabil. Tanpa sensor.",
      kokoroMichael:
        "Kokoro Michael. Model 82M dengan bobot terbuka dan suara pria Amerika yang terdengar percaya diri. Tanpa sensor.",
      kokoroEmma:
        "Kokoro Emma. Model 82M dengan bobot terbuka dan suara wanita beraksen Britania. Tanpa sensor.",
      kokoroGeorge:
        "Kokoro George. Model 82M dengan bobot terbuka dan suara pria beraksen Britania. Tanpa sensor.",
      voxtralPaul:
        "Bacakan teks bahasa Inggris dengan suara netral Paul lewat Voxtral Mini.",
      pollyInes: "Suara alami dalam bahasa Portugis Eropa dari Amazon Polly.",
      pollyCamila:
        "Suara alami dalam bahasa Portugis Brasil dari Amazon Polly.",
      inworldMaite:
        "Suara bahasa Portugis Brasil untuk narasi dan percakapan sehari-hari.",
      inworldAshley:
        "Inworld Ashley. Suara wanita dengan pembawaan ceria, cepat dihasilkan, dan berbiaya rendah.",
      inworldCraig:
        "Inworld Craig. Suara pria beraksen Britania yang cepat dihasilkan dengan biaya rendah.",
      xaiEve:
        "xAI Eve. Suara wanita ekspresif dengan pengaturan emosi langsung dalam teks.",
      geminiZephyr:
        "Gemini Zephyr. Suara wanita yang cerah. Mendukung lebih dari 100 bahasa dan petunjuk cara membacakan teks.",
      geminiPuck:
        "Gemini Puck. Suara pria yang riang. Mendukung lebih dari 100 bahasa dan petunjuk cara membacakan teks.",
      elevenlabsV4Voice:
        "Suara ElevenLabs v4. Kualitas studio dengan napas alami dan emosi nyata dalam lebih dari 70 bahasa.",
      elevenlabsV4TurboVoice:
        "Suara ElevenLabs v4 Turbo. Sealami v4, merespons lebih cepat, dan harganya separuh.",
      elevenlabsV3Voice:
        "Suara ElevenLabs v3 untuk membacakan cerita. Tag audio seperti [whispers], [sighs], atau [laughs] mengatur emosi dalam lebih dari 70 bahasa.",
      minimaxSpeechVoice:
        "Suara karakter MiniMax Speech 2.8 HD. Pembawaan ekspresif untuk narasi, buku audio, dan roleplay.",
      maiVoice:
        "Suara penutur asli Microsoft MAI-Voice 2.1. Kualitas studio, stabil di teks panjang, membaca dalam bahasanya sendiri.",
      geminiVoice:
        "Suara Gemini. Membaca lebih dari 100 bahasa dan mengikuti petunjuk cara membaca.",
      openaiMiniVoice:
        "Suara OpenAI GPT-4o mini TTS. Nada alami, banyak bahasa, harga per karakter rendah.",
      kokoroVoice:
        "Suara Kokoro. Model terbuka 82M dengan harga per karakter terendah. Tanpa sensor.",
      xaiVoice:
        "Suara xAI. Ucapan ekspresif dalam lebih dari 20 bahasa, emosi diatur lewat tag di dalam teks.",
      orpheusVoice:
        "Suara Orpheus. Model terbuka 3B dengan tempo bahasa Inggris yang alami serta efek seperti tawa dan desahan.",
      qwen3Voice:
        "Suara Qwen3 TTS. Model terbuka yang membaca 10 bahasa, termasuk bahasa Inggris dan Jerman.",
      deepgramAuraVoice:
        "Suara Deepgram Aura-2. Jernih dan cepat merespons, dibuat untuk percakapan real-time. Membaca dalam bahasanya sendiri.",
      inworldMaxVoice:
        "Suara Inworld TTS 1.5 Max. Model terbaik Inworld: alami dan ekspresif, dalam bahasa suara itu sendiri.",
      voxtralVoice:
        "Suara Mistral Voxtral dengan satu suasana hati tetap, tertulis di namanya. Netral untuk teks panjang, sisanya untuk adegan dan dialog.",
    },
    names: modelTranslations.names,
  },
};

export default translations;
