import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    image: "Obrázok",
    upscale: "Zväčšenie",
    ai: "AI",
  },
  post: {
    title: "Zväčšiť obrázok",
    titleShort: "Zväčšiť",
    dynamicTitle: "Zväčšenie {{scale}}x",
    description:
      "Zväčší obrázok na 2x alebo 4x pôvodného rozlíšenia a doostrí jemné detaily bez zmeny obsahu. Zadaj inputMediaUrl (imageUrl vrátenú z generate_image, absolútnu HTTP(S) URL obrázka alebo cestu k súboru v úložisku či v Cortexe) a scale (2 alebo 4, predvolene 2). Obrázok musí mať aspoň 256x256 pixelov. Vráti imageUrl, width, height a creditCost.",
    form: {
      title: "Zväčšiť obrázok",
      description: "Vyber obrázok a mieru zväčšenia",
    },
    inputMediaUrl: {
      label: "URL obrázka",
      description:
        "Obrázok na zväčšenie: odkaz na súbor PNG, JPEG alebo WebP, alebo jeden z tvojich vygenerovaných obrázkov.",
      placeholder: "https://",
    },
    scale: {
      label: "Miera zväčšenia",
      description:
        "2x zdvojnásobí šírku aj výšku, 4x ich zoštvornásobí; veľmi veľké obrázky sa obmedzia na približne 16 megapixelov.",
      x2: "2x",
      x4: "4x",
    },
    backButton: {
      label: "Späť",
    },
    submitButton: {
      label: "Zväčšiť obrázok",
      loadingText: "Zväčšuje sa...",
    },
    response: {
      imageUrl: "Zväčšený obrázok",
      creditCost: "Použité kredity",
      width: "Šírka v pixeloch",
      height: "Výška v pixeloch",
    },
    errors: {
      validation_failed: {
        title: "Skontroluj zadanie",
        description: "Pridaj URL obrázka a zvoľ 2x alebo 4x.",
      },
      network_error: {
        title: "Chyba siete",
        description: "Služba na zväčšovanie obrázkov je nedostupná.",
      },
      unauthorized: {
        title: "Vyžaduje sa prihlásenie",
        description: "Prihlás sa a môžeš zväčšovať obrázky.",
      },
      forbidden: {
        title: "Nepovolené",
        description: "Na tento nástroj nemáš oprávnenie.",
      },
      not_found: {
        title: "Obrázok sa nenašiel",
        description: "Obrázok sa nepodarilo nájsť.",
      },
      server_error: {
        title: "Chyba servera",
        description: "Pri zväčšovaní obrázka sa niečo pokazilo.",
      },
      unknown_error: {
        title: "Neznáma chyba",
        description: "Obrázok sa nepodarilo zväčšiť.",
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
        "Zväčšovanie teraz na tomto serveri nie je dostupné.",
      imageUnavailable:
        "Obrázok nie je dostupný. Bol vymazaný alebo patrí do chatu, ktorý nemôžeš otvoriť. Použi obrázok z tohto chatu alebo ho nahraj znova.",
      imageUnreachable:
        "Obrázok sa nepodarilo stiahnuť z {{host}} (stav {{status}}). Použi priamy odkaz na súbor obrázka.",
      notAnImage: "Tento súbor nie je obrázok PNG, JPEG ani WebP.",
      tooSmall:
        "Obrázok má {{width}}x{{height}} pixelov. Na zväčšenie potrebuje aspoň 256x256.",
      tooLarge: "Súbor obrázka je väčší ako {{limit}} MB.",
      upscaleFailed: "Obrázok sa nepodarilo zväčšiť: {{error}}",
      contentRejected: "Poskytovateľ tento obrázok odmietol.",
      noImage: "Poskytovateľ nevrátil žiadny obrázok. Nič sme ti nestiahli.",
    },
    success: {
      title: "Obrázok je zväčšený",
      description: "Tvoj väčší a ostrejší obrázok je pripravený.",
    },
  },
  widget: {
    perImage: "Kredity za obrázok: {{amount}}",
    size: "{{width}} x {{height}} px",
    download: "Stiahnuť",
    creating: "Tvoj obrázok sa zväčšuje...",
    open: "Otvoriť v plnej veľkosti",
  },
};
