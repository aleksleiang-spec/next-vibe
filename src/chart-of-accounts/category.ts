/**
 * Category definition for the Accounting module.
 * Covers chart of accounts, journal entries, ledger reports, and accounting periods.
 */

import type { CategoryDefinition } from "next-vibe/help-tool/category-types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";

import { ACCOUNTING_DASHBOARD_ALIAS } from "@/chart-of-accounts/dashboard/constants";
import { USER_ME_ALIAS } from "@/user/private/me/constants";

export const category: CategoryDefinition = {
  key: "accounting",
  job: "close-month",
  space: "accounting",
  label: {
    "en-US": "Accounting",
    "en-GLOBAL": "Accounting",
    "de-DE": "Buchhaltung",
    "pl-PL": "Księgowość",
    "fr-FR": "Comptabilité",
    "it-IT": "Contabilità",
    "es-ES": "Contabilidad",
    "sk-SK": "Účtovníctvo",
    "hi-IN": "अकाउंटिंग",
    "pt-BR": "Contabilidade",
    "id-ID": "Akuntansi",
  },
  description: {
    "en-US": "Review journals, outstanding balances and open periods.",
    "de-DE": "Prüfen Sie Buchungen, offene Posten und Perioden.",
    "pl-PL": "Sprawdź zapisy księgowe, rozrachunki i otwarte okresy.",
    "fr-FR": "Consultez les écritures, les soldes et les périodes ouvertes.",
    "it-IT":
      "Consulti le registrazioni, le partite aperte e i periodi contabili.",
    "es-ES":
      "Revise los asientos, los saldos pendientes y los períodos abiertos.",
    "sk-SK":
      "Skontrolujte účtovné zápisy, neuhradené položky a otvorené obdobia.",
    "hi-IN": "जर्नल, बकाया बैलेंस और खुली अवधियाँ देखें।",
    "pt-BR": "Revise lançamentos, saldos pendentes e períodos em aberto.",
    "id-ID": "Tinjau jurnal, saldo tertunggak, dan periode terbuka.",
    "en-GLOBAL": "Review journals, outstanding balances and open periods.",
  },
  group: "business",
  icon: "receipt",
  order: 30,
  createActions: ["coa-journal-create", "coa-period-create"],
  landing: {
    actions: ["coa-setup", "coa-period-create", "coa-journal-create"],
    contextualActions: true,
    overview: { alias: "accounting-dashboard", scope: "company" },
    destinations: [
      "coa-account-list",
      "coa-journal-list",
      "coa-posting-review",
      "coa-trial-balance",
      "coa-profit-loss",
      "coa-balance-sheet",
      "coa-statutory-statements",
      "coa-receivables-aging",
      "coa-payables-aging",
      "coa-period-list",
      "coa-journal-export",
      "coa-exchange-rates",
    ],
    destinationDescriptions: {
      "coa-account-list": {
        "en-US": "Your full chart of accounts with live balances.",
        "en-GLOBAL": "Your full chart of accounts with live balances.",
        "de-DE": "Ihr vollständiger Kontenplan mit aktuellen Salden.",
        "pl-PL": "Pełny plan kont z aktualnymi saldami.",
        "fr-FR": "Votre plan comptable complet avec les soldes en cours.",
        "it-IT": "Il piano dei conti completo con i saldi aggiornati.",
        "es-ES": "Su plan de cuentas completo con saldos actuales.",
        "sk-SK": "Váš úplný účtový rozvrh s aktuálnymi zostatkami.",
        "hi-IN": "लाइव बैलेंस के साथ आपका पूरा चार्ट ऑफ़ अकाउंट्स।",
        "pt-BR": "Seu plano de contas completo com saldos em tempo real.",
        "id-ID": "Bagan akun lengkap Anda beserta saldo terkini.",
      },
      "coa-trial-balance": {
        "en-US": "Debits, credits and balance per account to verify the books.",
        "en-GLOBAL":
          "Debits, credits and balance per account to verify the books.",
        "de-DE": "Soll, Haben und Saldo je Konto zur Abstimmung der Bücher.",
        "pl-PL": "Obroty Wn, Ma i salda na każdym koncie do sprawdzenia ksiąg.",
        "fr-FR":
          "Débits, crédits et soldes par compte pour vérifier la balance.",
        "it-IT": "Dare, avere e saldo per conto per verificare la quadratura.",
        "es-ES": "Debe, haber y saldo por cuenta para comprobar el cuadre.",
        "sk-SK": "Obraty MD, D a zostatky účtov na kontrolu podvojnosti.",
        "hi-IN": "खातों का मिलान जांचने के लिए हर अकाउंट के डेबिट, क्रेडिट और बैलेंस।",
        "pt-BR":
          "Débitos, créditos e saldo por conta para conferir a escrituração.",
        "id-ID":
          "Debit, kredit, dan saldo per akun untuk memeriksa kesesuaian pembukuan.",
      },
      "coa-posting-review": {
        "en-US":
          "Check posted journals and invoice or bill links before close.",
        "en-GLOBAL":
          "Check posted journals and invoice or bill links before close.",
        "de-DE":
          "Gebuchte Einträge sowie Rechnungs- und Belegverknüpfungen vor dem Abschluss prüfen.",
        "pl-PL":
          "Sprawdź zaksięgowane wpisy oraz powiązania faktur przed zamknięciem okresu.",
        "fr-FR":
          "Vérifiez les écritures comptabilisées et les liens de factures avant clôture.",
        "it-IT":
          "Verifichi le scritture contabili e i collegamenti a fatture prima della chiusura.",
        "es-ES":
          "Revise los asientos contabilizados y los vínculos con facturas antes del cierre.",
        "sk-SK":
          "Skontrolujte zaúčtované zápisy a väzby na faktúry pred uzávierkou.",
        "hi-IN": "क्लोज़ से पहले पोस्ट किए जर्नल और इनवॉइस या बिल लिंक जांचें।",
        "pt-BR":
          "Verifique lançamentos contabilizados e vínculos com faturas e contas antes do fechamento.",
        "id-ID":
          "Periksa jurnal yang sudah diposting serta tautan faktur atau tagihan sebelum tutup buku.",
      },
      "coa-statutory-statements": {
        "en-US":
          "Balance sheet and P&L draft in your country's reporting layout.",
        "en-GLOBAL":
          "Balance sheet and P&L draft in your country's reporting layout.",
        "de-DE":
          "Entwurf für Bilanz und GuV im Gliederungsschema Ihres Landes.",
        "pl-PL":
          "Roboczy bilans i rachunek zysków i strat w układzie dla Twojego kraju.",
        "fr-FR":
          "Brouillon de bilan et compte de résultat selon le format de votre pays.",
        "it-IT":
          "Bozza di stato patrimoniale e conto economico nel formato del Paese.",
        "es-ES":
          "Borrador de balance y cuenta de resultados según el formato del país.",
        "sk-SK":
          "Návrh súvahy a výkazu ziskov a strát v predpísanom členení vašej krajiny.",
        "hi-IN": "आपके देश के रिपोर्टिंग फ़ॉर्मेट में बैलेंस शीट और P&L का ड्राफ़्ट।",
        "pt-BR":
          "Rascunho de balanço patrimonial e DRE no formato contábil do seu país.",
        "id-ID":
          "Draf neraca dan laporan laba rugi sesuai format pelaporan negara Anda.",
      },
      "coa-journal-export": {
        "en-US": "Export posted journal entries to CSV for your tax adviser.",
        "en-GLOBAL":
          "Export posted journal entries to CSV for your tax adviser.",
        "de-DE":
          "Gebuchte Journaleinträge als CSV für den Steuerberater exportieren.",
        "pl-PL": "Eksportuj zaksięgowane zapisy do CSV dla biura rachunkowego.",
        "fr-FR":
          "Exportez les écritures comptables en CSV pour votre comptable.",
        "it-IT": "Esporti le registrazioni in CSV per il commercialista.",
        "es-ES": "Exporte los asientos contabilizados a CSV para su asesor.",
        "sk-SK": "Exportujte zaúčtované zápisy do CSV pre účtovníka.",
        "hi-IN": "अपने टैक्स सलाहकार के लिए पोस्ट की गई जर्नल एंट्री CSV में एक्सपोर्ट करें।",
        "pt-BR":
          "Exporte lançamentos contabilizados em CSV para o seu contador.",
        "id-ID":
          "Ekspor entri jurnal yang sudah diposting ke CSV untuk konsultan pajak Anda.",
      },
      "coa-exchange-rates": {
        "en-US": "Daily ECB reference rates and manual FX overrides.",
        "en-GLOBAL": "Daily ECB reference rates and manual FX overrides.",
        "de-DE": "Tägliche EZB-Referenzkurse und manuelle Wechselkurse.",
        "pl-PL": "Dzienne kursy EBC oraz ręczne kursy walutowe.",
        "fr-FR": "Taux de référence BCE quotidiens et taux manuels.",
        "it-IT": "Tassi giornalieri BCE e cambi manuali.",
        "es-ES": "Tipos diarios del BCE y tipos de cambio manuales.",
        "sk-SK": "Denné kurzy ECB a manuálne výmenné kurzy.",
        "hi-IN": "दैनिक ECB रेफ़रेंस दरें और मैनुअल एक्सचेंज रेट।",
        "pt-BR":
          "Taxas diárias de referência do ECB e ajustes manuais de câmbio.",
        "id-ID": "Kurs referensi harian ECB dan penyesuaian kurs manual.",
      },
      "coa-journal-list": {
        "en-US":
          "Draft and posted entries, searchable by reference, source and date.",
        "en-GLOBAL":
          "Draft and posted entries, searchable by reference, source and date.",
        "de-DE":
          "Entwürfe und gebuchte Einträge, durchsuchbar nach Beleg, Quelle und Datum.",
        "pl-PL":
          "Szkice i zaksięgowane wpisy z wyszukiwaniem po numerze, źródle i dacie.",
        "fr-FR":
          "Écritures en brouillon et comptabilisées, filtrables par référence, source et date.",
        "it-IT":
          "Scritture in bozza e registrate, ricercabili per riferimento, origine e data.",
        "es-ES":
          "Asientos en borrador y contabilizados, buscables por referencia, origen y fecha.",
        "sk-SK":
          "Návrhy a zaúčtované zápisy s vyhľadávaním podľa dokladu, zdroja a dátumu.",
        "hi-IN": "ड्राफ़्ट और पोस्ट की गई एंट्री, रेफ़रेंस, स्रोत और तारीख से खोजें।",
        "pt-BR":
          "Lançamentos em rascunho e contabilizados, com busca por referência, origem e data.",
        "id-ID":
          "Entri draf dan yang sudah diposting, dapat dicari menurut referensi, sumber, dan tanggal.",
      },
      "coa-profit-loss": {
        "en-US": "Income, expenses and profit for the period.",
        "en-GLOBAL": "Income, expenses and profit for the period.",
        "de-DE": "Erträge, Aufwände und Gewinn im Zeitraum.",
        "pl-PL": "Przychody, koszty i zysk w okresie.",
        "fr-FR": "Produits, charges et résultat de la période.",
        "it-IT": "Ricavi, costi e utile del periodo.",
        "es-ES": "Ingresos, gastos y beneficio del periodo.",
        "sk-SK": "Výnosy, náklady a zisk za obdobie.",
        "hi-IN": "अवधि की आमदनी, खर्च और मुनाफ़ा।",
        "pt-BR": "Receitas, despesas e lucro no período.",
        "id-ID": "Pendapatan, beban, dan laba per periode.",
      },
      "coa-balance-sheet": {
        "en-US": "Assets, liabilities and equity on any date.",
        "en-GLOBAL": "Assets, liabilities and equity on any date.",
        "de-DE": "Vermögen, Schulden und Eigenkapital zu jedem Stichtag.",
        "pl-PL": "Aktywa, zobowiązania i kapitał na wybrany dzień.",
        "fr-FR": "Actif, passif et capitaux propres à la date choisie.",
        "it-IT": "Attività, passività e patrimonio netto a qualsiasi data.",
        "es-ES": "Activos, pasivos y patrimonio en cualquier fecha.",
        "sk-SK": "Aktíva, záväzky a vlastné imanie k ľubovoľnému dňu.",
        "hi-IN": "किसी भी तारीख पर एसेट, देनदारी और इक्विटी।",
        "pt-BR": "Ativos, passivos e patrimônio líquido em qualquer data.",
        "id-ID": "Aset, liabilitas, dan ekuitas pada tanggal mana pun.",
      },
      "coa-receivables-aging": {
        "en-US": "Customer invoices still unpaid, grouped by age.",
        "en-GLOBAL": "Customer invoices still unpaid, grouped by age.",
        "de-DE": "Offene Kundenrechnungen, nach Alter gruppiert.",
        "pl-PL": "Niezapłacone faktury klientów pogrupowane według wieku.",
        "fr-FR": "Factures clients impayées, classées par ancienneté.",
        "it-IT": "Fatture clienti non pagate, raggruppate per anzianità.",
        "es-ES": "Facturas de clientes pendientes, agrupadas por antigüedad.",
        "sk-SK": "Neuhradené faktúry zákazníkov zoskupené podľa veku.",
        "hi-IN": "अभी तक बिना पेमेंट के कस्टमर इनवॉइस, उम्र के हिसाब से ग्रुप किए।",
        "pt-BR":
          "Faturas de clientes ainda não pagas, agrupadas por tempo em aberto.",
        "id-ID":
          "Faktur pelanggan yang belum dibayar, dikelompokkan menurut umur piutang.",
      },
      "coa-payables-aging": {
        "en-US": "Supplier bills you still owe, grouped by due date.",
        "en-GLOBAL": "Supplier bills you still owe, grouped by due date.",
        "de-DE": "Offene Lieferantenrechnungen, nach Fälligkeit gruppiert.",
        "pl-PL": "Niezapłacone rachunki dostawców pogrupowane według terminu.",
        "fr-FR": "Factures fournisseurs à payer, classées par échéance.",
        "it-IT": "Fatture fornitori da pagare, raggruppate per scadenza.",
        "es-ES":
          "Facturas de proveedores pendientes, agrupadas por vencimiento.",
        "sk-SK": "Neuhradené faktúry dodávateľov zoskupené podľa splatnosti.",
        "hi-IN": "सप्लायर बिल जो अभी चुकाने बाकी हैं, ड्यू डेट के हिसाब से ग्रुप किए।",
        "pt-BR": "Contas de fornecedores a pagar, agrupadas por vencimento.",
        "id-ID":
          "Tagihan pemasok yang masih harus dibayar, dikelompokkan menurut jatuh tempo.",
      },
      "coa-period-list": {
        "en-US": "Open and close accounting periods.",
        "en-GLOBAL": "Open and close accounting periods.",
        "de-DE": "Buchungsperioden öffnen und abschließen.",
        "pl-PL": "Otwieraj i zamykaj okresy księgowe.",
        "fr-FR": "Ouvrez et clôturez les périodes comptables.",
        "it-IT": "Apra e chiuda i periodi contabili.",
        "es-ES": "Abra y cierre periodos contables.",
        "sk-SK": "Otvárajte a uzatvárajte účtovné obdobia.",
        "hi-IN": "अकाउंटिंग अवधियाँ खोलें और बंद करें।",
        "pt-BR": "Abra e feche períodos contábeis.",
        "id-ID": "Buka dan tutup periode akuntansi.",
      },
    },
  },
  defaultEntry: {
    [UserPermissionRole.ADMIN]: ACCOUNTING_DASHBOARD_ALIAS,
    [UserPermissionRole.CUSTOMER]: USER_ME_ALIAS,
    [UserPermissionRole.PUBLIC]: USER_ME_ALIAS,
  },
  subcategories: {
    Accounts: {
      icon: "book-open",
      order: 0,
      label: {
        "en-US": "Accounts",
        "en-GLOBAL": "Accounts",
        "de-DE": "Konten",
        "pl-PL": "Konta",
        "fr-FR": "Comptes",
        "it-IT": "Account",
        "es-ES": "Cuentas",
        "sk-SK": "Účty",
        "hi-IN": "अकाउंट",
        "pt-BR": "Contas",
        "id-ID": "Akun",
      },
    },
    Journal: {
      icon: "edit",
      order: 1,
      label: {
        "en-US": "Journal",
        "en-GLOBAL": "Journal",
        "de-DE": "Journal",
        "pl-PL": "Dziennik",
        "fr-FR": "Journal",
        "it-IT": "Libro giornale",
        "es-ES": "Libro diario",
        "sk-SK": "Účtovný denník",
        "hi-IN": "जर्नल",
        "pt-BR": "Diário",
        "id-ID": "Jurnal",
      },
    },
    Ledger: {
      icon: "bar-chart-2",
      order: 2,
      label: {
        "en-US": "Ledger",
        "en-GLOBAL": "Ledger",
        "de-DE": "Hauptbuch",
        "pl-PL": "Księga główna",
        "fr-FR": "Grand livre",
        "it-IT": "Libro mastro",
        "es-ES": "Libro mayor",
        "sk-SK": "Hlavná kniha",
        "hi-IN": "लेजर",
        "pt-BR": "Razão",
        "id-ID": "Buku Besar",
      },
    },
    Periods: {
      icon: "calendar",
      order: 3,
      label: {
        "en-US": "Periods",
        "en-GLOBAL": "Periods",
        "de-DE": "Perioden",
        "pl-PL": "Okresy",
        "fr-FR": "Périodes",
        "it-IT": "Periodi",
        "es-ES": "Períodos",
        "sk-SK": "Účtovné obdobia",
        "hi-IN": "अवधियाँ",
        "pt-BR": "Períodos",
        "id-ID": "Periode",
      },
    },
    Accounting: {
      icon: "settings",
      order: 4,
      label: {
        "en-US": "Setup",
        "en-GLOBAL": "Setup",
        "de-DE": "Einrichtung",
        "pl-PL": "Konfiguracja",
        "fr-FR": "Configuration",
        "it-IT": "Configurazione iniziale",
        "es-ES": "Configuración inicial",
        "sk-SK": "Nastavenie",
        "hi-IN": "सेटअप",
        "pt-BR": "Configuração",
        "id-ID": "Penyiapan",
      },
    },
  },
};
