import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Política de privacidad | {{appName}}",
    category: "Información legal",
    description:
      "Cómo protege {{appName}} tu privacidad, guarda tus chats, gestiona el modo incógnito y detalla cada proveedor de IA y pagos que utilizamos.",
    imageAlt: "Política de privacidad",
    keywords:
      "política de privacidad, protección de datos, privacidad de usuarios, privacidad de {{appName}}",
    ogTitle: "Política de privacidad | {{appName}}",
    ogDescription:
      "Cómo protege {{appName}} tu privacidad, guarda tus chats, gestiona el modo incógnito y detalla cada proveedor de IA y pagos que utilizamos.",
    twitterTitle: "Política de privacidad | {{appName}}",
    twitterDescription:
      "Cómo protege {{appName}} tu privacidad, guarda tus chats, gestiona el modo incógnito y detalla cada proveedor de IA y pagos que utilizamos.",
  },
  printAriaLabel: "Imprimir la política de privacidad",
  onThisPage: "En esta página",
  printButton: "Imprimir",
  title: "Política de privacidad",
  lastUpdated: "Última actualización: 5 de diciembre de 2026",
  bindingVersionNotice:
    "Esta traducción se facilita a título informativo. La versión en alemán es la jurídicamente vinculante.",
  introduction:
    "{{appName}} protege tu privacidad. Esta política explica cómo recopilamos, usamos y protegemos tus datos personales cuando usas nuestra plataforma de chat con IA sin censura.",
  sections: {
    informationCollect: {
      title: "Datos que recopilamos",
      description:
        "Recopilamos los datos que nos proporcionas directamente y los que se recogen de forma automática cuando usas el servicio.",
    },
    personalData: {
      title: "Datos personales",
      description: "Podemos recopilar los siguientes datos personales:",
      items: {
        name: "Nombre y datos de contacto",
        email: "Dirección de correo electrónico",
        phone: "Número de teléfono (opcional)",
        company: "Nombre de la empresa (opcional)",
        billing: "Datos de facturación y pago",
        payment: "Método de pago y detalles de las transacciones",
        idDocument:
          "Foto de un documento de identidad y un selfie sosteniéndolo (solo si eliges la verificación de identidad para la API; se borra justo después de la decisión)",
      },
    },
    socialMediaData: {
      title: "Datos de redes sociales",
      description:
        "Si conectas cuentas de redes sociales, podemos recopilar información de tu perfil y datos relacionados en la medida en que lo permitan esas plataformas.",
    },
    derivativeData: {
      title: "Datos derivados",
      description:
        "Podemos generar datos anonimizados y agregados a partir de tu uso para mejorar nuestros servicios.",
    },
    useOfInformation: {
      title: "Cómo usamos tus datos",
      description:
        "Usamos los datos que recopilamos para varios fines, entre ellos:",
      items: {
        provide: "Prestar y mantener nuestros servicios de chat con IA",
        process: "Tramitar tus transacciones y administrar tu cuenta",
        send: "Enviarte novedades, boletines y comunicaciones comerciales",
        respond: "Responder a tus consultas y darte asistencia",
        monitor:
          "Supervisar y analizar los patrones de uso para mejorar nuestra plataforma",
        personalize:
          "Personalizar tu experiencia y ofrecerte contenido relevante",
        fraud:
          "Para prevenir fraudes de pago y contracargos, incluido el límite de la API para nuevos pagos con tarjeta y la verificación de identidad voluntaria que revisa nuestra asistente de IA",
      },
    },
    hosting: {
      title: "Dónde se almacenan tus datos",
      servers:
        "Tu cuenta, tus chats, tus recuerdos, tus archivos y tus registros de pago se almacenan en servidores virtuales que alquilamos a Hostinger en centros de datos situados en Alemania. La base de datos (PostgreSQL), el almacenamiento de archivos (MinIO) y la caché (Redis) funcionan en esos servidores y los operamos nosotros. No utilizamos ningún otro almacenamiento en la nube.",
      replica:
        "Se conserva una copia de seguridad diaria en hardware controlado por el operador en Alemania.",
      email:
        "Nuestro servidor de correo funciona en un servidor virtual en Suiza. La Comisión Europea reconoce que Suiza ofrece un nivel de protección de datos adecuado.",
    },
    disclosure: {
      title: "Comunicación de datos",
      description:
        "Podemos comunicar tus datos cuando lo exija la ley o para proteger nuestros derechos y nuestra seguridad.",
    },
    businessTransfers: {
      title: "Cambio de operador",
      description:
        "Si un nuevo operador se hace cargo del servicio, podemos transferirle tus datos.",
    },
    thirdParty: {
      title: "Servicios de terceros",
      description:
        "Salvo en los casos descritos de comunicación exigida por ley o de cambio de operador, solo compartimos datos personales con los proveedores que figuran a continuación y en la medida necesaria para sus servicios. Tu cuenta, tus conversaciones y tus archivos se guardan en nuestros propios servidores en Alemania.",
      aiNotice:
        "Cuando chateas o generas contenido multimedia, la solicitud va al proveedor del modelo que elegiste. Contiene lo que el modelo necesita para responder: tu mensaje, los mensajes anteriores de la conversación, los adjuntos, las instrucciones y recuerdos que usa la IA y el nombre visible de tu perfil. No enviamos tu dirección de correo ni el ID de tu cuenta. Intermediarios como OpenRouter, NanoGPT y Venice pasan la solicitud a la empresa que ejecuta el modelo, por ejemplo OpenAI, Anthropic, Google, xAI, DeepSeek o Mistral. Cuánto tiempo guarda un proveedor una solicitud y qué puede hacer con ella lo deciden sus propias condiciones. No entrenamos modelos de IA con tus chats (consulta la sección sobre entrenamiento de IA).",
      transfers:
        "Las transferencias a hosttech GmbH en Suiza y a Mojeek Limited en el Reino Unido se amparan en las decisiones de adecuación de la Comisión Europea (art. 45 del RGPD). Stripe Payments Europe, Ltd. tiene su sede en Irlanda. Para las transferencias ulteriores a la entidad estadounidense certificada Stripe, LLC, Stripe recurre a la decisión de adecuación del Marco de Privacidad de Datos UE-EE. UU. cuando la certificación cubre los datos. Google LLC puede recibir solicitudes de un intermediario de IA como operador del modelo. Google LLC también está certificada en ese marco.",
      transferClauses:
        "Las condiciones públicas de tratamiento de OpenRouter, Inc., Brave Search API (Brave Software, Inc.) y Yep (Ahrefs Pte. Ltd.) contemplan las cláusulas contractuales tipo de la Comisión Europea para transferencias a terceros países, en la medida en que se apliquen esas condiciones (art. 46.2.c del RGPD). Eden AI SAS tiene su sede en Francia. Su acuerdo de tratamiento incluye estas cláusulas entre las garantías para las transferencias ulteriores necesarias fuera del EEE. Las garantías en una transferencia ulterior dependen del destinatario y de la vía empleada. Puedes pedir una copia de las cláusulas aplicables o información sobre las garantías utilizadas en {{email}}.",
      transferExceptions:
        "NanoGPT LLC indica que no ofrece cláusulas contractuales tipo. La documentación pública de Venice.ai, Uncensored AI (uncensored.ai), OpenUncensored, FreedomGPT Inc., Gab AI Inc., ModelsLab, Kagi Inc. y NOWPayments (FD Transfers LLC) no confirma que nuestras transferencias dispongan de una certificación o garantía adecuada. Whop, Inc. menciona las cláusulas contractuales tipo como posible garantía. Su política de privacidad no aclara si se aplican a esos pagos. En ausencia de una decisión de adecuación y de garantías adecuadas, el art. 49.1.b del RGPD solo permite, como excepción, una transferencia ocasional que sea necesaria para ejecutar tu contrato con nosotros o adoptar medidas precontractuales que hayas solicitado. La excepción no ampara transferencias habituales. Las autoridades de Estados Unidos, India y San Vicente y las Granadinas pueden acceder a los datos en virtud de su legislación. Allí tus derechos y vías de recurso pueden ser limitados.",
      labels: {
        purpose: "Finalidad",
        data: "Datos compartidos",
        privacyPolicy: "Política de privacidad",
        training: "Almacenamiento y entrenamiento",
      },
      groups: {
        hosting: "Alojamiento y almacenamiento",
        email: "Correo electrónico",
        payments: "Pagos",
        ai: "Modelos de IA",
        web: "Búsqueda web y carga de páginas",
      },
      providers: {
        hostinger: {
          purpose:
            "Nos alquila los servidores virtuales en los que funciona la plataforma. La base de datos, el almacenamiento de archivos (MinIO) y la caché (Redis) los operamos nosotros en esos servidores. No interviene ningún servicio de almacenamiento en la nube aparte.",
          data: "Todo lo que se guarda en la plataforma: datos de la cuenta, chats, recuerdos, archivos subidos y generados, registros de pago.",
          location: "Servidores en Alemania, empresa en Lituania (UE)",
        },
        hosttech: {
          purpose:
            "Nos alquila el servidor virtual en el que operamos nuestro propio servidor de correo (mailcow). Este envía códigos de registro, recibos y boletines, y recibe los correos que nos escribes.",
          data: "Dirección de correo, nombre, contenido de los correos. En la verificación de identidad para la API, también la imagen de tu documento y tu selfie hasta la decisión.",
          location: "Suiza (decisión de adecuación de la UE)",
        },
        whop: {
          purpose:
            "Pagos con tarjeta de suscripciones y paquetes de créditos, y sus facturas. Para la verificación de identidad para la API obtenemos el nombre del titular y los datos de la tarjeta que Whop registró de tus pagos.",
          data: "Nombre, dirección de correo, dirección de facturación, datos de pago, importes, el ID de tu cuenta. Nunca vemos el número completo de tu tarjeta.",
          location: "EE. UU.",
        },
        stripe: {
          purpose:
            "Pagos con tarjeta de suscripciones contratadas a través de Stripe. Los nuevos pagos se gestionan actualmente a través de Whop.",
          data: "Nombre, dirección de correo, dirección de facturación, datos de pago, importes, el ID de tu cuenta. Nunca vemos el número completo de tu tarjeta.",
          location:
            "Stripe Payments Europe, Ltd., Irlanda (UE); empresa matriz en EE. UU.",
        },
        paypal: {
          purpose:
            "Solo si pagaste con PayPal en el proceso de pago de Stripe.",
          data: "Nombre, dirección de correo, datos de pago, importes.",
          location: "PayPal (Europe) S.à r.l. et Cie, S.C.A., Luxemburgo (UE)",
        },
        nowpayments: {
          purpose: "Pagos con criptomonedas.",
          data: "El ID de tu cuenta en el número de pedido, producto e importe, datos de la billetera y de la transacción. En pagos cripto recurrentes, también tu dirección de correo.",
          location: "San Vicente y las Granadinas",
        },
        anthropic: {
          purpose:
            "Nuestra asistente de IA Thea funciona con modelos Claude de Anthropic. Thea realiza las verificaciones de identidad para la API y decide sobre ellas.",
          data: "En una verificación: foto del documento, selfie, datos de la cuenta y de los pagos con tarjeta, como se describe en la sección Verificación de identidad para la API.",
          location: "EE. UU.",
          training:
            "Anthropic afirma que no entrena modelos de IA con datos de su API comercial y que los borra tras un plazo de conservación limitado.",
        },
        openrouter: {
          purpose:
            "Enruta las solicitudes de la mayoría de los modelos de chat (por ejemplo de OpenAI, Anthropic, Google, xAI, DeepSeek, Mistral y Qwen) y de algunos modelos de imagen y video a la empresa que los ejecuta.",
          data: "Contenido de la solicitud a la IA, como se describe arriba. La empresa que ejecuta el modelo recibe el mismo contenido.",
          location: "EE. UU.",
          training:
            "OpenRouter declara que no entrena con las solicitudes. La empresa que ejecuta el modelo puede almacenar las solicitudes y, en algunos modelos, usarlas para entrenamiento según sus propias condiciones. Actualmente no limitamos el enrutamiento a proveedores que excluyan el almacenamiento o el entrenamiento.",
        },
        nanogpt: {
          purpose: "Modelos de chat, imagen y video, texto a voz.",
          data: "Contenido de la solicitud a la IA, texto que quieres escuchar.",
          location: "EE. UU.",
          training:
            "NanoGPT declara que no entrena con las solicitudes y que, por defecto, no almacena el contenido de los prompts. Según NanoGPT, algunos modelos y rutas marcados expresamente son una excepción.",
        },
        venice: {
          purpose: "Modelos de chat, imagen y video sin censura.",
          data: "Contenido de la solicitud a la IA.",
          location: "EE. UU.",
          training:
            "Venice declara que no almacena el contenido de los prompts ni de las respuestas. En algunos modelos pasa las solicitudes a otros proveedores, que pueden almacenarlas según sus propias condiciones.",
        },
        uncensoredAi: {
          purpose: "Modelo de chat UncensoredLM.",
          data: "Contenido de la solicitud a la IA.",
          location: "EE. UU.",
          training:
            "uncensored.ai declara que tus datos no se usan para entrenar modelos de IA. Pasa las solicitudes a su proveedor de computación Parasail AI, que puede conservar datos temporalmente.",
        },
        openuncensored: {
          purpose: "Modelos de chat abliterados y sin censura.",
          data: "Contenido de la solicitud a la IA.",
          location: "EE. UU.",
          training:
            "OpenUncensored declara que no registra el texto de los prompts ni de las respuestas, solo metadatos de la solicitud como la hora, el modelo y el número de tokens. Su política no aborda el entrenamiento; los servidores a los que enruta aplican sus propias condiciones.",
        },
        freedomgpt: {
          purpose: "Modelos de chat de FreedomGPT.",
          data: "Contenido de la solicitud a la IA.",
          location: "EE. UU.",
          training:
            "La política de FreedomGPT no indica si las solicitudes a la API se almacenan o se usan para entrenamiento. Declara que usa los datos para mejorar su servicio.",
        },
        gabAi: {
          purpose: "Modelos de chat de Gab AI.",
          data: "Contenido de la solicitud a la IA.",
          location: "EE. UU.",
          training:
            "Gab AI indica que utiliza datos de conversaciones para mejorar sus modelos. Su política de privacidad no fija un plazo de conservación concreto para las solicitudes a la API.",
        },
        modelslab: {
          purpose: "Modelos de imagen, video y música.",
          data: "Tu prompt y las imágenes que adjuntes.",
          location: "India",
          training:
            "La política de ModelsLab no aborda el almacenamiento de las solicitudes ni el entrenamiento con ellas.",
        },
        edenAi: {
          purpose:
            "Voz a texto y texto a voz. Pasa el audio o el texto al motor de voz que utiliza.",
          data: "Grabaciones de voz que transcribes, texto que quieres escuchar.",
          location: "Francia (UE)",
          training:
            "Eden AI declara que los datos de los clientes nunca se usan para entrenar modelos de IA y que, por defecto, no almacena el contenido de las solicitudes. Cuenta con la certificación ISO/IEC 27001.",
        },
        braveSearch: {
          purpose: "Búsqueda web cuando la IA busca en internet.",
          data: "La consulta que escribe la IA. Sin datos de la cuenta.",
          location: "EE. UU.",
          training:
            "Brave conserva las consultas de búsqueda como máximo 90 días. Su política no aborda el entrenamiento.",
        },
        mojeekSearch: {
          purpose: "Búsqueda web cuando la IA busca en internet.",
          data: "La consulta que escribe la IA. Sin datos de la cuenta.",
          location: "Reino Unido",
          training:
            "Mojeek declara que no usa las consultas de la API para sus propios fines y que las conserva como máximo 90 días para corregir errores.",
        },
        yepSearch: {
          purpose: "Búsqueda web cuando la IA busca en internet.",
          data: "La consulta que escribe la IA. Sin datos de la cuenta.",
          location: "Singapur",
          training:
            "No pudimos verificar qué publica Yep sobre el almacenamiento de consultas; se aplican sus propias condiciones.",
        },
        kagi: {
          purpose:
            "Búsqueda web y respuestas web breves cuando la IA busca en internet.",
          data: "La consulta que escribe la IA. Sin datos de la cuenta.",
          location: "EE. UU.",
          training:
            "Kagi declara que registra las consultas a la API solo de forma temporal y sin vincularlas a una cuenta. Su política no aborda el entrenamiento.",
        },
        scrappey: {
          purpose: "Carga una página web cuando la IA lee un enlace.",
          data: "La dirección de la página. Sin datos de la cuenta.",
          location: "UE",
          training:
            "Scrappey trata la dirección de la página como encargado del tratamiento en la UE. Su política no aborda el entrenamiento.",
        },
      },
    },
    training: {
      title: "Entrenamiento de IA con tu contenido",
      ours: "No entrenamos ni ajustamos modelos de IA con tus chats, archivos, grabaciones de voz ni ningún otro contenido tuyo, y no vendemos ni cedemos bajo licencia tu contenido a nadie para entrenamiento. Tu contenido solo se usa para responder a tus solicitudes.",
      providers:
        "Cada solicitud va al proveedor del modelo que eliges. Lo que ese proveedor puede almacenar o usar para entrenamiento lo determinan sus propias condiciones. La lista de proveedores de servicios de arriba indica, para cada proveedor de IA y de búsqueda, lo que publica sobre el almacenamiento de las solicitudes y el entrenamiento con ellas, con un enlace a su política.",
      optOut:
        "Por nuestra parte no hay nada que desactivar, porque no entrenamos modelos. Para que una solicitud no llegue a un proveedor, elige un modelo de otro proveedor: el selector de modelos muestra quién ejecuta cada modelo. No introduzcas datos que no compartirías con el proveedor del modelo que usas.",
    },
    retention: {
      title: "Plazos de conservación y supresión",
      description: "Cuánto tiempo conservamos cada tipo de dato:",
      items: {
        account:
          "Datos de la cuenta, chats, recuerdos y archivos: mientras exista tu cuenta. Puedes eliminar chats, carpetas y recuerdos concretos en cualquier momento.",
        deletion:
          "La eliminación de la cuenta en Configuración surte efecto de inmediato. Se borran tu perfil, tus chats, tus recuerdos, tus direcciones, tu suscripción, los datos de referidos y tu suscripción al boletín. Los archivos que subiste o generaste se borran automáticamente en el plazo de una hora. Se eliminan los datos personales de los registros de visitas vinculados y de las solicitudes de contacto. El registro de movimientos de créditos se conserva sin ningún vínculo contigo. Las facturas y los registros de pago se conservan 8 años sin vínculo con tu cuenta, porque lo exige la normativa fiscal.",
        backups:
          "Copias de seguridad: los datos eliminados desaparecen de todas las copias de seguridad en un plazo de 35 días.",
        guestMedia:
          "Contenido multimedia creado sin cuenta: se elimina 4 meses después de su creación si nunca creas una cuenta.",
        leads:
          "Registros de visitantes sin cuenta (identificador del navegador, datos de medición de visitas, idioma y datos facilitados si usaste el formulario de contacto): todavía no hay un plazo de supresión automática. Escríbenos por correo electrónico si quieres que los borremos.",
        logs: "Registros de errores, que pueden contener el ID de tu cuenta: 180 días. Si eliminas tu cuenta, tu ID en ellos se sustituye por un seudónimo aleatorio.",
        billing:
          "Facturas y registros de pago: los conservan nuestros proveedores de pago y nuestra contabilidad durante el plazo que exige la normativa fiscal y mercantil. Nosotros los conservamos 8 años; tras eliminar la cuenta, sin ningún vínculo con ella.",
        idCheck:
          "Verificación de identidad para la API: el correo con las imágenes de tu documento se borra del buzón de revisión justo después de la decisión. La decisión, sus fechas, la prueba de tu consentimiento y el hash del archivo se conservan mientras exista tu cuenta.",
      },
    },
    legal: {
      title: "Base jurídica del tratamiento",
      description:
        "Tratamos tus datos personales sobre las siguientes bases jurídicas del RGPD:",
      items: {
        contract:
          "Contrato (art. 6.1.b del RGPD): tu cuenta, tus conversaciones, archivos y recuerdos, el uso sin cuenta, incluidos los créditos de invitado, el envío de solicitudes al proveedor del modelo elegido, los pagos, la atención al cliente y las consultas sobre el contrato, y la conservación de tu confirmación de mayoría de edad para los modelos sin censura.",
        consent:
          "Consentimiento (art. 6.1.a RGPD): el boletín. Puedes retirar tu consentimiento en cualquier momento con efectos para el futuro.",
        legalObligation:
          "Obligación legal (art. 6.1.c RGPD): la conservación de facturas y justificantes de pago que exige la normativa fiscal y mercantil, y las comunicaciones a autoridades cuando la ley lo exige.",
        legitimateInterests:
          "Intereses legítimos (art. 6.1.f del RGPD): seguridad de la plataforma, prevención de abusos y fraudes, registros de errores, mejora del servicio con datos de uso agregados y gestión de las recompensas por recomendación si indicas un código al registrarte.",
        idCheck:
          "Consentimiento explícito (art. 6.1.a, art. 9.2.a y art. 22.2.c RGPD): la verificación de identidad para la API, incluida la revisión automatizada por nuestra asistente de IA y la comparación facial. Intereses legítimos (art. 6.1.f RGPD): el límite de la API para nuevos pagos con tarjeta y la conservación del resultado, la prueba del consentimiento y el hash del archivo de una verificación.",
      },
    },
    security: {
      title: "Medidas de seguridad",
      description:
        "Aplicamos medidas técnicas y organizativas adecuadas para proteger tus datos personales frente al acceso no autorizado, la modificación, la divulgación o la destrucción. Sin embargo, ningún método de transmisión por internet es totalmente seguro.",
      certificates:
        "Entre nuestras medidas figuran: acceso de administrador a los servidores solo con claves SSH, base de datos y almacenamiento de archivos no accesibles desde internet, HTTPS en todas las conexiones y contraseñas almacenadas únicamente como hashes Argon2id. No contamos con ninguna certificación propia, como ISO 27001. Nuestro proveedor de alojamiento declara que Hostinger Operations, UAB está certificada conforme a ISO/IEC 27001:2022.",
    },
    rights: {
      title: "Tus derechos de protección de datos",
      description:
        "La legislación sobre protección de datos te reconoce ciertos derechos respecto de tus datos personales:",
      items: {
        access: "Derecho de acceso a tus datos personales",
        correction:
          "Derecho a rectificar datos inexactos y completar los que estén incompletos",
        deletion:
          "Derecho de supresión: elimina tu cuenta desde Configuración para que se borren tus datos personales",
        restriction: "Derecho a la limitación del tratamiento",
        portability:
          "Derecho a la portabilidad: exporta tus datos en formato JSON desde Configuración, con enlaces de descarga a tus archivos subidos y generados",
        complaint:
          "Derecho a presentar una reclamación ante una autoridad de control. La autoridad competente para nosotros es la Oficina Estatal de Baviera para la Supervisión de la Protección de Datos (BayLDA), Ansbach.",
      },
      objectionTitle: "Derecho de oposición",
      objection:
        "Puedes oponerte en cualquier momento al tratamiento basado en intereses legítimos por motivos relacionados con tu situación particular (art. 21.1 del RGPD). Puedes oponerte en cualquier momento y sin necesidad de justificarlo al tratamiento con fines de mercadotecnia directa (art. 21.2 del RGPD).",
      request:
        "Usa Configuración para exportar tus datos o eliminar tu cuenta. Para todo lo demás, o si prefieres el correo electrónico, escríbenos. Respondemos en el plazo de un mes.",
    },
    business: {
      title: "Clientes empresariales",
      description:
        "Si usas {{appName}} con fines empresariales y tratas con él datos personales de otras personas, celebramos contigo un contrato de encargo del tratamiento conforme al artículo 28 del RGPD. En él se indican nuestro alojamiento, nuestros subencargados y nuestras medidas de seguridad.",
      link: "Contrato de encargo del tratamiento (plantilla)",
    },
    cookies: {
      title: "Cookies y códigos de recomendación",
      description:
        "La cookie de invitado contiene un identificador de navegador generado al azar. Sirve para asociar a tu sesión los créditos de invitado y la confirmación de que tienes al menos 18 años, y para evitar abusos del acceso gratuito. Configuramos la cookie para que dure hasta 10 años. Tu navegador puede borrarla antes. Otras cookies necesarias mantienen tu sesión iniciada, recuerdan tu idioma o protegen las solicitudes contra falsificaciones (art. 25.2.2 de la ley alemana TDDDG). Para medir las visitas usamos este identificador para vincular las llegadas con el registro de visitante de tu navegador. Al registrarte, usamos el código de tu enlace o formulario para gestionar las recompensas por recomendación.",
    },
    visitMeasurement: {
      title: "Medición de visitas",
      details:
        "Si llegas a determinadas páginas públicas sin iniciar sesión, guardamos en nuestros servidores la hora, la ruta de la página de entrada, el nombre de host del sitio de procedencia y, si los hay, determinadas etiquetas de campaña (parámetros UTM) y el código de recomendación. De la dirección de procedencia conservamos solo el nombre de host, por ejemplo, google.com. Asociamos estos datos a tu registro de visitante para vincular un posible registro posterior con la visita.",
      purpose:
        "Nuestro interés legítimo es saber qué páginas y socios nos traen visitantes y registros (art. 6.1.f del RGPD). Para ello no usamos cookies adicionales, huellas digitales del navegador ni servicios de análisis de terceros. Tampoco comunicamos estos datos a los sitios de procedencia ni a los socios. Borramos estos datos junto con el registro de visitante. En el apartado sobre conservación y eliminación explicamos cómo solicitarlo.",
      objection:
        "Puedes oponerte en cualquier momento a que midamos las visitas desde este navegador (art. 21 del RGPD). Guardamos tu decisión en el registro de visitante y dejamos de anotar nuevas llegadas asociadas a ese registro. Mantienes el acceso y tus créditos de invitado. Si tu navegador borra la cookie de invitado, no podremos reconocer ese registro en una próxima visita.",
      action: "No medir mis visitas",
      saved: "La medición de visitas está desactivada para este navegador.",
      error:
        "No pudimos guardar tu solicitud. Recarga la página y vuelve a intentarlo.",
    },
    apiIdCheck: {
      title: "Verificación de identidad para la API",
      details:
        "Para evitar fraudes con tarjeta y contracargos, los créditos pagados con tarjeta en una cuenta nueva solo pueden usarse a través de la API (/v1) hasta un límite diario durante los primeros 7 días después del primer pago con tarjeta. El chat no se ve afectado, y los créditos pagados con criptomonedas o concedidos por nosotros no tienen límite. Tras un reembolso o un contracargo, los 7 días vuelven a empezar con tu siguiente pago con tarjeta. Si no quieres esperar, puedes desbloquear la API antes con una verificación de identidad en la página de claves de API. La verificación es voluntaria.",
      review:
        "Para la verificación subes una foto de tu pasaporte, DNI o documento de identidad, o permiso de conducir, y un selfie en el que sostienes el documento junto a un código de un solo uso que te mostramos en pantalla y que escribes a mano. El selfie demuestra que tienes el documento en tus manos en ese momento y que la foto se hizo para esta verificación. Puedes tapar el número del documento y todo lo demás salvo tu nombre y tu foto. Enviamos las imágenes por correo electrónico a nuestro propio buzón de revisión en nuestro servidor de correo en Suiza, junto con tu dirección de correo, el nombre de tu cuenta, su fecha de creación y tu ID de usuario, el código que te mostramos, si el mismo archivo de documento ya se envió desde otra cuenta, y los datos que nuestro proveedor de pagos Whop registró de tus pagos con tarjeta: fecha, importe, estado, nombre del titular, marca de la tarjeta, últimos cuatro dígitos, país de emisión y de facturación, resultado de 3-D Secure y avisos de disputa.",
      aiReview:
        "La verificación la hace nuestra asistente de IA Thea, no una persona. Thea lee el nombre del documento y lo compara con el nombre del titular de tus pagos con tarjeta. Comprueba que el archivo muestra un pasaporte, documento de identidad o permiso de conducir legible y vigente, compara la cara del selfie con la foto del documento, revisa el código escrito a mano y tiene en cuenta los datos de pago indicados arriba. Después, Thea aprueba o rechaza la verificación por sí sola. Un rechazo indica uno de estos motivos: el nombre no coincide, la foto no se puede leer, el archivo no es un documento de identidad, el documento ha caducado o no se pudo confirmar. Una aprobación desbloquea la API completa al instante; tras un rechazo, el límite diario se mantiene. Se trata de una decisión basada únicamente en el tratamiento automatizado en el sentido del artículo 22 del RGPD. No usamos ningún servicio externo de verificación de identidad.",
      provider:
        "Thea funciona con modelos Claude de nuestro proveedor de modelos de IA, Anthropic, PBC (EE. UU.). Para la revisión, el correo con tus imágenes y los datos indicados se envía a Anthropic, directamente o a través de OpenRouter, Inc. (EE. UU.). Anthropic trata este contenido solo para realizar la revisión y, según sus condiciones comerciales, no lo usa para entrenar modelos de IA. Las condiciones comerciales de Anthropic incluyen un acuerdo de tratamiento de datos con las cláusulas contractuales tipo de la Comisión Europea (art. 46.2.c RGPD); sobre OpenRouter, consulta la lista de proveedores de servicios. Las autoridades de EE. UU. pueden acceder a datos conforme a su legislación. No guardamos las imágenes en nuestra base de datos ni en nuestro almacenamiento de archivos.",
      purpose:
        "La base jurídica para la subida, la transferencia a nuestro proveedor de modelos de IA y la revisión de tu documento y de tus datos de pago es tu consentimiento explícito (art. 6.1.a RGPD). Comparar la cara del selfie con la foto del documento puede suponer un tratamiento de datos biométricos (art. 9.1 RGPD); para ello te pedimos un consentimiento explícito aparte (art. 9.2.a RGPD). La decisión automatizada está permitida porque das tu consentimiento explícito a ella (art. 22.2.c y 22.4 RGPD). Das ambos consentimientos marcando dos casillas separadas que no vienen marcadas; sin las dos no aceptamos ninguna subida. Guardamos qué versión del texto de consentimiento aceptaste y cuándo. Si no das tu consentimiento, la única consecuencia es que esperas a que pasen los 7 días.",
      rights:
        "Tienes derecho a obtener intervención humana, a expresar tu punto de vista y a impugnar la decisión (art. 22.3 RGPD). Si Thea rechaza tu verificación, te enviamos el motivo por correo. Después puedes solicitar una revisión en la página de claves de API y explicarnos por qué la decisión es errónea: una persona, el responsable del servicio, revisa la decisión personalmente y te envía el resultado por correo. También puedes pedir una revisión humana por correo electrónico. Tus demás derechos figuran en la sección «Tus derechos de protección de datos».",
      withdrawal:
        "Puedes retirar tus consentimientos en cualquier momento con efectos para el futuro, por correo electrónico o eliminando tu cuenta. Si aún no hay decisión, borramos el correo con tus imágenes sin revisarlo. Si la verificación ya desbloqueó tu API, el desbloqueo termina y vuelven a aplicarse las reglas normales: la API se desbloquea 7 días después de tu primer pago con tarjeta. La retirada no afecta a la licitud del tratamiento anterior.",
      retention:
        "Justo después de la decisión, se apruebe o se rechace, borramos el correo con tus imágenes de todas las carpetas del buzón de revisión. Anthropic borra la solicitud de revisión tras el plazo de conservación fijado en sus condiciones comerciales. Solo guardamos la decisión, su motivo si se rechaza, el tipo de documento, si se adjuntó un selfie, las fechas de envío, decisión y borrado, la versión y la hora de tus consentimientos y un hash SHA-256 del archivo del documento. El hash no permite reconstruir la imagen; lo usamos solo para detectar el mismo archivo de documento en varias cuentas. Conservamos estos datos mientras exista tu cuenta y los borramos con ella. La base jurídica para conservarlos, para el límite diario y para guardar la prueba de tu consentimiento (art. 7.1 RGPD) es nuestro interés legítimo en prevenir fraudes de pago y contracargos (art. 6.1.f RGPD). Puedes oponerte conforme al art. 21 RGPD.",
    },
    guestMedia: {
      title: "Archivos multimedia creados sin cuenta",
      description:
        "Guardamos en nuestros servidores las imágenes, los audios y los videos que generas sin cuenta, incluso en modo incógnito, para que puedas verlos y descargarlos. Si nunca creas una cuenta, eliminamos automáticamente esos archivos después de 4 meses.",
    },
    thirdPartySites: {
      title: "Sitios web de terceros",
      description:
        "Nuestro servicio puede contener enlaces a sitios de terceros. No somos responsables de las prácticas de privacidad de esos sitios. Te recomendamos consultar sus políticas de privacidad.",
    },
    children: {
      title: "Menores de edad",
      description:
        "Nuestro servicio está dirigido a personas de 13 años o más. No recopilamos deliberadamente datos de menores de 13 años. Si sabemos que lo hemos hecho, eliminamos esos datos.",
      consent:
        "Cuando tratamos datos sobre la base del consentimiento, por ejemplo para el boletín, el consentimiento de una persona menor de 16 años solo es válido si lo da o autoriza el titular de la patria potestad o tutela (art. 8 del RGPD).",
      adult:
        "Los modelos sin censura son solo para adultos. Antes del primer uso confirmas una sola vez que tienes al menos 18 años. Guardamos que lo confirmaste, cuándo y qué versión del texto de confirmación aceptaste, vinculado a tu cuenta o, si no tienes cuenta, a tu sesión del navegador. Puedes retirar la confirmación en los ajustes.",
    },
    changes: {
      title: "Cambios en esta política",
      description:
        "Podemos actualizar esta política de privacidad periódicamente. Te informaremos de cualquier cambio significativo.",
    },
    controller: {
      description:
        "El responsable del tratamiento de tus datos conforme al RGPD es {{operator}}, {{address}}.",
    },
    gdpr: {
      title: "Cumplimiento del RGPD",
      description:
        "Si usas el servicio desde la Unión Europea, respetamos tus derechos conforme al RGPD. Puedes exportar tus datos en cualquier momento desde Configuración. Qué ocurre al eliminar tu cuenta y cuánto tiempo se conservan los demás datos se describe en la sección Plazos de conservación y supresión. Conservamos las estadísticas agregadas anónimas. Contáctanos para cualquier trámite que no puedas realizar desde Configuración.",
    },
  },
  post: {
    title: "Política de privacidad",
    description: "Endpoint de la política de privacidad",
    form: {
      title: "Configuración de la política de privacidad",
      description: "Configura los parámetros de la política de privacidad",
    },
    response: {
      title: "Respuesta",
      description: "Datos devueltos por la política de privacidad",
    },
    errors: {
      unauthorized: {
        title: "Sin autorización",
        description: "Debes autenticarte",
      },
      validation: {
        title: "Error de validación",
        description: "Parámetros de solicitud no válidos",
      },
      server: {
        title: "Error del servidor",
        description: "Se produjo un error interno en el servidor",
      },
      unknown: {
        title: "Error desconocido",
        description: "Se produjo un error desconocido",
      },
      network: {
        title: "Error de red",
        description: "Se produjo un error de red",
      },
      forbidden: {
        title: "Acceso denegado",
        description: "No tienes permiso para acceder",
      },
      notFound: {
        title: "Recurso no encontrado",
        description: "El recurso solicitado no existe",
      },
      conflict: {
        title: "Conflicto",
        description: "Se produjo un conflicto de datos",
      },
    },
    success: {
      title: "Operación exitosa",
      description: "Operación completada",
    },
  },
};
