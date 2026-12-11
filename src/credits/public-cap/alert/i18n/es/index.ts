import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  quotaAlertTitle: "Aviso del límite de créditos gratis",
  action: "Comprobar el consumo",
  description:
    "Thea envía un correo al equipo de operaciones cuando el consumo de créditos gratis alcanza el 80 % o el 100 % del límite diario.",
  alertsSent: "Avisos enviados",
  success: {
    title: "Consumo comprobado",
    description: "La comprobación ha terminado.",
  },
  errors: {
    failed: {
      title: "No se pudo comprobar el consumo",
      description: "Consulta el registro del servidor para ver el motivo.",
    },
  },
};
