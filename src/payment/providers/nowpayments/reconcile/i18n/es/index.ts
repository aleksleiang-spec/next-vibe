import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  post: {
    title: "Conciliar NOWPayments",
    titleShort: "Conciliar cripto",
    description:
      "Vuelve a leer en NOWPayments los pagos cripto sin liquidar y los completa por la misma vía que un IPN firmado.",
    tag: "Pagos",
    container: {
      title: "Conciliar NOWPayments",
      description:
        "Los pedidos con un ID de pago guardado se comprueban en NOWPayments",
    },
    fields: {
      lookbackDays: {
        label: "Retroceso (días)",
        description: "Solo pedidos de los últimos días",
      },
      limit: {
        label: "Máx. pedidos",
        description: "Límite de pagos consultados por ejecución",
      },
      dryRun: {
        label: "Simulación",
        description: "Solo contar, no cambiar nada",
      },
    },
    response: {
      checkedCount: "Pedidos comprobados",
      updatedCount: "Pedidos actualizados",
      failedCount: "Consultas fallidas",
      dryRun: "Simulación",
    },
    errors: {
      unauthorized: {
        title: "No autorizado",
        description: "Inicia sesión como administrador",
      },
      forbidden: {
        title: "Prohibido",
        description: "Solo los administradores pueden conciliar pagos",
      },
      server: {
        title: "Error del servidor",
        description: "No se pudieron conciliar los pagos de NOWPayments",
      },
      unknown: { title: "Error desconocido", description: "Algo salió mal" },
      validation: {
        title: "Entrada no válida",
        description: "Revisa los valores de días y límite",
      },
    },
    success: {
      title: "Pagos conciliados",
      description:
        "Los pedidos cripto sin liquidar se comprobaron en NOWPayments",
    },
  },
  task: {
    name: "Conciliar NOWPayments",
    description:
      "Cada hora: los pedidos cripto sin liquidar con un ID de pago guardado se leen de nuevo en NOWPayments",
  },
};
