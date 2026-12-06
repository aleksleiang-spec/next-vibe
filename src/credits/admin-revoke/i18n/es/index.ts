import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    credits: "créditos",
    admin: "admin",
  },
  enums: {
    revokeReason: {
      fraudRefund: "Compra fraudulenta reembolsada",
      chargeback: "Contracargo",
      duplicateGrant: "Asignación duplicada",
      correction: "Corrección",
    },
  },
  post: {
    title: "Retirar créditos",
    titleShort: "Retirar créditos",
    description:
      "Recupere créditos de una cuenta: todo lo que queda en un paquete o una cantidad descontada de los paquetes más recientes primero. El saldo nunca baja de 0. Cada retirada queda en el libro de movimientos y en el registro de auditoría.",
    fields: {
      userId: {
        label: "ID de la cuenta",
        description: "La cuenta a la que se le retiran los créditos",
        placeholder: "123e4567-e89b-12d3-a456-426614174000",
      },
      packId: {
        label: "ID del paquete",
        description:
          "Retira todo lo que queda en este paquete. Déjelo vacío para retirar una cantidad.",
        placeholder: "4f00f796-dcdd-40ce-a8da-623322c78696",
      },
      amount: {
        label: "Cantidad",
        description:
          "Créditos a recuperar, empezando por los paquetes más recientes. Déjelo vacío si indica un ID de paquete.",
        placeholder: "500",
      },
      reason: {
        label: "Motivo",
        description: "Se guarda en el movimiento y en el registro de auditoría",
      },
      note: {
        label: "Nota",
        description:
          "Contexto opcional para la auditoría, como el ID del reembolso o del ticket",
        placeholder: "Reembolso Whop r_123",
      },
    },
    response: {
      revokedCredits: "Retirados",
      requestedCredits: "Solicitados",
      unrecoveredCredits: "Ya gastados",
      balanceAfter: "Saldo final",
      packs: "Paquetes vaciados",
      packId: "Paquete",
      revoked: "Retirados",
      remaining: "Quedan en el paquete",
      message: "Resultado",
    },
    widget: {
      hint: "Con un ID de paquete se vacía ese paquete; con una cantidad se descuenta primero de los más recientes. Las comisiones de referidos solo se tocan si indica su paquete.",
      submit: "Retirar créditos",
      back: "Volver",
      done: "Retirados {{revoked}} de {{requested}} créditos. Saldo actual: {{balance}}.",
      partial:
        "{{unrecovered}} créditos ya se habían gastado y no se pudieron recuperar.",
      nothing: "No hay nada que retirar: los paquetes ya están vacíos.",
    },
  },
  errors: {
    validation: {
      title: "Datos no válidos",
      description: "Revise el ID de la cuenta, el ID del paquete y la cantidad",
    },
    unauthorized: {
      title: "Sesión no iniciada",
      description: "Inicie sesión como administrador para retirar créditos",
    },
    forbidden: {
      title: "Solo administradores",
      description: "Solo los administradores pueden retirar créditos",
    },
    notFound: {
      title: "No encontrado",
      description: "La cuenta o el paquete no existe",
    },
    conflict: {
      title: "Conflicto",
      description: "El saldo cambió mientras tanto. Inténtelo de nuevo.",
    },
    server: {
      title: "Error del servidor",
      description: "No se pudieron retirar los créditos",
    },
    network: {
      title: "Error de red",
      description: "La solicitud no llegó al servidor",
    },
    unknown: {
      title: "Error desconocido",
      description: "Algo falló de forma inesperada",
    },
    unsavedChanges: {
      title: "Cambios sin guardar",
      description: "Guarde o descarte primero sus cambios",
    },
    chooseOne: "Indique un ID de paquete o una cantidad, no ambos",
    userNotFound: "La cuenta {{userId}} no existe",
    packNotFound: "El paquete {{packId}} no pertenece a esta cuenta",
    noActor:
      "Esta retirada no tiene detrás a un administrador con sesión iniciada",
  },
  success: {
    title: "Créditos retirados",
    description: "El libro de movimientos y el saldo están actualizados",
  },
};
