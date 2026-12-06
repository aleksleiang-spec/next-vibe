import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "रखरखाव",
  },
  post: {
    title: "मिटाई गई चैट की फ़ाइलें",
    titleShort: "चैट फ़ाइल सफ़ाई",
    description:
      "ऐसी फ़ाइलें ढूँढकर मिटाता है जिनकी चैट अब मौजूद नहीं है। मिटाई गई चिह्नित चैट की फ़ाइलें हमेशा, बिना जुड़ाव वाली सिर्फ़ साफ़ अनुमति पर।",
    container: {
      title: "मिटाई गई चैट की फ़ाइलें",
      description: "बची हुई चैट फ़ाइलें देखें या मिटाएँ",
    },
    fields: {
      dryRun: {
        label: "ड्राई रन",
        description: "अनाथ फ़ाइलें गिनें, मिटाएँ नहीं",
      },
      includeUntracked: {
        label: "बिना जुड़ाव वाली भी",
        description:
          "उन फ़ोल्डरों की खाते वाली फ़ाइलें भी मिटाएँ जिन्हें कोई चैट, Studio नतीजा या API जॉब इस्तेमाल नहीं करता",
      },
      minAgeDays: {
        label: "न्यूनतम उम्र (दिन)",
        description: "बिना जुड़ाव वाली फ़ाइलें कम से कम इतनी पुरानी हों",
      },
      maxNamespaces: {
        label: "हर रन में अधिकतम फ़ोल्डर",
        description: "इतने चैट फ़ोल्डरों के बाद मिटाना रोकें",
      },
    },
    response: {
      namespacesScanned: "जाँचे गए फ़ोल्डर",
      storedThreads: "मौजूदा चैट",
      tombstonedOrphans: "फ़ाइलों वाली मिटाई गई चैट",
      untrackedOrphans: "बिना जुड़ाव वाले फ़ोल्डर",
      skipped: "छोड़े गए फ़ोल्डर",
      filesMatched: "अनाथ फ़ाइलें",
      bytesMatched: "अनाथ बाइट",
      namespacesDeleted: "खाली किए गए फ़ोल्डर",
      filesDeleted: "मिटाई गई फ़ाइलें",
      bytesDeleted: "मिटाए गए बाइट",
      failed: "विफल",
      limitReached: "सीमा पूरी",
      scanComplete: "जाँच पूरी",
      executionTimeMs: "समय (ms)",
    },
    success: {
      title: "सफ़ाई पूरी",
      description: "चैट फ़ाइल सफ़ाई पूरी हुई",
    },
  },
  errors: {
    failed: "चैट फ़ाइल सफ़ाई विफल: {{error}}",
    server: {
      title: "सफ़ाई में त्रुटि",
      description: "चैट फ़ाइल सफ़ाई विफल",
    },
  },
  task: {
    name: "मिटाई गई चैट की फ़ाइलें",
    description: "इस इंस्टेंस पर मिटाई गई चैट की फ़ाइलें रोज़ हटाता है",
  },
};
