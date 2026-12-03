import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 4.7 Flash Heretic online: o checkpoint | {{appName}}",
    description:
      "GLM 4.7 Flash Heretic online: os pesos exatos por trás do nome, o que o card documenta, fp8 hospedado vs GGUF local e o formato de chat com um exemplo.",
    category: "Guia de modelos",
    imageAlt: "GLM 4.7 Flash Heretic: modelo base, pesos Heretic e GGUF",
    keywords:
      "glm 4.7 flash heretic, glm-4.7 flash heretic online, glm 4.7 flash uncensored, glm 4.7 flash sem censura, GLM-4.7-Flash-heretic gguf, olafangensan glm heretic, abliteração heretic, glm 4.7 flash chat template, formato de prompt glm 4.7 flash, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia de modelos",
    readTime: "8 min de leitura",
    title: "GLM 4.7 Flash Heretic online. Saiba qual checkpoint você recebe.",
    subtitle:
      "Um nome, vários modelos diferentes no Hugging Face. Aqui está a cadeia exata de pesos, o que está documentado sobre eles, como a versão hospedada difere de um arquivo local e o formato de prompt.",
  },
  intro: {
    lead: "GLM 4.7 Flash Heretic é uma versão sem censura, abliterated, do GLM-4.7-Flash da Z.ai. Pesquise o nome no Hugging Face e aparece uma lista longa de repositórios com o mesmo nome. Só alguns deles são o modelo que um serviço hospedado realmente roda.",
    p2: "Este guia identifica o checkpoint, separa o que o card documenta do que ninguém mediu e mostra o formato de chat com um exemplo inofensivo. Cada fato tem link para uma fonte primária no fim da página.",
  },
  checkpoint: {
    title: "O checkpoint exato",
    intro:
      "Três repositórios formam a cadeia. As datas são as de criação dos repositórios no Hugging Face, conferidas em {{checked}}.",
    colStep: "Etapa",
    colRepo: "Repositório",
    colCreated: "Criado em",
    colWhat: "O que é",
    base: {
      step: "Base",
      what: "O original da Z.ai. O card descreve um modelo mixture-of-experts 30B-A3B, licença MIT.",
    },
    heretic: {
      step: "Pesos Heretic",
      what: "A versão abliterated, feita com o Heretic v1.1.0. Safetensors em BF16.",
    },
    gguf: {
      step: "Arquivos GGUF",
      what: "Os mesmos pesos em GGUF, da mesma conta: de Q4_K_M a BF16.",
    },
    params:
      "Um detalhe que vale saber: o Hugging Face conta 31,22 bilhões de parâmetros no repositório base e 29,94 bilhões no repositório Heretic. O card não explica a diferença. Se paridade exata com o base importa para você, pergunte ao autor antes de contar com isso.",
    lookalikesTitle: "Nomes que parecem iguais, mas não são",
    lookalikes: {
      sameName:
        "Outros repositórios chamados GLM-4.7-Flash-heretic em contas diferentes. Mesmo nome, talvez parâmetros de abliteração diferentes. Confira a tabela de parâmetros em cada card.",
      expanded:
        'Uma variante "Grande" listada como 42B-A3B. Um modelo diferente e maior, de outro autor.',
      distill:
        'Modelos Gemma 3 e Qwen3-VL com "GLM-4.7-Flash-Heretic" no nome. Modelos base totalmente diferentes, marcados como destilações do GLM 4.7 Flash.',
    },
    callout:
      "O identificador confiável é o repositório, não o nome: Olafangensan/GLM-4.7-Flash-heretic. Um provedor hospedado que informa a sua fonte aponta para esse repositório, ou está servindo outra coisa.",
  },
  online: {
    title: 'O que "online" quer dizer para este modelo',
    intro:
      "A Venice lista o modelo na sua API pública de modelos e informa a fonte. Lido nessa API em {{checked}}:",
    veniceId:
      "ID do modelo olafangensan-glm-4.7-flash-heretic, com a fonte indicada como huggingface.co/Olafangensan/GLM-4.7-Flash-heretic. É o checkpoint acima.",
    venicePrecision:
      "Quantização informada: fp8. O modelo hospedado roda em ponto flutuante de 8 bits, não no BF16 do repositório nem no Q4_K_M que uma GPU doméstica carregaria.",
    veniceContext:
      "Contexto: 200.000 tokens, com até 24.000 tokens por resposta.",
    veniceReasoning:
      "Raciocínio suportado, com níveis de esforço none, low, medium e high. Padrão: low.",
    oursTitle: "No {{appName}}",
    oursName:
      "Listado como {{name}}, marcado como abliterated no nosso catálogo.",
    oursContext: "Janela de contexto no nosso registro: {{tokens}} tokens.",
    oursProviders: "Rotas: {{providers}}.",
    oursLegacy:
      "Marcado como legado: ainda funciona, mas não está mais entre as nossas escolhas atuais.",
    oursLegacySuccessor:
      "Marcado como legado: ainda funciona, mas a nossa escolha atual nesta linha é o {{successor}}.",
    oursCurrent: "Um modelo atual do nosso catálogo.",
    unavailable:
      "Este modelo não está disponível nesta instância do {{appName}} no momento.",
    modelLink: "{{name}}: contexto, preço por mensagem e provedores",
    compareLink: "{{name}} vs {{successor}} lado a lado",
  },
  documented: {
    title: "O que está documentado e o que não está",
    intro: "A diferença entre uma afirmação com fonte e uma sem fonte.",
    yesTitle: "Documentado no model card",
    yes: {
      base: "O modelo base: zai-org/GLM-4.7-Flash, com link.",
      tool: "A ferramenta e a versão: Heretic v1.1.0, uma ferramenta open source de abliteração. O repositório dela no GitHub está arquivado.",
      params:
        "Os parâmetros da abliteração, numa tabela, para que outra execução possa ser comparada.",
      evals:
        "Recusas: 15 de 100 prompts de teste, contra 50 do original. Divergência KL em relação ao original: 0,0039. Os dois medidos com os avaliadores do próprio Heretic, não com um benchmark independente.",
      license: "A licença: MIT, a mesma do base.",
    },
    noTitle: "Não documentado em lugar nenhum que encontramos",
    no: {
      benchmarks:
        "Benchmarks da versão Heretic. O card repete o card original do GLM-4.7-Flash abaixo da sua própria seção, então os números de AIME, GPQA e SWE-bench que aparecem ali são do original.",
      creative:
        "Qualidade de escrita. A Venice descreve o modelo como otimizado para liberdade criativa. Essa é a descrição do provedor, não uma medição.",
      hosted:
        "Se a hospedagem em fp8 muda as respostas em relação ao BF16. Ninguém publicou uma comparação para este modelo.",
    },
  },
  format: {
    title: "O formato de prompt, com um exemplo inofensivo",
    intro:
      "Online, você envia uma lista de mensagens. Localmente, o seu runner transforma essa lista numa única string usando o chat template. Mesma entrada, as duas visões.",
    input: "Me dê três títulos para um conto sobre um faroleiro.",
    inputLabel: 'Entrada ilustrativa: "{{input}}"',
    codeMessages:
      "O que você envia para uma API hospedada (mensagens no estilo OpenAI)",
    messagesNote:
      "O provedor aplica o template por você. Você nunca digita os tokens especiais.",
    codeRendered: "O que o template gera localmente (pensamento ligado)",
    codeRenderedNoThink: "Com o pensamento desligado",
    prefix:
      "[gMASK]<sop> abre todo prompt. Os runners adicionam isso a partir do template, então não digite na mensagem.",
    roles:
      "<|system|>, <|user|> e <|assistant|> marcam os turnos. Sem quebras de linha nem tokens de fim entre eles.",
    think:
      "O template termina o prompt com <think> para o modelo raciocinar antes, ou com </think> para pular o raciocínio quando o pensamento está desligado.",
    same: "O chat_template.jinja do repositório Heretic é idêntico byte a byte ao do modelo base (3.120 bytes cada), e os metadados do GGUF trazem o mesmo template. A abliteração não mudou o formato.",
    noOutput:
      "De propósito, não mostramos nenhuma resposta do modelo aqui. Cole a entrada no modelo hospedado ou na sua versão local e compare você mesmo.",
  },
  choose: {
    title: "Hospedado ou local: como decidir",
    intro: "Cinco perguntas resolvem.",
    hardware:
      "Hardware: o menor GGUF do repositório, Q4_K_M, é um arquivo de 18,1 GB. Sem uma GPU de 24 GB ou um Mac com memória unificada parecida, o hospedado é o caminho prático.",
    context:
      "Contexto: o hospedado oferece 200.000 tokens. Localmente, cada token extra de contexto consome memória além dos 18,1 GB.",
    precision:
      "Precisão: o hospedado roda em fp8, uma configuração local comum roda em 4 bits. As respostas podem variar entre os dois, mesmo com os mesmos pesos.",
    privacy:
      "Privacidade: o local mantém todos os prompts na sua máquina. O hospedado envia os prompts ao provedor que roda o modelo.",
    legacy:
      "Atualidade: existem modelos GLM abliterated mais novos. Se você não tem motivo para querer exatamente este checkpoint, compare com o atual primeiro.",
  },
  next: {
    title: "Guias relacionados",
    intro: "Cada um responde a uma pergunta diferente.",
    gguf: "Como escolher uma quantização GGUF e ler um model card",
    ollama: "Rodando um modelo sem censura no Ollama, passo a passo",
    methods:
      "Abliterado, fine-tune ou visão de mundo própria: como os modelos sem censura diferem",
    hosted: "Todos os modelos abliterados que hospedamos, com contexto e preço",
  },
  faq: {
    title: "Perguntas frequentes",
    what: {
      q: "O que é o GLM 4.7 Flash Heretic?",
      a: "Uma versão abliterated do GLM-4.7-Flash da Z.ai, feita com a ferramenta Heretic (v1.1.0) e publicada como Olafangensan/GLM-4.7-Flash-heretic. As recusas foram reduzidas, o formato de chat não mudou, e o card informa uma divergência KL de 0,0039 em relação ao original.",
    },
    online: {
      q: "Onde posso usar o GLM 4.7 Flash Heretic online?",
      a: "A Venice lista o modelo com esse repositório como fonte, e o {{appName}} oferece no chat depois de uma confirmação única de maioridade (18+), sem download.",
    },
    same: {
      q: "A versão hospedada é igual ao GGUF que eu baixo?",
      a: "Mesmo checkpoint, precisão diferente. A Venice informa fp8, e os arquivos GGUF vão de Q4_K_M a BF16. Espere pequenas diferenças nas respostas.",
    },
    format: {
      q: "Qual chat template o GLM 4.7 Flash Heretic usa?",
      a: "O template do GLM-4.7-Flash, sem mudanças: [gMASK]<sop>, depois os turnos <|system|>, <|user|> e <|assistant|>, com <think> ou </think> após a última tag de assistant.",
    },
    refusals: {
      q: "O GLM 4.7 Flash Heretic recusa alguma coisa?",
      a: "O card informa 15 recusas em 100 prompts de teste, medidas com o avaliador do próprio Heretic. São menos que as 50 do original, não zero. Nós não testamos de novo.",
    },
    successor: {
      q: "Existe um modelo mais novo para usar no lugar?",
      a: "No {{appName}}, a escolha atual nesta linha é o {{successor}}. Compare os dois lado a lado antes de trocar.",
    },
  },
  sources: {
    title: "Fontes",
    intro:
      "Só fontes primárias. Cada link foi aberto e cada número lido em {{checked}}.",
    base: "zai-org/GLM-4.7-Flash: card do modelo base, 30B-A3B, MIT",
    heretic:
      "Olafangensan/GLM-4.7-Flash-heretic: card, parâmetros de abliteração, recusas, divergência KL",
    ggufRepo: "Olafangensan/GLM-4.7-Flash-heretic-GGUF: arquivos e notas",
    tool: "Heretic no GitHub: a ferramenta de abliteração e os seus avaliadores",
    venice: "Documentação da Venice: lista de modelos de texto",
    veniceApi:
      "API pública de modelos da Venice: ID, fonte, fp8, contexto, configurações de raciocínio",
    template: "chat_template.jinja no repositório Heretic",
    search: "Resultados de busca no Hugging Face para GLM-4.7-Flash-heretic",
  },
  cta: {
    title: "Teste o checkpoint exato no navegador",
    subtitle:
      "O prompt de exemplo já vem preenchido. Confirmação única de maioridade (18+) no {{appName}}, sem download.",
    start: "Abrir o chat com o exemplo",
    successor: "Ver o {{successor}}",
    models: "Comparar todos os modelos",
  },
};
