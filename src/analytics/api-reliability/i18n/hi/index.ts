import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "API",
  tags: {
    api: "API",
    reliability: "विश्वसनीयता",
  },

  get: {
    title: "API विश्वसनीयता",
    titleShort: "API विश्वसनीयता",
    description:
      "/v1 रिक्वेस्ट का सक्सेस रेट, लेटेंसी और फेलियर क्लास, हर मॉडल और हर API की के हिसाब से।",
    hours: "अवधि (घंटे)",
    since: "से",
    empty: "इस अवधि में कोई /v1 रिक्वेस्ट नहीं।",
    successRateHint:
      "सक्सेस रेट में क्लाइंट एरर (गलत रिक्वेस्ट, की नहीं मिली, क्रेडिट खत्म) नहीं गिने जाते।",
    totals: {
      requests: "रिक्वेस्ट",
      ok: "सफल",
      successRate: "सक्सेस रेट",
      p50Ms: "p50 कुल",
      p95Ms: "p95 कुल",
      ttftP50Ms: "p50 पहला टोकन",
      ttftP95Ms: "p95 पहला टोकन",
      latency: "p50 / p95 कुल",
      firstToken: "p50 / p95 पहला टोकन",
      credits: "बिल किए गए क्रेडिट",
    },
    sections: {
      models: "मॉडल के हिसाब से",
      keys: "API की के हिसाब से",
      errors: "क्लास के हिसाब से फेलियर",
    },
    columns: {
      model: "मॉडल",
      provider: "प्रोवाइडर",
      key: "API की",
      user: "अकाउंट",
      requests: "रिक्वेस्ट",
      successRate: "सफलता",
      p50Ms: "p50",
      p95Ms: "p95",
      ttftP50Ms: "p50 पहला टोकन",
      ttftP95Ms: "p95 पहला टोकन",
      retries: "रीट्राई",
      topErrorClass: "सबसे आम फेलियर",
      status: "स्टेटस",
      errorClass: "क्लास",
      errorCode: "कोड",
      count: "संख्या",
      credits: "क्रेडिट",
    },
    success: {
      title: "रिपोर्ट लोड हो गई",
      description: "चुनी गई अवधि के /v1 नतीजे।",
    },
  },

  cleanup: {
    title: "पुरानी /v1 नतीजा पंक्तियाँ हटाएँ",
    titleShort: "नतीजों की सफाई",
    description: "रिटेंशन अवधि से पुरानी /v1 रिक्वेस्ट नतीजा पंक्तियाँ हटाता है।",
    taskName: "/v1 नतीजों की सफाई",
    taskDescription: "रोज़ाना: रिटेंशन अवधि पार कर चुकी /v1 नतीजा पंक्तियाँ हटाता है।",
    deleted: "हटाई गई पंक्तियाँ",
    retentionDays: "रिटेंशन (दिन)",
    success: {
      title: "सफाई पूरी",
      description: "पुरानी नतीजा पंक्तियाँ हटा दी गईं।",
    },
  },

  capAlert: {
    title: "प्रोवाइडर डेली कैप अलर्ट",
    titleShort: "कैप अलर्ट",
    description:
      "जब कोई प्रोवाइडर-की अपनी डेली खर्च सीमा का 80% या 100% छू लेती है, तो ops टीम को मेल भेजता है। हर प्रोवाइडर, थ्रेशोल्ड और UTC दिन पर एक मेल।",
    taskName: "प्रोवाइडर डेली कैप अलर्ट",
    taskDescription:
      "हर 15 मिनट: हर प्रोवाइडर के आज के लेजर खर्च की तुलना उसकी प्रोवाइडर-की पर तय डेली सीमा से करता है।",
    alertsSent: "भेजे गए अलर्ट",
    providersChecked: "जाँचे गए प्रोवाइडर",
    success: {
      title: "कैप जाँच लिए गए",
      description: "प्रोवाइडर खर्च की तुलना डेली कैप से कर दी गई।",
    },
  },

  errors: {
    validation: {
      title: "गलत इनपुट",
      description: "मान जाँचें और फिर से कोशिश करें।",
    },
    network: {
      title: "नेटवर्क एरर",
      description: "रिक्वेस्ट सर्वर तक नहीं पहुँची।",
    },
    unauthorized: {
      title: "साइन इन ज़रूरी",
      description: "आगे बढ़ने के लिए एडमिन के रूप में साइन इन करें।",
    },
    forbidden: {
      title: "एक्सेस नहीं",
      description: "सिर्फ एडमिन के लिए।",
    },
    notFound: {
      title: "नहीं मिला",
      description: "कुछ नहीं मिला।",
    },
    server: {
      title: "सर्वर एरर",
      description: "नतीजों का डेटा लोड या बदला नहीं जा सका।",
    },
    unknown: {
      title: "अज्ञात एरर",
      description: "कुछ अनपेक्षित हुआ।",
    },
    unsavedChanges: {
      title: "बिना सेव किए बदलाव",
      description: "पहले अपने बदलाव सेव करें या छोड़ दें।",
    },
    conflict: {
      title: "टकराव",
      description: "इस बीच डेटा बदल गया।",
    },
  },
};
