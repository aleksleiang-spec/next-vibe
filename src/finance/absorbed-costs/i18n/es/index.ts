import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Coste de proveedor asumido",
  titleShort: "Coste asumido",
  description:
    "Lo que los proveedores cobraron por intentos de generación que no se cargaron a ningún usuario, por día UTC y proveedor.",
  tag: "Finanzas",
  fields: {
    days: {
      label: "Días",
      description: "Días UTC que se muestran, hoy incluido (de 1 a 90)",
    },
  },
  response: {
    windowFrom: "Desde (UTC)",
    windowTo: "Hasta (UTC)",
    totalAbsorbedUsd: "Asumido",
    totalAttempts: "Intentos sin cobrar",
    sharePct: "Parte del coste de intentos",
    unsettledAttempts: "Pendientes de revisión en el registro",
    days: "Por día y proveedor",
    models: "Modelos implicados",
  },
  widget: {
    range: "{{days}} días",
    loading: "Cargando el coste asumido",
    window: "Del {{from}} al {{to}} (UTC)",
    shareHint:
      "Coste asumido dividido entre el coste de todos los intentos revisados",
    unsettledHint:
      "La tarea de liquidación los revisa unas 2 horas después de terminar",
    columns: {
      day: "Día (UTC)",
      provider: "Proveedor",
      model: "Modelo",
      absorbed: "Asumido",
      attempts: "Intentos",
      share: "Parte",
    },
    compactDay: "{{day}} · {{provider}}",
    compactAttempts: "Intentos: {{attempts}} · parte: {{share}}",
    empty: {
      title: "Sin coste asumido en este periodo",
      message:
        "Cada intento revisado llegó al registro de un usuario, o todavía no se registró ninguno.",
    },
    scope:
      "Asumido significa que el proveedor cobró el intento y ningún asiento del registro lo cargó: cortes antes del primer fragmento, reenvíos del guard, trabajos multimedia fallidos y embeddings sin cobrar. Importes en USD del proveedor antes de nuestro margen. Las alertas de finanzas y el control de margen los suman al registro.",
  },
  success: {
    title: "Coste asumido cargado",
    description: "Intentos de proveedor sin cobrar por día y proveedor",
  },
  errors: {
    validation: {
      title: "Revisa el periodo",
      description: "Elige entre 1 y 90 días.",
    },
    forbidden: {
      title: "Se requiere acceso de administrador",
      description: "Solo los administradores ven los costes de proveedor.",
    },
    server: {
      title: "No se pudo cargar el coste de proveedor asumido",
      description: "Vuelve a cargar el informe.",
    },
  },
};
