import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "लीड",
    analytics: "एनालिटिक्स",
  },
  enums: {
    groupBy: {
      landingPage: "लैंडिंग पेज",
      signupPage: "साइनअप पेज",
      firstModel: "पहला मॉडल",
    },
  },
  get: {
    title: "लैंडिंग पेज",
    titleShort: "लैंडिंग पेज",
    description:
      "चुनी गई अवधि में पहले लैंडिंग पेज, साइनअप पेज या पहले मॉडल के हिसाब से साइनअप और पहली खरीद। भाषा प्रीफ़िक्स और क्वेरी हटा दी जाती है: /de-DE/story और /en-US/story दोनों /story गिने जाते हैं।",
    fields: {
      groupBy: {
        label: "इसके हिसाब से बांटें",
        description:
          "पहला लैंडिंग पेज, वह पेज जहां साइनअप हुआ, या पहले चैट मैसेज का मॉडल।",
      },
      limit: {
        label: "पंक्तियां",
        description: "कितनी पंक्तियां दिखानी हैं, साइनअप के क्रम में (डिफ़ॉल्ट 30)।",
      },
    },
    response: {
      window: "अवधि",
      groupByUsed: "किसके हिसाब से",
      limitUsed: "पंक्तियां",
      kpis: "कुल",
      rows: "पंक्तियां",
    },
    errors: {
      unauthorized: {
        title: "अनुमति नहीं",
        description: "एडमिन के रूप में लॉग इन करें।",
      },
      validation: {
        title: "गलत फ़िल्टर",
        description: "अवधि, ग्रुपिंग और पंक्तियों की संख्या जांचें।",
      },
      server: {
        title: "रिपोर्ट नहीं बनी",
        description: "लैंडिंग पेज रिपोर्ट की गणना नहीं हो सकी।",
      },
      unknown: {
        title: "अज्ञात त्रुटि",
        description: "कुछ गलत हो गया।",
      },
      network: {
        title: "नेटवर्क त्रुटि",
        description: "सर्वर तक पहुंच नहीं।",
      },
      forbidden: {
        title: "पहुंच नहीं",
        description: "सिर्फ़ एडमिन के लिए।",
      },
      notFound: {
        title: "नहीं मिला",
        description: "रिपोर्ट के लिए कोई डेटा नहीं।",
      },
      unsavedChanges: {
        title: "बदलाव लागू नहीं",
        description: "फ़िल्टर बदलाव लागू करें या हटाएं।",
      },
      conflict: {
        title: "टकराव",
        description: "डेटा बदल गया है। दोबारा लोड करें।",
      },
    },
    success: {
      title: "रिपोर्ट तैयार",
      description: "लैंडिंग पेज रिपोर्ट लोड हो गई।",
    },
  },
  widget: {
    loading: "हर पेज के साइनअप गिने जा रहे हैं...",
    subtitle:
      "कौन सा पेज वे अकाउंट लाया जो साइनअप करते हैं और भुगतान करते हैं। हर पेज की एक पंक्ति, सभी भाषाएं मिलाकर।",
    dimension: {
      landingPage: "लैंडिंग पेज",
      signupPage: "साइनअप पेज",
      firstModel: "पहला मॉडल",
    },
    none: {
      landingPage: "कोई लैंडिंग पेज दर्ज नहीं",
      signupPage: "कोई साइनअप पेज दर्ज नहीं",
      firstModel: "कोई मॉडल दर्ज नहीं",
    },
    signups: "साइनअप",
    signupsHint: "इस अवधि में बने अकाउंट",
    paidSignups: "भुगतान वाले साइनअप",
    paidSignupsHint: "इस अवधि के साइनअप जिन्होंने अब तक भुगतान किया",
    firstPurchases: "पहली खरीद",
    firstPurchasesHint: "इस अवधि में पहला भुगतान, साइनअप की तारीख कोई भी हो",
    payRate: "भुगतान दर",
    coverage: "एट्रिब्यूटेड",
    coverageHint: "दर्ज पेज वाले साइनअप",
    coverageModelHint: "दर्ज पहले मॉडल वाले साइनअप। 05-12-2026 से दर्ज।",
    tableTitle: "{{dimension}} के हिसाब से टॉप {{count}}",
    tableSubtitle:
      "साइनअप के क्रम में। भुगतान दर = भुगतान वाले साइनअप / उसी पंक्ति के साइनअप।",
    empty: "इस अवधि में कोई साइनअप या पहली खरीद नहीं।",
  },
};
