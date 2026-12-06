import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    soundEffects: "Zvukové efekty",
    audio: "Audio",
    generation: "Generovanie",
    ai: "AI",
  },
  post: {
    title: "Vytvoriť zvukový efekt",
    titleShort: "Zvukový efekt",
    dynamicTitle: "Zvuk: {{prompt}}",
    description:
      "Vytvorí krátky zvukový efekt z textového opisu: kroky, dážď, buchnutie dverí, kliknutie v rozhraní, výbuch, atmosféru. Nie na hudbu ani reč (na to slúži generate_music alebo prevod textu na reč). Zadaj durationSeconds (1-30, predvolene 5) a voliteľne model a loop. Vráti audioUrl, durationSeconds a creditCost.",
    form: {
      title: "Zvukový efekt",
      description: "Opíš zvuk a zvoľ dĺžku",
    },
    prompt: {
      label: "Opis zvuku",
      description:
        "Ako to má znieť? Uveď zdroj, priestor a náladu, napríklad silný dážď na plechovej streche, vzdialené hrmenie.",
      placeholder: "Silný dážď na plechovej streche, v diaľke hrmí...",
    },
    model: {
      label: "Model",
      description:
        "ID modelu zvukových efektov. Nechaj prázdne pre ElevenLabs Sound Effects v2.",
    },
    durationSeconds: {
      label: "Dĺžka v sekundách",
      description:
        "Dĺžka klipu v sekundách (1-30). Každý model má vlastné maximum; dlhšie požiadavky sa naň skrátia.",
    },
    loop: {
      label: "Plynulá slučka",
      description:
        "Klip končí tak, ako začína, takže sa dá opakovať bez medzery. Len ElevenLabs.",
    },
    backButton: {
      label: "Späť",
    },
    submitButton: {
      label: "Vytvoriť zvuk",
      loadingText: "Vytvára sa...",
    },
    response: {
      audioUrl: "Zvukový súbor",
      creditCost: "Použité kredity",
      generatedSeconds: "Dĺžka v sekundách",
    },
    errors: {
      validation_failed: {
        title: "Skontroluj zadanie",
        description: "Opíš zvuk a zvoľ dĺžku od 1 do 30 sekúnd.",
      },
      network_error: {
        title: "Chyba siete",
        description: "Služba zvukových efektov je nedostupná.",
      },
      unauthorized: {
        title: "Vyžaduje sa prihlásenie",
        description: "Prihlás sa a môžeš vytvárať zvukové efekty.",
      },
      forbidden: {
        title: "Nepovolené",
        description: "Na tento nástroj nemáš oprávnenie.",
      },
      not_found: {
        title: "Model sa nenašiel",
        description: "Tento model zvukových efektov neexistuje.",
      },
      server_error: {
        title: "Chyba servera",
        description: "Pri vytváraní zvuku sa niečo pokazilo.",
      },
      unknown_error: {
        title: "Neznáma chyba",
        description: "Zvuk sa nepodarilo vytvoriť.",
      },
      unsaved_changes: {
        title: "Neuložené zmeny",
        description: "Najprv ulož zmeny.",
      },
      conflict: {
        title: "Konflikt",
        description: "Iná požiadavka to zmenila v rovnakom čase.",
      },
      providerUnavailable:
        "{{model}} teraz na tomto serveri nie je dostupný. Vyber iný model.",
      promptTooLong: "{{model}} prijme najviac {{limit}} znakov. Skráť opis.",
      generationFailed: "Zvuk sa nepodarilo vytvoriť: {{error}}",
      contentRejected:
        "Poskytovateľ tento opis odmietol. Preformuluj ho a skús to znova.",
      noAudio: "Poskytovateľ nevrátil žiadny zvuk. Nič sme ti nestiahli.",
    },
    success: {
      title: "Zvuk je hotový",
      description: "Zvukový efekt si môžeš prehrať a stiahnuť.",
    },
  },
  widget: {
    perSecond: "Kredity za sekundu: {{amount}}",
    seconds: "{{count}} s",
    range: "{{min}} až {{max}} s",
    download: "Stiahnuť",
    creating: "Tvoj zvuk sa vytvára...",
  },
  models: {
    names: {
      ELEVENLABS_SFX_V2: "ElevenLabs Sound Effects v2",
      SONILO_SFX_V1_1: "Sonilo Sound Effects v1.1",
      MMAUDIO_V2: "MMAudio V2",
    },
  },
};
