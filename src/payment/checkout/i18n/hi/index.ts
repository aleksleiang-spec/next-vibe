import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  guardianConsent:
    "अगर आपकी उम्र 18 साल से कम है, तो खरीदारी या सदस्यता के लिए माता-पिता या कानूनी अभिभावक की सहमति चाहिए।",
  title: "सब्सक्रिप्शन चेकआउट बनाएँ",
  titleShort: "चेकआउट",
  description: "सब्सक्रिप्शन के लिए Stripe चेकआउट सेशन बनाएँ",
  category: "सब्सक्रिप्शन",

  tags: {
    subscription: "सब्सक्रिप्शन",
    checkout: "चेकआउट",
    stripe: "stripe",
  },

  form: {
    title: "चेकआउट कॉन्फ़िगरेशन",
    description: "चेकआउट सेशन के पैरामीटर सेट करें",
    fields: {
      planId: {
        label: "सब्सक्रिप्शन प्लान",
        description: "सब्सक्रिप्शन प्लान चुनें",
        placeholder: "प्लान चुनें",
      },
      billingInterval: {
        label: "बिलिंग अवधि",
        description: "बिलिंग की आवृत्ति चुनें",
        placeholder: "बिलिंग अवधि चुनें",
      },
      provider: {
        label: "पेमेंट प्रोवाइडर",
        description: "चुनें कि आप कैसे पेमेंट करना चाहते हैं",
        placeholder: "पेमेंट प्रोवाइडर चुनें",
      },
      metadata: {
        label: "मेटाडेटा",
        description: "चेकआउट सेशन के लिए अतिरिक्त मेटाडेटा",
        placeholder: "मेटाडेटा JSON में लिखें",
      },
    },
  },

  response: {
    success: "चेकआउट सेशन बन गया",
    sessionId: "Stripe सेशन ID",
    checkoutUrl: "चेकआउट URL",
    message: "स्टेटस मैसेज",
  },

  errors: {
    validation: {
      title: "वैलिडेशन एरर",
      description: "रिक्वेस्ट के पैरामीटर ग़लत हैं",
    },
    network: {
      title: "नेटवर्क एरर",
      description: "नेटवर्क कनेक्शन एरर",
    },
    unauthorized: {
      title: "अनधिकृत",
      description: "ऑथेंटिकेशन ज़रूरी है",
    },
    forbidden: {
      title: "प्रतिबंधित",
      description: "एक्सेस प्रतिबंधित है",
    },
    notFound: {
      title: "नहीं मिला",
      description: "रिसोर्स नहीं मिला",
    },
    serverError: {
      title: "सर्वर एरर",
      description: "सर्वर में आंतरिक एरर हुआ",
    },
    unknown: {
      title: "अज्ञात एरर",
      description: "कोई अज्ञात एरर हुआ",
    },
    unsavedChanges: {
      title: "बिना सेव किए बदलाव",
      description: "आपके बदलाव सेव नहीं हुए हैं",
    },
    conflict: {
      title: "टकराव",
      description: "डेटा में टकराव हुआ",
    },
  },

  success: {
    title: "सफल",
    description: "चेकआउट सेशन बन गया",
  },

  post: {
    title: "चेकआउट सेशन बनाएँ",
    description: "नया सब्सक्रिप्शन चेकआउट सेशन बनाएँ",
    form: {
      title: "चेकआउट सेशन की कॉन्फ़िगरेशन",
      description: "चेकआउट सेशन के पैरामीटर सेट करें",
    },
    response: {
      title: "चेकआउट रिस्पॉन्स",
      description: "चेकआउट सेशन का रिस्पॉन्स डेटा",
    },
    errors: {
      alreadySubscribed: {
        detail: "आपके पास पहले से एक एक्टिव सब्सक्रिप्शन है (यूज़र {{userId}})",
        title: "पहले से सब्सक्राइब्ड",
        description: "आपके पास पहले से एक एक्टिव सब्सक्रिप्शन है",
      },
      validation: {
        title: "वैलिडेशन एरर",
        description: "चेकआउट के पैरामीटर ग़लत हैं",
        reason: {
          yearlyNotAvailable:
            "सालाना बिलिंग सिर्फ़ {{plan}} प्लान के लिए उपलब्ध है। मासिक चुनें।",
        },
      },
      network: {
        title: "नेटवर्क एरर",
        description: "नेटवर्क कनेक्शन एरर",
      },
      unauthorized: {
        title: "अनधिकृत",
        description: "ऑथेंटिकेशन ज़रूरी है",
      },
      forbidden: {
        title: "प्रतिबंधित",
        description: "एक्सेस प्रतिबंधित है",
      },
      notFound: {
        detail: "यूज़र {{userId}} के लिए कोई अकाउंट नहीं मिला",
        title: "नहीं मिला",
        description: "चेकआउट सेशन नहीं मिला",
      },
      server: {
        detail: "चेकआउट शुरू नहीं हो सका: {{error}}",
        title: "सर्वर एरर",
        description: "सर्वर में आंतरिक एरर हुआ",
      },
      unknown: {
        title: "अज्ञात एरर",
        description: "कोई अज्ञात एरर हुआ",
      },
      unsavedChanges: {
        title: "बिना सेव किए बदलाव",
        description: "आपके बदलाव सेव नहीं हुए हैं",
      },
      conflict: {
        title: "टकराव",
        description: "डेटा में टकराव हुआ",
      },
    },
    success: {
      title: "सफल",
      description: "चेकआउट सेशन बन गया",
    },
  },

  error: "चेकआउट के दौरान एरर हुआ",
  errorDetail: "चेकआउट विफल रहा: {{error}}",

  plans: {
    starter: {
      title: "Starter",
    },
    plus: {
      title: "Plus",
    },
    pro: {
      title: "Pro",
    },
    ultra: {
      title: "Ultra",
    },
  },

  enums: {
    paymentProvider: {
      stripe: "Stripe",
      nowpayments: "NowPayments",
      whop: "Whop",
    },
  },

  billing: {
    monthly: "मासिक",
    yearly: "सालाना",
  },
  availability: {
    whopCardLabel: "कार्ड",
    whopCardDescription: "Visa, Mastercard और भी कई। Whop से सुरक्षित चेकआउट।",
    cardPaused: "कार्ड पेमेंट अभी कुछ समय के लिए बंद है। क्रिप्टो से तुरंत पेमेंट करें।",
    cardPausedError:
      "कार्ड पेमेंट अभी कुछ समय के लिए बंद है। खरीदारी पूरी करने के लिए क्रिप्टो चुनें।",
    nowpaymentsCardLabel: "कार्ड या क्रिप्टो (NOWPayments)",
    nowpaymentsCardDescription:
      "Visa, Mastercard, Apple Pay, Google Pay या Bitcoin, Ethereum और दूसरे",
    cryptoAmountBelowMinimum:
      "यह राशि क्रिप्टो की न्यूनतम सीमा से कम है। एक पैक और जोड़ें या बड़ा प्लान चुनें।",
    providerFailedError:
      "कार्ड पेमेंट अभी जवाब नहीं दे रहा। एक मिनट बाद फिर कोशिश करें या क्रिप्टो से पे करें।",
  },
  retry: {
    failedTitle: "आपका पेमेंट नहीं हो पाया",
    pendingTitle: "आपका चेकआउट पूरा नहीं हुआ",
    nothingCharged: "कोई पैसा नहीं कटा।",
    pendingBody: "जहां छोड़ा था वहीं से जारी रखें, या किसी और तरीके से पे करें।",
    reason: {
      funds: "आपका बैंक कह रहा है कि कार्ड में पर्याप्त बैलेंस नहीं है।",
      bankDeclined: "आपके बैंक ने पेमेंट रिजेक्ट कर दिया।",
      notAllowed:
        "आपका कार्ड इस तरह की खरीदारी रोकता है। ऑनलाइन या इंटरनेशनल पेमेंट अक्सर बैंक ऐप में बंद रहते हैं।",
      security:
        "आपके बैंक ने सुरक्षा जांच के लिए इसे रोक दिया। बैंक ऐप में इसे अप्रूव करें या दूसरा कार्ड इस्तेमाल करें।",
      cardDetails:
        "कार्ड की जानकारी स्वीकार नहीं हुई। नंबर, एक्सपायरी डेट और CVC जांचें।",
      other: "पेमेंट रिजेक्ट हो गया।",
    },
    retryCard: "कार्ड से फिर कोशिश करें",
    retryCardHint: "उसी पेज पर दूसरा कार्ड भी चलता है।",
    payCrypto: "क्रिप्टो से पे करें",
    payCryptoHint: "Bitcoin, USDT, Ethereum और 100+ कॉइन। बीच में कोई बैंक नहीं।",
    localMethods:
      "कार्ड बार-बार फेल हो रहा है? जहां Whop सपोर्ट करता है, वहां वही पेज पैक के लिए M-Pesa, UPI, PIX या GCash जैसे लोकल तरीके भी देता है।",
    planMethods:
      "प्लान हर पीरियड रिन्यू होते हैं, इसलिए इनके लिए कार्ड या क्रिप्टो चाहिए।",
    seePlans: "प्लान देखें",
    seePacks: "क्रेडिट खरीदें",
    dismiss: "अभी नहीं",
    opening: "चेकआउट खुल रहा है",
  },
};
