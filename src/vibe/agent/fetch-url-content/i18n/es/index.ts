import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Information",
  get: {
    title: "Tómese el contenido de URL",
    titleShort: "Ve a buscar URL",
    description:
      "Obtenga y extraiga contenido de cualquier URL, convirtiéndola en formato marcado legible. Use esto cuando necesite leer o analizar contenido de la página web.",
    form: {
      title: "Parámetros de parásitos URL",
      description: "Configure el URL para obtener contenido de",
    },
    fields: {
      url: {
        title: "URL",
        description:
          "The complete URL to fetch (must include http:// or https://)",
        placeholder: "https://example.com",
      },
      query: {
        title: "Búsqueda de búsqueda (opcional)",
        description:
          "Filtro Regex aplicado después de la captura. Sólo los párrafos que coinciden con el patrón son devueltos, clasificados por cuenta de partido, hasta el límite de caracteres. Omitir para obtener la página completa (trincado medio si grande). Sintaxis: cualquier regex JS - 'authentication', '(login impersignup)', 'clase\\s+\\w+'. Invalid regex vuelve a la coincidencia literal.",
        placeholder: "autenticación",
      },
    },
    response: {
      message: {
        title: "Mensaje",
        description: "Mensaje de estado sobre la operación de embrague",
      },
      content: {
        title: "Contenido",
        description: "El contenido extraído en formato marcado",
      },
      truncated: {
        title: "Truncado",
        description: "Si el contenido fue truncado debido al tamaño",
      },
      truncatedNote: {
        title: "Nota de Truncación",
        description:
          "Detalles sobre la truncación y cómo obtener más contenido",
      },
      url: {
        title: "Original",
        description: "El URL que fue atrapado",
      },
      statusCode: {
        title: "Código de Estado",
        description: "Código de estado HTTP de la respuesta",
      },
      timeElapsed: {
        title: "Tiempo transcurrido (ms)",
        description: "Tiempo para buscar el contenido en milisegundos",
      },
    },
    errors: {
      validation: {
        title: "Error de validación",
        description: "El URL es inválido o desaparecido",
      },
      internal: {
        title: "Error de captura",
        description: "Se produjo un error al buscar el URL",
        // Dedicated key: `title` doubles as the generic errorTypes label, so the
        // detail placeholder lives here instead of leaking into those labels.
        detail: "Error de captura: {{message}}",
      },
      scraperUnavailable:
        "El servicio de consulta no pudo cargar esta página. Inténtalo más tarde o usa otra fuente.",
      target: {
        noContent:
          "Esta dirección no devuelve contenido (HTTP 204). Usa el enlace directo a la página que quieres consultar.",
        httpStatus:
          "El sitio respondió con HTTP {{status}}. Vuelve a intentarlo más tarde o usa otra fuente.",
        network: {
          timeout:
            "El sitio tardó demasiado en responder. Vuelve a intentarlo más tarde o usa otra fuente.",
          dns: "No se pudo resolver la dirección del sitio. Revisa el enlace o usa otra fuente.",
          tls: "No se pudo establecer una conexión segura con el sitio. Revisa el enlace o usa otra fuente.",
          reset:
            "Se interrumpió la conexión con el sitio. Vuelve a intentarlo más tarde o usa otra fuente.",
        },
        badRequest:
          "El sitio rechazó la solicitud (HTTP 400). Comprueba el enlace y sus parámetros.",
        authenticationRequired:
          "El sitio requiere iniciar sesión (HTTP 401). Usa un enlace público al contenido.",
        accessDenied:
          "El sitio denegó el acceso (HTTP 403). Prueba con un enlace público o con otra fuente.",
        notFound:
          "El sitio no encontró esta página (HTTP 404). Comprueba el enlace o usa su dirección actual.",
        methodNotAllowed:
          "El sitio rechazó la solicitud GET (HTTP 405). Usa un enlace que abra el contenido directamente en el navegador.",
      },
      notConfigured: {
        title:
          "La tecla {{label}} API no está configurada. Añadir {{envKey}} = <your-key> a tu archivo.env. Obtener su llave en {{url}}",
        description: "Configurar {{label}} para buscar páginas web",
      },
      timeout: {
        title: "Trae tiempo de salida.",
        description: "El lote URL se acabó.",
        detail:
          "Traer a {{url}} se dio un tiempo. La página puede ser demasiado lenta o indisponible.",
      },
    },
    success: {
      title: "Trae éxito",
      description: "El contenido de URL fue conseguido con éxito",
      detail: "Vestido {{url}}",
    },
  },
  tags: {
    scraping: "Scraping",
    web: "Web",
    content: "Contenido",
  },
  cleanup: {
    post: {
      title: "URL Cache Cleanup",
      titleShort: "URL Cache Cleanup",
      description: "Eliminar archivos de caché URL más de 7 días",
      container: {
        title: "Resultados de limpieza",
        description: "Resumen de los archivos de caché eliminados",
      },
      response: {
        deletedCount: "Archivos suprimidos",
        totalScanned: "Total escaneado",
        retentionDays: "Días de retención",
      },
      success: {
        title: "Cache Cleaned",
        description: "Los archivos de caché Stale URL han sido eliminados",
      },
    },
    errors: {
      server: {
        title: "Error de limpieza",
        description: "Se produjo un error al limpiar el caché URL",
      },
    },
    name: "Limpieza de la caché de URL",
    description:
      "Elimina cada semana los archivos obsoletos de la caché de URL.",
  },
};
