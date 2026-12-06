import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  checkedAt: "{{time}} पर जाँचा गया (UTC)",
  checkedAtLocal: "{{time}} पर जाँचा गया",
  title: "आज की स्थिति",
  preview: "भूमिका के पूर्वावलोकन में सारांश उपलब्ध नहीं है।",
  loading: "सारांश लोड हो रहा है…",
  refreshing: "जानकारी अपडेट हो रही है…",
  unavailable: "सारांश अभी उपलब्ध नहीं है।",
  retry: "फिर कोशिश करें",
  operations: {
    title: "सिस्टम की स्थिति",
    scope: "यह इंस्टेंस",
    briefing: "पिछली बार विफल रहे शेड्यूल किए गए काम और अनसुलझी त्रुटियाँ देखें।",
    errorAlert: "अनसुलझी त्रुटियों के प्रकार",
    taskAlert: "विफल शेड्यूल किए गए काम",
    reviewErrors: "त्रुटियाँ देखें",
    reviewTasks: "काम देखें",
    clear: "कोई अनसुलझी त्रुटि या विफल शेड्यूल किया गया काम नहीं है।",
    partial: "कुछ जाँचों के नतीजे उपलब्ध नहीं हैं।",
  },
  account: {
    title: "आपके खाते की स्थिति",
    unread: "बिना पढ़ी सूचनाएँ",
    latestUnread: "सबसे नई बिना पढ़ी सूचनाएँ",
    showingLatest: "{{total}} में से {{shown}} सबसे नई सूचनाएँ",
    notification: "खाते की सूचना",
    clear: "आपकी सभी सूचनाएँ पढ़ी जा चुकी हैं।",
    open: "सूचनाएँ खोलें",
  },
};
