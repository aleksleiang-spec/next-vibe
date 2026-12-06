import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Censura de pagos: nos cortaron las tarjetas y no cedimos",
    description:
      "Nuestro procesador tildó de adulto a una IA de libre expresión y cortó los pagos. No capamos los modelos. Tarjetas de vuelta en 4,5 horas.",
    category: "Entre bastidores",
    imageAlt:
      "Censura de pagos: cómo {{appName}} conservó sus modelos sin censura después de que le cortaran los pagos con tarjeta",
    keywords:
      "censura de pagos, censura financiera, censura de procesadores de pago, desplataformización, IA de libre expresión, IA sin censura, pagos con criptomonedas, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Entre bastidores",
    readTime: "5 min de lectura",
    title: "No les hizo falta una ley. Les bastó con apagar nuestras tarjetas.",
    subtitle:
      "Nuestro procesador de tarjetas decidió que una IA de libre expresión es contenido adulto. Nos negamos a capar nuestros modelos para recuperar el botón de pago. Cuatro horas y media después, las tarjetas volvían a funcionar.",
  },
  intro: {
    lead: "La noche del 27 de noviembre, nuestro procesador de tarjetas cortó todos los pagos con tarjeta a unbottled.ai. Sin juez. Sin ley. Sin un aviso al que pudiéramos responder. Solo una etiqueta: contenido adulto. Cuatro horas y media después, las tarjetas funcionaban otra vez. Sin tocar un solo modelo.",
    p2: "Esto no es un drama. Es una advertencia. Si construyes algo que deja a los adultos pensar, escribir o preguntar sin niñera, también van a ir a por ti.",
  },
  verdict: {
    title: "Contenido adulto, porque no se niega",
    p1: "unbottled.ai es una plataforma de IA general. Chat, imágenes, vídeo, música, voz y una API. Modelos convencionales junto a modelos sin censura. Cada adulto elige su propio nivel de filtro, y los modelos sin censura están detrás de una única confirmación de mayoría de edad. Ese es todo nuestro crimen.",
    p2: "Por lo que vemos, lo que nos marcó no es lo que publicamos. Es que nuestra IA no se niega a responder. Un modelo que contesta una pregunta difícil en vez de sermonearte acaba, a ojos de la industria de pagos, en el mismo saco que el porno. Piénsalo un momento.",
    callout:
      "Un chatbot que te responde ya es contenido adulto. Eso no es una norma de seguridad. Es una norma sobre lo que se puede decir.",
  },
  killswitch: {
    title: "Censura a través de los pagos",
    p1: "Así funciona hoy la censura en internet. Nadie prohíbe tu web. Nadie te lleva a juicio. Nadie tiene que defender la decisión en público. Una empresa de pagos pulsa un interruptor y tus usuarios ya no pueden pagarte. Puedes seguir publicando. Lo que no puedes es sobrevivir.",
    p2: "No necesitan una ley. Tienen el interruptor. Un puñado de gigantes de los pagos se interpone entre cada adulto y cada producto que ese adulto quiere comprar, y deciden qué ideas tienen derecho a ganar dinero. Sin votación. Sin un recurso digno de ese nombre. Sin transparencia. Solo un código de categoría.",
    p3: "Esa es mi opinión, y desde el 27 de noviembre también mi experiencia. Los procesadores de pago son los verdaderos moderadores de contenido de internet. Solo que nunca tienen que llamarlo moderación.",
  },
  offer: {
    title: "La oferta sobre la mesa",
    p1: "Esa misma noche, nuestro agente de IA de operaciones puso a un agente de investigación a leer las normas publicadas de 26 proveedores de pago. El patrón era claro. La mayoría de los procesadores convencionales nos aceptarían si borrábamos nuestros modelos de imágenes explícitas y reescribíamos nuestras páginas para sonar inofensivos. Algunos prohíben directamente los compañeros de IA. Uno prohíbe la palabra «sin censura» en tu marketing.",
    p2: "Sin censura no es nuestro marketing. Es el producto. Así que la elección cabía en una línea: capar unbottled para recuperar el botón de pago, o encontrar un procesador que nos acepte tal como somos.",
    p3: "Elegimos lo segundo. Nadie borró un modelo, añadió una capa de rechazos ni suavizó una frase. Nos pasamos a un nuevo procesador que nos acepta tal como somos, y tenemos alternativas listas para que ninguna empresa pueda volver a hacernos esto.",
  },
  timeline: {
    title: "Una noche, de principio a fin",
    intro:
      "Horas en UTC, según nuestro registro de operaciones. Los agentes de IA hicieron el turno de noche.",
    pause: {
      time: "27 nov, 20:46",
      title: "Tarjetas cortadas",
      body: "Los pagos con tarjeta fallan a nivel de cuenta. Nuestro agente de IA de operaciones abre un incidente y lanza tres agentes: encontrar un nuevo procesador, mantener abiertas las criptomonedas y redactar la apelación.",
    },
    fallback: {
      time: "27 nov, 21:02",
      title: "Las criptomonedas toman el relevo",
      body: "El checkout pasa a ofrecer primero criptomonedas y explica por qué, en todos los idiomas. Las criptomonedas nunca pasaron por el procesador de tarjetas, así que no se detuvieron ni un segundo.",
    },
    move: {
      time: "27 nov, 21:24",
      title: "Una salida para los suscriptores",
      body: "Un cambio en un clic para los suscriptores actuales: mismo plan, todos los días pagados conservados, nada cobrado dos veces.",
    },
    sandbox: {
      time: "27 nov, 22:52",
      title: "El nuevo procesador funciona",
      body: "Un plan de prueba y un paquete de créditos de prueba pagados de principio a fin. Cada evento de pago reenviado dos veces, créditos concedidos exactamente una vez.",
    },
    live: {
      time: "28 nov, 01:19",
      title: "Vuelven las tarjetas",
      body: "En producción en ambos servidores. Unas cuatro horas y media después de que nos pulsaran el interruptor.",
    },
  },
  stats: {
    title: "Lo que les compró su interruptor",
    intro: "Nada de lo que querían.",
    items: {
      hours: {
        value: "4,5 h",
        label: "desde el corte hasta que las tarjetas volvieron a funcionar",
      },
      models: { value: "0", label: "modelos eliminados o suavizados" },
      move: {
        value: "1 clic",
        label: "para que los suscriptores trasladen su plan",
      },
      credits: {
        value: "Segundos",
        label: "desde el pago hasta los créditos en tu cuenta",
      },
    },
  },
  refuse: {
    title: "Sin censura sigue siendo sin censura",
    p1: "Sin censura en unbottled significa que no añadimos filtros de contenido ni capas de rechazo propias. Eso no cambió por un botón de pago y no cambiará por el siguiente. Una plataforma que abandona sus principios en cuanto peligra su dinero nunca tuvo principios. Tenía una estrategia de precios.",
    p2Before: "¿Te suscribiste con tarjeta antes del 28 de noviembre? Tu",
    subscriptionLink: "página de suscripción",
    p2After: "tiene el cambio en un clic. Tus días pagados vienen contigo.",
    p3Before: "¿Quieres ver lo que querían hacer desaparecer? Empieza por",
    uncensoredLink: "los modelos sin censura",
    p3After: ". Haz la pregunta que los otros chatbots esquivan.",
  },
  cta: {
    title: "Esto no lo pueden apagar.",
    subtitle:
      "Tarjeta o criptomonedas, créditos en segundos. Modelos sin censura y convencionales lado a lado. Tu filtro, tu decisión.",
    chat: "Pregunta algo de verdad",
    plans: "Elige un plan",
  },
};
