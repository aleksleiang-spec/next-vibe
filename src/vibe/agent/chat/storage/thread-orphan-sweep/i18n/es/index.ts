import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Mantenimiento",
  },
  post: {
    title: "Archivos de chats eliminados",
    titleShort: "Limpieza de archivos",
    description:
      "Busca archivos cuyo chat ya no existe y los borra. Siempre en chats marcados como eliminados; los no vinculados, solo si lo pides expresamente.",
    container: {
      title: "Archivos de chats eliminados",
      description: "Revisa o borra los archivos sobrantes",
    },
    fields: {
      dryRun: {
        label: "Simulación",
        description: "Contar archivos huérfanos sin borrar nada",
      },
      includeUntracked: {
        label: "Incluir no vinculados",
        description:
          "Borrar también archivos de la cuenta en carpetas a las que no apunta ningún chat, resultado de Studio ni tarea de la API",
      },
      minAgeDays: {
        label: "Antigüedad mínima (días)",
        description:
          "Los archivos no vinculados deben tener al menos esta antigüedad",
      },
      maxNamespaces: {
        label: "Máx. carpetas por ejecución",
        description: "Dejar de borrar tras este número de carpetas",
      },
    },
    response: {
      namespacesScanned: "Carpetas revisadas",
      storedThreads: "Chats existentes",
      tombstonedOrphans: "Chats eliminados con archivos",
      untrackedOrphans: "Carpetas no vinculadas",
      skipped: "Carpetas omitidas",
      filesMatched: "Archivos huérfanos",
      bytesMatched: "Bytes huérfanos",
      namespacesDeleted: "Carpetas vaciadas",
      filesDeleted: "Archivos borrados",
      bytesDeleted: "Bytes borrados",
      failed: "Fallidos",
      limitReached: "Límite alcanzado",
      scanComplete: "Revisión completa",
      executionTimeMs: "Duración (ms)",
    },
    success: {
      title: "Limpieza hecha",
      description: "La limpieza de archivos ha terminado",
    },
  },
  errors: {
    failed: "La limpieza de archivos falló: {{error}}",
    server: {
      title: "Error de limpieza",
      description: "La limpieza de archivos falló",
    },
  },
  task: {
    name: "Archivos de chats eliminados",
    description:
      "Borrado diario de archivos de chats eliminados en esta instancia",
  },
};
