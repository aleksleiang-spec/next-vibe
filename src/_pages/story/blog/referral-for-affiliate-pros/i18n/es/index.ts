import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Afiliados de IA: qué cambia con las suscripciones",
    description:
      "Para afiliados con experiencia: por qué las suscripciones de IA rinden mejor a largo plazo que la mayoría de programas de afiliados que ya probaste.",
    category: "Programa de afiliados",
    imageAlt:
      "Un gráfico que muestra el crecimiento recurrente de los ingresos con el tiempo",
    keywords:
      "marketing de afiliados de IA, comisión recurrente, programa de afiliados SaaS, referidos de unbottled ai",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Para afiliados con experiencia",
    readTime: "6 min de lectura",
    title: "Trabajo con afiliados. ¿Qué cambia con las suscripciones de IA?",
    subtitle:
      "Ya sabes cómo funcionan los programas de afiliados. Esto es lo que hace que este merezca tu atención.",
  },
  recurringMath: {
    title: "Las cuentas de los ingresos recurrentes",
    p1: "La mayoría de los programas de afiliados te pagan una vez. Ecommerce: una comisión por venta. Prueba de software: un importe fijo cuando el usuario pasa a pago. {{appName}} paga el 10% de cada pago de suscripción, cada mes, para siempre. Eso cambia mucho las cuentas.",
    p2: "La base es el plan Starter de {{planPrice}}/mes. Al {{directPct}}, son {{planEarn}}/mes por referido. Pero esto es lo que mueve la cifra:",
    powerUserTitle: "El multiplicador de los usuarios intensivos",
    powerUserBody:
      "Los desarrolladores y quienes usan mucho la IA ejecutan agentes, la API y generación de imagen o vídeo además del plan, y compran paquetes de créditos sobre la marcha. Un usuario intensivo de {{powerSpend}}/mes te deja {{powerEarn}}/mes recurrentes. Eso son {{powerVsPlan}} referidos del plan en uno.",
    floorTitle: "El ingreso por usuario crece con la plataforma",
    floorBody:
      "Cada vez que {{appName}} añade modelos, funciones o formas de generar contenido, los suscriptores actuales gastan más. Los referidos que conseguiste hace seis meses valen hoy más que cuando llegaron, sin trabajo extra por tu parte.",
    tableHeaderProfile: "Perfil de usuario",
    tableHeaderSpend: "Gasto mensual",
    tableHeaderYouEarn: "Tú ganas al mes",
    row1Profile: "Suscriptor Starter",
    row1Spend: "{{planPrice}}",
    row1Earn: "{{planEarn}}",
    row2Profile: "Starter + 1 paquete de créditos",
    row2Spend: "{{plusPackSpend}}",
    row2Earn: "{{plusPackEarn}}",
    row3Profile: "Uso intensivo: Starter + {{heavyPacks}} paquetes",
    row3Spend: "{{heavySpend}}",
    row3Earn: "{{heavyEarn}}",
    row4Profile: "Uso muy intensivo: Starter + {{powerPacks}} paquetes",
    row4Spend: "{{powerSpend}}",
    row4Earn: "{{powerEarn}}",
  },
  structure: {
    title: "La estructura completa de comisiones",
    p1: "Referido directo: el 10% de cada pago de las personas que traes tú. Es tuyo siempre, de por vida, pase lo que pase.",
    p2: "Bono por habilidad: si alguien se registra con el enlace de otro miembro a una habilidad que publicaste tú, ganas un 5% de sus pagos, además del 10% que gana ese miembro. Las habilidades son configuraciones de IA que cualquiera puede crear, publicar y compartir. Un detalle clave para afiliados con experiencia: ganas el 5% como autor de la habilidad aunque sea otra persona quien comparta el enlace. Un usuario descubre tu habilidad en el directorio y la comparte. El mérito sigue siendo tuyo. La plataforma registra quién creó la habilidad, no quién repartió el enlace. Es atribución pasiva que no tienes que gestionar.",
    p3: "Cadena multinivel: un fondo adicional del 10% se reparte en hasta 5 niveles de tu cadena de referidos, con reducción geométrica: cada nivel gana la mitad que el anterior. Los referidos de tus referidos directos te dan ~5%, los de estos ~2,5%, y así sucesivamente. Pago total máximo entre todos los beneficiarios: ~20% de cada pago.",
    p4: "Con total transparencia: los bonos de la cadena se hacen pequeños muy rápido. Los ingresos de verdad están en el 10% directo más el 5% de las habilidades. No montes tu estrategia sobre la profundidad multinivel. Móntala sobre buenos referidos directos y habilidades que se puedan publicar.",
  },
  audience: {
    title: "Quién se convierte en esta plataforma",
    intro:
      "La propuesta central de {{appName}}: IA sin censura con {{modelCount}} modelos, filtro de contenido que controla el usuario, código abierto y privacidad primero. Eso conecta sobre todo con:",
    group1Title: "Desarrolladores y usuarios técnicos",
    group1Body:
      "Ya pagan varias herramientas de IA. Quieren menos restricciones. Ingreso por usuario alto, buena retención y recomiendan a otros en sus comunidades. El mejor objetivo.",
    group2Title: "Usuarios preocupados por la privacidad",
    group2Body:
      "Usuarios de Signal y de VPN, y personas que alojan sus propios servicios. Les atraen el código abierto y un historial de incógnito que se queda en el navegador. Desconfían de las plataformas cerradas.",
    group3Title: "Creadores de contenido",
    group3Body:
      "Escritores, youtubers y bloggers que usan la IA para borradores, investigación y guiones. Sacan partido a los modelos sin censura para ficción, casos límite o temas polémicos.",
    group4Title: "Gente curiosa por la IA sin perfil técnico",
    group4Body:
      "Personas que siguen la ola de la IA pero se pierden entre tantas opciones. Una sola plataforma con todos los modelos principales más alternativas sin censura. Los tutoriales convierten bien aquí.",
  },
  promotion: {
    title: "Enfoques que convierten",
    angle1Title: "«Comparé 10 herramientas de IA: esta es la que me quedé»",
    angle1Body:
      "Las comparativas son lo que mejor funciona para afiliados en esta categoría. Abre con la variedad de modelos, el precio y la apuesta por la libertad de expresión frente a las herramientas de un solo modelo.",
    angle2Title: "Comunidades de desarrolladores",
    angle2Body:
      "README de GitHub, Discords de desarrollo, r/LocalLLaMA, Hacker News. Los usuarios técnicos tienen un ingreso por usuario más alto y recomiendan a otros en sus comunidades. Publica también una habilidad allí: ganas cuando otros la comparten.",
    angle3Title: "Comunidades de privacidad y autoalojamiento",
    angle3Body:
      "r/selfhosted, foros de privacidad, Mastodon. El código abierto y la opción de autoalojarlo caen bien. Estos usuarios detestan las plataformas cerradas.",
    angle4Title: "Tutoriales con la herramienta",
    angle4Body:
      "«Cómo usar la IA para X», con {{appName}} como herramienta concreta. Asistente de programación, escritura, investigación: los casos de uso concretos convierten mejor que las reseñas genéricas de IA.",
  },
  payouts: {
    title: "Cómo se cobra",
    p1: "Pago mínimo: {{minPayout}}. Son {{payoutPlanMonths}} meses-suscriptor en Starter, o unos {{payoutPowerMonths}} meses de un usuario muy intensivo.",
    p2: "Opciones: BTC, USDC (en un plazo de 48 horas tras la aprobación) o créditos de la plataforma (al instante). No necesitas cuenta bancaria.",
    p3: "Seguimiento: panel en tiempo real con visitas, registros, ingresos y ganancias por código. Crea varios códigos para distintas campañas.",
  },
  close: {
    title: "Merece un hueco en tu cartera",
    p1: "No es el programa que más paga de todos los que llevas. Pero son comisiones recurrentes en una categoría que crece rápido, con un segmento de usuarios intensivos que ya gasta mucho y va a más. Eso es otro tipo de activo, distinto de las comisiones de un solo pago.",
    p2: "Si tu audiencia coincide con alguno de estos grupos, merece un código y un post.",
    createCode: "Crea tu código de referido",
    joinDiscord: "Únete al Discord",
  },
};
