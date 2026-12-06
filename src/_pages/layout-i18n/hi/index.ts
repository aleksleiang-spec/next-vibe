import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  breadcrumbs: { home: "होम" },
  meta: {
    defaultTitle: "अनसेंसर्ड AI चैट | unbottled.ai",
    category: "AI चैट प्लेटफ़ॉर्म",
    description:
      "unbottled.ai पर {{modelCount}} मेनस्ट्रीम, ओपन और अनसेंसर्ड AI मॉडल से चैट करें। हर चैट का फ़िल्टर स्तर आप खुद चुनते हैं। शुरुआत के लिए फ़्री क्रेडिट।",
    imageAlt: "unbottled.ai: अनसेंसर्ड AI चैट प्लेटफ़ॉर्म",
    keywords:
      "अनसेंसर्ड AI, AI चैट, हिंदी में AI, फ़्री AI चैट, बिना फ़िल्टर AI, uncensored AI, GPT-4, Claude, Gemini, AI मॉडल",
  },
  structuredData: {
    app: {
      description:
        "{{providerCount}} लैब्स के {{modelCount}} मॉडल के साथ AI चैट: मेनस्ट्रीम, ओपन और अनसेंसर्ड। हर चैट में फ़िल्टर लेवल आप चुनते हैं। क्रेडिट से उतना ही भुगतान करें जितना इस्तेमाल करें। ओपन सोर्स और खुद होस्ट करने लायक।",
      freeOffer:
        "हर महीने फ़्री क्रेडिट: बिना अकाउंट {{guest}}, फ़्री अकाउंट के साथ {{signedIn}}, फ़्री अकाउंट और न्यूज़लेटर के साथ {{max}}। कोई कार्ड नहीं चाहिए।",
      yearlyName: "{{plan}} सालाना",
      yearlyDescription: "हर महीने {{subCredits}} क्रेडिट, सालाना बिलिंग",
      features: {
        models: "एक ही अकाउंट में मेनस्ट्रीम, abliterated और अनसेंसर्ड AI मॉडल",
        filter:
          "हर चैट का फ़िल्टर लेवल यूज़र चुनता है; अनसेंसर्ड मॉडल एक बार 18+ कन्फ़र्म करने के बाद",
        media: "उन्हीं क्रेडिट पर इमेज, वीडियो, म्यूज़िक, स्पीच और ट्रांसक्रिप्शन मॉडल",
        api: "OpenAI और Anthropic कम्पैटिबल API",
        openSource:
          "ओपन सोर्स (ऐप के लिए MIT, फ़्रेमवर्क कोर के लिए GPL-3.0) और सेल्फ़-होस्ट करने लायक",
        privacy: "डेटा जर्मनी में हमारे अपने सर्वर पर; इनकॉग्निटो चैट ब्राउज़र में रहती हैं",
      },
    },
    pricing: {
      name: "{{appName}} प्लान और क्रेडिट",
      description:
        "हर महीने फ़्री क्रेडिट, {{planCount}} मंथली प्लान और टॉप अप के लिए क्रेडिट पैक। {{modelCount}} चैट मॉडल और इमेज, वीडियो, म्यूज़िक, वॉइस मॉडल के लिए एक ही बैलेंस।",
    },
    organization: {
      types: {
        organization: "Organization",
        contactPoint: "ContactPoint",
      },
      contactPoint: {
        contactType: "ग्राहक सहायता",
      },
    },
  },
  constants: {
    languages: {
      it: "इतालवी",
      es: "स्पेनिश",
      sk: "स्लोवाक",
      hi: "हिंदी",
      pt: "पुर्तगाली",
      id: "इंडोनेशियाई",
      en: "अंग्रेज़ी",
      de: "जर्मन",
      pl: "पोलिश",
      fr: "फ़्रेंच",
    },
  },
};
