import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Lo nuevo: seis meses en una página ({{appName}})",
    description:
      "Parar es parar. Voz en iPhone. Tu IA corre en todas tus máquinas. Autoalojamiento sin Docker y un bot de pruebas cerró ocho fallos de seguridad.",
    category: "Novedades del producto",
    imageAlt: "{{appName}}: novedades de noviembre de 2026",
    keywords:
      "{{appName}}, novedades del producto, Hermes, Thea, PGlite, autoalojamiento, voz a texto, pruebas E2E, seguridad",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Novedades del producto",
    readTime: "6 min de lectura",
    title:
      "Seis meses de novedades: más rápido, más seguro y en cualquier equipo.",
    subtitle:
      "Parar significa parar. La voz funciona en iPhone. Tu IA te acompaña de una máquina a otra. Autoalojarlo ya no necesita Docker. Y un robot de pruebas cerró ocho agujeros de seguridad.",
  },
  intro: {
    lead: "Nuestra última actualización fue en mayo. Desde entonces desmontamos el código hasta los cimientos, lo reconstruimos más simple y pasamos meses arreglando los problemas que la gente encontró en producción.",
    p1: "En lugar de una lista de 200 puntos, aquí tienes los cambios que notarás, agrupados según dónde los verás.",
  },
  chat: {
    title: "Un chat que obedece",
    intro: "Los pequeños detalles que hacían el chat lento o testarudo.",
    stop: {
      title: "Parar significa parar",
      body: "Pulsas parar y los tokens dejan de salir al instante, sin esperar a que el servidor cierre. Parar ahora también funciona en los chats de incógnito y sin sesión, donde antes no hacía nada.",
    },
    input: {
      title: "Un campo de texto a la medida de tu modelo",
      body: "El cuadro de mensaje sabe cuánto espacio le queda al modelo elegido en esta conversación, en vez de aplicar el mismo límite a todos los modelos.",
    },
    reasoning: {
      title: "Los modelos no pierden el hilo",
      body: "Los bloques de razonamiento se devuelven al modelo en el turno siguiente en vez de descartarse, así los modelos de razonamiento parten de lo que ya habían resuelto.",
    },
    queue: {
      title: "Escribe mientras funciona",
      body: "Puedes enviar mensajes mientras la IA responde. Llegan por orden. Las herramientas que tardan en terminar compactan su contexto sobre la marcha para seguir funcionando.",
    },
  },
  voice: {
    title: "Voz que funciona en todas partes",
    intro: "El dictado por voz recibió la atención que necesitaba.",
    ios: {
      title: "iPhone y iPad, arreglados",
      body: "Safari en iOS suspendía el motor de audio y el dictado se cortaba sin avisar. Ahora se reanuda como debe.",
    },
    long: {
      title: "Graba todo lo que quieras",
      body: "Las grabaciones se dividen en fragmentos, así que el dictado ya no queda limitado por una sola subida.",
    },
    windows: {
      title: "Windows, arreglado",
      body: "Una serie de correcciones hizo que el dictado por voz funcione en escritorios Windows.",
    },
  },
  agents: {
    title: "Tu IA, en todas tus máquinas",
    intro:
      "Thea funciona en la nube. Hermes, en tu ordenador. Ahora trabajan juntos de verdad.",
    twoWay: {
      title: "Conversaciones remotas en ambos sentidos",
      body: "Pasa una conversación de la nube a tu máquina o al revés, en los dos sentidos. Si el otro lado no tiene clave de API, tu lado toma el relevo y la ejecuta en local.",
      link: "Cómo se comunican Hermes y Thea",
    },
    coding: {
      title: "Un agente de programación que puedes ver trabajar",
      body: "Thea puede iniciar un agente de programación interactivo en tu máquina, en una ventana de consola real. Sigue la sesión como una tarea y te devuelve el resultado.",
      link: "Conoce al agente de programación",
    },
    tools: {
      title: "Herramientas más afiladas",
      body: "Mejor automatización del navegador con emulación de dispositivos, herramientas de escritorio en Windows y herramientas SSH para todos los clientes, no solo para administradores.",
    },
  },
  selfHost: {
    title: "Autoalojarlo ya es fácil",
    intro:
      "Tener tu propia instancia antes exigía Docker y un compilador de C++. Ya no.",
    pglite: {
      title: "Sin Docker",
      body: "Apunta DATABASE_URL a un archivo y el servidor funciona con un Postgres integrado (PGlite). Las migraciones y los datos iniciales funcionan sin más.",
    },
    windows: {
      title: "Windows, con soporte completo",
      body: "Meses de correcciones para Windows: rutas, bloqueos de archivos, creación de usuarios, funciones de base de datos. Clona, instala, arranca.",
    },
    native: {
      title: "Sin compilador",
      body: "El hash de contraseñas pasó a binarios precompilados: sin node-gyp, sin herramientas de compilación. Mismo algoritmo, los hashes existentes siguen siendo válidos.",
    },
    revive: {
      title: "Se levanta solo",
      body: "El servidor de producción se reinicia tras un fallo, y reiniciar la base de datos ya no tumba la app con ella.",
    },
  },
  security: {
    title: "Más seguro por defecto",
    intro: "Trabajo de seguridad que nunca verás. De eso se trata.",
    e2e: {
      title: "Un robot prueba cada página",
      body: "60 suites de pruebas de extremo a extremo recorren ahora las páginas reales en un navegador real. Encontraron ocho agujeros de seguridad y los cerramos, desde una redirección abierta hasta archivos privados guardados en una caché pública.",
      link: "Lee lo que encontró",
    },
    patches: {
      title: "Imagen base parcheada",
      body: "Nuestro contenedor descarga los últimos parches de seguridad de Alpine, incluida la corrección de CVE-2026-111497.",
    },
    toolCalls: {
      title: "Menos llamadas a herramientas rotas",
      body: "Cuando un modelo envía el JSON de una llamada a herramienta mal formado, se repara en vez de hacer fallar todo el turno.",
    },
  },
  cta: {
    title: "Compruébalo tú mismo.",
    subtitle:
      "Todos estos cambios ya están activos en {{appName}} y en el código abierto, si ejecutas tu propia instancia.",
    chat: "Empieza a chatear",
    selfHost: "Alójalo tú mismo",
  },
};
