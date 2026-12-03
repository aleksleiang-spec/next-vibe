import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Guia Lustify v8: controles, preço e limites | {{appName}}",
    description:
      "O que é o Lustify v8, quais controles funcionam no {{appName}}, um fluxo para retratos, o preço por imagem e quando Chroma ou Qwen Edit Uncensored é melhor.",
    category: "Guia de modelos",
    imageAlt: "{{appName}}: guia do modelo de imagem Lustify v8",
    keywords:
      "Lustify v8, Lustify, Lustify SDXL, Lustify v8 Venice, Lustify APEX, modelo de imagem sem censura, gerador de imagem IA sem censura, SDXL sem censura, Lustify vs Chroma, prompt Lustify, configurações Lustify, retrato fotorrealista com IA, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia de modelos",
    readTime: "7 min de leitura",
    title: "Lustify v8: o que é e como tirar bom proveito",
    subtitle:
      "Um modelo de imagem SDXL sem censura, servido pelo Venice.ai, por {{price}} a imagem aqui. Os controles que funcionam, um fluxo para retratos e quando escolher outro modelo.",
  },
  intro: {
    lead: "Lustify v8 é a versão 8 do LUSTIFY!, um checkpoint SDXL da comunidade publicado no Civitai e feito para imagens adultas fotorrealistas sem censura. No {{appName}}, ele roda pelo Venice.ai no nosso nível Sem censura: nada de desfoque e nenhuma camada de recusa da nossa parte, {{credits}} créditos ({{price}}) por imagem.",
    p2: "Este guia não é sobre conteúdo explícito. Ele mostra o que o modelo é, quais controles você tem aqui de fato, um fluxo limpo para retratos, os limites e como ele se sai diante dos outros modelos de imagem sem censura que usam o mesmo saldo.",
    unavailable:
      "O Lustify v8 não está disponível nesta instância agora. Os dados abaixo descrevem o modelo; a comparação só lista modelos ativos.",
  },
  identity: {
    title: "Ficha do modelo: os fatos",
    intro:
      "Conferido em 3 de dezembro de 2026 na lista de modelos ao vivo do Venice, na página do modelo no Civitai e no nosso próprio registro de modelos.",
    base: "Base: Stable Diffusion XL 1.0. O Civitai lista a v8 com o nome APEX, publicada em abril de 2026. O Venice também oferece Lustify SDXL e Lustify v7 como modelos separados; o {{appName}} serve só a v8.",
    provider:
      "Provedor: Venice.ai. A lista de modelos do Venice marca o Lustify v8 como sem censura e atribui a ele o traço most_uncensored.",
    input: "Entrada: só texto. Uma imagem por pedido, entregue em WebP.",
    prompt:
      "Prompt: até 1.500 caracteres. Quem define esse limite é o Venice. Um prompt maior é recusado antes de qualquer cobrança.",
    steps:
      "Passos: o Venice usa 30 por padrão e no máximo 50. No {{appName}}, os passos não são ajustáveis.",
    price:
      "Preço: {{credits}} créditos ({{price}}) por imagem, o preço do Venice mais a nossa margem de {{markup}}%. 1 crédito = {{creditValue}}.",
    tier: "Nível: Sem censura. Uma confirmação única de maioridade (18+) libera o acesso.",
    modelPage: "Página do Lustify v8: especificações e preço",
  },
  controls: {
    title: "Os controles que chegam de verdade ao modelo",
    intro:
      "A página do gerador de imagens mostra campos que outros modelos usam. No Lustify v8, só isto passa adiante.",
    colControl: "Controle",
    colStatus: "Status",
    colEffect: "O que acontece",
    status: {
      works: "Funciona",
      noEffect: "Sem efeito",
      notAvailable: "Indisponível",
    },
    rows: {
      prompt: {
        name: "Prompt",
        effect: "Tudo o que o modelo enxerga. Até 1.500 caracteres.",
      },
      aspect: {
        name: "Proporção",
        effect:
          "Ajusta para o mais próximo de cinco tamanhos: {{sizes}}. Também funciona no chat: escreva “retrato” ou “2:3”.",
      },
      quality: {
        name: "Qualidade",
        effect:
          "Não é enviada ao Venice neste modelo. Nem a imagem nem o preço mudam.",
      },
      reference: {
        name: "Imagem de referência",
        effect:
          "O Lustify só aceita texto. Uma imagem anexada é recusada com uma mensagem clara, nunca descartada em silêncio.",
      },
      negative: {
        name: "Prompt negativo",
        effect:
          "O gerador de imagens não tem campo de prompt negativo. Descreva o que você quer ver, não o que quer tirar.",
      },
      seed: {
        name: "Seed, passos, CFG, sampler",
        effect:
          "Definidos pelo provedor. O mesmo prompt duas vezes gera duas imagens diferentes.",
      },
      upscale: {
        name: "Upscale",
        effect:
          "O Venice cobra upscales de 2x e 4x na própria API. O {{appName}} não oferece isso para este modelo.",
      },
    },
  },
  workflow: {
    title: "Fluxo de trabalho: um retrato criativo, nada explícito",
    intro:
      "Exemplo de pedido: um retrato editorial para a capa de um conto. Nada explícito. O que aparece abaixo é o texto que você escreve. O resultado muda a cada geração, então avalie com os próprios olhos.",
    steps: {
      open: {
        title: "Abra o gerador com o Lustify v8",
        body: "O link abaixo abre o gerador de imagens com o Lustify v8 já selecionado. Em qualquer chat, “use o Lustify v8” faz o mesmo.",
      },
      prompt: {
        title: "Escreva o prompt sempre na mesma ordem",
        body: "Pessoa, roupa, cenário, luz, câmera. Uma ideia por trecho, separadas por vírgula. Checkpoints SDXL respondem melhor a trechos curtos e descritivos do que a frases longas.",
      },
      ratio: {
        title: "Escolha 2:3 para uma capa",
        body: "2:3 corresponde a 1024×1536 pixels. Papel de parede de celular: 9:16, ou seja, 1024×1792. Banner: 16:9, ou seja, 1792×1024.",
      },
      iterate: {
        title: "Mude uma coisa por vez",
        body: "Sem seed, cada geração é uma imagem nova. Troque um trecho por vez (luz, lente, cores) para saber o que mudou o resultado. {{runs}} gerações custam {{tenRuns}} créditos ({{tenRunsPrice}}).",
      },
      keep: {
        title: "Ajuste a favorita com um modelo de edição",
        body: "O Lustify não recebe a sua imagem de volta. Para trocar a roupa ou o fundo da imagem que você guardou, anexe-a em um chat e peça o Qwen Edit Uncensored ou o FireRed Image Edit.",
      },
    },
    exampleLabel:
      "Prompt de exemplo (o texto que você escreve, não uma resposta do modelo)",
    example:
      "photoreal portrait of a woman in her forties, grey wool fisherman sweater, standing on a harbor wall at dusk, wind in her hair, soft rim light from the left, 85mm lens look, shallow depth of field, muted blue and amber colors",
    exampleNote:
      "Cerca de 230 caracteres, bem abaixo do limite de 1.500. Proporção 2:3. Mantivemos o prompt em inglês de propósito.",
    generatorLink: "Abrir o gerador de imagens com o Lustify v8",
  },
  decide: {
    title: "Quando o Lustify v8 é a escolha certa, e quando não é",
    intro: "Escolha pela tarefa, não pelo rótulo.",
    useTitle: "Use o Lustify v8 para",
    use: {
      people:
        "Pessoas fotorrealistas: rostos, pele, corpos, luz natural. Conteúdo adulto ou não, sem camada de recusa e sem desfoque da nossa parte.",
      volume:
        "Muitas variações gastando pouco: com {{credits}} créditos por imagem, {{runs}} tentativas saem por {{tenRuns}} créditos.",
    },
    skipTitle: "Escolha outro modelo para",
    skip: {
      styles:
        "Ilustração, pintura, anime: o Chroma cobre mais estilos, e o Venice aceita prompts de até 7.500 caracteres nele.",
      edit: "Alterar uma imagem que você já tem: Qwen Edit Uncensored e FireRed Image Edit aceitam imagem como entrada.",
      text: "Letreiros, logos, pôsteres: nossas notas de modelo avaliam o Lustify como fraco em texto dentro da imagem. Modelos abertos e mainstream fazem isso melhor.",
      scenes:
        "Cenas lotadas, com muita gente: nossas notas também o avaliam como fraco em cenas complexas. Fique em uma ou duas pessoas por prompt.",
    },
  },
  compare: {
    title: "Modelos de imagem sem censura com o mesmo saldo",
    intro:
      "Direto do nosso registro, do mais barato ao mais caro. Os preços incluem a nossa margem de {{markup}}%. 1 crédito = {{creditValue}}.",
    colModel: "Modelo",
    colInput: "Entrada",
    colCredits: "Créditos / imagem",
    colBestFor: "Melhor para",
    inputText: "Texto",
    inputEdit: "Texto ou imagem",
    bestFor: {
      lustify: "Pessoas fotorrealistas",
      chroma: "Estilos artísticos, prompts longos",
      qwenEdit: "Edições sem censura da sua própria imagem",
      fireRed: "Edições precisas, o resto da imagem intacto",
      other: "Veja a página do modelo",
    },
    allLink: "Todos os modelos de imagem com nível de filtro e preço",
  },
  limits: {
    title: "Os limites, sem rodeios",
    intro: "Conheça antes de gastar.",
    textOnly:
      "Entra texto, sai imagem. Sem imagem de referência, sem inpainting, sem travar o rosto.",
    noSeed:
      "Sem controle de seed. Não dá para reproduzir uma imagem exata, então salve as que você gostar.",
    prompt:
      "1.500 caracteres por prompt. Corte adjetivos antes de cortar o assunto.",
    weak: "Nossas notas de modelo o avaliam como fraco em texto dentro da imagem, cenas complexas e estilos artísticos.",
    commercial:
      "Uso comercial: nosso catálogo o marca como restrito por uma licença comunitária, e a página no Civitai traz os termos de licença do próprio criador. Leia os dois antes de vender qualquer coisa feita com ele.",
    law: "Sem filtro da nossa parte, a responsabilidade legal é sua. Imagens sexuais de menores são crime em qualquer lugar. Em muitos países, imagens sexuais de uma pessoa real feitas sem consentimento também são.",
    callout:
      "Sem censura significa que não adicionamos filtro. Não significa que o modelo é bom em tudo. Use-o naquilo em que ele é melhor.",
  },
  faq: {
    title: "Perguntas frequentes",
    what: {
      q: "O que é o Lustify v8?",
      a: "A versão 8, chamada APEX no Civitai, do checkpoint LUSTIFY!: um fine-tune do Stable Diffusion XL feito pela comunidade para imagens adultas fotorrealistas. No {{appName}}, ele roda pelo Venice.ai por {{credits}} créditos a imagem.",
    },
    free: {
      q: "Dá para testar o Lustify v8 de graça?",
      a: "Sim, dentro dos créditos grátis. Os {{guestCredits}} créditos por mês sem conta cobrem {{freeImages}} imagens no Lustify v8. Depois disso, os planos começam em {{subPrice}} por mês.",
    },
    chroma: {
      q: "Lustify v8 ou Chroma?",
      a: "Lustify v8 para pessoas fotorrealistas. Chroma para variedade: ilustração, pintura, fantasia e prompts de até 7.500 caracteres. Aqui o Chroma custa {{chromaCredits}} créditos por imagem, então rode o mesmo prompt nos dois e compare.",
    },
    reference: {
      q: "O Lustify v8 aceita foto de referência ou mantém o mesmo rosto?",
      a: "Não. Ele só aceita texto. Para partir de uma imagem sua, use o Qwen Edit Uncensored ou o FireRed Image Edit.",
    },
    negative: {
      q: "O Lustify v8 aceita prompt negativo ou seed?",
      a: "Não no {{appName}}. Seed, passos, sampler e CFG são definidos pelo provedor. Você controla o prompt e a proporção.",
    },
    versions: {
      q: "O Lustify v8 é o mesmo que o Lustify SDXL ou a v7?",
      a: "Não. O Venice lista Lustify SDXL, Lustify v7 e Lustify v8 como modelos separados. O {{appName}} serve só a v8.",
    },
    commercial: {
      q: "Posso vender imagens feitas com o Lustify v8?",
      a: "Confira duas coisas antes: nosso catálogo o marca como restrito por uma licença comunitária, e a página no Civitai traz os termos de licença do criador. Na dúvida, não venda.",
    },
    roleplayLink:
      "Arte de personagens para as suas histórias: o guia de roleplay sem censura",
    abliteratedLink: "Modelos abliterated vs sem censura: a diferença",
    faqLink: "FAQ de IA sem censura: respostas diretas",
    pricingLink: "Ver planos e pacotes de créditos",
  },
  sources: {
    title: "Fontes",
    intro: "Fontes primárias, conferidas em 3 de dezembro de 2026.",
    items: {
      veniceModels:
        "API do Venice, lista ao vivo de modelos de imagem: especificação do Lustify v8, limite de prompt, passos, preço.",
      civitai:
        "Civitai, página do modelo LUSTIFY!: versões, modelo base, termos de licença.",
      registry:
        "Nosso registro de modelos (código aberto): nível, entradas, preço do provedor.",
      integration:
        "Nossa integração com o Venice (código aberto): tamanhos em pixels, verificação do limite de prompt, o que é enviado.",
    },
  },
  cta: {
    title: "Escreva o prompt. Gere a imagem.",
    subtitle:
      "O Lustify v8 já abre selecionado. {{credits}} créditos por imagem, sem desfoque da nossa parte.",
    generate: "Abrir o Lustify v8",
    models: "Comparar modelos de imagem",
  },
};
