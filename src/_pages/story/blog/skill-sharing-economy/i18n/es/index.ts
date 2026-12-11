import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Crea una habilidad. Comparte el enlace. Gana cada mes.",
    description:
      "Las habilidades de {{appName}} son configuraciones de IA que creas una vez y compartes. Tu enlace gana un 10% de cada pago y un 5% si otros la comparten.",
    category: "Economía de habilidades",
    imageAlt:
      "Una persona crea habilidades de IA y obtiene ingresos recurrentes al compartirlas",
    keywords:
      "habilidades de IA, ingresos pasivos, programa de referidos, {{appName}}, IA personalizada, compartir habilidades, economía de habilidades",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Economía de habilidades",
    readTime: "7 min de lectura",
    title: "Crea una habilidad. Comparte el enlace. Gana cada mes.",
    subtitle:
      "Prepara una IA configurada una sola vez. Compártela donde quieras. Gana un 10% recurrente de cada pago que hagan las personas que se registren con ella.",
    quote:
      "«Creé una habilidad de razonamiento clínico para estudiantes de Medicina. A los tres meses ya me paga la suscripción, y sobra».",
  },
  whatAreSkills: {
    title: "¿Qué son las habilidades en {{appName}}?",
    p1: "Una habilidad reúne el prompt de sistema, la personalidad del compañero, los modelos elegidos para cada modalidad, la voz y los ajustes de imagen en una configuración de IA reutilizable. Piensa en ella como una receta: das con los ingredientes adecuados una vez y luego cualquiera puede usarla.",
    p2: "La plataforma tiene {{modelCount}} modelos: convencionales, de código abierto, sin censura. Cada habilidad define qué modelo se usa para conversar, cuál para la visión, cuál para generar imágenes y con qué voz habla. La mayoría de los usuarios nunca tocará esos ajustes. Simplemente usan la habilidad. Tú, como creador, lo resuelves una vez.",
    p3: "Crear habilidades es gratis. No necesitas suscripción de pago. No hay que programar. Si sabes describir lo que quieres que haga una IA, puedes crear una habilidad.",
    buildTitle: "Tres formas de crear una habilidad",
    build1Title: "A mano, en la página de la habilidad",
    build1Body:
      "Control total. Configuras cada ajuste directamente. Ideal si sabes exactamente lo que quieres.",
    build2Title: "Pídeselo a Thea o a Hermes en una conversación",
    build2Body:
      "Describe lo que quieres construir. Haz una lluvia de ideas con ellos: deja que redacten el prompt de sistema, que te rebatan las ideas, y ve iterando. Es la mejor forma de crear algo con matices. Conocen la plataforma.",
    build3Title: "Para desarrolladores: genera un skill.ts",
    build3Body:
      "Pídele a tu agente que cree un archivo de habilidad. Genera un skill.ts con la misma estructura que las habilidades de compañero integradas: listo para hacer commit y usarlo al momento.",
  },
  shareLink: {
    title: "Cómo funciona el enlace para compartir: así ganas dinero",
    p1: "Cuando pulsas Compartir y ganar en cualquier habilidad, obtienes una URL que hace dos cosas a la vez:",
    bullet1:
      "Enseña la habilidad a quien la visita: qué hace, cómo está configurada, qué tipo de IA es",
    bullet2:
      "Te coloca en la cadena de referidos: todo el que se registre con este enlace se te atribuye a ti",
    p2: "En la práctica, esa atribución significa esto: cuando alguien se registra con el enlace de tu habilidad, eres quien le ha referido directamente. Ganas el 10% de cada pago que haga, para siempre. Y cuando otro miembro comparte tu habilidad con su propio enlace, sigues ganando un 5% como creador de la habilidad, por usuarios con los que nunca tuviste contacto.",
    p3: "Ganas el 10% con cada renovación de suscripción, recarga o compra. Solo tienes que compartir el enlace una vez.",
    p4: "La URL tiene esta forma: {{appName}}/track?ref=TU_CODIGO&url=/es/skill/ID_DE_LA_HABILIDAD",
  },
  examples: {
    title:
      "Habilidades que la gente comparte de verdad y con las que gana dinero",
    p1: "Las habilidades que mejor funcionan resuelven un problema concreto y recurrente que cuesta explicar sin enseñarlo. Estos son los patrones que funcionan:",
    example1Title: "El compañero especialista",
    example1Body:
      "Una estudiante de Medicina crea una habilidad que te habla como una colega clínica veterana: casos, diagnósticos diferenciales, razonar bajo presión. La comparte en foros de la facultad. Cada registro de esa comunidad paga cada mes.",
    example2Title: "El producto de verdad para quien vende conocimiento",
    example2Body:
      "Coaches, consultores, creadores de cursos. Llevan años vendiendo PDF y llamadas de Zoom. Una habilidad bien hecha con su experiencia real genera ingresos recurrentes sin tanto trabajo extra. Es mejor que un curso.",
    example3Title: "La opción sin censura",
    example3Body:
      "Habilidades con modelos sin censura para escritura creativa, rol o debate. Compartidas en comunidades donde la censura de la IA convencional es una frustración diaria. Mucha intención de registrarse.",
    example4Title: "El revisor de código para desarrolladores",
    example4Body:
      "Conoce tu stack y hace cumplir las convenciones de tu equipo. Compartida en comunidades de ingeniería llenas de gente que gasta entre 100 y 200 $ al mes en IA. Registros valiosos que se quedan.",
  },
  theMath: {
    title: "Las cuentas: un 10% por usuario y mes, para siempre",
    p1: "Cuando alguien se registra con el enlace de tu habilidad y se suscribe, ganas el 10% de cada pago que haga. ¿Otros comparten tu habilidad? También ganas un 5% de sus registros. No solo el primer mes. Todos los meses, mientras sigan suscritos.",
    tableHeaderProfile: "Perfil de usuario",
    tableHeaderSpend: "Gasto mensual",
    tableHeaderEarn: "Tú ganas al mes (con el enlace de la habilidad)",
    row1Profile: "Suscriptor Starter",
    row1Spend: "{{planPrice}}/mes",
    row1Earn: "{{planEarn}}/mes",
    row2Profile: "Starter + 1 paquete de créditos",
    row2Spend: "{{plusPackSpend}}/mes",
    row2Earn: "{{plusPackEarn}}/mes",
    row3Profile: "Uso intensivo: Starter + {{heavyPacks}} paquetes",
    row3Spend: "{{heavySpend}}/mes",
    row3Earn: "{{heavyEarn}}/mes",
    row4Profile: "Uso muy intensivo: Starter + {{powerPacks}} paquetes",
    row4Spend: "{{powerSpend}}/mes",
    row4Earn: "{{powerEarn}}/mes",
    p2: "La habilidad es el gancho. El enlace es el ingreso. Ganas tanto si alguien usa tu habilidad a diario como si se pasa a otra cosa: la atribución del referido se queda contigo pase lo que pase.",
    p3: "Comparte una habilidad en cinco sitios. Un porcentaje hace clic. Otro porcentaje se registra. Esos registros te pagan un 10% cada mes. Comparte otra habilidad el mes siguiente. Tus ganancias crecen sin que el trabajo crezca en la misma medida.",
  },
  chain: {
    title: "También ganas cuando tus usuarios refieren a otros",
    p1: "Cuando los usuarios que referiste traen a otros, también te llevas una parte de esos pagos: hasta 5 niveles, y cada nivel es la mitad del anterior:",
    level1: "Nivel 2 (los referidos de tus referidos): ~5% de cada pago",
    level2: "Nivel 3: ~2,5% de cada pago",
    level3: "Nivel 4: ~1,25% de cada pago",
    level4: "Nivel 5: ~0,625% de cada pago",
    p2: "Seamos sinceros: los bonos de cadena se hacen pequeños muy rápido. Casi todos tus ingresos vienen del 10% de los referidos directos de tus habilidades. Toma lo de la cadena como un extra: no busques profundidad, busca compartir bien.",
  },
  howTo: {
    title: "5 minutos hasta tu primer enlace",
    step1Title: "Crea o elige una habilidad",
    step1Body:
      "Crea una desde cero en la página de habilidades, pide a Thea o Hermes que te ayuden a redactarla o busca una habilidad integrada que merezca la pena compartir.",
    step2Title: "Abre la habilidad",
    step2Body:
      "Haz clic en la habilidad para ver su página de detalles. Ahí encontrarás el botón Compartir y ganar.",
    step3Title: "Genera tu enlace",
    step3Body:
      "Pulsa Compartir y ganar. Si tienes un código de referido, selecciónalo. Si no, crea uno en tres segundos. Tu enlace lleva tu código de referido y el ID de la habilidad: la atribución se registra sola.",
    step4Title: "Compártelo donde importa",
    step4Body:
      "Publícalo en comunidades donde la gente usaría de verdad la habilidad: servidores de Discord, subreddits, hilos de foros, entradas de blog, canales de Slack. Lo concreto gana a lo genérico.",
    step5Title: "Sigue el panel",
    step5Body:
      "Tu panel de referidos muestra visitas, registros y ganancias en tiempo real. Cada registro nuevo con tu enlace es un 10% de ingresos recurrentes.",
  },
  close: {
    title: "La habilidad es el producto. El enlace es el ingreso.",
    p1: "Casi todo el mundo entiende un programa de referidos como compartir un enlace de registro genérico. Funciona, pero cuesta vender. «Aquí tienes un enlace a una plataforma de IA» no lleva a ninguna parte. «Aquí tienes una IA que piensa como un médico clínico veterano» es algo que la gente sí reenvía.",
    p2: "Crea lo que tú mismo querrías usar. Hazlo concreto. Luego comparte el enlace. El 10% llega solo.",
    createSkill: "Crea tu primera habilidad",
    referralPage: "Configura tu código de referido",
  },
};
