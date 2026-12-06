import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    image: "Immagine",
    upscale: "Ingrandimento",
    ai: "IA",
  },
  post: {
    title: "Ingrandisci immagine",
    titleShort: "Ingrandisci",
    dynamicTitle: "Ingrandimento {{scale}}x",
    description:
      "Ingrandisce un'immagine a 2x o 4x la sua risoluzione e rende più nitidi i dettagli senza cambiarne il contenuto. Passa inputMediaUrl (un imageUrl restituito da generate_image, un URL immagine HTTP(S) assoluto o un percorso di archivio o di caricamento Cortex) e scale (2 o 4, predefinito 2). L'immagine deve avere almeno 256x256 pixel. Restituisce imageUrl, width, height e creditCost.",
    form: {
      title: "Ingrandisci immagine",
      description: "Scegli un'immagine e un fattore",
    },
    inputMediaUrl: {
      label: "URL dell'immagine",
      description:
        "L'immagine da ingrandire: un link a un file PNG, JPEG o WebP, oppure una delle tue immagini generate.",
      placeholder: "https://",
    },
    scale: {
      label: "Fattore di ingrandimento",
      description:
        "2x raddoppia larghezza e altezza. 4x le quadruplica; le immagini molto grandi si fermano a circa 16 megapixel.",
      x2: "2x",
      x4: "4x",
    },
    backButton: {
      label: "Indietro",
    },
    submitButton: {
      label: "Ingrandisci immagine",
      loadingText: "Ingrandimento...",
    },
    response: {
      imageUrl: "Immagine ingrandita",
      creditCost: "Crediti usati",
      width: "Larghezza in pixel",
      height: "Altezza in pixel",
    },
    errors: {
      validation_failed: {
        title: "Controlla i dati",
        description: "Aggiungi l'URL di un'immagine e scegli 2x o 4x.",
      },
      network_error: {
        title: "Errore di rete",
        description: "Impossibile raggiungere il servizio di ingrandimento.",
      },
      unauthorized: {
        title: "Accesso richiesto",
        description: "Accedi per ingrandire le immagini.",
      },
      forbidden: {
        title: "Non consentito",
        description: "Non hai il permesso di usare questo strumento.",
      },
      not_found: {
        title: "Immagine non trovata",
        description: "Non è stato possibile trovare l'immagine.",
      },
      server_error: {
        title: "Errore del server",
        description: "Qualcosa si è rotto durante l'ingrandimento.",
      },
      unknown_error: {
        title: "Errore sconosciuto",
        description: "Non è stato possibile ingrandire l'immagine.",
      },
      unsaved_changes: {
        title: "Modifiche non salvate",
        description: "Salva prima le modifiche.",
      },
      conflict: {
        title: "Conflitto",
        description:
          "Un'altra richiesta ha modificato questo elemento nello stesso momento.",
      },
      providerUnavailable:
        "L'ingrandimento non è disponibile su questo server in questo momento.",
      imageUnavailable:
        "L'immagine non è disponibile. È stata eliminata o appartiene a una chat che non puoi aprire. Usa un'immagine di questa chat o caricala di nuovo.",
      imageUnreachable:
        "Impossibile scaricare l'immagine da {{host}} (stato {{status}}). Usa un link diretto al file dell'immagine.",
      notAnImage: "Questo file non è un'immagine PNG, JPEG o WebP.",
      tooSmall:
        "L'immagine misura {{width}}x{{height}} pixel. Per ingrandirla servono almeno 256x256.",
      tooLarge: "Il file dell'immagine supera i {{limit}} MB.",
      upscaleFailed: "Non è stato possibile ingrandire l'immagine: {{error}}",
      contentRejected: "Il provider ha rifiutato questa immagine.",
      noImage:
        "Il provider non ha restituito alcuna immagine. Non ti è stato addebitato nulla.",
    },
    success: {
      title: "Immagine ingrandita",
      description: "La tua immagine, più grande e più nitida, è pronta.",
    },
  },
  widget: {
    perImage: "{{amount}} crediti / immagine",
    size: "{{width}} x {{height}} px",
    download: "Scarica",
    creating: "Sto ingrandendo la tua immagine...",
    open: "Apri a dimensione piena",
  },
};
