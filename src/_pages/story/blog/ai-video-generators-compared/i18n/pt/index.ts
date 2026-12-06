import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gerador de vídeo com IA sem censura? Modelos | {{appName}}",
    description:
      "Existe gerador de vídeo com IA sem censura? A resposta honesta e {{modelCount}} modelos comparados: Kling, Seedance, Veo 3.1, Sora 2, Wan. Preços reais.",
    category: "Comparação de modelos",
    imageAlt: "{{appName}}: geradores de vídeo com IA comparados lado a lado",
    keywords:
      "gerador de vídeo com IA sem censura, melhor gerador de vídeo com IA, gerador de vídeo com IA, Kling vs Seedance, Seedance 2.0, Seedance 2.5, Kling 3.0, Veo 3.1 vs Sora 2, Veo 3.1, Sora 2, Wan 3.0, Hailuo 3, Grok Imagine video, Gemini Omni, Runway Gen-4.5, imagem para vídeo IA, texto para vídeo IA, gerador de vídeo IA sem marca d'água, gerador de vídeo IA preço por segundo, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Comparação de modelos",
    readTime: "10 min de leitura",
    title:
      "Gerador de vídeo com IA sem censura? {{modelCount}} modelos comparados",
    subtitle:
      "Kling vs Seedance, Veo vs Sora, Wan, Hailuo, Grok Imagine e Gemini Omni. Status real dos filtros, preço ao vivo por segundo, duração dos clipes, controle de frames e som.",
  },
  intro: {
    lead: "O {{appName}} tem dois modelos de vídeo sem censura: Seedance 2.5 Uncensored e Seedance 2.5 Flash Uncensored. Depois de você confirmar uma única vez que tem 18 anos, eles mostram nudez e cenas sensuais; sexo explícito ainda sai suavizado. Os outros modelos de vídeo de {{labCount}} laboratórios ficam na nossa categoria aberta, com os filtros dos seus provedores. São {{modelCount}} modelos de vídeo no total, clipes a partir de {{cheapestClipPrice}}, sem marca d'água nossa. Para geração totalmente explícita com o mesmo saldo, temos {{uncensoredImageCount}} modelos de imagem e {{uncensoredChatCount}} modelos de chat sem censura, entre eles modelos abliterados e o UncensoredLM, treinado com livros e documentos banidos da internet convencional.",
    p2: "A seguir: todos os modelos de vídeo ativos lado a lado, direto do nosso registro (entradas, controle de frames, duração, resolução, áudio e preço real por segundo), o melhor para cada tarefa, comparações diretas, como gerar um clipe pelo chat ou pela página do gerador de vídeo, e os limites sem rodeios.",
  },
  table: {
    title: "Todos os {{modelCount}} modelos de vídeo, lado a lado",
    intro:
      "Todos os modelos atuais de {{labCount}} laboratórios, do mais barato por segundo ao mais caro. Os preços incluem nossa margem de {{markup}}%. 1 crédito = {{creditValue}}.",
    colModel: "Modelo",
    colInput: "Entrada",
    colFrames: "Frames",
    colLength: "Duração",
    colResolution: "Resolução",
    colAudio: "Áudio",
    colRate: "Créditos / s",
    colClip: "Clipe no chat",
    i2v: "Texto ou imagem",
    t2v: "Texto",
    v2v: "Texto e vídeo",
    videoAudio: "Vídeo e áudio",
    framesFirst: "Primeiro frame",
    framesFirstLast: "Primeiro e último frame",
    framesNone: "Sem controle de frames",
    secondsFixed: "{{max}} s",
    seconds: "{{min}} a {{max}} s",
    resolutionDefault: "Padrão do provedor",
    audioYes: "Áudio nativo",
    audioNo: "Sem som",
    withImage: "Com imagem: {{credits}}",
    clipValue: "{{credits}} créditos, {{seconds}} s",
    footnote:
      'Créditos / s é a tarifa na resolução padrão do modelo. Quando a resolução muda o preço, a linha menor mostra cada tarifa. "Com imagem" é a tarifa quando uma imagem anexada leva o job para a rota de imagem do modelo. Clipe no chat é o custo de um pedido feito no chat: {{seconds}} segundos pedidos, ajustados para a duração suportada mais próxima.',
    allModels: "Ver todos os modelos com especificações completas",
  },
  picks: {
    title: "O melhor gerador de vídeo com IA para cada tarefa",
    intro:
      "Não existe um único melhor. Existe o que encaixa na cena. Seis tarefas, os modelos certos para cada uma e os fatos concretos de cada um.",
    factLine:
      "{{rate}} créditos/s · até {{max}} s · {{resolution}} · {{audio}} · {{frames}}",
    quality: {
      title: "Melhor qualidade: a cena final",
      body: "Quando o clipe é a entrega. Realismo cinematográfico, física convincente, acabamento. Estes ficam no topo da faixa de preço, então acerte o prompt num modelo barato primeiro e renderize aqui depois.",
    },
    budget: {
      title: "Mais baratos: rascunhos e volume",
      body: "Teste prompts, ajuste o movimento, alimente as redes em volume. Menos detalhe, conta bem menor. A maioria das suas tentativas cabe aqui.",
    },
    long: {
      title: "Clipes mais longos: uma tomada contínua",
      body: "Até {{longestSeconds}} segundos num único clipe. Menos cortes, menos emendas. Defina a duração na página do gerador de vídeo; um pedido pelo chat pede {{seconds}} segundos.",
    },
    frames: {
      title: "Controle de frame inicial e final",
      body: "Você entrega o primeiro e o último frame, e o modelo preenche o movimento entre eles. Transições, revelação de produto, loops limpos. {{lastFrameCount}} modelos aceitam um frame final.",
    },
    audio: {
      title: "Som nativo na mesma geração",
      body: "Imagem e áudio numa só geração: ambiente, efeitos e, em alguns modelos, diálogo. Sem etapa separada de som, sem sincronizar na mão. {{audioCount}} modelos geram som nativo.",
    },
    editing: {
      title: "Especialistas: avatares, lip sync, edição",
      body: "Não servem para cenas novas a partir de um prompt. O Omnihuman 1.5 anima uma pessoa a partir de uma foto e uma faixa de áudio. O Lipsync 2 sincroniza a boca em vídeos existentes com uma nova voz. O Gen4 Aleph edita vídeos existentes: adiciona ou remove objetos, muda o estilo, a iluminação ou o ângulo da câmera.",
    },
  },
  versus: {
    title: "Frente a frente: os confrontos mais buscados",
    intro:
      "Quatro comparações que aparecem o tempo todo. Para que cada modelo foi feito e quando escolher qual.",
    pairTitle: "{{a}} vs {{b}}",
    klingSeedance:
      "{{a}} é a escolha custo-benefício da linha Kling 3: movimento vivo e convincente, áudio nativo, primeiro e último frame, clipes de até {{aMax}} segundos. O porém: o teto é 720p. {{b}} chega a 4K e aceita referências que mantêm personagens recorrentes consistentes entre as cenas. Por segundo: {{aRate}} créditos no {{a}}, {{bRate}} no {{b}}. Rascunhos e clipes para redes: {{a}}. Cenas de história com o mesmo personagem do início ao fim: {{b}}.",
    veoSora:
      "{{a}} é o carro-chefe do Google: realismo cinematográfico, áudio nativo com diálogo e efeitos, primeiro e último frame, imagem como cena de abertura, até 4K. {{b}} é da OpenAI, conhecido pela física convincente. Nesta plataforma ele aceita só texto, só paisagem. Duração máxima: {{aMax}} segundos no {{a}}, {{bMax}} no {{b}}. Por segundo: {{aRate}} créditos contra {{bRate}}. Precisa de som ou de uma imagem inicial: {{a}}. Só prompt de texto, tomada mais longa: {{b}}.",
    hailuoWan:
      "{{a}} aposta na nitidez: saída em 2K, áudio nativo, primeiro e último frame, clipes de até {{aMax}} segundos. {{b}} aposta na duração: até {{bMax}} segundos numa tomada, áudio nativo, controle de frames, de 480p a 1080p, além de uma opção barata em 480p para rascunhos. Por segundo: {{aRate}} créditos no {{a}}, {{bRate}} no {{b}}. Cenas curtas e nítidas: {{a}}. Tomadas longas gastando pouco: {{b}}.",
    grokGemini:
      "{{a}} é da xAI: de 480p a 1080p, primeiro frame opcional, sem som, clipes de até {{aMax}} segundos. {{b}} é do Google: áudio nativo, primeiro e último frame, de 360p até 4K, clipes de até {{bMax}} segundos. Por segundo: {{aRate}} créditos contra {{bRate}}. Som e controle de frames: {{b}}. Clipes rápidos e sem som, de qualquer duração a partir de um segundo: {{a}}.",
    verdict:
      "Nenhum modelo vence em todas as tarefas. Comece barato: {{cheapestName}} custa {{minRate}} créditos por segundo. Precisa de som? {{audioCount}} modelos geram nativamente. Precisa fixar o final? {{lastFrameCount}} aceitam um frame final. Pague o premium só pelo render que você vai guardar.",
  },
  chat: {
    title: "Gere um vídeo em qualquer chat",
    intro:
      "Sem app separado, sem conta nova. Peça em qualquer chat no {{appName}} e a IA chama o gerador de vídeo para você.",
    steps: {
      ask: {
        title: "Descreva a cena",
        body: 'Assunto, movimento, câmera, clima. Palavras simples. "Uma raposa corre pela neve fresca ao amanhecer, travelling baixo." A IA transforma isso num pedido de geração.',
      },
      model: {
        title: "Use o padrão ou escolha um modelo",
        body: 'A configuração de vídeo da sua skill escolhe o modelo, {{defaultModel}} se você não mudou. Quer outro? Diga no prompt: "use Kling 3.0". A IA repassa esse modelo.',
      },
      image: {
        title: "Anexe uma imagem para animá-la",
        body: "Solte uma imagem e ela vira o frame de abertura. Isso é imagem para vídeo. Se o seu modelo não aceita imagens, o job vai para a rota de imagem desse modelo ou para o modelo mais barato que aceite uma.",
      },
      lastFrame: {
        title: "Fixe o último frame",
        body: "Anexe uma segunda imagem e diga que ela é o final. O modelo anima de uma até a outra. Funciona em {{lastFrameCount}} modelos, e os dois frames precisam ser imagens. Você também pode adicionar imagens, áudio ou vídeo como referência para guiar o visual.",
      },
      result: {
        title: "Assista e guarde",
        body: "O clipe toca direto no chat e fica salvo no seu próprio armazenamento. Em chats anônimos, ele fica vinculado à sua sessão do navegador. Conte com cerca de um minuto a vários minutos por clipe.",
      },
    },
    toolPage:
      "Uma ressalva. No chat, a IA não define duração, resolução nem proporção: todo clipe do chat pede {{seconds}} segundos na resolução padrão do modelo. Quer controle total? A página do gerador de vídeo define modelo, duração, proporção, resolução, primeiro e último frame e prompt negativo.",
    toolLink: "Abrir o gerador de vídeo",
  },
  pricing: {
    title: "Quanto custa vídeo com IA aqui",
    intro:
      "Créditos por segundo vezes segundos. Essa é a fórmula inteira. Um único saldo paga todos os modelos.",
    perSecond:
      "Cada modelo tem uma tarifa por segundo: o preço do provedor mais nossa margem de {{markup}}%, arredondado para cima ao décimo de crédito. 1 crédito = {{creditValue}}.",
    cheapest:
      "Clipe de chat mais barato agora: {{cheapestClipName}}, {{cheapestClipCredits}} créditos ({{cheapestClipPrice}}). Menor tarifa: {{cheapestName}}, {{minRate}} créditos por segundo.",
    priciest:
      "Clipe de chat mais caro: {{priciestClipName}}, {{priciestClipCredits}} créditos ({{priciestClipPrice}}). Maior tarifa: {{priciestName}}, {{maxRate}} créditos por segundo.",
    resolution:
      "Resolução maior custa mais por segundo nos modelos que cobram por resolução. A tabela mostra essas tarifas.",
    failed:
      "Os créditos só saem depois que o clipe é entregue. Job com falha, prompt recusado, timeout: você não paga nada.",
    reported:
      "Rotas servidas pelo OpenRouter cobram o custo real informado pelo provedor mais a margem, então a cobrança final pode ficar um pouco diferente da tabela.",
    sub: "Planos mensais: quatro tamanhos, a partir de {{subCredits}} créditos por {{subPrice}}.",
    pack: "Pacotes de créditos: uma recarga para assinantes, {{packCredits}} créditos por {{packPrice}}. Nunca expiram. Aceitamos agora: {{payment}}.",
    link: "Ver planos e pacotes de créditos",
  },
  watermark: {
    title: "Vídeo com IA sem marca d'água",
    intro:
      "O {{appName}} não carimba nada no seu clipe. Você recebe o arquivo bruto.",
    ours: "Sem marca d'água, sem logo, sem sobreposição nossa. Você baixa o vídeo exatamente como o modelo entregou.",
    provenance:
      "Alguns laboratórios inserem por conta própria marcas de procedência invisíveis ou metadados. O Google coloca SynthID na saída dos seus modelos de vídeo. A OpenAI anexa metadados C2PA aos clipes do Sora. Isso vem do laboratório, não da gente.",
    storage:
      "Todo clipe fica salvo no seu próprio armazenamento. Em chats anônimos, ele pertence à sua sessão do navegador.",
  },
  limits: {
    title: "Os limites, sem rodeios",
    intro:
      "Vídeo é o modo difícil da IA generativa. Conheça os limites antes de gastar.",
    time: "Um clipe leva de cerca de um minuto a vários minutos. Jobs longos podem dar timeout, e timeout não custa nada.",
    cost: "Vídeo é o tipo de mídia mais caro no {{appName}}. Faça o rascunho num modelo barato e renderize a versão final num premium.",
    filters:
      "A maioria dos modelos de vídeo vem de grandes laboratórios e roda com a moderação do provedor. Conteúdo sexual explícito, figuras públicas reais, menores ou violência podem ser recusados lá. A recusa é do provedor, não nossa, e não custa nada. Os dois modelos Seedance 2.5 Uncensored tiram o filtro de nudez, mas a checagem de saída da ByteDance ainda pode barrar um clipe, também sem custo.",
    chatControls:
      "No chat, duração, resolução e proporção ficam no padrão. A página do gerador de vídeo libera todas essas opções.",
    snap: "Cada modelo suporta seu próprio conjunto de durações. O pedido é ajustado para a mais próxima, então alguns clipes do chat saem um pouco mais curtos ou mais longos que {{seconds}} segundos.",
    legacy:
      "{{legacyCount}} modelos mais antigos ficaram fora desta tabela. Eles continuam na lista completa de modelos.",
    callout:
      "Nossos modelos de vídeo sem censura são o Seedance 2.5 Uncensored e sua versão Flash: nudez e cenas sensuais sim, sexo explícito suavizado. Todo outro modelo de vídeo roda com os filtros do seu provedor.",
  },
  faq: {
    title: "Perguntas frequentes",
    best: {
      q: "Qual é o melhor gerador de vídeo com IA?",
      a: "O que encaixa na cena. Realismo cinematográfico com som: Veo 3.1. Tomadas longas e contínuas: Wan 3.0 ou Seedance 2.5. Personagens consistentes entre cenas: Seedance 2.0. Rascunhos baratos: {{cheapestName}}. Uma pessoa falando a partir de uma foto: Omnihuman 1.5. Todos os {{modelCount}} rodam num único saldo do {{appName}}, então você troca a cada clipe.",
    },
    klingVsSeedance: {
      q: "Kling vs Seedance: qual é melhor?",
      a: "Tarefas diferentes. O Kling 3.0 Std é a escolha custo-benefício: movimento vivo, áudio nativo, controle de frames, limitado a 720p. O Seedance 2.0 custa mais por segundo e chega a 4K, com referências que mantêm um personagem consistente de cena em cena. Rascunhe no Kling, finalize as cenas de história no Seedance.",
    },
    imageToVideo: {
      q: "Como transformar uma imagem em vídeo com IA?",
      a: "Anexe a imagem em qualquer chat e descreva o movimento. Ela vira o frame de abertura. {{i2vCount}} de {{modelCount}} modelos aceitam imagem direto; se o seu não aceita, o job vai para uma rota que aceite. Nos modelos compatíveis, adicione uma segunda imagem como frame final.",
    },
    watermark: {
      q: "Existe gerador de vídeo com IA sem marca d'água?",
      a: "Sim. O {{appName}} não adiciona marca d'água, logo nem sobreposição. Você baixa o arquivo bruto. Alguns laboratórios inserem marcas invisíveis por conta própria: o SynthID do Google nos seus modelos de vídeo, metadados C2PA nos clipes do Sora da OpenAI.",
    },
    cost: {
      q: "Quanto custa gerar vídeo com IA?",
      a: "De {{cheapestClipPrice}} a {{priciestClipPrice}} por clipe de chat agora, dependendo do modelo. Cada modelo tem uma tarifa por segundo: preço do provedor mais {{markup}}% de margem. 1 crédito = {{creditValue}}. Jobs com falha não custam nada.",
    },
    free: {
      q: "Dá para fazer vídeos com IA de graça?",
      a: "Contas novas recebem créditos grátis. Vídeo é uma das coisas mais caras que você pode gerar, então eles cobrem no máximo alguns clipes. O clipe mais barato agora é {{cheapestClipName}}, por {{cheapestClipCredits}} créditos. Depois disso: um plano, a partir de {{subPrice}} por mês.",
    },
    length: {
      q: "Qual a duração máxima de um vídeo com IA?",
      a: "Até {{longestSeconds}} segundos num clipe, no {{longestName}}. A maioria dos modelos para bem antes. Um pedido pelo chat pede {{seconds}} segundos; defina uma duração maior na página do gerador de vídeo.",
    },
    uncensored: {
      q: "Existe gerador de vídeo com IA sem censura?",
      a: "Sim, para nudez e cenas sensuais: Seedance 2.5 Uncensored e Seedance 2.5 Flash Uncensored, depois de você confirmar uma única vez que tem 18 anos. Sexo explícito sai suavizado, e não vamos fingir o contrário. Os outros modelos de vídeo ficam na nossa categoria aberta, com os filtros dos seus provedores. Para conteúdo totalmente explícito, use nossos {{uncensoredImageCount}} modelos de imagem ou {{uncensoredChatCount}} modelos de chat sem censura (modelos abliterados mais o UncensoredLM).",
    },
    imageLink:
      "Gerador de imagens com IA sem censura: modelos e preços ao vivo",
    abliteratedLink: "Modelos abliterados online: teste no navegador",
    noSignUpLink:
      "Chat de IA sem censura e sem cadastro: créditos de visitante",
    apiLink: "API de IA sem censura: compatível com OpenAI e Anthropic",
    faqLink: "FAQ de IA sem censura: respostas diretas",
    modelsLink: "Ver todos os modelos com especificações e preços",
    pricingLink: "Ver planos e preços",
  },
  partners: {
    body: "Faz conteúdo de vídeo com IA? O programa de parceiros do {{appName}} te paga uma parte recorrente de cada pagamento que você indicar.",
    link: "Entrar no programa de parceiros",
  },
  cta: {
    title: "Escolha um modelo. Gere a cena.",
    subtitle:
      "Controle total na página do gerador de vídeo: modelo, duração, proporção, resolução, frames. Ou só peça em qualquer chat no {{appName}}.",
    generate: "Gerar um vídeo",
    models: "Ver todos os modelos",
  },
};
