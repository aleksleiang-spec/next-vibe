import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  rules: {
    checked:
      "Lido na documentação e nas políticas oficiais de cada provedor em {{date}}. No celular, role para o lado.",
    columns: {
      name: "Serviço",
      defaults: "Filtro padrão",
      off: "Como desligar",
      models: "Modelos sem censura",
      weights: "Seus próprios pesos",
      rules: "Regras de conteúdo que continuam",
    },
    rows: {
      azure: {
        defaults: "Ligado em todos os modelos, exceto o Whisper.",
        off: "Só com aprovação. Clientes podem afrouxar no máximo até High. Controle total exige uma solicitação, aberta só a clientes atendidos por uma equipe de contas da Microsoft ou por um programa elegível.",
        models: "Nenhum encontrado no catálogo.",
        weights: "Não verificado para este guia.",
        rules:
          "O Código de Conduta proíbe conteúdo sexual explícito e chatbots eróticos ou românticos, com filtro ligado ou desligado.",
      },
      bedrock: {
        defaults:
          "Nenhum filtro do Bedrock, a menos que você anexe um Guardrail. A detecção de CSAM fica sempre ligada.",
        off: "Não informe o ID do guardrail. As recusas do próprio modelo continuam.",
        models: "Nenhum no catálogo.",
        weights:
          "Custom Model Import: arquiteturas Llama, Mistral, Qwen e gpt-oss, cobradas por minuto de Custom Model Unit.",
        rules:
          "A Responsible AI Policy proíbe burlar filtros de segurança e imagens sexuais sem consentimento.",
      },
      vertex: {
        defaults:
          "Desligado por padrão a partir do gemini-3.5-flash. Os danos graves continuam bloqueados.",
        off: "Coloque os limites em OFF. As recusas treinadas do Gemini continuam.",
        models: "Nenhum na lista de modelos abertos.",
        weights: "Deploy próprio no Model Garden com contêineres vLLM ou TGI.",
        rules:
          "A Prohibited Use Policy proíbe conteúdo sexual explícito e burlar filtros de segurança.",
      },
      together: {
        defaults: "Nenhuma opção de filtro documentada nas páginas que lemos.",
        off: "Não se aplica.",
        models: "Nenhum na lista serverless.",
        weights:
          "Endpoints dedicados a partir de US$ 5,49 por hora de H100. Uploads precisam ser fine-tunes de uma arquitetura suportada.",
        rules: "Os termos proíbem conteúdo obsceno e pornografia.",
      },
      us: {
        defaults:
          "Você escolhe o modelo: mainstream, aberto ou sem censura. Nenhuma censura da plataforma por cima.",
        off: "Escolha um modelo sem censura e confirme uma única vez que tem 18+.",
        models: "{{uncensored}} disponíveis agora.",
        weights: "Não suportado. Oferecemos um catálogo selecionado.",
        rules:
          "Os modelos sem censura são liberados após um consentimento 18+ feito uma única vez. Os termos do provedor do modelo continuam valendo.",
      },
    },
    sourceLabels: {
      filters: "{{name}}: documentação de filtros",
      access: "{{name}}: regras de acesso",
      policy: "{{name}}: política de uso",
      privacy: "{{name}}: tratamento de dados",
      pricing: "{{name}}: preços",
      import: "{{name}}: pesos próprios",
    },
    sourcesTitle: "Fontes",
  },
  prices: {
    columns: {
      model: "Modelo",
      provider: "Provedor",
      input: "Entrada / 1M",
      output: "Saída / 1M",
    },
    us: "{{appName}}",
    live: "preço ao vivo",
    source: "fonte",
    note: "USD por 1M de tokens. Preços dos concorrentes lidos em {{date}} nas listas públicas de modelos. O nosso vem ao vivo do nosso registro, já com nossa margem de {{markup}}%. Quando há uma rota mais barata configurada, usamos essa rota e o preço exibido acompanha.",
  },
  alts: {
    heading: "{{number}}. {{name}}",
    strength: "Ponto forte:",
    catch: "Porém:",
    sources: "Fontes:",
    versusLink: "{{appName}} vs {{name}}: comparação completa",
    openRouter: {
      what: "Gateway com 477 modelos atrás de uma única chave. Sem margem sobre a inferência, taxa de 5,5% na compra de créditos (5% em cripto).",
      strength:
        "Use suas próprias chaves de provedor de graça até US$ 25.000 por mês, roteamento com retenção zero de dados por requisição, pagamento em USDC.",
      catch:
        "17 modelos de roleplay ou ajustados para ser sem censura, nenhum ID com “abliterated” ou “uncensored” no nome. Nenhum endpoint Anthropic Messages na visão geral da API.",
    },
    venice: {
      what: "App de chat mais uma API compatível com OpenAI. Fine-tunes próprios Venice Uncensored 1.2 (US$ 0,20 / US$ 0,90) e Venice Role Play Uncensored, ao lado de modelos abliterados de GLM, DeepSeek, Gemma e Qwen.",
      strength:
        "Imagem, vídeo, voz e música na mesma API. Opções de modelo criptografadas e em TEE. Pague por requisição com uma carteira USDC via x402, sem conta.",
      catch:
        "Sem endpoint nativo Anthropic Messages, o Claude Code precisa de um proxy local. Os termos proíbem revender o acesso. O plano grátis dá 10 prompts de texto por dia.",
    },
    nanoGpt: {
      what: "Gateway pré-pago com 610 modelos, cerca de 54 deles abliterados ou sem censura.",
      strength:
        "OpenAI chat completions, Responses e Anthropic Messages. Bitcoin e Monero, sem conta, revenda pré-paga permitida.",
      catch:
        "Catálogo bagunçado, com muitos IDs sem censura quase duplicados. O produto foi pensado primeiro como gateway.",
    },
    openUncensored: {
      what: "Roteador de API para pesos abliterados: 58 modelos de texto, 20 de imagem e 3 de vídeo com uma chave pré-paga. Sua chave é sua conta.",
      strength:
        "Sem comissão sobre os preços dos provedores. GLM 5.3 Flash Uncensored a partir de US$ 0,12 / US$ 0,50. Formatos OpenAI, Responses e Anthropic na mesma base URL.",
      catch:
        "Sem plano grátis, cripto não é mencionada, metadados das requisições guardados por até dois anos. Sem chat na web, só um app desktop.",
    },
    refuseless: {
      what: "Host só de API para pesos abertos sem recusas: quatro modelos abliterados com 1M de contexto, mais alguns originais.",
      strength:
        "DeepSeek V4.1 Flash abliterado a US$ 0,12 / US$ 0,45 e GLM 5.3 Flash abliterado a US$ 0,12 / US$ 0,50. Chat completions, Responses, Anthropic Messages e embeddings.",
      catch:
        "Sem interface de chat. As páginas de privacidade e termos bloquearam nosso leitor, então leia você mesmo antes de colocar em produção.",
    },
    abliterationHosts: {
      what: "Mais duas APIs de modelos abliterados. A NEAR AI Cloud roda modelos em enclaves de hardware: Qwen 3.8 27B Abliterated a US$ 0,04 / US$ 1,35. A abliteration.ai vende modelos abliterados com marca própria a partir de US$ 1 / US$ 2.",
      strength:
        "NEAR: sem solicitação, sem verificação de identidade, atestação verificável. abliteration.ai: prompts processados em memória e não armazenados por padrão, região na UE, formatos OpenAI e Anthropic.",
      catch:
        "Catálogos pequenos. A NEAR não menciona formato Anthropic. A abliteration.ai custa mais que Refuseless ou NEAR por pesos parecidos.",
    },
    togetherFireworks: {
      what: "Nuvens de inferência rápida para modelos abertos originais. A Together oferece 24 modelos de chat serverless, nenhum sem censura. A Fireworks lista modelos Dolphin, Hermes e Dobby Unhinged, sem status serverless confirmado.",
      strength:
        "Together: OpenAI, Responses e Anthropic Messages, retenção zero de dados em autoatendimento. Fireworks: sem logs de prompts por padrão em modelos abertos, até 6.000 requisições por minuto.",
      catch:
        "Os termos da Together proíbem conteúdo obsceno e pornografia. A Fireworks exige que você garanta que sua entrada não tem nudez nem conteúdo sexualmente sugestivo.",
    },
    selfHost: {
      what: "Rode pesos abliterados você mesmo. Ollama e LM Studio numa workstation, vLLM ou TGI nas suas próprias GPUs. Todos falam o formato OpenAI chat completions.",
      strength:
        "Os prompts nunca saem das suas máquinas. Qualquer modelo abliterado em GGUF ou safetensors que você conseguir baixar. Uso local não custa nada além do hardware.",
      catch:
        "GPUs, atualizações e uptime ficam por sua conta. Modelos do porte dos de ponta exigem hardware de datacenter.",
    },
  },
};
