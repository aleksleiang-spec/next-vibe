import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "मेंटेनेंस",
  },
  post: {
    title: "इनकॉग्निटो और गेस्ट मीडिया की सफ़ाई",
    titleShort: "मीडिया रखने की अवधि",
    description:
      "इनकॉग्निटो चैट और गेस्ट के तौर पर इस्तेमाल किए गए टूल की मीडिया फ़ाइलें 4 महीने बाद मिट जाती हैं। लॉगिन करके बनाई गई इनकॉग्निटो फ़ाइलों पर भी यही अवधि लागू है।",
    container: {
      title: "इनकॉग्निटो और गेस्ट मीडिया की सफ़ाई",
      description: "शेड्यूल्ड क्लीनअप का प्रीव्यू देखें",
    },
    fields: {
      batchSize: {
        label: "अधिकतम डिलीशन",
        description:
          "एक रन में ज़्यादा से ज़्यादा कितनी फ़ाइलें डिलीट हों। बाक़ी अगले रन में।",
      },
      dryRun: {
        label: "ड्राई रन",
        description: "डिलीट किए बिना सभी योग्य फ़ाइलें और बाइट गिनें",
      },
    },
    response: {
      cutoff: "कटऑफ़",
      namespacesScanned: "स्कैन किए नेमस्पेस",
      storedThreadNamespaces: "छोड़े गए सेव्ड थ्रेड",
      filesScanned: "स्कैन की गई फ़ाइलें",
      eligibleFiles: "योग्य फ़ाइलें",
      eligibleBytes: "योग्य बाइट",
      filesDeleted: "डिलीट हुई फ़ाइलें",
      bytesDeleted: "डिलीट हुए बाइट",
      skippedTooNew: "रखी गईं: रिटेंशन के अंदर",
      skippedUserOwned: "रखी गईं: अकाउंट की हैं",
      skippedUnowned: "रखी गईं: कोई मालिक नहीं",
      skippedAccountLead: "रखी गईं: अकाउंट से जुड़ी स्टूडियो फ़ाइलें",
      deferred: "अगले रन पर टाला गया",
      failed: "फ़ेल",
      rowsDeleted: "डिलीट हुई स्टूडियो रो",
      scanComplete: "स्कैन पूरा",
      executionTimeMs: "एक्ज़ीक्यूशन टाइम (ms)",
    },
    success: {
      title: "क्लीनअप हो गया",
      description: "मीडिया रखने की अवधि की जाँच पूरी हुई",
    },
  },
  errors: {
    scheduledOnly: "फ़ाइलें सिर्फ़ प्रोडक्शन का शेड्यूल किया गया टास्क मिटा सकता है।",
    failed: "मीडिया की सफ़ाई पूरी नहीं हुई: {{error}}",
    server: {
      title: "क्लीनअप एरर",
      description: "मीडिया की सफ़ाई पूरी नहीं हुई",
    },
  },
  task: {
    name: "इनकॉग्निटो और गेस्ट मीडिया की सफ़ाई",
    description:
      "इनकॉग्निटो चैट और गेस्ट टूल की वे मीडिया फ़ाइलें रोज़ मिटाता है जिनकी अवधि पूरी हो गई है।",
  },
};
