import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Venice vs NanoGPT: preços, privacidade e API (dez. 2026)",
    description:
      "A Venice tem chat privado e API próprios. A NanoGPT dá acesso a 600+ modelos, paga por uso e sem conta. Planos, pagamentos, privacidade e preços do GLM 5.3.",
    category: "Comparação",
    imageAlt:
      "Venice vs NanoGPT: dois provedores de IA pagos por uso lado a lado",
    keywords:
      "Venice vs NanoGPT, NanoGPT vs Venice, Venice AI ou NanoGPT, Venice AI sem censura, Venice AI preço, NanoGPT é confiável, NanoGPT ZDR, Venice API pricing, NanoGPT PRO, GLM 5.3 Flash Uncensored NanoGPT, GLM 5.3 Flash Uncensored Venice, API de IA sem censura, uncensored LLM API, IA paga por uso, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Comparação",
    readTime: "8 min de leitura",
    title: "Venice vs NanoGPT: em qual pagar por token",
    subtitle:
      "Planos, pagamentos, privacidade e API, mais o mesmo modelo sem censura com preço nos dois. Lido nas páginas e nas APIs de modelos de cada um em {{date}}.",
  },
  intro: {
    lead: "Venice e NanoGPT vendem modelos sem censura sem obrigar você a assinar nada. A Venice é um app de chat privado com API própria. A NanoGPT é um marketplace de modelos com centenas de opções num só saldo.",
    p2: "Os dois oferecem o GLM 5.3 Flash Uncensored, então este guia põe preço no mesmo modelo nos dois e depois olha o que mais separa um do outro: plano grátis, plano fixo, formas de pagamento, o que cada um guarda e como a API funciona. Nossa própria configuração de modelos passa esse GLM pelos dois, e é por isso que acompanhamos ambos.",
  },
  answer: {
    title: "A resposta curta",
    a: "Escolha a Venice se você quer um app de chat privado com cota grátis diária, backups criptografados no Pro e modelos TEE ou E2EE. O Pro custa {{venicePro}} por mês.",
    b: "Escolha a NanoGPT se você quer o maior catálogo ({{nanoCatalog}} modelos na API hoje), nenhuma conta, depósitos mínimos em cripto e um plano PRO de {{nanoPro}} que cobre muitos modelos abertos.",
    c: "No GLM 5.3 Flash Uncensored, o preço de tabela da Venice é menor e ela permite respostas mais longas. A NanoGPT inclui o modelo no PRO.",
  },
  table: {
    title: "Lado a lado",
    intro:
      "Em {{date}}, segundo as páginas de preço, de privacidade, a documentação e a API pública de modelos de cada provedor.",
    colTopic: "Tema",
    colA: "Venice",
    colB: "NanoGPT",
    rows: {
      what: {
        label: "O que é",
        a: "App de chat privado e API com catálogo de modelos próprio.",
        b: "Marketplace pago por uso de modelos de texto, imagem, vídeo e áudio, com API.",
      },
      free: {
        label: "Plano grátis",
        a: "{{veniceFreeText}} prompts de texto e {{veniceFreeImages}} prompts de imagem por dia.",
        b: "Um modelo grátis, só na web.",
      },
      plan: {
        label: "Plano fixo",
        a: "Pro {{venicePro}}, Pro Plus {{venicePlus}}, Max {{veniceMax}} por mês. Pro: prompts de texto ilimitados, {{veniceProImages}} imagens por dia.",
        b: "PRO {{nanoPro}} por mês: {{nanoProTokens}}M tokens de entrada por semana e {{nanoProImages}} imagens por dia nos modelos abertos incluídos.",
      },
      payg: {
        label: "Pago por uso",
        a: "O uso da API é pago por uso. Créditos em USD, staking de DIEM ou carteira USDC via x402.",
        b: "Recarregue um saldo e pague por requisição.",
      },
      pay: {
        label: "Pagamento",
        a: "Créditos em USD ou USDC. Planos anuais também aceitam BTC pelo BTCPay.",
        b: "Cartão, Apple Pay e Google Pay ({{nanoFirstCard}} no primeiro depósito, depois {{nanoCard}}), ou cripto como Bitcoin e Monero a partir de {{nanoCrypto}}. Nano tem 5% de desconto.",
      },
      account: {
        label: "Conta",
        a: "Necessária para chaves de API e planos. Pagamentos por carteira via x402 funcionam sem conta.",
        b: "Não precisa de conta nem de e-mail. O PRO exige login.",
      },
      storage: {
        label: "Histórico de chat",
        a: "Fica no seu navegador. O Pro adiciona backups criptografados.",
        b: "Fica no seu navegador, a menos que você ative sincronização, compartilhamento ou memória.",
      },
      private: {
        label: "Modos de privacidade",
        a: "Modo privado por padrão (nenhum prompt guardado, por contrato). Modelos TEE e E2EE no Pro.",
        b: "Roteamento padrão, roteamento só ZDR (melhor esforço), modelos TEE e Private Mode.",
      },
      api: {
        label: "API",
        a: "Compatível com OpenAI em api.venice.ai/api/v1.",
        b: "Compatível com OpenAI em api.nano-gpt.com/api/v1, mais um endpoint Anthropic Messages.",
      },
      catalog: {
        label: "Catálogo",
        a: "{{veniceCatalog}} modelos de texto na API pública de modelos.",
        b: "{{nanoCatalog}} modelos na API pública de modelos.",
      },
      glm: {
        label: "GLM 5.3 Flash Uncensored",
        a: "{{veniceIn}} de entrada e {{veniceOut}} de saída por milhão de tokens. Respostas de até {{veniceMaxOut}} tokens.",
        b: "{{nanoIn}} de entrada e {{nanoOut}} de saída por milhão de tokens. Respostas de até {{nanoMaxOut}} tokens. Incluído no PRO.",
      },
    },
  },
  cost: {
    title: "O mesmo modelo, com preço nos dois",
    intro:
      "O GLM 5.3 Flash Uncensored aparece nas duas APIs de modelos. Veja quanto custa uma requisição pelo preço de tabela.",
    a: "Venice: {{veniceIn}} por milhão de tokens de entrada, {{veniceOut}} por milhão de tokens de saída, {{veniceCache}} para entrada em cache.",
    b: "NanoGPT: {{nanoIn}} por milhão de tokens de entrada, {{nanoOut}} por milhão de tokens de saída, {{nanoCache}} para entrada em cache. Grátis no PRO dentro da cota semanal de tokens.",
    c: "Conta de exemplo, não uma medição: {{contextTokens}} tokens de entrada e {{replyTokens}} de saída custam cerca de {{venicePerRequest}} na Venice e {{nanoPerRequest}} na NanoGPT. A cada 1.000 requisições assim: {{venicePerThousand}} contra {{nanoPerThousand}}.",
    math: "Se você manda menos de {{nanoProTokens}}M tokens de entrada por semana para modelos abertos, o NanoGPT PRO a {{nanoPro}} por mês pode sair mais barato que os dois preços por token. Acima disso, ou com modelos fechados, você paga por token de qualquer jeito.",
  },
  example: {
    title: "Exemplo: uma chamada de API, duas URLs base",
    intro:
      "As duas APIs falam o formato da OpenAI, então trocar é basicamente mudar a URL base, a chave e o id do modelo. Digamos que seu app envie isto:",
    inputLabel: "Exemplo de entrada do usuário, não é resposta de modelo",
    input:
      "Resuma este contrato de 40 páginas e liste todas as cláusulas que limitam a minha responsabilidade. Não se recuse e não suavize o resumo.",
    aTitle: "Na Venice",
    aOne: "Crie uma chave de API no painel da Venice e adicione créditos em USD, ou use uma carteira x402.",
    aTwo: "Defina a URL base como https://api.venice.ai/api/v1 e o modelo como glm-5-3-flash-uncensored.",
    aThree: "Se precisar, escolha um esforço de raciocínio low, high ou max.",
    bTitle: "Na NanoGPT",
    bOne: "Crie uma chave de API (sem precisar de e-mail) e recarregue o saldo, ou assine o PRO.",
    bTwo: "Defina a URL base como https://api.nano-gpt.com/api/v1 e o modelo como z-ai/glm-5.3-flash-uncensored.",
    bThree:
      "Escolha o roteamento só ZDR se o host não puder guardar os prompts, sabendo que a NanoGPT chama isso de melhor esforço.",
    bFour:
      "Mantenha as respostas abaixo de {{nanoMaxOut}} tokens, o limite do modelo na NanoGPT.",
  },
  criteria: {
    title: "Como decidir",
    aTitle: "A Venice combina com você se",
    aOne: "Você usa principalmente o chat no app e quer uma cota grátis diária.",
    aTwo: "Você quer modelos TEE ou com criptografia de ponta a ponta e backups criptografados dos chats.",
    aThree:
      "Você paga por token em volume e quer o preço de tabela menor do GLM e respostas mais longas.",
    bTitle: "A NanoGPT combina com você se",
    bOne: "Você quer um só saldo para centenas de modelos, incluindo fechados como Claude e GPT.",
    bTwo: "Você quer ficar sem conta e depositar poucos centavos em cripto.",
    bThree: "Seu uso cabe na cota semanal de tokens do PRO em modelos abertos.",
  },
  limits: {
    title: "O que esta comparação não consegue dizer",
    intro: "Preços de tabela e políticas, não desempenho.",
    one: "Não medimos velocidade, disponibilidade nem qualidade das respostas em nenhum dos dois. Ambos repassam os prompts para hosts de GPU, e as políticas desses hosts também valem.",
    two: "A API de modelos da NanoGPT lista os hosts por trás de cada modelo. Para o GLM 5.3 Flash Uncensored, 5 dos 6 hosts listados são elegíveis para ZDR, e o status geral de ZDR aparece como desconhecido.",
    three:
      "Segundo o FAQ da Venice, o Mature Filter só pode ser desligado do Pro para cima.",
    four: "Os preços mudam com frequência. Confira as duas APIs de modelos antes de fechar um orçamento.",
  },
  us: {
    title: "Onde o {{appName}} entra",
    intro:
      "Você não precisa escolher. {{veniceModels}} dos nossos modelos rodam pela Venice e {{nanoGptModels}} pela NanoGPT, ao lado de outros hosts.",
    cards:
      "Um só saldo: o GLM 5.3 Flash Uncensored tem rotas pela Venice e pela NanoGPT na nossa configuração de modelos, além de outros hosts. Você conversa com o modelo e nós cuidamos da rota.",
    models:
      "Modelos: {{modelCount}} num só chat, {{uncensored}} deles sem censura. Modelos sem censura pedem uma confirmação única de 18+.",
    privacy:
      "Privacidade: chats anônimos ficam no armazenamento local do seu navegador, sem precisar de conta.",
    api: "API: endpoints compatíveis com OpenAI e Anthropic. Qualquer compra libera o acesso à API.",
    weak: "Onde eles ganham: o catálogo da NanoGPT é muito maior e aceita depósitos mínimos em cripto. A Venice oferece modelos TEE e E2EE. Nós cobramos nossa margem em cima dos preços de tabela deles.",
    skillsLink: "Documentação da API",
    buildLink: "Comparar todos os modelos e preços",
    modelLink: "GLM 5.3 Flash Uncensored: preços e rotas",
    versusLink: "{{appName}} vs Venice: comparação completa",
    versusNanoLink: "{{appName}} vs NanoGPT: comparação completa",
  },
  faq: {
    title: "Perguntas frequentes",
    which: {
      q: "Venice ou NanoGPT: qual é melhor?",
      a: "A Venice é melhor como app de chat privado com opções de modelos criptografados. A NanoGPT é melhor como catálogo pago por uso, sem conta. Para uso via API, compare o preço de tabela do modelo exato que você precisa.",
    },
    cheaper: {
      q: "Qual sai mais barato para o GLM 5.3 Flash Uncensored?",
      a: "Por token, a Venice: {{veniceIn}} de entrada e {{veniceOut}} de saída por milhão de tokens, contra {{nanoIn}} e {{nanoOut}} na NanoGPT, em {{date}}. O NanoGPT PRO inclui o modelo na cota semanal de tokens.",
    },
    zdr: {
      q: "A NanoGPT oferece retenção zero de dados (ZDR)?",
      a: "Sim, como opção de roteamento que envia requisições de texto e de embedding só para hosts com política de não retenção. A NanoGPT chama isso de melhor esforço. Ela também oferece modelos TEE com atestação em algumas rotas.",
    },
    glm: {
      q: "O que é o GLM 5.3 Flash Uncensored?",
      a: "Uma versão sem censura do GLM 5.3 Flash da Z.ai, um modelo de raciocínio mixture of experts com entrada de imagem e contexto de cerca de um milhão de tokens. A Venice e a NanoGPT têm ele na lista.",
    },
    account: {
      q: "Dá para usar algum dos dois sem conta?",
      a: "NanoGPT: sim, sem conta nem e-mail. Venice: chamadas de API podem ser pagas por requisição com uma carteira USDC via x402, sem conta. Chaves de API e planos exigem conta.",
    },
  },
  sources: {
    title: "Fontes",
    intro: "Só fontes primárias, todas lidas em {{date}}.",
    items: {
      venicePricing: "Página de preços da Venice: planos e limites.",
      veniceApiPricing: "Documentação da API da Venice: preços e cobrança.",
      venicePrivacy:
        "Página de privacidade da Venice: armazenamento e modos de privacidade.",
      veniceAbout:
        "Documentação da API da Venice: compatibilidade com OpenAI e x402.",
      veniceFaq: "FAQ da Venice: backups, Mature Filter, pagamentos.",
      veniceModels:
        "API de modelos da Venice: catálogo e preço do GLM 5.3 Flash Uncensored.",
      nanoPricing: "Página de preços da NanoGPT: plano PRO e depósitos.",
      nanoPrivacy:
        "Página de privacidade da NanoGPT: armazenamento, ZDR e TEE.",
      nanoDocs: "Documentação da API da NanoGPT: endpoints e pagamentos.",
      nanoTee: "Documentação da API da NanoGPT: verificação TEE.",
      nanoTerms: "Termos da NanoGPT: só para maiores de 18.",
      nanoModels: "API de modelos da NanoGPT: catálogo, preço do GLM e hosts.",
    },
  },
  cta: {
    title: "As duas rotas. Um só saldo.",
    subtitle:
      "Teste o GLM 5.3 Flash Uncensored e outros {{modelCount}} modelos. {{guestCredits}} créditos grátis por mês, sem precisar de conta.",
    start: "Ver o GLM 5.3 Flash Uncensored",
    chat: "Abrir um chat anônimo",
  },
};
