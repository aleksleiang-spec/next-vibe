import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternativas ao Grok Imagine para vídeo | {{appName}}",
    description:
      "Vídeo do Grok Imagine vs Wan 3.0, Seedance, Hailuo e Veo: quem aceita primeiro e último frame, referências, tomadas longas ou edição. O Wan 3.0 é sem censura?",
    category: "Guia de mídia",
    imageAlt:
      "O vídeo do Grok Imagine ao lado das alternativas, comparado por controle",
    keywords:
      "alternativa ao Grok para vídeo, alternativas ao Grok Imagine, Grok Imagine alternative, alternativa ao Grok Imagine vídeo, Grok video alternative, Wan 3.0 sem censura, Wan 3.0 uncensored, Wan 3 uncensored, vídeo com IA primeiro e último frame, vídeo com IA com imagem de referência, Seedance vs Grok, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia de mídia",
    readTime: "9 min de leitura",
    title:
      "Alternativas ao Grok Imagine para vídeo: qual modelo dá qual controle",
    subtitle:
      "O que o vídeo do Grok Imagine faz na xAI, o que ele faz aqui e {{count}} alternativas organizadas pelo controle de que você realmente precisa.",
  },
  intro: {
    lead: "Quem procura uma alternativa ao Grok para vídeo geralmente sente falta de um controle específico: fixar o último frame, uma tomada mais longa, uma referência que mantenha o rosto, ou editar um clipe que já existe. O Grok Imagine tem parte disso na própria API da xAI. Este guia mostra quais outros modelos de vídeo têm esses controles, e quais deles rodam no {{appName}} hoje.",
    p2: "Primeiro: o que o vídeo do Grok Imagine oferece, segundo a documentação da xAI. Depois, uma tabela ao vivo com o {{grokName}} e {{count}} alternativas do nosso registro, os controles comparados um a um, uma entrada de exemplo e uma resposta direta para a pergunta mais buscada: o Wan 3.0 é sem censura?",
  },
  grok: {
    title: "O que o vídeo do Grok Imagine faz na xAI",
    intro:
      "Da documentação da API da xAI. Nem tudo aqui roda em qualquer host.",
    modes:
      "Texto para vídeo, imagem para vídeo (a imagem vira o primeiro frame) e referência para vídeo: até 14 imagens de referência no grok-imagine-video-1.5 e até 7 no modelo clássico.",
    frames:
      "Nos modelos 1.5: último frame, primeiro mais último frame e até 4 keyframes em momentos definidos. O modelo clássico recusa último frame e keyframes.",
    reference:
      "Áudio de referência: até 3 vozes predefinidas. Áudio próprio fica restrito a parceiros de confiança.",
    edit: "Edição e extensão rodam no grok-imagine-video clássico. A edição aceita clipes de até 8,7 segundos e devolve até 720p. A extensão acrescenta de 2 a 10 segundos.",
    specs:
      "Clipes de 1 a 15 segundos, de 480p a 1080p, 9 proporções, faixa de áudio por padrão. Não há parâmetro de câmera ou movimento: o movimento vem do prompt.",
    hereFirstOnly:
      "No {{appName}}, o {{grokName}} roda por uma rota que aceita só o primeiro frame, até {{grokMax}} segundos. Último frame, keyframes, referências com várias imagens, edição e extensão são recursos da API da xAI que não repassamos para o Grok. As alternativas abaixo cobrem frame inicial e final, tomadas longas e edição com o mesmo saldo.",
    hereBookends:
      "No {{appName}}, o {{grokName}} aceita primeiro e último frame, até {{grokMax}} segundos. Keyframes, referências com várias imagens, edição e extensão são recursos da API da xAI que não repassamos para o Grok.",
  },
  table: {
    title: "Grok Imagine e {{count}} alternativas numa página só",
    intro:
      "Ao vivo do nosso registro de vídeo. Clique num nome para ver a página completa do modelo.",
    colModel: "Modelo",
    colFirst: "Primeiro frame",
    colLast: "Último frame",
    colFootage: "Edita vídeo",
    colAudio: "Áudio nativo",
    colMax: "Clipe mais longo",
    colPrice: "Um clipe",
    yes: "Sim",
    no: "Não",
    seconds: "{{seconds}} s",
    clip: "{{price}} ({{seconds}} s)",
    footnote:
      "As colunas de frame, vídeo e áudio mostram o que as nossas rotas repassam hoje, não todos os recursos que um laboratório oferece. Um clipe é a duração padrão de um pedido, com a nossa margem incluída. Clipe mais longo é o máximo que um pedido consegue gerar.",
  },
  controls: {
    title: "Escolha pelo controle de que você precisa",
    intro: "Seis controles que fazem falta no Grok. Quem tem cada um.",
    bookendsTitle: "Frame inicial e final",
    bookends:
      "Aqui, {{bookendNames}} aceitam primeiro e último frame. Você define onde o plano começa e termina, e o modelo preenche o movimento entre os dois. O Grok Imagine 1.5 faz isso na API da xAI, não na nossa rota.",
    longTitle: "Tomadas longas sem corte",
    long: "O clipe único mais longo aqui: {{longestName}}, até {{longestSeconds}} segundos. Modelos de tomada longa nesta lista: {{longNames}}. O Grok Imagine para em 15 segundos.",
    referenceTitle: "Referências para rosto, estilo e voz",
    reference:
      "O que os laboratórios documentam: o Grok Imagine 1.5 aceita até 14 imagens de referência. A Alibaba lista várias imagens, vídeos e áudios de referência para o Wan 3.0. A API do H3 da MiniMax aceita até 9 imagens, 3 vídeos e 3 áudios de referência, mas não junto com imagem para vídeo. A ByteDance diz que o Seedance 2.0 usa imagens, áudio e vídeo como referência.",
    referenceHere:
      "Aqui, o gerador de vídeo aceita arquivos de referência: uma imagem, um clipe ou um áudio. Nas rotas servidas pelo OpenRouter, repassamos esses arquivos como entrada de referência, e o modelo decide como usá-los. Ainda não listamos o suporte a referência por modelo, então teste primeiro com um clipe curto e barato. Se você também definir um primeiro ou último frame, os frames têm prioridade e o job roda como imagem para vídeo.",
    motionTitle: "Câmera e movimento",
    motion:
      "Nenhuma das APIs que lemos tem um parâmetro de trajetória de câmera. O movimento vem do prompt: diga qual é o movimento, a velocidade e a direção. A ByteDance diz que o Seedance 2.0 consegue copiar o movimento de câmera de um vídeo de referência.",
    editTitle: "Alterar um clipe que você já tem",
    edit: "{{editNames}} aceitam vídeo existente como entrada. Use-os para alterar um clipe em vez de gerar um novo.",
    audioTitle: "Som na mesma geração",
    audio:
      "{{audioNames}} podem devolver som junto com o vídeo. Na xAI, o Grok Imagine adiciona uma faixa de áudio por padrão.",
  },
  example: {
    title: "Exemplo: um plano com frame inicial e final",
    intro:
      "Um trabalho que precisa dos dois frames fixos, escrito como entrada.",
    filename: "bookend-shot.txt",
    prompt:
      "Primeiro frame: foto de um porto vazio ao amanhecer (seu upload)\nÚltimo frame: o mesmo porto com um barco de pesca vermelho no píer (seu upload)\nPrompt: Aproximação lenta a partir da ponta do píer. Um barco de pesca vermelho entra pela esquerda e atraca. Gaivotas, vento fraco, água calma. Ninguém em cena.\nDuração: 8 segundos. Proporção: 16:9.",
    step1:
      "Abra o gerador de vídeo e escolha um modelo com Sim nas duas colunas de frame.",
    step2: "Envie as duas fotos como primeiro e último frame e cole o prompt.",
    step3:
      "Faça o rascunho com a menor duração no modelo compatível mais barato e depois renderize o aprovado.",
    illustrative:
      "Esta é uma entrada de exemplo escrita por nós. Não mostramos nenhum clipe gerado: o resultado varia por modelo e por geração.",
  },
  wan: {
    title: "O Wan 3.0 é sem censura?",
    intro: "Não. O motivo, em três fatos.",
    weights:
      "O Wan 3.0 existe só por API. A Alibaba o oferece no Model Studio como wan3.0-video e wan3.0-video-prime: de 2 a 30 segundos, até 1080p, com áudio.",
    open: "Não há pesos do Wan 3.0 para baixar. O GitHub Wan-Video da Alibaba não tem repositório do Wan 3.0 em {{date}}. O modelo de geração Wan mais novo com pesos abertos ali é o Wan 2.2, sob Apache 2.0.",
    here: "Aqui, o Wan 3.0 roda por uma rota hospedada, até {{wanMax}} segundos, com primeiro e último frame e áudio. Como todo modelo de vídeo aqui, ele passa pela moderação do provedor.",
    callout:
      "Sem censura no {{appName}} significa modelos de chat e de imagem. O vídeo roda em modelos mainstream com os filtros dos provedores, inclusive o Wan 3.0. Só pesos abertos no seu próprio hardware rodam sem a moderação de um host.",
  },
  limits: {
    title: "Limites, sem rodeios",
    intro: "Saiba disso antes de gastar créditos.",
    filters:
      "Todo modelo de vídeo aqui vem de um grande laboratório e passa pela moderação do provedor. Conteúdo sexual explícito, figuras públicas reais, menores e violência gráfica podem ser recusados antes de chegar ao modelo. Um job com falha não custa nada.",
    reference:
      "O provedor precisa conseguir acessar os arquivos de referência. Um link para uma página web ou para um host bloqueado falha.",
    time: "Um clipe leva de um minuto a vários minutos.",
    changes:
      "APIs de vídeo mudam rápido. Os recursos dos laboratórios acima foram lidos em {{date}}. Confira a documentação do laboratório antes de construir em cima de um deles.",
  },
  faq: {
    title: "Perguntas frequentes",
    best: {
      q: "Qual a melhor alternativa ao Grok para vídeo?",
      a: "A que tem o controle que te falta. Frame inicial e final: {{bookendNames}}. Tomadas longas: {{longestName}}, até {{longestSeconds}} segundos. Edição de clipes existentes: {{editNames}}. Todos rodam com um saldo só no {{appName}}.",
    },
    bookends: {
      q: "Existe alternativa ao Grok Imagine com primeiro e último frame?",
      a: "Sim. Aqui, {{bookendNames}} aceitam os dois. O Grok Imagine 1.5 tem isso na própria API da xAI.",
    },
    here: {
      q: "Posso usar o vídeo do Grok Imagine no {{appName}}?",
      a: "Sim. O {{grokName}} roda aqui, até {{grokMax}} segundos, com uma imagem como primeiro frame. Keyframes, referências com várias imagens, edição e extensão são recursos da API da xAI que não repassamos para o Grok.",
    },
    wan: {
      q: "O Wan 3.0 é sem censura?",
      a: "Não. O Wan 3.0 é um modelo hospedado da Alibaba, acessado por API, sem pesos públicos. Todo host o roda com moderação, nós inclusive. Sem censura no {{appName}} significa modelos de chat e de imagem.",
    },
    local: {
      q: "Dá para rodar o Wan 3.0 localmente?",
      a: "Não em {{date}}: o GitHub Wan-Video da Alibaba não tem pesos do Wan 3.0. O modelo de geração Wan mais novo com pesos abertos ali é o Wan 2.2, sob Apache 2.0.",
    },
    reference: {
      q: "Qual modelo de vídeo aceita vídeo de referência?",
      a: "Nas APIs dos laboratórios: o Wan 3.0 e o H3 da MiniMax aceitam vídeos de referência, e a ByteDance diz que o Seedance 2.0 copia o movimento de câmera de um. Aqui, clipes de referência passam pelas rotas do OpenRouter. Teste com um clipe curto, já que ainda não listamos o suporte por modelo.",
    },
    compareLink: "Todos os geradores de vídeo com IA daqui, comparados",
    grokChatLink: "Alternativas ao Grok para chat",
    imageLink: "Gerador de imagens com IA sem censura: modelos ativos e preços",
  },
  sources: {
    title: "Fontes",
    intro:
      "Fatos externos desta página, lidos em {{date}}. Suporte a frames, durações de clipe e preços vêm do nosso registro de vídeo.",
    xaiGeneration:
      "Documentação da xAI, geração de vídeo: modelos, 1 a 15 segundos, resoluções, proporções, último frame e keyframes no 1.5, áudio por padrão, edição e extensão.",
    xaiReference:
      "Documentação da xAI, referência para vídeo: até 14 imagens de referência no 1.5, 7 no clássico, vozes de referência predefinidas.",
    wanDocs:
      "Alibaba Cloud Model Studio, geração de vídeo: wan3.0-video e wan3.0-video-prime, primeiro e último frame, referências, 2 a 30 segundos, áudio.",
    wanGithub:
      "Wan-Video no GitHub: repositórios abertos até o Wan 2.2 (Apache 2.0), sem Wan 3.0.",
    minimax:
      "Documentação da API da MiniMax, geração de vídeo V2: primeiro e último frame, até 9 imagens, 3 vídeos e 3 áudios de referência.",
    seedance:
      "ByteDance Seed, Seedance 2.0: referências de imagem, áudio e vídeo para atuação, iluminação, sombra e movimento de câmera.",
    openrouter:
      "Documentação do OpenRouter, geração de vídeo: imagens de frame e entradas de referência, os frames têm prioridade.",
    own: "Do nosso lado: o registro de modelos de vídeo e a lógica de rota e cobrança do gerador, lidos ao vivo quando esta página é renderizada.",
  },
  cta: {
    title: "Escolha o controle. Faça o plano.",
    subtitle:
      "Todos os modelos da tabela rodam com um saldo só no gerador de vídeo. Rascunhe barato, renderize o aprovado.",
    create: "Abrir o gerador de vídeo",
    models: "Comparar todos os modelos",
  },
};
