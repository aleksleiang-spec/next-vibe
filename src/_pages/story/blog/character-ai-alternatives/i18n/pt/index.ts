import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternativas sem censura ao Character.AI: roleplay 2026",
    category: "Roleplay com IA",
    description:
      "Compare alternativas sem censura ao Character.AI para roleplay e ficção: {{appName}}, Janitor AI, SpicyChat, DreamGen e SillyTavern. Memória, regras e preços.",
    imageAlt: "Alternativas ao Character.AI para roleplay e companheiros de IA",
    keywords:
      "alternativas ao Character AI, Character AI sem censura, roleplay com IA, Janitor AI, SillyTavern",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Roleplay com IA",
    readTime: "9 min de leitura",
    title: "Alternativas ao Character.AI para roleplay",
    subtitle:
      "Encontre uma biblioteca de personagens, um companheiro com memória ou um modelo que você mesmo escolhe. Preços conferidos em {{date}}.",
  },
  intro: {
    lead: "Comece pelo Janitor AI se você quer explorar personagens e cair direto numa cena. Rode o SillyTavern localmente se você quer controlar toda a configuração. Escolha Kindroid ou Nomi se você quer um único companheiro que se lembre de você.",
    p2: "Nós desenvolvemos o {{appName}}. Ele aparece primeiro aqui pela escolha de modelos e pela importação de personagens. Todos os preços pagos abaixo vêm das páginas oficiais ou das listagens nas lojas de apps, conferidas em {{date}}. Os preços dos concorrentes estão em dólares americanos.",
  },
  characterAi: { title: "O que o Character.AI oferece hoje" },
  switch: {
    title: "Por que as pessoas procuram uma alternativa",
    intro:
      "Em discussões públicas, os usuários citam três motivos diferentes para buscar outra opção.",
    reasons: {
      filtering: {
        body: "Cenas interrompidas. Na atualização para a comunidade de agosto de 2025, o Character.AI reconheceu o feedback de que o filtro estava atrapalhando com frequência demais.",
        source: "Atualização do Character.AI para a comunidade no Reddit",
      },
      continuity: {
        body: "Continuidade perdida. Um usuário em busca de alternativas queria memória melhor e diálogos verossímeis em cenas lentas, com espaço para escrever os próprios turnos.",
        source: "Discussão sobre roleplay e memória no Reddit",
      },
      oldSite: {
        body: "Uma experiência diferente. Numa discussão sobre por que as pessoas ficaram ou saíram, um usuário disse que a remoção do site antigo foi o que o fez mudar de vez.",
        source: "Discussão sobre sair do Character.AI no Reddit",
      },
    },
  },
  criteria: {
    title: "O que conferir antes de trocar",
    intro:
      "Teste a mesma cena em dois apps. Volte a ela no dia seguinte e pergunte sobre um detalhe do começo.",
    filter:
      "Veja quais temas o modelo permite e se a plataforma exige verificação de idade.",
    memory:
      "Pergunte como o app lida com detalhes que ficam fora do contexto ativo do modelo. Procure memórias salvas, resumos ou lorebooks.",
    price:
      "Compare quantas mensagens ou créditos o seu modelo preferido consome, incluindo as regenerações.",
    privacy:
      "Confira onde a transcrição fica armazenada e quem processa os prompts.",
    characters:
      "Decida se você quer um elenco pronto, uma ficha de personagem editável ou um único companheiro para voltar sempre.",
  },
  table: {
    title: "Character.AI e as alternativas lado a lado",
  },
  us: {
    title: "1. {{appName}}: traga um personagem e escolha o modelo",
    intro:
      "Comece uma cena nova no navegador ou crie um personagem recorrente como skill.",
    models:
      "Os {{modelCount}} modelos de chat incluem {{uncensored}} sem censura, {{mainstream}} mainstream e {{open}} abertos. Você pode trocar de modelo no meio da cena.",
    characters:
      "A skill Roleplay ajuda o modelo a não sair do personagem. Explore as skills publicadas, crie um personagem no editor ou escreva um com o Skill Creator.",
    consent:
      "Os modelos sem censura exigem uma confirmação única de que você tem 18 anos ou mais e aceita respostas sem censura.",
    import:
      "Importe o link público de um personagem do Character.AI ou do Talkie. A cópia dá o crédito ao criador original.",
    privacy:
      "O chat anônimo funciona sem conta e guarda a transcrição no seu navegador. Mesmo assim, um provedor hospedado recebe cada prompt.",
    price:
      "{{guestCredits}} créditos de visitante por mês, ou {{freeCredits}} com uma conta grátis, {{maxCredits}} com a newsletter. Assinaturas a partir de {{subPrice}} por mês. O uso dos modelos consome créditos.",
    weak: "Character.AI e Janitor AI oferecem uma descoberta de personagens mais completa. Quem usa muito também pode ter contas mais previsíveis com um plano fixo num serviço dedicado a roleplay.",
    skillsLink: "Ver skills nativas e da comunidade",
    roleplayLink: "Abrir a skill Roleplay",
    creatorLink: "Criar um personagem com o Skill Creator",
  },
  list: {
    title: "Nove alternativas em detalhe",
    intro:
      "Escolha pelo seu jeito de jogar e siga os links para conferir os detalhes que importam para você.",
    heading: "{{number}}. {{name}}: {{bestFor}}",
    filter: "Regras de conteúdo.",
    price: "Preço.",
    pro: "Ponto forte.",
    con: "Ponto fraco.",
    versusLink: "{{appName}} vs {{name}}",
  },
  options: {
    characterAi: {
      summary:
        "O Character.AI hospeda personagens públicos e personalizados para roleplay em texto, com vozes e chamadas. O plano grátis mantém mensagens padrão ilimitadas para usuários elegíveis.",
      pricing:
        "Chats padrão grátis. Os planos nos EUA são {{plans}}. O Lite inclui alguns recursos premium e ainda tem anúncios. O Plus adiciona o pacote completo de memória e remove os anúncios.",
      filter:
        "Conteúdo pornográfico é proibido. O chat livre com personagens não está disponível para menores de 18 anos.",
      privacy: "Configuração de treinamento do modelo disponível",
      pro: "Uma biblioteca enorme de personagens de fãs, com vozes e chamadas embutidas.",
      con: "Os planos pagos adicionam recursos e mantêm as mesmas regras sobre conteúdo explícito.",
    },
    janitorAi: {
      bestFor: "personagens da comunidade",
      summary:
        "Um serviço de chat com personagens, com milhões de bots da comunidade, personas editáveis e conexão opcional com um modelo externo.",
      pricing: "Chats padrão ilimitados. A App Store dos EUA lista {{plans}}.",
      filter:
        "Personagens Limitless podem incluir temas adultos. No celular, começa no modo seguro.",
      privacy: "Proxies externos podem receber os prompts",
      pro: "Uma biblioteca de personagens enorme e chats padrão grátis ilimitados. O Janitor+ adiciona cinco vezes mais contexto, respostas prioritárias e regenerações com modelos premium.",
      con: "O contexto grátis é de cerca de 9.000 tokens. Um proxy separado pode trazer custos de configuração e de uso.",
    },
    sillyTavern: {
      bestFor: "controle local",
      summary:
        "Uma interface grátis e open source para modelos locais ou hospedados. Importa fichas de personagem e suporta lorebooks e presets de prompt.",
      pricing:
        "Software grátis. Um modelo local usa o seu hardware. APIs hospedadas cobram à parte.",
      filter: "O modelo e o backend determinam o que é filtrado.",
      privacy: "Arquivos de chat locais. APIs hospedadas recebem os prompts.",
      pro: "Você controla as fichas de personagem, os lorebooks, o prompt e o modelo. Dá para rodar tudo localmente.",
      con: "Você instala e mantém o frontend e fornece um backend. Modelos locais exigem hardware adequado.",
    },
    chub: {
      bestFor: "lorebooks e tramas com ramificações",
      summary:
        "Um catálogo de fichas de personagem e um frontend de roleplay hospedado, com lorebooks ativados por palavras-chave, vários personagens por chat e uma árvore de conversa com ramificações.",
      pricing:
        "O Chub fala em créditos de teste ocasionais e únicos. A assinatura hospedada é {{plans}}. O preço de modelos externos varia.",
      filter:
        "O Chub descreve seus próprios modelos como sem censura. Provedores externos têm regras próprias.",
      privacy:
        "Chats compartilhados podem aparecer publicamente. APIs externas recebem os prompts.",
      pro: "Ramifique uma cena, anexe um lorebook e exporte chats no formato JSONL do SillyTavern ou em texto simples.",
      con: "Jogar na versão hospedada exige assinatura ou configurar um backend. Os créditos de teste são limitados e não são garantidos para todo usuário novo.",
      free: "Créditos de teste ocasionais",
    },
    crushOn: {
      bestFor: "roleplay adulto pronto para jogar",
      summary:
        "Personagens da comunidade, cenas em grupo, presets de voz e troca de modelo sem precisar de chave de API.",
      pricing:
        "Chats ilimitados nos modelos grátis e 100 créditos mensais para modelos Pro. As opções mensais são {{plans}}.",
      filter:
        "Roleplay adulto disponível. Modelos avançados têm limites próprios de acesso e de créditos.",
      privacy:
        "O acesso dos criadores não fica claro na política de privacidade analisada",
      pro: "Comece com um personagem da comunidade, monte uma cena em grupo e troque de modelo no meio do chat.",
      con: "O acesso Pro e Ultra funciona de formas diferentes. Pagar a assinatura não deixa todos os modelos ilimitados.",
    },
    spicyChat: {
      bestFor: "personagens e personas adultas",
      summary:
        "Um serviço hospedado de roleplay adulto com personagens da comunidade, várias personas de usuário e ferramentas de memória pagas.",
      pricing:
        "Plano grátis com contexto de 4.096 tokens. As opções anuais nos EUA são {{plans}}. Confira o site para cobrança mensal.",
      filter:
        "Roleplay adulto é suportado. Personagens públicos são moderados.",
      privacy: "Hospedado. O chat atual fornece o contexto das respostas.",
      pro: "Os planos pagos furam a fila e permitem editar memórias. Os planos mais caros adicionam memória semântica e imagens na conversa.",
      con: "Usuários grátis enfrentam anúncios e filas. Texto para fala e controles de geração exigem o plano mais alto.",
    },
    kindroid: {
      bestFor: "um companheiro com chamadas ao vivo",
      summary:
        "Crie um companheiro com história de fundo, memórias persistentes, selfies e chamadas de voz ou vídeo.",
      pricing:
        "Uma prévia única dá 50 mensagens, ou 15 em algumas regiões. A App Store dos EUA lista {{plans}}. Pagar pela web pode sair mais barato.",
      filter:
        "Para adultos. O Kindroid diz que modera danos graves no mundo real no nível da conta.",
      privacy: "Criptografado em repouso e em trânsito",
      pro: "Chamadas de voz e vídeo, mensagens proativas, chat em grupo e selfies em torno de um companheiro persistente.",
      con: "A conta fica só para leitura quando a prévia ou a assinatura termina. Níveis extras de memória custam mais.",
      free: "Prévia única",
    },
    nomi: {
      bestFor: "um companheiro com chat grátis diário",
      summary:
        "Um serviço de companheiros com memória de longo prazo, selfies, chat em grupo e voz nos planos pagos.",
      pricing: "50 mensagens por dia de graça. As opções pagas são {{plans}}.",
      filter:
        "Para adultos. O Nomi descreve o texto como sem censura. Imagens têm limites próprios.",
      privacy: "O Nomi diz que não vende nem aluga dados pessoais",
      pro: "Continue conversando com o mesmo companheiro ao longo do tempo ou reúna vários companheiros num grupo.",
      con: "O chat grátis tem limite diário. Voz exige assinatura.",
    },
    venice: {
      bestFor: "chats privados com personagens e mídia",
      summary:
        "A Venice oferece chat com personagens junto com chat de IA geral, geração de imagens e vários modelos.",
      pricing:
        "O plano grátis dá 10 prompts de texto e 15 de imagem por dia nos modelos básicos. {{plans}}. Personagens personalizados exigem o Pro.",
      filter:
        "O filtro de conteúdo adulto vem ligado por padrão. Usuários Pro elegíveis podem desligá-lo.",
      privacy: "O histórico de chat fica no dispositivo por padrão",
      pro: "Use personagens junto com o chat geral e a geração de imagens, com backup criptografado opcional nos planos pagos.",
      con: "O uso grátis de texto é limitado. Modelos premium e algumas mídias consomem créditos.",
    },
    nanoGpt: {
      bestFor: "escolha de modelo pagando por uso",
      summary:
        "Um chat web e uma API para alternar entre modelos de texto e mídia. Use um preset ou traga o seu próprio prompt de personagem.",
      pricing:
        "Um modelo grátis na web. Primeiro depósito a partir de $0.10 em cripto ou $1 no cartão. {{plans}}. O PRO cobre alguns modelos abertos selecionados.",
      filter: "Para adultos. As restrições variam por modelo e provedor.",
      privacy:
        "Histórico local por padrão. As políticas dos provedores variam.",
      pro: "Pague só pelo uso que você precisa. A API também funciona com frontends como o SillyTavern.",
      con: "Você traz a configuração do personagem ou o frontend. A maioria dos modelos desconta do seu saldo.",
    },
  },
  import: {
    title: "Traga seu personagem do Character.AI",
    intro:
      "Comece uma história nova com as partes do personagem que o criador deixou públicas.",
    steps: {
      account: {
        title: "Entre",
        body: "Use uma conta grátis para poder editar o personagem importado depois.",
      },
      create: {
        title: "Abra o editor de personagem",
        body: "Na página de Skills, crie uma skill personalizada e escolha a opção de importar por link.",
      },
      paste: {
        title: "Cole o link público",
        body: "Use um link do Character.AI ou do Talkie. A importação copia os campos disponíveis na página pública, como nome, avatar, saudação e descrição. Ela copia a definição quando ela é pública.",
      },
      model: {
        title: "Escolha o modelo",
        body: "Comece uma conversa com a sua cópia. Você pode trocar de modelo sem sair da mesma conversa.",
      },
    },
    callout:
      "A importação dá o crédito ao criador original e aponta para ele. Seu histórico de chat antigo continua no serviço original.",
  },
  privacy: {
    title: "Para onde vai o seu chat",
    intro: "É assim que o modo anônimo funciona no {{appName}}.",
    incognito:
      "A transcrição fica no armazenamento do navegador. Limpar esse armazenamento apaga a conversa.",
    transit:
      "Cada prompt passa pelo nosso serviço até o provedor do modelo hospedado. Registramos o uso de créditos para a cobrança.",
    callout:
      "Para uma configuração totalmente local, use o SillyTavern com um modelo rodando no seu próprio hardware.",
  },
  stay: {
    title: "Quando continuar no Character.AI",
    intro:
      "O Character.AI ainda serve para quem quer um elenco conhecido e um chat casual e moderado.",
    library:
      "Você já tem personagens favoritos da comunidade e usa as chamadas de voz nativas.",
    flat: "Você usa principalmente o chat padrão e valoriza mais as mensagens grátis ilimitadas do que a escolha de modelo.",
    callout:
      "O app original faz sentido se as ferramentas criativas e as regras de conteúdo dele combinam com as histórias que você escreve.",
  },
  faq: {
    title: "Perguntas frequentes",
    best: {
      q: "Qual é a melhor alternativa ao Character.AI?",
      a: "Para uma biblioteca grande de personagens, comece pelo Janitor AI. Para controle local e lorebooks, use o SillyTavern. Para um companheiro persistente, teste Kindroid ou Nomi. O {{appName}} é a escolha se você quer importar um personagem público e alternar entre modelos.",
    },
    free: {
      q: "Existe alternativa grátis ao Character.AI?",
      a: "O Janitor AI oferece chats padrão ilimitados. O Nomi oferece 50 mensagens por dia. O SillyTavern é software grátis e precisa de um modelo separado. O {{appName}} dá {{guestCredits}} créditos de visitante por mês, ou {{freeCredits}} com uma conta grátis, {{maxCredits}} com a newsletter.",
    },
    import: {
      q: "Dá para levar meus personagens e conversas do Character.AI?",
      a: "Com uma conta grátis, o {{appName}} importa os campos disponíveis de um link público do Character.AI ou do Talkie. Definições privadas e conversas antigas continuam no serviço original.",
    },
    nsfw: {
      q: "Quais alternativas ao Character.AI permitem roleplay adulto em texto?",
      a: "A categoria Limitless do Janitor AI, o CrushOn e o SpicyChat aceitam texto adulto com regras próprias. No SillyTavern, o backend define o que o modelo permite. O {{appName}} libera os modelos sem censura após uma confirmação de 18+.",
    },
    private: {
      q: "Qual alternativa ao Character.AI roda localmente?",
      a: "O SillyTavern roda com um modelo local e mantém seus chats na sua própria máquina. A Venice e o modo anônimo do {{appName}} guardam o histórico no seu dispositivo, mas os provedores hospedados ainda processam os prompts.",
    },
    account: {
      q: "Posso testar o {{appName}} sem conta?",
      a: "Sim. Comece no chat anônimo com seus créditos de visitante. Entre na sua conta para importar um personagem ou sincronizar chats salvos entre dispositivos.",
    },
    memory: {
      q: "Quais alternativas são melhores para cenas longas?",
      a: "O Chub e o SillyTavern oferecem lorebooks que trazem detalhes da história para o contexto quando necessário. Kindroid e Nomi focam em memória do companheiro. Volte a uma cena antiga antes de pagar para ver o que cada modelo realmente lembra.",
    },
    roleplayLink: "Roleplay com IA sem censura",
    kindsLink: "Como os modelos de IA sem censura se diferenciam",
    sillyTavernLink: "Alternativas ao SillyTavern online, sem instalar nada",
  },
  partners: {
    body: "Tem uma comunidade de roleplay? O programa de parceiros do {{appName}} paga {{referralPercent}}% de cada pagamento que você indicar.",
    link: "Ver o programa de parceiros",
  },
  cta: {
    title: "Escolha um modelo e comece uma cena",
    subtitle:
      "Comece como visitante com {{guestCredits}} créditos grátis por mês.",
    start: "Começar um roleplay",
    skills: "Ver skills",
  },
};
