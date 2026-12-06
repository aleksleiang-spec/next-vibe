import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  groups: {
    chat: {
      title: "Model arus utama",
      body: "Akses model chat ternama dengan satu kunci.",
    },
    uncensored: {
      title: "Model tanpa sensor",
      body: "Pilih model abliterated atau yang benar-benar tanpa sensor. Tentukan sendiri batas penyaringannya.",
    },
    media: {
      title: "Gambar, video, dan suara",
      body: "Buat gambar, video, dan musik. Ubah teks jadi suara atau suara jadi teks.",
    },
    search: {
      title: "Pencarian dan web",
      body: "AI bisa mencari dan membaca halaman web.",
    },
  },
  keys: {
    OPENROUTER_API_KEY:
      "Akses ratusan model arus utama dan model terbuka dengan satu kunci.",
    VENICE_AI_API_KEY: "Model privat tanpa sensor untuk chat dan gambar.",
    NANO_GPT_API_KEY:
      "GLM, DeepSeek, dan model abliterated tanpa sensor. Bayar dengan kripto.",
    UNCENSORED_AI_API_KEY:
      "UncensoredLM dilatih dengan buku dan dokumen yang dilarang di internet arus utama.",
    OPENUNCENSORED_API_KEY:
      "Jalur tambahan untuk model abliterated, dipakai jika biayanya paling rendah.",
    REFUSELESS_API_KEY:
      "Akses langsung ke GLM, DeepSeek, dan Kimi versi abliterated.",
    GAB_AI_API_KEY: "Gab AI dan model tanpa sensor buatannya sendiri.",
    FREEDOMGPT_API_KEY: "Jajaran model tanpa sensor dari FreedomGPT.",
    OPENAI_API_KEY: "Buat gambar dengan gpt-image dan DALL-E.",
    REPLICATE_API_TOKEN: "Flux Pro, SDXL, dan model untuk membuat video.",
    FAL_AI_API_KEY: "Buat gambar dan video dengan cepat.",
    MODELSLAB_API_KEY: "Buat musik dan ubah teks menjadi video.",
    ELEVENLABS_API_KEY: "Ubah teks menjadi suara yang terdengar alami.",
    DEEPGRAM_API_KEY: "Ubah ucapan menjadi teks dengan cepat dan akurat.",
    EDEN_AI_API_KEY: "Ubah teks menjadi ucapan lewat berbagai mesin suara.",
    BRAVE_SEARCH_API_KEY:
      "Cari di web untuk mendapatkan jawaban dengan sumber.",
    KAGI_API_KEY: "Pencarian web premium tanpa iklan.",
    MOJEEK_API_KEY:
      "Indeks pencarian independen dengan pencarian aman dinonaktifkan.",
    YEP_API_KEY: "Indeks pencarian web independen dari Ahrefs.",
    SCRAPPEY_API_KEY: "Baca halaman yang memblokir scraper sederhana.",
  },
  getKey: "Dapatkan kunci",
  optional: "Opsional",
  configured: "Tersimpan",
  check: {
    checking: "Memeriksa kunci",
    valid: "Kunci bisa dipakai",
    invalid: "Kunci ditolak. Periksa dan coba lagi.",
    unknown: "Kunci tidak bisa diperiksa, tetapi sudah tersimpan.",
  },
};
