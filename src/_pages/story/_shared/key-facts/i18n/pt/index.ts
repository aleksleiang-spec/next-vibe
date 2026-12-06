import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  heading: "{{appName}} em {{count}} fatos",
  intro:
    "A versão curta. Cada número vem ao vivo do nosso catálogo de modelos e da tabela de preços.",
  facts: {
    what: "{{appName}} é uma plataforma de chat com IA sem censura: {{modelCount}} modelos de chat de {{labCount}} laboratórios em uma só conta ({{currentCount}} atuais: {{mainstream}} mainstream, {{open}} abertos, {{uncensored}} sem censura), além de {{mediaCount}} modelos de imagem, vídeo, música e voz com os mesmos créditos.",
    filter:
      "Você escolhe o nível de filtro: escolha o modelo por chat, até por mensagem. Os modelos sem censura são liberados depois de uma confirmação única de 18+, sem nenhuma camada de recusa nossa por cima. Os modelos mainstream mantêm os filtros do fabricante.",
    kinds:
      "Dois tipos de sem censura. {{refusalsRemoved}} modelos são modelos mainstream ou abertos sem as recusas (abliterados ou com fine-tuning): mesmo treinamento, eles simplesmente respondem. O UncensoredLM é treinado com livros e documentos banidos da internet mainstream, o que resulta em um modelo com opiniões políticas contrárias.",
    kindsRefusalsOnly:
      "Aqui, sem censura significa modelos mainstream ou abertos sem as recusas (abliterados ou com fine-tuning): mesmo treinamento, eles simplesmente respondem.",
    free: "Grátis todo mês, sem cartão: {{guestCredits}} créditos sem conta, {{freeCredits}} com uma conta grátis, {{maxCredits}} com uma conta grátis e a inscrição na newsletter confirmada.",
    plans:
      "Planos: {{planList}} por mês, a partir de {{subCredits}} créditos. 1 crédito = {{creditValue}}, e cada página de modelo mostra o preço por mensagem.",
    packs:
      "Pacotes de créditos ({{packPrice}} por {{packCredits}} créditos) recarregam uma assinatura ativa e nunca expiram.",
    api: "API: endpoints compatíveis com OpenAI e Anthropic para chat, imagens, vídeo, fala e música em {{apiBaseUrl}}. Qualquer plano libera o acesso, a partir de {{apiSubPrice}} por mês. Créditos grátis não liberam.",
    payment: "Pagamento: {{payment}}.",
    privacy:
      "Privacidade: contas, chats e arquivos ficam nos nossos próprios servidores na Alemanha. Chats anônimos ficam no seu navegador. Sem rastreadores de terceiros, sem pixels de anúncio.",
    openSource:
      "Fundado em {{foundedYear}}. Código aberto: MIT para o app, GPL-3.0 para o núcleo do framework next-vibe. Hospede você mesmo com git clone, bun install e vibe dev. A configuração acontece no navegador.",
  },
  payment: {
    stripe: "cartão via Stripe",
    whop: "cartão via Whop",
    nowpayments: "cripto via NOWPayments",
    nowpaymentsCards: "cripto e cartão via NOWPayments",
  },
};
