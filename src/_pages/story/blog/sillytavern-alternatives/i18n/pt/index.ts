import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternativas ao SillyTavern: online e sem censura",
    description:
      "Alternativas ao SillyTavern que rodam online sem instalar nada, e frontends locais mais simples: {{appName}}, RisuAI, KoboldCpp e Janitor AI comparados.",
    category: "Comparação",
    imageAlt: "Alternativas ao SillyTavern, hospedadas e locais, comparadas",
    keywords:
      "alternativas ao SillyTavern, alternativa ao SillyTavern, apps parecidos com SillyTavern, SillyTavern para iPhone, SillyTavern online, SillyTavern sem instalar, RisuAI vs SillyTavern, KoboldCpp, Agnaistic, frontend de roleplay com IA, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Comparação",
    readTime: "9 min de leitura",
    title: "Alternativas ao SillyTavern: online e sem instalar nada",
    subtitle:
      "{{count}} alternativas e {{appName}}, de outros frontends open source a chats hospedados. Conferidas nas próprias páginas em {{date}}.",
  },
  intro: {
    answer:
      "A alternativa ao SillyTavern mais simples online é um chat hospedado com os modelos incluídos: o {{appName}} roda em qualquer navegador, inclusive no iPhone, sem colar chave de API. O clone open source mais próximo é o RisuAI, e para modelos locais com menos configuração há o KoboldCpp ou o LM Studio. Abaixo, as {{count}} opções comparadas.",
    lead: "O SillyTavern é a ferramenta profissional do roleplay com IA. Grátis, open source, configurável sem fim. Também exige Node.js, um backend de modelo, um arquivo de configuração e, no celular, o Termux.",
    p2: "Tem gente que adora isso. Outros só querem escrever. Aqui estão as alternativas, de clones open source com os mesmos cards a apps hospedados sem nada para instalar, conferidas em {{date}}.",
  },
  subject: {
    title: "O SillyTavern hoje",
    intro:
      "A versão 1.19.1 saiu em 19 de novembro de 2026. O que diz a documentação do próprio projeto.",
    plans:
      "Preço: grátis e open source (AGPL-3.0). Os desenvolvedores não têm serviço hospedado, então você paga a API de modelo que conectar, ou nada com um modelo local.",
    filter:
      "Filtro: nenhum próprio. O modelo ou provedor conectado decide o que é permitido.",
    privacy:
      "Privacidade: os chats ficam na pasta de dados da sua própria instalação. Tudo o que você envia para uma API na nuvem segue a política desse provedor.",
    extra:
      "Configuração: Node.js 20 ou mais novo, Git e depois um backend. No Android roda pelo Termux, no iPhone não dá para instalar. Acesso remoto exige whitelist ou senha, e a documentação avisa para não expor na internet.",
  },
  why: {
    title: "Por que as pessoas procuram outra coisa",
    intro: "As mesmas quatro queixas, nas palavras do próprio projeto.",
    setup:
      "Configurar o backend. Backends locais podem ser complexos, e a equipe não dá suporte a eles.",
    mobile:
      "Celular. O Android precisa do Termux e pode matar o servidor em segundo plano. O iPhone não tem como instalar.",
    security:
      "A segurança fica por sua conta. A versão 1.19.1 corrigiu scripts que rodavam a partir de character cards e chats importados.",
    cost: "Pagar duas vezes. Um host gerenciado cobra só pela hospedagem, e a API do modelo vem por cima.",
  },
  criteria: {
    title: "O que conferir antes de trocar",
    intro: "Cinco perguntas separam as opções.",
    one: "Instalação: navegador, app desktop ou um servidor que você roda e atualiza.",
    two: "Cards: importa cards PNG ou JSON e lorebooks do SillyTavern e do Chub?",
    three:
      "Modelos: sua própria chave de API, rodar localmente ou modelos incluídos.",
    four: "Recursos: chats em grupo, lorebooks, geração de imagens e voz.",
    five: "Custo: software grátis mais taxas de API, plano fixo ou pagamento por mensagem.",
  },
  table: {
    title: "Todos lado a lado",
  },
  us: {
    title:
      "{{appName}}: alternativa ao SillyTavern online, com modelos incluídos",
    intro:
      "Abra o navegador em qualquer dispositivo, iPhone incluído. {{modelCount}} modelos já estão conectados, então não tem chave de API para colar.",
    models:
      "Modelos: {{uncensored}} sem censura ao lado de {{mainstream}} mainstream e {{open}} abertos. O {{ownModel}} é treinado com livros e documentos banidos da internet mainstream, o que resulta num modelo com opiniões políticas contrárias.",
    fit: "Personagens: a skill de roleplay ou seu próprio personagem como skill. A memória guarda fatos entre chats, e {{imageModels}} modelos de imagem ilustram uma cena na mesma conversa.",
    privacy:
      "Privacidade: chats anônimos ficam no armazenamento local do seu navegador, sem precisar de conta.",
    price:
      "Preço: {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com conta, {{maxCredits}} com a newsletter. Planos: {{planList}}. Um único saldo para todos os modelos.",
    api: "API: endpoints compatíveis com OpenAI e Anthropic, então você ainda pode apontar o SillyTavern para os nossos modelos. Qualquer compra libera o acesso.",
    weak: "Onde o SillyTavern ganha: controle total sobre prompts, presets e extensões, chats em grupo, lorebooks e importação de cards. O nosso também é open source, mas é uma plataforma, não um kit de roleplay.",
    ownLink: "Conheça o {{ownModel}}",
    skillLink: "Começar a skill de roleplay",
  },
  list: {
    title: "As alternativas ao SillyTavern documentadas, uma a uma",
    intro:
      "As plataformas com perfil completo nos nossos dados de comparação, conferidas nas próprias páginas. Os frontends open source estão na tabela acima.",
    heading: "{{number}}. {{name}}: {{kind}}",
    models: "Modelos:",
    filter: "Filtro:",
    price: "Preço:",
    priceValue: "Plano grátis: {{free}}. Pago: {{plans}}.",
    pro: "Ponto forte:",
    con: "Porém:",
    forWho: "Escolha se:",
    versusLink: "{{appName}} vs {{name}}: comparação completa",
    visit: "Visitar {{name}}",
  },
  stay: {
    title: "Quando o SillyTavern ainda é a melhor escolha",
    intro: "Para muitos usuários avançados, ele é.",
    one: "Você roda modelos localmente e não quer que nada saia da sua máquina.",
    two: "Você vive de extensões, presets, regras regex e chats em grupo.",
    three:
      "Você já tem chaves de API e quer um front-end para todas. A nossa pode ser uma dessas chaves.",
  },
  faq: {
    title: "Perguntas frequentes",
    easy: {
      q: "Qual é a alternativa ao SillyTavern mais fácil?",
      a: "Um chat hospedado. O {{appName}} não pede instalação, chave de API nem conta para começar: abra o navegador e inicie a skill Roleplay. Se preferir modelos locais, o LM Studio é um único app de desktop e o KoboldCpp um único arquivo, bem menos trabalho que o SillyTavern com backend.",
    },
    best: {
      q: "Qual é a melhor alternativa ao SillyTavern?",
      a: "O clone mais próximo: RisuAI, open source com lorebooks, chats em grupo e versão web. Local e simples: KoboldCpp ou LM Studio. Biblioteca de personagens hospedada: Janitor AI ou Chub. Nada para instalar e modelos incluídos: {{appName}}.",
    },
    free: {
      q: "Existe uma alternativa grátis ao SillyTavern?",
      a: "RisuAI, Agnaistic, KoboldCpp e Talemate são software livre. Você ainda paga o modelo, a menos que rode no seu próprio hardware. O {{appName}} dá {{guestCredits}} créditos grátis por mês sem conta e {{freeCredits}} com conta, {{maxCredits}} com a newsletter, com modelos incluídos.",
    },
    filter: {
      q: "Quais alternativas permitem roleplay sem censura?",
      a: "Frontends herdam as regras do modelo, então escolha um modelo sem censura. Localmente, KoboldCpp ou LM Studio rodam modelos abliterados. Entre os hospedados, o {{appName}} oferece {{uncensored}} modelos sem censura após uma confirmação 18+ feita uma única vez. Janitor AI e Chub permitem roleplay adulto nos próprios termos.",
    },
    privacy: {
      q: "Uma alternativa hospedada é tão privada quanto o SillyTavern?",
      a: "Não exatamente. Um modelo local mantém tudo na sua máquina. Um modelo hospedado sempre vê o prompt que responde. O modo anônimo do {{appName}} guarda o histórico no seu navegador, não num servidor.",
    },
    move: {
      q: "Existe SillyTavern para iPhone?",
      a: "Não diretamente. Você hospeda num PC ou servidor e abre no Safari, o que exige configurar acesso remoto. Um app web como o {{appName}} ou o Janitor AI funciona no iPhone sem esse passo.",
    },
  },
  cta: {
    title: "Pule a configuração. Fique com a história.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem conta e sem chave de API.",
    start: "Começar um roleplay",
    chat: "Abrir um chat anônimo",
  },
};
