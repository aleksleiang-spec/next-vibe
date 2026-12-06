import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "API",
  tags: {
    api: "API",
    reliability: "Fiabilidad",
  },

  get: {
    title: "Fiabilidad de la API",
    titleShort: "Fiabilidad API",
    description:
      "Tasa de éxito, latencia y tipos de fallo de las peticiones /v1, por modelo y por clave API.",
    hours: "Periodo (horas)",
    since: "Desde",
    empty: "No hay peticiones /v1 en este periodo.",
    successRateHint:
      "La tasa de éxito no cuenta los errores del cliente (petición incorrecta, clave ausente, sin créditos).",
    totals: {
      requests: "Peticiones",
      ok: "Correctas",
      successRate: "Tasa de éxito",
      p50Ms: "p50 total",
      p95Ms: "p95 total",
      ttftP50Ms: "p50 primer token",
      ttftP95Ms: "p95 primer token",
      latency: "p50 / p95 total",
      firstToken: "p50 / p95 primer token",
      credits: "Créditos cobrados",
    },
    sections: {
      models: "Por modelo",
      keys: "Por clave API",
      errors: "Fallos por tipo",
    },
    columns: {
      model: "Modelo",
      provider: "Proveedor",
      key: "Clave API",
      user: "Cuenta",
      requests: "Peticiones",
      successRate: "Éxito",
      p50Ms: "p50",
      p95Ms: "p95",
      ttftP50Ms: "p50 primer token",
      ttftP95Ms: "p95 primer token",
      retries: "Reintentos",
      topErrorClass: "Fallo principal",
      status: "Estado",
      errorClass: "Tipo",
      errorCode: "Código",
      count: "Cantidad",
      credits: "Créditos",
    },
    success: {
      title: "Informe cargado",
      description: "Resultados de /v1 para el periodo elegido.",
    },
  },

  cleanup: {
    title: "Borrar resultados antiguos de /v1",
    titleShort: "Limpieza de resultados",
    description:
      "Borra las filas de resultados de peticiones /v1 más antiguas que el periodo de retención.",
    taskName: "Limpieza de resultados /v1",
    taskDescription:
      "A diario: borra las filas de resultados /v1 que superan el periodo de retención.",
    deleted: "Filas borradas",
    retentionDays: "Retención (días)",
    success: {
      title: "Limpieza hecha",
      description: "Se borraron las filas de resultados antiguas.",
    },
  },

  capAlert: {
    title: "Aviso de límite diario del proveedor",
    titleShort: "Aviso de límite",
    description:
      "Avisa por correo al equipo de ops cuando una clave de proveedor llega al 80% o al 100% de su límite de gasto diario. Un correo por proveedor, umbral y día UTC.",
    taskName: "Aviso de límite diario del proveedor",
    taskDescription:
      "Cada 15 minutos: compara el gasto de hoy en el ledger de cada proveedor con el límite diario de su clave.",
    alertsSent: "Avisos enviados",
    providersChecked: "Proveedores revisados",
    success: {
      title: "Límites revisados",
      description:
        "Se comparó el gasto de los proveedores con sus límites diarios.",
    },
  },

  errors: {
    validation: {
      title: "Datos no válidos",
      description: "Revisa los valores e inténtalo de nuevo.",
    },
    network: {
      title: "Error de red",
      description: "La petición no llegó al servidor.",
    },
    unauthorized: {
      title: "Inicia sesión",
      description: "Inicia sesión como admin para continuar.",
    },
    forbidden: {
      title: "Sin acceso",
      description: "Solo para admins.",
    },
    notFound: {
      title: "No encontrado",
      description: "No hay resultados.",
    },
    server: {
      title: "Error del servidor",
      description: "No se pudieron cargar ni cambiar los datos de resultados.",
    },
    unknown: {
      title: "Error desconocido",
      description: "Ha pasado algo inesperado.",
    },
    unsavedChanges: {
      title: "Cambios sin guardar",
      description: "Guarda o descarta tus cambios primero.",
    },
    conflict: {
      title: "Conflicto",
      description: "Los datos cambiaron mientras tanto.",
    },
  },
};
