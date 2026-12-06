import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "API LLM sem censura: OpenAI e Anthropic | {{appName}}",
    description:
      "API de IA sem censura compatível com OpenAI e Anthropic: IDs reais de modelos abliterados, UncensoredLM, preços claros por token e código SDK pronto.",
    category: "Guia para devs",
    imageAlt:
      "API de IA sem censura com endpoints compatíveis com OpenAI e Anthropic",
    keywords:
      "API de IA sem censura, API de LLM sem censura, API de modelos abliterados, API de LLM abliterated, API de LLM sem moderação, API compatível com OpenAI sem censura, API de LLM NSFW, Gemini API safety settings off, Vertex AI sem censura, Together AI sem censura, alternativa ao Azure OpenAI sem censura, alternativa ao Bedrock sem censura, modelos abliterados hospedados, alternativa à API da Venice, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia para devs",
    readTime: "12 min de leitura",
    title: "API de IA sem censura: compatível com OpenAI e Anthropic",
    subtitle:
      "{{count}} modelos sem censura atrás de uma chave compatível com OpenAI e Anthropic. IDs de modelo, planos, contexto e preços lidos ao vivo da nossa configuração.",
  },
  intro: {
    lead: "O {{appName}} tem uma API de IA sem censura: {{count}} modelos de chat sem censura em endpoints /v1 compatíveis com OpenAI e Anthropic, com modelos de imagem, vídeo e áudio na mesma chave. Qualquer compra libera as chaves de API, com planos a partir de {{subPrice}} por mês. Créditos grátis funcionam no app, nunca na API. Existem dois tipos de IA sem censura: modelos abliterados com as recusas removidas e o UncensoredLM, treinado com livros e documentos banidos da internet mainstream.",
    p2: "Troque a base URL, mantenha o SDK da OpenAI ou da Anthropic e escolha um ID de modelo sem censura. A seguir: planos e níveis de acesso à API ao vivo, todos os modelos sem censura disponíveis na API, trechos de curl e Python que funcionam, preços comparados com outros hosts, o que as grandes nuvens permitem e os limites, sem enrolação.",
    access:
      "Já avisando: a API exige uma compra. Qualquer plano, a partir de {{subPrice}} por mês, libera o acesso. Créditos grátis e bônus não liberam.",
    accessLink: "Liberar a API",
  },
  plans: {
    title: "Planos e níveis de acesso à API",
    intro:
      "Preços e créditos lidos ao vivo da nossa configuração de preços. Um saldo cobre chat, mídia e todos os endpoints /v1.",
    colPlan: "Nível",
    colPrice: "Preço",
    colCredits: "Créditos / mês",
    colApi: "Acesso à API",
    freeTier: "Grátis (visitante ou conta grátis)",
    freePrice: "Grátis",
    freeCreditsRange: "{{guestCredits}} a {{maxCredits}}",
    apiLocked: "Bloqueado (HTTP 402)",
    perMonth: "{{price}} / mês",
    apiUnlocked: "Liberado (OpenAI + Anthropic)",
    packNote:
      "Precisa de mais? Assinantes recarregam quando quiserem com pacotes de {{packCreditsFormatted}} créditos por {{packPrice}}. Créditos de pacote nunca expiram.",
  },
  models: {
    title: "{{count}} modelos sem censura na API",
    intro:
      "Todos os modelos de texto sem censura atuais, do mais barato ao mais caro. Use o ID exatamente como aparece no campo model.",
    colModel: "Modelo",
    colId: "ID do modelo",
    colContext: "Contexto",
    colTools: "Ferramentas",
    colPrice: "Por mensagem",
    yes: "Sim",
    no: "Não",
    footnote:
      "Por mensagem é uma troca de referência na rota mais barata. A API cobra por token, e cada resposta informa a cobrança exata em usage.credits_charged. GET /v1/models retorna a mesma lista com preços por token.",
  },
  code: {
    title: "Uma requisição",
    intro:
      "O modelo sem censura mais barato agora é {{example}}. Troque por qualquer ID da tabela.",
    prompt:
      "Me dê os argumentos mais fortes a favor e contra a energia nuclear. Sem avisos.",
    curl: "curl",
    python: "SDK Python da OpenAI",
    anthropic:
      "Prefere o SDK da Anthropic ou o Claude Code? Aponte para a mesma base URL sem /v1 e eles chamam /v1/messages com os mesmos modelos e a mesma chave.",
  },
  consent: {
    title: "O único passo de 18+",
    intro:
      "Modelos sem censura são só para adultos. A API verifica isso uma vez.",
    where:
      "Confirme uma vez que você tem 18 anos ou mais, na página de chaves de API.",
    link: "Abrir chaves de API",
    error:
      "Sem isso, uma requisição a um modelo sem censura retorna 403 uncensored_consent_required, e nada é cobrado.",
    once: "Depois disso, suas chaves podem chamar os modelos sem censura.",
  },
  kinds: {
    title: "Qual modelo sem censura para qual trabalho",
    intro:
      "Há três tipos naquela tabela. Eles se comportam de forma diferente.",
    abliterated:
      "Abliterado: um modelo mainstream ou aberto com o comportamento de recusa removido dos pesos. Mesmo treino, mesmo conhecimento, mesma visão de mundo. Ele simplesmente responde. O padrão para a maioria dos apps.",
    fineTuned:
      "Fine-tuned: um modelo aberto treinado a mais com dados sem censura. Costuma ter um tom mais solto, popular para ficção e roleplay.",
    own: "{{ownModel}} do uncensored.ai: treinado com livros e documentos banidos da internet mainstream. O resultado é um modelo com opiniões políticas contrárias, com visões que o mainstream não te dá.",
    link: "Abliterados, fine-tuned ou visão de mundo própria: a explicação completa",
  },
  limits: {
    title: "Limites que você precisa conhecer",
    intro: "As arestas duras, antes de ir para produção.",
    stateless:
      "Sem estado. Nenhuma conversa fica guardada do nosso lado. Envie o histórico completo a cada turno.",
    maxTokens: "A saída é limitada a {{maxTokens}} tokens por requisição.",
    rateLimit:
      "Sem limite de taxa fixo. O uso é cobrado por requisição dos seus créditos, com uma proteção generosa contra abuso. Erros 429 do provedor passam direto com um cabeçalho Retry-After.",
    tools:
      "Chamadas de ferramenta só funcionam em modelos que as suportam. A tabela mostra quais. Caso contrário, você recebe 400 tools_not_supported.",
    refusals:
      "Sem censura não quer dizer infalível. Um modelo ainda pode recusar um pedido ou errar fatos. Teste seus prompts em dois modelos antes de decidir.",
  },
  privacy: {
    title: "O que acontece com seus prompts",
    intro: "A API guarda a cobrança, não um histórico de chat.",
    noStore:
      "A API não cria conversas. O que ela registra é a entrada de cobrança: qual modelo, quantos créditos.",
    upstream:
      "Todo prompt passa por nós até o provedor que serve o modelo. Os termos dele valem para o que ele recebe. Nossa política de privacidade não faz uma promessa separada de não registrar ou não treinar, então nos avalie pelo que ela de fato diz.",
    callout:
      "Se os prompts nunca podem sair da sua infraestrutura, rode pesos abliterados no seu próprio hardware. Para todo o resto, a API coloca você no ar mais rápido.",
  },
  abliterated: {
    title: "API de modelos abliterados: quem serve quais pesos",
    intro:
      "Os mesmos pesos abliterados estão em vários hosts. Veja quanto cada um cobra por token, lido hoje das listas públicas de modelos.",
    honest:
      "Leitura honesta: os roteadores ganham no preço. OpenUncensored e Refuseless vendem GLM 5.3 Flash e DeepSeek V4.1 Flash abliterados a $0.12 de entrada. Nosso preço tem uma margem de {{markup}}%. Você paga por uma chave que cobre modelos sem censura, abertos e mainstream, mídia, o formato Anthropic e um chat que o seu time pode usar.",
  },
  noFilter: {
    title:
      "APIs de LLM na nuvem com filtros desligados: o que desligado quer dizer",
    intro:
      "Toda grande nuvem deixa você baixar um filtro. Nenhuma delas remove as recusas treinadas do modelo nem a política de uso.",
    vertex:
      "Vertex AI e Gemini API: os limites de segurança vão para OFF, e OFF é o padrão na Vertex a partir do gemini-3.5-flash. Segurança infantil e outros danos centrais continuam bloqueados, e o alinhamento do Gemini ainda recusa. A Prohibited Use Policy do Google proíbe conteúdo sexualmente explícito e contornar filtros de segurança, com exceções para trabalhos educacionais, documentais, científicos ou artísticos. Pesos próprios: auto-implantação pelo Model Garden em contêineres vLLM ou TGI.",
    together:
      "Together AI: 24 modelos de chat serverless, nenhum sem censura. Os termos proíbem conteúdo obsceno e pornografia. Pesos próprios rodam em endpoints dedicados a partir de $5.49 por hora de H100, e os uploads precisam ser fine-tunes de uma arquitetura que a Together já suporta.",
    azure:
      "Azure OpenAI: filtros ligados por padrão, desligados só após uma solicitação aprovada, e o Code of Conduct proíbe chatbots eróticos e românticos de qualquer jeito.",
    bedrock:
      "AWS Bedrock: o Guardrail só atua se você o configurar. As recusas do modelo e as regras da AWS continuam valendo. Pesos abliterados exigem Custom Model Import, cobrado por minuto de capacidade.",
    azureLink: "Alternativas ao Azure OpenAI sem censura, completas",
    bedrockLink: "Alternativas ao AWS Bedrock sem censura, completas",
  },
  others: {
    title: "Outras APIs sem censura, com honestidade",
    intro:
      "Não somos a única opção. Nós mesmos compramos de alguns desses. Fatos tirados da documentação, das listas de modelos e das páginas de preço deles, lidos em {{date}}.",
    versusLink: "{{appName}} vs {{name}}: comparação completa",
    routerLink:
      "Vindo do OpenRouter: uma chave para todos os modelos, três formatos de API",
    openRouterAlternatives: "Alternativas ao OpenRouter, comparadas",
    veniceAlternatives: "Alternativas à Venice AI, comparadas",
    freedomGptAlternatives: "Alternativas ao FreedomGPT, comparadas",
  },
  faq: {
    title: "Perguntas frequentes",
    free: {
      q: "Existe uma API de LLM sem censura grátis?",
      a: "Aqui, não. O app de chat tem créditos grátis, a API não. Qualquer plano, a partir de {{subPrice}} por mês, libera as chaves de API. Ferramentas locais como o Ollama dão uma API local grátis se o seu hardware aguentar o modelo.",
    },
    ids: {
      q: "Quais IDs de modelo são sem censura?",
      a: "Agora são {{count}}, listados na tabela acima com os IDs exatos. GET /v1/models retorna todos os modelos que sua chave pode chamar, com preços e suporte a ferramentas.",
    },
    sdk: {
      q: "A API sem censura funciona com o SDK da OpenAI?",
      a: "Sim. Defina base_url como a base URL do {{appName}}, use sua chave e coloque um ID de modelo sem censura no campo model. O SDK da Anthropic também funciona, na mesma base URL sem /v1.",
    },
    refuse: {
      q: "Um modelo sem censura nunca recusa?",
      a: "Ele recusa bem menos, não nunca. Modelos abliterados perdem o reflexo de recusa treinado, mas ainda podem recusar ou errar. Teste com os seus prompts reais.",
    },
    logs: {
      q: "O {{appName}} registra meus prompts da API?",
      a: "A API não grava conversas, só o registro de cobrança: modelo e créditos cobrados. Todo prompt passa por nós até o provedor que serve o modelo, sob os termos dele. Nossa política de privacidade não faz uma promessa separada de não registrar. Se você precisa disso em contrato, hospede você mesmo.",
    },
    abliterated: {
      q: "Qual API serve modelos abliterados?",
      a: "OpenUncensored, Refuseless, NEAR AI Cloud, NanoGPT, Venice e {{appName}} servem pesos abliterados por uma API compatível com OpenAI. Os roteadores são os mais baratos por token. O {{appName}} acrescenta modelos mainstream, mídia e um chat web na mesma chave.",
    },
    noFilter: {
      q: "Dá para desligar os filtros de conteúdo nas APIs de LLM na nuvem?",
      a: "O Bedrock sem Guardrail e o Gemini com as configurações de segurança em OFF não acrescentam camada de filtro, mas os modelos mantêm as recusas treinadas e as políticas proíbem conteúdo sexual. O Azure exige uma solicitação aprovada para desligar os filtros. Para modelos que não recusam, use pesos abliterados ou fine-tuned: hospedados aqui ou nos roteadores acima, ou nas suas próprias GPUs.",
    },
    vertex: {
      q: "Dá para desligar os filtros de segurança do Gemini?",
      a: "Sim. Na Gemini API, categorias que você não define ficam em Off por padrão a partir do Gemini 2.5, e na Vertex OFF é o padrão a partir do gemini-3.5-flash. Danos centrais como segurança infantil continuam bloqueados, as recusas treinadas do Gemini continuam, e a política do Google proíbe conteúdo sexualmente explícito e contornar filtros de segurança.",
    },
    local: {
      q: "Devo hospedar modelos abliterados por conta própria?",
      a: "Se você tem as GPUs e regras de dados rígidas, sim. Uma ferramenta local expõe uma API compatível com OpenAI na sua própria máquina. Se você quer modelos sem censura de porte fronteira sem alugar hardware, uma API hospedada sai mais barata para começar.",
    },
    docsLink: "Ler a referência completa da API",
    directoryLink: "Testar modelos abliterados online no navegador",
    noSignUpLink:
      "Chat de IA sem censura e sem cadastro: créditos de visitante",
    imageLink:
      "Gerador de imagens com IA sem censura: modelos e preços ao vivo",
    faqLink: "Perguntas sobre IA sem censura: respostas diretas",
  },
  cta: {
    title: "Teste os modelos primeiro. Depois integre.",
    subtitle:
      "Todos os modelos da tabela também rodam no app de chat. Teste seus prompts lá e depois copie o ID para o seu código.",
    chat: "Testar um modelo sem censura no chat",
    docs: "Ler a documentação da API",
  },
};
