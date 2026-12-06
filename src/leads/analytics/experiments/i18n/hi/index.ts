import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    leads: "leads",
    analytics: "analytics",
    experiments: "experiments",
  },
  enums: {
    experiment: {
      all: "सभी प्रयोग",
      modelStarterV1: "मॉडल स्टार्टर प्रॉम्प्ट (v1)",
      pricingGuestSignupV1: "प्राइसिंग गेस्ट कार्ड (v1)",
      lowCreditPackNudgeV1: "कम बैलेंस पर पैक सुझाव (v1)",
      guestCreditWallV1: "गेस्ट क्रेडिट सीमा सहायता (v1)",
    },
    gateStatus: {
      underpowered: "अपर्याप्त सैंपल",
      instrumentationAlert: "माप चेतावनी",
      winner: "विजेता",
      retire: "बंद करें",
      keepRunning: "जारी रखें",
    },
  },
  get: {
    title: "ग्रोथ प्रयोग",
    titleShort: "प्रयोग",
    description:
      "सक्रिय ग्रोथ प्रयोगों की दैनिक और कुल रिपोर्ट: मानव एक्सपोज़र, CTA क्लिक, परिपक्व परिणाम, SRM जांच और 95% विश्वास अंतराल।",
    fields: {
      experiment: {
        label: "प्रयोग",
        description: "एक प्रयोग चुनें या दोनों एक साथ देखें।",
      },
      startedAt: {
        label: "लॉन्च समय (UTC)",
        description: "ISO-8601 UTC समय। डिफ़ॉल्ट 2026-11-28 01:19 UTC डिप्लॉय है।",
      },
    },
    response: {
      startedAt: "लॉन्च समय (UTC)",
      queriedAt: "पूछताछ समय (UTC)",
      experiments: "प्रयोग सारांश",
      daily: "दैनिक UTC विवरण",
    },
    errors: {
      unauthorized: {
        title: "अनधिकृत",
        description: "परिणाम देखने के लिए एडमिन के रूप में साइन इन करें।",
      },
      validation: {
        title: "अमान्य पैरामीटर",
        description: "मान्य प्रयोग फ़िल्टर और ISO-8601 समय दें।",
      },
      server: {
        title: "रिपोर्ट विफल",
        description: "प्रयोग रिपोर्ट की गणना नहीं हो सकी।",
      },
      unknown: {
        title: "अज्ञात त्रुटि",
        description: "डेटा लोड करते समय अनपेक्षित त्रुटि हुई।",
      },
      network: {
        title: "नेटवर्क त्रुटि",
        description: "सर्वर से संपर्क नहीं हो सका।",
      },
      forbidden: {
        title: "अनुमति नहीं",
        description: "एडमिन अनुमति आवश्यक है।",
      },
      notFound: {
        title: "कोई डेटा नहीं",
        description: "इस क्वेरी के लिए कोई डेटा नहीं मिला।",
      },
      unsavedChanges: {
        title: "बिना सहेजे बदलाव",
        description: "फ़िल्टर बदलाव लागू करें या रद्द करें।",
      },
      conflict: {
        title: "टकराव",
        description: "डेटा बदल गया है। रिपोर्ट रीफ़्रेश करें।",
      },
    },
    success: {
      title: "प्रयोग लोड हुए",
      description: "ग्रोथ प्रयोग मेट्रिक्स तैयार हैं।",
    },
  },
  widget: {
    loading: "प्रयोग मेट्रिक्स लोड हो रहे हैं...",
    empty: "{{startedAt}} से कोई एक्सपोज़र दर्ज नहीं हुआ।",
    summaryTitle: "वैरिएंट सारांश",
    dailyTitle: "दैनिक UTC विवरण",
    colExperiment: "प्रयोग",
    colArm: "वैरिएंट",
    colDay: "UTC दिन",
    colRaw: "कच्चा",
    colHuman: "मानव",
    colCrossovers: "क्रॉसओवर",
    colClicks: "CTA क्लिक",
    colMature24h: "24घं परिपक्व",
    colModelUse24h: "मॉडल उपयोग 24घं",
    colChat24h: "पहली चैट 24घं",
    colMature7d: "7दिन परिपक्व",
    colSignups7d: "साइनअप (7दिन / कुल)",
    colPaidObs: "भुगतान (कुल)",
    colPackBuyers: "पैक खरीदार (7दिन / कुल)",
    colPackNetUsd: "शुद्ध पैक USD",
    colPackRefunds: "पैक रिफंड",
    srmLabel: "SRM p={{p}}",
    liftLabel: "अंतर {{lift}} (95% CI {{low}} से {{high}})",
    noLiftYet: "अभी परिपक्व डेटा नहीं",
  },
};
