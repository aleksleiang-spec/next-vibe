import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Chub AI vs Character.AI: onde seu personagem é seu?",
    description:
      "O Chub usa os campos abertos do card Tavern e permite NSFW. O Character.AI proíbe pornografia e não exporta cards. Formatos, publicação, privacidade e migração.",
    category: "Comparação",
    imageAlt:
      "Chub AI vs Character.AI: portabilidade de personagens, publicação e privacidade",
    keywords:
      "Chub AI vs Character.AI, Character.AI vs Chub, Chub AI ou Character.AI, alternativa ao Character.AI, exportar personagem Character.AI, baixar dados Character.AI, Character.AI NSFW, Chub character card, Tavern card V2, migrar personagens do Character.AI, chat de personagens sem censura, uncensored character chat, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Comparação",
    readTime: "8 min de leitura",
    title:
      "Chub AI vs Character.AI: onde seus personagens podem ir embora com você",
    subtitle:
      "Formatos de card, publicação, regras para adultos e privacidade, segundo a documentação e a central de ajuda das duas plataformas em {{date}}.",
  },
  intro: {
    lead: "Você pode passar meses construindo um personagem. A pergunta que importa não é qual site conversa melhor hoje. É se esse personagem vai com você quando as regras ou os preços mudarem.",
    p2: "O Chub AI monta personagens com os mesmos campos do formato aberto de card Tavern, que o SillyTavern e o RisuAI leem. O Character.AI usa um formato próprio e o mantém dentro da plataforma. Este guia compara os dois em portabilidade, publicação, conteúdo adulto e privacidade, com um exemplo prático de como tirar um personagem de lá.",
  },
  answer: {
    title: "A resposta curta",
    a: "Escolha o Chub AI se você quer roleplay adulto e personagens montados nos campos abertos do card. Os modelos Mars do próprio Chub custam {{mars}} por mês, ou você conecta sua própria chave de API.",
    b: "Escolha o Character.AI se você quer um app grande e popular, com voz e sem configuração, e aceita as regras dele: nada de conteúdo pornográfico e verificação de idade para todo usuário.",
    c: "Se portabilidade importa, guarde uma cópia de cada personagem em arquivo, qualquer que seja o site que você usa.",
  },
  table: {
    title: "Lado a lado",
    intro:
      "Em {{date}}, segundo a documentação do Chub e a central de ajuda do Character.AI.",
    colTopic: "Tema",
    colA: "Chub AI",
    colB: "Character.AI",
    rows: {
      what: {
        label: "O que é",
        a: "Plataforma de personagens e frontend de chat. Diz que é sem censura.",
        b: "App popular de chat com personagens na web, no iOS e no Android.",
      },
      adult: {
        label: "Conteúdo adulto",
        a: "Permitido. Cada personagem é classificado como SFW ou NSFW.",
        b: "Conteúdo pornográfico viola os termos e, nas palavras do próprio Character.AI, não será aceito em nenhum momento no futuro.",
      },
      age: {
        label: "Verificação de idade",
        a: "A documentação não informa idade mínima.",
        b: "Todo usuário passa pela verificação de idade da Persona. Menores de 18 anos ficam com um modo de leitura, sem chat com personagens.",
      },
      models: {
        label: "Modelos",
        a: "Os modelos Mars do Chub, ou sua própria chave para OpenAI, Anthropic, OpenRouter, Google ou NovelAI, ou um backend local Kobold ou Ooba.",
        b: "Os estilos de chat do próprio Character.AI, como o PipSqueak 2 em todos os planos e o DeepSqueak e o LongSqueak nos planos pagos.",
      },
      price: {
        label: "Preço",
        a: "Grátis com seu próprio backend. Mars: {{mars}} por mês, mensagens ilimitadas.",
        b: "Grátis, com mensagens ilimitadas e anúncios. O lite e o c.ai+ adicionam estilos de chat premium, memória e menos ou nenhum anúncio. O c.ai+ custa {{caiPlus}} por ano.",
      },
      format: {
        label: "Formato do personagem",
        a: "Campos do card Tavern: description, scenario, example dialogs, system prompt, character book. Os campos V2 exigem ativar a opção Use V2 Spec.",
        b: "Formato próprio. O campo Definition aceita até {{definitionChars}} caracteres, e você decide se outras pessoas podem vê-lo.",
      },
      publish: {
        label: "Publicação",
        a: "Public, Unlisted (só com link) ou Private.",
        b: "Public, Unlisted (só com link) ou Private. Dá para mudar quando quiser.",
      },
      export: {
        label: "Como tirar seus dados",
        a: "Chats exportam como JSONL para o SillyTavern, PNG ou texto.",
        b: "Peça uma exportação dos dados da conta. Leva {{exportWeeks}} semanas, e o link de download vale por {{linkDays}} dias.",
      },
      training: {
        label: "Treino com seus chats",
        a: "A política de privacidade do Chub não carregou para nós, então não afirmamos nada.",
        b: "O conteúdo dos chats é usado para treinar modelos. Usuários do EEE e do Reino Unido podem desativar isso nas configurações.",
      },
    },
  },
  cost: {
    title: "Como tirar um personagem de lá",
    intro:
      "Os mesmos três passos valem para as duas plataformas. Só o primeiro muda.",
    a: "Pegue o texto bruto. No Chub, abra o editor de personagem e copie os campos da definição, ou exporte o chat como JSONL para o SillyTavern. No Character.AI, copie a sua própria Definition, ou peça a exportação de dados e espere {{exportWeeks}} semanas.",
    b: "Coloque tudo num card. Um arquivo Character Card V2 ou V3 (JSON, ou um PNG com os dados embutidos) é o que o SillyTavern, o RisuAI e o Chub leem. Nome, descrição, personalidade, cenário, primeira mensagem e diálogo de exemplo batem campo a campo.",
    c: "Guarde o arquivo. Um card no seu próprio disco sobrevive a mudança de preço, mudança de regra e conta excluída.",
    math: "O Character.AI importa lorebooks em JSON ou texto puro de até {{lorebookMb}} MB, mas não documenta exportação de personagens. O Chub documenta a exportação de chats, mas não o download do arquivo de card, então confira a página do personagem antes de contar com isso.",
  },
  example: {
    title: "Exemplo: um personagem, duas plataformas",
    intro:
      "Digamos que você escreveu este personagem e quer ele nos dois sites, mais um backup:",
    inputLabel: "Exemplo de entrada do usuário, não é resposta de modelo",
    input:
      "Irmã Ilse, freira arquivista numa abadia alagada, que troca livros proibidos por fofoca. Fala em frases curtas e secas. Saudação: Você está pingando nos meus manuscritos.",
    aTitle: "No Chub AI",
    aOne: "Em Create Character, preencha description, scenario, initial message e example dialogs, e classifique como SFW ou NSFW.",
    aTwo: "Escolha Public, Unlisted ou Private e depois use o Mars ou conecte sua própria chave de API.",
    aThree:
      "Seus campos já seguem o layout do card Tavern, então o mesmo texto entra direto no SillyTavern ou no RisuAI.",
    bTitle: "No Character.AI",
    bOne: "Crie o personagem, escreva a saudação e a Definition e escolha uma voz.",
    bTwo: "Deixe a Definition sem conteúdo sexual: a plataforma não permite.",
    bThree:
      "Decida se a Definition fica visível para outras pessoas. Se ficar oculta, só você consegue copiá-la depois.",
    bFour: "Cole o mesmo texto no seu próprio arquivo de card como backup.",
  },
  criteria: {
    title: "Como decidir",
    aTitle: "O Chub AI combina com você se",
    aOne: "Você escreve ficção adulta ou sombria e não quer filtro de conteúdo nos seus personagens.",
    aTwo: "Você já usa SillyTavern ou RisuAI e quer os mesmos campos de card em todo lugar.",
    aThree:
      "Você quer escolher o modelo, inclusive com sua própria chave de API ou um modelo local.",
    bTitle: "O Character.AI combina com você se",
    bOne: "Você quer um app de celular bem acabado, vozes e um público enorme para personagens públicos.",
    bTwo: "Suas histórias cabem nas regras de conteúdo dele.",
    bThree: "Você aceita que seus personagens fiquem presos no Character.AI.",
  },
  limits: {
    title: "O que esta comparação não consegue dizer",
    intro:
      "Só afirmamos o que as plataformas publicam. Uma parte está faltando.",
    one: "As páginas de política de privacidade e de termos do Chub só aparecem via script no navegador e não nos devolveram texto nenhum, então a retenção de chats no Chub não foi verificada aqui.",
    two: "A documentação do Chub não descreve o download do arquivo de card. Muitos usuários relatam essa opção nas páginas de personagem; nós não verificamos.",
    three:
      "Os preços mensais e o preço do lite não apareceram de forma legível na página pública de planos do Character.AI. Citamos só o preço anual do c.ai+.",
    four: "Copiar o personagem público de outra pessoa para outro site depende da permissão dela e dos termos de cada site. Os seus, você leva para onde quiser.",
  },
  us: {
    title: "Onde o {{appName}} entra",
    intro:
      "Portátil de propósito. {{modelCount}} modelos num só chat, {{uncensored}} deles sem censura.",
    cards:
      "Cards entram: importe um Character Card V1, V2 ou V3 em .json ou .png. Lorebooks e scripts dentro do card não são importados, e nada dele é executado.",
    models:
      "Character.AI entra: cole o link de um personagem público do Character.AI ou do Talkie. Copiamos o que a página mostra publicamente (nome, avatar, saudação, descrição, definição, tags) e damos o crédito a quem criou. É preciso fazer login.",
    privacy:
      "Cards saem: exporte qualquer personagem seu como Character Card V2 em PNG e arquivo JSON, para SillyTavern, RisuAI ou Chub.",
    api: "Publicação: Private, Unlisted ou Public, como nas duas plataformas. Modelos sem censura pedem uma confirmação única de 18+, e os chats anônimos ficam no seu navegador.",
    weak: "Onde os outros ganham: a biblioteca de cards do Chub e o catálogo público do Character.AI são muito maiores que o nosso, e o Character.AI tem um app de celular mais bem acabado.",
    skillsLink: "Ver personagens e skills",
    buildLink: "Criar ou importar um personagem",
    modelLink: "Guia: roleplay com IA sem censura",
    versusLink: "{{appName}} vs Character.AI: comparação completa",
  },
  faq: {
    title: "Perguntas frequentes",
    which: {
      q: "Chub AI ou Character.AI: qual é melhor?",
      a: "Para roleplay adulto e formatos de card abertos, o Chub AI. Para um app popular com voz que segue regras de conteúdo rígidas, o Character.AI. Cada um atende a uma necessidade diferente.",
    },
    export: {
      q: "Dá para exportar um personagem do Character.AI?",
      a: "O Character.AI não documenta exportação de card de personagem. Você pode pedir os dados da sua conta, o que leva {{exportWeeks}} semanas, ou copiar à mão a Definition do seu próprio personagem.",
    },
    move: {
      q: "Como levo um personagem do Character.AI para o Chub ou o SillyTavern?",
      a: "Copie o nome, a saudação e a Definition para um novo card de personagem. A saudação vira primeira mensagem, a Definition vira descrição e diálogo de exemplo. Depois importe o card onde quiser.",
    },
    adult: {
      q: "O Character.AI permite NSFW?",
      a: "Não. A central de ajuda diz que conteúdo pornográfico viola os termos e não será aceito. O Chub permite personagens NSFW e classifica cada um como SFW ou NSFW.",
    },
    private: {
      q: "O Character.AI treina modelos com meus chats?",
      a: "Sim, a central de ajuda diz que usa o conteúdo dos chats para treinar os modelos. Usuários do EEE e do Reino Unido podem desligar a opção Improve the Model for Everyone nas configurações.",
    },
  },
  sources: {
    title: "Fontes",
    intro: "Só fontes primárias, todas lidas em {{date}}.",
    items: {
      chubStart: "Documentação do Chub: primeiros passos.",
      chubApi: "Documentação do Chub: conexões de API e preço do Mars.",
      chubCreate:
        "Documentação do Chub: criação de personagem, visibilidade e campos V2.",
      chubLore: "Documentação do Chub: lorebooks.",
      chubChat: "Documentação do Chub: página de chat e exportação de chats.",
      chubThirdParty:
        "Documentação do Chub: modelos do Chub em interfaces de terceiros.",
      caiNsfw: "Ajuda do Character.AI: What about NSFW?",
      caiAge: "Ajuda do Character.AI: verificação de idade.",
      caiPlans: "Página de planos do Character.AI.",
      caiLite: "Ajuda do Character.AI: About (c.ai) lite.",
      caiDefinition: "Ajuda do Character.AI: Character Definition.",
      caiSharing: "Ajuda do Character.AI: compartilhamento e visibilidade.",
      caiDownload: "Ajuda do Character.AI: baixar seus dados.",
      caiLorebook: "Ajuda do Character.AI: importar lorebooks.",
      caiTraining: "Ajuda do Character.AI: configurações de treino do modelo.",
      cardV2: "Especificação Character Card V2.",
      cardV3: "Especificação Character Card V3 (rascunho).",
    },
  },
  cta: {
    title: "Seus personagens. Seus arquivos.",
    subtitle:
      "Importe um card, escolha um modelo e converse. {{guestCredits}} créditos grátis por mês, sem precisar de conta para testar.",
    start: "Começar um roleplay",
    chat: "Abrir um chat anônimo",
  },
};
