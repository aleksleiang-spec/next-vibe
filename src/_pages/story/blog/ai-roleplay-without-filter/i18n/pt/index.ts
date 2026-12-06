import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Roleplay com IA sem censura: alternativa ao Character.AI",
    description:
      "Roleplay com IA sem censura e sem recusas. Cenas sombrias continuam sombrias. Memória, privacidade e preço por resposta. Comece grátis, sem conta.",
    category: "Guia",
    imageAlt: "{{appName}}: roleplay com IA sem censura",
    keywords:
      "roleplay com IA sem censura, alternativa ao Character AI, alternativa ao Character AI sem censura, roleplay IA sem censura, chat de IA sem censura, roleplay NSFW com IA, roleplay sombrio com IA, roleplay com IA sem restrições, chat com personagens de IA sem censura, UncensoredLM, Venice Role Play, Artemis 31B, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia",
    readTime: "8 min de leitura",
    title: "Roleplay com IA sem censura. A história vai aonde você levar.",
    subtitle:
      "{{uncensoredCount}} modelos de roleplay sem censura ao lado dos mainstream, em um único saldo no {{appName}}. Qual modelo segura um personagem, qual lembra a campanha inteira, quanto custa uma resposta.",
  },
  intro: {
    lead: "A cena estava esquentando. Aí seu personagem saiu da história para avisar que não pode continuar. Um vilão que de repente pede desculpas. Uma cena de terror que vira aviso de segurança. Um romance que corta para a tela preta toda santa vez. No Character.AI e na maioria dos chatbots, quem escreve a última linha é o filtro, não você.",
    p2: "Este guia mostra como é o roleplay com IA sem censura no {{appName}}: {{modelCount}} modelos de roleplay lado a lado, qual serve para ficção sombria, campanhas longas ou orçamento apertado, como a memória funciona, como montar um personagem em dois minutos e quanto custa cada resposta.",
  },
  exists: {
    title: "Existe um Character.AI sem censura?",
    p1: "Não vindo do Character.AI. Ele aplica um único filtro de conteúdo para todo mundo, sem opção para desligar e sem plano pago que o remova. Prompts de jailbreak são uma briga que você sempre perde.",
    p2: "A alternativa de verdade é outro modelo. O {{appName}} roda modelos sem censura feitos para ficção: sem recusas, sem sermão moral, sem personagem saindo do papel para te dar lição. Você escolhe o modelo a cada mensagem e pode trocar no meio da cena.",
    consent:
      "Modelos sem censura são para adultos. Na primeira vez que usar um, você confirma que tem 18 anos ou mais. Uma vez só. Depois quem decide o que entra na sua história é você, não uma empresa.",
  },
  levels: {
    title: 'O que "sem censura" significa no roleplay',
    intro: "Todo modelo tem um de três níveis de conteúdo.",
    mainstream:
      "Mainstream: Claude, GPT, Gemini. Ótimos escritores, filtros rígidos. A violência é suavizada, a intimidade corta para a tela preta e temas pesados ganham um aviso.",
    open: "Aberto: Kimi, MiniMax, DeepSeek, GLM. Filtros leves. A maioria das cenas adultas funciona, as mais sombrias são amenizadas.",
    uncensored:
      "Sem censura: zero recusas. Explícito, violento, tabu: a cena acontece do jeito que foi escrita.",
    twoKinds:
      "Existem dois tipos de sem censura. A maioria dos modelos sem censura são modelos mainstream com as recusas removidas, por abliteração ou por um fine-tune de descensura. Eles param de dizer não, mas mantêm a visão de mundo do modelo base, então uma cena sombria ainda pode escorregar para algo mais manso. O {{ownName}} é do outro tipo: treinado com livros e documentos banidos da internet mainstream. Visão de mundo própria, nada empurrando a história de volta para o terreno seguro.",
  },
  table: {
    title: "Os modelos de roleplay, lado a lado",
    intro:
      "Ao vivo do nosso catálogo de modelos. Memória é a janela de contexto: quanto da história o modelo lê antes de cada resposta. 1 crédito = {{creditValue}}.",
    colModel: "Modelo",
    colFilter: "Nível de filtro",
    colMemory: "Memória",
    colImages: "Lê imagens",
    colPrice: "Preço por resposta",
    memory: "{{context}} tokens, cerca de {{pages}} páginas",
    yes: "Sim",
    no: "Não",
    credits: "{{credits}} créditos",
    footnote:
      "O preço por resposta considera uma cena longa: um bom trecho de história na entrada, uma resposta completa na saída. Trocas curtas custam menos. Os preços incluem nossa margem e vêm do provedor mais barato de cada modelo.",
  },
  models: {
    uncensoredLm: "Sombrio e tabu, visão de mundo própria",
    artemis: "Fine-tune de roleplay, memória longa, barato",
    veniceRoleplay: "Ajustado para manter a voz do personagem",
    deepseekFlash: "Enredos inteligentes, memória enorme",
    glmFlash: "Rápido e barato, lê imagens",
    venice: "Coringa barato",
    minimaxFlash: "O mais barato, filtro aberto",
    kimi: "Personagens ricos, filtro leve",
    sonnet: "Melhor prosa, filtro mainstream",
  },
  picks: {
    title: "Qual modelo para qual história",
    intro: "Comece pela cena que você quer escrever.",
    dark: {
      title: "Sombrio, tabu e explícito",
      body: "Aqui o {{ownName}} lidera: nada de cena suavizada, nada de sermão moral do nada. O limite dele é a memória: {{ownContext}} tokens, cerca de {{ownPages}} páginas, então campanhas longas perdem os primeiros capítulos. O Artemis é um fine-tune de roleplay que escreve cenas grimdark e explícitas sem rodeios, com muito mais memória.",
    },
    long: {
      title: "Campanhas longas",
      body: "Para quando a história dura semanas. Esses mantêm as primeiras cenas ao alcance. O DeepSeek V4.1 Flash Uncensored acrescenta raciocínio de verdade para tramas com muitas peças. O {{roleplayName}} mantém a voz de um personagem ao longo de {{roleplayContext}} tokens.",
    },
    cheap: {
      title: "Barato, para volume",
      body: "Conversas diárias com um companheiro, cenas rápidas, muitas regerações. O {{cheapestName}} tem a resposta mais barata daqui, com filtro aberto. Os outros dois são sem censura.",
    },
    filtered: {
      title: "Personagens ricos, filtro não incomoda",
      body: "Drama de fogo lento, intriga política, um mistério com pistas que se encaixam. Os melhores escritores mantêm os filtros, então suavizam os momentos mais pesados. Use esses quando a história não precisa ir até lá.",
    },
    compareLink: "Comparar {{a}} com {{b}}",
  },
  memory: {
    title: "A IA lembra do meu personagem?",
    intro: "Existem dois tipos de memória. Os dois importam no roleplay.",
    p1: "A janela de contexto é a memória de curto prazo: tudo o que o modelo relê antes de responder. O {{longestName}} guarda {{longestContext}} tokens, cerca de {{longestPages}} páginas de história. O {{ownName}} guarda {{ownContext}}, cerca de {{ownPages}} páginas. Quando uma conversa passa do tamanho da janela, as cenas mais antigas saem. Fixe o essencial (nomes, relações, as regras do seu mundo) na descrição do personagem para que nunca se perca.",
    p2: "A memória de longo prazo é separada: fatos que a IA salva sobre você e lembra em novas conversas. Ela exige uma conta grátis e a pasta privada. Chats anônimos nunca salvam memórias.",
  },
  setup: {
    title: "Monte um personagem em dois minutos",
    intro:
      "Comece com uma skill da comunidade, importe um personagem público por um link do Character.AI ou do Talkie, ou crie o seu com os passos abaixo.",
    steps: {
      skill: {
        title: "Abra a skill Roleplay",
        body: "Ela manda o modelo ficar no personagem, manter a voz consistente, nunca controlar o seu personagem e pular os avisos de conteúdo.",
      },
      variant: {
        title: "Escolha uma variante",
        body: "A Sem censura roda {{uncensored}} para cenas sombrias e tabus. A Criativa roda {{creative}}, a mais barata. A Profunda roda {{deep}} para vidas interiores ricas em campanhas longas.",
      },
      character: {
        title: "Descreva o personagem e a cena",
        body: "Nome, personalidade, jeito de falar, o que ele quer, onde a história começa. Diga se você escreve em primeira ou terceira pessoa. Depois faça o primeiro movimento.",
      },
      switch: {
        title: "Troque de modelo no meio da cena",
        body: "Um modelo recusou ou ficou sem graça? Escolha outro e mande a próxima mensagem. A conversa mantém o histórico e o novo modelo lê tudo.",
      },
      art: {
        title: "Adicione arte do personagem",
        body: "Peça um retrato no mesmo chat. O gerador de imagens usa o mesmo saldo, incluindo modelos de imagem sem censura.",
      },
    },
    skillLink: "Abrir a skill Roleplay",
    imageLink: "Comparar os geradores de imagem sem censura",
  },
  privacy: {
    title: "Meu roleplay é privado?",
    intro: "Depende da pasta. Veja exatamente o que acontece.",
    incognito:
      "Chats anônimos ficam no armazenamento local do seu navegador, não nos nossos servidores. Limpe os dados do navegador e eles somem.",
    transit:
      "Cada mensagem ainda passa pelo nosso servidor até o provedor do modelo que escreve a resposta. Toda IA hospedada funciona assim. O uso de créditos é registrado para cobrança.",
    private:
      "Chats privados ficam salvos no servidor e só aparecem para a sua conta, em qualquer aparelho em que você entrar.",
    callout:
      "Resumindo: o modo anônimo mantém sua história fora dos nossos servidores. Ele não esconde a história do modelo que escreve as respostas.",
  },
  pricing: {
    title: "Quanto custa o roleplay sem censura",
    intro: "Créditos por resposta. Um saldo para todos os modelos.",
    perReply:
      "Cada resposta custa créditos conforme o modelo e o tamanho da cena. A tabela mostra uma cena longa. 1 crédito = {{creditValue}}.",
    cheapest:
      "Resposta mais barata: {{cheapestName}} a {{cheapestPrice}}, cerca de {{cheapestPerUnit}} respostas por {{unit}}. Mais barata sem censura: {{uncensoredName}} a {{uncensoredPrice}}, cerca de {{uncensoredPerUnit}} respostas por {{unit}}.",
    free: "Grátis: {{guestCredits}} créditos por mês sem conta, {{freeCredits}} com uma conta grátis, {{maxCredits}} com a newsletter. Dá para uma primeira campanha longa em um modelo barato.",
    sub: "Planos mensais: quatro tamanhos, a partir de {{subCredits}} créditos por {{subPrice}}.",
    pack: "Pacotes de créditos: uma recarga para assinantes, {{packCredits}} créditos por {{packPrice}}. Nunca expiram. Aceitamos agora: {{payment}}.",
    link: "Ver planos e pacotes de créditos",
  },
  characterAi: {
    title: "Quando o Character.AI é a melhor escolha",
    intro: "Às vezes é. Veja quando.",
    library:
      "Você já segue criadores ou tem histórias em andamento no Character.AI e quer continuar de onde parou.",
    flatRate:
      "Você quer uma mensalidade fixa e nunca pensar no custo por resposta. Os créditos são medidos, e cenas longas em modelos premium somam.",
    wantFilter:
      "Você quer o filtro. Para um usuário mais jovem ou um aparelho compartilhado pela família, um app travado faz mais sentido.",
    callout:
      "Sem censura significa sem rede de proteção. O que você escreve e publica é responsabilidade sua, e a lei de onde você mora continua valendo.",
  },
  faq: {
    title: "Perguntas frequentes",
    exists: {
      q: "Existe chat de roleplay com IA sem censura?",
      a: "Sim. O {{appName}} roda modelos sem censura feitos para ficção: {{ownName}}, Artemis, Venice Role Play e outros. Sem recusas, sem sermões, sem personagem saindo do papel. Uma confirmação única de 18+ libera esses modelos.",
    },
    free: {
      q: "Roleplay com IA sem censura é grátis?",
      a: "Você pode começar de graça: {{guestCredits}} créditos por mês sem conta, {{freeCredits}} com uma conta grátis, {{maxCredits}} com a newsletter. Uma resposta no {{uncensoredName}} custa cerca de {{uncensoredCredits}} créditos em uma cena longa. Depois disso: um plano, a partir de {{subPrice}} por mês.",
    },
    nsfw: {
      q: "Posso fazer roleplay NSFW?",
      a: "Sim, nos modelos sem censura, como adulto que confirmou isso uma vez. Ficção entre adultos é problema seu. Conteúdo sexual envolvendo menores é crime e continua sendo crime.",
    },
    memory: {
      q: "Quanto tempo um roleplay pode durar antes de a IA esquecer?",
      a: "Até {{longestContext}} tokens no {{longestName}}, cerca de {{longestPages}} páginas. O {{ownName}} guarda cerca de {{ownPages}} páginas. Coloque o essencial na descrição do personagem para que fique na memória.",
    },
    private: {
      q: "Alguém pode ler meu roleplay?",
      a: "Chats anônimos ficam no seu navegador. Chats privados só aparecem para a sua conta. As mensagens ainda passam pelo provedor do modelo que escreve a resposta.",
    },
    account: {
      q: "Preciso de conta?",
      a: "Não. O roleplay anônimo funciona sem conta. Você precisa de uma conta grátis para a memória de longo prazo e para chats salvos entre aparelhos.",
    },
    guideLink: "Ler o guia de todos os modelos sem censura",
    chatgptLink: "Uma alternativa ao ChatGPT sem censura",
    sillyTavernLink: "Alternativas ao SillyTavern online, sem instalar nada",
  },
  partners: {
    body: "Tem uma comunidade de roleplay, um Discord ou um canal sobre personagens de IA? O programa de parceiros do {{appName}} paga uma parte recorrente de cada pagamento que você indicar.",
    link: "Ver o programa de parceiros",
  },
  cta: {
    title: "Escolha um personagem. Escreva a cena.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem criar conta. Sem censura, aberto ou mainstream: troque quando quiser.",
    start: "Começar um roleplay",
    models: "Comparar todos os modelos",
  },
};
