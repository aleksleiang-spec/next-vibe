import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Demonstrações contábeis",
  description:
    "Prepare o balanço e a demonstração do resultado com os lançamentos contabilizados. Confira os dois exercícios antes de exportar.",
  company: "Empresa",
  year: "Ano de início do exercício",
  classification: "Porte segundo as regras locais",
  country: "País",
  currency: "Moeda funcional",
  current: "Exercício atual",
  previous: "Exercício anterior",
  form: "Formulário oficial",
  lines: "Rubricas das demonstrações",
  accounts: "Contas do razão",
  checks: "Diferenças de conciliação (atual / anterior)",
  blockers: "Pendências",
  downloadWorksheet: "Baixar planilha com os comprovantes",
  downloadXml: "Baixar XML validado",
  reviewToken: "Impressão digital da planilha",
  preparedAt: "Data de preparação da planilha",
  ready: "Planilha de demonstrações pronta",
  export: "Revisar para exportar XML",
  exportDescription:
    "Informe as referências da revisão contábil e valide os valores com o esquema XML oficial.",
  review: "Referência da revisão contábil",
  notes: "Referência das notas explicativas aprovadas",
  largeSchedules:
    "Referência dos fluxos de caixa e das mutações do patrimônio líquido",
  reviewed: "Confirmo que conferi os dois exercícios e os dados da entrega.",
  nace: "SK NACE (ex.: 62.01.0)",
  street: "Logradouro da sede",
  buildingNumber: "Número do imóvel",
  registrationReference: "Registro comercial e número de inscrição",
  preparedOn: "Data de elaboração das demonstrações",
  approvedOn: "Data de aprovação (se aprovada)",
  prepare: "Preparar planilha",
  validate: "Validar e gerar XML",
  validated: "XML conforme o esquema oficial",
  attachNotes:
    "Anexe as notas explicativas aprovadas separadamente na entrega. Guarde a planilha com o XML.",
  filing: "Abrir rascunho no registro de entregas",
  checklist:
    "Confira o porte, os critérios de elaboração, as exigências de auditoria e divulgação, os saldos de abertura e comparativos, o detalhamento das contas, a ausência de compensações indevidas, o câmbio de fechamento e os ajustes fiscais e de avaliação. No formulário comum, confirme que as vendas mapeadas cobrem toda a receita líquida exigida. Informe as referências dos papéis de trabalho revisados e das notas concluídas.",
  sources: "Fontes oficiais",
  effectiveFrom: "Formulário em vigor desde",
  mappedDates: "Período do mapeamento verificado",
  rules: "Regras contábeis",
  measure: "Ato do Ministério das Finanças",
  act: "Lei de contabilidade",
  instructions: "Instruções oficiais",
  schema: "XSD oficial e SHA-256",
  copied: "Copiado",
  copyFailed: "Falha ao copiar",
  copyWorksheet: "Copiar planilha",
  copyXml: "Copiar XML",
  unavailable: "Indisponível",
  balance: "Balanço patrimonial",
  income: "Demonstração do resultado",
  trace: "Contas de origem",
  turnover: "Receita líquida",
  size: {
    micro: "Microempresa",
    small: "Pequena empresa (formulário comum)",
    large: "Grande empresa (formulário comum)",
  },
  check: {
    trial: "Diferença entre débitos e créditos no balancete",
    balance: "Ativo menos passivo, patrimônio líquido e resultado",
    result: "Diferença entre os resultados do balanço e da demonstração",
  },
  errors: {
    forbidden:
      "O acesso exige vínculo ativo como contador, administrador ou proprietário da empresa.",
    invalid: "Confira a empresa, o exercício e os dados da entrega.",
    missing: "A empresa ou o escopo do relatório está indisponível.",
    conflict: "Esses dados não permitem preparar as demonstrações.",
    server: "Não foi possível preparar as demonstrações. Tente novamente.",
    changed: "Prepare a planilha novamente e confira os novos valores.",
  },
  blocker: {
    entity:
      "Este formulário se aplica a sociedades elegíveis. Para empresa individual, use a planilha do livro razão.",
    country:
      "Não há um modelo legal verificado para este país. Use a planilha do razão para a conferência.",
    fiscal:
      "Confirme o início do exercício e selecione um exercício encerrado.",
    classification: "Confirme o porte segundo as normas contábeis aplicáveis.",
    effective:
      "O formulário ou o mapeamento das contas ainda não foi verificado para essas datas.",
    comparative:
      "Há períodos contábeis faltantes ou sobrepostos no exercício anterior.",
    periods:
      "Há períodos contábeis faltantes ou sobrepostos no exercício atual.",
    open: "Feche este período contábil antes de exportar o XML.",
    draft: "Contabilize ou resolva este rascunho antes de exportar.",
    empty:
      "Não há lançamentos contabilizados neste exercício que comprovem os valores.",
    limit:
      "O limite de lançamentos foi atingido. A conciliação integral está indisponível.",
    currency: "Confirme a moeda funcional. O formulário eslovaco exige EUR.",
    valuation:
      "Este lançamento não tem valor utilizável na moeda funcional. Confira o câmbio contabilizado e a avaliação.",
    journal:
      "Confira a integridade do lançamento, os vínculos com a empresa e o período e a igualdade entre débitos e créditos.",
    mapping: "Esta conta exige um mapeamento contábil verificado.",
    maturity:
      "Comprove vencimentos, contrapartes e o detalhamento dos saldos devedores e credores.",
    correction:
      "Comprove valor bruto, depreciação, perda por redução ao valor recuperável ou avaliação desta conta.",
    allocation:
      "Concilie a abertura, o fechamento ou a destinação do resultado anterior para esta conta.",
    sign: "Esta conta tem saldo de natureza oposta. Confira a reclassificação e as compensações.",
    trial: "Os débitos e créditos contabilizados não fecham.",
    balance:
      "O ativo difere das fontes de financiamento, considerando o resultado.",
    result:
      "Os resultados do balanço e da demonstração não conferem com o razão.",
    rounding:
      "Os totais em euros inteiros não fecham. Confira o arredondamento do formulário sem alterar o razão.",
    review:
      "Informe a referência da revisão contábil e confirme a conferência.",
    notes:
      "Informe a referência das notas explicativas preparadas separadamente.",
    largeSchedules:
      "Informe a referência das demonstrações dos fluxos de caixa e das mutações do patrimônio líquido nas notas da empresa de grande porte.",
    identity:
      "Confira razão social, DIČ, IČO, endereço, SK NACE, registro e datas da demonstração.",
    validator:
      "Não foi possível validar com o XSD oficial. O XML não foi gerado.",
    changed:
      "A empresa, o escopo ou o razão mudou após a revisão. Prepare a planilha novamente.",
  },
};
