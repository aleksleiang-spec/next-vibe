import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "ऑप्स सूचनाएं",
  template: {
    signup: {
      name: "नया साइनअप (ऑप्स)",
      description:
        "हर नए अकाउंट के लिए ऑप्स मेल: स्रोत, लैंडिंग पेज, साइनअप फ्लो और जोखिम संकेत।",
    },
    subscription: {
      name: "नई सदस्यता (ऑप्स)",
      description:
        "नई, लौटती, ट्रांसफर और बदली गई सदस्यताओं के लिए ऑप्स मेल, स्रोत और राजस्व के साथ।",
    },
    pack: {
      name: "क्रेडिट पैक खरीद (ऑप्स)",
      description: "हर क्रेडिट पैक बिक्री के लिए ऑप्स मेल, स्रोत और कुल राजस्व के साथ।",
    },
  },
  title: {
    signup: "नया साइनअप",
    subscriptionNew: "नई सदस्यता",
    subscriptionReturning: "लौटा हुआ सदस्य",
    subscriptionRenewal: "सदस्यता रिन्यू हुई",
    subscriptionSwitch: "प्लान नए प्रोवाइडर पर गया",
    subscriptionChange: "प्लान बदला",
    pack: "क्रेडिट पैक बिका",
  },
  subject: {
    signup: "नया साइनअप: {{flow}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionNew:
      "नई सदस्यता: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionReturning:
      "वापसी सदस्यता: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionRenewal:
      "रिन्यूअल: {{offer}} {{amount}} via {{provider}} | {{country}}",
    subscriptionSwitch:
      "ट्रांसफर: {{offer}} {{previous}} -> {{provider}} {{amount}} | {{country}}",
    subscriptionChange:
      "प्लान बदलाव: {{previous}} -> {{offer}} via {{provider}} | {{country}}",
    pack: "पैक: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
  },
  preview: "{{source}} -> {{landing}}",
  section: {
    who: "कौन",
    source: "कहां से आए",
    value: "मूल्य",
    risk: "जोखिम",
  },
  row: {
    user: "यूज़र",
    offer: "खरीदा",
    payment: "भुगतान",
    previous: "पहले",
    firstSource: "पहला संपर्क",
    landing: "लैंडिंग पेज",
    referrer: "रेफ़रर",
    lastCampaign: "आखिरी कैंपेन संपर्क",
    lastPage: "भुगतान से पहले आखिरी पेज",
    signupPath: "साइनअप",
    localeCountry: "भाषा / देश",
    device: "डिवाइस",
    timeline: "टाइमलाइन",
    purchases: "पिछली खरीदें",
    revenue: "कुल राजस्व",
    balance: "क्रेडिट बैलेंस",
    firstModel: "पहला मॉडल",
    topModel: "सबसे ज़्यादा इस्तेमाल मॉडल",
    abuse: "संकेत",
    admin: "एडमिन",
  },
  value: {
    signupAt: "साइनअप {{date}}",
    paymentVia: "{{provider}} से {{amount}}",
    none: "कोई नहीं",
    unknown: "अज्ञात",
    noLanding: {
      api: "API या स्क्रिप्ट से साइनअप, ब्राउज़र विज़िट नहीं",
      noVisit: "ब्राउज़र विज़िट दर्ज नहीं",
      noLead: "कोई लीड जुड़ा नहीं",
    },
    direct: "डायरेक्ट",
    firstVisit: "पहली विज़िट {{date}}",
    signup: "साइनअप +{{duration}}",
    payment: "भुगतान +{{duration}}",
    purchases: "इससे पहले {{count}}",
    topModel: "{{model}} ({{credits}} क्रेडिट)",
    openUser: "यूज़र खोलें",
    openBilling: "बिलिंग",
    signupVia: "{{flow}}: {{path}}",
  },
  sourceKind: {
    search: "सर्च",
    ai: "AI असिस्टेंट",
    referral: "रेफ़रल कोड",
    campaign: "कैंपेन",
    website: "वेबसाइट",
    direct: "डायरेक्ट",
  },
  abuse: {
    disposable: "डिस्पोज़ेबल ईमेल डोमेन",
    sharedNetwork: "{{count}} दूसरे अकाउंट के साथ नेटवर्क साझा",
    hosting: "होस्टिंग / VPN नेटवर्क (ASN {{asn}})",
  },
  footer: "आंतरिक ऑप्स मेल। कोई IP पता नहीं, ईमेल छिपा हुआ।",
};
