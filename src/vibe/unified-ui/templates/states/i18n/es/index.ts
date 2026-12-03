import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  loading: "Cargando",
  firstRun: "Todavía no hay registros",
  filteredEmpty: "Ningún registro coincide con estos filtros",
  failed: "No se pudo cargar esta página",
  retry: "Volver a intentar",
  cached: "Se muestran los datos guardados",
  cachedAt: "Datos guardados el {{time}}",
  stale: "Esta fuente lleva retraso",
  partial: "Faltan datos de esta fuente",
  asOf: "Datos al {{time}}",
  queueZero: "No tienes nada pendiente",
};
