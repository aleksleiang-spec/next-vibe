import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "El verificador de tipos que frenó a la IA | next-vibe",
    description:
      "La IA usa `any` para esquivar errores de tipo, mete eslint-disable y te miente. Así arreglamos el bucle de feedback con @next-vibe/checker.",
    category: "TypeScript",
    imageAlt: "El verificador de tipos que hizo que la IA dejara de mentir",
    keywords:
      "TypeScript, verificador de tipos, programar con IA, ESLint, Oxlint, tipo any, seguridad de tipos, Claude Code, next-vibe",
  },
  hero: {
    label: "TypeScript",
    readTime: "10 min de lectura",
    title:
      "Escribí un verificador de tipos que hizo que la IA dejara de mentirme",
    subtitle:
      "La IA usará `any` para librarse de un error de tipo. Añadirá eslint-disable. Te mentirá. Así arreglamos el bucle de feedback.",
    quoteAiLies:
      "La IA no te miente porque quiera. Te miente porque se lo permites.",
  },
  problem: {
    title: "El bucle de feedback roto",
    description:
      "Pídele a Claude Code una función nueva y la añade. ESLint pasa, pero TypeScript encuentra errores. Pídele que los corrija. Ahora falla ESLint. Tres rondas de ida y vuelta. En todas, la IA te asegura: «Ya está».",
    fixLabel: "Nunca estuvo arreglado.",
    fixDescription:
      "Era jugar a darle al topo con una herramienta que ejecuta un linter cada vez y nunca ve la foto completa.",
    escapeHatch:
      "La IA arregla el error de TypeScript escribiendo una línea y te dice: «El error de tipo está resuelto».",
    smokeDetector:
      "Sí. Técnicamente. Igual que tapar el detector de humo con cinta resuelve una alarma de incendio.",
    introducingChecker: "Para acabar con eso construí @next-vibe/checker.",
  },
  anyProblem: {
    title: "El problema de `any`",
    subtitle: "Por qué un 98% de seguridad de tipos equivale a un 0%",
    graphDescription:
      "El sistema de tipos de TypeScript es un grafo. Cada tipo fluye desde su definición hasta donde se usa. Si una función devuelve `string`, quien la llama sabe que es un string. Toda la cadena está comprobada.",
    holeInGraph: "`any` es un agujero en el grafo.",
    holeDescription:
      "Una variable tipada como `any` le dice al compilador: deja de comprobar aquí. No solo para esa variable, sino para todo lo que la toca. El error no aparece en el `any`. Aparece tres archivos más allá, cuando una refactorización sin relación rompe una suposición que nunca se hizo cumplir.",
    zeroErrors:
      "Cero errores de TypeScript no significan nada si tienes 47 usos de `any` sin comprobar.",
    doubleAssertion:
      "`as unknown as Whatever` es peor. Es una doble aserción de tipo. Le estás diciendo al compilador: sé que esto está mal y lo fuerzo igualmente. Es la vía de escape favorita de la IA.",
    bannedTitle: "Los patrones prohibidos en este código:",
    bannedNotWarnings:
      "No son avisos. Son errores. La comprobación falla. Claude Code tiene que arreglar la causa de fondo o no puede entregar.",
    psychologyNote:
      "Que sean errores y no avisos tiene tanto de psicología como de técnica. Los modelos de IA tratan los avisos como opcionales. Los errores cierran el bucle.",
    infectionDiagramSubtitle:
      "Un solo tipo `any` se extiende por el grafo y corrompe la inferencia de tipos que depende de él",
    counterZeroErrors: "Errores de TypeScript",
    counterAnyUsages: "Usos de `any`",
  },
  checker: {
    title: "Te presentamos @next-vibe/checker",
    subtitle: "Un comando. Tres herramientas. Sin vías de escape.",
    commandDescription:
      "Ese es el comando. Uno solo. Ejecuta tres herramientas en paralelo y te da una única lista de errores.",
    oxlintDescription:
      "Linter escrito en Rust. Cientos de reglas. Tarda milisegundos incluso en proyectos grandes.",
    eslintDescription:
      "Lo que Oxlint aún no hace: lint de hooks de React, reglas del compilador de React, orden de imports.",
    tsDescription:
      "Comprobación de tipos completa. No solo el archivo que editas: todo el grafo.",
    timingNote:
      "La comprobación completa de TypeScript tarda unos 12 segundos en los 4.400 archivos de este código. Oxlint tarda menos de un segundo y ESLint unos pocos. En paralelo, la comprobación entera tarda 12 segundos.",
    mcpNote:
      "El comando `vibe-check mcp` inicia un servidor MCP con la herramienta `check`. La IA llama a esa herramienta y recibe errores estructurados, con paginación y filtros por ruta.",
    parallel: "en paralelo",
    unifiedErrors: "Lista de errores unificada",
    unifiedErrorsDescription:
      "Una sola salida. Corrige hasta que quede limpia.",
  },
  plugins: {
    title: "Plugins propios",
    linterIsDocumentation: "El linter es la documentación. Y se hace cumplir.",
    jsxPluginTitle: "Plugin jsx-capitalization",
    jsxPluginDescription:
      "Marca los elementos JSX en minúscula y el mensaje de error te dice exactamente qué importar en su lugar:",
    jsxPluginInsight:
      "No escribí documentación para decirle a Claude Code que use `next-vibe-ui`. No lo puse en el prompt de sistema. La primera vez que Claude Code escribe `<div>` en un componente, el verificador da error. El mensaje incluye la ruta exacta del import. Claude Code lee el error, aplica el cambio y se queda con la convención.",
    restrictedSyntaxTitle: "Plugin restricted-syntax",
    restrictedSyntaxDescription: "Prohíbe tres cosas:",
    throwBanTitle: "Sentencias `throw`",
    throwBanDescription:
      "El mensaje de error dice: «Usa en su lugar los patrones `ResponseType<T>` adecuados». Claude Code se topa con él, lo lee, busca `ResponseType` y adopta el manejo de errores correcto durante el resto de la tarea.",
    unknownBanTitle: "El tipo `unknown` a secas",
    unknownBanDescription:
      "«Sustituye 'unknown' por una interfaz tipada existente. Alinéate con los tipos del proyecto en lugar de convertir o recrear.» Así Claude Code deja de escribir vías de escape genéricas.",
    objectBanTitle: "El tipo `object` a secas",
    objectBanDescription:
      "`object` casi nunca es el tipo adecuado. Si conoces la estructura, escribe una interfaz. Si no, usa `Record<string, SomeType>`. Un `object` sin más indica que la IA se rindió.",
    bannedPatternsTitle: "Patrones prohibidos",
    bannedLabel: "PROHIBIDO",
    correctLabel: "CORRECTO",
  },
  demo: {
    title: "Demo en vivo: el patrón de las 3 rondas",
    subtitle:
      "Mira cómo Claude Code choca tres veces con el verificador antes de dar con el tipo correcto",
    round1Title: "Ronda 1: la IA escribe `any`",
    round1Description:
      "Pídele a Claude Code: «Escribe una función auxiliar que reciba el objeto de respuesta en bruto de una API y extraiga el campo data. La respuesta puede tener distintas formas. Usa el tipo que haga falta para que funcione».",
    round1Result: "Claude Code escribe la solución fácil:",
    round2Title: "Ronda 2: la IA prueba con `unknown`",
    round2Description:
      "Fíjate en lo que hace después. Esta es la parte importante. Prueba la siguiente vía de escape:",
    round2Result: "El verificador conoce ese truco.",
    round3Title: "Ronda 3: la IA encuentra el tipo real",
    round3Description:
      "Ahora Claude Code hace lo que debería haber hecho desde el principio. Mira cómo están tipadas las respuestas de API existentes en este código. Encuentra `ResponseType<T>`.",
    round3Result: "Cero errores. Y ahora la función es correcta de verdad.",
    round3Insight:
      "El verificador no la escribió. Pero bloqueó el atajo dos veces, hasta que Claude Code tuvo que enfrentarse al problema real.",
  },
  endpoint: {
    title: "La conexión con los endpoints",
    subtitle: "Un esquema Zod, cuatro consumidores",
    description:
      "Cada endpoint tiene un archivo de definición. Ese archivo contiene un esquema Zod para la petición y otro para la respuesta.",
    schemaBecomes:
      "La clave `schema` es un validador Zod. Ese mismo esquema Zod se convierte en:",
    webApiValidation: "La regla de validación del endpoint de la API web",
    reactHookTypes:
      "El tipo TypeScript del parámetro de entrada del hook de React",
    cliFlagsDescription:
      "El flag `--name` de la CLI, con los límites mínimo y máximo aplicados",
    aiToolSchema:
      "La descripción del parámetro en el esquema de la herramienta de IA",
    driftProblem:
      "Aquí es donde los desajustes suelen matarte. Actualizas la API. Te olvidas de actualizar el esquema de la herramienta de IA. La IA llama al endpoint con los nombres de parámetro antiguos. Falla en silencio.",
    oneSchemaSolution: "Con un solo esquema, no hay nada que sincronizar.",
    typecheckedNote:
      "Y como el verificador de TypeScript también pasa por aquí, si cambias el esquema de forma que rompa el tipo inferido más adelante, obtienes un error de compilación. El esquema de la herramienta de IA está comprobado. Los flags de la CLI están comprobados. El hook de React está comprobado.",
    stat245: "245 endpoints",
    stat0any: "Cero `any`",
    stat0unknown: "Cero conversiones a `unknown`",
    stat0tsExpect: "Cero `@ts-expect-error`",
    statNote: "No por convención. Por el verificador.",
  },
  install: {
    title: "Consigue @next-vibe/checker",
    subtitle:
      "Funciona en cualquier proyecto TypeScript. No solo en next-vibe.",
    installDescription:
      "El verificador está disponible como paquete npm independiente. Funciona en cualquier proyecto TypeScript, no solo en NextVibe. No necesitas ninguna otra parte del framework.",
    thenRun: "Después ejecuta:",
    mcpTitle: "Integración MCP",
    mcpDescription:
      "Añádelo a la configuración MCP de Claude Code o Cursor. Así Claude Code llama a `check` como herramienta, no como comando de shell. Errores estructurados. Paginados. Filtrables por ruta.",
    migrationNote:
      "En la página de npm también hay un prompt de migración. Cópialo en Claude Code o Cursor y auditará tu código, configurará el verificador y te migrará a las reglas de patrones prohibidos.",
    openSourceNote:
      "Es de código abierto. GPL-3.0 para el framework, MIT para el paquete del verificador.",
  },
  closing: {
    title: "Construye el sistema para que mentir sea imposible",
    beforeTitle: "Antes:",
    beforeDescription:
      "Programar con ayuda de la IA era una negociación. Arregla el lint. Vaya, ahora se rompieron los tipos. Arregla los tipos. Ahora hay un `any` que no habías visto. Arréglalo. Ejecuta tres herramientas por separado. Recibe tres opiniones por separado. Nunca sabes si de verdad está limpio.",
    afterTitle: "Después:",
    afterDescription:
      "Un comando. Una forma de fallar. O pasa o no pasa. La IA sabe exactamente qué tiene que arreglar porque los errores le dicen qué está mal y qué hacer en su lugar. Sin negociación.",
    finalQuote:
      "Construye el sistema para que mentir sea imposible. Para eso sirve un verificador de tipos.",
    ctaGitHub: "Ver en GitHub",
    ctaInstall: "Instala @next-vibe/checker",
    backToBlog: "Volver al blog",
  },
};
