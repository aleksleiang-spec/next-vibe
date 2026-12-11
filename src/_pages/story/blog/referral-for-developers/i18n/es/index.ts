import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Creaste algo con IA. Gana dinero al compartirlo.",
    description:
      "Para desarrolladores: tus README, blogs y tutoriales ya tienen potencial de referidos. Aquí las cuentas, más el bono cuando otros comparten tu skill.",
    category: "Programa de afiliados",
    imageAlt:
      "Terminal de un desarrollador con estadísticas de ingresos junto al código",
    keywords:
      "programa de referidos para desarrolladores, afiliado de IA, ingresos pasivos para desarrolladores, monetizar código abierto",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Para desarrolladores",
    readTime: "5 min de lectura",
    title: "Creaste algo con IA. Gana dinero al compartirlo.",
    subtitle:
      "Ya programas con IA. Tu enlace de referido es una fuente de ingresos que aún no has activado.",
  },
  useCase: {
    title:
      "Dónde recomiendan herramientas los desarrolladores sin darse cuenta",
    p1: "Ya creas contenido que lleva a la gente hacia herramientas. Un post sobre tu flujo de trabajo. Un README que menciona la IA que usaste. Un tutorial en YouTube. Una respuesta en Discord en la que recomiendas una plataforma. Todo eso tiene un potencial de referidos que la mayoría de los desarrolladores deja sin aprovechar.",
    p2: "Allí donde mencionarías {{appName}} de todas formas, añade tu enlace de referido. Quien hace clic y se suscribe te deja un 10% de cada pago que haga: cada mes, para siempre. No cambias lo que dices. Solo añades el enlace.",
    examples: [
      'README de GitHub: "Lo hice con la API de {{appName}}. Pruébala: [tu enlace]"',
      'Pie de un post: "Herramientas que uso: ...{{appName}} para acceder a la IA [enlace de referido]"',
      'Discord/Slack: "Llevo un tiempo usando {{appName}}. Aquí tienes mi enlace si quieres probarlo"',
      'Descripción de YouTube: "Herramientas de IA usadas en este vídeo: {{appName}} [enlace de referido]"',
    ],
  },
  skillAngle: {
    title: "Publica una habilidad: gana cuando otros la comparten",
    p1: "Cada habilidad que publicas tiene un enlace para compartir. Si la compartes tú, ganas el 10% directo de siempre. Cuando otro miembro la comparte con su propio enlace, sigues ganando un 5% de cada pago de esos usuarios, para siempre.",
    p2: "Esto es lo que casi todo el mundo pasa por alto: ganas el 5% como creador de la habilidad aunque la comparta otra persona. Alguien encuentra tu habilidad en el directorio y le pasa el enlace a un amigo: el amigo se registra y tú recibes el 5% de sus pagos. Automáticamente. La plataforma registra quién creó la habilidad, no quién compartió el enlace. Tu habilidad trabaja para ti aunque no seas tú quien la promociona.",
    p3: "Pon el enlace de tu habilidad en un README de GitHub. Publícalo en un Discord de desarrolladores. Cada persona que se registre con él te paga un 10%. Cada persona que otro lleve a tu habilidad te paga un 5%. La misma habilidad, dos vías de ingresos.",
  },
  math: {
    title: "Las cuentas (con números reales)",
    subtitle: "Tu enlace (10%) frente a tu habilidad compartida por otros (5%)",
    tableHeaderProfile: "Perfil de usuario",
    tableHeaderSpend: "Gasto mensual",
    tableHeaderDirect: "Solo directo (10%)",
    tableHeaderSkill: "Otros comparten tu habilidad (5%)",
    rows: [
      {
        profile: "Suscriptor Starter",
        spend: "{{planPrice}}/mes",
        direct: "{{planEarn}}/mes",
        skill: "{{planSkillEarn}}/mes",
      },
      {
        profile: "Starter + 1 paquete de créditos",
        spend: "{{plusPackSpend}}/mes",
        direct: "{{plusPackEarn}}/mes",
        skill: "{{plusPackSkillEarn}}/mes",
      },
      {
        profile: "Uso intensivo: Starter + {{heavyPacks}} paquetes",
        spend: "{{heavySpend}}/mes",
        direct: "{{heavyEarn}}/mes",
        skill: "{{heavySkillEarn}}/mes",
      },
      {
        profile: "Uso muy intensivo: Starter + {{powerPacks}} paquetes",
        spend: "{{powerSpend}}/mes",
        direct: "{{powerEarn}}/mes",
        skill: "{{powerSkillEarn}}/mes",
      },
    ],
    note: "Un solo usuario muy intensivo que llegue por tu enlace te da {{powerEarn}}/mes. Equivale a {{powerVsPlan}} suscriptores del plan en uno. Los desarrolladores ya pagan por herramientas de IA. Se convierten rápido y rara vez se dan de baja.",
    growthNote:
      "A medida que {{appName}} añade modelos y funciones, el ingreso medio por usuario sube. Los referidos que consigues hoy te darán más el año que viene sin trabajo extra.",
  },
  chain: {
    title: "La cadena: qué pasa cuando tus referidos traen a otros",
    p1: "Cuando las personas que has traído traen a otras, también te llevas una parte de esos pagos. Este es el reparto exacto:",
    level0: "Tú → referido directo: 10% de cada pago, para siempre",
    level1:
      "Sus referidos (nivel 2): ~5% de cada pago (la mitad del fondo de niveles superiores, que suma un 10% en total)",
    level2: "Nivel 3: ~2,5% de cada pago",
    level3: "Nivel 4: ~1,25% de cada pago",
    level4: "Nivel 5: ~0,625% de cada pago",
    total: "Pago total máximo entre todos los beneficiarios: ~20% de cada pago",
    p2: "Seamos sinceros: los bonos de la cadena se hacen pequeños muy rápido. Los ingresos de verdad están en el 10% directo más el 5% de las habilidades. Si construyes en público y tus referidos también son desarrolladores, la cadena suma, pero no busques profundidad. Busca buenos referidos directos.",
  },
  crypto: {
    title: "Cobro en cripto: sin cuenta bancaria",
    p1: "Las ganancias se pagan en BTC o USDC, en un plazo de 48 horas tras la aprobación. El pago mínimo es de {{minPayout}}: unos {{payoutPowerMonths}} meses de un usuario muy intensivo, o {{payoutPlanMonths}} meses-suscriptor en Starter.",
    p2: "O convierte al instante tus ganancias en créditos de la plataforma. Si tú también usas {{appName}}, lo que ganas con los referidos compensa tu propio gasto.",
  },
  close: {
    title: "Activa la fuente de ingresos",
    p1: "Ya construyes, escribes y hablas de herramientas de IA. Añadir un enlace de referido no cuesta nada y lleva cinco minutos. Publica también una habilidad y ganarás además cuando otros la compartan.",
    p2: "Las comisiones recurrentes, el ingreso por usuario en aumento y las recomendaciones entre desarrolladores se acumulan a medida que compartes en público lo que construyes.",
    createCode: "Crea tu código de referido",
    joinDiscord: "Únete al Discord",
  },
};
