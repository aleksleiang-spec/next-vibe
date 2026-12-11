import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Estados financieros",
  description:
    "Prepara el balance y la cuenta de resultados con los asientos contabilizados. Revisa ambos ejercicios antes de exportar.",
  company: "Empresa",
  year: "Año de inicio del ejercicio",
  classification: "Tamaño según la normativa local",
  country: "País",
  currency: "Moneda funcional",
  current: "Ejercicio actual",
  previous: "Ejercicio anterior",
  form: "Formulario oficial",
  lines: "Partidas de los estados financieros",
  accounts: "Cuentas del libro mayor",
  checks: "Diferencias de conciliación (actual / anterior)",
  blockers: "Incidencias por resolver",
  downloadWorksheet: "Descargar hoja de trabajo con justificantes",
  downloadXml: "Descargar XML validado",
  reviewToken: "Huella de la hoja de trabajo",
  preparedAt: "Fecha de preparación de la hoja",
  ready: "Hoja de estados financieros lista",
  export: "Revisar para exportar XML",
  exportDescription:
    "Indica la documentación del contable y valida las cifras con el esquema XML oficial.",
  review: "Referencia de la revisión contable",
  notes: "Referencia de la memoria revisada",
  largeSchedules:
    "Referencia de los estados de flujos de efectivo y cambios en el patrimonio neto",
  reviewed:
    "Confirmo que he revisado ambos ejercicios y los datos de presentación.",
  nace: "SK NACE (p. ej., 62.01.0)",
  street: "Calle del domicilio social",
  buildingNumber: "Número de la finca",
  registrationReference: "Registro mercantil y número de inscripción",
  preparedOn: "Fecha de formulación",
  approvedOn: "Fecha de aprobación (si procede)",
  prepare: "Preparar hoja de trabajo",
  validate: "Validar y generar XML",
  validated: "XML conforme al esquema oficial",
  attachNotes:
    "Adjunta por separado la memoria aprobada al presentar la declaración. Conserva la hoja de trabajo con el XML.",
  filing: "Abrir borrador en el registro de presentaciones",
  checklist:
    "Comprueba el tamaño y las normas aplicables, las obligaciones de auditoría e información, la apertura y las cifras comparativas, el desglose de cuentas, la ausencia de compensaciones indebidas, los tipos de cambio de cierre y los ajustes fiscales y de valoración. Para el formulario ordinario, confirma que las ventas asignadas cubren toda la cifra de negocios legal. Indica los papeles de trabajo revisados y la memoria finalizada.",
  sources: "Fuentes oficiales",
  effectiveFrom: "Formulario en vigor desde",
  mappedDates: "Fechas de verificación de la asignación",
  rules: "Normas contables",
  measure: "Disposición del Ministerio de Hacienda",
  act: "Ley de Contabilidad",
  instructions: "Instrucciones oficiales",
  schema: "XSD oficial y SHA-256",
  copied: "Copiado",
  copyFailed: "No se pudo copiar",
  copyWorksheet: "Copiar hoja de trabajo",
  copyXml: "Copiar XML",
  unavailable: "No disponible",
  balance: "Balance",
  income: "Cuenta de resultados",
  trace: "Cuentas de origen",
  turnover: "Importe neto de la cifra de negocios",
  size: {
    micro: "Microempresa",
    small: "Pequeña empresa (formulario ordinario)",
    large: "Gran empresa (formulario ordinario)",
  },
  check: {
    trial: "Diferencia entre debe y haber del balance de comprobación",
    balance: "Activo menos pasivo, patrimonio neto y resultado",
    result:
      "Diferencia entre el resultado del balance y el de la cuenta de resultados",
  },
  errors: {
    forbidden:
      "Se requiere acceso activo como contable, administrador o titular de la empresa.",
    invalid: "Comprueba la empresa, el ejercicio y los datos de presentación.",
    missing: "La empresa o el alcance del informe no están disponibles.",
    conflict: "No se pueden preparar los estados financieros con estos datos.",
    server:
      "No se han podido preparar los estados financieros. Inténtalo de nuevo.",
    changed:
      "Vuelve a preparar la hoja de trabajo y revisa las cifras actuales.",
  },
  blocker: {
    entity:
      "Este formulario de cuentas anuales se aplica a las sociedades admitidas. Para un empresario individual, usa la hoja del libro mayor.",
    country:
      "No hay un esquema legal verificado para este país. Revisa la hoja del libro mayor.",
    fiscal:
      "Confirma el inicio del ejercicio y selecciona un ejercicio terminado.",
    classification:
      "Confirma el tamaño de la empresa según las normas contables aplicables.",
    effective:
      "El formulario o la asignación de cuentas no se han verificado para estas fechas.",
    comparative:
      "Faltan períodos contables en el ejercicio anterior o existen solapamientos.",
    periods:
      "Faltan períodos contables en el ejercicio actual o existen solapamientos.",
    open: "Cierra este período contable antes de exportar el XML.",
    draft: "Contabiliza o resuelve este borrador de asiento antes de exportar.",
    empty:
      "No hay asientos contabilizados en este ejercicio que justifiquen las cifras.",
    limit:
      "Se ha alcanzado el límite de apuntes. No se pueden conciliar todas las cuentas.",
    currency: "Confirma la moneda funcional. El formulario eslovaco exige EUR.",
    valuation:
      "Este apunte carece de un importe utilizable en moneda funcional. Revisa el tipo de cambio contabilizado y la valoración.",
    journal:
      "Comprueba la integridad del asiento, los vínculos a la empresa y al período y el cuadre del debe y el haber.",
    mapping: "Esta cuenta necesita una asignación verificada a una partida.",
    maturity:
      "Justifica los vencimientos, las contrapartes y el desglose de saldos deudores y acreedores.",
    correction:
      "Justifica el valor bruto, la amortización, el deterioro o la valoración de esta cuenta.",
    allocation:
      "Concilia la apertura, el cierre o la aplicación del resultado anterior para esta cuenta.",
    sign: "Esta cuenta tiene saldo de signo contrario. Revisa la reclasificación y las compensaciones.",
    trial: "Los importes contabilizados en el debe y el haber difieren.",
    balance:
      "El activo difiere de la financiación una vez incluido el resultado.",
    result:
      "El resultado del balance y el de la cuenta de resultados no concuerdan con los libros.",
    rounding:
      "Los totales en euros enteros no cuadran. Revisa el redondeo del formulario sin cambiar los libros.",
    review:
      "Indica la referencia de la revisión contable y confirma que se ha efectuado.",
    notes: "Indica la referencia de la memoria preparada por separado.",
    largeSchedules:
      "Indica la referencia de ambos estados incorporados a la memoria de la gran empresa.",
    identity:
      "Comprueba la razón social, DIČ, IČO, domicilio, SK NACE, registro y fechas.",
    validator: "No se pudo validar el XSD oficial. No se ha generado el XML.",
    changed:
      "La empresa, el alcance o los libros han cambiado tras la revisión. Vuelve a preparar la hoja.",
  },
};
