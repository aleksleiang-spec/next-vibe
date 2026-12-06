import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Powiadomienia ops",
  template: {
    signup: {
      name: "Nowa rejestracja (ops)",
      description:
        "Mail ops dla każdego nowego konta: źródło, strona wejścia, ścieżka rejestracji i sygnały ryzyka.",
    },
    subscription: {
      name: "Nowa subskrypcja (ops)",
      description:
        "Mail ops dla nowych, powracających, przeniesionych i zmienionych planów ze źródłem i przychodem.",
    },
    pack: {
      name: "Zakup pakietu kredytów (ops)",
      description:
        "Mail ops dla każdej sprzedaży pakietu kredytów ze źródłem i łącznym przychodem.",
    },
  },
  title: {
    signup: "Nowa rejestracja",
    subscriptionNew: "Nowa subskrypcja",
    subscriptionReturning: "Powracający subskrybent",
    subscriptionRenewal: "Subskrypcja odnowiona",
    subscriptionSwitch: "Plan przeniesiony do nowego dostawcy",
    subscriptionChange: "Zmiana planu",
    pack: "Sprzedany pakiet kredytów",
  },
  subject: {
    signup:
      "Nowa rejestracja: {{flow}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionNew:
      "Nowa sub: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionReturning:
      "Powrót sub: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionRenewal:
      "Odnowienie: {{offer}} {{amount}} via {{provider}} | {{country}}",
    subscriptionSwitch:
      "Przeniesienie: {{offer}} {{previous}} -> {{provider}} {{amount}} | {{country}}",
    subscriptionChange:
      "Zmiana planu: {{previous}} -> {{offer}} via {{provider}} | {{country}}",
    pack: "Pakiet: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
  },
  preview: "{{source}} -> {{landing}}",
  section: {
    who: "Kto",
    source: "Skąd przyszedł",
    value: "Wartość",
    risk: "Ryzyko",
  },
  row: {
    user: "Użytkownik",
    offer: "Kupił",
    payment: "Płatność",
    previous: "Wcześniej",
    firstSource: "Pierwszy kontakt",
    landing: "Strona wejścia",
    referrer: "Odsyłacz",
    lastCampaign: "Ostatni kontakt z kampanii",
    lastPage: "Ostatnia strona przed zakupem",
    signupPath: "Rejestracja",
    localeCountry: "Język / kraj",
    device: "Urządzenie",
    timeline: "Oś czasu",
    purchases: "Wcześniejsze zakupy",
    revenue: "Łączny przychód",
    balance: "Saldo kredytów",
    firstModel: "Pierwszy model",
    topModel: "Najczęściej używany model",
    abuse: "Sygnały",
    admin: "Admin",
  },
  value: {
    signupAt: "rejestracja {{date}}",
    paymentVia: "{{amount}} przez {{provider}}",
    none: "brak",
    unknown: "nieznane",
    noLanding: {
      api: "rejestracja przez API lub skrypt, bez wizyty w przeglądarce",
      noVisit: "brak zapisanej wizyty w przeglądarce",
      noLead: "brak powiązanego leada",
    },
    direct: "Bezpośrednio",
    firstVisit: "pierwsza wizyta {{date}}",
    signup: "rejestracja +{{duration}}",
    payment: "płatność +{{duration}}",
    purchases: "{{count}} przed tym",
    topModel: "{{model}} ({{credits}} kredytów)",
    openUser: "Otwórz użytkownika",
    openBilling: "Rozliczenia",
    signupVia: "{{flow}}: {{path}}",
  },
  sourceKind: {
    search: "wyszukiwarka",
    ai: "asystent AI",
    referral: "kod polecający",
    campaign: "kampania",
    website: "strona",
    direct: "bezpośrednio",
  },
  abuse: {
    disposable: "jednorazowa domena e-mail",
    sharedNetwork: "dzieli sieć z {{count}} innymi kontami",
    hosting: "sieć hostingowa / VPN (ASN {{asn}})",
  },
  footer: "Wewnętrzny mail ops. Bez adresów IP, e-mail zamaskowany.",
};
