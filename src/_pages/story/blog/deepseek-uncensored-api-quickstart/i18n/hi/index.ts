import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "DeepSeek अनसेंसर्ड API: क्विकस्टार्ट | {{appName}}",
    description:
      "OpenAI compatible API पर अनसेंसर्ड DeepSeek V4.1 Flash: सटीक मॉडल id, चलने वाली curl और Python रिक्वेस्ट, बिलिंग के नियम और आम गलतियाँ, सब एक जगह।",
    category: "डेवलपर गाइड",
    imageAlt: "अनसेंसर्ड DeepSeek API पर पहली रिक्वेस्ट, स्टेप बाय स्टेप",
    keywords:
      "DeepSeek uncensored API, अनसेंसर्ड DeepSeek API, DeepSeek 4.1 Flash uncensored API, DeepSeek abliterated API, DeepSeek बिना सेंसर API, DeepSeek मॉडल id, DeepSeek OpenAI SDK, DeepSeek Python, {{appName}}",
  },
  hero: {
    backToBlog: "ब्लॉग पर वापस",
    category: "डेवलपर गाइड",
    readTime: "8 मिनट में पढ़ें",
    title: "DeepSeek अनसेंसर्ड API: पाँच मिनट में पहली रिक्वेस्ट",
    subtitle:
      "एक OpenAI compatible key पर DeepSeek V4.1 Flash के {{count}} अनसेंसर्ड बिल्ड। सटीक id, कॉपी करने लायक रिक्वेस्ट, और वे गलतियाँ जिन पर ज़्यादातर पहली कॉल अटकती हैं।",
  },
  intro: {
    lead: "अनसेंसर्ड DeepSeek {{appName}} API पर मॉडल id {{modelId}} से चलता है। {{subPrice}} प्रति माह से कोई भी प्लान API अनलॉक करता है। एक बार 18+ कन्फ़र्म करें, key बनाएँ, OpenAI SDK में base URL बदलें। बस इतना ही सेटअप है।",
    p2: "यह पेज क्विकस्टार्ट है: सेटअप के तीन स्टेप, सटीक मॉडल id, curl और Python में चलती रिक्वेस्ट, बिलिंग कैसे होती है, और सबसे पहले आने वाली गलतियों की टेबल, हर एक के हल के साथ। API के सभी अनसेंसर्ड मॉडल का पूरा हाल जानना हो तो अनसेंसर्ड LLM API गाइड पढ़ें।",
    access:
      "पहले ही साफ़ कर दें: फ़्री क्रेडिट API पर काम नहीं करते। {{subPrice}} प्रति माह से कोई भी प्लान इसे अनलॉक करता है।",
    accessLink: "प्लान देखें",
  },
  setup: {
    title: "पहली रिक्वेस्ट से पहले तीन स्टेप",
    intro: "हर स्टेप का अपना एरर कोड है। एक छूटा तो वही एरर दिखेगा।",
    unlockTitle: "खरीदारी से API अनलॉक करें",
    unlock:
      "कोई भी प्लान, {{subPrice}} प्रति माह से। तब तक हर कॉल 402 और कोड paid_plan_required लौटाती है।",
    consentTitle: "एक बार 18+ कन्फ़र्म करें",
    consent:
      "अनसेंसर्ड मॉडल सिर्फ़ वयस्कों के लिए हैं। API keys पेज पर एक बार कन्फ़र्म करें। इसके बिना अनसेंसर्ड मॉडल पर रिक्वेस्ट 403 uncensored_consent_required लौटाती है, और कोई चार्ज नहीं लगता।",
    keysLink: "API keys खोलें",
    keyTitle: "Key बनाएँ और उसे कोड से बाहर रखें",
    key: "Keys {{keyPrefix}} से शुरू होती हैं। अपनी key {{envName}} नाम के environment variable में रखें, नीचे के सैंपल यही नाम पढ़ते हैं।",
  },
  ids: {
    title: "अनसेंसर्ड DeepSeek के {{count}} मॉडल id",
    intro:
      "id को model फ़ील्ड में बिल्कुल वैसे ही कॉपी करें जैसा दिखा है। हमारी मॉडल रजिस्ट्री से लाइव।",
    colModel: "मॉडल",
    colId: "मॉडल id",
    colContext: "कॉन्टेक्स्ट",
    colTools: "टूल्स",
    colPrice: "प्रति मैसेज",
    yes: "हाँ",
    no: "नहीं",
    footnote:
      "प्रति मैसेज यानी सबसे सस्ते रूट पर एक रेफ़रेंस बातचीत। API टोकन के हिसाब से चार्ज करती है। ध्यान दें: {{stockId}} इसी API पर आम DeepSeek है, उसके ट्रेन किए गए इनकार जस के तस हैं।",
  },
  code: {
    title: "एक रिक्वेस्ट, curl और Python में",
    intro:
      "दोनों {{modelId}} इस्तेमाल करते हैं। दूसरा बिल्ड आज़माना हो तो टेबल की दूसरी id डाल दें।",
    prompt:
      "पाँच पॉइंट में समझाओ कि चार दिन का वर्क वीक छोटी सॉफ़्टवेयर टीमों पर कैसा असर डालता है। एक तर्क इसके ख़िलाफ़ भी दो।",
    curl: "curl",
    python: "OpenAI Python SDK",
    illustrative:
      "यह प्रॉम्प्ट सिर्फ़ उदाहरण के लिए है। हम यहाँ कोई मॉडल जवाब नहीं छाप रहे: इसे चलाइए और नतीजा ख़ुद परखिए।",
    anthropic:
      "Anthropic SDK पसंद है? उसे {{anthropicBaseUrl}} पर पॉइंट करें (वही URL, बस /v1 के बिना)। वह उसी key और उन्हीं मॉडल id से /v1/messages कॉल करता है।",
    list: "देखें कि आपकी key कौन-सी id कॉल कर सकती है",
  },
  which: {
    title: "कौन-सा बिल्ड कॉल करें",
    intro:
      "दोनों एक ही बेस मॉडल से बने हैं। फ़र्क़ इसमें है कि उन्हें कैसे बनाया गया और वे क्या इनपुट लेते हैं।",
    venice:
      "id {{id}}। कई upstream होस्ट इसे चलाते हैं, टूल कॉल के साथ। इसके कुछ रूट इमेज लेते हैं, कुछ सिर्फ़ टेक्स्ट। {{price}} प्रति रेफ़रेंस मैसेज।",
    csf: "id {{id}}। डेवलपर jcartu का DeepSeek V4.1 Flash 1017 का abliterated बिल्ड: इसके मॉडल कार्ड के मुताबिक़ इनकार वाली दिशाएँ वेट्स से हटाई गईं, कोई fine-tuning नहीं हुई। सिर्फ़ टेक्स्ट, टूल कॉल के साथ। {{price}} प्रति रेफ़रेंस मैसेज।",
    ruleDefault: "शुरुआत: टेबल की पहली id। इसके upstream रूट सबसे ज़्यादा हैं।",
    ruleText:
      "सिर्फ़ टेक्स्ट वाली पाइपलाइन: दोनों चलेंगे। चुनने से पहले अपने बीस असली प्रॉम्प्ट पर दोनों को परखें।",
    ruleTest: "बदलना बस एक लाइन का काम है। मॉडल id कोड में नहीं, कॉन्फ़िग में रखें।",
  },
  billing: {
    title: "API की बिलिंग कैसे होती है",
    intro: "चैट, मीडिया और हर /v1 कॉल के लिए एक ही क्रेडिट बैलेंस।",
    tokens:
      "कॉल का चार्ज इनपुट और आउटपुट टोकन के हिसाब से आपके क्रेडिट से कटता है। टेबल की कीमत तुलना के लिए एक रेफ़रेंस मैसेज है।",
    usage: "हर जवाब में सटीक चार्ज इस फ़ील्ड में मिलता है:",
    cap: "हर key पर महीने की ख़र्च सीमा लग सकती है। सीमा पूरी होने पर उस key को 402 मिलता है, जब तक नया महीना न आए या आप सीमा न बढ़ाएँ।",
    free: "फ़्री और बोनस क्रेडिट से API कॉल का भुगतान नहीं होता। फ़्री अकाउंट key बना सकता है, पर पहली खरीदारी तक कॉल 402 paid_plan_required लौटाती हैं (प्लान {{subPrice}} प्रति माह से)।",
    output:
      "हर रिक्वेस्ट का आउटपुट {{maxTokens}} टोकन तक सीमित है। बैलेंस कम हो तो यह सीमा और घटती है: API उतना ही बनाती है जितना आपके क्रेडिट चुका सकें।",
  },
  mistakes: {
    title: "API की आम गलतियाँ और उनका हल",
    intro: "पहले एरर कोड पढ़ें। वही बताता है कि कौन-सा स्टेप चूका।",
    colSymptom: "आपको दिखता है",
    colCause: "वजह",
    colFix: "हल",
    modelName: {
      symptom: "404 model_not_found",
      cause:
        "DeepSeek API का अपना मॉडल नाम (deepseek-flash), या किसी दूसरे होस्ट के docs से कॉपी की गई id।",
      fix: "ऊपर की टेबल से id लें, या GET /v1/models से अपनी सूची देखें।",
    },
    baseUrl: {
      symptom: "api.deepseek.com से 401, या 404 पेज",
      cause:
        "base URL अब भी DeepSeek की तरफ़ है, या /api/<locale>/v1 वाला पाथ छूट गया।",
      fix: "base_url ठीक {{baseUrl}} रखें।",
    },
    auth: {
      symptom: "401 missing_api_key या invalid_api_key",
      cause:
        "Authorization हेडर नहीं है, टाइपो है, या key {{keyPrefix}} से शुरू नहीं होती।",
      fix: "Authorization: Bearer और उसके बाद अपनी key भेजें।",
    },
    paid: {
      symptom: "402 paid_plan_required",
      cause: "अकाउंट में सिर्फ़ फ़्री या बोनस क्रेडिट हैं।",
      fix: "कोई भी प्लान लें, {{subPrice}} प्रति माह से।",
    },
    consent: {
      symptom: "403 uncensored_consent_required",
      cause: "18+ कन्फ़र्मेशन नहीं हुआ।",
      fix: "API keys पेज पर एक बार कन्फ़र्म करें। कोई चार्ज नहीं कटा।",
    },
    credits: {
      symptom: "402 insufficient_credits",
      cause:
        "बैलेंस इनपुट और एक छोटे जवाब का ख़र्च नहीं उठा पाता, या key की सीमा पूरी हो चुकी है।",
      fix: "क्रेडिट टॉप अप करें या key की सीमा बढ़ाएँ।",
    },
    history: {
      symptom: "मॉडल पिछली बात भूल जाता है",
      cause: "API stateless है। दो कॉल के बीच कुछ नहीं बचता।",
      fix: "हर रिक्वेस्ट में पूरी मैसेज हिस्ट्री भेजें।",
    },
    cutoff: {
      symptom: "जवाब बीच वाक्य में रुक जाता है",
      cause: "max_tokens पूरा हुआ, {{maxTokens}} टोकन की सीमा आई, या बैलेंस की हद।",
      fix: "सीमा के भीतर max_tokens बढ़ाएँ या टॉप अप करें।",
    },
    stock: {
      symptom: "कॉल चलती है, पर मॉडल फिर भी टालता है",
      cause: "आपने {{stockId}} कॉल किया, यानी आम DeepSeek।",
      fix: "टेबल की किसी अनसेंसर्ड id पर जाएँ।",
    },
  },
  limits: {
    title: "सीमाएँ, सीधी बात",
    intro: "अनसेंसर्ड बिल्ड क्या नहीं बदलते।",
    refusals:
      "इनकार कम, शून्य नहीं। Abliterated मॉडल भी मना कर सकता है या तथ्य गलत बता सकता है। अपने असली प्रॉम्प्ट से टेस्ट करें।",
    upstream:
      "आपका प्रॉम्प्ट हमारे ज़रिए उस upstream होस्ट तक जाता है जो मॉडल चलाता है, और उस पर उसकी शर्तें लागू होती हैं। API कोई चैट थ्रेड नहीं बनाती, सिर्फ़ बिलिंग रिकॉर्ड रखती है।",
    knowledge:
      "जानकारी वही है जो आम DeepSeek V4.1 Flash की है। इनकार हटाने से नए तथ्य नहीं जुड़ते।",
    consent: "18+ कन्फ़र्मेशन अकाउंट पर लागू होता है, हर key पर अलग से नहीं।",
    callout:
      "अनसेंसर्ड का मतलब है कि मॉडल जवाब देता है। आप इससे जो बनाएँ, वह हमारी सेवा की शर्तों के भीतर रहे: कुछ भी गैरक़ानूनी नहीं, असली लोगों को नुकसान पहुँचाने वाला कुछ नहीं।",
  },
  faq: {
    title: "अक्सर पूछे जाने वाले सवाल",
    official: {
      q: "क्या DeepSeek ख़ुद कोई अनसेंसर्ड API देता है?",
      a: "नहीं। DeepSeek की अपनी API आम मॉडल deepseek-flash नाम से देती है। अनसेंसर्ड बिल्ड DeepSeek के ओपन वेट्स में दूसरों के किए बदलाव हैं, जिन्हें {{appName}} जैसे दूसरे होस्ट चलाते हैं।",
    },
    id: {
      q: "अनसेंसर्ड DeepSeek V4.1 Flash की सटीक मॉडल id क्या है?",
      a: "{{modelId}}। पूरी सूची ऊपर की टेबल में है, और GET /v1/models हर वह id लौटाता है जिसे आपकी key कॉल कर सकती है।",
    },
    free: {
      q: "क्या अनसेंसर्ड DeepSeek की कोई फ़्री API है?",
      a: "यहाँ नहीं। फ़्री क्रेडिट चैट ऐप में चलते हैं, API पर कभी नहीं। {{subPrice}} प्रति माह से कोई भी प्लान API keys अनलॉक करता है।",
    },
    anthropic: {
      q: "क्या Anthropic SDK या Claude Code से चलेगा?",
      a: "हाँ। base URL {{anthropicBaseUrl}} रखें और वही key और मॉडल id इस्तेमाल करें। रिक्वेस्ट /v1/messages पर जाती है।",
    },
    which: {
      q: "कौन-सा अनसेंसर्ड DeepSeek बिल्ड लूँ?",
      a: "{{modelName}} से शुरू करें: सबसे ज़्यादा upstream रूट और टूल कॉल। CSF बिल्ड सिर्फ़ टेक्स्ट लेता है। अपने प्रॉम्प्ट पर दोनों चलाएँ और id कॉन्फ़िग में रखें।",
    },
    refuse: {
      q: "क्या अनसेंसर्ड DeepSeek API कभी मना नहीं करती?",
      a: "बहुत कम करती है, पर कभी नहीं, ऐसा नहीं। Abliteration ट्रेन किया हुआ इनकार हटाता है, मॉडल की गलतियाँ नहीं। असली प्रॉम्प्ट से टेस्ट करें।",
    },
    apiLink: "अनसेंसर्ड LLM API: सभी मॉडल, प्लान और प्रोवाइडर",
    deepseekLink: "DeepSeek अनसेंसर्ड: फ़िल्टर असल में कैसे हटता है",
    abliteratedLink: "Abliterated और अनसेंसर्ड मॉडल का फ़र्क़",
    codingToolsLink: "कोडिंग टूल्स में API इस्तेमाल करें",
  },
  sources: {
    title: "स्रोत",
    intro:
      "इस पेज के बाहरी तथ्य {{date}} को जाँचे गए। मॉडल id, कीमतें, सीमाएँ और एरर कोड हमारी अपनी कॉन्फ़िग से आते हैं।",
    deepseekPricing:
      "DeepSeek API docs: base URL https://api.deepseek.com, मॉडल नाम deepseek-flash (DeepSeek-V4.1-Flash-1017)।",
    openaiSdk: "OpenAI Python SDK: base_url और api_key से क्लाइंट सेटअप।",
    csfCard:
      "CSF बिल्ड का मॉडल कार्ड: बेस DeepSeek-V4.1-Flash-1017, norm-preserving biprojected abliteration, कोई fine-tuning नहीं।",
    veniceModels:
      "Venice की टेक्स्ट मॉडल सूची: Venice के DeepSeek V4.1 Flash Uncensored की उसकी अपनी id, जो हमारी id से अलग है।",
    own: "हमारी तरफ़ से: मॉडल रजिस्ट्री, /v1 गेट और एरर कोड, जो यह पेज बनते समय लाइव पढ़े जाते हैं।",
  },
  cta: {
    title: "पहले चैट में आज़माएँ। फिर कोड में जोड़ें।",
    subtitle:
      "वही {{modelName}} चैट ऐप में चलता है। वहाँ अपने प्रॉम्प्ट आज़माएँ, फिर {{modelId}} अपने कोड में कॉपी करें।",
    chat: "अनसेंसर्ड DeepSeek से चैट करें",
    docs: "API docs पढ़ें",
  },
};
