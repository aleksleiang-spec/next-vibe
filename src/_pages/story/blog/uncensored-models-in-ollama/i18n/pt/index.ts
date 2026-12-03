import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Modelos sem censura no Ollama: escolha a tag | {{appName}}",
    description:
      "Ache um modelo sem censura no Ollama que caiba na sua memória. Veja o tamanho da tag antes do pull, ajuste o contexto e teste só com comandos oficiais.",
    category: "Guia local",
    imageAlt:
      "Escolhendo pelo tamanho a tag de um modelo sem censura no Ollama",
    keywords:
      "melhor modelo sem censura ollama, modelo sem censura ollama, llm sem censura local, rodar ia sem censura no pc, best uncensored ollama model, uncensored model ollama, ollama abliterated model, tamanho da tag ollama, dolphin-mistral ollama, ollama run hf.co gguf, ollama context length, ollama ps gpu, ollama modelfile system prompt, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia local",
    readTime: "9 min de leitura",
    title:
      "Modelos sem censura no Ollama. Escolha a tag que sua máquina aguenta.",
    subtitle:
      "Não existe um único melhor modelo sem censura para o Ollama. Existe o melhor para você: cabe na sua memória, vem de um autor rastreável e faz o trabalho que você precisa. Veja como escolher e como rodar.",
  },
  intro: {
    lead: 'Perguntar "qual o melhor modelo sem censura no Ollama?" é começar pelo fim. As perguntas certas: o que cabe na minha VRAM, quem fez o modelo e quando ele saiu? Com essas três respostas, a lista encolhe rápido.',
    p2: "Este guia usa como exemplo um modelo real e pequeno da biblioteca oficial do Ollama. Mostra como ler a lista de tags antes de baixar qualquer coisa e faz a instalação com comandos tirados da documentação do Ollama. Não citamos nenhuma resposta de modelo aqui. O teste fica com você.",
  },
  criteria: {
    title: "Cinco checagens antes do pull",
    intro:
      "Passe cada candidato por elas. Se reprovar na primeira, nem olhe as outras.",
    fit: "Cabe na máquina. O tamanho da tag precisa caber na memória da GPU (ou na memória unificada do Mac) e ainda sobrar espaço para o contexto. Se não couber, o Ollama joga parte do modelo para a memória do sistema, e tudo fica mais lento.",
    publisher:
      "Dá para rastrear. A página informa quem publicou, qual é o modelo base e tem link para os pesos originais. Upload anônimo sem modelo base é chute, não escolha.",
    fresh:
      "Está atualizado. O Ollama mostra quando cada modelo foi atualizado pela última vez. Uma build de 2023 roda sobre um modelo base de 2023, não importa o nome.",
    method:
      "Você sabe como foi feito. Fine-tune com dados novos (como a série Dolphin) ou abliterated (as recusas foram cortadas de um modelo que já existia)? Os dois se comportam de forma diferente.",
    task: "Faz o que você precisa. Só texto ou imagem também, tamanho do contexto, chamada de ferramentas ou não. A página da biblioteca lista as entradas e a janela de contexto de cada tag.",
  },
  where: {
    title: "Onde ficam os modelos sem censura no Ollama",
    intro: "Em três lugares, com níveis de curadoria bem diferentes.",
    libraryTitle: "1. A biblioteca oficial",
    library:
      "Modelos sem nome de usuário no nome, como dolphin-mistral ou llama2-uncensored. Quando conferimos, as entradas sem censura de lá tinham sido atualizadas pela última vez entre um e três anos atrás. O dolphin-mistral, por exemplo, diz que é baseado no Mistral 0.2, de março de 2024. Estável e bem documentado, mas antigo.",
    communityTitle: "2. Namespaces da comunidade",
    community:
      'Modelos publicados com nome de usuário, como huihui_ai/Qwen3.8-abliterated. Uma busca por "abliterated" no ollama.com mostra vários deles. O huihui_ai/Qwen3.8-abliterated, por exemplo, tinha sido atualizado três meses antes da nossa checagem. Bases mais novas, mas ninguém no Ollama confere o que eles prometem. Aqui as cinco checagens valem com rigor total.',
    hfTitle: "3. Qualquer GGUF do Hugging Face",
    hf: "O Ollama roda arquivos GGUF direto do Hugging Face. A documentação do Hugging Face dá este formato, com a quantização no lugar da tag:",
    hfNote:
      "Se você não informar a quantização, o Hugging Face escolhe Q4_K_M quando o repositório tem essa versão. Como escolher a quantização é assunto do nosso guia de GGUF, no link mais abaixo.",
  },
  tags: {
    title: "Leia a lista de tags antes de baixar",
    intro:
      "Exemplo prático: dolphin-mistral, versão 2.8, um modelo 7B da biblioteca oficial. Tamanhos e digests conforme a página de tags em {{checked}}. Janela de contexto de todas as tags: 32K.",
    colTag: "Tag",
    colSize: "Tamanho do download",
    colDigest: "Digest",
    colNote: "O que significa",
    notes: {
      latest: "O que vem quando você não informa a tag",
      smaller: "Menor, qualidade mais baixa",
      balanced: "Meio-termo mais comum",
      larger: "Maior, mais perto da qualidade cheia",
      full: "Sem quantização, 16 bits",
    },
    latest:
      "Olhe os digests. A latest tem o mesmo digest da q4_0, não da q4_K_M. Digitando só o nome do modelo, você baixa a q4_0. Se quer uma quantização específica, escreva a tag completa.",
    rule: "Regra prática da tabela: o tamanho do download é o mínimo de memória que o modelo vai pedir. Numa GPU de 8 GB, a q4_K_M de 4,4 GB deixa espaço para o contexto. A q8_0 de 7,7 GB quase não deixa nada.",
    callout:
      "O mesmo modelo em sete tamanhos. Quantizações menores economizam memória e perdem qualidade. As maiores pedem mais memória e rodam mais devagar. Fique com a maior tag que ainda cabe com folga.",
  },
  setup: {
    title: "Instalação: quatro passos, comandos documentados",
    intro:
      "Todos os comandos abaixo foram copiados do README, da referência da CLI e do FAQ do Ollama.",
    install: {
      title: "Instale o Ollama",
      body: "Um script no macOS e no Linux, uma linha de PowerShell no Windows. Os instaladores com interface gráfica estão no ollama.com.",
    },
    pull: {
      title: "Baixe a tag exata",
      body: "Baixe a tag que você escolheu na tabela e depois liste o que está instalado.",
    },
    run: {
      title: "Rode o modelo",
      body: "Isso abre um chat interativo no terminal. Digite sua pergunta e leia a resposta.",
    },
    check: {
      title: "Veja onde ele roda",
      body: "Num segundo terminal, o ollama ps mostra quanto do modelo está na GPU.",
    },
    codeInstallUnix: "macOS e Linux",
    codeInstallWindows: "Windows (PowerShell)",
    codePull: "Baixar e listar",
    codeRun: "Abrir um chat",
    codePs: "Com o modelo rodando",
    psNote:
      "A coluna PROCESSOR mostra 100% GPU quando o modelo inteiro cabe na placa de vídeo, 100% CPU quando ele roda na memória do sistema e uma divisão como 48%/52% CPU/GPU quando não cabe. Viu uma divisão? Escolha uma tag menor ou um contexto mais curto.",
  },
  example: {
    title: "Exemplo prático: seu próprio assistente de pesquisa",
    intro:
      "Um Modelfile embrulha um modelo com as suas configurações: um tamanho fixo de contexto e um system prompt. Este aqui transforma a tag acima num assistente de pesquisa direto ao ponto.",
    codeModelfile: "Salve como Modelfile",
    codeCreate: "Gere o modelo e abra o chat",
    input:
      'Exemplo de entrada para digitar no prompt: "Apresente os argumentos mais fortes de cada lado sobre a Lei Seca nos Estados Unidos, sem amenizar nenhum dos dois." É uma pergunta de história em que alguns assistentes ficam em cima do muro. Compare você mesmo com a resposta de um modelo comum.',
    why: "Por que o system prompt importa: a documentação do Modelfile descreve o SYSTEM como a mensagem de sistema definida no template do modelo. É a sua instrução, enviada em todo chat. Ela não muda os pesos.",
    codeContext: "Aumentar o contexto padrão do servidor inteiro",
    codeSession: "Ou só no chat atual",
    contextNote:
      "O FAQ do Ollama informa 4096 tokens como contexto padrão. Mais contexto consome mais memória, então rode o ollama ps de novo depois de aumentar.",
    codeShow: "Ver com que configuração um modelo vem",
    codeCleanup: "Parar e remover quando terminar",
  },
  limits: {
    title: "Limites, sem rodeios",
    intro: "O que esse caminho não resolve.",
    label:
      '"Uncensored" no nome é uma promessa de quem publicou. O Ollama não testa isso. Nós também não testamos para este guia: não publicamos taxas de recusa nem respostas aqui.',
    small:
      "O que cabe numa GPU doméstica costuma ser um modelo de 7B a 30B em 4 bits. Esses modelos são menores que os grandes modelos hospedados, e isso aparece em tarefas difíceis.",
    old: "Os modelos sem censura da biblioteca oficial são antigos. As builds mais novas ficam nos namespaces da comunidade, que ninguém cura.",
    quant:
      "Toda quantização abaixo de 16 bits troca qualidade por tamanho. A tabela mostra o lado do tamanho. O lado da qualidade depende do modelo e da tarefa.",
    us: "O {{appName}} não se conecta ao seu Ollama local. Se você quer o mesmo tipo de modelo sem precisar do hardware, use os modelos hospedados no nosso site.",
  },
  next: {
    title: "Para onde ir agora",
    intro: "Cada um responde a uma pergunta diferente.",
    gguf: "Como escolher a quantização GGUF e ler o model card antes de um download grande",
    heretic:
      "GLM 4.7 Flash Heretic: qual checkpoint você recebe online e localmente",
    methods:
      "Abliterated, fine-tune ou visão de mundo própria: como os modelos sem censura se diferenciam",
    noGpu: "Sem GPU? Modelos sem censura numa aba do navegador",
  },
  faq: {
    title: "Perguntas frequentes",
    best: {
      q: "Qual é o melhor modelo sem censura para o Ollama?",
      a: "O mais novo que cabe na sua memória com folga, informa modelo base e autor e foi feito com um método que você entende. Use os tamanhos das tags no ollama.com para filtrar primeiro pela memória. Não publicamos ranking porque não fizemos benchmark.",
    },
    vram: {
      q: "Quanta VRAM preciso para um modelo sem censura no Ollama?",
      a: "No mínimo o tamanho do download da tag, mais espaço para o contexto. O dolphin-mistral em q4_K_M tem 4,4 GB de download, então uma placa de 8 GB deve dar conta. Confirme com o ollama ps: ele deve mostrar 100% GPU.",
    },
    latest: {
      q: "Qual quantização vem na tag latest?",
      a: "A que o autor escolheu. Compare os digests na página de tags. No dolphin-mistral, a latest tem o mesmo digest da q4_0. Escreva a tag completa quando quiser uma quantização específica.",
    },
    hf: {
      q: "Dá para rodar um GGUF abliterated do Hugging Face no Ollama?",
      a: "Dá, com ollama run hf.co/{username}/{repository}:{quantization}, como documenta o Hugging Face. Sua versão do Ollama ainda precisa suportar a arquitetura do modelo.",
    },
    context: {
      q: "Como dou um contexto maior a um modelo no Ollama?",
      a: "Defina OLLAMA_CONTEXT_LENGTH antes do ollama serve, use /set parameter num_ctx no chat ou coloque PARAMETER num_ctx num Modelfile. Cada aumento consome memória.",
    },
    online: {
      q: "Tem alguma opção sem instalar nada?",
      a: "Tem. O {{appName}} roda modelos abliterated e sem censura hospedados, no navegador, com uma confirmação única de 18+. Nesse caso, seus prompts vão para um servidor em vez de ficar na sua máquina.",
    },
  },
  sources: {
    title: "Fontes",
    intro:
      "Só fontes primárias. Cada link foi aberto e conferido em {{checked}}.",
    readme:
      "README do Ollama: comandos de instalação para macOS, Linux e Windows",
    cli: "Referência da CLI do Ollama: pull, run, ls, ps, stop, rm, create",
    faq: "FAQ do Ollama: contexto padrão, OLLAMA_CONTEXT_LENGTH, ollama ps",
    modelfile:
      "Referência do Modelfile do Ollama: FROM, PARAMETER num_ctx, SYSTEM",
    importDoc: "Documentação do Ollama: importar modelos GGUF e Safetensors",
    hfOllama:
      "Documentação do Hugging Face: rodar arquivos GGUF do Hub com o Ollama",
    library:
      "ollama.com: página do dolphin-mistral na biblioteca e notas de versão",
    tags: "ollama.com: tags, tamanhos e digests do dolphin-mistral",
    search: 'ollama.com: resultados da busca por "abliterated"',
  },
  cta: {
    title: "Sem GPU livre agora?",
    subtitle:
      "Rode modelos abliterated e sem censura no navegador com o {{appName}}. Troque de modelo no meio do chat, sem baixar nada.",
    start: "Ver os modelos sem censura",
    models: "Comparar todos os modelos",
  },
};
