import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: { vibeSense: "vibe-sense" },
  post: {
    title: "Visitas de leads ao site",
    titleShort: "Visitas ao site",
    description:
      "Visitantes humanos únicos por intervalo, a partir do registro de visitas do servidor. O mesmo número de visitantes do relatório de aquisição.",
    fields: {
      resolution: { label: "Resolução", description: "Intervalo de cálculo" },
      range: { label: "Período", description: "Período da consulta" },
      lookback: {
        label: "Intervalos anteriores",
        description: "Intervalos extras antes do início do período",
      },
      result: {
        label: "Visitas ao site",
        description: "Série temporal resultante",
      },
      meta: { label: "Metadados", description: "Metadados da execução do nó" },
    },
    success: {
      title: "Dados de visitas de leads ao site",
      description: "Série temporal de visitas ao site disponível",
    },
    errors: {
      unauthorized: {
        title: "Login necessário",
        description: "Entre para continuar",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Você precisa de acesso de administrador",
      },
      server: { title: "Erro no servidor", description: "A consulta falhou" },
      unknown: {
        title: "Erro desconhecido",
        description: "Ocorreu um erro inesperado",
      },
      validation: {
        title: "Dados inválidos",
        description: "Os parâmetros da solicitação são inválidos",
      },
      notFound: { title: "Não encontrado", description: "Não encontrado" },
      conflict: { title: "Conflito", description: "Conflito" },
      network: {
        title: "Erro de rede",
        description: "A solicitação falhou por um erro de rede",
      },
      unsavedChanges: {
        title: "Alterações não salvas",
        description: "Salve as alterações primeiro",
      },
    },
  },
};
