import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    credits: "क्रेडिट",
    admin: "एडमिन",
  },
  enums: {
    revokeReason: {
      fraudRefund: "धोखाधड़ी वाली खरीद का रिफ़ंड",
      chargeback: "चार्जबैक",
      duplicateGrant: "दो बार दिए गए क्रेडिट",
      correction: "सुधार",
    },
  },
  post: {
    title: "क्रेडिट वापस लें",
    titleShort: "क्रेडिट वापस लें",
    description:
      "किसी अकाउंट से क्रेडिट वापस लें: एक पैक में बचे सारे क्रेडिट, या एक तय रकम जो सबसे नए पैक से पहले कटती है। बैलेंस कभी 0 से नीचे नहीं जाता। हर वापसी लेजर और ऑडिट लॉग में दर्ज होती है।",
    fields: {
      userId: {
        label: "अकाउंट ID",
        description: "जिस अकाउंट से क्रेडिट वापस लेने हैं",
        placeholder: "123e4567-e89b-12d3-a456-426614174000",
      },
      packId: {
        label: "पैक ID",
        description:
          "इस पैक में बचा सब कुछ वापस लेता है। रकम वापस लेनी हो तो इसे खाली छोड़ें।",
        placeholder: "4f00f796-dcdd-40ce-a8da-623322c78696",
      },
      amount: {
        label: "रकम",
        description:
          "कितने क्रेडिट वापस लेने हैं, सबसे नए पैक से शुरू करके। पैक ID देने पर इसे खाली छोड़ें।",
        placeholder: "500",
      },
      reason: {
        label: "वजह",
        description: "लेजर एंट्री और ऑडिट लॉग में सेव होती है",
      },
      note: {
        label: "नोट",
        description: "ऑडिट के लिए अतिरिक्त जानकारी, जैसे रिफ़ंड या टिकट ID (वैकल्पिक)",
        placeholder: "Whop रिफ़ंड r_123",
      },
    },
    response: {
      revokedCredits: "वापस लिए गए",
      requestedCredits: "मांगे गए",
      unrecoveredCredits: "पहले ही खर्च",
      balanceAfter: "बाद का बैलेंस",
      packs: "खाली किए गए पैक",
      packId: "पैक",
      revoked: "वापस लिए गए",
      remaining: "पैक में बचे",
      message: "नतीजा",
    },
    widget: {
      hint: "पैक ID देने पर वही पैक खाली होता है, रकम देने पर सबसे नए पैक से पहले कटौती होती है। रेफ़रल कमाई तभी छुई जाती है जब आप उसका पैक चुनें।",
      submit: "क्रेडिट वापस लें",
      back: "वापस",
      done: "{{requested}} में से {{revoked}} क्रेडिट वापस लिए गए। अब बैलेंस {{balance}} है।",
      partial:
        "{{unrecovered}} क्रेडिट पहले ही खर्च हो चुके थे, इसलिए वापस नहीं लिए जा सके।",
      nothing: "वापस लेने को कुछ नहीं: पैक पहले से खाली हैं।",
    },
  },
  errors: {
    validation: {
      title: "गलत इनपुट",
      description: "अकाउंट ID, पैक ID और रकम जांचें",
    },
    unauthorized: {
      title: "लॉग इन नहीं",
      description: "क्रेडिट वापस लेने के लिए एडमिन के तौर पर लॉग इन करें",
    },
    forbidden: {
      title: "सिर्फ़ एडमिन",
      description: "सिर्फ़ एडमिन क्रेडिट वापस ले सकते हैं",
    },
    notFound: {
      title: "नहीं मिला",
      description: "यह अकाउंट या पैक मौजूद नहीं है",
    },
    conflict: {
      title: "टकराव",
      description: "बैलेंस अभी-अभी बदला है। फिर से कोशिश करें।",
    },
    server: {
      title: "सर्वर एरर",
      description: "क्रेडिट वापस नहीं लिए जा सके",
    },
    network: {
      title: "नेटवर्क एरर",
      description: "रिक्वेस्ट सर्वर तक नहीं पहुंची",
    },
    unknown: {
      title: "अनजान एरर",
      description: "कुछ अनचाहा गलत हो गया",
    },
    unsavedChanges: {
      title: "बिना सेव किए बदलाव",
      description: "पहले अपने बदलाव सेव करें या हटाएं",
    },
    chooseOne: "या तो पैक ID दें या रकम, दोनों नहीं",
    userNotFound: "अकाउंट {{userId}} मौजूद नहीं है",
    packNotFound: "पैक {{packId}} इस अकाउंट का नहीं है",
    noActor: "इस वापसी के पीछे कोई लॉग इन एडमिन नहीं है",
  },
  success: {
    title: "क्रेडिट वापस लिए गए",
    description: "लेजर और बैलेंस अपडेट हो गए",
  },
};
