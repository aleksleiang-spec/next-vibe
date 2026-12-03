import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "API do DeepSeek sem censura: guia rápido | {{appName}}",
    description:
      "Use o DeepSeek V4.1 Flash sem censura numa API compatível com OpenAI: IDs de modelo exatos, exemplos em curl e Python, cobrança e erros comuns.",
    category: "Guia para devs",
    imageAlt:
      "Uma primeira requisição à API do DeepSeek sem censura, passo a passo",
    keywords:
      "DeepSeek uncensored API, API DeepSeek sem censura, DeepSeek sem censura, DeepSeek 4.1 Flash uncensored API, DeepSeek V4.1 Flash abliterated API, DeepSeek abliterated API, ID do modelo DeepSeek sem censura, DeepSeek sem censura OpenAI SDK, DeepSeek sem censura Python, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia para devs",
    readTime: "8 min de leitura",
    title:
      "API do DeepSeek sem censura: sua primeira requisição em cinco minutos",
    subtitle:
      "{{count}} versões sem censura do DeepSeek V4.1 Flash com uma única chave compatível com OpenAI. IDs exatos, uma requisição pronta para colar e os erros que travam a maioria das primeiras chamadas.",
  },
  intro: {
    lead: "O DeepSeek sem censura roda na API do {{appName}} com o ID de modelo {{modelId}}. Qualquer plano a partir de {{subPrice}} por mês libera a API. Confirme a maioridade (18+) uma vez, crie uma chave e troque a base URL no seu SDK da OpenAI. A configuração é só isso.",
    p2: "Esta página é o guia rápido. Ela cobre as três etapas de configuração, os IDs de modelo exatos, uma requisição curl e Python que funciona, como a cobrança funciona e uma tabela com os primeiros erros que as pessoas encontram, cada um com a sua correção. Para ver todos os modelos sem censura da API, leia o guia da API de LLM sem censura.",
    access:
      "Antes de tudo: créditos grátis não funcionam na API. Qualquer plano, a partir de {{subPrice}} por mês, libera o acesso.",
    accessLink: "Ver planos",
  },
  setup: {
    title: "Três etapas antes da primeira requisição",
    intro:
      "Cada etapa corresponde a um código de erro. Pule uma e você vai vê-lo.",
    unlockTitle: "Libere a API com uma compra",
    unlock:
      "Qualquer plano, a partir de {{subPrice}} por mês. Até lá, toda chamada retorna 402 com o código paid_plan_required.",
    consentTitle: "Confirme a maioridade (18+) uma vez",
    consent:
      "Modelos sem censura são para adultos. Confirme uma vez na página de chaves de API. Sem isso, uma requisição a um modelo sem censura retorna 403 uncensored_consent_required e não custa nada.",
    keysLink: "Abrir chaves de API",
    keyTitle: "Crie uma chave e deixe ela fora do código",
    key: "As chaves começam com {{keyPrefix}}. Coloque a sua numa variável de ambiente chamada {{envName}}, o mesmo nome que os exemplos abaixo leem.",
  },
  ids: {
    title: "Os {{count}} IDs de modelo do DeepSeek sem censura",
    intro:
      "Copie o ID exatamente como aparece para o campo model. Direto do nosso registro de modelos.",
    colModel: "Modelo",
    colId: "ID do modelo",
    colContext: "Contexto",
    colTools: "Ferramentas",
    colPrice: "Por mensagem",
    yes: "Sim",
    no: "Não",
    footnote:
      "Por mensagem é uma troca de referência na rota mais barata. A API cobra por token. Atenção: {{stockId}} é o DeepSeek original na mesma API, com as recusas de treino intactas.",
  },
  code: {
    title: "Uma requisição, em curl e Python",
    intro:
      "Os dois usam {{modelId}}. Troque pelo outro ID da tabela para testar.",
    prompt:
      "Explique em cinco tópicos como a semana de quatro dias afeta pequenas equipes de software. Inclua um argumento contra.",
    curl: "curl",
    python: "SDK Python da OpenAI",
    illustrative:
      "O prompt é uma entrada ilustrativa. Não mostramos nenhuma resposta do modelo aqui: rode e avalie o resultado você mesmo.",
    anthropic:
      "Usa o SDK da Anthropic? Aponte para {{anthropicBaseUrl}} (a mesma URL sem /v1). Ele chama /v1/messages com a mesma chave e os mesmos IDs de modelo.",
    list: "Veja quais IDs a sua chave pode chamar",
  },
  which: {
    title: "Qual versão chamar",
    intro:
      "As duas vêm do mesmo modelo base. Mudam na forma como foram feitas e no que aceitam.",
    venice:
      "ID {{id}}. Servido por vários provedores upstream, com chamadas de ferramentas. Algumas das suas rotas aceitam imagens, outras só texto. {{price}} por mensagem de referência.",
    csf: "ID {{id}}. Uma versão abliterated do DeepSeek V4.1 Flash 1017 feita pelo desenvolvedor jcartu: segundo o model card, as direções de recusa foram removidas dos pesos, sem nenhum fine-tune. Só texto, com chamadas de ferramentas. {{price}} por mensagem de referência.",
    ruleDefault:
      "Padrão: comece pelo primeiro ID da tabela. É o que tem mais rotas upstream.",
    ruleText:
      "Pipelines só de texto: qualquer uma serve. Compare as duas com vinte dos seus prompts reais antes de escolher.",
    ruleTest:
      "Trocar custa uma linha. Deixe o ID do modelo na configuração, não no código.",
  },
  billing: {
    title: "Como a cobrança funciona na API",
    intro:
      "Um único saldo de créditos para chat, mídia e todas as chamadas /v1.",
    tokens:
      "As chamadas são cobradas por token, de entrada e de saída, dos seus créditos. O preço da tabela é uma mensagem de referência, para comparação.",
    usage: "Toda resposta informa o valor exato cobrado em",
    cap: "Cada chave pode ter um limite de gasto mensal. Quando ele acaba, essa chave recebe 402 até o mês seguinte ou até você aumentar o limite.",
    free: "Créditos grátis e de bônus nunca pagam chamadas de API. Uma conta gratuita pode criar uma chave, mas as chamadas retornam 402 paid_plan_required até a primeira compra (planos a partir de {{subPrice}} por mês).",
    output:
      "A saída é limitada a {{maxTokens}} tokens por requisição. Saldo baixo reduz esse limite ainda mais: a API só gera o que os seus créditos conseguem pagar.",
  },
  mistakes: {
    title: "Erros comuns na API e como corrigir",
    intro: "Leia o código de erro primeiro. Ele diz qual etapa falhou.",
    colSymptom: "Você vê",
    colCause: "Causa",
    colFix: "Correção",
    modelName: {
      symptom: "404 model_not_found",
      cause:
        "O nome de modelo da própria DeepSeek (deepseek-flash), ou um ID copiado da documentação de outro provedor.",
      fix: "Use um ID da tabela acima, ou liste os seus com GET /v1/models.",
    },
    baseUrl: {
      symptom: "401 vindo de api.deepseek.com, ou uma página 404",
      cause:
        "A base URL ainda aponta para a DeepSeek, ou falta o caminho /api/<locale>/v1.",
      fix: "Defina base_url exatamente como {{baseUrl}}.",
    },
    auth: {
      symptom: "401 missing_api_key ou invalid_api_key",
      cause:
        "Sem cabeçalho Authorization, um erro de digitação ou uma chave que não começa com {{keyPrefix}}.",
      fix: "Envie Authorization: Bearer seguido da sua chave.",
    },
    paid: {
      symptom: "402 paid_plan_required",
      cause: "A conta só tem créditos grátis ou de bônus.",
      fix: "Assine qualquer plano, a partir de {{subPrice}} por mês.",
    },
    consent: {
      symptom: "403 uncensored_consent_required",
      cause: "Falta a confirmação de maioridade (18+).",
      fix: "Confirme uma vez na página de chaves de API. Nada foi cobrado.",
    },
    credits: {
      symptom: "402 insufficient_credits",
      cause:
        "O saldo não cobre a entrada mais uma resposta mínima, ou o limite de gasto da chave acabou.",
      fix: "Recarregue, ou aumente o limite da chave.",
    },
    history: {
      symptom: "O modelo esquece o último turno",
      cause: "A API não guarda estado. Nada fica salvo entre as chamadas.",
      fix: "Envie o histórico completo de mensagens em cada requisição.",
    },
    cutoff: {
      symptom: "A resposta para no meio da frase",
      cause:
        "max_tokens atingido, o limite de {{maxTokens}} tokens ou o limite do saldo.",
      fix: "Aumente max_tokens dentro do limite, ou recarregue.",
    },
    stock: {
      symptom: "Funciona, mas o modelo continua desconversando",
      cause: "Você chamou {{stockId}}, o DeepSeek original.",
      fix: "Troque para um ID sem censura da tabela.",
    },
  },
  limits: {
    title: "Limites, sem rodeios",
    intro: "O que as versões sem censura não mudam.",
    refusals:
      "Menos recusas, não zero. Um modelo abliterated ainda pode recusar ou errar fatos. Teste com os seus prompts reais.",
    upstream:
      "O seu prompt passa por nós até o provedor upstream que serve o modelo, sob os termos desse provedor. A API não grava conversas, só o registro de cobrança.",
    knowledge:
      "Mesmo conhecimento do DeepSeek V4.1 Flash original. Tirar as recusas não acrescenta fatos.",
    consent: "A etapa de 18+ vale por conta, não por chave.",
    callout:
      "Sem censura quer dizer que o modelo responde. O que você constrói com ele continua dentro dos nossos termos de uso: nada ilegal, nada feito para prejudicar pessoas reais.",
  },
  faq: {
    title: "Perguntas frequentes",
    official: {
      q: "A própria DeepSeek oferece uma API sem censura?",
      a: "Não. A API da DeepSeek serve o modelo original com o nome deepseek-flash. As versões sem censura são edições dos pesos abertos da DeepSeek feitas por terceiros e servidas por outros provedores, como o {{appName}}.",
    },
    id: {
      q: "Qual é o ID exato do modelo DeepSeek V4.1 Flash sem censura?",
      a: "{{modelId}}. A lista completa está na tabela acima, e GET /v1/models retorna todos os IDs que a sua chave pode chamar.",
    },
    free: {
      q: "Existe uma API gratuita do DeepSeek sem censura?",
      a: "Aqui, não. Créditos grátis funcionam no app de chat, nunca na API. Qualquer plano, a partir de {{subPrice}} por mês, libera as chaves de API.",
    },
    anthropic: {
      q: "Posso usar o SDK da Anthropic ou o Claude Code?",
      a: "Sim. Defina a base URL como {{anthropicBaseUrl}} e use a mesma chave e o mesmo ID de modelo. A requisição vai para /v1/messages.",
    },
    which: {
      q: "Qual versão do DeepSeek sem censura devo usar?",
      a: "Comece com o {{modelName}}: tem mais rotas upstream e chamadas de ferramentas. A versão CSF é só texto. Rode as duas com os seus próprios prompts e deixe o ID na configuração.",
    },
    refuse: {
      q: "A API do DeepSeek sem censura nunca recusa?",
      a: "Recusa bem menos, mas não nunca. A abliteração remove o reflexo de recusa aprendido no treino, não os erros do modelo. Teste com os seus prompts reais.",
    },
    apiLink: "API de LLM sem censura: todos os modelos, planos e provedores",
    deepseekLink: "DeepSeek sem censura: o que realmente tira as recusas",
    abliteratedLink: "Modelos abliterados vs sem censura, explicado",
    codingToolsLink: "Use a API em ferramentas de programação",
  },
  sources: {
    title: "Fontes",
    intro:
      "Fatos externos desta página, lidos em {{date}}. IDs de modelo, preços, limites e códigos de erro vêm da nossa própria configuração.",
    deepseekPricing:
      "Documentação da API da DeepSeek: base URL https://api.deepseek.com, nome do modelo deepseek-flash (DeepSeek-V4.1-Flash-1017).",
    openaiSdk:
      "SDK Python da OpenAI: configuração do cliente com base_url e api_key.",
    csfCard:
      "Model card da versão CSF: base DeepSeek-V4.1-Flash-1017, abliteração biprojetada com preservação de norma, nenhum fine-tune.",
    veniceModels:
      "Lista de modelos de texto da Venice: o ID da própria Venice para o seu DeepSeek V4.1 Flash Uncensored, diferente do nosso.",
    own: "O nosso lado: o registro de modelos, o bloqueio do /v1 e os códigos de erro, lidos ao vivo quando esta página é gerada.",
  },
  cta: {
    title: "Teste no chat primeiro. Depois integre.",
    subtitle:
      "O mesmo {{modelName}} roda no app de chat. Teste os seus prompts lá e depois copie {{modelId}} para o seu código.",
    chat: "Conversar com o DeepSeek sem censura",
    docs: "Ler a documentação da API",
  },
};
