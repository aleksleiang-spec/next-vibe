import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  checkedAt: "Consultado el {{time}} (UTC)",
  checkedAtLocal: "Consultado el {{time}}",
  title: "Resumen de hoy",
  preview: "El resumen no está disponible en la vista previa de un rol.",
  loading: "Cargando el resumen…",
  refreshing: "Actualizando…",
  unavailable: "El resumen no está disponible en este momento.",
  retry: "Volver a intentar",
  operations: {
    title: "Estado del sistema",
    scope: "Esta instancia",
    briefing:
      "Revisa los errores pendientes y las tareas programadas cuya última ejecución falló.",
    errorAlert: "Tipos de error sin resolver",
    taskAlert: "Tareas programadas con fallos",
    reviewErrors: "Revisar errores",
    reviewTasks: "Revisar tareas",
    clear: "No hay errores pendientes ni tareas programadas con fallos.",
    partial: "Algunas comprobaciones no están disponibles.",
  },
  account: {
    title: "Resumen de tu cuenta",
    unread: "Notificaciones sin leer",
    latestUnread: "Últimas notificaciones sin leer",
    showingLatest: "Se muestran las {{shown}} más recientes de {{total}}",
    notification: "Notificación de la cuenta",
    clear: "No tienes notificaciones sin leer.",
    open: "Abrir notificaciones",
  },
};
