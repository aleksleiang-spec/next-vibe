import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    billing: "बिलिंग",
  },
  post: {
    title: "प्रोवाइडर लागत मिलान",
    titleShort: "प्रोवाइडर लागत",
    description:
      "उन अनुरोधों की असली OpenRouter लागत निकालता है जो अपनी लागत आने से पहले खत्म हो गए (रोके गए, फेल हुए, दोबारा भेजे गए), और बताता है कि कौन से अनुरोध क्रेडिट लेजर में दर्ज हैं। यहां से यूज़र से कोई पैसा नहीं कटता।",
    container: {
      title: "प्रोवाइडर लागत मिलान",
      description: "बाकी जनरेशन लागत देखें",
    },
    fields: {
      batchSize: {
        label: "अधिकतम अनुरोध",
        description: "एक रन में संभाले जाने वाले अनुरोधों की ऊपरी सीमा",
      },
      dryRun: {
        label: "ड्राई रन",
        description: "बाकी अनुरोध सिर्फ गिनें, न कुछ देखें, न बदलें",
      },
    },
    response: {
      claimed: "बाकी अनुरोध",
      settled: "लागत पता है",
      lookedUp: "OpenRouter पर देखे गए",
      retrying: "बाद में दोबारा",
      notFound: "कभी बिल नहीं हुए",
      failed: "जांच छोड़ी गई",
      ledgered: "लेजर में दर्ज",
      absorbedCostUsd: "लेजर से बाहर की लागत ($)",
      executionTimeMs: "रन टाइम (ms)",
    },
    success: {
      title: "लागत का मिलान हुआ",
      description: "बाकी जनरेशन लागत देख ली गई",
    },
  },
  errors: {
    failed: "प्रोवाइडर लागत मिलान फेल हुआ: {{error}}",
    server: {
      title: "मिलान में गड़बड़ी",
      description: "प्रोवाइडर लागत मिलान फेल हुआ",
    },
  },
  task: {
    name: "प्रोवाइडर लागत मिलान",
    description:
      "हर 10 मिनट: बिना लागत के खत्म हुए अनुरोधों की असली OpenRouter लागत निकालता है",
  },
};
