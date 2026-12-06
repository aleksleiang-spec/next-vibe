import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Programa de socios {{appName}}: {{directPct}} recurrente",
    category: "Socios",
    description:
      "Creadores, newsletters y directorios: gana el {{directPct}} por cada compra que traigas a {{appName}}. Recurrente, sin tope. Cobro en créditos o BTC/USDC.",
    imageAlt: "Programa de socios de {{appName}}",
    keywords:
      "{{appName}}, programa de afiliados, programa de socios, afiliado de IA sin censura, comisión recurrente, programa para creadores, patrocinio de newsletter",
  },
  hero: {
    eyebrow: "Programa de socios",
    title: "Tu público quiere una IA sin sermones. Cobra por mandársela.",
    subtitle:
      "El {{directPct}} de cada compra que hagan, mientras sigan pagando. Sin límite. Un enlace con seguimiento por vídeo, número o ficha, para ver exactamente qué convierte.",
    ctaPrimary: "Consigue tu enlace de socio",
    ctaSecondary: "Lee las condiciones",
  },
  facts: {
    commission: "de cada compra, recurrente",
    capValue: "Sin límite",
    cap: "en referidos ni en ganancias",
    holdValue: "{{holdDays}} días",
    hold: "de periodo de reembolso; después, es tuyo",
    minPayout: "retiro mínimo",
  },
  audience: {
    label: "Para quién es",
    title: "Hecho para quien ya habla de IA",
    intro:
      "Si tu público choca con negativas, filtros o muros de pago, ya tienes el argumento. Nosotros te damos el enlace y los números.",
    creators: {
      title: "Creadores",
      body: "YouTube, TikTok, directos. Pon un enlace por vídeo en la descripción. Verás qué vídeo trae usuarios que pagan, no solo clics.",
    },
    newsletters: {
      title: "Newsletters y blogs",
      body: "Un enlace por número o por post. Los lectores que se registran quedan atribuidos a ti, así que una sola mención sigue pagando.",
    },
    directories: {
      title: "Directorios y webs de reseñas",
      body: "Añádenos a tu lista con tu enlace. Cada usuario que se registre desde tu ficha queda vinculado a ti para siempre.",
    },
  },
  steps: {
    label: "Cómo funciona",
    title: "En marcha en cinco minutos",
    intro: "Sin solicitud, sin cola de aprobación, sin público mínimo.",
    step1: {
      title: "Crea una cuenta gratuita",
      body: "Regístrate. La página de referidos se abre justo después.",
    },
    step2: {
      title: "Elige un código y crea un enlace por ubicación",
      body: "Eliges tu código de referido una sola vez. Después creas un enlace con seguimiento para cada vídeo, número o ficha. Cada uno cuenta sus propias visitas, registros y ganancias.",
    },
    step3: {
      title: "Compártelo",
      body: "Descripción, comentario fijado, pie de la newsletter, ficha de directorio. Quien se registre con él es tuyo.",
    },
    step4: {
      title: "Cobra por cada compra",
      body: "El {{directPct}} de cada pago de suscripción y de cada paquete de créditos que compren. Pasados los {{holdDays}} días del periodo de reembolso, se convierte en créditos que puedes gastar o retirar.",
    },
  },
  terms: {
    label: "Las condiciones",
    title: "Todo lo que decide lo que ganas",
    intro:
      "Sin niveles que alcanzar. Todo lo que fija tu comisión está en esta tabla.",
    rows: {
      commission: {
        term: "Comisión",
        value:
          "El {{directPct}} de cada compra de los usuarios que traigas: suscripciones y paquetes de créditos.",
      },
      duration: {
        term: "Duración",
        value:
          "Recurrente mientras sigan pagando. Quien se registra con tu enlace se queda contigo.",
      },
      cap: {
        term: "Límite",
        value: "Ninguno. Ni en usuarios ni en ganancias.",
      },
      hold: {
        term: "Periodo de reembolso",
        value:
          "Las ganancias nuevas quedan pendientes {{holdDays}} días. Un reembolso o contracargo dentro de ese plazo las anula. Después, quedan confirmadas.",
      },
      payout: {
        term: "Pago",
        value:
          "Gasta las ganancias confirmadas como créditos 1:1 o retíralas en BTC o USDC.",
      },
      minimum: {
        term: "Retiro mínimo",
        value:
          "{{minPayout}}. Los pagos en cripto se procesan en un plazo de {{cryptoPayoutHours}} horas tras la aprobación.",
      },
      second: {
        term: "Segundo nivel",
        value:
          "Cuando alguien a quien trajiste trae a sus propios usuarios, también ganas el {{level2Pct}} de lo que pagan esos usuarios.",
      },
      tracking: {
        term: "Seguimiento",
        value:
          "Código de referido y etiquetas UTM en cada enlace. Visitas, registros, usuarios de pago y ganancias por enlace, en directo en tu página de referidos.",
      },
    },
  },
  product: {
    label: "A dónde los mandas",
    title: "Una plataforma de IA que tu público puede recomendar de verdad",
    intro:
      "Fácil de presentar porque arregla justo aquello de lo que la gente se queja.",
    choice: {
      title: "Modelos convencionales, abiertos y sin censura",
      body: "Los modelos más conocidos junto a modelos abiertos y sin censura, en un solo chat. Lo sin censura viene en dos tipos: modelos convencionales a los que se les han quitado las negativas, y UncensoredLM, entrenado con libros y documentos prohibidos en el internet convencional. Cada usuario cambia cuando quiere.",
    },
    control: {
      title: "Ellos fijan el nivel de filtro",
      body: "Nada de negativas silenciosas decididas por otros. Cada usuario elige cuánto filtro quiere.",
    },
    free: {
      title: "Gratis para empezar",
      body: "Los usuarios nuevos prueban el chat sin tarjeta. Un sí fácil para tu público, una conversión fácil para ti. Desarrolladores: la API requiere cualquier plan, desde {{subPrice}} al mes.",
    },
  },
  press: {
    label: "Nos han probado",
    title: "A prueba en un proyecto real",
    intro:
      "Medios independientes nos pusieron a trabajar y publicaron lo que encontraron.",
    items: {
      tudoSobreIa: {
        meta: "Brasil · noviembre 2026",
        body: "Crearon su mascota y un vídeo de 50 segundos con nuestros modelos de imagen, vídeo, voz y música. Veredicto: merece la pena para creadores.",
        link: "Leer la reseña (en portugués)",
      },
      companaya: {
        meta: "Reseñas de apps de IA · noviembre 2026",
        body: "Probaron nuestro catálogo de modelos, el nivel sin censura, los créditos gratis y el coste mensual real frente a apps de compañía. Nota: 7,9/10, 5/5 en variedad de modelos.",
        link: "Leer la reseña (en inglés)",
      },
    },
  },
  faq: {
    label: "FAQ",
    title: "Lo que preguntan los socios",
    items: {
      audience: {
        q: "¿Necesito un público mínimo?",
        a: "No. Sin solicitud, sin mínimo de seguidores. Un solo lector que se suscribe te paga cada mes que se quede.",
      },
      counts: {
        q: "¿Qué cuenta como compra?",
        a: "Cada pago de suscripción y cada paquete de créditos que compre un usuario que traigas. Las renovaciones también cuentan, todas.",
      },
      attribution: {
        q: "¿Cuánto dura la atribución?",
        a: "Para siempre. Quien se registra con tu enlace queda vinculado a tu cuenta de forma permanente. Tras el registro no hay cookie que caduque.",
      },
      placements: {
        q: "¿Puedo medir cada ubicación por separado?",
        a: "Sí. Crea en tu página de referidos un enlace con seguimiento por vídeo, número o ficha. Cada uno muestra sus propias visitas, registros, usuarios de pago y ganancias.",
      },
      refunds: {
        q: "¿Qué pasa si hay un reembolso?",
        a: "Las ganancias quedan pendientes {{holdDays}} días. Si en ese plazo la compra se reembolsa o hay un contracargo, la ganancia se anula. Después, es tuya.",
      },
      payout: {
        q: "¿Cómo me pagan?",
        a: "Las ganancias confirmadas llegan como créditos que puedes gastar en la plataforma. O pide un retiro en BTC o USDC desde {{minPayout}}, procesado en un plazo de {{cryptoPayoutHours}} horas tras la aprobación.",
      },
    },
  },
  cta: {
    title: "Tu enlace está a cinco minutos.",
    subtitle:
      "Cuenta gratuita. Sin aprobación. El {{directPct}} de cada compra, recurrente, sin límite.",
    primary: "Consigue tu enlace de socio",
    secondary: "Cómo funcionan los referidos",
  },
};
