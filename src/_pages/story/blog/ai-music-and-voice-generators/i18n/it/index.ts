import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Musica, voce e trascrizione con l’IA | {{appName}}",
    description:
      "{{musicCount}} modelli musicali IA, {{voiceCount}} voci di sintesi, {{sttCount}} modelli di trascrizione. Alternative a Suno con prezzi reali per clip e minuto. Crediti gratis.",
    category: "Confronto tra modelli",
    imageAlt:
      "{{appName}}: modelli IA per musica, voce e trascrizione a confronto",
    keywords:
      "generatore di musica IA, alternativa a Suno, generatore di canzoni IA, generatore di basi IA, Lyria 3, ElevenLabs Music, Sonauto, MusicGen, sintesi vocale IA, generatore di voci IA, generatore di voci IA con crediti gratis, voci text to speech, alternativa a ElevenLabs, Kokoro TTS, Gemini TTS, speech to text, trascrizione IA, Whisper, Whisper Large V3, Deepgram Nova-2, GPT-4o Mini Transcribe, {{appName}}",
  },
  hero: {
    backToBlog: "Torna al blog",
    category: "Confronto tra modelli",
    readTime: "11 min di lettura",
    title: "Canzoni, basi, voci e trascrizioni. Un solo account.",
    subtitle:
      "{{musicCount}} modelli musicali, {{voiceCount}} voci e {{sttCount}} modelli di trascrizione con un solo saldo su {{appName}}. Quanto costano davvero per clip, minuto e ora, e quale scegliere per ogni lavoro.",
  },
  intro: {
    lead: "Un'app per la musica. Un'app per la voce. Un'app per la trascrizione. Tre abbonamenti, tre login, tre mucchi di crediti che scadono. E tu volevi solo un jingle, un voiceover e una trascrizione.",
    p2: "{{appName}} offre {{modelCount}} modelli audio di {{labCount}} laboratori su un unico saldo di crediti. Ogni numero qui sotto arriva in tempo reale dal nostro registro modelli: durate, voci, livelli, prezzi reali. Quattro lavori, quattro risposte:",
    songs:
      "Canzoni con voce: Sonauto, ElevenLabs Music, Lyria 3 Pro. Clip fino a {{longestMusic}} secondi.",
    beats: "Basi e strumentali: MusicGen Stereo, ModelsLab Music Gen, Lyria 3.",
    voiceovers:
      "Voiceover e lettura ad alta voce: {{voiceCount}} voci, da {{cheapVoiceMinute}} a {{priceyVoiceMinute}} per minuto di parlato.",
    transcription:
      "Trascrizione: {{sttCount}} modelli, da {{cheapSttHour}} a {{priceySttHour}} per ora di audio.",
  },
  tiers: {
    mainstream: "Mainstream",
    open: "Aperto",
    uncensored: "Senza censura",
  },
  music: {
    title: "Generatore di musica IA: tutti i {{musicCount}} modelli",
    intro:
      "Dalla clip più economica. I prezzi includono il nostro ricarico del {{markup}}%. 1 credito = {{creditValue}}.",
    colModel: "Modello",
    colLength: "Durata della clip",
    colTier: "Livello",
    colCredits: "Crediti / clip",
    colPrice: "Prezzo / clip",
    lengthChoice: "{{lengths}} s",
    lengthFixed: "{{seconds}} s",
    footnote:
      "Un prezzo per clip, qualunque durata tu scelga. Se chiedi una durata che il modello non offre, la richiesta passa a quella più vicina disponibile.",
    factLine: "{{credits}} crediti ({{price}}) per clip · {{length}}",
    picks: {
      songs: {
        title: "Canzoni con voce",
        body: "Una voce e un ritornello. Descrivi il genere, l'atmosfera, la voce e di cosa parla la canzone. Questi modelli sono fatti per canzoni cantate.",
      },
      beats: {
        title: "Basi e strumentali",
        body: "Musica di sottofondo, loop per un video, una base su cui rappare. Niente voce. Indica genere, tempo e strumenti: «lo-fi hip hop, 85 bpm, pianoforte impolverato, fruscio di vinile».",
      },
      short: {
        title: "Clip brevi, stacchi, jingle",
        body: "Intro, suoni di notifica, lo stacco di un podcast. Brevi ed economici. Fanne dieci, tienine uno.",
      },
    },
    suno: "Cerchi un'alternativa a Suno? Suno e Udio non sono su {{appName}}. Al loro posto trovi {{musicCount}} modelli musicali su un unico saldo, da {{cheapMusicPrice}} a clip, senza abbonamenti in più. Il limite, detto onestamente: le clip si fermano a {{longestMusic}} secondi. Per brani completi da tre minuti servono ancora le app dedicate alle canzoni.",
    toolLink: "Apri il generatore di musica",
  },
  voices: {
    title: "Sintesi vocale IA: {{voiceCount}} voci a confronto",
    intro:
      "Dalla più economica. Si paga a carattere di testo. L'ultima colonna stima un minuto di parlato a circa {{charsPerMinute}} caratteri.",
    colVoice: "Voce",
    colCharacter: "Timbro",
    colTier: "Livello",
    colCredits: "Crediti / 1.000 caratteri",
    colMinute: "Circa 1 min di parlato",
    gender: {
      male: "Maschile",
      female: "Femminile",
      neutral: "Neutra",
    },
    style: {
      conversational: "colloquiale",
      warm: "calda",
      deep: "profonda",
      expressive: "espressiva",
      calm: "calma",
      friendly: "amichevole",
      authoritative: "autorevole",
      clear: "chiara",
      soft: "morbida",
      steady: "pacata",
      confident: "sicura",
      british: "britannica",
      lively: "vivace",
      bright: "luminosa",
      upbeat: "allegra",
    },
    footnote:
      "Le tariffe includono il nostro ricarico del {{markup}}%. Il minuto è una stima: chi parla in fretta e le parole lunghe la spostano. Paghi i caratteri che invii, non i secondi che ricevi.",
    factLine:
      "{{credits}} crediti / 1.000 caratteri · circa {{minute}} al minuto · {{character}}",
    picks: {
      everyday: {
        title: "Lettura ad alta voce di tutti i giorni",
        body: "Pulita, chiara, abbastanza economica da lasciarla sempre accesa. {{defaultVoice}} è la voce predefinita per leggere ad alta voce le risposte.",
      },
      natural: {
        title: "La più naturale: voiceover da pubblicare",
        body: "Gamma emotiva, ritmo umano. Per narrazioni su YouTube, spot, estratti di audiolibri. Sono le voci più care della lista, quindi finisci il copione e genera una volta sola.",
      },
      multilingual: {
        title: "Tante lingue, una sola voce",
        body: "Le voci Gemini parlano oltre 100 lingue e seguono le indicazioni di interpretazione: più lenta, sussurrata, entusiasta.",
      },
      expressive: {
        title: "Personaggi e narrazione",
        body: "Più dramma, più gamma. Pensate per la narrativa, i personaggi dei videogiochi, le scene di roleplay.",
      },
      budget: {
        title: "La più economica, senza censura",
        body: "Kokoro è un modello open-weight da 82M. {{uncensoredVoiceCount}} voci Kokoro stanno nel nostro livello senza censura: leggono il tuo copione così com'è scritto, senza rifiuti. Sono anche le voci più economiche della piattaforma.",
      },
    },
    languages:
      "Tutte le voci qui sono ottimizzate per l'inglese. Le voci Gemini gestiscono oltre 100 lingue. Le altre possono leggere altre lingue, spesso con un accento. Prova una frase prima di generare un copione intero.",
    toolLink: "Apri la sintesi vocale",
  },
  stt: {
    title: "Trascrizione IA: {{sttCount}} modelli speech to text",
    intro:
      "Dal più economico al minuto. Si paga a secondo di audio. I prezzi includono il nostro ricarico del {{markup}}%.",
    colModel: "Modello",
    colTier: "Livello",
    colCredits: "Crediti / minuto",
    colHour: "Prezzo / ora",
    footnote:
      "Quando un provider comunica il costo effettivo di un lavoro, addebitiamo quel costo più il ricarico. L'addebito finale può discostarsi leggermente dalla tabella.",
    factLine: "{{credits}} crediti / minuto · {{hour}} all'ora",
    picks: {
      cheapest: {
        title: "Il più economico: ore di audio per pochi centesimi",
        body: "Whisper open-weight, 99 lingue. A questa tariffa un abbonamento copre circa {{subSttHours}} ore di audio.",
      },
      accuracy: {
        title: "Prima di tutto la precisione",
        body: "Meno parole sbagliate, riconoscimento della lingua migliore. Per interviste, citazioni, tutto ciò che pubblichi. {{defaultStt}} è il predefinito per l'input vocale.",
      },
      languages: {
        title: "Tante lingue",
        body: "Whisper copre 99 lingue, Nemotron 40 varianti locali. Voxtral è il modello di trascrizione di Mistral, pensato per registrazioni fino a 10 minuti.",
      },
      fast: {
        title: "Veloce e resistente al rumore",
        body: "Bassa latenza, regge negli ambienti rumorosi. Pensato per note vocali rapide e dettatura.",
      },
    },
    toolLink: "Apri lo speech to text",
  },
  chat: {
    title: "Come funziona in chat",
    intro:
      "Nessuna app separata. Musica, voce e trascrizione vivono dentro ogni chat su {{appName}}.",
    steps: {
      song: {
        title: "Chiedi una canzone",
        body: "Scrivi «crea un'intro synthwave di 30 secondi per il mio podcast». L'IA chiama il generatore di musica con il modello musicale della tua skill, {{defaultMusic}} se non l'hai cambiato. Per cambiare, nomina un altro modello nel prompt.",
      },
      voice: {
        title: "Ascolta qualsiasi risposta",
        body: "Premi l'icona dell'altoparlante su una risposta e viene letta ad alta voce con la voce della tua skill, {{defaultVoice}} di default. Puoi impostare una voce diversa per ogni skill.",
      },
      dictate: {
        title: "Parla invece di scrivere",
        body: "Tocca il microfono e parla. {{defaultStt}} trascrive le tue parole nel campo di testo, oppure la registrazione va direttamente ai modelli che capiscono l'audio.",
      },
      transcribe: {
        title: "Trascrivi file interi",
        body: "Riunioni, interviste, memo vocali: trascina fino a {{sttMaxFiles}} file nella pagina speech to text e scegli il modello.",
      },
      call: {
        title: "Modalità chiamata",
        body: "A mani libere. Tu parli, l'IA risponde a voce, tu rispondi di nuovo. Voce in entrata, voce in uscita, stesso saldo.",
      },
    },
    toolPages:
      "Vuoi il controllo totale? Ogni lavoro ha la sua pagina: scegli il modello o la voce, imposta la durata della clip, incolla un copione lungo.",
  },
  pricing: {
    title: "Quanto costano qui musica e voce con l'IA",
    intro:
      "Tre formule, un solo saldo. Ogni prezzo è quanto ci fattura il provider più il nostro ricarico. 1 credito = {{creditValue}}.",
    music:
      "Musica: un prezzo fisso per clip. Da {{cheapMusicCredits}} crediti ({{cheapMusicPrice}}) su {{cheapMusicName}} a {{priceyMusicCredits}} crediti ({{priceyMusicPrice}}) su {{priceyMusicName}}.",
    voice:
      "Voce: a carattere. Da {{cheapVoiceCredits}} crediti per 1.000 caratteri su {{cheapVoiceName}} a {{priceyVoiceCredits}} su {{priceyVoiceName}}.",
    stt: "Trascrizione: a secondo di audio. Da {{cheapSttCredits}} crediti al minuto su {{cheapSttName}} a {{priceySttCredits}} su {{priceySttName}}.",
    failed:
      "I crediti vengono scalati solo quando hai il risultato. Lavoro fallito, timeout, prompt rifiutato: non paghi niente.",
    free: "Gratis: {{guestCredits}} crediti al mese senza account, {{freeCredits}} con un account gratuito, {{maxCredits}} con la newsletter. Con {{freeCredits}} crediti fai {{freeClips}} clip su {{cheapMusicName}}, o circa {{freeVoiceMinutes}} minuti di {{cheapVoiceName}}.",
    sub: "Piani mensili: quattro taglie, a partire da {{subCredits}} crediti per {{subPrice}}.",
    pack: "Pacchetti di crediti: una ricarica per gli abbonati, {{packCredits}} crediti per {{packPrice}}. Non scadono mai. Metodi accettati al momento: {{payment}}.",
    link: "Vedi piani e pacchetti di crediti",
  },
  limits: {
    title: "I limiti, senza giri di parole",
    intro: "Conosci i paletti prima di spendere un credito.",
    musicLength:
      "Le clip musicali durano al massimo {{longestMusic}} secondi. Niente brani da tre minuti, niente estensione di una clip.",
    musicFlat:
      "Una clip costa uguale a qualsiasi durata. Le clip brevi sono il modo economico per provare un prompt, non uno sconto.",
    noSuno: "Niente Suno, niente Udio. Le loro API non sono su {{appName}}.",
    ttsLength:
      "La sintesi vocale accetta fino a {{ttsMaxChars}} caratteri per richiesta. Copioni più lunghi: dividili.",
    sttFiles:
      "La trascrizione accetta fino a {{sttMaxFiles}} file per richiesta, da {{sttMaxMb}} MB ciascuno.",
    noCloning:
      "Nessuna clonazione della voce. Scegli tra le voci della tabella. Non puoi caricare la tua.",
    filters:
      "Quasi tutti i modelli di musica e voce passano dalla moderazione del loro provider. Un prompt può essere rifiutato a monte. Quel rifiuto non costa niente.",
    callout:
      "Prima di pubblicare: controlla le condizioni del provider sull'uso commerciale di musica e voci generate. Le regole cambiano da laboratorio a laboratorio, e cambiano nel tempo.",
  },
  faq: {
    title: "FAQ",
    bestMusic: {
      q: "Qual è il miglior generatore di musica IA?",
      a: "Dipende dal brano. Canzoni con voce: Sonauto o ElevenLabs Music. Brani brevi e rifiniti: Lyria 3 Pro. Basi e loop: MusicGen Stereo. Il più economico: {{cheapMusicName}} a {{cheapMusicPrice}} a clip. Tutti i {{musicCount}} girano su un unico saldo {{appName}}, quindi cambi a ogni clip.",
    },
    suno: {
      q: "Esiste una buona alternativa a Suno?",
      a: "Per canzoni brevi e basi sì: Sonauto, ElevenLabs Music e Lyria 3 di Google girano qui su un unico saldo, da {{cheapMusicPrice}} a clip, senza abbonamenti in più. Per canzoni complete da tre minuti non ancora: qui le clip si fermano a {{longestMusic}} secondi.",
    },
    vocals: {
      q: "L'IA può fare canzoni con la voce?",
      a: "Sì. Chiedi una canzone a Sonauto, ElevenLabs Music o Lyria 3 Pro e descrivi il tema, l'atmosfera e la voce. I modelli strumentali come MusicGen Stereo fanno musica senza voce.",
    },
    bestVoice: {
      q: "Quale generatore di voci IA suona più naturale?",
      a: "Per la lettura quotidiana ad alta voce, le voci OpenAI come {{defaultVoice}} suonano pulite e costano poco. Le più espressive: xAI Eve e Inworld. Per molte lingue: Gemini. Per il prezzo più basso e voce senza censura: Kokoro.",
    },
    free: {
      q: "Esiste un generatore di voci IA con crediti gratuiti?",
      a: "Sì. {{guestCredits}} crediti gratuiti al mese senza account, {{freeCredits}} con un account gratuito, {{maxCredits}} con la newsletter. Su {{cheapVoiceName}} sono circa {{freeVoiceMinutes}} minuti di parlato. Gli stessi crediti pagano anche musica e trascrizione.",
    },
    transcribeCost: {
      q: "Quanto costa la trascrizione con l'IA?",
      a: "Da {{cheapSttHour}} per ora di audio su {{cheapSttName}} a {{priceySttHour}} su {{priceySttName}}. Si paga a secondo. I lavori falliti non costano niente.",
    },
    cloning: {
      q: "Posso clonare la mia voce?",
      a: "No. {{appName}} offre {{voiceCount}} voci pronte. Niente clonazione, niente caricamento della tua voce.",
    },
    uncensored: {
      q: "Esiste un modello di sintesi vocale senza censura?",
      a: "Sì. {{uncensoredVoiceCount}} voci Kokoro rientrano nel nostro livello senza censura: un modello open-weight senza censura che legge i testi così come sono scritti. La maggior parte dei modelli musicali e le altre voci passano attraverso i filtri del loro fornitore.",
    },
    modelsLink: "Sfoglia tutti i modelli con specifiche e prezzi",
    imageLink:
      "Generatore di immagini IA senza censura: tutti i modelli e il prezzo per immagine",
    videoLink: "Ti serve anche il video? I generatori video IA a confronto",
    pricingLink: "Vedi piani e prezzi",
  },
  partners: {
    body: "Fai musica, podcast o voiceover? Il programma partner di {{appName}} ti paga una quota ricorrente di ogni pagamento che porti.",
    link: "Entra nel programma partner",
  },
  cta: {
    title: "Scegli un modello. Premi play.",
    subtitle:
      "Canzoni, basi, voci e trascrizioni da un unico saldo. Inizia con {{guestCredits}} crediti gratuiti, senza account.",
    music: "Crea musica",
    voice: "Genera una voce",
    transcribe: "Trascrivi un audio",
    models: "Sfoglia tutti i modelli",
  },
};
