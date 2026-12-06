import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Ferramentas de IA",
  backToChat: "Voltar ao chat",
  description:
    "Escolha as ferramentas que a IA pode usar. Fixe as que devem ficar sempre no contexto.",
  openFullPage: "Abrir página completa",
  modal: {
    title: "Ferramentas de IA",
    description:
      "Escolha as ferramentas que a IA pode usar. Fixe as que devem ficar sempre no contexto.",
  },
  widget: {
    tools: "Ferramentas",
    overrideForSlot: "Personalizar ferramentas deste slot",
    inheritedDefaults:
      "Este slot usa as configurações herdadas. Ative esta opção para personalizar.",
    customToolsConfigured: "Este slot usa ferramentas personalizadas.",
    deselectAll: "Desmarcar todas",
    selectAll: "Selecionar todas",
    reset: "Restaurar padrão",
    pinnedToContext: "fixada no contexto",
    requiresConfirmation: "exige confirmação",
    loadingTools: "Carregando ferramentas...",
  },
  guest: {
    description:
      "Gerencie sua conta, confira o saldo de créditos e crie com IA.",
    signIn: "Entre para ver suas ferramentas",
    publicTools: "Explore sem fazer login",
  },
  loadError: {
    title: "Não foi possível abrir o painel de administração",
    message:
      "Não deu para verificar sua sessão. Recarregue a página. Se o problema persistir, entre de novo.",
    reload: "Recarregar",
    signIn: "Entrar",
  },
};
