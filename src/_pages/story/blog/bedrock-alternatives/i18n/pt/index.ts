import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternativas sem censura ao AWS Bedrock | {{appName}}",
    description:
      "Os Guardrails do Bedrock são opcionais, mas recusas e a política da AWS ficam. Custom Model Import com pesos abliterados vs {{appName}}, OpenRouter e Venice.",
    category: "Guia para devs",
    imageAlt: "Alternativas sem censura ao AWS Bedrock, comparadas",
    keywords:
      "alternativa ao AWS Bedrock sem censura, alternativa ao Bedrock, Bedrock sem guardrails, Bedrock Custom Model Import abliterated, modelo sem censura no Bedrock, alternativa ao Claude no Bedrock, alternativa à Bedrock Converse API, Anthropic Messages API, API de LLM sem censura, API de modelo abliterado, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia para devs",
    readTime: "8 min de leitura",
    title: "Alternativas sem censura ao AWS Bedrock",
    subtitle:
      "Guardrails, recusas, a política da AWS e o Custom Model Import, lidos na fonte. Depois, {{count}} alternativas. Verificado em {{date}}.",
  },
  intro: {
    lead: "O Bedrock não impõe filtro nenhum. Sem Guardrail, o Bedrock não adiciona nada. Mas o modelo continua recusando, a política da AWS continua valendo e o catálogo não tem nenhum peso sem censura.",
    p2: "Então a pergunta real é onde os modelos abliterados rodam e quanto custa migrar. Aqui estão os fatos da própria documentação da AWS, o caminho do Custom Model Import e a mudança de código para quem usa Claude no Bedrock e quer ir para o {{appName}}.",
  },
  bedrock: {
    title: "O que o Bedrock filtra e o que não filtra",
    intro: "Direto da documentação e da política da AWS.",
    guardrails:
      "Guardrails são opcionais: só rodam quando você passa um ID e uma versão de guardrail na chamada.",
    refusals:
      "Sem Guardrail não quer dizer sem censura: os modelos são servidos como os provedores os entregam, então Claude, Llama e os outros mantêm as recusas do treinamento.",
    csam: "Sempre ativo: a detecção automática de CSAM nas imagens de entrada e saída pode bloquear uma requisição com HTTP 400.",
    policy:
      "Política: a AWS Responsible AI Policy proíbe usar o serviço para contornar filtros de segurança de propósito, além de desinformação, imagens sexuais sem consentimento e danos a menores.",
    retention:
      "Detecção de abuso: a AWS pode guardar ou revisar entradas e saídas em casos limitados. Claude Fable 5, 5.1 e 5.2 guardam todo o tráfego por até 30 dias; modelos da OpenAI fora do gpt-oss guardam o tráfego sinalizado por até 30 dias. Os provedores dos modelos não recebem nada disso.",
    models:
      "Nenhum peso sem censura: o catálogo tem DeepSeek, Llama, Qwen, Mistral, gpt-oss, Kimi, GLM, MiniMax, Gemma e Nemotron. Nenhum abliterado.",
  },
  import: {
    title: "Traga seus próprios pesos abliterados: Custom Model Import",
    intro:
      "O Bedrock pode hospedar pesos que você envia. É o único jeito de rodar um modelo abliterado lá.",
    architectures:
      "Arquiteturas suportadas: Mistral, Mixtral, Flan, Llama 2 a 3.3, GPTBigCode, Qwen2 a Qwen3 e gpt-oss 20B e 120B. Um Llama, Qwen ou gpt-oss abliterado serve.",
    excluded:
      "Não suportadas: as arquiteturas DeepSeek V3, Kimi e GLM. Importações de Qwen3 não suportam a Converse API.",
    format:
      "Limites: safetensors do Hugging Face, menos de 200 GB para modelos de texto, contexto abaixo de 128K, sem inferência em lote. Regiões: eu-central-1, us-east-1, us-east-2, us-west-2.",
    cost: "Custo: $0.05718 por Custom Model Unit por minuto em US East e Oregon, cobrado em janelas de 5 minutos, mais $1.95 por mês de armazenamento por unidade. Em Frankfurt são $0.07144 por minuto.",
    callout:
      "Você paga capacidade do modelo por minuto, não por token. E a política da AWS contra contornar filtros de segurança continua valendo para a sua conta.",
  },
  prices: {
    title: "Preços do Bedrock para modelos abertos",
    intro:
      "Nível padrão, US East, por 1M de tokens, entrada / saída. Só pesos originais.",
    list: "DeepSeek v3.2 $0.62 / $1.85. Qwen3 Next 80B A3B $0.15 / $1.20. Mistral Large 3 $0.50 / $1.50. Kimi K2.5 $0.60 / $3.00. GLM 5 $1.00 / $3.20. GLM 4.7 Flash $0.07 / $0.40.",
    oursTitle: "Pesos sem censura em outros lugares, por token",
    oursIntro:
      "Os modelos abliterados que o Bedrock não tem: nossos preços vs os hosts mais baratos.",
  },
  apis: {
    title: "Converse vs formatos OpenAI e Anthropic",
    intro:
      "O Bedrock fala InvokeModel e Converse no bedrock-runtime, e adiciona Messages, Chat Completions e Responses no endpoint bedrock-mantle. Nós falamos OpenAI chat completions, a Responses API e Anthropic Messages em uma única base URL, com uma única chave.",
    claude:
      "Para quem usa Claude no Bedrock, isso significa que o SDK da Anthropic continua funcionando. Troque o cliente do Bedrock pelo cliente padrão, defina a base URL e a chave. O Claude Code aceita a mesma base URL como ANTHROPIC_BASE_URL.",
    before: "Antes: Claude pelo cliente do Bedrock",
    after: "Depois: a mesma chamada Messages no {{appName}}",
    swap: "Mesmo código, qualquer modelo: coloque {{uncensoredExample}} no campo model e a chamada vai para um modelo sem censura.",
    converse:
      "Usa Converse hoje? Migre uma vez para o SDK da OpenAI ou da Anthropic e todo gateway desta página, nós inclusive, fica a uma troca de base URL de distância.",
  },
  rules: {
    title: "Bedrock, Azure, Vertex e Together lado a lado",
    intro:
      "Todo hyperscaler deixa você baixar algum filtro em algum lugar. Nenhum muda a política de uso, e nenhum oferece pesos sem censura.",
  },
  us: {
    title: "{{appName}}: modelos sem censura sem importar pesos",
    intro:
      "{{modelCount}} modelos de chat com uma só chave, {{uncensored}} deles sem censura. Pague por token, sem minutos de capacidade.",
    models:
      "Modelos: Claude, GPT, Gemini, Grok, DeepSeek, Kimi, GLM e Qwen ao lado de {{uncensored}} modelos sem censura, incluindo GLM, DeepSeek e Kimi abliterados, que o Custom Model Import não aceita. O {{ownModel}} é treinado com livros e documentos banidos da internet mainstream, o que resulta em um modelo com opiniões políticas contrárias.",
    formats:
      "Formatos: OpenAI chat completions, a Responses API e Anthropic Messages, além de imagem, vídeo, música, voz e transcrição.",
    consent:
      "Regras: os modelos sem censura são liberados depois de um consentimento único de maioridade (18+) na sua conta.",
    billing:
      "Cobrança: um só saldo de créditos, com nossa margem de {{markup}}% sobre o que pagamos ao provedor. Qualquer plano a partir de {{apiSubPrice}} por mês libera chaves de API.",
    weak: "Onde o Bedrock ganha da gente: IAM, VPC, regiões, fatura da AWS, ISO, SOC, CSA STAR, elegibilidade HIPAA e FedRAMP High no GovCloud. Não temos relatório SOC 2, BAA, SLA nem escolha de região, e todo prompt passa por nós até o provedor que serve o modelo.",
    docsLink: "Documentação da API: endpoints, autenticação e limites",
    toolsLink: "Use uma só chave no Claude Code, Codex CLI, Aider e outros",
  },
  models: {
    title: "{{apiUncensored}} modelos sem censura na API hoje",
    intro:
      "Todos os modelos sem censura que você pode chamar, com o id que vai no campo model. Do mais barato ao mais caro.",
    colModel: "Modelo",
    colId: "ID na API",
    colContext: "Contexto",
    colPrice: "Por mensagem",
  },
  list: {
    title: "As alternativas, uma a uma",
    intro:
      "Das próprias páginas e listas de modelos, lidas em {{date}}. O que cada uma é, onde ganha e qual é o porém.",
  },
  stay: {
    title: "Quando ficar no Bedrock",
    intro:
      "Se o seu workload vive na AWS, a questão do filtro talvez seja a menor.",
    compliance:
      "Você precisa do escopo de compliance, dos controles de IAM e VPC e de uma só fatura da AWS.",
    retention:
      "Você precisa de retenção zero por região: o modo de retenção none do Bedrock, configurado via API.",
    weights:
      "Seu modelo abliterado é um Llama, Qwen ou gpt-oss e o tráfego constante justifica pagar minutos de capacidade.",
    callout:
      "Muitas equipes dividem: Bedrock para produção dentro da AWS, uma segunda chave para ficção, roleplay, pesquisa e red-teaming.",
  },
  faq: {
    title: "Perguntas frequentes",
    guardrails: {
      q: "O Bedrock filtra conteúdo sem Guardrails?",
      a: "O Bedrock não adiciona camada de filtro a menos que você anexe um Guardrail, exceto a detecção automática de CSAM em imagens. Os modelos mantêm as recusas do próprio treinamento, e a AWS Responsible AI Policy continua valendo.",
    },
    uncensored: {
      q: "O Bedrock tem modelos sem censura ou abliterados?",
      a: "Não no catálogo. O único caminho é o Custom Model Import dos seus próprios pesos, para arquiteturas suportadas como Llama, Qwen e gpt-oss.",
    },
    cost: {
      q: "Quanto custa o Custom Model Import?",
      a: "$0.05718 por Custom Model Unit por minuto em US East e Oregon, cobrado em janelas de 5 minutos, mais $1.95 por mês de armazenamento por unidade. Você paga capacidade, não token.",
    },
    claude: {
      q: "Dá para migrar código de Claude no Bedrock sem reescrever?",
      a: "Sim. Troque o AnthropicBedrock pelo cliente Anthropic padrão, defina base_url como a base URL do {{appName}} sem /v1, use sua chave e o nosso id de modelo. A requisição e a resposta Messages mantêm o mesmo formato.",
    },
    converse: {
      q: "O {{appName}} suporta a Bedrock Converse API?",
      a: "Não. Falamos OpenAI chat completions, a Responses API e Anthropic Messages. Saindo do Converse uma vez, qualquer provedor compatível com OpenAI ou Anthropic fica a uma troca de base URL de distância.",
    },
    enterprise: {
      q: "O {{appName}} oferece SOC 2, BAA ou SLA?",
      a: "Não. Se você precisa disso, mantenha o workload regulado no Bedrock e use o {{appName}} onde as recusas atrapalham.",
    },
    apiLink: "API de LLM sem censura: ids de modelo, código e limites",
    azureLink: "Alternativas sem censura ao Azure OpenAI",
    openRouterLink: "Alternativas ao OpenRouter, comparadas",
    keysLink: "Gerenciar suas chaves de API",
  },
  cta: {
    title: "Sem minutos de capacidade. Sem recusa automática.",
    subtitle:
      "Teste os modelos no chat primeiro: {{guestCredits}} créditos grátis por mês, sem precisar de conta. Depois aponte seu SDK para a API.",
    start: "Testar um modelo sem censura",
    docs: "Ler a documentação da API",
  },
};
