import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  list: {
    title: "Arquivo de originais",
    description:
      "Encontre os arquivos originais vinculados às faturas de fornecedores.",
    empty: "Nenhum original encontrado.",
  },
  register: {
    title: "Arquivar original",
    description:
      "Escolha o arquivo original em PDF, XML, JPG ou PNG, de até 2 MiB.",
  },
  original: {
    title: "Verificar original",
    description: "Verifique a integridade do arquivo antes de baixá-lo.",
    provenance: "Dados do arquivamento",
  },
  export: {
    title: "Exportar arquivo anual",
    description:
      "Baixe os volumes ZIP com os originais, o índice e as somas SHA-256.",
    more: "Salve este volume e siga para o próximo.",
    complete: "Este é o último volume.",
  },
  hold: {
    title: "Retenção e bloqueio legal",
    description:
      "Registre o motivo da alteração e, se houver, a referência do caso.",
    clear: "Sem bloqueio legal ativo",
  },
  retention: {
    jurisdiction:
      "Confirme a jurisdição e as regras aplicáveis. Guarde o original até concluir a revisão.",
    date: "Confira a lei em vigor na data do documento. Guarde o original até concluir a revisão.",
    category:
      "Peça à contabilidade para confirmar a categoria e o período contábil. Guarde o original até a revisão.",
    extensions:
      "Peça à contabilidade para verificar se regras de IVA, auditoria ou outras obrigações estendem o prazo mínimo.",
    vatAct: "Lei eslovaca do IVA, seção 76",
  },
  actions: {
    back: "Voltar",
    search: "Buscar originais",
    first: "Primeira página",
    next: "Continuar",
    saved: "Salvo no arquivo",
    reused: "Este arquivo já está registrado nesta fatura.",
    download: "Baixar arquivo",
    openBill: "Abrir fatura do fornecedor",
    place: "Aplicar bloqueio legal",
    release: "Remover bloqueio legal",
    browserFiles:
      "Use a área de trabalho na web para enviar ou baixar originais.",
  },
  fields: {
    company: "Empresa",
    bill: "Fatura do fornecedor",
    id: "ID do original",
    sequence: "Número de ordem",
    date: "Data da fatura",
    year: "Ano civil",
    supplier: "Fornecedor",
    amount: "Valor",
    currency: "Moeda",
    filename: "Nome do arquivo",
    file: "Arquivo original",
    format: "Formato detectado",
    bytes: "Tamanho em bytes",
    digest: "Soma SHA-256",
    country: "País de registro da empresa",
    profile: "Perfil de retenção",
    act: "Base legal",
    minimumThrough: "Prazo mínimo de retenção até",
    review: "Revisão da retenção",
    held: "Bloqueio legal ativo",
    recordedAt: "Data e hora do banco de dados (UTC)",
    actor: "ID de quem registrou",
    platform: "Plataforma de registro",
    search: "Fornecedor, número da fatura, data, valor ou nome do arquivo",
    accountingDocument:
      "Este original é o comprovante contábil da fatura lançada.",
    reused: "Original já arquivado",
    count: "Originais neste volume",
    reason: "Motivo ou referência do caso",
  },
  errors: {
    forbidden: "Sua função na empresa não permite essa ação no arquivo.",
    missing: "Nenhum registro ou original correspondente está disponível.",
    invalid: "Confira os campos e use um arquivo compatível de até 2 MiB.",
    conflict:
      "O bloqueio mudou. Abra o original novamente e confira o estado atual.",
    integrity:
      "O arquivo armazenado falhou na verificação. Fale com quem administra o arquivo.",
    server: "Não foi possível concluir a operação no arquivo.",
    unsaved: "Suas alterações ainda não foram salvas.",
  },
};
