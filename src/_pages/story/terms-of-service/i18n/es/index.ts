import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Condiciones del servicio | {{appName}}",
    category: "Información legal",
    description:
      "Condiciones del servicio de {{appName}}: suscripciones, paquetes de créditos sin caducidad, desistimiento de 14 días, uso aceptable y ley alemana.",
    imageAlt: "Condiciones del servicio",
    keywords:
      "condiciones del servicio, términos y condiciones, acuerdo de usuario, condiciones de {{appName}}",
    ogTitle: "Condiciones del servicio | {{appName}}",
    ogDescription:
      "Condiciones del servicio de {{appName}}: suscripciones, paquetes de créditos sin caducidad, desistimiento de 14 días, uso aceptable y ley alemana.",
    twitterTitle: "Condiciones del servicio | {{appName}}",
    twitterDescription:
      "Condiciones del servicio de {{appName}}: suscripciones, paquetes de créditos sin caducidad, desistimiento de 14 días, uso aceptable y ley alemana.",
  },
  printAriaLabel: "Imprimir las condiciones del servicio",
  onThisPage: "En esta página",
  printButton: "Imprimir",
  title: "Condiciones del servicio",
  lastUpdated: "Última actualización: 8 de diciembre de 2026",
  bindingVersionNotice:
    "Esta traducción se facilita a título informativo. La versión en alemán es la jurídicamente vinculante.",
  introduction:
    "Estas condiciones de uso se aplican a la plataforma de chat con IA {{appName}}. El proveedor es {{operator}}, en Alemania.",
  sections: {
    agreement: {
      title: "Aceptación de las condiciones",
      content:
        "Al registrarte, aceptas estas condiciones de uso. Si usas {{appName}} sin cuenta, encontrarás el enlace a las condiciones junto al cuadro de chat. Al enviar un mensaje, las aceptas.",
    },
    description: {
      title: "Descripción del servicio",
      content:
        "{{appName}} da acceso a modelos de chat con IA sin censura de varios proveedores. Ofrecemos planes gratuitos y de pago con distintas funciones y límites de uso. Los modelos de IA pueden dar respuestas erróneas o incompletas. Comprueba la información importante antes de basarte en ella.",
    },
    age: {
      title: "Edad mínima y menores",
      content:
        "Para usar {{appName}} debes tener al menos 13 años. Los modelos sin censura, incluidos los modelos abliterados, y los contenidos para adultos son solo para mayores de edad (a partir de 18 años). Antes de usar por primera vez un modelo sin censura, confirmas una sola vez que tienes al menos 18 años. Si eres menor de 18 años, no puedes dar esta confirmación ni solicitar contenidos para adultos.",
      minors:
        "Si tienes menos de 18 años, solo puedes contratar servicios de pago (suscripciones y paquetes de créditos) con el consentimiento de tus padres o de otro representante legal (§§ 106 y ss. del Código Civil alemán, BGB). Si tienes menos de 16 años, el consentimiento que des para el tratamiento de tus datos, por ejemplo para el boletín, solo es válido si lo da o autoriza el titular de la patria potestad o tutela (art. 8 del RGPD). Encontrarás los detalles en la política de privacidad.",
    },
    subscriptions: {
      title: "Suscripciones y facturación",
      plans: {
        title: "Planes de suscripción",
        content:
          "Ofrecemos suscripciones de varios niveles y paquetes de créditos. Los paquetes de créditos nunca vencen, ni siquiera cuando termina la suscripción.",
      },
      billing: {
        title: "Facturación",
        content:
          "Las suscripciones se facturan cada mes o cada año. Los planes anuales reciben sus créditos mensuales cada mes. Los paquetes de créditos son recargas puntuales para quienes tienen una suscripción activa y nunca vencen. Los nuevos pagos con tarjeta se gestionan a través de Whop y los pagos con criptomonedas a través de NOWPayments. Las suscripciones contratadas anteriormente a través de Stripe siguen facturándose por Stripe hasta que finalicen o se trasladen a Whop.",
      },
      cancellation: {
        title: "Cancelación",
        content:
          "Puedes cancelar tu suscripción en cualquier momento. La cancelación se hace efectiva al final del período de facturación en curso. Los paquetes de créditos no son reembolsables, salvo si se aplica el derecho legal de desistimiento (consulta la sección Derecho de desistimiento de los consumidores). Siguen vigentes tus derechos legales por defectos. Para empresarios y profesionales, se aplica también el apartado sobre responsabilidad y reclamaciones por defectos en contratos con profesionales.",
      },
    },
    withdrawal: {
      title: "Derecho de desistimiento de los consumidores",
      intro:
        "Si eres consumidor conforme al artículo 13 del Código Civil alemán (BGB), tienes derecho legal a desistir de los contratos de compra de paquetes de créditos y de suscripción que celebres con nosotros mediante {{appName}}, según se indica en el siguiente aviso.",
      notice: {
        title: "Aviso sobre el derecho de desistimiento",
        right:
          "Tienes derecho a desistir de este contrato en un plazo de catorce días sin indicar el motivo. El plazo de desistimiento es de catorce días desde el día en que se celebra el contrato.",
        exercise:
          "Para ejercer tu derecho de desistimiento, debes comunicarnos ({{operator}}, {{address}}, correo electrónico: {{email}}) tu decisión de desistir del contrato mediante una declaración inequívoca, por ejemplo una carta enviada por correo postal o un correo electrónico. Puedes usar el formulario modelo que figura más abajo, aunque no es obligatorio. Basta con un correo electrónico.",
        deadline:
          "Para cumplir el plazo, basta con enviar la comunicación relativa al ejercicio del derecho de desistimiento antes de que venza dicho plazo.",
      },
      effects: {
        title: "Efectos del desistimiento",
        refund:
          "Si desistes del contrato, te reembolsaremos todos los pagos que hayamos recibido de ti sin demora indebida y, a más tardar, en un plazo de catorce días desde que recibamos tu notificación de desistimiento. Usaremos el mismo medio de pago que utilizaste en la transacción original, salvo que acordemos expresamente otro contigo. En ningún caso te cobraremos gastos por el reembolso.",
        compensation:
          "Si solicitaste que la prestación de los servicios empezara durante el plazo de desistimiento, deberás pagarnos un importe razonable proporcional a los servicios ya prestados hasta el momento en que nos comuniques que ejerces el derecho de desistimiento de este contrato, en relación con el total de servicios previstos en el contrato.",
        end: "Fin del aviso sobre el derecho de desistimiento",
      },
      expiry: {
        title: "Extinción anticipada del derecho de desistimiento",
        digitalContent:
          "En un contrato de suministro de contenido digital sin soporte material, el derecho de desistimiento se extingue conforme al artículo 356, apartado 5, del BGB si hemos empezado a ejecutar el contrato después de que hayas consentido expresamente que se inicie su ejecución antes de que termine el plazo de desistimiento, hayas confirmado que sabes que con tu consentimiento pierdes el derecho de desistimiento al iniciarse la ejecución y te hayamos entregado una confirmación del contrato.",
        services:
          "En un contrato de prestación de servicios, el derecho de desistimiento se extingue conforme al artículo 356, apartado 4, del BGB si hemos prestado el servicio íntegramente y solo empezamos a prestarlo después de que hayas dado tu consentimiento expreso y confirmado al mismo tiempo que sabes que pierdes el derecho de desistimiento una vez que hayamos ejecutado el contrato por completo.",
        credits:
          "Si tu derecho de desistimiento no se ha extinguido conforme a estas disposiciones, se aplica lo siguiente a los créditos. Reembolsamos íntegramente la parte del precio que corresponde a los créditos no utilizados del contrato del que desistes y retiramos esos créditos de tu cuenta al desistir. Por los créditos ya utilizados cobramos un importe proporcional, en la medida permitida por la ley, según la proporción entre los créditos usados y los adquiridos en virtud del contrato. Si desistes de una suscripción, esta también termina.",
      },
      form: {
        title: "Formulario modelo de desistimiento",
        intro:
          "(Si quieres desistir del contrato, completa y envía este formulario.)",
        recipient:
          "A la atención de {{operator}}, {{address}}, correo electrónico: {{email}}",
        statement:
          "Por la presente le comunico/comunicamos (*) que desisto de mi/desistimos de nuestro (*) contrato de suministro del siguiente contenido digital (*)/prestación del siguiente servicio (*):",
        orderedOn: "Pedido el (*)/recibido el (*)",
        name: "Nombre del consumidor o de los consumidores",
        address: "Dirección del consumidor o de los consumidores",
        signature:
          "Firma del consumidor o de los consumidores (solo si el formulario se envía en papel)",
        date: "Fecha",
        footnote: "(*) Táchese lo que no proceda.",
        accountHint:
          "Para que podamos identificar tu compra con rapidez, indica la dirección de correo electrónico de tu cuenta. Este dato no es un requisito para que el desistimiento sea válido.",
      },
    },
    userAccounts: {
      title: "Cuentas de usuario",
      creation: {
        title: "Creación de cuenta",
        content:
          "Debes facilitar información exacta al crear una cuenta. Eres responsable de proteger tus credenciales de acceso.",
      },
      responsibilities: {
        title: "Responsabilidades del usuario",
        content:
          "Eres responsable de la actividad que se realice con tu cuenta cuando te sea imputable, por ejemplo porque compartiste tus datos de acceso o no los guardaste de forma segura. No puedes compartir tu cuenta con otras personas ni usar el servicio para fines ilegales.",
      },
    },
    userContent: {
      title: "Contenido de los usuarios",
      ownership: {
        title: "Titularidad del contenido",
        content:
          "Conservas todos los derechos sobre tus conversaciones y tus datos. No reclamamos la titularidad de tu contenido. Solo tú puedes acceder a tus carpetas privadas.",
      },
      guidelines: {
        title: "Reglas sobre el contenido",
        intro:
          "Aunque ofrecemos acceso a IA sin censura, no puedes usar el servicio para:",
        items: {
          item1: "Realizar actividades ilegales",
          item2: "Acosar, amenazar o causar daño a otras personas",
          item3: "Infringir derechos de propiedad intelectual",
          item4:
            "Intentar acceder a la plataforma sin autorización o comprometer su funcionamiento",
        },
      },
    },
    illegalUse: {
      title: "Uso ilegal y personas reales",
      stance:
        "No añadimos filtros de contenido ni mecanismos de rechazo propios. Tú decides qué preguntas, lees y creas, respetando las reglas de edad de la sección Edad mínima y menores. Se permite el contenido ofensivo, provocador o polémico siempre que sea legal. Eres responsable de lo que generas y de lo que haces con ello, en particular cuando lo publicas.",
      intro:
        "Algunos usos son ilegales con independencia de cómo se comporte un modelo. Están prohibidos en {{appName}}:",
      items: {
        csam: "Representaciones sexuales de menores en cualquier forma, incluidas las dibujadas, ficticias o generadas por IA.",
        intimate:
          "Imágenes, videos o audios íntimos o sexuales de una persona real e identificable sin su consentimiento, incluidos los deepfakes.",
        deepfakes:
          "Deepfakes o clones de voz de personas reales que se hacen pasar por auténticos para engañar, difamar, acosar o chantajear.",
        impersonation:
          "Suplantar a personas, empresas o autoridades reales para cometer fraudes, phishing u otros engaños.",
        otherLaw:
          "Cualquier otro uso que infrinja la ley aplicable a ti o a nosotros, por ejemplo la incitación a la violencia.",
      },
      labelling:
        "Si publicas imágenes, videos o audios realistas generados o alterados por IA de personas, lugares o hechos reales, indica que han sido generados por IA cuando la ley lo exija (por ejemplo, conforme al artículo 50 del Reglamento de IA de la UE).",
      enforcement:
        "Si tenemos conocimiento de un uso de este tipo, podemos retirar el contenido y cerrar la cuenta sin previo aviso. Cuando la ley lo exija, en particular en el caso de material de abuso sexual infantil, lo denunciamos a las autoridades.",
    },
    aiOutput: {
      title: "Resultados generados por IA",
      ownership:
        "No reclamamos la titularidad de los textos, imágenes, videos, audios u otros resultados que generes en {{appName}}. Los derechos que existan sobre esos resultados te pertenecen.",
      licenses:
        "Los resultados los producen modelos de terceros. Además de estas condiciones, se aplican la licencia de cada modelo y las condiciones de su proveedor. Algunos modelos solo permiten el uso no comercial o limitan ciertos usos. Señalamos estos modelos en la aplicación.",
      copyright:
        "Es posible que los resultados de IA no estén protegidos por derechos de autor y que se parezcan a obras existentes o a resultados generados para otros usuarios. Eres responsable de revisar la licencia del modelo que utilizas antes de usar sus resultados, en particular con fines comerciales.",
    },
    providerPolicies: {
      title: "Políticas de los proveedores de modelos",
      compliance:
        "Si usas modelos de terceros, en el chat o a través de la API, también debes cumplir las políticas de uso del proveedor de cada modelo (por ejemplo, Anthropic, OpenAI o Google).",
      training:
        "No puedes usar los resultados para desarrollar o entrenar modelos que compitan con esos proveedores.",
    },
    intellectualProperty: {
      title: "Propiedad intelectual",
      content:
        "La legislación sobre propiedad intelectual protege la plataforma {{appName}}, incluidos su diseño, sus funciones y su código. No puedes copiar, modificar ni distribuir nuestra plataforma sin autorización.",
    },
    limitation: {
      title: "Limitación de responsabilidad",
      content:
        "Respondemos sin limitación en caso de dolo y negligencia grave, de daños a la vida, la integridad física o la salud, conforme a la Ley alemana de responsabilidad por productos defectuosos (Produkthaftungsgesetz), por defectos que hayamos ocultado de forma dolosa y cuando hayamos otorgado una garantía. En caso de negligencia leve, solo respondemos si incumplimos una obligación contractual esencial. Son obligaciones cuyo cumplimiento hace posible la correcta ejecución del contrato y en cuyo cumplimiento puedes confiar normalmente. En ese caso, nuestra responsabilidad se limita al daño previsible en el momento de celebrar el contrato y típico de este tipo de contrato. Fuera de estos casos, no respondemos por negligencia leve. Estas reglas se aplican también a nuestros representantes legales y a las personas de las que nos servimos para cumplir el contrato. Siguen vigentes los derechos legales por defectos. Para empresarios y profesionales, se aplica también el apartado siguiente.",
      businessTitle:
        "Responsabilidad y reclamaciones por defectos en contratos con profesionales",
      businessLiability:
        "Las reglas de responsabilidad anteriores también se aplican a empresarios y profesionales en el sentido del artículo 14 del Código Civil alemán (BGB). En caso de negligencia leve, solo respondemos si incumplimos una obligación contractual esencial y hasta el importe del daño típico del contrato y previsible al celebrarlo. Se mantienen los supuestos de responsabilidad ilimitada descritos más arriba.",
      businessWarranty:
        "Las reclamaciones por defectos de los empresarios o profesionales prescriben al año desde el inicio del plazo legal de prescripción. La reducción del plazo no se aplica a los defectos que hayamos ocultado de forma dolosa, a las garantías que hayamos asumido ni a las reclamaciones de daños y perjuicios en los supuestos de responsabilidad ilimitada descritos más arriba. Se mantienen los plazos legales imperativos más largos, por ejemplo, para la acción de repetición del artículo 327u del BGB.",
    },
    indemnification: {
      title: "Indemnidad",
      content:
        "Si un tercero reclama contra nosotros porque has incumplido de forma culpable estas condiciones o la ley aplicable, por ejemplo con contenidos que has publicado, debes mantenernos indemnes frente a esa reclamación. Esto incluye los gastos razonables de nuestra defensa jurídica.",
    },
    termination: {
      title: "Terminación",
      content:
        "Si incumples estas condiciones, podemos suspender tu cuenta temporalmente o resolver el contrato por causa justificada sin preaviso. Ante incumplimientos menos graves, primero te enviamos un aviso. Puedes eliminar tu cuenta en cualquier momento desde los ajustes. Tus derechos legales no se ven afectados.",
    },
    changes: {
      title: "Cambios en las condiciones",
      content:
        "Podemos modificar estas condiciones del servicio para el futuro. Los cambios solo se aplican a los contratos que ya hayas celebrado con nosotros si los aceptas. Hasta entonces, esos contratos se rigen por las condiciones anteriores.",
    },
    governingLaw: {
      title: "Ley aplicable",
      content:
        "Estas condiciones del servicio se rigen por las leyes de la República Federal de Alemania. Si eres consumidor, esta elección de ley no te priva de la protección de las normas imperativas del país donde resides habitualmente. Si eres comerciante (Kaufmann en el sentido del Código de Comercio alemán, HGB), una persona jurídica de derecho público o un patrimonio especial de derecho público, el foro competente para cualquier controversia derivada de estas condiciones será el de la sede del operador en Simbach am Inn, Alemania. En todos los demás casos se aplica el foro previsto por la ley.",
    },
  },
  post: {
    title: "Condiciones del servicio",
    description: "Endpoint de las condiciones del servicio",
    form: {
      title: "Configuración de las condiciones del servicio",
      description: "Configura los parámetros de las condiciones del servicio",
    },
    response: {
      title: "Respuesta",
      description: "Datos devueltos por las condiciones del servicio",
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
