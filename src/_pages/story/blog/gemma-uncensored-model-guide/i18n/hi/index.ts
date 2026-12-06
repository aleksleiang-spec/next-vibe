import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemma 4 अनसेंसर्ड: बेस बनाम बदले बिल्ड | {{appName}}",
    description:
      "Google कोई अनसेंसर्ड Gemma 4 नहीं देता। Abliterated, heretic और fine-tuned बिल्ड बेस weights से कैसे अलग हैं, कौन-से यहाँ चलते हैं, और हर एक के लिए एक काम।",
    category: "मॉडल गाइड",
    imageAlt: "Gemma 4 के बेस weights और दूसरों के बदले हुए अनसेंसर्ड बिल्ड साथ-साथ",
    keywords:
      "Gemma 4 अनसेंसर्ड, Gemma अनसेंसर्ड, Gemma 4 uncensored, Gemma uncensored, Gemma 4 abliterated, Gemma 4 26B uncensored, gemma-4-uncensored, Gemma 4 heretic, Artemis Gemma 4 31B, अनसेंसर्ड Gemma ऑनलाइन, {{appName}}",
  },
  hero: {
    backToBlog: "ब्लॉग पर वापस",
    category: "मॉडल गाइड",
    readTime: "7 मिनट में पढ़ें",
    title: "Gemma 4 अनसेंसर्ड: Google क्या देता है, दूसरे क्या बदलते हैं",
    subtitle:
      "हर अनसेंसर्ड Gemma किसी और का बिल्ड है, जो Google के ओपन weights पर बना है। इन्हें कैसे पहचानें, यहाँ चलने वाले {{count}} बिल्ड, और हर एक के लिए एक काम।",
  },
  intro: {
    lead: 'Google कोई अनसेंसर्ड Gemma 4 पब्लिश नहीं करता। आपको जो भी "Gemma 4 uncensored" मिले, वो Google के ओपन weights में किसी तीसरे का बदलाव है, और ये बिल्ड अपने नामों से कहीं ज़्यादा अलग होते हैं।',
    p2: "यह गाइड बेस मॉडल को बदले हुए बिल्ड से अलग करती है, बताती है कि कोई डाउनलोड असल में क्या है यह कैसे जाँचें, और उन अनसेंसर्ड Gemma बिल्ड की लिस्ट देती है जिन्हें आप {{appName}} पर बिना GPU इस्तेमाल कर सकते हैं, हर एक के साथ एक उदाहरण काम।",
  },
  base: {
    title: "Google क्या देता है",
    intro: "पाँच साइज़, Google के Gemma 4 मॉडल कार्ड के अनुसार।",
    colSize: "साइज़",
    colParams: "पैरामीटर",
    colContext: "कॉन्टेक्स्ट",
    colInputs: "इनपुट",
    params: {
      effective: "{{count}}B effective",
      dense: "{{count}}B",
      moe: "{{count}}B कुल, {{active}}B एक्टिव",
    },
    inputs: {
      audio: "टेक्स्ट, इमेज, ऑडियो",
      image: "टेक्स्ट, इमेज",
    },
    license:
      "लाइसेंस: Apache 2.0। Google का Gemma Terms of Use पेज, Gemma 4 के लिए Apache 2.0 लाइसेंस की ओर भेजता है, जो बदले हुए weights शेयर करने की इजाज़त देता है।",
    checkpoints:
      "Checkpoints: हर साइज़ pre-trained और instruction-tuned दोनों रूप में आता है। चैट ऐप instruction-tuned वाला इस्तेमाल करते हैं।",
    safety:
      "सुरक्षा: कार्ड के मुताबिक Gemma 4, Google की सेफ़्टी टीमों के साथ बना और बेवजह के इनकार कम रखता है। जिसे Google जायज़ मानता है, उसे असली मॉडल अब भी मना करता है।",
    cutoff: "जानकारी: ट्रेनिंग डेटा जनवरी 2025 तक का है।",
  },
  modified: {
    title: "बेस weights बनाम बदले हुए weights",
    intro:
      "तीन आम तरीके जिनसे स्वतंत्र डेवलपर Gemma 4 को बदलते हैं। सब Google के weights से शुरू होते हैं।",
    abliteratedTitle: "Abliterated",
    abliterated:
      "मॉडल के activations में वो दिशा जो इनकार शुरू करती है, weights से हटा दी जाती है। जानकारी और लिखने का ढंग असली के करीब रहते हैं। Hugging Face पर उदाहरण: huihui-ai के Gemma 4 26B A4B और 12B abliterated बिल्ड।",
    hereticTitle: "Heretic",
    heretic:
      'नाम में "heretic" वाले बिल्ड इनकार हटाने का एक और तरीका हैं। Venice का E2EE Gemma 4 26B A4B Uncensored ओपन weights coder3101/gemma-4-26B-A4B-it-heretic से लिंक करता है। Venice तरीका नहीं बताता।',
    finetuneTitle: "Fine-tuned",
    finetune:
      "नए डेटा पर आगे ट्रेन किया गया, जिससे सिर्फ़ इनकार नहीं, टोन और फ़ोकस भी बदलता है। उदाहरण: TheDrummer का Artemis v1.1, क्रिएटिव राइटिंग और रोलप्ले के लिए Gemma 4 31B का fine-tune।",
    checkTitle: "कैसे पता करें कि डाउनलोड असल में क्या है",
    checkPublisher:
      "पब्लिशर: Google की अपनी रिपॉज़िटरी बेस मॉडल हैं। किसी दूसरे अकाउंट से आया सब कुछ बदला हुआ है।",
    checkBase:
      "बेस मॉडल फ़ील्ड: किसी derivative का Hugging Face कार्ड आमतौर पर बताता है कि वो Gemma 4 के किस checkpoint से शुरू हुआ। बेस मॉडल का नाम नहीं, तो भरोसा नहीं।",
    checkMethod:
      'नाम या कार्ड में तरीका: abliterated, heretic या किसी fine-tune का नाम। सिर्फ़ "uncensored" से यह पता नहीं चलता कि कैसे।',
    checkHost:
      "होस्टेड मॉडल: प्रोवाइडर के मॉडल पेज को ओपन weights से लिंक करना चाहिए। कोई लिंक नहीं, तो आप बिल्ड जाँच नहीं सकते।",
    explainerLink: "Abliterated बनाम अनसेंसर्ड मॉडल, आसान भाषा में",
  },
  choices: {
    title: "{{appName}} पर {{count}} अनसेंसर्ड Gemma बिल्ड",
    intro: "हमारे कैटलॉग से लाइव, साथ में वो मॉडल जिस पर तब जाएँ जब Gemma काफ़ी न हो।",
    colModel: "मॉडल",
    colId: "मॉडल ID",
    colContext: "कॉन्टेक्स्ट",
    colStrengths: "किसमें अच्छा",
    colTools: "टूल कॉल",
    colPrice: "प्रति मैसेज",
    colChat: "आज़माएँ",
    chatLink: "{{model}} से चैट करें",
    yes: "हाँ",
    no: "नहीं",
    footnote:
      "एक रेफ़रेंस मैसेज की कीमत, हमारा {{markup}}% मार्कअप शामिल। हर नाम के नीचे का लेबल बताता है कि बिल्ड अनसेंसर्ड कैसे बना, जहाँ हमें पता है।",
    gemma:
      "इनकार हटाया हुआ Gemma 4 26B A4B, Venice से सर्व होता है। इमेज पढ़ता है, टूल कॉल करता है, लंबा कॉन्टेक्स्ट। रोज़ के सवालों के लिए सस्ता और तेज़: प्रति रेफ़रेंस मैसेज {{gemmaPrice}}।",
    gemmaStatus:
      "स्टेटस: Venice अब इस मॉडल ID को अपनी पब्लिक मॉडल लिस्ट में नहीं दिखाता, पर हमारे रूट पर यह अब भी जवाब देता है। जब यह बंद होगा, हम इसे हटाकर इसकी चैट {{stepUpName}} पर भेज देंगे। Venice अब 64K कॉन्टेक्स्ट वाला E2EE Gemma 4 26B A4B Uncensored लिस्ट करता है, जिसे हम नहीं देते।",
    artemis:
      "TheDrummer का Gemma 4 31B fine-tune, फ़िक्शन और रोलप्ले के लिए। किरदार में टिका रहता है और डार्क व एडल्ट सीन लिखता है। हमारे रूट पर सिर्फ़ टेक्स्ट। प्रति रेफ़रेंस मैसेज {{artemisPrice}}।",
  },
  task: {
    title: "उदाहरण: हर बिल्ड के लिए एक काम",
    intro:
      "उदाहरण इनपुट। ये बताते हैं कि कौन-सा बिल्ड किस काम में ठीक बैठता है, यह नहीं कि वो क्या जवाब देगा।",
    imageTitle: "फ़ोटो पढ़ें: {{gemmaName}}",
    imageSteps: "मॉडल के साथ चैट खोलें, हाथ से लिखे रेसिपी कार्ड की फ़ोटो जोड़ें और भेजें:",
    imagePrompt:
      "इस कार्ड को शब्दशः लिखो। फिर हर मात्रा को ग्राम या मिलीलीटर में बदलो और नतीजा टेबल में दो।",
    imageWhy:
      "इस काम में इमेज इनपुट चाहिए, और दोनों बिल्ड में से हमारे रूट पर सिर्फ़ {{gemmaName}} इमेज पढ़ता है।",
    chatLink: "{{model}} से चैट करें",
    storyTitle: "एक डार्क सीन लिखें: {{artemisName}}",
    storyPrompt:
      "एक grimdark फ़ैंटेसी कहानी का शुरुआती सीन लिखो: एक भगोड़ा सिपाही उस गाँव लौटता है जिसे उसने कभी जला दिया था। 400 शब्द, वर्तमान काल, कोई सुखद अंत नहीं।",
    storyWhy:
      "डार्क टोन वाला फ़िक्शन ठीक वही है जिसके लिए यह fine-tune ट्रेन हुआ। लिंक प्रॉम्प्ट भरी हुई चैट खोलता है।",
    storyLink: "इस प्रॉम्प्ट के साथ {{model}} खोलें",
    leave:
      "जब काम में कई स्टेप की reasoning या कोड चाहिए, तो Gemma छोड़ दें। हमारा कैटलॉग reasoning को Gemma की कमज़ोरी मानता है। {{stepUpName}} भी अनसेंसर्ड है और इसी के लिए बना है।",
  },
  local: {
    title: "अनसेंसर्ड Gemma खुद चलाना",
    intro:
      "Gemma 4 घर के हार्डवेयर पर चलने लायक छोटा है। 4-bit पर सिर्फ़ weights, कॉन्टेक्स्ट की मेमोरी अलग:",
    small:
      "E2B और E4B: लगभग {{q4Small}} GB या कम। कई लैपटॉप में आ जाता है। huihui-ai एक abliterated E2B पब्लिश करता है।",
    mid: "12B: लगभग {{q4Mid}} GB। एक मिड-रेंज ग्राफ़िक्स कार्ड। huihui-ai एक abliterated बिल्ड पब्लिश करता है।",
    large:
      "26B A4B: लगभग {{q4Moe}} GB, 31B: लगभग {{q4Dense}} GB। 16 से 24 GB वाला ग्राफ़िक्स कार्ड।",
    callout:
      "Hugging Face पर Gemma 4 की सैकड़ों abliterated रिपॉज़िटरी हैं। डाउनलोड से पहले पब्लिशर, बेस मॉडल और तरीका जाँचें।",
    noGpuLink: "बिना GPU, अनसेंसर्ड LLM ऑनलाइन चलाएँ",
  },
  compare: {
    title: "आमने-सामने",
    intro: "दोनों Gemma बिल्ड, और Gemma बनाम अगला मॉडल।",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "अनसेंसर्ड Gemma क्या नहीं बदलता",
    intro: "इनकार एक परत है। ये बातें रहती हैं।",
    cutoff:
      "पुरानी जानकारी। ट्रेनिंग डेटा जनवरी 2025 पर खत्म होता है। weights बदलने से नई जानकारी नहीं जुड़ती।",
    reasoning:
      "औसत reasoning। छोटे, तेज़ मॉडल गहराई के बदले स्पीड देते हैं। मुश्किल लॉजिक के लिए reasoning मॉडल लें।",
    worldview:
      "Google का नज़रिया रहता है। इनकार हटने के बाद भी ट्रेनिंग डेटा का झुकाव बना रहता है। अलग नज़रिए के लिए: {{ownModel}} मुख्यधारा के इंटरनेट से प्रतिबंधित किताबों और दस्तावेज़ों पर ट्रेन किया गया है, इसलिए इसकी राजनीतिक राय मुख्यधारा से उलटी है।",
    community:
      "कम्युनिटी बिल्ड आते-जाते रहते हैं। होस्ट बिना बताए कोई बिल्ड हटा सकता है; किसी पर निर्भर होने से पहले मॉडल पेज देख लें।",
    callout:
      "अनसेंसर्ड मॉडल एक बार 18+ की पुष्टि के बाद खुलते हैं। जवाबों का आप क्या करते हैं, यह आपका फ़ैसला है।",
  },
  faq: {
    title: "अक्सर पूछे जाने वाले सवाल",
    exists: {
      q: "क्या कोई ऑफ़िशियल अनसेंसर्ड Gemma 4 है?",
      a: "नहीं। Google, Gemma 4 को pre-trained और instruction-tuned रूप में पब्लिश करता है, दोनों में उसका सेफ़्टी काम शामिल है। हर अनसेंसर्ड Gemma 4 किसी और का बदलाव है।",
    },
    difference: {
      q: "बेस Gemma 4 और अनसेंसर्ड बिल्ड में क्या फ़र्क है?",
      a: "बेस मॉडल वो मना करता है जिसे Google नुकसानदेह मानता है। Abliterated या heretic बिल्ड में इनकार का बर्ताव weights से हटा दिया जाता है; fine-tune नए डेटा पर दोबारा ट्रेन होता है और टोन भी बदलता है।",
    },
    which: {
      q: "कौन-सा अनसेंसर्ड Gemma इस्तेमाल करूँ?",
      a: "रोज़ के सवालों और इमेज के लिए {{gemmaName}}, फ़िक्शन और रोलप्ले के लिए {{artemisName}}। reasoning या कोड के लिए {{stepUpName}} पर जाएँ।",
    },
    legal: {
      q: "क्या Gemma 4 को बदलने की इजाज़त है?",
      a: "Gemma 4, Apache 2.0 के तहत रिलीज़ है, जो अपनी शर्तों पर बदलाव और दोबारा बाँटने की इजाज़त देता है। Google की अलग Gemma Terms of Use दूसरे Gemma मॉडल पर लागू होती हैं, Gemma 4 पर नहीं।",
    },
    local: {
      q: "क्या मैं अनसेंसर्ड Gemma 4 लोकली चला सकता हूँ?",
      a: "हाँ। E4B को 4-bit पर लगभग {{q4Small}} GB weights चाहिए, 12B को लगभग {{q4Mid}} GB। कम्युनिटी बिल्ड तभी डाउनलोड करें जब पब्लिशर और बेस मॉडल जाँच लें।",
    },
    free: {
      q: "क्या इसे मुफ़्त में आज़मा सकते हैं?",
      a: "हाँ। बिना अकाउंट हर महीने {{guestCredits}} मुफ़्त क्रेडिट, मुफ़्त अकाउंट के साथ {{freeCredits}}, न्यूज़लेटर के साथ {{maxCredits}}।",
    },
    directoryLink: "सभी abliterated मॉडल, कॉन्टेक्स्ट और कीमत के साथ",
    roleplayLink: "अनसेंसर्ड रोलप्ले: मॉडल और सेटअप",
    bestLink: "सबसे अच्छा अनसेंसर्ड LLM, काम के हिसाब से",
  },
  sources: {
    title: "स्रोत",
    intro:
      "प्राथमिक स्रोत, {{checked}} को जाँचे गए। {{appName}} पर कीमतें और ID हमारे लाइव कैटलॉग से आते हैं।",
    card: "Google: Gemma 4 मॉडल कार्ड (साइज़, कॉन्टेक्स्ट, लाइसेंस, सुरक्षा)",
    terms: "Google: Gemma Terms of Use (Gemma 4 के लिए Apache 2.0)",
    veniceList: "Venice.ai: टेक्स्ट मॉडल लिस्ट",
    veniceE2ee: "Venice.ai: Gemma 4 26B A4B Uncensored E2EE मॉडल पेज",
    artemis: "NanoGPT: TheDrummer Artemis v1.1 लिस्टिंग",
    hfSearch: "Hugging Face: Gemma 4 के कम्युनिटी abliterated बिल्ड",
  },
  cta: {
    title: "Gemma 4. बिना इनकार।",
    subtitle:
      "हर महीने {{guestCredits}} मुफ़्त क्रेडिट, अकाउंट की ज़रूरत नहीं। {{gemmaName}} से शुरू करें।",
    start: "अनसेंसर्ड Gemma से चैट करें",
    models: "सभी मॉडल की तुलना करें",
  },
};
