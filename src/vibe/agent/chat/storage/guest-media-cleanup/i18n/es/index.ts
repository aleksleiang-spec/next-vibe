import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Mantenimiento",
  },
  post: {
    title: "Limpieza de archivos de incógnito y de invitados",
    titleShort: "Retención de archivos",
    description:
      "Borra después de cuatro meses los archivos de chats de incógnito y del uso de herramientas como invitado. El plazo también se aplica a los archivos de incógnito creados con la sesión iniciada.",
    container: {
      title: "Limpieza de archivos de incógnito y de invitados",
      description: "Ejecutar o prever la limpieza",
    },
    fields: {
      batchSize: {
        label: "Supresiones máximas",
        description:
          "Límite superior de los archivos eliminados por ejecución. El resto espera para la próxima carrera.",
      },
      dryRun: {
        label: "Simulación",
        description:
          "Contar y registrar lo que se eliminaría, no eliminar nada",
      },
    },
    response: {
      cutoff: "Cutoff",
      namespacesScanned: "Espacios de nombre escaneados",
      storedThreadNamespaces: "Hilos guardados saltados",
      filesScanned: "Archivos escaneados",
      eligibleFiles: "Archivos que se pueden borrar",
      eligibleBytes: "Bytes que se pueden borrar",
      filesDeleted: "Archivos borrados",
      bytesDeleted: "Bytes eliminados",
      skippedTooNew: "Kept: retención interna",
      skippedUserOwned: "Kept: Account-owned",
      skippedUnowned: "Kept: no owner",
      skippedAccountLead:
        "Conservados: archivos de Studio vinculados a una cuenta",
      deferred: "Diferido a la próxima carrera",
      failed: "Failed",
      rowsDeleted: "Registros de Studio eliminados",
      scanComplete: "Análisis completo",
      executionTimeMs: "Hora de ejecución (ms)",
    },
    success: {
      title: "Limpieza hecha",
      description: "Revisión del plazo de retención completada",
    },
  },
  errors: {
    scheduledOnly:
      "Solo la tarea programada en producción puede borrar archivos.",
    failed: "No se pudo completar la limpieza de archivos: {{error}}",
    server: {
      title: "Error de limpieza",
      description: "No se pudo completar la limpieza de archivos",
    },
  },
  task: {
    name: "Limpieza de archivos de incógnito y de invitados",
    description:
      "Cada día borra los archivos de chats de incógnito y de herramientas usadas como invitado cuyo plazo haya vencido.",
  },
};
