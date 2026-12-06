import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Alternativas ao Janitor AI sem censura: memória e preço",
  description:
    "Compare 11 alternativas sem censura ao Janitor AI para roleplay longo: memória, lorebooks e preços de SillyTavern, Chub, SpicyChat, Venice e mais.",
  keywords:
    "alternativas ao Janitor AI, sites como Janitor AI, roleplay com IA grátis, cards de personagem, companheiros de IA",
  category: "Comparativo",
  readTime: "5 min de leitura",
  back: "Voltar ao blog",
  subtitle:
    "Onze alternativas, de um chat de personagens grátis a um modelo no seu próprio computador. Preços conferidos em {{date}}.",
  lead: "Se você gosta do seu personagem no Janitor mas não das respostas dele, tente trocar o modelo primeiro. Se quer levar o personagem para o offline, manter uma bíblia da história ou conversar com o mesmo companheiro por meses, a escolha do app também pesa.",
  janitor: {
    title: "O que o Janitor AI oferece",
    fit: "Explorar personagens da comunidade",
    intro:
      "O Janitor AI é um site de ficção interativa para adultos. Você escolhe um personagem da comunidade ou cria o seu e escreve a cena junto com ele. Os termos exigem que os usuários tenham pelo menos 18 anos e proíbem avatares públicos explícitos. A central de ajuda mostra como conectar um modelo externo, como um do OpenRouter, com a sua própria chave de API.",
    plans:
      "O plano grátis inclui chats ilimitados em modelos padrão com cerca de 9.000 tokens de contexto. O Janitor+ anuncia cinco vezes esse contexto, respostas prioritárias e uma cota mensal para regenerar respostas em modelos premium. O Janitor anunciou US$ 12,99 por mês. A página do app para iPhone nos EUA mostra esse preço e US$ 99 por ano. Um provedor externo pode cobrar à parte.",
  },
  why: {
    title: "Por que quem escreve procura outras opções",
    outage:
      "Uma pessoa no Reddit perguntou para onde ir em busca de inspiração para o livro durante uma queda do site. Em 19 de novembro, o próprio Janitor mandou os usuários para jani.com enquanto tentava recuperar o domínio de sempre. Se o único problema é acessar suas conversas, tente esse endereço primeiro.",
    update: "Aviso de domínio do Janitor",
    voice:
      "Em outra thread, usuários relataram respostas repetidas, detalhes esquecidos e bots escrevendo a fala do próprio usuário. São experiências individuais. Para uma história com muitos personagens, procure memórias editáveis ou um lorebook. Se o bot toma a sua vez, teste a mesma abertura com outro modelo.",
  },
  table: {
    scroll: "Deslize a tabela para ver os preços.",
    title: "Janitor AI e onze alternativas num relance",
    intro:
      "A tabela mostra planos selecionados. Os preços dos concorrentes estão em dólares americanos. Os preços de Kindroid e Nomi vêm da App Store dos EUA. As cotas grátis e os limites são explicados abaixo.",
    fit: "Melhor para",
    price: "Preço ou custo de uso",
  },
  us: {
    fit: "Escolher o modelo para cada cena",
    price: "A partir de {{subPrice}}/mês",
    title: "{{appName}} para cenas que você quer escrever do seu jeito",
    models:
      "Nós operamos o {{appName}}. O catálogo lista {{modelCount}} modelos de chat, incluindo {{uncensored}} opções sem censura. Antes de usar um modelo sem censura, visitantes e titulares de conta precisam confirmar pessoalmente que têm 18 anos ou mais e aceitar respostas sem censura. O consentimento pode ser retirado nas configurações.",
    example: "Um dos modelos sem censura disponíveis é o {{ownModel}}.",
    skills:
      "A habilidade Roleplay pede ao modelo que fique no personagem e deixe as ações do seu personagem com você. Thea e Hermes são habilidades de companhia integradas para uma conversa contínua. Se você só quer navegar por um elenco pronto, o diretório de personagens do Janitor é um ponto de partida mais fácil.",
    limit:
      "Visitantes ganham {{guestCredits}} créditos grátis por mês. Uma conta grátis ganha {{freeCredits}}, ou {{maxCredits}} com a newsletter. Um modelo premium pode consumir essa cota numa cena longa. O chat padrão grátis do Janitor combina mais com você se quiser escrever sem contar respostas.",
    link: "Veja como a habilidade Roleplay funciona",
  },
  list: "Qual alternativa combina com a sua próxima história?",
  heading: "{{name}}: {{fit}}",
  free: {
    janitor: "Chat padrão ilimitado",
    us: "{{guestCredits}} créditos de visitante/mês",
    characterAi: "Estilos básicos ilimitados",
    sillyTavern: "Interface grátis",
    chub: "Depende do backend",
    crushOn: "Ilimitado nos modelos grátis",
    spicy: "Plano grátis",
    venice: "10 prompts de texto/dia",
    nanoGpt: "Um modelo grátis na web",
    horde: "Workers voluntários",
    kindroid: "Prévia limitada",
    nomi: "50 mensagens/dia",
  },
  offers: {
    characterAi: {
      fit: "Chats curtos e filtrados com personagens",
      body: "O ShortSqueak serve para trocas rápidas. O PipSqueak 3 dá mais espaço às cenas, e os dois estilos incluem mensagens grátis ilimitadas. O Lite reduz anúncios e adiciona memórias fixadas. O Character.AI proíbe pornografia, inclusive nos planos pagos.",
    },
    sillyTavern: {
      fit: "Cards de personagem portáteis",
      price: "Software grátis, hardware ou API cobrados à parte",
      body: "Guarde cards de personagem e notas do mundo no seu computador. Combine o SillyTavern com um modelo local para cenas offline, ou conecte um modelo hospedado com uma chave de API. Você instala a interface e fornece o modelo por conta própria.",
    },
    chub: {
      fit: "Mundos compartilhados com lorebooks",
      body: "Um lorebook do Chub pode inserir a história de um lugar só quando o nome dele aparece. Isso economiza contexto para a cena atual. Você precisa escrever as entradas e escolher os gatilhos. O Chub documenta mensagens ilimitadas no plano Mars. Se você usar uma chave de API comercial, quem define a conta é o provedor dela.",
    },
    crushOn: {
      fit: "Personagens prontos por gênero",
      body: "Escolha um personagem e comece sem configurar API. Os modelos grátis permitem chats ilimitados, com 100 créditos mensais para experimentar os modelos Pro. O Standard dá 2.000 créditos por mês. Um crédito rende quantidades diferentes de conversa dependendo do modelo.",
    },
    spicy: {
      fit: "Memórias de personagem editáveis",
      body: "Comece grátis e depois use o Memory Manager pago para fixar uma promessa ou corrigir um detalhe que o personagem insiste em errar. A memória semântica automática começa no True Supporter. Uma assinatura de entrada sozinha não vai recuperar todos os detalhes de uma história longa.",
    },
    venice: {
      fit: "Chat privado e personagens próprios",
      body: "O Pro permite criar e compartilhar personagens e inclui prompts de texto padrão ilimitados. O plano grátis dá dez prompts de texto por dia. Modelos de ponta ainda gastam créditos no Pro, então confira o modelo antes de mergulhar numa cena longa.",
    },
    nanoGpt: {
      fit: "Levar um modelo para outro app",
      body: "Use o mesmo saldo pré-pago na web ou pela API. O Pro cobre modelos abertos elegíveis com uma cota semanal de entrada. O modelo grátis só funciona na web, então conectar seu app de roleplay ao NanoGPT não dá chamadas de API grátis.",
    },
    horde: {
      fit: "Escrever com computação da comunidade",
      price: "Grátis no AI Horde",
      body: "O KoboldAI Lite oferece um editor no navegador com ramificações, notas do mundo e um campo para fatos que o modelo deve sempre ver. Voluntários do AI Horde geram o texto. Dá para escrever sem GPU nem assinatura, mas os modelos disponíveis e o tempo de espera dependem de quem está online.",
    },
    kindroid: {
      fit: "Um companheiro com voz e vídeo",
      body: "Crie uma história de fundo, dê uma voz ao seu companheiro e faça chamadas de vídeo. Combina com uma relação contínua. O teste premium normal de três dias exige um meio de pagamento e renova se você não cancelar. Uma prévia curta grátis é uma oferta separada.",
    },
    nomi: {
      fit: "Um elenco fixo de companheiros",
      body: "O Nomi gira em torno de um companheiro que leva memórias de uma conversa para outra. Chats em grupo deixam seus personagens interagirem. Começar é grátis, com planos pagos para uso mais intenso. Se a ideia é comparar modelos externos no mesmo personagem, o sistema de companheiros do Nomi não é a melhor escolha.",
    },
  },
  faq: {
    title: "Perguntas frequentes",
    free: {
      q: "Qual alternativa me deixa escrever de graça?",
      a: "O Character.AI oferece chat filtrado ilimitado. O CrushOn oferece chat ilimitado nos modelos grátis. O KoboldAI Lite com AI Horde não custa nada por resposta, se você puder esperar um worker voluntário.",
    },
    memory: {
      q: "Qual opção ajuda um personagem a lembrar dos capítulos anteriores?",
      a: "Para um fato que precisa continuar valendo, coloque-o num lorebook do Chub ou no campo de memória do KoboldAI Lite. Para uma relação recorrente, experimente o Nomi. Uma janela de contexto maior, sozinha, ainda pode perder um detalhe quando ele sai dessa janela.",
    },
    move: {
      q: "Preciso abandonar meu personagem do Janitor para trocar de modelo?",
      a: "Não. O guia de proxy do Janitor mostra como conectar outro provedor dentro do chat atual. Para mudar de serviço, veja quais formatos de personagem ele aceita e guarde uma cópia da descrição do seu personagem e das notas da cena.",
    },
  },
  related: {
    character: "Compare alternativas ao Character.AI",
    hub: "Conheça os modelos de IA sem censura",
    sillyTavern: "Alternativas ao SillyTavern online, sem instalar nada",
  },
  cta: {
    title: "Teste uma cena com a habilidade Roleplay",
    start: "Escolher um modelo para roleplay",
  },
};
