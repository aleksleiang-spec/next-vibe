import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    image: "Imagen",
    upscale: "Ampliar",
    ai: "IA",
  },
  post: {
    title: "Ampliar imagen",
    titleShort: "Ampliar",
    dynamicTitle: "Ampliación {{scale}}x",
    description:
      "Amplía una imagen a 2x o 4x su resolución y afina los detalles sin cambiar el contenido. Pasa inputMediaUrl (un imageUrl devuelto por generate_image, una URL HTTP(S) absoluta de imagen o una ruta de almacenamiento o de subida a Cortex) y scale (2 o 4, por defecto 2). La imagen necesita al menos 256x256 píxeles. Devuelve imageUrl, width, height y creditCost.",
    form: {
      title: "Ampliar imagen",
      description: "Elige una imagen y un factor",
    },
    inputMediaUrl: {
      label: "URL de la imagen",
      description:
        "La imagen que quieres ampliar: un enlace a un archivo PNG, JPEG o WebP, o una de tus imágenes generadas.",
      placeholder: "https://",
    },
    scale: {
      label: "Factor de ampliación",
      description:
        "2x duplica el ancho y el alto. 4x los cuadruplica; las imágenes muy grandes se limitan a unos 16 megapíxeles.",
      x2: "2x",
      x4: "4x",
    },
    backButton: {
      label: "Atrás",
    },
    submitButton: {
      label: "Ampliar imagen",
      loadingText: "Ampliando...",
    },
    response: {
      imageUrl: "Imagen ampliada",
      creditCost: "Créditos usados",
      width: "Ancho en píxeles",
      height: "Alto en píxeles",
    },
    errors: {
      validation_failed: {
        title: "Revisa los datos",
        description: "Añade la URL de una imagen y elige 2x o 4x.",
      },
      network_error: {
        title: "Error de red",
        description: "No se pudo conectar con el servicio de ampliación.",
      },
      unauthorized: {
        title: "Inicia sesión",
        description: "Inicia sesión para ampliar imágenes.",
      },
      forbidden: {
        title: "No permitido",
        description: "No tienes permiso para usar esta herramienta.",
      },
      not_found: {
        title: "Imagen no encontrada",
        description: "No se encontró la imagen.",
      },
      server_error: {
        title: "Error del servidor",
        description: "Algo falló al ampliar la imagen.",
      },
      unknown_error: {
        title: "Error desconocido",
        description: "No se pudo ampliar la imagen.",
      },
      unsaved_changes: {
        title: "Cambios sin guardar",
        description: "Guarda primero tus cambios.",
      },
      conflict: {
        title: "Conflicto",
        description: "Otra solicitud cambió esto al mismo tiempo.",
      },
      providerUnavailable:
        "La ampliación no está disponible en este servidor ahora mismo.",
      imageUnavailable:
        "La imagen no está disponible. Se eliminó o pertenece a un chat que no puedes abrir. Usa una imagen de este chat o vuelve a subirla.",
      imageUnreachable:
        "No se pudo descargar la imagen de {{host}} (estado {{status}}). Usa un enlace directo al archivo de imagen.",
      notAnImage: "Este archivo no es una imagen PNG, JPEG ni WebP.",
      tooSmall:
        "La imagen mide {{width}}x{{height}} píxeles. Para ampliarla necesita al menos 256x256.",
      tooLarge: "El archivo de imagen pesa más de {{limit}} MB.",
      upscaleFailed: "No se pudo ampliar la imagen: {{error}}",
      contentRejected: "El proveedor rechazó esta imagen.",
      noImage:
        "El proveedor no devolvió ninguna imagen. No se te ha cobrado nada.",
    },
    success: {
      title: "Imagen ampliada",
      description: "Tu imagen, más grande y más nítida, está lista.",
    },
  },
  widget: {
    perImage: "{{amount}} créditos / imagen",
    size: "{{width}} x {{height}} px",
    download: "Descargar",
    creating: "Ampliando tu imagen...",
    open: "Abrir a tamaño completo",
  },
};
