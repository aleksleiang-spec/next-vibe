import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  // Main referral domain
  category: "Empfehlung",

  // Tags
  tags: {
    referral: "empfehlung",
    codes: "codes",
    earnings: "einnahmen",
    get: "abrufen",
    create: "erstellen",
    list: "liste",
  },

  // GET endpoint (get referral code)
  get: {
    title: "Empfehlungscode abrufen",
    titleShort: "Code abrufen",
    description: "Empfehlungscode-Details abrufen",
    form: {
      title: "Empfehlungscode-Details",
      description: "Empfehlungscode-Informationen anzeigen",
      limit: {
        label: "Limit",
        description: "Maximale Anzahl der zurückzugebenden Ergebnisse",
      },
      offset: {
        label: "Offset",
        description: "Anzahl der zu überspringenden Ergebnisse",
      },
    },
    response: {
      earnings: {
        id: "ID",
        earnerUserId: "Verdiener-Benutzer-ID",
        sourceUserId: "Quell-Benutzer-ID",
        transactionId: "Transaktions-ID",
        level: "Ebene",
        amountCents: "Betrag (Cent)",
        currency: "Währung",
        status: "Status",
        createdAt: "Erstellt am",
      },
      totalCount: "Gesamtanzahl",
    },
  },

  // POST endpoint (create referral code)
  post: {
    title: "Empfehlungscode erstellen",
    titleShort: "Code erstellen",
    description: "Neuen Empfehlungscode erstellen",
    form: {
      title: "Neuer Empfehlungscode",
      description:
        "Ein Code pro Zielgruppe. Discord, Blog, Freunde. Jeder wird einzeln getrackt.",
    },
    submit: {
      label: "Code erstellen",
      loading: "Wird erstellt...",
    },
  },

  // PUT endpoint (update referral code)
  put: {
    title: "Empfehlungscode aktualisieren",
    description: "Empfehlungscode-Einstellungen aktualisieren",
    form: {
      title: "Empfehlungscode aktualisieren",
      description: "Empfehlungscode-Eigenschaften ändern",
    },
  },

  // DELETE endpoint (deactivate referral code)
  delete: {
    title: "Empfehlungscode deaktivieren",
    description: "Empfehlungscode deaktivieren",
    form: {
      title: "Empfehlungscode deaktivieren",
      description: "Diesen Empfehlungscode deaktivieren",
    },
  },

  // Link to Lead endpoint
  linkToLead: {
    post: {
      title: "Empfehlung mit Lead verknüpfen",
      titleShort: "Lead verknüpfen",
      description: "Empfehlungscode vor der Anmeldung mit Lead verknüpfen",
      form: {
        title: "Empfehlungscode verknüpfen",
        description: "Empfehlungscode mit Ihrer Sitzung verknüpfen",
      },
    },
    success: {
      title: "Empfehlung verknüpft",
      description: "Empfehlungscode erfolgreich mit Ihrer Sitzung verknüpft",
    },
  },

  // Codes List endpoint
  codes: {
    list: {
      get: {
        title: "Empfehlungsprovisionen",
        titleShort: "Empfehlungsprovisionen",
        description:
          "Empfehlungsprovisionen einsehen. Plattformadministratoren sehen alle Partner.",
        form: {
          title: "Ihre Empfehlungscodes",
          description: "Ihre Empfehlungscodes anzeigen und verwalten",
        },
        response: {
          codes: {
            id: "ID",
            code: "Code",
            label: "Bezeichnung",
            currentVisitors: "Aktuelle Besucher",
            isActive: "Aktiv",
            createdAt: "Erstellt am",
            totalSignups: "Anmeldungen gesamt",
            totalRevenueCents: "Gesamtumsatz (Cents)",
            totalEarningsCents: "Gesamteinnahmen (Cents)",
          },
        },
      },
      success: {
        title: "Codes abgerufen",
        description: "Ihre Empfehlungscodes erfolgreich abgerufen",
      },
      widget: {
        loading: "Deine Codes werden geladen...",
        empty: "Du hast noch keinen Code",
        emptyHint:
          "Erstelle unten deinen ersten Code. Der Link ist sofort bereit.",
        copied: "Kopiert!",
        copy: "Link kopieren",
        visitors: "Besucher",
        signups: "Anmeldungen",
        revenue: "Umsatz",
        earnings: "Einnahmen",
        inactive: "Dieser Empfehlungscode ist inaktiv",
        conversionHint:
          "Jeder {{examplePrice}}/Monat-Abonnent bringt Ihnen {{exampleEarning}}/Monat - wiederkehrend",
        linkGen: "Eigener Link",
        linkGenPlaceholder: "Beliebige Seiten-URL einfügen...",
        linkGenHint:
          "Beliebige unbottled-Seiten-URL einfügen, um einen nachverfolgbaren Empfehlungslink zu erstellen",
        linkGenCopy: "Kopieren",
        linkGenCopied: "Kopiert!",
      },
    },
  },

  // Stats endpoint
  stats: {
    get: {
      title: "Empfehlungsstatistiken",
      titleShort: "Statistiken",
      description:
        "Deine Empfehlungen, Anmeldungen und Provisionen im Überblick.",
      form: {
        title: "Ihre Empfehlungsstatistiken",
        description: "Ihre Empfehlungsleistungsmetriken anzeigen",
      },
    },
    success: {
      title: "Statistiken abgerufen",
      description: "Ihre Empfehlungsstatistiken erfolgreich abgerufen",
    },
    widget: {
      emptyAdminMessage:
        "In der Übersicht sehen Sie die Aktivitäten des gesamten Programms.",
      loading: "Empfehlungsstatistik wird geladen",
      loadError: "Empfehlungsstatistik konnte nicht geladen werden",
      retry: "Erneut versuchen",
      emptyTitle: "Noch keine Empfehlungsaktivität",
      openCodes: "Empfehlungscodes öffnen",
      revenueCoverage:
        "Ursprüngliche Kaufbeträge für {{measured}} von {{total}} Käufen erfasst.",
      revenueUnavailable: "Nicht verfügbar",
      walletUnits: "{{amount}} Credits",
      adminNotice:
        "Diese Zahlen betreffen Ihre Empfehlungen. Die Übersicht zeigt das gesamte Programm.",
      openOverview: "Empfehlungsübersicht öffnen",
      emptyMessage:
        "Teilen Sie einen Empfehlungscode, um Anmeldungen und Provisionen zu erfassen.",
    },
    fields: {
      totalSignups: "Anmeldungen gesamt",
      totalSignupsDescription:
        "Anzahl der Nutzer, die sich mit Ihrem Empfehlungscode angemeldet haben",
      totalRevenue: "Erfasster Kaufwert",
      totalRevenueDescription:
        "Ursprüngliche Kaufbeträge in USD, auf denen Ihre Provisionen beruhen.",
      totalEarned: "Gesamt verdient",
      totalEarnedDescription:
        "Verdiente Credits einschließlich der Credits in der Rückerstattungsfrist.",
      availableBalance: "Verfügbares Guthaben",
      availableBalanceDescription:
        "Verfügbare Wallet-Credits nach Abzug reservierter Auszahlungen.",
      availableBalanceDescriptionLow:
        "Verfügbare Wallet-Credits nach Abzug reservierter Auszahlungen. Mindestauszahlung: {{minPayout}} Credits.",
      totalRevenueCredits: "Gesamtumsatz (Credits)",
      totalEarnedCredits: "Gesamt verdient (Credits)",
      totalPaidOutCredits: "Gesamt ausgezahlt (Credits)",
      availableCredits: "Verfügbare Credits",
    },
  },

  // Earnings List endpoint
  earnings: {
    confirm: {
      post: {
        title: "Empfehlungseinnahmen bestätigen",
        titleShort: "Einnahmen bestätigen",
        description:
          "Gibt Empfehlungseinnahmen frei, deren Rückerstattungsfrist abgelaufen ist. Läuft täglich.",
        container: {
          title: "Einnahmen-Bestätigung",
          description:
            "Ausstehende Einnahmen nach Ablauf der Rückerstattungsfrist",
        },
        response: {
          confirmedCount: "Bestätigt",
          failedCount: "Fehlgeschlagen",
        },
        success: {
          title: "Einnahmen bestätigt",
          description: "Fällige Empfehlungseinnahmen sind jetzt nutzbar",
        },
      },
      task: {
        description:
          "Wandelt Empfehlungseinnahmen nach Ablauf der Rückerstattungsfrist in Credits um",
      },
    },
    list: {
      get: {
        title: "Empfehlungsprovisionen",
        titleShort: "Empfehlungsprovisionen",
        description:
          "Empfehlungsprovisionen einsehen. Plattformadministratoren sehen alle Partner.",
        form: {
          title: "Ihre Empfehlungseinnahmen",
          description: "Ihre Einnahmen aus Empfehlungen anzeigen",
          targetUserId: "Partnerkonto",
          personal: "Nur meine Provisionen",
          limit: {
            label: "Zeilen pro Seite",
            description: "Wie viele Einnahmen pro Seite erscheinen",
          },
          offset: {
            label: "Beginnen bei",
            description: "Anzahl übersprungener Einnahmen",
          },
        },
        widget: {
          subtitle:
            "Provision aus Zahlungen deiner geworbenen Nutzer. Jede bleibt bis zum Ende der Rückerstattungsfrist in Wartezeit.",
          platformSubtitle:
            "Empfehlungsprovisionen aller Partner. Offene Provisionen werden nach Ablauf der Erstattungsfrist freigegeben.",
          platformEmptyHint:
            "Hier erscheinen Provisionen, sobald geworbene Kunden bezahlen.",
          direct: "Direkte Empfehlung",
          level: "Empfehlung Ebene {{level}}",
          empty: "Noch keine Einnahmen",
          emptyHint:
            "Sobald jemand zahlt, den du geworben hast, erscheint deine Provision hier.",
          loading: "Einnahmen werden geladen…",
          loadFailed: "Einnahmen konnten nicht geladen werden",
          retry: "Erneut versuchen",
          showing: "{{from}} bis {{to}} von {{total}}",
          previous: "Zurück",
          next: "Weiter",
          pageTotal: "Summe dieser Seite ({{currency}})",
          col: {
            partner: "Partner",
            date: "Datum",
            source: "Quelle",
            status: "Status",
            amount: "Provision",
          },
        },
      },
      success: {
        title: "Einnahmen abgerufen",
        description: "Ihre Empfehlungseinnahmen erfolgreich abgerufen",
      },
    },
  },

  // Form fields
  form: {
    fields: {
      code: {
        label: "Code",
        description: "Steht in deinem Link. 3-50 Zeichen.",
        placeholder: "z. B. ALEX10",
      },
      label: {
        label: "Notiz (nur für dich)",
        description: "Wo du ihn teilst.",
        placeholder: "z. B. YouTube-Bio",
      },
      description: {
        label: "Beschreibung",
        description: "Optionale Beschreibung",
        placeholder: "Beschreibung eingeben",
      },
      maxUses: {
        label: "Maximale Verwendungen",
        description: "Maximale Anzahl der Verwendungen dieses Codes",
        placeholder: "Leer lassen für unbegrenzt",
      },
      expiresAt: {
        label: "Ablaufdatum",
        description: "Wann dieser Code abläuft",
        placeholder: "Datum auswählen",
      },
      isActive: {
        label: "Aktiv",
        description: "Ob dieser Code derzeit aktiv ist",
      },
    },
  },

  // Response fields
  response: {
    id: "ID",
    code: "Code",
    label: "Bezeichnung",
    description: "Beschreibung",
    ownerUserId: "Besitzer Benutzer-ID",
    maxUses: "Maximale Verwendungen",
    currentUses: "Aktuelle Verwendungen",
    expiresAt: "Läuft ab am",
    isActive: "Aktiv",
    createdAt: "Erstellt am",
    updatedAt: "Aktualisiert am",
    referralCode: "Empfehlungscode",
    success:
      "🎉 Ihr Empfehlungscode ist bereit! Kopieren Sie den Link unten und verdienen Sie {{directPct}} Provision auf jedes Abonnement - plus Bonuseinnahmen aus deren Empfehlungen.",
    message: "Nachricht",
  },

  // Admin payout management
  admin: {
    payouts: {
      manual: {
        title: "Manuelle Empfehlungsauszahlung erfassen",
        submit: "Auszahlung erfassen",
        description:
          "Erfassen Sie eine bereits geleistete Zahlung. Der Betrag wird vom verfügbaren Provisionsguthaben abgezogen.",
        userId: "Nutzer-ID des Partners",
        amountCents: "Betrag in US-Cent",
        currency: "Zahlungsart",
        reference: "Externe Zahlungsreferenz",
        referenceHelp:
          "Geben Sie die Transaktions-ID an. Wenn Sie dieselbe Wallet-Adresse erneut verwenden, ergänzen Sie eine eindeutige Zahlungskennung.",
        paidOn: "Zahlungsdatum",
        paidOnHelp: "Format JJJJ-MM-TT. Ohne Angabe gilt das heutige Datum.",
        note: "Interne Notiz",
        allowBelowMinimum: "Auszahlung unter dem Mindestbetrag zulassen",
        sendEmail: "Partner per E-Mail informieren",
        payoutId: "Auszahlungs-ID",
        recorded: "Auszahlung erfasst.",
        alreadyRecorded: "Diese Auszahlung wurde schon erfasst.",
        minimum:
          "Für Auszahlungen unter {{minimum}} müssen Sie die Ausnahme aktivieren.",
        futureDate: "Das Zahlungsdatum darf nicht in der Zukunft liegen.",
        referenceConflict:
          "Zu dieser Referenz gibt es bereits eine Auszahlung mit einem anderen Betrag oder Datum.",
        userNotFound: "Zu dieser Nutzer-ID gibt es kein Konto.",
        emailTitle: "Ihre Empfehlungsprovision wurde ausgezahlt",
        emailBody:
          "Wir haben Ihre Auszahlung über {{amount}} per {{method}} erfasst. Sie finden sie in Ihrer Auszahlungsübersicht.",
      },
      get: {
        title: "Auszahlungsanfragen",
        titleShort: "Auszahlungen",
        description: "Empfehlungs-Auszahlungsanfragen verwalten",
      },
      post: {
        title: "Auszahlung verarbeiten",
        titleShort: "Auszahlung bearb.",
        description: "Auszahlungsanfrage genehmigen, ablehnen oder abschließen",
      },
      fields: {
        search: {
          label: "Partner-E-Mail",
          description:
            "Nach der vollständigen E-Mail-Adresse oder einem Teil davon suchen.",
        },
        userId: {
          label: "Partnerkonto",
        },
        page: {
          label: "Seite",
        },
        limit: {
          label: "Ergebnisse pro Seite",
        },
        status: {
          all: "Alle Status",
          label: "Statusfilter",
          description: "Nach Auszahlungsstatus filtern",
        },
        currency: {
          label: "Auszahlungsweg",
          description: "Nach Auszahlungsweg filtern",
          all: "Alle Wege",
        },
        requestId: {
          label: "Anfrage-ID",
          description: "Kennung der Auszahlungsanfrage",
        },
        action: {
          label: "Aktion",
          description: "Aktion für die Auszahlungsanfrage",
        },
        adminNotes: {
          label: "Admin-Notizen",
          description: "Optionale Notizen für diese Aktion",
        },
        rejectionReason: {
          label: "Ablehnungsgrund",
          description: "Grund für die Ablehnung der Auszahlungsanfrage",
        },
      },
      widget: {
        empty: "Keine Auszahlungsanfragen für diese Filter",
        emptyHint: "Andere E-Mail, anderen Status oder andere Methode wählen.",
        results: "{{count}} Treffer",
        clear: "Filter zurücksetzen",
        refresh: "Aktualisieren",
        loading: "Auszahlungsanfragen werden geladen…",
        amount: "{{credits}} verdiente Credits · {{value}} Gegenwert in USD",
        openPartner: "Partnerkonto öffnen",
        actionFor: "{{action}}: Auszahlung für {{email}}",
        previous: "Vorherige Seite",
        next: "Nächste Seite",
        page: "Seite {{page}} von {{total}}",
        confirmAction: "Aktion bestätigen",
        lookupFailed: "Auszahlungsanfrage konnte nicht geladen werden.",
        state: "Status",
        valueLabel: "Angefragter Gegenwert",
        destinationLabel: "Auszahlungsziel",
        actionSaved: "Auszahlungsaktion gespeichert.",
        approveDetail:
          "Mit der Genehmigung werden die verdienten Credits für diese Auszahlung abgebucht. Erst genehmigen, dann überweisen.",
        rejectDetail:
          "Bei Ablehnung werden die für diese Auszahlung reservierten Credits freigegeben.",
        completeDetail:
          "Die Auszahlung als abgeschlossen markieren, sobald die Überweisung raus ist.",
        approve: "Genehmigen",
        reject: "Ablehnen",
        complete: "Abschließen",
        overBalanceSingle:
          "Diese Anfrage beträgt {{amount}}, bestätigt und unbezahlt sind nur {{available}}. Nicht freigeben.",
        partnerNoCodes: "Kein eigener Code · geworbene Nutzer: {{referred}}",
        overBalance:
          "{{count}} offene Anfragen über {{open}}, bestätigt und unbezahlt sind nur {{available}}. Nicht alle freigeben.",
        possibleDuplicate:
          "Mögliches Duplikat: {{count}} weitere offene Anfrage(n) mit gleichem Betrag und gleicher Wallet.",
        overBalanceShort:
          "Über dem bestätigten Guthaben (siehe erste Anfrage dieses Partners).",
        approveOverBalance: "Trotzdem freigeben",
        subtitle:
          "Auszahlungen an Partner. Freigeben, überweisen, dann als abgeschlossen markieren.",
        tabAll: "Alle",
        searchPlaceholder: "Partner-E-Mail suchen",
        flagOver: "Über bestätigtem Guthaben",
        flagDuplicate: "Mögliches Duplikat ({{count}})",
        moreFor: "Weitere Aktionen für {{email}}",
        rejectEllipsis: "Ablehnen…",
        freeLabel: "Frei nach offenen Anfragen",
        earnedLabel: "Verdient",
        earnedValue: "{{confirmed}} bestätigt · {{pending}} in Wartezeit",
        paidLabel: "Bisher ausgezahlt",
        codesLabel: "Codes",
        codesValue: "{{codes}} · {{referred}} geworbene Nutzer",
        updatedLabel: "Letzte Änderung",
        copy: "Kopieren",
        copied: "Kopiert",
        reference: "Anfragereferenz",
        compactMeta: "{{method}} · {{date}}",
        showDetails: "Details",
        hideDetails: "Details ausblenden",
        partnerScope: "Anfragen von {{email}}",
        showAllPartners: "Alle Partner zeigen",
        loadFailed: "Auszahlungsanfragen konnten nicht geladen werden",
        retry: "Erneut versuchen",
        emptyAll: "Noch keine Auszahlungsanfragen",
        emptyAllHint:
          "Partner fordern Auszahlungen auf ihrer Verdienstseite an. Neue Anfragen landen hier zur Prüfung.",
        showing: "{{from}} bis {{to}} von {{total}}",
        cancel: "Abbrechen",
        confirmApprove: "Auszahlung freigeben",
        confirmReject: "Auszahlung ablehnen",
        confirmComplete: "Auszahlung abschließen",
        col: {
          partner: "Partner",
          requested: "Angefragt",
          method: "Methode",
          status: "Status",
          amount: "Betrag",
          actions: "Aktionen",
        },
        nextStep: {
          failed:
            "Die Überweisung ist fehlgeschlagen, es wurden keine Credits abgezogen. Der Partner kann eine neue Anfrage stellen.",
          processing:
            "Überweisung läuft. Sie wird von selbst abgeschlossen oder schlägt fehl, nichts zu tun.",
          credits:
            "Credit-Auszahlungen werden bei der Anfrage umgewandelt. Eine offene hängt also fest. Ablehnen gibt die Provision frei, der Partner kann neu anfragen.",
        },
        prepareBill: "Lieferantenrechnung vorbereiten",
        codeReport: "Code-Bericht",
      },
    },
  },

  // Payout endpoint + errors
  payout: {
    get: {
      title: "Ihre Einnahmen",
      titleShort: "Meine Einnahmen",
      description: "Ihre Empfehlungseinnahmen und Auszahlungshistorie anzeigen",
    },
    post: {
      title: "Auszahlung beantragen",
      titleShort: "Auszahlung anfragen",
      description: "Ihre Empfehlungseinnahmen auszahlen",
    },
    fields: {
      amountCents: {
        label: "Betrag (Credits)",
        description: "Auszuzahlender Betrag in Credits",
        placeholder: "z.B. 5000",
      },
      currency: {
        label: "Auszahlungsmethode",
        description: "Wie Sie Ihre Einnahmen erhalten möchten",
      },
      walletAddress: {
        label: "Wallet-Adresse",
        description: "Erforderlich für BTC- oder USDC-Auszahlungen",
        placeholder: "Ihre Wallet-Adresse",
      },
    },
    widget: {
      totalEarned: "Gesamt verdient",
      available: "Verfügbar",
      locked: "Gesperrt",
      credits:
        "Credit-Auszahlungen werden bei der Anfrage umgewandelt, eine offene hängt also fest. Ablehnen gibt die Einnahmen frei, der Partner kann neu anfragen.",
      readyForPayout: "bereit für Auszahlung",
      moreToUnlock: "mehr benötigt",
      pendingConfirmation: "ausstehende Bestätigung",
      requestPayout: "Auszahlung beantragen",
      payoutHistory: "Auszahlungshistorie",
      noPayout: "Noch keine Auszahlungsanfragen",
      howItWorksTitle: "So funktioniert es",
      step1Title: "Empfehlungscodes erstellen",
      step1Body:
        "Einzigartige Codes für verschiedene Zielgruppen generieren - Freunde, soziale Medien oder Kampagnen.",
      step2Title: "Link teilen - oder Skill-Link",
      step2Body:
        "Empfehlungslink: {{directPct}} jeder Zahlung von diesem Nutzer, für immer. Dein Skill, von anderen geteilt: {{skillBonusPct}} jeder Zahlung dieser Nutzer - Einnahmen aus Links, die du nie gepostet hast.",
      step3Title: "Bezahlt werden",
      step3Body:
        "Einnahmen werden {{holdDays}} Tage nach jeder Zahlung freigegeben - die Rückerstattungsfrist. Dann als Chat-Credits nutzen oder in Krypto auszahlen.",
      withdrawTitle: "Einnahmen auszahlen",
      withdrawDescription:
        "Mehrere Möglichkeiten, Ihre Empfehlungseinnahmen zu nutzen",
      useAsCredits: "Als Chat-Credits verwenden",
      useAsCreditsDesc:
        "Einnahmen sofort in Chat-Credits für KI-Gespräche umwandeln.",
      cryptoPayout: "In Krypto auszahlen",
      cryptoPayoutDesc:
        "Auszahlung in BTC oder USDC an Ihre Wallet-Adresse beantragen.",
      minimumNote:
        "Mindestbetrag: {{minPayout}}. Krypto-Auszahlungen werden innerhalb von {{cryptoPayoutHours}} Stunden nach Genehmigung bearbeitet.",
      progressLabel: "Fortschritt bis zur Auszahlung",
      unlockedOf: "freigeschaltet von",
      viewHistory: "Verlauf anzeigen",
      historyEmpty: "Ihre Auszahlungen erscheinen hier",
      pendingTitle: "{{amount}} ausstehend",
      pendingNote:
        "Freigabe {{holdDays}} Tage nach jeder Zahlung - die Rückerstattungsfrist. Erstattete Zahlungen streichen ihre Einnahmen.",
    },
    email: {
      user: {
        subjectCrypto: "Auszahlungsanfrage eingegangen",
        subjectCredits: "Credits umgewandelt",
        titleCrypto: "Ihre Auszahlungsanfrage",
        titleCredits: "Credits umgewandelt",
        previewCrypto: "Ihre Auszahlungsanfrage wird bearbeitet",
        previewCredits: "Ihre Credits wurden umgewandelt",
        bodyCrypto:
          "Wir haben Ihre Auszahlungsanfrage erhalten. Krypto-Auszahlungen werden innerhalb von {{cryptoPayoutHours}} Stunden nach Admin-Genehmigung bearbeitet.",
        bodyCredits:
          "Ihre Empfehlungseinnahmen wurden sofort in Chat-Credits umgewandelt und Ihrem Konto gutgeschrieben.",
        followUpCrypto:
          "Sie erhalten eine weitere E-Mail, sobald Ihre Auszahlung bearbeitet wurde.",
        labelAmount: "Betrag",
        labelMethod: "Methode",
        labelWallet: "Wallet",
        credits: "Credits",
      },
      admin: {
        subject: "Neue Auszahlungsanfrage",
        title: "Neue Auszahlungsanfrage",
        preview: "Auszahlungsanfrage eingereicht",
        body: "Ein Benutzer hat eine Auszahlungsanfrage eingereicht.",
        footer:
          "Bitte überprüfen und bearbeiten Sie diese Anfrage im Admin-Panel.",
        labelUser: "Benutzer",
        labelAmount: "Betrag",
        labelCurrency: "Währung",
        labelWallet: "Wallet",
        credits: "Credits",
      },
    },
    errors: {
      minimumAmount: "Mindestauszahlungsbetrag ist {{minPayout}}",
      walletRequired: "Wallet-Adresse für Krypto-Auszahlungen erforderlich",
      insufficientBalance: "Unzureichendes Guthaben für Auszahlung",
      conversionFailed:
        "Umwandlung fehlgeschlagen. Ihre Einnahmen sind unverändert - versuchen Sie es gleich noch einmal.",
      notFound: "Auszahlungsanfrage nicht gefunden",
      invalidStatus:
        "Ungültiger Status der Auszahlungsanfrage für diesen Vorgang",
    },
    success: {
      creditsConverted: "Credits erfolgreich umgewandelt",
      payoutRequested:
        "Auszahlungsanfrage eingereicht - Bearbeitung innerhalb von {{hours}} Stunden",
    },
  },

  // Error types
  errors: {
    validation: {
      title: "Validierungsfehler",
      description: "Ungültige Empfehlungscode-Parameter",
    },
    network: {
      title: "Netzwerkfehler",
      description: "Netzwerkverbindungsfehler",
    },
    unauthorized: {
      title: "Nicht autorisiert",
      description: "Authentifizierung erforderlich",
    },
    forbidden: {
      title: "Verboten",
      description: "Zugriff verboten",
    },
    notFound: {
      title: "Nicht gefunden",
      description: "Empfehlungscode nicht gefunden",
    },
    not_found: "Empfehlungscode nicht gefunden",
    server: {
      title: "Serverfehler",
      description: "Interner Serverfehler aufgetreten",
    },
    serverError: {
      title: "Serverfehler",
      description: "Interner Serverfehler aufgetreten",
      detail: "Auf unserer Seite ist etwas schiefgelaufen: {{error}}",
    },
    unknown: {
      title: "Unbekannter Fehler",
      description: "Ein unbekannter Fehler ist aufgetreten",
    },
    unsavedChanges: {
      title: "Nicht gespeicherte Änderungen",
      description: "Sie haben nicht gespeicherte Änderungen",
    },
    conflict: {
      title: "Konflikt",
      description: "Empfehlungscode existiert bereits",
    },
    code_exists: "Dieser Empfehlungscode existiert bereits",
    code_expired: "Dieser Empfehlungscode ist abgelaufen",
    code_inactive: "Dieser Empfehlungscode ist nicht aktiv",
    max_uses_reached:
      "Dieser Empfehlungscode hat seine maximale Verwendung erreicht",
    invalid_code: "Ungültiger Empfehlungscode",
  },

  // Success types
  success: {
    title: "Erfolg",
    description: "Vorgang erfolgreich abgeschlossen",
    code_created: "Empfehlungscode erfolgreich erstellt",
    code_updated: "Empfehlungscode erfolgreich aktualisiert",
    code_deactivated: "Empfehlungscode erfolgreich deaktiviert",
  },

  // Enum translations
  enums: {
    sourceType: {
      subscription: "Abonnement",
      creditPack: "Kreditpaket",
    },
    earningStatus: {
      pending: "Ausstehend",
      confirmed: "Bestätigt",
      canceled: "Storniert",
    },
    payoutCurrency: {
      paypal: "PayPal",
      usdc: "USDC",
      btc: "Bitcoin",
      credits: "Credits",
    },
    payoutStatus: {
      pending: "Ausstehend",
      processing: "Wird verarbeitet",
      completed: "Abgeschlossen",
      failed: "Fehlgeschlagen",
      rejected: "Abgelehnt",
      approved: "Genehmigt",
    },
  },
};
