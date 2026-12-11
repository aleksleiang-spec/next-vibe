import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Termos de Uso: {{appName}}",
    category: "Jurídico",
    description:
      "Termos de Uso do {{appName}}: assinaturas, pacotes de créditos que não expiram, 14 dias para desistir, cancelamento, responsabilidade e lei alemã.",
    imageAlt: "Termos de Uso",
    keywords:
      "termos de uso, termos e condições, contrato de usuário, termos {{appName}}",
    ogTitle: "Termos de Uso: {{appName}}",
    ogDescription:
      "Termos de Uso do {{appName}}: assinaturas, pacotes de créditos que não expiram, 14 dias para desistir, cancelamento, responsabilidade e lei alemã.",
    twitterTitle: "Termos de Uso: {{appName}}",
    twitterDescription:
      "Termos de Uso do {{appName}}: assinaturas, pacotes de créditos que não expiram, 14 dias para desistir, cancelamento, responsabilidade e lei alemã.",
  },
  printAriaLabel: "Imprimir termos de uso",
  onThisPage: "Nesta página",
  printButton: "Imprimir",
  title: "Termos de Uso",
  lastUpdated: "Última atualização: 8 de dezembro de 2026",
  bindingVersionNotice:
    "Esta tradução serve apenas para informação. A versão em alemão deste documento é a juridicamente vinculante.",
  introduction:
    "Estes Termos de Uso se aplicam à plataforma de chat com IA {{appName}}, oferecida por {{operator}}, Alemanha.",
  sections: {
    agreement: {
      title: "Aceitação dos Termos",
      content:
        "Ao criar uma conta, você aceita estes Termos de Uso no formulário de cadastro. Se você usa o {{appName}} sem conta, colocamos um link para estes Termos de Uso logo ao lado do campo do chat. Ao enviar uma mensagem, você os aceita.",
    },
    description: {
      title: "Descrição do Serviço",
      content:
        "O {{appName}} oferece acesso a modelos de chat com IA de vários fornecedores. Oferecemos planos gratuitos e pagos com recursos diferentes. Modelos de IA podem dar respostas erradas ou incompletas. Confira você mesmo as informações importantes antes de confiar nelas.",
    },
    age: {
      title: "Idade Mínima e Menores de Idade",
      content:
        "Você precisa ter pelo menos 13 anos para usar o {{appName}}. Modelos sem censura, incluindo modelos abliterados, e conteúdo para adultos são destinados apenas a maiores de idade (a partir de 18 anos). Antes de usar um modelo sem censura pela primeira vez, você confirma uma única vez que tem pelo menos 18 anos. Se for mais novo, você não pode dar essa confirmação nem solicitar conteúdo para adultos.",
      minors:
        "Se você tem menos de 18 anos, só pode fechar contratos pagos (assinaturas e pacotes de créditos) com o consentimento dos seus pais ou de outro representante legal (§§ 106 e seguintes do Código Civil alemão, BGB). Se você tem menos de 16 anos, um consentimento para o tratamento dos seus dados, por exemplo para a newsletter, só é válido se um titular da responsabilidade parental o der ou o aprovar (art. 8 do GDPR). Os detalhes estão na política de privacidade.",
    },
    subscriptions: {
      title: "Assinaturas e Cobrança",
      plans: {
        title: "Planos de Assinatura",
        content:
          "Oferecemos assinaturas em vários níveis e pacotes de créditos. Os pacotes de créditos nunca expiram, nem depois do fim da assinatura.",
      },
      billing: {
        title: "Cobrança",
        content:
          "As assinaturas são cobradas mensal ou anualmente; os planos anuais recebem seus créditos mensais todo mês. Os pacotes de créditos são recargas avulsas para assinantes ativos e nunca expiram. Novos pagamentos com cartão são processados pela Whop, pagamentos com criptomoedas pela NOWPayments. Assinaturas feitas anteriormente pela Stripe continuam sendo cobradas pela Stripe até terminarem ou serem migradas para a Whop.",
      },
      cancellation: {
        title: "Cancelamento",
        content:
          "Você pode cancelar sua assinatura a qualquer momento. O cancelamento passa a valer no fim do período de cobrança atual. Os pacotes de créditos não são reembolsáveis, salvo quando se aplica o direito legal de arrependimento (veja a seção Direito de Arrependimento para Consumidores). Em caso de defeitos juridicamente relevantes, valem os direitos legais por defeitos. Para clientes empresariais, aplicam-se também as disposições da seção Responsabilidade e defeitos para clientes empresariais.",
      },
    },
    withdrawal: {
      title: "Direito de Arrependimento para Consumidores",
      intro:
        "Se você é consumidor (§ 13 do Código Civil alemão, BGB), tem um direito legal de arrependimento nos contratos de pacotes de créditos e assinaturas que fechar conosco pelo {{appName}}, nos termos das informações sobre o direito de arrependimento a seguir.",
      notice: {
        title: "Informações sobre o Direito de Arrependimento",
        right:
          "Você tem o direito de desistir deste contrato no prazo de catorze dias, sem precisar dar qualquer motivo. O prazo de arrependimento é de catorze dias a partir do dia da celebração do contrato.",
        exercise:
          "Para exercer seu direito de arrependimento, você deve nos informar ({{operator}}, {{address}}, e-mail: {{email}}) da sua decisão de desistir deste contrato por meio de uma declaração inequívoca (por exemplo, uma carta enviada pelo correio ou um e-mail). Você pode usar o modelo de formulário de arrependimento abaixo, mas ele não é obrigatório. Um e-mail simples é suficiente.",
        deadline:
          "Para cumprir o prazo de arrependimento, basta que você envie a comunicação sobre o exercício do direito de arrependimento antes do fim do prazo.",
      },
      effects: {
        title: "Efeitos do Arrependimento",
        refund:
          "Se você desistir deste contrato, devolveremos todos os pagamentos que recebemos de você sem demora injustificada e, no máximo, em catorze dias a partir do dia em que recebermos sua comunicação de arrependimento deste contrato. Para esse reembolso, usaremos o mesmo meio de pagamento que você usou na transação original, salvo acordo expresso em contrário com você; em nenhum caso serão cobradas taxas de você por esse reembolso.",
        compensation:
          "Se você pediu que os serviços começassem durante o prazo de arrependimento, deverá nos pagar um valor razoável, correspondente à proporção dos serviços já prestados até o momento em que nos informar do exercício do direito de arrependimento em relação a este contrato, em comparação com o volume total dos serviços previstos no contrato.",
        end: "Fim das informações sobre o direito de arrependimento",
      },
      expiry: {
        title:
          "Informações sobre a Extinção Antecipada do Direito de Arrependimento",
        digitalContent:
          "Em um contrato de fornecimento de conteúdo digital que não esteja em suporte físico, o direito de arrependimento se extingue nos termos do § 356, alínea 5, do BGB se tivermos começado a executar o contrato depois que você concordou expressamente que começássemos antes do fim do prazo de arrependimento, confirmou ter ciência de que, com esse consentimento, perde o direito de arrependimento assim que a execução começar, e lhe tivermos fornecido uma confirmação do contrato.",
        services:
          "Em um contrato de prestação de serviços, o direito de arrependimento se extingue nos termos do § 356, alínea 4, do BGB se tivermos prestado o serviço por completo e só tivermos começado a execução depois que você deu seu consentimento expresso e, ao mesmo tempo, confirmou ter ciência de que seu direito de arrependimento se extingue quando cumprirmos integralmente o contrato.",
        credits:
          "Quando seu direito de arrependimento não tiver se extinguido por essas disposições, vale o seguinte para os créditos: reembolsamos integralmente o preço correspondente aos créditos não usados do contrato objeto do arrependimento, e esses créditos são removidos da sua conta com o arrependimento. Pelos créditos já usados, cobramos, na medida permitida por lei, um valor proporcional com base na relação entre os créditos usados e os créditos adquiridos no contrato. O arrependimento de uma assinatura também encerra a assinatura.",
      },
      form: {
        title: "Modelo de Formulário de Arrependimento",
        intro:
          "(Se quiser desistir do contrato, preencha este formulário e envie-o de volta.)",
        recipient: "Para {{operator}}, {{address}}, e-mail: {{email}}",
        statement:
          "Pelo presente, eu/nós (*) desisto/desistimos (*) do contrato celebrado por mim/nós (*) para o fornecimento do seguinte conteúdo digital (*)/a prestação do seguinte serviço (*):",
        orderedOn: "Pedido em (*)/recebido em (*)",
        name: "Nome do(s) consumidor(es)",
        address: "Endereço do(s) consumidor(es)",
        signature:
          "Assinatura do(s) consumidor(es) (apenas se este formulário for enviado em papel)",
        date: "Data",
        footnote: "(*) Riscar o que não se aplica.",
        accountHint:
          "Para localizarmos sua compra rapidamente, informe o endereço de e-mail da sua conta. Isso não é requisito para um arrependimento válido.",
      },
    },
    userAccounts: {
      title: "Contas de Usuário",
      creation: {
        title: "Criação de Conta",
        content:
          "Você deve fornecer informações corretas ao criar uma conta. Você é responsável por manter seus dados de acesso seguros.",
      },
      responsibilities: {
        title: "Responsabilidades do Usuário",
        content:
          "Você é responsável pelas atividades na sua conta quando tiver culpa por elas, por exemplo porque compartilhou seus dados de acesso ou não os guardou com segurança. Você não pode compartilhar sua conta com outras pessoas.",
      },
    },
    userContent: {
      title: "Conteúdo do Usuário",
      ownership: {
        title: "Direitos sobre o Seu Conteúdo",
        content:
          "Você mantém todos os direitos sobre suas conversas e dados. Suas pastas privadas só são acessíveis para você.",
      },
      guidelines: {
        title: "Diretrizes de Conteúdo",
        intro:
          "Embora ofereçamos acesso a IA sem censura, você não pode usar o serviço para:",
        items: {
          item1: "Praticar atividades ilegais",
          item2: "Assediar, ameaçar ou prejudicar outras pessoas",
          item3: "Violar direitos de propriedade intelectual",
          item4: "Tentar invadir ou comprometer a plataforma",
        },
      },
    },
    illegalUse: {
      title: "Uso Ilegal e Pessoas Reais",
      stance:
        "Não aplicamos filtros de conteúdo nem mecanismos de recusa próprios. Você decide o que pergunta, lê e cria, dentro das regras de idade da seção Idade Mínima e Menores de Idade. Conteúdo ofensivo, provocador ou polêmico, mas legal, é permitido. Você é responsável pelo que gera e pelo que faz com isso, em especial quando publica.",
      intro:
        "Alguns usos são ilegais, não importa como um modelo se comporte. Eles são proibidos no {{appName}}:",
      items: {
        csam: "Representações sexuais de menores em qualquer forma, inclusive desenhadas, fictícias ou geradas por IA.",
        intimate:
          "Imagens, vídeos ou áudios íntimos ou sexuais de uma pessoa real e identificável sem o consentimento dela, incluindo deepfakes.",
        deepfakes:
          "Deepfakes ou clones de voz de pessoas reais apresentados como autênticos para enganar, difamar, assediar ou chantagear.",
        impersonation:
          "Fazer-se passar por pessoas reais, empresas ou autoridades para cometer fraude, phishing ou outro tipo de engano.",
        otherLaw:
          "Qualquer outro uso que viole a lei aplicável a você ou a nós, por exemplo a incitação à violência.",
      },
      labelling:
        "Se você publicar imagens, vídeos ou áudios realistas gerados ou alterados por IA de pessoas, lugares ou eventos reais, identifique-os como gerados por IA quando a lei exigir (por exemplo, nos termos do art. 50 do Regulamento de IA da UE).",
      enforcement:
        "Se tomarmos conhecimento desse tipo de uso, podemos remover o conteúdo e encerrar a conta sem aviso prévio. Quando a lei exigir, em especial no caso de material de abuso sexual infantil, comunicamos o fato às autoridades.",
    },
    aiOutput: {
      title: "Conteúdo Gerado por IA",
      ownership:
        "Não reivindicamos direitos sobre textos, imagens, vídeos, áudios ou outros resultados que você gera no {{appName}}. Os direitos que existirem sobre esses resultados pertencem a você.",
      licenses:
        "Os resultados são produzidos por modelos de terceiros. Além destes termos, aplicam-se a licença de cada modelo e os termos do respectivo fornecedor. Alguns modelos permitem apenas uso não comercial ou restringem determinados usos. Sinalizamos esses modelos no app.",
      copyright:
        "Resultados de IA podem não ser protegidos por direitos autorais e podem se parecer com obras existentes ou com resultados gerados para outros usuários. Você é responsável por verificar a licença do modelo que usa antes de usar o resultado, em especial para fins comerciais.",
    },
    providerPolicies: {
      title: "Políticas dos Fornecedores de Modelos",
      compliance:
        "Ao usar modelos de terceiros, no chat ou pela API, você também precisa seguir as políticas de uso do fornecedor de cada modelo (por exemplo, Anthropic, OpenAI ou Google).",
      training:
        "Você não pode usar os resultados para desenvolver ou treinar modelos que concorram com esses fornecedores.",
    },
    intellectualProperty: {
      title: "Propriedade Intelectual",
      content:
        "A plataforma {{appName}}, incluindo seu design, seus recursos e seu código, é protegida pelas leis de propriedade intelectual.",
    },
    limitation: {
      title: "Limitação de Responsabilidade",
      content:
        "Respondemos de forma ilimitada em caso de dolo e culpa grave, de lesão à vida, ao corpo ou à saúde, nos termos da Lei alemã de Responsabilidade pelo Produto (Produkthaftungsgesetz), por defeitos ocultados de forma dolosa e quando tivermos assumido uma garantia. Em caso de culpa leve, só respondemos pela violação de obrigações contratuais essenciais (obrigações cardeais). São obrigações cujo cumprimento torna possível, antes de tudo, a execução adequada do contrato e em cujo cumprimento você pode regularmente confiar. Nesse caso, nossa responsabilidade se limita ao dano previsível no momento da celebração do contrato e típico desse tipo de contrato. No mais, fica excluída nossa responsabilidade por culpa leve. Essas regras também valem em favor dos nossos representantes legais e das pessoas que usamos para cumprir o contrato. Os direitos legais por defeitos não são afetados. Para clientes empresariais, aplica-se também a seção a seguir.",
      businessTitle: "Responsabilidade e defeitos para clientes empresariais",
      businessLiability:
        "As regras de responsabilidade acima valem igualmente para clientes empresariais no sentido do § 14 do Código Civil alemão (BGB). Em caso de culpa leve, só respondemos pela violação de obrigações contratuais essenciais e apenas até o valor do dano típico do contrato e previsível no momento de sua celebração. Os casos de responsabilidade ilimitada mencionados acima não são afetados.",
      businessWarranty:
        "As reclamações por defeitos de clientes empresariais prescrevem em um ano a partir do início legal do prazo de prescrição. O prazo mais curto não se aplica a defeitos ocultados de forma dolosa, a garantias que assumimos nem a pedidos de indenização nos casos de responsabilidade ilimitada mencionados acima. Prazos legais obrigatórios mais longos não são afetados.",
    },
    indemnification: {
      title: "Indenização por Reclamações de Terceiros",
      content:
        "Se um terceiro fizer uma reclamação contra nós porque você violou com culpa estes termos ou a lei aplicável, por exemplo com conteúdo que você publicou, você deve nos manter indenes dessa reclamação. Isso inclui os custos razoáveis da nossa defesa jurídica.",
    },
    termination: {
      title: "Suspensão e Encerramento",
      content:
        "Se você violar estes termos, podemos suspender sua conta temporariamente ou rescindir o contrato por justa causa sem aviso prévio. Em violações menos graves, enviamos antes uma advertência. Você pode excluir sua conta a qualquer momento nas configurações. Seus direitos legais não são afetados.",
    },
    changes: {
      title: "Alterações dos Termos",
      content:
        "Podemos alterar estes Termos de Uso para o futuro. As alterações só se aplicam a contratos que você já fechou conosco se você concordar com elas. Até lá, os termos anteriores continuam valendo para esses contratos.",
    },
    governingLaw: {
      title: "Lei Aplicável",
      content:
        "Aplica-se a lei da República Federal da Alemanha. Se você é consumidor, essa escolha de lei só vale na medida em que não retire de você a proteção das normas obrigatórias do país onde você reside habitualmente. Se você é comerciante (Kaufmann no sentido do Código Comercial alemão, HGB), pessoa jurídica de direito público ou patrimônio especial de direito público, o foro para todas as disputas decorrentes destes Termos de Uso é a sede do fornecedor em Simbach am Inn, Alemanha. Nos demais casos, valem os foros legais.",
    },
  },
  post: {
    title: "Termos de Uso",
    description: "Endpoint dos termos de uso",
    form: {
      title: "Configuração dos termos de uso",
      description: "Configure os parâmetros dos termos de uso",
    },
    response: {
      title: "Resposta",
      description: "Dados de resposta dos termos de uso",
    },
    errors: {
      unauthorized: {
        title: "Não autorizado",
        description: "Autenticação necessária",
      },
      validation: {
        title: "Erro de validação",
        description: "Parâmetros da solicitação inválidos",
      },
      server: {
        title: "Erro no servidor",
        description: "Ocorreu um erro interno no servidor",
      },
      unknown: {
        title: "Erro desconhecido",
        description: "Ocorreu um erro desconhecido",
      },
      network: {
        title: "Erro de rede",
        description: "Ocorreu um erro de rede",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Acesso proibido",
      },
      notFound: {
        title: "Não encontrado",
        description: "Recurso não encontrado",
      },
      conflict: {
        title: "Conflito",
        description: "Ocorreu um conflito de dados",
      },
    },
    success: {
      title: "Sucesso",
      description: "Operação concluída com sucesso",
    },
  },
};
