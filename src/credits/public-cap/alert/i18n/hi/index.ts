import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  quotaAlertTitle: "मुफ़्त क्रेडिट की सीमा का अलर्ट",
  action: "खपत जाँचें",
  description:
    "मुफ़्त क्रेडिट की दैनिक सीमा का 80% या 100% इस्तेमाल होते ही Thea संचालन टीम को ईमेल भेजती है।",
  alertsSent: "भेजे गए अलर्ट",
  success: {
    title: "खपत की जाँच पूरी",
    description: "जाँच सफल रही।",
  },
  errors: {
    failed: {
      title: "खपत की जाँच नहीं हो सकी",
      description: "कारण जानने के लिए सर्वर लॉग देखें।",
    },
  },
};
