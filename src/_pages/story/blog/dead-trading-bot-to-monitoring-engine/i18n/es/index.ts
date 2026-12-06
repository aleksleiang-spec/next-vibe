import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "De bot de trading a motor de monitoreo | next-vibe",
    description:
      "Abandoné un bot de trading, pero su arquitectura (DataSource, indicador, evaluador y acción) sirve para cualquier negocio. La reconstruí en next-vibe.",
    category: "Vibe Sense",
    imageAlt: "Flujo de monitorización de Vibe Sense en next-vibe",
    keywords:
      "vibe sense, monitorización, bot de trading, endpoints, EMA, pipeline, next-vibe, TypeScript",
    ogTitle: "De bot de trading abandonado a motor de monitorización",
    ogDescription:
      "La arquitectura del bot de trading era la correcta. Me equivoqué en dónde la construí.",
    twitterTitle: "Bot de trading abandonado → motor de monitorización en vivo",
    twitterDescription:
      "Cada nodo es un endpoint. El pipeline no es más que endpoints que llaman a endpoints.",
  },
  backToBlog: "Volver al blog",
  hero: {
    eyebrow: "Vibe Sense",
    title: "Así monitorea la plataforma su propio estado.",
    subtitle:
      "Abandoné un bot de trading hace años. Su arquitectura acabó siendo la parte más interesante de next-vibe. Cada nodo del grafo es un endpoint que puedes llamar desde la CLI, que la IA puede descubrir y que se integra en tu plataforma.",
    readTime: "14 min de lectura",
  },
  origin: {
    title: "El bot que abandoné",
    paragraph1:
      "Hace unos años hice un fork de OctoBot y construí algo que llamé Octane. Backend en Python, frontend en React. Podías arrastrar indicadores técnicos a un lienzo, encadenar evaluadores, configurar reglas de ejecución, crear alertas, lanzar órdenes. Tenía un constructor visual de estrategias completo. Todavía lo uso para mi propia cartera.",
    paragraph2:
      "Lo abandoné como código. El Python se había desparramado, la arquitectura acumulaba tanta deuda que cada cambio salía caro y tenía otras cosas que construir.",
    paragraph3:
      "Pero seguí dándole vueltas. En concreto, a lo que lo hacía funcionar como sistema.",
    quoteText:
      "La arquitectura del bot de trading era la correcta. Mi error fue construirlo aislado.",
    timeline: {
      octane: {
        label: "Octane (fork de OctoBot)",
        description:
          "Constructor visual de estrategias, indicadores de arrastrar y soltar, backend en Python. Abandonado como código.",
      },
      insight: {
        label: "La revelación",
        description:
          "Esa estructura no describe el trading. Describe cualquier proceso de negocio con datos a lo largo del tiempo.",
      },
      rebuilt: {
        label: "Reconstruido dentro de next-vibe",
        description:
          "Bien tipado. Cada nodo es un endpoint estándar. Accesible desde cualquier parte de la plataforma.",
      },
    },
  },
  insight: {
    title: "Todo negocio es una serie temporal",
    intro:
      "En un bot de trading, las piezas son simples. Una fuente de datos: precios, volumen, lo que estés leyendo. Un indicador: media móvil, RSI, MACD; toma datos en bruto y produce una señal derivada. Un evaluador: ¿la media rápida está por encima de la lenta? Una condición booleana. Una acción: cuando el evaluador salta, haz algo.",
    realization:
      "Esa estructura no describe el trading. Describe cualquier proceso de negocio en el que tienes datos a lo largo del tiempo, condiciones que te importan y acciones que quieres tomar cuando se cumplen.",
    examples: {
      userGrowth: {
        label: "Crecimiento de usuarios",
        description:
          "Es una serie temporal. ¿Va a la baja? Eso es un evaluador. Envía una campaña de recuperación. Eso es una acción.",
      },
      emailHealth: {
        label: "Salud de las campañas de email",
        description:
          "Tasa de apertura, de rebote, de bajas. Todo series temporales. Todo condiciones que puedes evaluar. Todo puede disparar algo.",
      },
      creditEconomy: {
        label: "Economía de créditos",
        description:
          "Velocidad de gasto. Ritmo de consumo frente a ritmo de compra. Todo.",
      },
      revenueAnomaly: {
        label: "Anomalías de ingresos",
        description:
          "La tasa de reembolsos supera el 20% en un día: Thea recibe el aviso antes de que lo veas en un panel.",
      },
    },
  },
  architecture: {
    title: "Los cuatro tipos de nodo",
    subtitle:
      "Tres tipos de nodo que necesitas entender para leer cualquier grafo. Y un cuarto que cierra el bucle.",
    dataSource: {
      label: "DataSource",
      description:
        "Un endpoint que pertenece a su dominio, consulta tu base de datos y devuelve { timestamp, value }[] para un rango de tiempo y una resolución. Vive con su dominio. Conoce su propio esquema.",
    },
    indicator: {
      label: "Indicator",
      description:
        "Un endpoint reutilizable de cálculo puro: EMA, RSI, MACD, bandas de Bollinger, recorte a un rango, delta y media móvil. Sin SQL ni conocimientos del negocio. Úsalo con cualquier fuente de datos.",
    },
    evaluator: {
      label: "Evaluator",
      description:
        "Un umbral o una condición. Toma una serie y pregunta. ¿Este valor es inferior a 0,7? ¿Este ratio superó el 20%? Dicta una señal: disparada o no disparada.",
    },
    action: {
      label: "Action",
      description:
        "Cuando el evaluador anterior salta, se llama a un endpoint concreto. Dentro del mismo proceso. Sin HTTP. Misma validación, misma autenticación, mismo tipo de respuesta que cualquier otra llamada del sistema.",
    },
    connector: "alimenta a",
  },
  unified: {
    title: "Cada nodo es un endpoint",
    intro: "Esto es lo que quiero dejar claro ahora mismo, antes de seguir.",
    oldApproach: {
      label: "El enfoque antiguo (Octane)",
      description:
        "La EMA solo existe como nodo de un grafo. No puedes llamarla desde la CLI. No aparece como herramienta de IA. Es un detalle de implementación privado.",
    },
    newApproach: {
      label: "El enfoque de next-vibe",
      description:
        "Cada nodo de Vibe Sense es un endpoint estándar, definido con createEndpoint() y registrado en el mismo registro de endpoints que todo lo demás en la plataforma.",
    },
    cliCaption:
      "Puedes ejecutar desde la CLI el mismo endpoint EMA que funcionaba como nodo en el grafo de captación de prospectos. Mantiene su definición, validación y autenticación.",
    insight:
      "El mismo endpoint que sirve de nodo en el grafo de captación de prospectos funciona como herramienta independiente en 13 plataformas.",
    keyLine: "El pipeline no es más que endpoints que llaman a endpoints.",
  },
  actionCallout: {
    title: "Pero las acciones no son operaciones de trading",
    body: "Cuando salta una señal, el motor llama a cualquier endpoint. Dentro del proceso. Sin ida y vuelta por HTTP. Una alerta. El arranque de una campaña. Una escalada a la IA con el contexto ya rellenado. Thea recibe el aviso. Empieza una secuencia de recuperación. Lo que esté conectado a ese evaluador.",
    noWebhook: "Sin webhooks.",
    noAlerting: "Sin un servicio de alertas a medida.",
    noZapier: "Sin Zapier.",
    punchline: "La plataforma se llama a sí misma.",
    examples: {
      alert: {
        label: "Alerta",
        description: "Llama a complete-task: Thea lo recoge al momento.",
      },
      campaign: {
        label: "Campaña",
        description:
          "Lanza una secuencia de conversión cuando el ritmo de prospectos cruza un umbral.",
      },
      ai: {
        label: "Escalada a la IA",
        description:
          "Lanza una ejecución de IA con el contexto ya rellenado sobre la señal que la disparó.",
      },
    },
  },
  funnel: {
    title: "Recorre el grafo de captación de prospectos",
    subtitle:
      "Este es el embudo de captación de prospectos. Se ejecuta cada seis horas. Vamos a recorrerlo de arriba abajo.",
    column1: {
      label: "Columna 1: fuentes de datos",
      description:
        "Endpoints reales. Todos viven en leads/data-sources/. Aceptan un rango de tiempo y una resolución, ejecutan su consulta SQL y devuelven { timestamp, value }[].",
      nodes: {
        created: {
          name: "leads.created",
          description:
            "Consulta los prospectos por created_at. Las horas sin prospectos nuevos no generan puntos de datos.",
        },
        converted: {
          name: "leads.converted",
          description:
            "Agrupado por converted_at, cuenta los prospectos que llegaron al estado SIGNED_UP.",
        },
        bounced: {
          name: "leads.bounced",
          description:
            "Prospectos con correos rechazados por intervalo de tiempo.",
        },
        active: {
          name: "leads.active",
          description:
            "Indicador instantáneo con resolución ONE_DAY. Cuenta los prospectos que aún no llegaron a un estado final.",
        },
      },
    },
    column2: {
      label: "Columna 2: indicadores",
      description:
        'Cálculo puro. El endpoint EMA vive en analytics/indicators/ema. Su configuración en el grafo es solo { type: "indicator", indicatorId: "ema", params: { period: 7 } }.',
      nodes: {
        ema7: {
          name: "leads_created_ema7",
          description:
            "Indicador EMA, period=7. Amplía automáticamente el rango que pide a los nodos anteriores para el calentamiento.",
        },
        conversionRate: {
          name: "conversion_rate",
          description:
            "Transformador: divide leads.converted entre leads.created en cada intervalo de tiempo. Limitado a 0–1.",
        },
      },
    },
    column3: {
      label: "Columna 3: evaluadores",
      description:
        "Condiciones de umbral. Cada una emite una señal: disparada o no disparada.",
      nodes: {
        leadDrop: {
          name: "eval_lead_drop",
          description:
            "EMA(7) < 0,7 con resolución ONE_WEEK. El ritmo de nuevos prospectos, suavizado en 7 periodos, cae por debajo del 70%.",
        },
        zeroLeads: {
          name: "eval_zero_leads",
          description:
            "leads.created < 1/día. Pasa un día entero sin ningún prospecto nuevo.",
        },
        lowConversion: {
          name: "eval_low_conversion",
          description:
            "conversion_rate < 5%/semana. La conversión del embudo cae por debajo del 5%.",
        },
      },
    },
  },
  domainOwned: {
    title: "Fuentes de datos que pertenecen a su dominio",
    subtitle:
      "Una de las decisiones de arquitectura de las que estoy más satisfecho: las fuentes de datos viven con su dominio, no en un directorio central vibe-sense/.",
    leadsLabel: "Dominio de prospectos",
    leadsCount: "... 15 fuentes de datos en total",
    creditsLabel: "Dominio de créditos",
    creditsCount: "... 17 fuentes de datos en total",
    explanation:
      "leads/data-sources/leads-created conoce la tabla de prospectos. Importa de leads/db. Usa LeadStatus de leads/enum. Si borras el módulo de prospectos, sus fuentes de datos se van con él. Nada queda huérfano.",
    indicators: {
      label: "Indicadores en analytics/indicators/",
      description:
        "Cálculo puro: EMA, RSI, MACD, bandas de Bollinger, clamp, delta, media de ventana. Sin conocimiento del dominio. Úsalos con cualquier fuente de datos.",
    },
    registration:
      "Al arrancar, el registro de indicadores descubre ambos automáticamente. Los endpoints de fuentes de datos se registran como definiciones de nodo. Los endpoints de indicadores, también. Añades un dominio nuevo, añades endpoints en data-sources/, exportas graphSeeds. Y aparecen.",
    keyLine: "Cada dominio se encarga de su propia observabilidad.",
  },
  safety: {
    title: "Versiones, backtest, persistencia",
    subtitle: "Tres cosas que hacen que Vibe Sense sea seguro en producción.",
    versioning: {
      label: "Versiones",
      description:
        "Los grafos tienen versiones. Cuando editas un grafo, creas una versión nueva. Nunca modificas la activa. La versión nueva es un borrador. La promocionas de forma explícita. Volver atrás es trivial.",
    },
    backtest: {
      label: "Backtest",
      description:
        "Antes de promocionar, puedes hacer un backtest sobre un rango histórico. Las condiciones se evalúan. Las señales se registran. Los endpoints nunca se ejecutan. Puerta cerrada.",
    },
    persist: {
      label: "Modos de persistencia",
      always: {
        label: "always",
        description:
          "Cada punto calculado se escribe en el almacén de datapoints. Para indicadores basados en eventos: prospectos creados por minuto, créditos gastados por minuto.",
      },
      snapshot: {
        label: "snapshot",
        description:
          "Se calcula bajo demanda y se cachea, pero no se guarda en la tabla principal. Totales diarios, recuentos acumulados.",
      },
      never: {
        label: "never",
        description:
          "Siempre se recalcula en vivo a partir de las entradas. Salidas de EMA, ratios: sin coste de almacenamiento. La ventana histórica se amplía sola para el calentamiento.",
      },
    },
  },
  ships: {
    title: "Qué está listo y qué viene",
    prodReady: {
      label: "Listo para producción hoy",
      items: {
        engine:
          "Motor completo: endpoints de fuentes de datos, endpoints de indicadores (EMA, RSI, MACD, Bollinger, clamp, delta, ventana), evaluadores de umbral, nodos transformadores, nodos de acción sobre endpoints.",
        execution:
          "Ejecución topológica con un recorredor de grafos. Varias resoluciones con escalado automático hacia arriba y hacia abajo. Ampliación del rango según la ventana histórica necesaria.",
        versioning:
          "Versiones, modo backtest con historial completo de ejecuciones y señales guardadas como registro de auditoría.",
        cli: "Acceso desde la CLI: ejecuta vibe vibe-sense-ema, vibe vibe-sense-rsi o cualquier otro endpoint de indicadores por separado.",
        mcp: "Registro en MCP: los endpoints de indicadores aparecen en la lista de herramientas. Thea puede llamar a los indicadores directamente.",
        seeds:
          "Grafos de ejemplo: 29 grafos en 9 dominios: prospectos, créditos, usuarios, suscripciones, referidos, boletines, pagos, mensajería, chat de IA y salud del sistema. Todos funcionan de serie con vibe dev.",
      },
    },
    coming: {
      label: "Lo próximo",
      items: {
        builder:
          "Constructor visual de grafos con arrastrar y soltar. El motor está terminado. El editor de lienzo es el siguiente capítulo.",
        trading:
          "Endpoints de trading. Endpoints de precios como fuentes de datos, endpoints para las API de los exchanges y ejecución de órdenes conectada como nodos de endpoint. Un grafo de trading es solo un grafo más.",
        marketplace:
          "Mercado de estrategias. Cuando creas grafos visualmente, puedes compartirlos. Importa una estrategia de seguimiento de prospectos, duplícala y adáptala.",
      },
    },
  },
  vision: {
    title: "Qué es esto en realidad",
    paragraph1:
      "Cualquier proceso de negocio que se pueda describir como «con estos datos, cuando se cumplan estas condiciones, haz esto» es un grafo de Vibe Sense. Monitorización, sí. Alertas, sí. Pero también: cualificación automática de prospectos, detección de anomalías en ingresos, equilibrio de la economía de créditos, automatización de marketing.",
    paragraph2:
      "La arquitectura del bot de trading era la correcta. Indicadores, evaluadores, acciones, modo backtest. Mi error fue construirlo aislado. En Octane, la EMA estaba encerrada dentro del pipeline. En next-vibe, la EMA es un endpoint de primera clase.",
    keyLine:
      "No construyes un sistema de monitorización. Construyes tu plataforma. El sistema de monitorización ya está ahí.",
    closeTagline:
      "Defínelo una vez. Existe en todas partes. El pipeline no es más que endpoints que llaman a endpoints.",
    cta: {
      primary: "Ver en GitHub",
      secondary: "Volver al blog",
    },
    quickstart: {
      label: "Inicio rápido",
      description:
        "vibe dev arranca PostgreSQL en Docker, ejecuta las migraciones, carga los datos iniciales y los grafos de Vibe Sense, rellena 365 días de datos históricos y lanza el servidor de desarrollo. Abre localhost:3000. Los grafos ya están funcionando.",
    },
  },
  ui: {
    emaFunctionLabel: "computeEma()",
  },
};
