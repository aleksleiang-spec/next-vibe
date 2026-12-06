import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    billing: "Fakturácia",
  },
  post: {
    title: "Vyúčtovanie nákladov poskytovateľa",
    titleShort: "Náklady poskytovateľa",
    description:
      "Zistí skutočné náklady OpenRouter pre požiadavky, ktoré skončili skôr, než prišla ich cena (zastavené, zlyhané, odoslané znova), a označí, ktoré sa dostali do kreditnej knihy. Používateľom sa tu nič neúčtuje.",
    container: {
      title: "Vyúčtovanie nákladov poskytovateľa",
      description: "Zistiť otvorené náklady generovania",
    },
    fields: {
      batchSize: {
        label: "Max. požiadaviek",
        description: "Horný limit požiadaviek na jeden beh",
      },
      dryRun: {
        label: "Skúšobný beh",
        description:
          "Len spočítať splatné požiadavky, nič nezisťovať ani nemeniť",
      },
    },
    response: {
      claimed: "Splatné požiadavky",
      settled: "Náklady známe",
      lookedUp: "Zistené v OpenRouter",
      retrying: "Skúsiť neskôr",
      notFound: "Nikdy neúčtované",
      failed: "Zisťovanie vzdané",
      ledgered: "V knihe",
      absorbedCostUsd: "Náklady mimo knihy ($)",
      executionTimeMs: "Čas behu (ms)",
    },
    success: {
      title: "Náklady vyúčtované",
      description: "Otvorené náklady generovania zistené",
    },
  },
  errors: {
    failed: "Vyúčtovanie nákladov poskytovateľa zlyhalo: {{error}}",
    server: {
      title: "Chyba vyúčtovania",
      description: "Vyúčtovanie nákladov poskytovateľa zlyhalo",
    },
  },
  task: {
    name: "Vyúčtovanie nákladov poskytovateľa",
    description:
      "Každých 10 minút: zistí skutočné náklady OpenRouter pre požiadavky, ktoré skončili bez ceny",
  },
};
