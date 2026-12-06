import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: { tax: "Impostos", vatReturn: "Declaração de IVA" },
  title: "Rascunho da declaração de IVA",
  titleShort: "Rascunho de IVA",
  description:
    "Prepare o rascunho da declaração de IVA e exporte os valores para revisão.",
  company: {
    label: "Empresa",
    description: "Empresa para a qual você quer preparar a declaração",
  },
  period: {
    label: "Período",
    description:
      "Mês ou trimestre. As pequenas empresas alemãs também podem indicar o ano civil.",
    month: "{{month}} de {{year}}",
    quarter: "{{quarter}}º trimestre de {{year}}",
  },
  disclaimer:
    "Confira os valores antes de enviar a declaração pelo portal fiscal.",
  summary: "{{company}}, de {{from}} a {{to}}",
  formats: {
    DE_UST_ANNUAL: "Declaração anual de IVA alemão (§ 13b)",
    SK_DPH: "Campos da declaração DPH (DPHv25)",
    DE_USTVA: "Umsatzsteuer-Voranmeldung (UStVA)",
    DE_EUR_SMALL_BUSINESS:
      "Resumo EÜR (regime de pequenas empresas, § 19 UStG)",
    AT_UVA: "Umsatzsteuervoranmeldung (U30)",
    AT_EA_SMALL_BUSINESS:
      "Resumo de receitas e despesas (§ 6 Abs. 1 Z 27 UStG)",
    GENERIC_VAT: "Resumo da declaração de IVA por alíquota",
  },
  dueByFormat: {
    DE_UST_ANNUAL:
      "Entregue a declaração anual no ELSTER após conferir os adiantamentos devidos.",
    SK_DPH: "Envie por via eletrônica até o dia 25 do mês seguinte.",
    DE_USTVA: "Envie pelo ELSTER até o dia 10 do mês seguinte.",
    DE_EUR_SMALL_BUSINESS:
      "Envie o EÜR anual com a declaração de imposto de renda.",
    AT_UVA:
      "Envie pelo FinanzOnline até o dia 15 do segundo mês seguinte ao período.",
    AT_EA_SMALL_BUSINESS: "Resumo anual de receitas para pequenas empresas.",
    GENERIC_VAT: "Consulte o prazo de envio com a autoridade fiscal local.",
  },
  smallBusiness: {
    title:
      "O regime de isenção para pequenas empresas dispensa a declaração de IVA",
    body: {
      DE_UST_ANNUAL: "",
      SK_DPH: "Esta empresa não tem registro de IVA.",
      DE_USTVA: "Não é preciso enviar a UStVA periódica.",
      DE_EUR_SMALL_BUSINESS:
        "A isenção do § 19 aplica-se às suas vendas. Declare o IVA devido pelo § 13b nos períodos em causa. O resumo EÜR está abaixo.",
      AT_UVA: "Não é preciso enviar a UVA periódica.",
      AT_EA_SMALL_BUSINESS:
        "Esta empresa usa a isenção para pequenas empresas do § 6 Abs. 1 Z 27 UStG. Consulte abaixo o resumo de receitas e despesas do período.",
      GENERIC_VAT: "Este regime fiscal dispensa a declaração de IVA.",
    },
  },
  xmlSection: {
    SK_DPH: "Declaração de controle (KV DPH)",
    DE_USTVA: "XML da UStVA para o ELSTER",
    DE_EUR_SMALL_BUSINESS: "Exportação em XML",
    AT_UVA: "XML da UVA para o FinanzOnline (U30)",
    AT_EA_SMALL_BUSINESS: "Exportação em XML",
    GENERIC_VAT: "Exportação em XML",
  },
  xmlNote: {
    SK_DPH: "Envie o XML KVDPHv25 pelo portal eDane.",
    DE_USTVA:
      "XML de UStVA (ELSTER Anmeldungssteuern) pronto para importação pelo contador ou envio via ERiC. O envio direto e automatizado ao ELSTER exige certificado ERiC. Você também pode copiar os campos Kennzahlen acima para o Mein ELSTER ou baixar o CSV.",
    DE_EUR_SMALL_BUSINESS: "Use o CSV estruturado acima para preparar o EÜR.",
    AT_UVA:
      "XML U30 do FinanzOnline pronto para enviar pelo portal ou encaminhar para revisão contábil. Você também pode baixar o CSV estruturado acima.",
    AT_EA_SMALL_BUSINESS: "Use o CSV estruturado acima.",
    GENERIC_VAT:
      "Use o CSV estruturado acima para preparar a declaração fiscal local.",
  },
  lines: {
    title: "Campos da declaração",
    line: "Linha",
    meaning: "Descrição",
    base: "Base de cálculo",
    amount: "Valor",
    r01: "Base de cálculo a 19%",
    r02: "IVA a 19%",
    r01a: "Base de cálculo a 5%",
    r02a: "IVA a 5%",
    r03: "Base de cálculo a 23%",
    r04: "IVA a 23%",
    r09: "Base de cálculo da autoliquidação a 19% (você recolhe o imposto)",
    r10: "IVA por autoliquidação a 19%",
    r09a: "Base de cálculo da autoliquidação a 5%",
    r10a: "IVA por autoliquidação a 5%",
    r09b: "Base de cálculo da autoliquidação a 23%",
    r10b: "IVA por autoliquidação a 23%",
    r13: "Operações isentas",
    r14: "inclui fornecimentos de bens dentro da UE (§ 43)",
    r15: "inclui exportações (§§ 46, 47)",
    r17: "Total de IVA sobre vendas",
    r18: "IVA deduzido nas compras à alíquota de 19%",
    r18a: "IVA deduzido nas compras à alíquota de 5%",
    r19: "IVA deduzido nas compras à alíquota de 23%",
    r20: "inclui faturas nacionais com IVA a 19%",
    r20a: "inclui faturas nacionais com IVA a 5%",
    r21: "inclui faturas nacionais com IVA a 23%",
    r24: "Ajustes na base de cálculo (notas de crédito, § 25)",
    r25: "Ajustes no IVA (notas de crédito, § 25)",
    r32: "IVA a pagar",
    r33: "Excedente da dedução (reembolso)",
  },
  sections: {
    title: "Declaração de controle",
    section: "Seção",
    count: "Linhas",
    A1: "A.1 Faturas emitidas para contribuintes do IVA",
    A2: "A.2 Faturas nacionais emitidas com autoliquidação",
    B1: "B.1 Faturas recebidas cujo imposto você recolhe",
    B2: "B.2 Faturas nacionais recebidas com dedução de IVA",
    B31: "B.3.1 Faturas simplificadas recebidas (total)",
    C1: "C.1 Notas de crédito emitidas",
    D1: "D.1 Receita registrada em caixa fiscal",
    D2: "D.2 Outras operações (clientes sem número de IVA)",
  },
  warnings: {
    unclassifiedReverseCharge:
      "Antes de declarar, confira a base em EUR e o país do fornecedor em {{count}} lançamentos de autoliquidação.",
    noVatId:
      "A empresa não tem um número de IVA válido cadastrado. Adicione-o nas configurações da empresa antes do envio.",
    noTaxId:
      "A empresa não tem número fiscal (Steuernummer) cadastrado. Adicione-o nas configurações da empresa antes do envio pelo ELSTER.",
    customerVatIds:
      "{{count}} faturas de clientes sem número de IVA entram na seção D.2.",
    unmappedRates:
      "{{count}} registros usam alíquotas fora do padrão e ficaram fora dos campos da declaração. Confira esses registros.",
    b32Required:
      "O IVA deduzido de faturas simplificadas chegou a 3.000 EUR. Liste as faturas por fornecedor na seção B.3.2 antes do envio.",
  },
  actions: {
    downloadEur: "Descarregar o CSV da EÜR",
    openPortal: "Abrir {{portal}}",
    downloadXml: "Baixar XML",
    downloadCsv: "Baixar CSV",
    openCompanySettings: "Abrir configurações da empresa",
    showXml: "Mostrar XML",
    hideXml: "Ocultar XML",
    copy: "Copiar",
    copied: "Copiado",
    copyError:
      "Não foi possível copiar. Selecione o texto e copie manualmente.",
    openLedgerVat: "Ver IVA no razão contábil",
    openJournal: "Abrir diário contábil",
  },
  back: "Voltar",
  loading: "Preparando rascunho da declaração de IVA…",
  pickCompany:
    "Escolha uma empresa para preparar o rascunho da declaração de IVA.",
  empty: "Nenhum documento relevante neste período.",
  errors: {
    validation: {
      title: "Solicitação inválida",
      description: "Escolha uma empresa e informe um mês ou trimestre válido.",
    },
    unauthorized: {
      title: "Entre para continuar",
      description: "Entre na sua conta para preparar declarações de IVA.",
    },
    forbidden: {
      title: "Sem acesso",
      description: "Você não faz parte dessa empresa.",
    },
    notFound: {
      title: "Empresa não encontrada",
      description: "A empresa não existe ou está inativa.",
    },
    conflict: {
      title: "Conflito",
      description: "Os dados mudaram durante a preparação. Tente de novo.",
    },
    server: {
      title: "Falha ao preparar a declaração",
      description:
        "Não foi possível preparar a declaração de IVA. Tente de novo.",
    },
    network: {
      title: "Erro de rede",
      description: "Confira sua conexão e tente de novo.",
    },
    unknown: {
      title: "Erro inesperado",
      description: "Algo deu errado. Tente de novo.",
    },
    unsavedChanges: {
      title: "Alterações não salvas",
      description: "Salve ou descarte suas alterações primeiro.",
    },
  },
  success: {
    title: "Declaração de IVA preparada",
    description:
      "Os campos da declaração e os arquivos exportados refletem os documentos salvos.",
  },
};
