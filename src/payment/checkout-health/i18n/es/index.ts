import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  post: {
    title: "Estado del pago",
    titleShort: "Estado del pago",
    description:
      "Avisa a hi@ y thea@ cuando se abren pagos pero nadie paga: 5 o más en 12 horas sin ninguno cobrado, o 24 horas sin un solo pago. Como mucho un correo cada 12 horas.",
    tag: "Pagos",
    container: {
      title: "Estado del pago",
      description: "Pagos iniciados frente a cobrados, sin renovaciones",
    },
    fields: {
      dryRun: {
        label: "Simulación",
        description: "Muestra lo que se enviaría, sin mandar correo",
      },
    },
    response: {
      checkoutsStarted: "Pagos iniciados (12 h)",
      checkoutsPaid: "Pagos cobrados (12 h)",
      hoursSinceLastPaid: "Horas desde el último pago cobrado",
      alertDelivery: "Alerta",
    },
    errors: {
      unauthorized: {
        title: "Sin sesión",
        description: "Inicia sesión como admin para ejecutarlo",
      },
      forbidden: {
        title: "Sin permiso",
        description: "Solo los admins pueden revisar los pagos",
      },
      server: {
        title: "Error del servidor",
        description: "La revisión no pudo leer los pagos",
      },
      unknown: {
        title: "Error desconocido",
        description: "Algo salió mal",
      },
      validation: {
        title: "Dato no válido",
        description: "Revisa el valor de la simulación",
      },
    },
    success: {
      title: "Pagos revisados",
      description: "Pagos iniciados y cobrados comparados",
    },
  },
  task: {
    name: "Estado del pago",
    description: "Cada 30 minutos: alerta cuando los pagos dejan de cobrarse",
  },
};
