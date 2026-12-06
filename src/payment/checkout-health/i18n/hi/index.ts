import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  post: {
    title: "चेकआउट हेल्थ",
    titleShort: "चेकआउट हेल्थ",
    description:
      "चेकआउट खुलें पर कोई पेमेंट न करे, तो hi@ और thea@ को मेल: 12 घंटे में 5 या ज़्यादा चेकआउट और एक भी पेमेंट नहीं, या 24 घंटे तक कोई पेड चेकआउट नहीं। 12 घंटे में ज़्यादा से ज़्यादा एक मेल।",
    tag: "पेमेंट",
    container: {
      title: "चेकआउट हेल्थ",
      description: "शुरू हुए और पेड चेकआउट, रिन्यूअल शामिल नहीं",
    },
    fields: {
      dryRun: {
        label: "ड्राई रन",
        description: "सिर्फ़ दिखाएँ क्या भेजा जाता, मेल नहीं",
      },
    },
    response: {
      checkoutsStarted: "शुरू हुए चेकआउट (12 घंटे)",
      checkoutsPaid: "पेड चेकआउट (12 घंटे)",
      hoursSinceLastPaid: "आख़िरी पेड चेकआउट को कितने घंटे हुए",
      alertDelivery: "अलर्ट",
    },
    errors: {
      unauthorized: {
        title: "लॉगिन नहीं",
        description: "इसे चलाने के लिए एडमिन के रूप में लॉगिन करें",
      },
      forbidden: {
        title: "अनुमति नहीं",
        description: "सिर्फ़ एडमिन यह जाँच चला सकते हैं",
      },
      server: {
        title: "सर्वर एरर",
        description: "जाँच पेमेंट नहीं पढ़ पाई",
      },
      unknown: {
        title: "अज्ञात एरर",
        description: "कुछ गड़बड़ हुई",
      },
      validation: {
        title: "गलत इनपुट",
        description: "ड्राई रन की वैल्यू जाँचें",
      },
    },
    success: {
      title: "चेकआउट जाँचे गए",
      description: "शुरू हुए और पेड चेकआउट की तुलना हुई",
    },
  },
  task: {
    name: "चेकआउट हेल्थ",
    description: "हर 30 मिनट: चेकआउट पेड होना बंद हों तो अलर्ट",
  },
};
