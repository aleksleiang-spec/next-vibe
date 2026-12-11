import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  get: {
    title: "अकाउंटिंग अवधियाँ",
    titleShort: "अवधियाँ",
    description: "महीने की क्लोज़िंग से पहले खुली और बंद अकाउंटिंग अवधियाँ देखें।",
    companyId: {
      label: "कंपनी",
      description: "जिस कंपनी की अवधियाँ देखनी हैं",
      placeholder: "कंपनी चुनें",
    },
    response: {
      periods: "अवधियाँ",
      id: "ID",
      name: "नाम",
      startDate: "शुरू",
      endDate: "खत्म",
      status: "स्टेटस",
      closedAt: "बंद हुई",
    },
    errors: {
      unauthorized: {
        title: "अनधिकृत",
        description: "लॉगिन ज़रूरी है",
      },
      validation: {
        title: "वैलिडेशन एरर",
        description: "कंपनी ID गलत है",
      },
      forbidden: {
        title: "प्रतिबंधित",
        description: "अनुमतियाँ कम हैं",
      },
      server: {
        title: "सर्वर एरर",
        description: "अवधियाँ लोड नहीं हो सकीं",
      },
      unknown: {
        title: "अज्ञात एरर",
        description: "कोई अनपेक्षित एरर हुई",
      },
      conflict: {
        title: "टकराव",
        description: "डेटा में टकराव",
      },
      network: {
        title: "नेटवर्क एरर",
        description: "सर्वर तक नहीं पहुँच सके",
      },
      notFound: {
        title: "नहीं मिला",
        description: "कोई अवधि नहीं मिली",
      },
      unsavedChanges: {
        title: "बिना सेव किए बदलाव",
        description: "आपके कुछ बदलाव सेव नहीं हुए हैं",
      },
    },
    success: {
      title: "अवधियाँ लोड हुईं",
      description: "अकाउंटिंग अवधियाँ मिल गईं",
    },
    widget: {
      back: "वापस",
      loadFailed: "लेखा अवधियां लोड नहीं हो सकीं",
      retry: "दोबारा कोशिश करें",
      loading: "अवधियाँ लोड हो रही हैं…",
      empty: "अभी कोई अकाउंटिंग अवधि नहीं है",
      emptyHint: "जर्नल एंट्री पोस्ट करने या महीना बंद करने से पहले एक अवधि खोलें।",
      emptyFiltered: "इस फ़िल्टर से कोई अवधि नहीं मिली",
      emptyFilteredHint: "सभी अवधियाँ देखने के लिए स्टेटस या कंपनी फ़िल्टर हटाएँ।",
      clearFilters: "सभी अवधियाँ दिखाएँ",
      allStatuses: "सभी",
      createButton: "अवधि बनाएँ",
    },
  },
  enums: {
    periodStatus: {
      OPEN: "खुली",
      CLOSED: "बंद",
      LOCKED: "लॉक",
    },
  },
  title: "अवधि सूची",
  description: "अकाउंटिंग अवधियों की सूची",
  category: "चार्ट ऑफ़ अकाउंट्स",
  tag: "अवधि",
};
