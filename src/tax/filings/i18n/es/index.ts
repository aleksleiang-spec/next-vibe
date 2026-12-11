import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  back: "Volver",
  list: {
    title: "Registro de presentaciones",
    description:
      "Consulta por empresa y período los documentos presentados y sus justificantes originales.",
    empty: "No hay presentaciones para esta selección.",
    chooseCompany: "Elige una empresa para consultar sus presentaciones.",
    loading: "Cargando historial de presentaciones…",
    clearPeriod: "Todos los períodos",
    previous: "Anterior",
    page: "Página {{page}}",
    next: "Siguiente",
    total: "Presentaciones",
  },
  draft: {
    title: "Nuevo borrador",
    description:
      "Elige el tipo de presentación, el período y el modo de trabajo. El registro conserva una copia fija del archivo.",
    save: "Guardar borrador",
    saved: "Borrador registrado",
    statementDates: "Introduce ambas fechas en formato AAAA-MM-DD.",
    vatPeriod:
      "Usa AAAA-MM, de AAAA-Q1 a AAAA-Q4 o AAAA para una presentación anual.",
    controlHelp:
      "Deja el archivo vacío para preparar un KVDPH ordinario a partir del informe. Adjunta el XML oficial para rectificar o sustituir una presentación confirmada.",
    attachmentHelp:
      "Adjunta el PDF o XML exacto que vas a presentar e introduce el código de formulario que figura en él. Límite de 2 MiB.",
  },
  actions: {
    title: "Acción de presentación",
    description: "Elige una acción y revisa los datos de la presentación.",
    export: "Preparar descarga",
    simulate: "Ejecutar simulación",
    confirm: "Registrar justificante oficial",
    saved: "Presentación actualizada",
    save: "Aplicar",
    exportHelp:
      "Presenta el archivo guardado en el portal autorizado. Guarda el justificante positivo de la administración para registrarlo aquí.",
    simulationHelp:
      "La simulación se ejecuta de forma local y solo genera una referencia de prueba.",
    confirmedHelp:
      "Una persona autorizada registró un justificante positivo de la administración indicada.",
    receiptHelp:
      "Introduce las fechas en formato AAAA-MM-DD y adjunta el justificante positivo original en PDF o XML, hasta 2 MiB.",
    attest:
      "He comprobado que el justificante positivo corresponde a esta empresa, este período y este archivo exacto.",
    saveOriginal: "Guardar archivo original",
    portal: "Portal de presentación",
    guide: "Guía oficial de eDane",
    form: "Formulario o guía oficial",
    report: "Abrir informe de origen",
    replace: "Crear sustitución",
    correct: "Crear rectificación",
  },
  original: {
    title: "Justificante oficial original",
    description:
      "Descarga el archivo exacto que se adjuntó al registrar el justificante.",
  },
  fields: {
    company: "Empresa",
    filing: "ID de presentación",
    country: "País",
    kind: "Tipo de presentación",
    mode: "Modo",
    status: "Estado",
    source: "Origen del archivo",
    period: "Período de IVA",
    from: "Inicio del período",
    to: "Fin del período",
    form: "Código de formulario",
    formFrom: "Formulario válido desde",
    formTo: "Formulario válido hasta",
    previous: "ID de presentación anterior",
    relation: "Relación",
    artifact: "Archivo de presentación",
    mediaType: "Tipo de archivo",
    original: "Archivo original",
    sha256: "SHA-256",
    created: "Registro del borrador",
    operator: "Persona responsable",
    platform: "Canal de acceso",
    downloaded: "Descarga habilitada",
    resolved: "Resultado registrado",
    successor: "ID de presentación posterior",
    simulation: "Referencia de simulación",
    reference: "Referencia del justificante",
    issuer: "Administración emisora",
    submitted: "Fecha de presentación",
    acknowledged: "Fecha del acuse",
    receipt: "Justificante positivo oficial",
    page: "Página",
  },
  kinds: {
    vat: "Declaración de IVA",
    control: "Estado de control del IVA",
    statements: "Cuentas anuales",
  },
  modes: {
    manual: "Presentación manual",
    sandbox: "Entorno de pruebas local",
  },
  statuses: {
    draft: "Borrador",
    downloaded: "Descargado",
    simulated: "Simulado",
    confirmed: "Confirmado por el operador",
  },
  relations: {
    correction: "Rectificación de",
    replacement: "Sustitución de",
  },
  sources: {
    report: "Generado a partir del informe",
    operator: "Original aportado por el operador",
  },
  errors: {
    invalid: "Revisa los datos de la presentación.",
    forbidden: "Esta operación requiere permisos en la empresa.",
    missing:
      "No se ha encontrado ninguna presentación ni archivo original para esta empresa y este ID.",
    conflict:
      "La acción entra en conflicto con el estado, un registro vinculado o el justificante de la presentación.",
    server: "La operación ha fallado. Vuelve a intentarlo.",
    unsaved: "Revisa los cambios sin guardar.",
    period: "Introduce un período válido para este tipo de presentación.",
    previous:
      "Elige una presentación anterior de la misma empresa, formulario, período y modo.",
    artifact:
      "Adjunta el PDF o XML exacto y verifica el código del formulario.",
    control:
      "El estado de control debe corresponder al formulario oficial, la empresa, el período y la modalidad, y superar la validación XSD.",
    receipt:
      "Adjunta el justificante positivo de la administración y comprueba su referencia, fechas y la huella del archivo presentado.",
  },
};
