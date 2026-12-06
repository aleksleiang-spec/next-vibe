import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "चैट",
  tags: {
    export: "एक्सपोर्ट",
  },
  get: {
    title: "थ्रेड एक्सपोर्ट करें",
    titleShort: "एक्सपोर्ट",
    description:
      "किसी थ्रेड को JSON में डाउनलोड करें (हर मैसेज, हर टूल कॉल और उसका नतीजा, मॉडल और समय) और पढ़ने लायक Markdown ट्रांसक्रिप्ट के रूप में भी। की और पासवर्ड जैसी गोपनीय जानकारी हटा दी जाती है।",
    threadId: {
      label: "थ्रेड",
      description: "जिस थ्रेड को एक्सपोर्ट करना है",
    },
    rootFolderId: {
      label: "फ़ोल्डर",
      description:
        "थ्रेड का मुख्य फ़ोल्डर। इनकॉग्निटो थ्रेड इसी ब्राउज़र से एक्सपोर्ट होते हैं।",
    },
    response: {
      title: "टाइटल",
      messageCount: "मैसेज",
      json: "JSON एक्सपोर्ट",
      jsonFilename: "JSON फ़ाइल का नाम",
      markdown: "Markdown ट्रांसक्रिप्ट",
      markdownFilename: "Markdown फ़ाइल का नाम",
    },
    errors: {
      validation: {
        title: "अमान्य रिक्वेस्ट",
        description: "थ्रेड ID जाँचें और फिर से कोशिश करें",
      },
      unauthorized: {
        title: "साइन इन ज़रूरी है",
        description: "यह थ्रेड एक्सपोर्ट करने के लिए साइन इन करें",
      },
      forbidden: {
        title: "एक्सेस नहीं है",
        description: "आप सिर्फ़ वही थ्रेड एक्सपोर्ट कर सकते हैं जिन्हें आप पढ़ सकते हैं",
      },
      notFound: {
        title: "थ्रेड नहीं मिला",
        description: "यह थ्रेड डिलीट हो चुका है या कभी था ही नहीं",
      },
      network: {
        title: "नेटवर्क एरर",
        description: "एक्सपोर्ट सर्वर तक नहीं पहुँच पाया",
      },
      server: {
        title: "एक्सपोर्ट नहीं हुआ",
        description: "थ्रेड एक्सपोर्ट नहीं हो सका। फिर से कोशिश करें।",
      },
      unknown: {
        title: "अनपेक्षित एरर",
        description: "एक्सपोर्ट अचानक रुक गया। फिर से कोशिश करें।",
      },
      unsavedChanges: {
        title: "बदलाव सेव नहीं हुए",
        description: "पहले अपने बदलाव सेव करें या हटा दें",
      },
      conflict: {
        title: "टकराव",
        description: "एक्सपोर्ट के दौरान थ्रेड बदल गया। फिर से कोशिश करें।",
      },
    },
    success: {
      title: "एक्सपोर्ट तैयार है",
      description: "आपका थ्रेड डाउनलोड के लिए तैयार है",
    },
  },
  markdown: {
    untitled: "बिना टाइटल का थ्रेड",
    threadId: "थ्रेड ID",
    folder: "फ़ोल्डर",
    created: "बनाया गया",
    updated: "आख़िरी एक्टिविटी",
    exported: "एक्सपोर्ट किया गया",
    messages: "मैसेज",
    model: "मॉडल",
    toolCall: "टूल कॉल",
    arguments: "इनपुट",
    result: "नतीजा",
    error: "एरर",
    roles: {
      user: "आप",
      assistant: "असिस्टेंट",
      system: "सिस्टम",
      tool: "टूल",
      error: "एरर",
    },
    folders: {
      private: "प्राइवेट",
      shared: "शेयर किया गया",
      public: "पब्लिक",
      incognito: "इनकॉग्निटो",
      background: "बैकग्राउंड",
      remote: "रिमोट",
    },
  },
  widget: {
    intro:
      "JSON में सब कुछ है, टूल कॉल और समय भी। Markdown बिल्कुल चैट की तरह पढ़ा जाता है।",
    downloadJson: "JSON डाउनलोड करें",
    downloadMarkdown: "Markdown डाउनलोड करें",
    messageCount: "{{count}} मैसेज",
  },
  menu: {
    export: "एक्सपोर्ट",
    exportJson: "JSON (पूरा डेटा)",
    exportMarkdown: "Markdown (पढ़ने लायक)",
    sendToSupport: "सपोर्ट को भेजें",
  },
  support: {
    dialogTitle: "यह थ्रेड सपोर्ट को भेजें",
    dialogDescription:
      '"{{title}}" अटैच है। बताइए क्या गड़बड़ हुई, या ऐसे ही भेज दीजिए।',
    preparing: "थ्रेड अटैच हो रहा है...",
  },
};
