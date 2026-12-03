import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  loading: "लोड हो रहा है",
  firstRun: "अभी कोई रिकॉर्ड नहीं है",
  filteredEmpty: "इन फ़िल्टर से कोई रिकॉर्ड नहीं मिला",
  failed: "यह पेज लोड नहीं हो सका",
  retry: "फिर कोशिश करें",
  cached: "सहेजा गया डेटा दिख रहा है",
  cachedAt: "{{time}} को सहेजा गया",
  stale: "इस स्रोत का डेटा देर से आ रहा है",
  partial: "इस स्रोत का डेटा अधूरा है",
  asOf: "{{time}} तक का डेटा",
  queueZero: "अभी कोई काम बाकी नहीं है",
};
