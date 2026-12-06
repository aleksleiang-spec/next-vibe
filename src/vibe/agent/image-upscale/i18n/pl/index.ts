import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    image: "Obraz",
    upscale: "Powiększanie",
    ai: "AI",
  },
  post: {
    title: "Powiększ obraz",
    titleShort: "Powiększ",
    dynamicTitle: "Powiększenie {{scale}}x",
    description:
      "Powiększa obraz do 2x lub 4x rozdzielczości i wyostrza drobne detale bez zmiany treści. Podaj inputMediaUrl (imageUrl zwrócony przez generate_image, bezwzględny adres HTTP(S) obrazu albo ścieżkę pliku z magazynu lub Cortexu) oraz scale (2 lub 4, domyślnie 2). Obraz musi mieć co najmniej 256x256 pikseli. Zwraca imageUrl, width, height i creditCost.",
    form: {
      title: "Powiększ obraz",
      description: "Wybierz obraz i skalę",
    },
    inputMediaUrl: {
      label: "Adres obrazu",
      description:
        "Obraz do powiększenia: link do pliku PNG, JPEG lub WebP albo jeden z Twoich wygenerowanych obrazów.",
      placeholder: "https://",
    },
    scale: {
      label: "Skala powiększenia",
      description:
        "2x podwaja szerokość i wysokość, 4x zwiększa je czterokrotnie; bardzo duże obrazy są ograniczane do około 16 megapikseli.",
      x2: "2x",
      x4: "4x",
    },
    backButton: {
      label: "Wstecz",
    },
    submitButton: {
      label: "Powiększ obraz",
      loadingText: "Powiększanie...",
    },
    response: {
      imageUrl: "Powiększony obraz",
      creditCost: "Zużyte kredyty",
      width: "Szerokość w pikselach",
      height: "Wysokość w pikselach",
    },
    errors: {
      validation_failed: {
        title: "Sprawdź dane",
        description: "Dodaj adres obrazu i wybierz 2x lub 4x.",
      },
      network_error: {
        title: "Błąd sieci",
        description: "Nie udało się połączyć z usługą powiększania.",
      },
      unauthorized: {
        title: "Wymagane logowanie",
        description: "Zaloguj się, aby powiększać obrazy.",
      },
      forbidden: {
        title: "Brak dostępu",
        description: "Nie masz uprawnień do tego narzędzia.",
      },
      not_found: {
        title: "Nie znaleziono obrazu",
        description: "Nie udało się znaleźć obrazu.",
      },
      server_error: {
        title: "Błąd serwera",
        description: "Coś poszło nie tak podczas powiększania obrazu.",
      },
      unknown_error: {
        title: "Nieznany błąd",
        description: "Nie udało się powiększyć obrazu.",
      },
      unsaved_changes: {
        title: "Niezapisane zmiany",
        description: "Najpierw zapisz zmiany.",
      },
      conflict: {
        title: "Konflikt",
        description: "Inne żądanie zmieniło to w tym samym czasie.",
      },
      providerUnavailable:
        "Powiększanie nie jest teraz dostępne na tym serwerze.",
      imageUnavailable:
        "Obraz jest niedostępny. Został usunięty albo należy do czatu, którego nie możesz otworzyć. Użyj obrazu z tego czatu lub wgraj go ponownie.",
      imageUnreachable:
        "Nie udało się pobrać obrazu z {{host}} (status {{status}}). Użyj bezpośredniego linku do pliku obrazu.",
      notAnImage: "Ten plik nie jest obrazem PNG, JPEG ani WebP.",
      tooSmall:
        "Obraz ma {{width}}x{{height}} pikseli. Do powiększenia potrzeba co najmniej 256x256.",
      tooLarge: "Plik obrazu jest większy niż {{limit}} MB.",
      upscaleFailed: "Nie udało się powiększyć obrazu: {{error}}",
      contentRejected: "Dostawca odrzucił ten obraz.",
      noImage: "Dostawca nie zwrócił obrazu. Nie pobraliśmy kredytów.",
    },
    success: {
      title: "Obraz powiększony",
      description: "Twój większy i ostrzejszy obraz jest gotowy.",
    },
  },
  widget: {
    perImage: "{{amount}} kred. / obraz",
    size: "{{width}} x {{height}} px",
    download: "Pobierz",
    creating: "Powiększamy Twój obraz...",
    open: "Otwórz w pełnym rozmiarze",
  },
};
