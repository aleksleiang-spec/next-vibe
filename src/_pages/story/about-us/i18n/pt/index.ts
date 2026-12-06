import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "IA sem censura e código aberto: sobre o {{appName}}",
    category: "Sobre",
    description:
      "IA sem censura feita em aberto: veja quem está por trás do {{appName}}, como funcionam os filtros sob seu controle, o código no GitHub e nossa privacidade.",
    imageAlt: "Sobre o {{appName}}",
    keywords:
      "sobre o {{appName}}, IA sem censura, missão de IA, valores de IA",
    ogTitle: "IA sem censura e código aberto: sobre o {{appName}}",
    ogDescription:
      "Conheça o time do {{appName}}: chat de IA sem censura open source onde você escolhe o filtro.",
    twitterTitle: "IA sem censura e código aberto: sobre o {{appName}}",
    twitterDescription:
      "Chat de IA sem censura open source com filtro sob seu controle. Conheça o {{appName}}.",
  },
  hero: {
    eyebrow: "Sobre o {{appName}}",
    title: "IA que só responde a você.",
    subtitle:
      "{{modelCount}} modelos. {{skillCount}} skills. ~{{toolCount}} ferramentas. SSH, e-mail, automação de navegador, tarefas agendadas. Use grátis no {{appName}} ou hospede a sua.",
    ctaPrimary: "Começar a conversar",
    ctaSecondary: "Ler o diário de bordo",
  },
  stats: {
    models: "modelos de IA",
    skills: "skills",
    tools: "ferramentas",
    founded: "fundação",
  },
  backToHome: "Voltar ao início",
  title: "Sobre o {{appName}}",
  subtitle: "Pioneiros em conversas de IA sem censura",
  description:
    "Fundado em {{foundedYear}}, o {{appName}} oferece modelos de IA mainstream, abertos e sem censura, sem um time de políticas decidindo o que você pode perguntar. Você escolhe o modelo. Você define o filtro.",
  values: {
    title: "O que não negociamos",
    description:
      "Quatro regras que todo recurso do {{appName}} precisa cumprir.",
    excellence: {
      title: "Você escolhe o filtro",
      description:
        "Modelos mainstream, abertos ou sem censura. Escolha o nível em cada conversa. Ninguém decide por você.",
    },
    innovation: {
      title: "Open source, de ponta a ponta",
      description:
        "O {{appName}} roda no next-vibe, open source no GitHub. Leia o código, faça um fork, rode no seu próprio hardware.",
    },
    integrity: {
      title: "Privado por padrão",
      description:
        "O modo anônimo mantém as conversas no seu dispositivo (mídias geradas ficam armazenadas temporariamente por motivos técnicos). Seus dados são seus, não um produto que vendemos.",
    },
    collaboration: {
      title: "Construído às claras",
      description:
        "Roadmap, decisões de arquitetura e becos sem saída: tudo no blog. Seu feedback vira recurso.",
    },
  },
  mission: {
    title: "Sua IA. Suas regras.",
    subtitle: "Por que criamos isso",
    description:
      "Todo grande provedor de IA filtra o que você pode perguntar, e você nunca vê as regras. Achamos que adultos decidem por si mesmos. Por isso o {{appName}} reúne todos os modelos e todos os níveis de filtro em um só lugar, e coloca o controle na sua mão.",
    vision: {
      title: "A visão",
      description:
        "Um lugar para todo modelo de IA sério, do mainstream ao aberto e sem censura. Você decide o que fica de fora.",
    },
    approach: {
      title: "O caminho",
      description:
        "Lançar os melhores modelos rápido, com ferramentas de busca, memória e automação. Privacidade como padrão.",
    },
    commitment: {
      title: "O compromisso",
      description:
        "Preços transparentes. Sem dark patterns. Uma plataforma que você pode deixar quando quiser: hospedando você mesmo exatamente o mesmo código.",
    },
  },
  contact: {
    title: "Dúvidas? Fale com a gente.",
    description:
      "Feedback, parcerias, imprensa, bugs: uma pessoa de verdade lê cada mensagem.",
    cta: "Fale conosco",
    selfHost: "Hospede você mesmo",
  },
  post: {
    title: "Sobre nós",
    description: "Endpoint Sobre nós",
    form: {
      title: "Configuração de Sobre nós",
      description: "Configure os parâmetros de Sobre nós",
    },
    response: {
      title: "Resposta",
      description: "Dados de resposta de Sobre nós",
    },
    errors: {
      unauthorized: {
        title: "Não autorizado",
        description: "É preciso fazer login",
      },
      validation: {
        title: "Erro de validação",
        description: "Parâmetros da requisição inválidos",
      },
      server: {
        title: "Erro no servidor",
        description: "Ocorreu um erro interno no servidor",
      },
      unknown: {
        title: "Erro desconhecido",
        description: "Ocorreu um erro desconhecido",
      },
      network: {
        title: "Erro de rede",
        description: "Ocorreu um erro de rede",
      },
      forbidden: {
        title: "Acesso proibido",
        description: "Acesso negado",
      },
      notFound: {
        title: "Não encontrado",
        description: "Recurso não encontrado",
      },
      conflict: {
        title: "Conflito",
        description: "Ocorreu um conflito de dados",
      },
    },
    success: {
      title: "Sucesso",
      description: "Operação concluída",
    },
  },
};
