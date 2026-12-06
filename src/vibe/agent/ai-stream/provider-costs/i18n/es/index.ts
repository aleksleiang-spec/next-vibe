import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    billing: "Facturación",
  },
  post: {
    title: "Conciliación de costes del proveedor",
    titleShort: "Costes del proveedor",
    description:
      "Consulta el coste real en OpenRouter de las solicitudes que terminaron antes de recibir su coste (detenidas, fallidas, reenviadas) y marca cuáles llegaron al registro de créditos. Aquí no se cobra nada a los usuarios.",
    container: {
      title: "Conciliación de costes del proveedor",
      description: "Consultar costes de generación pendientes",
    },
    fields: {
      batchSize: {
        label: "Máx. solicitudes",
        description: "Límite de solicitudes procesadas por ejecución",
      },
      dryRun: {
        label: "Simulación",
        description:
          "Solo contar las solicitudes pendientes, sin consultar ni cambiar nada",
      },
    },
    response: {
      claimed: "Solicitudes pendientes",
      settled: "Coste conocido",
      lookedUp: "Consultadas en OpenRouter",
      retrying: "Reintento más tarde",
      notFound: "Nunca cobradas",
      failed: "Consulta abandonada",
      ledgered: "En el registro",
      absorbedCostUsd: "Coste fuera del registro ($)",
      executionTimeMs: "Tiempo de ejecución (ms)",
    },
    success: {
      title: "Costes conciliados",
      description: "Costes de generación pendientes consultados",
    },
  },
  errors: {
    failed: "Falló la conciliación de costes del proveedor: {{error}}",
    server: {
      title: "Error de conciliación",
      description: "La conciliación de costes del proveedor falló",
    },
  },
  task: {
    name: "Conciliación de costes del proveedor",
    description:
      "Cada 10 minutos: consulta el coste real en OpenRouter de las solicitudes que terminaron sin coste",
  },
};
