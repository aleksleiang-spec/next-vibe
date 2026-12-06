import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  review: "Revisar",
  edit: "Editar",
  checking: "Verificando os requisitos…",
  confirming: "Confirmando…",
  checkStatus: "Verificar o status",
  uncertain:
    "Ainda não sabemos se a confirmação deu certo. Verifique o status antes de tentar novamente.",
  unavailable: "Não foi possível verificar esta ação. Tente novamente.",
  invalidSelection: "A seleção mudou. Revise novamente.",
  latestResult: "Último resultado",
  previousResult: "Resultado anterior",
  resultReady: "O resultado está pronto",
  result: "Resultado",
  resultWithTitle: "{{title}}: concluído",
  reference: "Referência",
  entered: "Digitado",
  fromRecord: "Do registro",
  grantReview: "Revisar a concessão",
  grantConfirm: "Conceder {{amount}} créditos a {{target}}",
  grantDone: "{{target}} recebeu {{amount}} créditos.",
  grantRange: "Digite um número inteiro de 1 a 10.000.",
  grantIneligible: "Esta conta não pode receber créditos.",
  keyCreateReview: "Revisar nova chave de API",
  keyCreateCapped: "Criar {{name}} com limite mensal de {{amount}} créditos",
  keyCreateUncapped: "Criar {{name}} sem limite mensal",
  keyCreated: "A chave de API {{name}} está pronta.",
  keyNameInvalid: "Digite um nome de 1 a 100 caracteres.",
  keyCapInvalid:
    "Digite um número inteiro de 1 a 100.000 ou deixe o limite em branco.",
  keyIneligible:
    "Esta conta precisa de acesso pago para criar uma chave de API.",
  keyActiveLimit: "Revogue uma chave ativa antes de criar outra.",
  keyRevokeReview: "Revisar a revogação",
  keyRevokeConfirm: "Revogar {{name}}",
  keyRevoked: "A chave de API {{name}} foi revogada.",
  keyUnavailable: "Esta chave não pode mais ser revogada.",
  keyTarget: "{{name}} ({{prefix}})",
  newGrant: "Conceder mais créditos",
  keySecretUnavailable:
    "A chave já existe. O valor secreto só aparece uma vez.",
};
