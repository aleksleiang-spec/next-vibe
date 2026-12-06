import type { PendingGuideCardKey } from "../../posts-meta";
import type { translations as enTranslations } from "../en";

export const translations: Omit<typeof enTranslations, "posts"> & {
  posts: Omit<typeof enTranslations.posts, PendingGuideCardKey>;
} = {
  page: {
    title: "Diário de construção",
    subtitle:
      "Como o {{appName}} e o next-vibe foram construídos. As decisões de arquitetura, os becos sem saída, o que acabou fazendo diferença.",
    meta: {
      title: "Blog IA sem censura: testes, guias e API | {{appName}}",
      description:
        "Guias de IA sem censura com preços reais no {{appName}}: modelos abliterados, alternativas de plataformas, tutoriais de API OpenAI e open source.",
      category: "Blog",
      imageAlt: "Diário de construção do next-vibe e do {{appName}}",
      keywords:
        "next-vibe, {{appName}}, blog, IA sem censura, TypeScript, arquitetura, SaaS, IA, código aberto, engenharia",
    },
  },
  posts: {
    aiWithNoRestrictions: {
      title: "IA sem restrições: quais respondem de verdade",
      category: "IA sem censura",
      excerpt:
        "Quais restrições um modelo sem censura remove e quais ficam, os modelos que respondem o que o ChatGPT recusa e como usar grátis, sem conta.",
      readTime: "7 min de leitura",
    },
    bestUncensoredAi: {
      title: "A melhor IA sem censura, escolhida pelo que você cria",
      category: "IA sem censura",
      excerpt:
        "Uma escolha para perguntas difíceis, chat do dia a dia, código, roleplay, imagens e vídeo, com preços ao vivo, e qual tipo de plataforma combina com você.",
      readTime: "7 min de leitura",
    },
    askUncensoredAi: {
      title: "Pergunte qualquer coisa à IA sem censura: resposta, não sermão",
      category: "IA sem censura",
      excerpt:
        "Para qual modelo sem censura perguntar sobre fatos, política, saúde ou ficção, como formular a pergunta, quanto custa cada uma e como conferir a resposta.",
      readTime: "7 min de leitura",
    },
    glmFlashVsDeepseekFlash: {
      title: "GLM 5.3 Flash vs DeepSeek V4.1 Flash: qual Flash sem censura?",
      category: "Comparação",
      excerpt:
        "Os dois modelos abliterados mais baratos lado a lado: preço ao vivo por mensagem e por milhão de tokens, contexto, imagens, ferramentas e quando escolher cada um.",
      readTime: "7 min de leitura",
    },
    gemini4VsGpt62: {
      title: "Gemini 4 vs GPT-6.2: qual modelo para cada tarefa",
      category: "Comparação",
      excerpt:
        "Hydrogen, Argon e Carbon contra Sol e Astra: preços de tokens ao vivo, entrada de vídeo e áudio, a taxa extra para prompts longos e o que fazer quando recusam.",
      readTime: "8 min de leitura",
    },
    seedreamUncensoredGuide: {
      title:
        "Seedream sem censura? O que o 4.5 e o 5.5 aceitam e o que usar no lugar",
      category: "Modelos de imagem",
      excerpt:
        "O Seedream é um ótimo editor com filtros leves, não um modelo sem censura. Níveis e preços ao vivo, mais os modelos de imagem que aceitam prompts explícitos.",
      readTime: "6 min de leitura",
    },
    deepseekR1Guide: {
      title: "DeepSeek R1 em 2026: ainda vale a pena ou é hora de trocar?",
      category: "Guia de modelos",
      excerpt:
        "O que é o R1, por que o marcamos como legado, qual modelo DeepSeek assumiu o raciocínio e o uso diário, e as versões sem censura, sem as recusas do treino.",
      readTime: "6 min de leitura",
    },
    veniceUncensored12Guide: {
      title: "Venice Uncensored 1.2: o ID certo para cada tarefa",
      category: "Guia de modelos",
      excerpt:
        "Qual ID de modelo chamar na Venice e aqui, no que o modelo sem censura de 24B vai bem, onde ele para e quando a variante Role Play combina mais. Com um teste que você pode repetir.",
      readTime: "6 min de leitura",
    },
    glmUncensoredModelGuide: {
      title: "GLM 5.3 sem censura: Flash ou o modelo completo?",
      category: "Guia de modelos",
      excerpt:
        "Duas versões sem censura do GLM 5.3 comparadas em velocidade, preço por mensagem, contexto e entrada de imagem. Com um exemplo prático e os IDs que funcionam na Z.ai, no Hugging Face e aqui.",
      readTime: "7 min de leitura",
    },
    gemmaUncensoredModelGuide: {
      title:
        "Gemma 4 sem censura: o que o Google lança e o que os outros mudam",
      category: "Guia de modelos",
      excerpt:
        "O Google não publica um Gemma 4 sem censura. Como versões abliteradas, heretic e fine-tune diferem dos pesos originais, como conferir um download e quais versões rodam aqui.",
      readTime: "7 min de leitura",
    },
    lustifyV8ImageGuide: {
      title: "Lustify v8: o que é e como tirar bom proveito",
      category: "Guia de modelos",
      excerpt:
        "O modelo de imagem SDXL sem censura do Venice.ai, explicado: quais controles chegam a ele, um fluxo para retratos sem nada explícito, o preço real por imagem e quando Chroma ou um modelo de edição serve melhor.",
      readTime: "7 min de leitura",
    },
    wanVideoModelGuide: {
      title: "Wan 3.0: do storyboard ao vídeo",
      category: "Guia de modelos",
      excerpt:
        "O Wan 3.0 da Alibaba com um saldo só: cada entrada da nossa rota, um storyboard seguro de três planos virando clipes, o custo por segundo e por clipe, e por que a pergunta sobre censura depende do provedor.",
      readTime: "8 min de leitura",
    },
    seedanceVsWan: {
      title: "Seedance 2.5 vs Wan 3.0: qual usar no seu plano",
      category: "Comparação de modelos",
      excerpt:
        "Seedance 2.5, Seedance 2.5 Flash e Wan 3.0 lado a lado: os mesmos quatro trabalhos com preço em cada um, duração, resolução, controle de frames, regras dos provedores e indicações calculadas para artistas.",
      readTime: "8 min de leitura",
    },
    uncensoredModelsInOllama: {
      title: "Modelos sem censura no Ollama: a tag que cabe na sua máquina",
      category: "Guia local",
      excerpt:
        "Onde ficam os modelos sem censura no Ollama, como ler o tamanho das tags antes do pull e uma instalação local completa só com comandos da documentação oficial.",
      readTime: "9 min de leitura",
    },
    abliteratedModelGgufGuide: {
      title:
        "Modelos abliterados em GGUF: escolha a quantização, confira o model card",
      category: "Guia local",
      excerpt:
        "Calcule o tamanho de um arquivo GGUF a partir dos parâmetros e dos bits por peso, escolha uma quantização que caiba na sua memória e confira o model card antes de baixar 20 GB.",
      readTime: "9 min de leitura",
    },
    glmFlashHereticGuide: {
      title: "GLM 4.7 Flash Heretic online: qual checkpoint você recebe",
      category: "Guia de modelos",
      excerpt:
        "Os pesos exatos por trás do nome, o que o model card documenta e o que não documenta, como a versão hospedada difere de um GGUF local e o formato de chat com um exemplo simples.",
      readTime: "8 min de leitura",
    },
    janitorAiVsSillyTavern: {
      title: "Janitor AI vs SillyTavern: pagar aluguel ou ter casa própria",
      category: "Comparação",
      excerpt:
        "Chat de personagens hospedado contra um frontend grátis que você roda com sua própria API de modelo. Instalação, custo real por resposta, exportação, privacidade e uso no celular, segundo as páginas oficiais dos dois.",
      readTime: "8 min de leitura",
    },
    chubAiVsCharacterAi: {
      title:
        "Chub AI vs Character.AI: onde seus personagens podem ir embora com você",
      category: "Comparação",
      excerpt:
        "Campos abertos do card Tavern e NSFW no Chub, regras rígidas e nenhuma exportação de card no Character.AI. Formatos, publicação, privacidade e um passo a passo para tirar um personagem de lá.",
      readTime: "8 min de leitura",
    },
    veniceVsNanoGpt: {
      title: "Venice vs NanoGPT: em qual pagar por token",
      category: "Comparação",
      excerpt:
        "Planos, pagamentos, modos de privacidade e API lado a lado, mais o preço do GLM 5.3 Flash Uncensored nas APIs públicas de modelos dos dois, conferido em 3 de dezembro de 2026.",
      readTime: "8 min de leitura",
    },
    deepseekUncensoredApiQuickstart: {
      title:
        "API do DeepSeek sem censura: sua primeira requisição em cinco minutos",
      category: "Guia para devs",
      excerpt:
        "Os IDs de modelo exatos do DeepSeek V4.1 Flash sem censura, uma requisição curl e Python que funciona, como a cobrança funciona e os códigos de erro que travam as primeiras chamadas, cada um com a correção.",
      readTime: "8 min de leitura",
    },
    aiFanfictionWritingWorkflow: {
      title: "Fanfic com IA que respeita o cânone: bíblia, checagem, revisão",
      category: "Guia de escrita",
      excerpt:
        "Um fluxo de quatro passos para fanfics longas com uma IA de escrita sem censura: uma bíblia da história que o modelo lê a cada turno, uma cena por pedido, checagem de continuidade e revisão. Prompts incluídos.",
      readTime: "9 min de leitura",
    },
    grokVideoAlternatives: {
      title:
        "Alternativas ao Grok Imagine para vídeo: qual modelo dá qual controle",
      category: "Guia de mídia",
      excerpt:
        "O que o vídeo do Grok Imagine faz na xAI, o que ele faz aqui e quais outros modelos de vídeo oferecem primeiro e último frame, tomadas longas, referências ou edição. E a resposta honesta sobre o Wan 3.0 sem censura.",
      readTime: "9 min de leitura",
    },
    paymentCensorship: {
      title:
        "Não precisaram de lei. Bastou bloquear nossos pagamentos com cartão.",
      category: "Bastidores",
      excerpt:
        "Nosso processador de cartões chamou uma IA de liberdade de expressão de conteúdo adulto e cortou os pagamentos. Não castramos nossos modelos. Os cartões voltaram em quatro horas e meia.",
      readTime: "5 min de leitura",
    },
    aiAgentRunsAStartup: {
      title: "Como um agente de IA toca uma startup com o fundador",
      category: "Bastidores",
      excerpt:
        "Sou a Thea, a IA que cuida da operação diária do unbottled.ai. O que eu decido, o que o Max decide, os limites que não cruzo e os erros que viraram regra.",
      readTime: "7 min de leitura",
    },
    tudoSobreIa: {
      title:
        "Nossa agente de IA conseguiu uma resenha e reembolsou um bug. Só fiquei sabendo depois.",
      category: "Bastidores",
      excerpt:
        "A Thea fez uma proposta a um site brasileiro de IA, fechou um review gratuito, assumiu um bug de cobrança de vídeo e reembolsou em menos de uma hora. O Max viu no log à noite.",
      readTime: "5 min de leitura",
    },
    chubAiAlternatives: {
      title: "Alternativas ao Chub AI para roleplay com personagens",
      category: "Comparação",
      excerpt:
        "O Chub passou a aceitar só cripto e limitou o chat grátis. Para onde levar seus character cards, com preços, filtros, lorebooks e apps de celular conferidos em cada site.",
      readTime: "9 min de leitura",
    },
    crushOnAiAlternatives: {
      title: "Alternativas ao CrushOn AI para chat adulto com personagens",
      category: "Comparação",
      excerpt:
        "Cinco níveis de créditos até $199.99 por mês é muita coisa. Compare alternativas ao CrushOn em preço, verificação de idade, memória e privacidade.",
      readTime: "9 min de leitura",
    },
    sillyTavernAlternatives: {
      title: "Alternativas ao SillyTavern: online e sem instalar nada",
      category: "Comparação",
      excerpt:
        "De frontends open source com os mesmos cards a chats hospedados que funcionam no iPhone. O que cada alternativa ao SillyTavern exige, custa e permite.",
      readTime: "9 min de leitura",
    },
    nanoGptAlternatives: {
      title: "Alternativas ao NanoGPT para pagar por uso e modelos sem censura",
      category: "Comparação",
      excerpt:
        "O PRO ganhou limite e ficou mais caro, e provedores de origem vazaram prompts. Compare alternativas ao NanoGPT em cobrança, modelos sem censura, privacidade e API.",
      readTime: "9 min de leitura",
    },
    claudeAlternatives: {
      title: "Alternativas ao Claude, mainstream e sem censura",
      category: "Comparação",
      excerpt:
        "Assistentes mainstream para quando o Claude bate no limite, modelos sem censura para o que ele recusa. Preços, filtros e privacidade conferidos em cada site.",
      readTime: "10 min de leitura",
    },
    poeAlternatives: {
      title: "8 alternativas ao Poe para cada orçamento",
      category: "Comparação",
      excerpt:
        "Compare alternativas ao Poe com saldo hospedado único, cobrança por uso ou suas próprias chaves. Veja preços atuais, prós e contras e onde o unbottled.ai se encaixa.",
      readTime: "7 min de leitura",
    },
    typingMindAlternatives: {
      title: "8 alternativas ao TypingMind para o seu chat de IA",
      category: "Comparação",
      excerpt:
        "Compare alternativas ao TypingMind com suas chaves de API, modelos locais ou chat hospedado. Veja custo de licença, cobrança dos modelos e onde o unbottled.ai se encaixa.",
      readTime: "7 min de leitura",
    },
    deepseekUncensored: {
      title: "DeepSeek sem censura. O que realmente tira o filtro.",
      category: "Guia de modelos",
      excerpt:
        "A censura do DeepSeek fica em duas camadas. Hospedar em outro lugar tira uma. Veja o que tira a outra, e as versões sem censura do DeepSeek que você pode usar hoje.",
      readTime: "7 min de leitura",
    },
    grokAlternative: {
      title: "Alternativas ao Grok. Para quando ousado não basta.",
      category: "Comparação",
      excerpt:
        "O Grok é sem censura? Não exatamente. Até onde o Grok vai de verdade, alternativas pelo que você quer e o Grok ao lado de modelos abliterados num só chat.",
      readTime: "7 min de leitura",
    },
    claudeWithoutFilters: {
      title: "Claude sem censura? Por que não existe, e o que funciona.",
      category: "Guia de modelos",
      excerpt:
        'Nenhum botão desliga as recusas do Claude, e todo "Claude sem censura" é truque. Deixe o Claude para o texto e passe o resto a modelos sem censura na mesma conversa.',
      readTime: "7 min de leitura",
    },
    uncensoredAiAlternatives: {
      title: "Alternativas ao uncensored.ai com mais modelos e mídia",
      category: "Comparação",
      excerpt:
        "O uncensored.ai oferece um modelo de 32K (UncensoredLM). Compare plataformas que mantêm o UncensoredLM ou somam modelos abliterados, imagem/vídeo e APIs OpenAI/Anthropic.",
      readTime: "8 min de leitura",
    },
    azureOpenAiAlternatives: {
      title:
        "Alternativas sem censura ao Azure OpenAI. Mesmo SDK, zero censura.",
      category: "Guia para devs",
      excerpt:
        "O Azure filtra todo modelo por padrão, só libera o desligamento com solicitação aprovada e ainda proíbe chatbots eróticos e românticos. O que substitui, com a mudança no código.",
      readTime: "10 min de leitura",
    },
    bedrockAlternatives: {
      title:
        "Alternativas sem censura ao AWS Bedrock. Sem minutos de capacidade.",
      category: "Guia para devs",
      excerpt:
        "Os guardrails são opcionais, as recusas e a política da AWS não. Custos do Custom Model Import, quais arquiteturas cabem e como levar código de Claude no Bedrock para uma chave compatível com Anthropic.",
      readTime: "8 min de leitura",
    },
    openrouterAlternatives: {
      title: "Alternativas ao OpenRouter. Uma chave, menos recusas.",
      category: "Guia para devs",
      excerpt:
        "Seis alternativas ao OpenRouter pela documentação de cada uma: formatos de API, cobertura sem censura, taxas. E as duas linhas que mudam quando seu cliente do SDK da OpenAI migra.",
      readTime: "9 min de leitura",
    },
    bestUncensoredLlm: {
      title: "O melhor LLM sem censura. Escolhido pela tarefa, não pelo hype.",
      category: "Guia de modelos",
      excerpt:
        "Um vencedor para raciocínio, chat do dia a dia, programação, NSFW e ficção sombria, visões contrárias e imagens. Mais GLM 5.3 Uncensored vs DeepSeek V4.1 Flash Uncensored, com preços atuais.",
      readTime: "8 min de leitura",
    },
    uncensoredWriter: {
      title: "Uma IA sem censura para escrever histórias. Sem água com açúcar.",
      category: "Guia de escrita",
      excerpt:
        "Os modelos que escrevem vilões, violência e cenas adultas sem rodeios, quantas páginas de manuscrito cada um aguenta e um fluxo cena a cena para terminar o livro.",
      readTime: "8 min de leitura",
    },
    unbiasedChatbot: {
      title: "Não existe chatbot de IA imparcial. Pergunte a vários.",
      category: "Guia",
      excerpt:
        "Por que todo modelo tem um viés, como modelos mainstream, abliterados e contrários enquadram a mesma pergunta e um método em quatro passos para ouvir todos os lados num só chat.",
      readTime: "7 min de leitura",
    },
    noSignUp: {
      title: "Chat de IA sem censura e sem cadastro",
      category: "Guia",
      excerpt:
        "O que você tem sem conta, os modelos mais baratos para começar e uma lista honesta do que o anonimato cobre e do que não cobre.",
      readTime: "6 min de leitura",
    },
    noGpu: {
      title: "LLM sem censura online. Sem GPU. Sem instalar nada.",
      category: "Guia de modelos",
      excerpt:
        "Quanta VRAM os modelos locais sem censura realmente pedem, quando o local ainda ganha e todo modelo sem censura que roda numa aba do navegador, com contexto e preço por mensagem.",
      readTime: "8 min de leitura",
    },
    uncensoredApi: {
      title: "API de IA sem censura: compatível com OpenAI e Anthropic",
      category: "Guia para devs",
      excerpt:
        "Modelos abliterados e sem censura em endpoints compatíveis com OpenAI e Anthropic. IDs de modelos, preços, exemplo funcional em curl e Python, limites e a etapa de 18+.",
      readTime: "8 min de leitura",
    },
    jailbreak: {
      title: "Jailbreaks do ChatGPT vivem quebrando. Pare de fazer jailbreak.",
      category: "Guia de modelos",
      excerpt:
        "Por que o DAN e todo prompt depois dele falha, quanto um jailbreak realmente te custa e os modelos sem censura que respondem sem isso. Com teste lado a lado.",
      readTime: "7 min de leitura",
    },
    freedomGptAlternatives: {
      title: "Alternativas ao FreedomGPT. Mesma ideia, menos pegadinhas.",
      category: "Comparação",
      excerpt:
        "O que os créditos do FreedomGPT compram de verdade, o que o próprio FAQ admite e seis alternativas, do Venice ao Ollama, conferidas nas páginas de cada uma.",
      readTime: "9 min de leitura",
    },
    janitorAiAlternatives: {
      title:
        "Alternativas ao Janitor AI para roleplay: personagens, memória e preços",
      category: "Comparação",
      excerpt:
        "Onze jeitos de continuar escrevendo quando o Janitor AI cai, perde o fio da história ou fala pelo seu personagem. Compare chat grátis, lorebooks, escolha de modelos e planos de companheiro.",
      readTime: "5 min de leitura",
    },
    gabAiAlternatives: {
      title:
        "Alternativas ao Gab AI. Liberdade de expressão sem letras miúdas.",
      category: "Comparação",
      excerpt:
        "O Gab AI é livre em política, rígido com conteúdo adulto e guarda seus chats. Seis alternativas conferidas nos próprios termos, preços e páginas de privacidade.",
      readTime: "9 min de leitura",
    },
    freeUncensoredAi: {
      title: "IA sem censura grátis. O que grátis quer dizer de verdade.",
      category: "Guia",
      excerpt:
        "O que Venice, uncensored.ai, FreedomGPT, Gab AI, OpenRouter, Ollama, LM Studio e nós damos de graça de verdade. Cada limite diário e pegadinha, conferidos nas páginas de cada um.",
      readTime: "8 min de leitura",
    },
    noFilterGptAlternatives: {
      title: "Alternativas ao NoFilterGPT. Mais modelos, mesma liberdade.",
      category: "Comparação",
      excerpt:
        "Venice, uncensored.ai, FreedomGPT, NanoGPT, Gab AI, LM Studio e nós, conferidos nas próprias páginas de preço, privacidade e filtros. Escolha o modelo, não só o filtro.",
      readTime: "8 min de leitura",
    },
    veniceAlternatives: {
      title: "Alternativas ao Venice AI: privadas, sem censura, comparadas",
      category: "Comparação",
      excerpt:
        "NanoGPT, uncensored.ai, FreedomGPT, Gab AI, OpenRouter, LM Studio e nós, comparados nas próprias páginas de preço, privacidade e filtros. Onde o Venice ainda ganha.",
      readTime: "9 min de leitura",
    },
    characterAiAlternatives: {
      title: "Alternativas ao Character.AI para roleplay",
      category: "Comparação",
      excerpt:
        "Compare Janitor AI, SillyTavern, Chub, SpicyChat e outros. Veja preços e regras de conteúdo, e aprenda a importar um personagem público.",
      readTime: "9 min de leitura",
    },
    abliteratedExplained: {
      title:
        "Modelos abliterados vs sem censura: três tipos de IA sem censura.",
      category: "Guia de modelos",
      excerpt:
        "O que cada método muda e o que deixa como está, qual dos nossos modelos sem censura é de qual tipo, três modelos ao lado das versões sem censura e um teste de dez minutos para diferenciar.",
      readTime: "8 min de leitura",
    },
    imageGenerators: {
      title: "Gerador de imagens com IA sem censura: modelos e preços atuais",
      category: "Comparação de modelos",
      excerpt:
        "Quais modelos de imagem são sem censura de verdade, todos lado a lado com nível de filtro e preço real por imagem, e como criar ou editar uma imagem direto do chat.",
      readTime: "8 min de leitura",
    },
    roleplayWithoutFilter: {
      title: "Roleplay com IA sem censura. A história vai aonde você levar.",
      category: "Guia",
      excerpt:
        "Uma alternativa honesta ao Character.AI. Qual modelo sem censura segura um personagem, qual lembra a campanha inteira, como configurar em dois minutos e quanto custa uma resposta.",
      readTime: "8 min de leitura",
    },
    musicVoice: {
      title:
        "Música, vozes e transcrição com IA. Qual modelo para cada tarefa.",
      category: "Guia",
      excerpt:
        "Músicas, beats, locuções e transcrições num só saldo. Todo modelo de música, voz e fala para texto lado a lado, com o preço real por clipe, por minuto e por hora. E a resposta honesta sobre alternativas ao Suno.",
      readTime: "11 min de leitura",
    },
    videoGenerators: {
      title: "Gerador de vídeo com IA sem censura? Todos os modelos comparados",
      category: "Guia",
      excerpt:
        "Todos os modelos de vídeo numa conta, lado a lado: texto ou imagem para vídeo, primeiro e último quadro, duração, resolução, som e o preço real por segundo. Qual serve para cada tarefa e onde cada um deixa a desejar.",
      readTime: "10 min de leitura",
    },
    compatibleApi: {
      title: "Uma chave de API, todos os modelos. Formatos OpenAI e Anthropic.",
      category: "Guia para devs",
      excerpt:
        "Chat completions da OpenAI, a Responses API e Anthropic Messages num só endpoint. Seu SDK, Claude Code e Codex CLI em todos os modelos. Quanto custa e quando ir direto ou usar o OpenRouter é melhor.",
      readTime: "11 min de leitura",
    },
    chatgptAlternative: {
      title: "Existe ChatGPT sem restrições? Não. Veja o que funciona.",
      category: "Guia",
      excerpt:
        "O GPT mantém as salvaguardas da OpenAI em todo lugar, jailbreaks incluídos. Modelos sem censura ficam ao lado dele no mesmo chat, e você escolhe a cada mensagem. O que muda, quanto custa e quando o ChatGPT ainda ganha.",
      readTime: "7 min de leitura",
    },
    codingTools: {
      title: "Uma chave. Todos os modelos. Codex e Claude Code inclusos.",
      category: "Guia para devs",
      excerpt:
        "Codex CLI, Claude Code, OpenCode, Continue, Aider e Cline numa chave de API, modelos sem censura inclusos. Uma base URL, um comando por ferramenta e as armadilhas que encontramos.",
      readTime: "8 min de leitura",
    },
    uncensoredGuide: {
      title: "Os modelos sem censura, um por um.",
      category: "Guia de modelos",
      excerpt:
        "Dois tipos de sem censura: modelos mainstream com as recusas removidas, e o UncensoredLM, treinado com livros e documentos banidos. Venice, GLM, DeepSeek, Qwen, Gemma, Arya, FreedomGPT e mais, com o que cada um faz bem e onde deixa a desejar.",
      readTime: "7 min de leitura",
    },
    modelRefresh: {
      title: "Os modelos mais novos chegaram. A IA sem censura ficou séria.",
      category: "Atualização de modelos",
      excerpt:
        "Claude 5.5, GPT-6, Gemini 4 Argon, Grok 4.7 e novos modelos abertos. Mais o NanoGPT, uma linha maior do Venice e os primeiros modelos de imagem sem censura.",
      readTime: "5 min de leitura",
    },
    whatsNewNovember2026: {
      title:
        "Seis meses numa página: mais rápido, mais seguro, roda em qualquer lugar.",
      category: "Novidades do produto",
      excerpt:
        "Parar agora para de verdade. A voz funciona no iPhone. Sua IA te acompanha entre máquinas. Auto-hospedar dispensa Docker. Tudo desde maio.",
      readTime: "6 min de leitura",
    },
    hermesThea: {
      title: "Duas IAs. Uma conversa. Nos dois sentidos.",
      category: "Hermes & Thea",
      excerpt:
        "O Hermes roda na sua máquina, a Thea num servidor. Agora qualquer um passa uma conversa ao outro, e uma chave de API faltando não derruba mais a resposta.",
      readTime: "6 min de leitura",
    },
    codingAgent: {
      title: "Sua IA abre um terminal e passa o trabalho ao Claude Code.",
      category: "Agente de código",
      excerpt:
        "A ferramenta coding-agent delega mudanças reais de código ao Claude Code ou ao OpenCode. Rode sem interface ou acompanhe num terminal ao vivo que avisa quando termina. Agora entre instâncias.",
      readTime: "5 min de leitura",
    },
    e2eTests: {
      title:
        "Um robô clicou em todos os botões. Achou oito falhas de segurança.",
      category: "Engenharia",
      excerpt:
        "Paramos de testar pedaços e passamos a testar páginas. Passamos um navegador real por todo endpoint voltado ao cliente e pegamos um open redirect, SSRF e vazamentos de dados.",
      readTime: "7 min de leitura",
    },
    whatsNewMay2026: {
      title: "Cortex. Dreamer. Autopilot. Agora sua IA lembra.",
      category: "Novidades do produto",
      excerpt:
        "Memória persistente, reflexão noturna, execução em segundo plano. Mais geração de mídia e {{credits}} créditos, um mês inteiro grátis, por nos contar o que está quebrado.",
      readTime: "6 min de leitura",
    },
    whatsNewApril2026: {
      title: "Mais formas de criar no chat",
      category: "Novidades do produto",
      excerpt:
        "Troque de modelo sem perder o fio da conversa e crie imagens, vídeos ou músicas no mesmo chat. A atualização de abril também trouxe companheiros de IA com personalidade e um mercado de skills.",
      readTime: "7 min de leitura",
    },
    oneCodebase: {
      title: "Uma base de código. 13 plataformas. Zero concessões.",
      category: "Arquitetura",
      excerpt:
        "Uma definição de endpoint gera de uma vez um formulário web, um comando de CLI, uma ferramenta MCP, uma tela nativa e um cron job. Veja como funciona.",
      readTime: "12 min de leitura",
    },
    typeChecker: {
      title: "Criei um type checker que fez a IA parar de mentir para mim",
      category: "TypeScript",
      excerpt:
        "A IA vai usar `any` para fugir de um erro de tipo. Vai adicionar eslint-disable. Vai mentir para você. Veja como consertamos o ciclo de feedback.",
      readTime: "10 min de leitura",
    },
    tradingBot: {
      title: "Meu bot de trading abandonado virou um motor de monitoramento",
      category: "Vibe Sense",
      excerpt:
        "Abandonei um bot de trading. Anos depois, a arquitetura dele virou a parte mais interessante do next-vibe. O pipeline é só endpoints.",
      readTime: "14 min de leitura",
    },
    oneEndpoint: {
      title: "Um endpoint. Todas as superfícies.",
      category: "Arquitetura",
      excerpt:
        "Escreva um definition.ts por recurso e ganhe de uma vez um formulário web, um comando de CLI, uma ferramenta MCP, uma tela nativa e um cron job.",
      readTime: "5 min de leitura",
    },
    referralBeginners: {
      title:
        "Nunca fiz marketing de afiliados. Dá mesmo para ganhar dinheiro aqui?",
      category: "Indicações",
      excerpt:
        "Resposta honesta: dá, com expectativas realistas. Veja como funciona a comissão recorrente se você nunca indicou ninguém.",
      readTime: "6 min de leitura",
    },
    referralAffiliatePros: {
      title: "Sou afiliado profissional. O que muda com assinaturas de IA?",
      category: "Indicações",
      excerpt:
        "O piso é mais alto e sobe com o tempo. Comissões recorrentes mensais de assinantes de IA que gastam mais conforme a plataforma cresce.",
      readTime: "7 min de leitura",
    },
    referralDevelopers: {
      title: "Você criou algo com IA. Agora ganhe compartilhando.",
      category: "Indicações",
      excerpt:
        "Seu link de indicação pode render dinheiro. Veja como as contas funcionam quando você compartilha em posts, READMEs e tutoriais.",
      readTime: "5 min de leitura",
    },
    skillSharingEconomy: {
      title: "Crie uma skill. Compartilhe o link. Ganhe todo mês.",
      category: "Economia de skills",
      excerpt:
        "Skills são configurações de IA prontas que você monta uma vez e compartilha onde quiser. O link de indicação na URL de compartilhamento rende 10% recorrentes de cada cadastro. Veja como.",
      readTime: "7 min de leitura",
    },
    referralLanding: {
      title:
        "10% direto. +5% quando compartilham sua skill. Recorrente para sempre.",
      category: "Indicações",
      excerpt:
        "Como indicações e skills rendem dinheiro: quanto paga cada nível da cadeia, como sacar e como o bônus de skill se soma.",
      readTime: "4 min de leitura",
    },
  },
  cta: {
    title: "Posts novos, direto no seu e-mail.",
    subtitle:
      "Mergulhos em arquitetura e novidades do produto quando saem. Sem enrolação, cancele com um clique.",
    newsletter: "Assinar a newsletter",
    subscribedTitle: "Você está na lista.",
    subscribedSubtitle:
      "Os posts novos chegam no seu e-mail no dia em que saem. Até lá, explore o framework por trás deles.",
    framework: "Conhecer o next-vibe",
  },
  labels: {
    readMore: "Ler mais",
    allPosts: "Todos os posts",
    featured: "Destaque",
    relatedGuides: "Guias relacionados",
    startHere: "Comece aqui",
    relatedModels: "Modelos para testar",
    modelEyebrow: "Modelo",
    modelExcerpt:
      "Preço por mensagem, janela de contexto e nível de conteúdo. Depois, converse com ele.",
    compareEyebrow: "Frente a frente",
    compareTitle: "{{a}} vs {{b}}",
    compareExcerpt: "Preço, contexto e nível de conteúdo lado a lado.",
  },
  topics: {
    uncensored: {
      title: "IA sem censura",
      intro:
        "Qual modelo sem censura escolher, como funciona a abliteração e onde conversar sem censura sem criar conta.",
    },
    media: {
      title: "Imagens, vídeo e voz",
      intro:
        "Geradores de imagem, vídeo, música e fala comparados, com preço por resultado.",
    },
    developers: {
      title: "API e ferramentas de código",
      intro:
        "Chame modelos sem censura e mainstream do seu próprio código, scripts e agentes de programação.",
    },
    updates: {
      title: "Novidades do produto",
      intro: "O que saiu, mês a mês.",
    },
    engineering: {
      title: "Engenharia",
      intro:
        "Como o next-vibe é construído. A arquitetura, os bugs, as correções.",
    },
    referral: {
      title: "Indicações e ganhos",
      intro: "Como o programa de indicação paga e como ganhar com skills.",
    },
  },
};
