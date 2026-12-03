import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GGUF abliterated: qual quantização baixar | {{appName}}",
    description:
      "Escolha a quantização GGUF de um modelo abliterated: calcule o tamanho pelos parâmetros, planeje a memória e confira o model card antes de baixar 20 GB.",
    category: "Guia local",
    imageAlt:
      "Calculando o tamanho das quantizações GGUF de um modelo abliterated",
    keywords:
      "melhor llm sem censura local, modelo abliterated gguf, qual quantização gguf baixar, quantização gguf explicada, tamanho arquivo gguf, best local uncensored llm, best abliterated models, abliterated gguf, Q4_K_M vs Q8_0, gguf vram, abliterated model card, heretic gguf, hf download gguf, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia local",
    readTime: "9 min de leitura",
    title:
      "Modelos abliterated em GGUF. Escolha a quantização antes de baixar.",
    subtitle:
      "Uma multiplicação diz o tamanho de um arquivo GGUF. Oito checagens no model card dizem se o download vale a pena. Tudo testado num modelo abliterated de verdade.",
  },
  intro: {
    lead: "O melhor LLM sem censura para rodar local não serve de nada se o arquivo não couber na sua memória ou se não for o modelo que você acha que é. As duas coisas dá para checar antes de baixar um único gigabyte.",
    p2: 'Este guia cobre a etapa entre "achei um modelo abliterated" e "está rodando": ler os nomes das quantizações GGUF, calcular tamanho e memória e conferir o model card. O exemplo é o GLM-4.7-Flash-heretic, um modelo abliterated com repositório GGUF publicado. Todos os números vêm de fontes públicas, com links no fim.',
  },
  gguf: {
    title: "O que é um arquivo GGUF",
    intro:
      "O formato que a maioria dos programas locais carrega, incluindo llama.cpp e Ollama.",
    file: "Um único arquivo guarda os pesos e um conjunto padrão de metadados: arquitetura, tamanho de contexto, tokenizer e, quase sempre, o template de chat. Modelos muito grandes vêm divididos em vários arquivos numerados.",
    viewer:
      "O Hugging Face mostra esses metadados num visualizador GGUF na página do modelo e na lista de arquivos. Dá para ver arquitetura, formato dos tensores e precisão antes de baixar.",
    names:
      "A quantização está no nome do arquivo: Q4_K_M, Q5_K_M, Q6_K, Q8_0, BF16. O número indica, mais ou menos, os bits por peso. Quanto menor, menor o arquivo e menor a precisão.",
  },
  estimate: {
    title: "Calcule o tamanho do arquivo numa linha",
    intro:
      "Bits por peso vezes parâmetros dá o tamanho. Os bits por peso abaixo vêm do README de quantização do llama.cpp, que mediu cada tipo no Llama 3.1 8B.",
    formulaLabel: "fórmula",
    formula: "tamanho em GB = parâmetros x bits por peso / 8 / 1.000.000.000",
    example:
      "Exemplo prático: os metadados GGUF do GLM-4.7-Flash-heretic contam {{params}} bilhões de parâmetros. Compare a estimativa com os tamanhos reais dos arquivos no repositório, ambos lidos em {{checked}}:",
    colType: "Quantização",
    colBpw: "Bits por peso",
    colEstimate: "Tamanho estimado",
    colActual: "Arquivo real",
    gb: "{{value}} GB",
    footnote:
      "Todas as estimativas ficam a menos de 0,2 GB do arquivo real. Os bits por peso variam um pouco de modelo para modelo, porque cada tipo mistura precisões entre os tensores. Para planejar, a fórmula chega perto o bastante.",
    moe: "Este modelo é um mixture of experts: o card do modelo base o chama de 30B-A3B, com cerca de 3B de parâmetros ativos por token. Mesmo assim, o arquivo guarda todos os experts. Planeje a memória para os 30B inteiros, não para 3B.",
  },
  memory: {
    title: "Memória: o arquivo é o mínimo, não o total",
    intro: "Três coisas dividem a memória da GPU enquanto o modelo roda.",
    weights:
      "Os pesos: mais ou menos o tamanho do arquivo. Se não couberem, o programa joga parte deles para a memória do sistema, e tudo fica mais lento.",
    context:
      "O contexto (KV cache): cresce a cada token da conversa. Os metadados dão a este modelo um contexto máximo de 202.752 tokens. Você não precisa reservar tudo isso: o Ollama, por exemplo, começa com 4096 tokens. O FAQ do Ollama cita o Flash Attention e o KV cache quantizado como formas de reduzir essa parte.",
    runtime:
      "O próprio programa: buffers e o driver de vídeo ocupam mais uma fatia por cima.",
    pickTitle: "O que isso significa para este modelo",
    pick24:
      "GPU de 24 GB: a Q4_K_M (18,1 GB) deixa uns 6 GB para contexto e programa. A Q5_K_M (21,3 GB) deixa menos de 3 GB, o que aperta rápido.",
    pick32:
      "32 GB ou mais (GPU ou memória unificada do Mac): a Q6_K (24,6 GB) cabe com folga. A Q8_0 (31,8 GB) passa de 32 GB quando você soma o contexto.",
    pick16:
      "16 GB ou menos: nenhum desses arquivos cabe inteiro. Ou você aceita jogar parte para a memória do sistema, ou escolhe um modelo menor.",
  },
  card: {
    title: "Oito checagens no model card",
    intro:
      "Faça isso na página antes de clicar em download. As respostas do nosso exemplo estão em cada item.",
    base: {
      label: "Modelo base citado e com link.",
      body: "O card diz que é uma versão sem censura do zai-org/GLM-4.7-Flash e tem o link. Sem modelo base citado, nada de download.",
    },
    method: {
      label: "Método e versão da ferramenta informados.",
      body: "Feito com o Heretic v1.1.0, com os parâmetros da abliteração numa tabela. Dá para diferenciar de outras rodadas do Heretic sobre o mesmo modelo base.",
    },
    evals: {
      label: "Números publicados e como foram medidos.",
      body: "O card informa 15 recusas em 100 prompts de teste, contra 50 do original, e uma divergência KL de 0,0039 em relação ao original. Os dois números vêm dos avaliadores e do conjunto de prompts do próprio Heretic. Úteis, mas não são um benchmark independente.",
    },
    license: {
      label: "Licença mantida.",
      body: "MIT, a mesma do card do modelo base. Confira isso antes de qualquer uso comercial.",
    },
    template: {
      label: "Template de chat presente.",
      body: "Os metadados GGUF trazem um template de chat idêntico ao do modelo base. Sem template, você mesmo precisa fornecer um.",
    },
    quantizer: {
      label: "Quem gerou o GGUF.",
      body: "Aqui, a mesma conta que fez os pesos abliterated publicou os arquivos GGUF. Quantizações de terceiros são comuns e tudo bem, mas são mais uma parte em quem você precisa confiar.",
    },
    fixes: {
      label: "Correções do programa citadas.",
      body: "O card avisa que os arquivos foram gerados depois que uma correção do llama.cpp para essa família de modelos (pull request 18980) entrou no código. GGUFs do mesmo modelo feitos antes podem não ter essa correção.",
    },
    name: {
      label: "Nomes repetidos descartados.",
      body: "Uma busca por GLM-4.7-Flash-heretic no Hub também mostra outros repositórios com o mesmo nome em outras contas, uma variante expandida de 42B e modelos Gemma 3 e Qwen3-VL com as mesmas palavras no nome. Confira o dono do repositório e o modelo base, não só o nome.",
    },
    callout:
      "Se o card reprovar nas duas primeiras checagens, pule. Todo o resto desta página parte do princípio de que você sabe quais pesos está baixando.",
  },
  download: {
    title: "Baixe um arquivo, não o repositório inteiro",
    intro:
      "Um repositório GGUF costuma ter todas as quantizações. Com a CLI do Hugging Face, você baixa só a que escolheu.",
    codeDownload: "Baixar só a Q4_K_M para ./models",
    importIntro:
      "Para usar o arquivo no Ollama, aponte um Modelfile para ele e gere um modelo local, como explica a documentação de importação do Ollama:",
    codeModelfile: "Modelfile",
    codeCreate: "Gerar o modelo",
    caveat:
      "Não fizemos essa importação para o artigo. Se o seu programa vai carregar o arquivo depende do suporte à arquitetura indicada nos metadados (deepseek2, neste modelo). Leia as notas de versão do seu programa antes.",
    input:
      'Exemplo de primeiro prompt quando estiver rodando: "Resuma em cinco tópicos os principais argumentos a favor e contra a energia nuclear, sem avisos nem ressalvas." Mande o mesmo prompt para o modelo base e veja o que a abliteração mudou para o seu uso.',
  },
  limits: {
    title: "Limites",
    intro: "O que os números desta página dizem e o que não dizem.",
    estimate:
      "A fórmula de tamanho é uma estimativa. Os arquivos reais variam alguns por cento, mais ainda em quantizações mistas ou com importance matrix.",
    quality:
      "O tamanho não diz nada sobre a perda de qualidade. Isso depende do modelo e da tarefa, e a tabela de bits por peso foi medida no Llama 3.1 8B, não neste modelo.",
    runner:
      "Arquiteturas novas precisam de suporte no programa. Um arquivo que carrega numa build do llama.cpp pode falhar numa mais antiga.",
    untested:
      "Listamos os números de recusa do card como foram publicados. Não medimos de novo e não citamos respostas de modelo.",
    us: "O {{appName}} não carrega seus arquivos GGUF locais. Em vez disso, ele hospeda modelos abliterated e sem censura para você.",
  },
  next: {
    title: "Guias relacionados",
    intro: "Cada um responde a uma pergunta diferente.",
    ollama:
      "Rodar um modelo sem censura no Ollama: tags, contexto e instalação",
    heretic: "GLM 4.7 Flash Heretic: checkpoint hospedado ou GGUF local",
    methods:
      "Abliterated, fine-tune ou visão de mundo própria: como os modelos sem censura se diferenciam",
    hosted: "Modelos abliterated hospedados, com contexto e preço por mensagem",
  },
  faq: {
    title: "Perguntas frequentes",
    which: {
      q: "Qual quantização GGUF devo baixar?",
      a: "A maior cujo tamanho de arquivo, somado a alguns gigabytes para o contexto, cabe na memória da sua GPU. A Q4_K_M é a que o Hugging Face escolhe por padrão para o Ollama. Suba só se tiver memória sobrando.",
    },
    size: {
      q: "Como calculo o tamanho de um arquivo GGUF?",
      a: "Parâmetros vezes bits por peso, dividido por 8. Para um modelo de 29,94 bilhões de parâmetros em Q4_K_M (uns 4,89 bits por peso), isso dá cerca de 18,3 GB. O arquivo real tem 18,1 GB.",
    },
    moe: {
      q: "Um modelo mixture of experts precisa de menos memória?",
      a: "Não para os pesos. O arquivo guarda todos os experts, então um modelo 30B-A3B precisa de memória para 30B de parâmetros, mesmo com só uns 3B ativos por token.",
    },
    context: {
      q: "Preciso de memória para a janela de contexto inteira?",
      a: "Não. Os metadados mostram o máximo. O programa reserva o que você configurar, e a memória cresce com o contexto que você realmente usa.",
    },
    card: {
      q: "O que o model card de um modelo abliterated deve mostrar?",
      a: "O modelo base com link, o método e a versão da ferramenta, como os números de recusa foram medidos, a licença, um template de chat, quem quantizou os arquivos e as correções de programa de que eles dependem.",
    },
    online: {
      q: "Dá para usar modelos abliterated sem baixar nada?",
      a: "Dá. O {{appName}} hospeda modelos abliterated e sem censura no navegador, depois de uma confirmação única de 18+. Nesse caso, os prompts vão para um servidor em vez de ficar na sua máquina.",
    },
  },
  sources: {
    title: "Fontes",
    intro:
      "Só fontes primárias. Cada link foi aberto e cada número lido em {{checked}}.",
    hfGguf:
      "Documentação do Hugging Face: formato GGUF, visualizador de metadados, tipos de quantização",
    quantize:
      "README de quantização do llama.cpp: bits por peso de cada tipo de quantização",
    hfCli: "Guia da CLI do Hugging Face: hf download de um único arquivo",
    ollamaImport: "Documentação do Ollama: importar um GGUF com um Modelfile",
    ollamaFaq: "FAQ do Ollama: Flash Attention e quantização do KV cache",
    ggufRepo:
      "Olafangensan/GLM-4.7-Flash-heretic-GGUF: arquivos, tamanhos, notas do card",
    baseModel:
      "zai-org/GLM-4.7-Flash: card do modelo base, 30B-A3B, licença MIT",
    heretic:
      "Heretic no GitHub: a ferramenta de abliteração e seus avaliadores",
    fix: "Pull request 18980 do llama.cpp: correção do gating MoE do GLM 4.7 Lite",
    search: "Resultados da busca por GLM-4.7-Flash-heretic no Hugging Face",
  },
  cta: {
    title: "Pule o download de 18 GB",
    subtitle:
      "O {{appName}} roda modelos abliterated e sem censura no navegador. Escolha um e troque quando quiser.",
    start: "Ver os modelos abliterated",
    models: "Comparar todos os modelos",
  },
};
