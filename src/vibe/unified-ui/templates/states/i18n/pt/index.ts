import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  loading: "Carregando",
  firstRun: "Ainda não há registros",
  filteredEmpty: "Nenhum registro corresponde a esses filtros",
  failed: "Não foi possível carregar esta página",
  retry: "Tentar de novo",
  cached: "Mostrando os dados salvos",
  cachedAt: "Dados salvos em {{time}}",
  stale: "Esta fonte está atrasada",
  partial: "Faltam dados desta fonte",
  asOf: "Dados de {{time}}",
  queueZero: "Você não tem pendências",
};
