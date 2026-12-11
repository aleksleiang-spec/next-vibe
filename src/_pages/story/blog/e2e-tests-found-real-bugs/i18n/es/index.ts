import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Un bot pulsó cada botón y halló ocho fallos reales.",
    description:
      "Creamos pruebas E2E que abren páginas reales en un navegador real y cubren cada endpoint de cara al cliente. Esto es lo que detectaron.",
    category: "Ingeniería",
    imageAlt:
      "Pruebas de extremo a extremo recorriendo {{appName}} en un navegador real",
    keywords:
      "pruebas E2E, Playwright, seguridad, SSRF, open redirect, next-vibe, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Ingeniería",
    readTime: "7 min de lectura",
    title:
      "Un robot pulsó todos los botones. Encontró ocho fallos de seguridad.",
    subtitle:
      "Dejamos de probar piezas sueltas y empezamos a probar páginas completas. Un navegador real, un servidor real y clics reales en todos los endpoints que usan los clientes.",
  },
  intro: {
    lead: "Nuestro código pasaba la comprobación de tipos, el lint y las pruebas unitarias. Aun así salían errores a producción. Nada exótico: un formulario de restablecimiento que ignoraba la confirmación de la contraseña, enlaces de factura que no llevaban a ninguna parte, un feed que mostraba hilos borrados.",
    p1: "Todos vivían en el hueco entre las piezas. La función estaba bien. La página que la rodeaba, no. Así que creamos un framework de pruebas que solo se preocupa de una cosa: lo que un cliente ve y envía de verdad.",
  },
  why: {
    title: "¿Por qué probar la página real?",
    intro:
      "Cada capa de pruebas detecta un tipo distinto de error. Solo la última ve lo que ven tus usuarios.",
    unit: {
      label: "Prueba unitaria",
      title: "Comprueba una función",
      body: "Rápida y barata. Ciega al cableado: URL equivocada, nombre de campo equivocado, un botón que nunca envía nada.",
    },
    api: {
      label: "Prueba de API",
      title: "Comprueba una petición",
      body: "Demuestra que el servidor responde. Nunca demuestra que la página envíe esa petición ni que muestre la respuesta.",
    },
    e2e: {
      label: "De extremo a extremo",
      title: "Comprueba el recorrido completo",
      body: "Abre la página en Chromium, escribe como una persona, pulsa enviar y lee la respuesta directamente de la red. Si funciona aquí, funciona para los clientes.",
    },
  },
  how: {
    title: "Cómo funciona el arnés de pruebas",
    intro:
      "Playwright controlado desde bun test, construido sobre las definiciones de endpoints de next-vibe. La definición ya conoce cada campo, así que la prueba no necesita conocerlos.",
    step1: {
      title: "Abre la página real",
      body: "La prueba abre una página real, como /user/login o /story/framework. Espera a que React tome el control del formulario antes de escribir.",
    },
    step2: {
      title: "Rellena con valores tipados",
      body: "Pasas valores, no selectores. Los controladores de campo leen la definición y manejan la interfaz visible: escriben, eligen una opción por su etiqueta, adjuntan un archivo.",
    },
    step3: {
      title: "Captura la llamada en la red",
      body: "Enviar devuelve la verdad: el cuerpo de la petición, el estado y la respuesta. El arnés comprueba que la petición llevaba exactamente lo que se escribió.",
    },
    step4: {
      title: "Graba una vez, reproduce siempre",
      body: "Cada prueba graba las llamadas a los proveedores de pago de IA, imagen, música y vídeo en la primera ejecución. Después reproduce esas grabaciones. Sin cargos inesperados y con resultados reproducibles.",
    },
    step5: {
      title: "Informa de la cobertura",
      body: "Un informe de cobertura cuenta cada endpoint público: un éxito y un rechazo por cada uno. Los huecos se ven, no se suponen.",
    },
    codeCaption: "Un spec completo. Sin selectores, sin mocks.",
  },
  numbers: {
    title: "El marcador",
    suites: "suites de pruebas",
    covered: "endpoints públicos con cobertura completa",
    security: "agujeros de seguridad cerrados",
    note: "El resto de endpoints necesita claves de proveedores de pago para búsqueda, scraping y voz antes de poder grabarse.",
  },
  security: {
    title: "Los agujeros de seguridad que encontró",
    intro:
      "Ninguno apareció en la comprobación de tipos ni en las pruebas unitarias. Todos aparecieron en cuanto un navegador real recorrió el flujo real.",
    openRedirect: {
      title: "Open redirect en /track",
      body: "Cualquiera podía crear un enlace que rebotaba a través de nuestro dominio hacia cualquier web. Los destinos externos ahora necesitan una firma HMAC.",
    },
    ssrf: {
      title: "SSRF mediante URL proporcionadas por el usuario",
      body: "Las URL que le pasas a la IA podían apuntar a direcciones internas. Ahora una protección resuelve el DNS y comprueba cada salto de redirección.",
    },
    ssrCache: {
      title: "Caché del servidor compartida entre peticiones",
      body: "La caché de consultas del renderizado en servidor podía llevar los datos de un usuario al renderizado de otra página. Ahora está aislada por petición.",
    },
    systemPrompt: {
      title: "La depuración del prompt de sistema leía cualquier hilo",
      body: "Un endpoint de depuración no comprobaba de quién era el hilo. Ahora sí.",
    },
    publicFeed: {
      title: "El feed público mostraba hilos ocultos",
      body: "Los hilos ocultos y borrados aparecían en el feed público. Ahora se filtran.",
    },
    loginOptions: {
      title: "Las opciones de inicio de sesión delataban cuentas",
      body: "La respuesta de las opciones de inicio de sesión revelaba si un correo tenía cuenta. Ya no lo hace.",
    },
    resetPassword: {
      title: "El restablecimiento ignoraba la confirmación",
      body: "El paso de confirmación al restablecer la contraseña ignoraba el campo de confirmación. Ahora, si no coinciden, se rechaza.",
    },
    privateFiles: {
      title: "Archivos privados en caché pública",
      body: "Los archivos privados se servían con Cache-Control: public, así que las cachés compartidas podían guardarlos. Ahora son privados.",
    },
  },
  broken: {
    title: "Y lo que simplemente estaba roto",
    intro: "Estos fallos pasaban desapercibidos y afectaban a usuarios reales:",
    items: {
      attachments:
        "Las URL de los adjuntos del chat y los informes de errores del cliente devolvían 404.",
      permissions:
        "Los permisos raíz nunca se cargaban: los clientes no podían publicar en Compartido.",
      embed: "El montaje del widget incrustado no funcionaba.",
      invoices: "Los enlaces de los correos de factura devolvían 404.",
      models: "La página de modelos era inutilizable.",
      music: "La generación de música en OpenRouter fallaba.",
      fixtures:
        "Un fallo en el ámbito de los fixtures de prueba dejaba pasar llamadas reales de pago.",
      pglite:
        "Las bases de datos locales PGlite devolvían filas equivocadas en INSERT…RETURNING.",
      pagination: "La paginación para visitantes en /tools estaba rota.",
    },
    footer:
      "Además de una larga lista de textos sin traducir y arreglos de widgets.",
  },
  closing: {
    title: "Qué significa esto para ti",
    p1: "Cada página que usas para registrarte, iniciar sesión, pagar, chatear, generar o suscribirte tiene ahora una prueba que la abre en un navegador real y hace lo mismo que tú. Cuando cambiamos algo, el robot la recorre otra vez antes que tú.",
    p2: "El framework viene incluido en next-vibe. Si construyes sobre él, tus endpoints tienen el mismo arnés gratis.",
  },
  cta: {
    title: "Lee el arnés. Úsalo en tu propio código.",
    subtitle:
      "El framework E2E es de código abierto y forma parte de next-vibe. Un archivo spec por funcionalidad, junto a su definición.",
    github: "Ver en GitHub",
    framework: "Explora next-vibe",
  },
};
