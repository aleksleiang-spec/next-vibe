import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Informações",
  get: {
    title: "Extrair conteúdo de uma URL",
    titleShort: "Ler URL",
    description:
      "Busque o conteúdo de qualquer URL e converta-o em Markdown para facilitar a leitura. Use esta ferramenta para ler ou analisar páginas da web.",
    form: {
      title: "Parâmetros de consulta da URL",
      description: "Informe a URL da qual você quer extrair o conteúdo",
    },
    fields: {
      url: {
        title: "URL",
        description: "URL completa para consulta (inclua http:// ou https://)",
        placeholder: "https://example.com",
      },
      query: {
        title: "Padrão de busca (opcional)",
        description:
          "Aplica uma expressão regular depois de buscar a página. Retorna só os parágrafos que correspondem ao padrão, em ordem de número de ocorrências, até o limite de caracteres. Deixe em branco para obter a página inteira. Se ela for grande, a ferramenta corta o trecho do meio. Aceita qualquer regex de JavaScript, como 'authentication', '(login|signup)' e 'class\\s+\\w+'. Se a expressão for inválida, a ferramenta busca o texto literal.",
        placeholder: "authentication",
      },
    },
    response: {
      message: {
        title: "Mensagem",
        description: "Mensagem sobre o resultado da consulta",
      },
      content: {
        title: "Conteúdo",
        description: "Conteúdo extraído em Markdown",
      },
      truncated: {
        title: "Truncado",
        description:
          "Indica se a ferramenta cortou o conteúdo por causa do tamanho",
      },
      truncatedNote: {
        title: "Detalhes do corte",
        description: "O que foi cortado e como obter mais conteúdo",
      },
      url: {
        title: "Ver original",
        description: "URL consultada",
      },
      statusCode: {
        title: "Código de status",
        description: "Código de status HTTP da resposta",
      },
      timeElapsed: {
        title: "Tempo decorrido (ms)",
        description: "Tempo que a consulta levou, em milissegundos",
      },
    },
    errors: {
      validation: {
        title: "Erro de validação",
        description: "Informe uma URL válida",
      },
      internal: {
        title: "Erro na consulta",
        description: "Ocorreu um erro ao consultar a URL",
        // Dedicated key: `title` doubles as the generic errorTypes label, so the
        // detail placeholder lives here instead of leaking into those labels.
        detail: "Erro na consulta: {{message}}",
      },
      scraperUnavailable:
        "O serviço não conseguiu consultar esta página. Tente mais tarde ou use outra fonte.",
      target: {
        noContent:
          "Este endereço não retornou conteúdo (HTTP 204). Use o link direto da página que você quer ler.",
        httpStatus:
          "O site retornou HTTP {{status}}. Use outra fonte ou tente novamente mais tarde.",
        network: {
          timeout:
            "A conexão com o site excedeu o tempo limite. Use outra fonte ou tente novamente mais tarde.",
          dns: "Não foi possível resolver o endereço do site. Confira a URL ou use outra fonte.",
          tls: "Não foi possível estabelecer uma conexão segura com o site. Confira a URL ou use outra fonte.",
          reset:
            "A conexão com o site foi interrompida. Use outra fonte ou tente novamente mais tarde.",
        },
        badRequest:
          "O site rejeitou a solicitação (HTTP 400). Confira o link e os parâmetros.",
        authenticationRequired:
          "O site exige autenticação (HTTP 401). Use um link público para o conteúdo.",
        accessDenied:
          "O site negou o acesso (HTTP 403). Use um link público ou outra fonte.",
        notFound:
          "O site não encontrou esta página (HTTP 404). Confira o link ou use o endereço atual.",
        methodNotAllowed:
          "O site rejeitou a solicitação GET (HTTP 405). Use um link que abra o conteúdo diretamente no navegador.",
      },
      notConfigured: {
        title:
          "A chave de API de {{label}} ainda não foi configurada. Adicione {{envKey}}=<your-key> ao arquivo .env. Obtenha a chave em {{url}}",
        description: "Configure {{label}} para consultar páginas da web",
      },
      timeout: {
        title: "Tempo limite de consulta excedido",
        description: "A consulta da URL excedeu o tempo limite",
        detail:
          "A consulta a {{url}} excedeu o tempo limite. A página pode estar lenta demais ou indisponível.",
      },
    },
    success: {
      title: "Consulta concluída",
      description: "O conteúdo da URL foi extraído",
      detail: "Consulta concluída para {{url}}",
    },
  },
  tags: {
    scraping: "Extração de conteúdo",
    web: "Web",
    content: "Conteúdo",
  },
  cleanup: {
    post: {
      title: "Limpar cache de URLs",
      titleShort: "Limpar cache de URLs",
      description: "Exclua os arquivos de cache de URLs com mais de 7 dias",
      container: {
        title: "Resultado da limpeza",
        description: "Resumo dos arquivos removidos do cache",
      },
      response: {
        deletedCount: "Arquivos excluídos",
        totalScanned: "Total de arquivos examinados",
        retentionDays: "Dias de retenção",
      },
      success: {
        title: "Cache limpo",
        description: "Os arquivos antigos do cache de URLs foram removidos",
      },
    },
    errors: {
      server: {
        title: "Erro na limpeza",
        description: "Ocorreu um erro ao limpar o cache de URLs",
      },
    },
    name: "Limpeza do cache de URLs",
    description:
      "Limpeza semanal dos arquivos antigos do cache de consultas a URLs",
  },
};
