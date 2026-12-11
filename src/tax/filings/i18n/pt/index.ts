import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  back: "Voltar",
  list: {
    title: "Registro de entregas",
    description:
      "Consulte as entregas obrigatórias e os comprovantes originais por empresa e período.",
    empty: "Nenhuma entrega para esta seleção.",
    chooseCompany: "Selecione uma empresa para consultar as entregas.",
    loading: "Carregando o histórico de entregas…",
    clearPeriod: "Todos os períodos",
    previous: "Anterior",
    page: "Página {{page}}",
    next: "Próxima",
    total: "Entregas",
  },
  draft: {
    title: "Novo rascunho de entrega",
    description:
      "Selecione o tipo de entrega, o período e o modo. O registro conserva uma cópia fixa do arquivo.",
    save: "Salvar rascunho",
    saved: "Rascunho registrado",
    statementDates: "Informe as duas datas no formato AAAA-MM-DD.",
    vatPeriod: "Use AAAA-MM, AAAA-Q1 a AAAA-Q4 ou AAAA para uma entrega anual.",
    controlHelp:
      "Deixe o arquivo em branco para gerar um KVDPH normal a partir do relatório. Anexe o XML oficial para retificar ou substituir uma entrega confirmada.",
    attachmentHelp:
      "Anexe o PDF ou XML exato que será entregue. Informe o código de formulário que consta no arquivo. Limite de 2 MiB.",
  },
  actions: {
    title: "Ação da entrega",
    description: "Escolha uma ação e confira os dados da entrega.",
    export: "Preparar download",
    simulate: "Executar simulação",
    confirm: "Registrar comprovante oficial",
    saved: "Entrega atualizada",
    save: "Aplicar",
    exportHelp:
      "Use o arquivo salvo no portal autorizado. Guarde o comprovante de recebimento da autoridade e registre-o aqui.",
    simulationHelp:
      "Esta simulação é local e gera somente uma referência de teste.",
    confirmedHelp:
      "Uma pessoa responsável registrou o comprovante de recebimento da autoridade indicada.",
    receiptHelp:
      "Informe as datas no formato AAAA-MM-DD e anexe o comprovante de recebimento original em PDF ou XML, até 2 MiB.",
    attest:
      "Conferi que o comprovante da autoridade corresponde a esta empresa, ao período e ao arquivo exato entregue.",
    saveOriginal: "Salvar arquivo original",
    portal: "Portal de entrega",
    guide: "Guia oficial do eDane",
    form: "Formulário ou guia oficial",
    report: "Abrir relatório de origem",
    replace: "Criar entrega substituta",
    correct: "Criar retificação",
  },
  original: {
    title: "Comprovante oficial original",
    description: "Baixe o arquivo exato anexado ao registrar o comprovante.",
  },
  fields: {
    company: "Empresa",
    filing: "ID da entrega",
    country: "País",
    kind: "Tipo de entrega",
    mode: "Modo",
    status: "Situação",
    source: "Origem do arquivo",
    period: "Período do IVA",
    from: "Início do período",
    to: "Fim do período",
    form: "Código do formulário",
    formFrom: "Formulário válido a partir de",
    formTo: "Formulário válido até",
    previous: "ID da entrega anterior",
    relation: "Vínculo",
    artifact: "Arquivo da entrega",
    mediaType: "Tipo de arquivo",
    original: "Arquivo original",
    sha256: "SHA-256",
    created: "Rascunho registrado em",
    operator: "Responsável",
    platform: "Canal de acesso",
    downloaded: "Download disponibilizado em",
    resolved: "Resultado registrado em",
    successor: "ID da entrega posterior",
    simulation: "Referência da simulação",
    reference: "Referência do comprovante",
    issuer: "Autoridade emissora",
    submitted: "Data da entrega",
    acknowledged: "Data do recebimento",
    receipt: "Comprovante oficial de recebimento",
    page: "Página",
  },
  kinds: {
    vat: "Declaração de IVA",
    control: "Demonstrativo de controle do IVA",
    statements: "Demonstrações contábeis",
  },
  modes: {
    manual: "Entrega manual",
    sandbox: "Ambiente de testes local",
  },
  statuses: {
    draft: "Rascunho",
    downloaded: "Baixado",
    simulated: "Simulado",
    confirmed: "Confirmado pelo operador",
  },
  relations: {
    correction: "Retificação de",
    replacement: "Substituição de",
  },
  sources: {
    report: "Gerado a partir do relatório",
    operator: "Original fornecido pelo operador",
  },
  errors: {
    invalid: "Confira os dados da entrega.",
    forbidden: "Esta operação exige permissão na empresa.",
    missing:
      "Nenhuma entrega ou arquivo original corresponde a esta empresa e ID.",
    conflict:
      "A ação é incompatível com a situação da entrega, um registro vinculado ou o comprovante.",
    server: "A operação falhou. Tente novamente.",
    unsaved: "Confira as alterações não salvas.",
    period: "Informe um período válido para este tipo de entrega.",
    previous:
      "Selecione uma entrega anterior da mesma empresa, formulário, período e modo.",
    artifact: "Anexe o PDF ou XML exato e confira o código do formulário.",
    control:
      "O demonstrativo deve corresponder ao formulário oficial, à empresa, ao período e à modalidade e passar na validação XSD.",
    receipt:
      "Anexe o comprovante de recebimento da autoridade e confira a referência, as datas e a impressão digital do arquivo entregue.",
  },
};
