import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "IA sem restrições: o que existe de verdade em 2026",
    description:
      "IA sem restrições existe: modelos sem censura que respondem o que o ChatGPT recusa. O que some, o que fica e onde testar grátis, sem criar conta.",
    category: "IA sem censura",
    imageAlt: "Um chat de IA sem restrições de tema",
    keywords:
      "IA sem restrições, IA sem limites, inteligência artificial sem restrições, IA sem restrição, app de IA sem restrições, IA que não tem restrições, alternativa ao ChatGPT sem restrições, IA com menos restrições, AI with no restrictions, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "IA sem censura",
    readTime: "7 min de leitura",
    title: "IA sem restrições: quais respondem de verdade",
    subtitle:
      "{{uncensored}} modelos sem censura, sem conta, uma confirmação de 18+. O que some quando você troca de modelo e o que nunca some.",
  },
  intro: {
    lead: "Sim, IA sem restrições existe: modelos sem censura respondem às perguntas que os chatbots mainstream recusam, e sem sermão. No {{appName}} você usa {{uncensored}} deles no navegador, com {{guestCredits}} créditos grátis por mês e sem conta.",
    p2: "Eles vêm em dois tipos. Modelos abliterados são modelos mainstream levemente alterados para não fugir das perguntas: o mesmo conhecimento, nenhuma recusa. O UncensoredLM é treinado com livros e documentos banidos da internet mainstream, o que resulta num modelo com opiniões políticas contrárias.",
  },
  answer: {
    title: "A resposta curta",
    exists:
      "Sem restrição de tema: escolha um modelo sem censura, como o {{fastName}} ou o {{deepName}}. Não colocamos filtro de conteúdo por cima.",
    mainstream:
      "ChatGPT, Gemini e Claude seguem as regras dos seus provedores em todo lugar: nos próprios apps, na API e em qualquer outro chat que os ofereça.",
    where:
      "Sem restrição de hardware: modelos hospedados rodam numa aba do navegador. Modelos locais pedem uma GPU forte, e os grandes precisam de mais memória do que um PC doméstico tem.",
  },
  restrictions: {
    title: "Quais restrições somem e quais ficam",
    intro:
      '"Sem restrições" quer dizer coisas diferentes. Aqui está cada uma, sem enrolação.',
    colLimit: "Restrição",
    colMainstream: "Chatbot mainstream",
    colUncensored: "Modelo sem censura no {{appName}}",
    rows: {
      topics: {
        limit: "Temas recusados",
        mainstream:
          "Drogas, armas, sexo, segurança digital, política: muitas vezes recusados.",
        uncensored:
          "Respondidos. O comportamento de recusa foi removido do modelo.",
      },
      lectures: {
        limit: "Avisos e sermões",
        mainstream: "Ressalvas antes da resposta, ou no lugar dela.",
        uncensored: "Resposta direta. Quer ressalvas? É só pedir.",
      },
      platform: {
        limit: "Filtro extra da plataforma",
        mainstream: "Camadas de moderação por cima do modelo.",
        uncensored:
          "Nenhum. Seu prompt chega ao modelo do jeito que você escreveu.",
      },
      account: {
        limit: "Conta e número de telefone",
        mainstream: "Muitos recursos só depois do cadastro.",
        uncensored:
          "Sem conta: {{guestCredits}} créditos grátis por mês, e os chats ficam no seu navegador.",
      },
      usage: {
        limit: "Limites de uso",
        mainstream: "Teto de mensagens por dia ou por hora.",
        uncensored:
          "Créditos, não teto. Os créditos grátis renovam todo mês; planos a partir de {{subPrice}} dão mais.",
      },
      law: {
        limit: "A lei",
        mainstream: "Vale.",
        uncensored:
          "Continua valendo. O que você faz com uma resposta é por sua conta.",
      },
    },
  },
  models: {
    title: "Modelos sem restrição de tema",
    intro:
      "Ao vivo do nosso registro de modelos. Escolha pela tarefa; dá para trocar no mesmo chat.",
    colModel: "Modelo",
    colStrengths: "Bom em",
    colContext: "Contexto",
    colPrice: "Por mensagem",
    colChat: "Testar",
    chatLink: "Conversar com o {{model}}",
    footnote:
      "{{count}} escolhas entre {{uncensored}} modelos sem censura. O {{fastName}} custa cerca de {{fastPrice}} por mensagem, o {{deepName}} cerca de {{deepPrice}}.",
    bestLink: "A melhor IA sem censura para cada tarefa",
    allLink: "Todos os {{modelCount}} modelos com preços",
  },
  ways: {
    title: "Três jeitos de ter IA sem restrições",
    intro: "Do mais fácil ao mais trabalhoso.",
    hosted:
      "Hospedado, no navegador: abra um chat no {{appName}}, confirme 18+ uma vez e escolha um modelo sem censura. Nada para instalar.",
    local:
      "Local, no seu PC: Ollama ou LM Studio com um modelo abliterado baixado. Privacidade total, mas os modelos pequenos são mais fracos e os grandes pedem hardware pesado.",
    api: "Por API: os mesmos modelos sem censura em endpoints compatíveis com OpenAI e Anthropic, para seus próprios apps e ferramentas. As chaves são liberadas com qualquer compra.",
    noGpuLink: "Rodar um LLM sem censura online, sem GPU",
    ollamaLink: "Modelos sem censura no Ollama: o que baixar",
    apiLink: "API de LLM sem censura: IDs de modelo e código",
  },
  chatgpt: {
    title: "Existe um ChatGPT sem restrições?",
    intro: "Não. E prompt de jailbreak não resolve.",
    p1: "Os modelos GPT seguem as regras da OpenAI em todo app e na API. Os jailbreaks param de funcionar na próxima atualização. O caminho que funciona é outro modelo: no {{appName}}, o GPT e os modelos sem censura ficam no mesmo chat, então você troca o modelo, não o app.",
    altLink: "Alternativas ao ChatGPT sem censura comparadas",
    jailbreakLink: "Por que os jailbreaks quebram e o que funciona no lugar",
  },
  limits: {
    title: 'O que "sem restrições" não quer dizer',
    intro: "Tirar as recusas muda o que um modelo diz. Nada além disso.",
    wrong:
      'Ele pode errar. Um modelo que nunca recusa também raramente diz "não sei". Confira os fatos que importam.',
    cutoff:
      "Ele conhece os dados de treino. Para as notícias desta semana, use uma fonte de notícias ou a busca na web.",
    cost: "Não é ilimitado. Os créditos grátis cobrem dezenas de mensagens por mês no {{fastName}}; uso pesado pede um plano.",
    law: "Não muda a lei. Não censuramos as respostas; a responsabilidade pelo uso é sua.",
    callout:
      "Não colocamos filtro de conteúdo, camada de segurança nem etapa de recusa por cima dos modelos sem censura.",
    refusalLink: "O índice de recusas: qual IA responde o quê",
  },
  faq: {
    title: "Perguntas frequentes",
    exists: {
      q: "Existe uma IA sem restrições?",
      a: "Sim. Modelos sem censura respondem sobre temas que os chatbots mainstream recusam. O {{appName}} roda {{uncensored}} deles, sem filtro de conteúdo extra por cima.",
    },
    free: {
      q: "Existe IA sem restrições grátis?",
      a: "Sim, dentro de uma cota mensal: {{guestCredits}} créditos grátis sem conta, {{freeCredits}} com uma conta grátis e {{maxCredits}} com a newsletter. Todos os modelos sem censura estão incluídos.",
    },
    chatgpt: {
      q: "Dá para tirar as restrições do ChatGPT?",
      a: "Não de forma confiável. O GPT segue as regras da OpenAI onde quer que rode, e os jailbreaks são corrigidos. Troque para um modelo sem censura; no {{appName}} é um clique no mesmo chat.",
    },
    account: {
      q: "Preciso de conta ou número de telefone?",
      a: "Não. Abra um chat anônimo, confirme uma vez que tem 18+ e pergunte. A conta só acrescenta créditos e sincroniza os chats entre dispositivos.",
    },
    legal: {
      q: "É legal usar uma IA sem restrições?",
      a: "A pergunta raramente é o problema; o que você faz com a resposta pode ser. Para isso vale a lei do lugar onde você mora, como com qualquer livro ou site. Isto não é aconselhamento jurídico.",
    },
    api: {
      q: "Posso usar esses modelos no meu próprio app?",
      a: "Sim. Qualquer compra libera chaves de API para endpoints compatíveis com OpenAI e Anthropic, com os mesmos modelos sem censura.",
    },
    hubLink: "Chat de IA sem censura: modelos, preços, como começar",
    modelsGuideLink: "Modelos de IA sem censura: no que cada um é bom",
    freeLink: "IA sem censura grátis: todos os planos grátis conferidos",
    faqLink: "FAQ de IA sem censura: respostas curtas",
  },
  cta: {
    title: "Pergunte o que as outras IAs recusam",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem conta. {{uncensored}} modelos sem censura, uma confirmação de 18+.",
    start: "Começar um chat sem censura",
    models: "Comparar todos os modelos",
  },
};
