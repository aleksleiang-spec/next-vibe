import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    soundEffects: "साउंड इफ़ेक्ट",
    audio: "ऑडियो",
    generation: "जनरेशन",
    ai: "AI",
  },
  post: {
    title: "साउंड इफ़ेक्ट बनाएँ",
    titleShort: "साउंड इफ़ेक्ट",
    dynamicTitle: "साउंड: {{prompt}}",
    description:
      "टेक्स्ट विवरण से छोटा साउंड इफ़ेक्ट बनाता है: क़दमों की आहट, बारिश, दरवाज़े का धड़ाम से बंद होना, UI क्लिक, धमाका, बैकग्राउंड साउंड। म्यूज़िक या स्पीच के लिए नहीं (उसके लिए generate_music या टेक्स्ट टू स्पीच इस्तेमाल करें)। durationSeconds (1-30, डिफ़ॉल्ट 5) दें, और चाहें तो model और loop भी। audioUrl, durationSeconds और creditCost लौटाता है।",
    form: {
      title: "साउंड इफ़ेक्ट",
      description: "साउंड बताइए और लंबाई चुनें",
    },
    prompt: {
      label: "साउंड का विवरण",
      description:
        "यह कैसा सुनाई दे? आवाज़ का स्रोत, जगह और मूड बताइए, जैसे टीन की छत पर तेज़ बारिश, दूर बादलों की गड़गड़ाहट।",
      placeholder: "टीन की छत पर तेज़ बारिश, दूर से आती बादलों की गड़गड़ाहट...",
    },
    model: {
      label: "मॉडल",
      description:
        "साउंड इफ़ेक्ट मॉडल की ID। ElevenLabs Sound Effects v2 के लिए खाली छोड़ें।",
    },
    durationSeconds: {
      label: "लंबाई (सेकंड में)",
      description:
        "क्लिप की लंबाई सेकंड में (1-30)। हर मॉडल की अपनी अधिकतम सीमा है; इससे लंबी रिक्वेस्ट उसी सीमा तक छोटी कर दी जाती है।",
    },
    loop: {
      label: "बिना रुकावट लूप",
      description:
        "क्लिप वहीं ख़त्म होती है जहाँ से शुरू होती है, इसलिए बिना गैप के बार-बार चल सकती है। सिर्फ़ ElevenLabs।",
    },
    backButton: {
      label: "वापस",
    },
    submitButton: {
      label: "साउंड बनाएँ",
      loadingText: "बन रहा है...",
    },
    response: {
      audioUrl: "साउंड फ़ाइल",
      creditCost: "इस्तेमाल हुए क्रेडिट",
      generatedSeconds: "लंबाई (सेकंड में)",
    },
    errors: {
      validation_failed: {
        title: "इनपुट जाँचें",
        description: "साउंड बताइए और 1 से 30 सेकंड के बीच लंबाई चुनें।",
      },
      network_error: {
        title: "नेटवर्क एरर",
        description: "साउंड इफ़ेक्ट सर्विस तक नहीं पहुँच पाए।",
      },
      unauthorized: {
        title: "साइन इन ज़रूरी है",
        description: "साउंड इफ़ेक्ट बनाने के लिए साइन इन करें।",
      },
      forbidden: {
        title: "अनुमति नहीं",
        description: "आपको यह टूल इस्तेमाल करने की अनुमति नहीं है।",
      },
      not_found: {
        title: "मॉडल नहीं मिला",
        description: "यह साउंड इफ़ेक्ट मॉडल मौजूद नहीं है।",
      },
      server_error: {
        title: "सर्वर एरर",
        description: "साउंड बनाते समय कुछ गड़बड़ हो गई।",
      },
      unknown_error: {
        title: "अनजान एरर",
        description: "साउंड नहीं बन सका।",
      },
      unsaved_changes: {
        title: "बिना सेव किए बदलाव",
        description: "पहले अपने बदलाव सेव करें।",
      },
      conflict: {
        title: "टकराव",
        description: "किसी दूसरी रिक्वेस्ट ने इसे उसी समय बदल दिया।",
      },
      providerUnavailable:
        "{{model}} अभी इस सर्वर पर उपलब्ध नहीं है। कोई दूसरा मॉडल चुनें।",
      promptTooLong:
        "{{model}} ज़्यादा से ज़्यादा {{limit}} अक्षर लेता है। विवरण छोटा करें।",
      generationFailed: "साउंड नहीं बन सका: {{error}}",
      contentRejected:
        "प्रोवाइडर ने यह विवरण ठुकरा दिया। दूसरे शब्दों में लिखकर फिर कोशिश करें।",
      noAudio: "प्रोवाइडर ने कोई ऑडियो नहीं लौटाया। आपसे कोई चार्ज नहीं लिया गया।",
    },
    success: {
      title: "साउंड तैयार है",
      description: "आपका साउंड इफ़ेक्ट चलाने और डाउनलोड करने के लिए तैयार है।",
    },
  },
  widget: {
    perSecond: "{{amount}} क्रेडिट / सेकंड",
    seconds: "{{count}} सेकंड",
    range: "{{min}} से {{max}} सेकंड",
    download: "डाउनलोड करें",
    creating: "आपका साउंड बन रहा है...",
  },
  models: {
    names: {
      ELEVENLABS_SFX_V2: "ElevenLabs Sound Effects v2",
      SONILO_SFX_V1_1: "Sonilo Sound Effects v1.1",
      MMAUDIO_V2: "MMAudio V2",
    },
  },
};
