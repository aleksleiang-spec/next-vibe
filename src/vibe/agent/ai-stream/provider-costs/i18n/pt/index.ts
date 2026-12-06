import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    billing: "Faturamento",
  },
  post: {
    title: "Conciliação de custos do provedor",
    titleShort: "Custos do provedor",
    description:
      "Busca o custo real na OpenRouter das requisições que terminaram antes de o custo chegar (interrompidas, com falha, reenviadas) e marca quais entraram no registro de créditos. Nenhum usuário é cobrado aqui.",
    container: {
      title: "Conciliação de custos do provedor",
      description: "Consultar custos de geração pendentes",
    },
    fields: {
      batchSize: {
        label: "Máx. de requisições",
        description: "Limite de requisições tratadas por execução",
      },
      dryRun: {
        label: "Simulação",
        description:
          "Só contar as requisições pendentes, sem consultar nem alterar nada",
      },
    },
    response: {
      claimed: "Requisições pendentes",
      settled: "Custo conhecido",
      lookedUp: "Consultadas na OpenRouter",
      retrying: "Nova tentativa depois",
      notFound: "Nunca cobradas",
      failed: "Consulta abandonada",
      ledgered: "No registro",
      absorbedCostUsd: "Custo fora do registro ($)",
      executionTimeMs: "Tempo de execução (ms)",
    },
    success: {
      title: "Custos conciliados",
      description: "Custos de geração pendentes consultados",
    },
  },
  errors: {
    failed: "A conciliação de custos do provedor falhou: {{error}}",
    server: {
      title: "Erro de conciliação",
      description: "A conciliação de custos do provedor falhou",
    },
  },
  task: {
    name: "Conciliação de custos do provedor",
    description:
      "A cada 10 minutos: busca o custo real na OpenRouter das requisições que terminaram sem custo",
  },
};
