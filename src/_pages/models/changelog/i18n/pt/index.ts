import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    category: "Modelos de IA",
    title: "Changelog de modelos de IA: novos e legados | {{appName}}",
    description:
      "Cada mudança de modelo no {{appName}}, com data: modelos novos, aposentados e seus substitutos, preços e tiers. Direto do nosso registro, com feed RSS.",
    imageAlt: "Changelog de modelos no {{appName}}",
    keywords:
      "changelog de modelos de IA, novos modelos de IA, mudanças de preço de LLM, modelos de IA descontinuados, atualizações de modelos sem censura, {{appName}}",
  },
  breadcrumb: {
    models: "Modelos de IA",
    changelog: "Changelog",
  },
  hero: {
    eyebrow: "Atualizado em {{date}}",
    title: "Changelog de modelos",
    subtitle:
      "Quais modelos entraram, quais viraram legado, o que ficou mais barato. Cada entrada tem data e sai direto do nosso registro de modelos.",
    rss: "Feed RSS",
    allModels: "Todos os modelos",
  },
  stats: {
    added: "Modelos adicionados",
    legacy: "Movidos para legado",
    repriced: "Mudanças de preço",
    since: "Monitorado desde",
  },
  badge: {
    replaces: "Assume as conversas",
    added: "Novo",
    legacy: "Legado",
    restored: "De volta",
    repriced: "Preço",
    tier: "Tier",
    removed: "Removido",
  },
  title: {
    added: "Modelo novo",
    legacy: "Movido para legado",
    restored: "De volta ao catálogo",
    repriced: "Mudança de preço",
    tier: "Mudança de tier",
    removed: "Removido",
  },
  summary: {
    added: "Modelo novo no tier {{tier}}.",
    legacy: "Movido para legado. Não aparece mais no seletor de modelos.",
    retiredProvider:
      "Aposentado: o provedor não o oferece mais (verificado em {{date}}). Oculto no seletor de modelos.",
    replacedBy: "As conversas que o usavam agora continuam com",
    replaces: "Agora atende as conversas que usavam",
    restored: "De volta ao catálogo ativo.",
    tier: "Passou do tier {{from}} para {{to}}.",
    removed: "Não é mais oferecido.",
    priceUp: "{{metric}} subiu {{percent}}",
    priceDown: "{{metric}} caiu {{percent}}",
  },
  metric: {
    input: "Preço de entrada",
    output: "Preço de saída",
    image: "Preço por imagem",
    second: "Preço por segundo",
    clip: "Preço por clipe",
    character: "Preço por caractere",
    fixed: "Preço por mensagem",
  },
  list: {
    heading: "Todas as mudanças",
    empty: "Nenhuma mudança registrada ainda.",
    count: "{{count}} mudanças",
  },
  about: {
    heading: "De onde vêm esses dados",
    body: "Cada registro é gerado a partir do histórico de versões do nosso registro de modelos: os mesmos arquivos que controlam o seletor de modelos, os preços e a cobrança. Ninguém digita esta lista à mão. As datas marcam quando a mudança entrou no registro.",
    prices:
      "As mudanças de preço comparam a rota pública mais barata entre provedores, antes e depois. A variação pode vir de o provedor mudar o preço ou de uma rota mais barata ser adicionada ou removida.",
    start:
      "O monitoramento começa em {{date}}. Modelos que já estavam no ar nessa data não têm registro de Novo.",
  },
  model: {
    heading: "O que mudou",
    intro:
      "Mudanças datadas de {{model}}, direto do nosso registro de modelos.",
    none: "Nenhuma mudança em {{model}} desde o início do monitoramento, em {{date}}.",
    link: "Changelog completo de modelos",
  },
  index: {
    link: "Changelog de modelos",
    hint: "Modelos novos, legados e com preço alterado, com data",
  },
  feed: {
    title: "Changelog de modelos do {{appName}}",
    description:
      "Modelos de IA novos, legados e com preço alterado no {{appName}}, com data, direto do nosso registro de modelos.",
  },
};
