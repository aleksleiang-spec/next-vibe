import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    image: "इमेज",
    upscale: "अपस्केल",
    ai: "AI",
  },
  post: {
    title: "इमेज अपस्केल करें",
    titleShort: "अपस्केल",
    dynamicTitle: "{{scale}}x अपस्केल",
    description:
      "इमेज का रेज़ोल्यूशन 2x या 4x करता है और कंटेंट बदले बिना बारीक डिटेल शार्प करता है। inputMediaUrl (generate_image से मिली imageUrl, कोई absolute HTTP(S) इमेज URL, या स्टोरेज या Cortex अपलोड पाथ) और scale (2 या 4, डिफ़ॉल्ट 2) दें। इमेज कम से कम 256x256 पिक्सेल की होनी चाहिए। imageUrl, width, height और creditCost लौटाता है।",
    form: {
      title: "इमेज अपस्केल करें",
      description: "इमेज और फ़ैक्टर चुनें",
    },
    inputMediaUrl: {
      label: "इमेज URL",
      description:
        "अपस्केल करने वाली इमेज: PNG, JPEG या WebP फ़ाइल का लिंक, या आपकी बनाई कोई इमेज।",
      placeholder: "https://",
    },
    scale: {
      label: "अपस्केल फ़ैक्टर",
      description:
        "2x चौड़ाई और ऊँचाई दोगुनी करता है, 4x चार गुना; बहुत बड़ी इमेज लगभग 16 मेगापिक्सेल पर रुक जाती हैं।",
      x2: "2x",
      x4: "4x",
    },
    backButton: {
      label: "वापस",
    },
    submitButton: {
      label: "इमेज अपस्केल करें",
      loadingText: "अपस्केल हो रही है...",
    },
    response: {
      imageUrl: "अपस्केल की गई इमेज",
      creditCost: "इस्तेमाल हुए क्रेडिट",
      width: "चौड़ाई (पिक्सेल)",
      height: "ऊँचाई (पिक्सेल)",
    },
    errors: {
      validation_failed: {
        title: "इनपुट जाँचें",
        description: "इमेज URL जोड़ें और 2x या 4x चुनें।",
      },
      network_error: {
        title: "नेटवर्क एरर",
        description: "अपस्केल सर्विस तक नहीं पहुँच पाए।",
      },
      unauthorized: {
        title: "साइन इन ज़रूरी है",
        description: "इमेज अपस्केल करने के लिए साइन इन करें।",
      },
      forbidden: {
        title: "अनुमति नहीं",
        description: "आपको यह टूल इस्तेमाल करने की अनुमति नहीं है।",
      },
      not_found: {
        title: "इमेज नहीं मिली",
        description: "यह इमेज नहीं मिल सकी।",
      },
      server_error: {
        title: "सर्वर एरर",
        description: "इमेज अपस्केल करते समय कुछ गड़बड़ हो गई।",
      },
      unknown_error: {
        title: "अनजान एरर",
        description: "इमेज अपस्केल नहीं हो सकी।",
      },
      unsaved_changes: {
        title: "बिना सेव किए बदलाव",
        description: "पहले अपने बदलाव सेव करें।",
      },
      conflict: {
        title: "टकराव",
        description: "किसी दूसरी रिक्वेस्ट ने इसे उसी समय बदल दिया।",
      },
      providerUnavailable: "अपस्केलिंग अभी इस सर्वर पर उपलब्ध नहीं है।",
      imageUnavailable:
        "यह इमेज उपलब्ध नहीं है। इसे डिलीट कर दिया गया है, या यह किसी ऐसी चैट की है जिसे आप नहीं खोल सकते। इसी चैट की कोई इमेज इस्तेमाल करें या इसे दोबारा अपलोड करें।",
      imageUnreachable:
        "{{host}} से इमेज डाउनलोड नहीं हो सकी (स्टेटस {{status}})। इमेज फ़ाइल का सीधा लिंक इस्तेमाल करें।",
      notAnImage: "यह फ़ाइल PNG, JPEG या WebP इमेज नहीं है।",
      tooSmall:
        "यह इमेज {{width}}x{{height}} पिक्सेल की है। अपस्केल के लिए कम से कम 256x256 चाहिए।",
      tooLarge: "इमेज फ़ाइल {{limit}} MB से बड़ी है।",
      upscaleFailed: "इमेज अपस्केल नहीं हो सकी: {{error}}",
      contentRejected: "प्रोवाइडर ने यह इमेज ठुकरा दी।",
      noImage: "प्रोवाइडर ने कोई इमेज नहीं लौटाई। आपसे कोई चार्ज नहीं लिया गया।",
    },
    success: {
      title: "इमेज अपस्केल हो गई",
      description: "आपकी बड़ी और ज़्यादा शार्प इमेज तैयार है।",
    },
  },
  widget: {
    perImage: "{{amount}} क्रेडिट / इमेज",
    size: "{{width}} x {{height}} px",
    download: "डाउनलोड करें",
    creating: "आपकी इमेज अपस्केल हो रही है...",
    open: "पूरे साइज़ में खोलें",
  },
};
