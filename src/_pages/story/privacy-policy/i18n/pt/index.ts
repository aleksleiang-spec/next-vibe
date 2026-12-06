import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Política de Privacidade: {{appName}}",
    category: "Jurídico",
    description:
      "Como o {{appName}} protege sua privacidade, armazena chats, trata sessões anônimas e lista todos os fornecedores de IA e de pagamento.",
    imageAlt: "Política de Privacidade",
    keywords:
      "política de privacidade, proteção de dados, privacidade do usuário, privacidade {{appName}}",
    ogTitle: "Política de Privacidade: {{appName}}",
    ogDescription:
      "Como o {{appName}} protege sua privacidade, armazena chats, trata sessões anônimas e lista todos os fornecedores de IA e de pagamento.",
    twitterTitle: "Política de Privacidade: {{appName}}",
    twitterDescription:
      "Como o {{appName}} protege sua privacidade, armazena chats, trata sessões anônimas e lista todos os fornecedores de IA e de pagamento.",
  },
  printAriaLabel: "Imprimir política de privacidade",
  onThisPage: "Nesta página",
  printButton: "Imprimir",
  title: "Política de Privacidade",
  lastUpdated: "Última atualização: 5 de dezembro de 2026",
  bindingVersionNotice:
    "Esta tradução serve apenas para informação. A versão em alemão deste documento é a juridicamente vinculante.",
  introduction:
    "No {{appName}}, levamos sua privacidade a sério. Esta Política de Privacidade explica como coletamos, usamos e protegemos seus dados pessoais.",
  sections: {
    informationCollect: {
      title: "Informações que Coletamos",
      description:
        "Coletamos as informações que você nos fornece diretamente e as informações coletadas automaticamente quando você usa nosso serviço.",
    },
    personalData: {
      title: "Dados Pessoais",
      description: "Podemos coletar os seguintes dados pessoais:",
      items: {
        name: "Nome e informações de contato",
        email: "Endereço de e-mail",
        phone: "Número de telefone (opcional)",
        company: "Nome da empresa (opcional)",
        billing: "Informações de faturamento e pagamento",
        payment: "Forma de pagamento e detalhes da transação",
        idDocument:
          "Foto de um documento de identidade e uma selfie segurando o documento (somente se você escolher a verificação de identidade para a API; apagadas logo após a decisão)",
      },
    },
    socialMediaData: {
      title: "Dados de Redes Sociais",
      description:
        "Se você conectar contas de redes sociais, podemos coletar informações de perfil e dados relacionados.",
    },
    derivativeData: {
      title: "Dados Derivados",
      description:
        "Podemos criar dados anonimizados e agregados a partir do seu uso para melhorar nossos serviços.",
    },
    useOfInformation: {
      title: "Uso das Suas Informações",
      description:
        "Usamos as informações coletadas para diversas finalidades, entre elas:",
      items: {
        provide: "Para oferecer e manter nossos serviços de chat com IA",
        process: "Para processar suas transações e gerenciar sua conta",
        send: "Para enviar atualizações, newsletters e comunicações de marketing",
        respond: "Para responder às suas dúvidas e oferecer suporte ao cliente",
        monitor: "Para monitorar e analisar padrões de uso",
        personalize: "Para personalizar sua experiência",
        fraud:
          "Para evitar fraudes de pagamento e chargebacks, incluindo o limite da API para novos pagamentos com cartão e a verificação de identidade voluntária analisada pela nossa assistente de IA",
      },
    },
    hosting: {
      title: "Onde Seus Dados Ficam Armazenados",
      servers:
        "Sua conta, seus chats, memórias, arquivos e registros de pagamento ficam armazenados em servidores virtuais que alugamos da Hostinger, em data centers na Alemanha. O banco de dados (PostgreSQL), o armazenamento de arquivos (MinIO) e o cache (Redis) rodam nesses servidores e são operados por nós. Não usamos nenhum outro armazenamento em nuvem.",
      replica:
        "Um backup diário é mantido em hardware na Alemanha que nós mesmos controlamos.",
      email:
        "Nosso servidor de e-mail roda em um servidor virtual na Suíça. A Comissão Europeia reconhece que a Suíça oferece um nível adequado de proteção de dados.",
    },
    disclosure: {
      title: "Divulgação de Informações",
      description: "Podemos divulgar suas informações quando a lei exigir.",
    },
    businessTransfers: {
      title: "Mudança de Operador",
      description:
        "Se o serviço passar para um novo operador, seus dados podem ser transferidos a ele.",
    },
    thirdParty: {
      title: "Serviços de Terceiros",
      description:
        "Fora os casos de divulgação exigida por lei ou de mudança de operador descritos acima, só compartilhamos dados pessoais com os prestadores listados abaixo, na medida em que seus serviços exigirem. Sua conta, seus chats e arquivos ficam em nossos próprios servidores na Alemanha.",
      aiNotice:
        "Quando você conversa ou gera mídia, a solicitação vai para o fornecedor do modelo escolhido. Ela contém o que o modelo precisa para responder: sua mensagem, mensagens anteriores da conversa, anexos, as instruções e memórias que a IA usa e o nome de exibição definido no seu perfil. Não enviamos seu endereço de e-mail nem o ID da sua conta. Intermediários como OpenRouter, NanoGPT e Venice repassam a solicitação à empresa que opera o modelo, por exemplo OpenAI, Anthropic, Google, xAI, DeepSeek ou Mistral. Por quanto tempo um fornecedor guarda uma solicitação e o que pode fazer com ela é definido pelos termos desse fornecedor. Não treinamos modelos de IA com seus chats (veja a seção sobre treinamento de IA).",
      transfers:
        "Nas transferências para a hosttech GmbH (Suíça) e a Mojeek Limited (Reino Unido), nos baseamos nas decisões de adequação da Comissão Europeia (art. 45 do GDPR). A Stripe Payments Europe, Ltd. tem sede na Irlanda. Para transferências posteriores à empresa americana certificada Stripe, LLC, a Stripe usa a decisão de adequação do EU-US Data Privacy Framework, na medida em que a certificação abrange os dados. A Google LLC pode receber solicitações de um intermediário de IA como empresa que opera o modelo na ponta da cadeia. A Google LLC também é certificada nesse framework.",
      transferClauses:
        "Os termos públicos de tratamento de dados da OpenRouter, Inc., da Brave Search API (Brave Software, Inc.) e do Yep (Ahrefs Pte. Ltd.) preveem as cláusulas contratuais padrão da Comissão Europeia para transferências a países terceiros, na medida em que esses termos se aplicam à respectiva transferência (art. 46, n.º 2, alínea c, do GDPR). A Eden AI SAS tem sede na França. Seu contrato de tratamento de dados prevê essas cláusulas, entre outros casos, para transferências posteriores necessárias para fora do EEE. As garantias nas transferências posteriores dependem do destinatário efetivo e do caminho da transferência. Para receber uma cópia das cláusulas aplicáveis e informações sobre as garantias usadas, escreva para {{email}}.",
      transferExceptions:
        "A NanoGPT LLC afirma não oferecer cláusulas contratuais padrão. Para Venice.ai, Uncensored AI (uncensored.ai), OpenUncensored, FreedomGPT Inc., Gab AI Inc., ModelsLab, Kagi Inc. e NOWPayments (FD Transfers LLC), não conseguimos confirmar, com base nos documentos públicos, uma certificação ou garantia adequada que se aplique às nossas transferências. A Whop, Inc. menciona cláusulas contratuais padrão como possível garantia. Sua política de privacidade não confirma se elas se aplicam aos pagamentos em questão. Sem decisão de adequação e sem garantias adequadas, o art. 49, n.º 1, alínea b, do GDPR só pode ser aplicado em caráter excepcional: a transferência precisa ser ocasional e necessária para cumprir seu contrato conosco ou para medidas pré-contratuais a seu pedido. Essa exceção não cobre transferências regulares. Nos EUA, na Índia e em São Vicente e Granadinas, autoridades podem acessar dados com base na lei local. Seus direitos e meios de defesa podem ser limitados nesses países.",
      labels: {
        purpose: "Finalidade",
        data: "Dados compartilhados",
        privacyPolicy: "Política de privacidade",
        training: "Armazenamento e treinamento",
      },
      groups: {
        hosting: "Hospedagem e armazenamento",
        email: "E-mail",
        payments: "Pagamentos",
        ai: "Modelos de IA",
        web: "Busca na web e carregamento de páginas",
      },
      providers: {
        hostinger: {
          purpose:
            "Aluga para nós os servidores virtuais em que a plataforma roda. Nós mesmos operamos o banco de dados, o armazenamento de arquivos (MinIO) e o cache (Redis) nesses servidores. Nenhum serviço separado de armazenamento em nuvem está envolvido.",
          data: "Tudo o que fica armazenado na plataforma: dados da conta, chats, memórias, arquivos enviados e gerados, registros de pagamento.",
          location: "Servidores na Alemanha, empresa na Lituânia (UE)",
        },
        hosttech: {
          purpose:
            "Aluga para nós o servidor virtual em que operamos nosso próprio servidor de e-mail (mailcow). Ele envia códigos de cadastro, recibos e newsletters e recebe os e-mails que você nos envia.",
          data: "Endereço de e-mail, nome, conteúdo dos e-mails. Na verificação de identidade para a API, também a foto do seu documento e sua selfie até a decisão.",
          location: "Suíça (decisão de adequação da UE)",
        },
        whop: {
          purpose:
            "Pagamentos com cartão de assinaturas e pacotes de créditos, e as respectivas faturas. Para a verificação de identidade para a API, obtemos o nome do titular e os dados do cartão que a Whop registrou dos seus pagamentos.",
          data: "Nome, endereço de e-mail, endereço de cobrança, dados de pagamento, valores, ID da sua conta. Nunca vemos o número completo do seu cartão.",
          location: "EUA",
        },
        stripe: {
          purpose:
            "Pagamentos com cartão de assinaturas feitas pela Stripe. Novos pagamentos passam atualmente pela Whop.",
          data: "Nome, endereço de e-mail, endereço de cobrança, dados de pagamento, valores, ID da sua conta. Nunca vemos o número completo do seu cartão.",
          location:
            "Stripe Payments Europe, Ltd., Irlanda (UE); empresa controladora nos EUA",
        },
        paypal: {
          purpose: "Apenas se você pagou com PayPal no checkout da Stripe.",
          data: "Nome, endereço de e-mail, dados de pagamento, valores.",
          location: "PayPal (Europe) S.à r.l. et Cie, S.C.A., Luxemburgo (UE)",
        },
        nowpayments: {
          purpose: "Pagamentos com criptomoedas.",
          data: "ID da sua conta no número do pedido, produto e valor, dados da carteira e da transação. Em pagamentos recorrentes com cripto, também seu endereço de e-mail.",
          location: "São Vicente e Granadinas",
        },
        anthropic: {
          purpose:
            "Nossa assistente de IA Thea funciona com modelos Claude da Anthropic. Thea faz as verificações de identidade para a API e decide sobre elas.",
          data: "Em uma verificação: foto do documento, selfie, dados da conta e dos pagamentos com cartão, como descrito na seção Verificação de identidade para a API.",
          location: "EUA",
          training:
            "A Anthropic afirma que não treina modelos de IA com dados da sua API comercial e que os apaga após um prazo de retenção limitado.",
        },
        openrouter: {
          purpose:
            "Encaminha a maioria dos modelos de chat (por exemplo da OpenAI, Anthropic, Google, xAI, DeepSeek, Mistral e Qwen) e alguns modelos de imagem e vídeo à empresa que os opera.",
          data: "Conteúdo da solicitação de IA, conforme descrito acima. A empresa que opera o modelo recebe o mesmo conteúdo.",
          location: "EUA",
          training:
            "A OpenRouter afirma que não treina com as solicitações. A empresa que opera o modelo pode armazenar solicitações e, em alguns modelos, usá-las para treinamento conforme seus próprios termos. No momento, não restringimos o encaminhamento a fornecedores que excluem armazenamento ou treinamento.",
        },
        nanogpt: {
          purpose:
            "Modelos de chat, imagem e vídeo, conversão de texto em fala.",
          data: "Conteúdo da solicitação de IA, texto que você quer ouvir em voz alta.",
          location: "EUA",
          training:
            "A NanoGPT afirma que não treina com as solicitações e, por padrão, não armazena o conteúdo dos prompts. Segundo a NanoGPT, alguns modelos e rotas especialmente sinalizados são exceção.",
        },
        venice: {
          purpose: "Modelos de chat, imagem e vídeo sem censura.",
          data: "Conteúdo da solicitação de IA.",
          location: "EUA",
          training:
            "A Venice afirma que não armazena o conteúdo de prompts nem de respostas. Em alguns modelos, ela repassa as solicitações a outros fornecedores, que podem armazená-las conforme seus próprios termos.",
        },
        uncensoredAi: {
          purpose: "Modelo de chat UncensoredLM.",
          data: "Conteúdo da solicitação de IA.",
          location: "EUA",
          training:
            "A uncensored.ai afirma que seus dados não são usados para treinar modelos de IA. Ela repassa as solicitações ao seu provedor de computação Parasail AI, que pode guardar dados temporariamente.",
        },
        openuncensored: {
          purpose: "Modelos de chat abliterados e sem censura.",
          data: "Conteúdo da solicitação de IA.",
          location: "EUA",
          training:
            "A OpenUncensored afirma que não registra o texto de prompts nem de respostas, apenas metadados da solicitação, como horário, modelo e número de tokens. Sua política não trata de treinamento; os hosts para os quais ela encaminha aplicam seus próprios termos.",
        },
        freedomgpt: {
          purpose: "Modelos de chat da FreedomGPT.",
          data: "Conteúdo da solicitação de IA.",
          location: "EUA",
          training:
            "A política da FreedomGPT não diz se as solicitações via API são armazenadas ou usadas para treinamento. A empresa afirma que usa dados para melhorar seu serviço.",
        },
        gabAi: {
          purpose: "Modelos de chat da Gab AI.",
          data: "Conteúdo da solicitação de IA.",
          location: "EUA",
          training:
            "A Gab AI afirma que usa dados de conversas para melhorar seus modelos. Sua política de privacidade não indica um prazo específico de armazenamento para solicitações via API.",
        },
        modelslab: {
          purpose: "Modelos de imagem, vídeo e música.",
          data: "Seu prompt e as imagens que você anexar.",
          location: "Índia",
          training:
            "A política da ModelsLab não trata do armazenamento de solicitações nem do treinamento com elas.",
        },
        edenAi: {
          purpose:
            "Conversão de fala em texto e de texto em fala. Repassa o áudio ou o texto ao mecanismo de voz que usa.",
          data: "Gravações de voz que você transcreve, texto que você quer ouvir em voz alta.",
          location: "França (UE)",
          training:
            "A Eden AI afirma que nunca usa dados de clientes para treinar modelos de IA e que, por padrão, não armazena o conteúdo das solicitações. Ela é certificada pela ISO/IEC 27001.",
        },
        braveSearch: {
          purpose: "Busca na web quando a IA pesquisa na internet.",
          data: "A consulta de busca que a IA formula. Nenhum dado de conta.",
          location: "EUA",
          training:
            "A Brave guarda as consultas de busca por no máximo 90 dias. Sua política não trata de treinamento.",
        },
        mojeekSearch: {
          purpose: "Busca na web quando a IA pesquisa na internet.",
          data: "A consulta de busca que a IA formula. Nenhum dado de conta.",
          location: "Reino Unido",
          training:
            "A Mojeek afirma que não usa as consultas via API para fins próprios e as guarda por no máximo 90 dias para corrigir falhas.",
        },
        yepSearch: {
          purpose: "Busca na web quando a IA pesquisa na internet.",
          data: "A consulta de busca que a IA formula. Nenhum dado de conta.",
          location: "Singapura",
          training:
            "Não conseguimos verificar o que o Yep publica sobre o armazenamento de consultas; valem os termos do próprio Yep.",
        },
        kagi: {
          purpose:
            "Busca na web e respostas curtas da web quando a IA pesquisa na internet.",
          data: "A consulta de busca que a IA formula. Nenhum dado de conta.",
          location: "EUA",
          training:
            "A Kagi afirma que registra as consultas via API apenas temporariamente e sem vinculá-las a uma conta. Sua política não trata de treinamento.",
        },
        scrappey: {
          purpose: "Carrega uma página da web quando a IA lê um link.",
          data: "O endereço da página. Nenhum dado de conta.",
          location: "UE",
          training:
            "A Scrappey trata o endereço da página como operadora na UE. Sua política não trata de treinamento.",
        },
      },
    },
    training: {
      title: "Treinamento de IA com o Seu Conteúdo",
      ours: "Não treinamos nem fazemos ajuste fino (fine-tuning) de modelos de IA com seus chats, arquivos, gravações de voz ou qualquer outro conteúdo, e não vendemos nem licenciamos seu conteúdo a ninguém para treinamento. Seu conteúdo é usado apenas para responder às suas solicitações.",
      providers:
        "Cada solicitação vai para o fornecedor do modelo que você escolhe. O que esse fornecedor pode armazenar ou usar para treinamento é definido pelos termos dele. A lista de prestadores acima informa, para cada fornecedor de IA e de busca, o que ele publica sobre o armazenamento de solicitações e o treinamento com elas, com um link para a respectiva política.",
      optOut:
        "Do nosso lado não há nada para desativar (opt-out), porque não treinamos. Para que uma solicitação não chegue a um fornecedor, escolha um modelo de outro fornecedor: o seletor de modelos mostra quem opera cada modelo. Não insira dados que você não compartilharia com o fornecedor do modelo que usa.",
    },
    retention: {
      title: "Prazos de Armazenamento e Exclusão",
      description: "Por quanto tempo guardamos o quê:",
      items: {
        account:
          "Dados da conta, chats, memórias e arquivos: enquanto sua conta existir. Você pode excluir chats, pastas e memórias individuais a qualquer momento.",
        deletion:
          "A exclusão da conta nas Configurações tem efeito imediato. São excluídos seu perfil, chats, memórias, endereços, assinatura, dados de indicação e inscrição na newsletter. Os arquivos que você enviou ou gerou são excluídos automaticamente em até uma hora. Os dados pessoais em registros de visitante vinculados e em solicitações de contato são removidos. O histórico de créditos é mantido sem qualquer vínculo com você. Faturas e registros de pagamento são guardados por 8 anos sem vínculo com sua conta, porque a legislação tributária exige.",
        backups:
          "Backups: os dados excluídos somem de todos os backups em no máximo 35 dias.",
        guestMedia:
          "Mídia criada sem conta: excluída 4 meses após a criação se você nunca criar uma conta.",
        leads:
          "Registros de visitantes sem conta (ID do navegador, idioma, dados de entrada da medição de visitas e, se você usou o formulário de contato, as informações enviadas): ainda não há um prazo fixo de exclusão para esses registros. Você pode pedir a exclusão pelo formulário de contato no navegador em questão ou nos informar o endereço de e-mail com que entrou em contato antes.",
        logs: "Logs de erro, que podem conter o ID da sua conta: 180 dias. Quando você exclui sua conta, seu ID neles é substituído por um pseudônimo aleatório.",
        billing:
          "Faturas e registros de pagamento: guardados pelos nossos provedores de pagamento e na nossa contabilidade pelo prazo exigido pela legislação tributária e comercial. Nós os guardamos por 8 anos, após a exclusão da conta sem nenhum vínculo com sua conta.",
        idCheck:
          "Verificação de identidade para a API: o e-mail com as imagens do seu documento é apagado da caixa de verificação logo após a decisão. A decisão, suas datas, a prova do seu consentimento e o hash do arquivo ficam guardados enquanto sua conta existir.",
      },
    },
    legal: {
      title: "Base Legal do Tratamento",
      description:
        "Tratamos seus dados pessoais com base nas seguintes bases legais do GDPR:",
      items: {
        contract:
          "Contrato (art. 6, n.º 1, alínea b, do GDPR): sua conta, seus chats, arquivos e memórias, o uso sem conta incluindo créditos de visitante, o envio das suas solicitações ao fornecedor do modelo escolhido, pagamentos, suporte ao cliente e solicitações de contato relacionadas a um contrato, e o armazenamento da sua confirmação de 18+ para modelos sem censura.",
        consent:
          "Consentimento (art. 6, n.º 1, alínea a, do GDPR): a newsletter. Você pode revogar seu consentimento a qualquer momento, com efeito para o futuro.",
        legalObligation:
          "Obrigação legal (art. 6, n.º 1, alínea c, do GDPR): a guarda de faturas e registros de pagamento exigida pela legislação tributária e comercial, e informações a autoridades quando a lei exigir.",
        legitimateInterests:
          "Interesses legítimos (art. 6, n.º 1, alínea f, do GDPR): a segurança da plataforma, a prevenção de abusos e fraudes, logs de erro, a melhoria do serviço com dados de uso agregados e a contabilização de indicações quando você informa um código de indicação no cadastro.",
        idCheck:
          "Consentimento explícito (art. 6, n.º 1, alínea a, art. 9, n.º 2, alínea a, e art. 22, n.º 2, alínea c, do GDPR): a verificação de identidade para a API, incluindo a análise automatizada pela nossa assistente de IA e a comparação facial. Interesses legítimos (art. 6, n.º 1, alínea f, do GDPR): o limite da API para novos pagamentos com cartão e a guarda do resultado, da prova de consentimento e do hash do arquivo de uma verificação.",
      },
    },
    security: {
      title: "Medidas de Segurança",
      description:
        "Adotamos medidas de segurança técnicas e organizacionais adequadas para proteger seus dados pessoais.",
      certificates:
        "Nossas medidas incluem: acesso de administrador aos servidores apenas com chaves SSH, banco de dados e armazenamento de arquivos inacessíveis pela internet, HTTPS em todas as conexões e senhas armazenadas apenas como hashes Argon2id. Não temos certificação própria, como a ISO 27001. Segundo nosso provedor de hospedagem, a Hostinger Operations, UAB é certificada pela ISO/IEC 27001:2022.",
    },
    rights: {
      title: "Seus Direitos de Proteção de Dados",
      description:
        "Pelas leis de proteção de dados, você tem determinados direitos sobre seus dados pessoais:",
      items: {
        access: "Direito de acesso aos seus dados pessoais",
        correction:
          "Direito de corrigir dados incorretos e de completar dados incompletos",
        deletion:
          "Direito à exclusão: exclua sua conta nas Configurações e seus dados pessoais são apagados",
        restriction: "Direito à limitação do tratamento",
        portability:
          "Direito à portabilidade: exporte seus dados como JSON nas Configurações, com links de download dos seus arquivos enviados e gerados",
        complaint:
          "Direito de apresentar reclamação a uma autoridade de controle. A autoridade competente para nós é o Escritório Estadual da Baviera para Supervisão da Proteção de Dados (BayLDA), em Ansbach.",
      },
      objectionTitle: "Direito de oposição",
      objection:
        "Você pode se opor a qualquer momento, por motivos relacionados à sua situação particular, a um tratamento baseado em interesses legítimos (art. 21, n.º 1, do GDPR). Você pode se opor a qualquer momento, sem dar motivo, ao tratamento para marketing direto (art. 21, n.º 2, do GDPR).",
      request:
        "Nas Configurações você pode exportar seus dados ou excluir sua conta. Para todo o resto, ou se preferir e-mail, escreva para nós. Respondemos em até um mês.",
    },
    business: {
      title: "Clientes Empresariais",
      description:
        "Se você usa o {{appName}} profissionalmente e trata dados pessoais de outras pessoas com ele, celebramos com você um contrato de tratamento de dados nos termos do art. 28 do GDPR. Ele descreve nossa hospedagem, nossos suboperadores e nossas medidas de segurança.",
      link: "Contrato de tratamento de dados (modelo)",
    },
    cookies: {
      title: "Cookies e códigos de indicação",
      description:
        "O cookie de visitante contém um ID de navegador gerado aleatoriamente. Com ele, vinculamos seus créditos de visitante e sua confirmação de 18+ à sessão do seu navegador e protegemos o acesso gratuito contra abusos. Definimos o cookie por até 10 anos. Seu navegador pode excluí-lo antes. Outros cookies essenciais mantêm você conectado, lembram seu idioma ou protegem solicitações contra falsificação (§ 25, n.º 2, item 2, da TDDDG alemã). Na medição de visitas, usamos esse ID de navegador para vincular as entradas ao registro de visitante do seu navegador. No cadastro, usamos o código de indicação do seu link ou formulário para contabilizar as recompensas de indicação.",
    },
    visitMeasurement: {
      title: "Medição de visitas",
      details:
        "Quando você chega a determinadas páginas públicas sem estar conectado, registramos o horário e o caminho da página de entrada sem os parâmetros da URL. Conforme o acesso, guardamos também o hostname do site de origem (como google.com), tags de campanha definidas (parâmetros UTM) e um código de indicação. Armazenamos essas informações em nossos servidores, no registro de visitante do seu navegador. Assim podemos vincular um cadastro posterior a essa entrada.",
      purpose:
        "Queremos saber por quais páginas e parceiros os visitantes chegam até nós e criam conta. Esse é o nosso interesse legítimo (art. 6, n.º 1, alínea f, do GDPR). Para isso, não usamos cookies adicionais, fingerprinting nem serviços de análise de terceiros. Não repassamos essas informações aos sites de origem nem aos parceiros. Os dados de entrada são excluídos junto com o registro de visitante. A seção Prazos de Armazenamento e Exclusão explica como pedir a exclusão.",
      objection:
        "Você pode se opor à medição de visitas neste navegador a qualquer momento (art. 21 do GDPR). Salvamos sua oposição no registro de visitante e deixamos de registrar novas entradas para esse registro. Seus créditos de visitante e seu acesso continuam funcionando. Se o seu navegador excluir o cookie de visitante, não conseguiremos reconhecer esse registro em uma visita futura.",
      action: "Não medir minhas visitas",
      saved: "A medição de visitas está desativada neste navegador.",
      error:
        "Não foi possível salvar sua oposição. Recarregue a página e tente de novo.",
    },
    apiIdCheck: {
      title: "Verificação de identidade para a API",
      details:
        "Para evitar fraudes com cartão e chargebacks, os créditos pagos com cartão em uma conta nova só podem ser usados pela API (/v1) até um limite diário durante os primeiros 7 dias após o primeiro pagamento com cartão. O chat não é afetado, e créditos pagos com criptomoedas ou concedidos por nós não têm limite. Depois de um reembolso ou chargeback, os 7 dias recomeçam no seu próximo pagamento com cartão. Se não quiser esperar, você pode liberar a API antes com uma verificação de identidade na página de chaves de API. A verificação é voluntária.",
      review:
        "Para a verificação, você envia uma foto do seu passaporte, documento de identidade ou carteira de motorista e uma selfie segurando o documento ao lado de um código de uso único que mostramos na tela e que você escreve à mão. A selfie mostra que é você quem segura o documento neste momento e que a foto foi tirada para esta verificação. Você pode cobrir o número do documento e tudo o mais, exceto seu nome e sua foto. Enviamos as imagens por e-mail para nossa própria caixa de verificação, no nosso servidor de e-mail na Suíça, junto com seu endereço de e-mail, o nome, a data de criação e o ID de usuário da sua conta, o código mostrado, a informação de se o mesmo arquivo de documento já foi enviado por outra conta e os dados que nosso provedor de pagamentos Whop registrou dos seus pagamentos com cartão: data, valor, status, nome do titular, bandeira do cartão, quatro últimos dígitos, país de emissão e de cobrança, resultado do 3-D Secure e alertas de disputa.",
      aiReview:
        "A verificação é feita pela nossa assistente de IA Thea, não por uma pessoa. Thea lê o nome no documento e o compara com o nome do titular dos seus pagamentos com cartão. Ela confere se o arquivo mostra um passaporte, documento de identidade ou carteira de motorista legível e dentro da validade, compara o rosto da selfie com a foto do documento, confere o código escrito à mão e leva em conta os dados de pagamento citados acima. Em seguida, Thea aprova ou recusa a verificação por conta própria. Uma recusa indica um destes motivos: o nome não confere, a foto está ilegível, o arquivo não é um documento de identidade, o documento está vencido ou não foi possível confirmar. Uma aprovação libera a API completa na hora; depois de uma recusa, o limite diário continua. Trata-se de uma decisão tomada exclusivamente com base em tratamento automatizado, nos termos do art. 22 do GDPR. Não usamos nenhum serviço externo de verificação de identidade.",
      provider:
        "Thea funciona com modelos Claude do nosso provedor de modelos de IA, a Anthropic, PBC (EUA). Para a verificação, o e-mail com suas imagens e os dados acima é enviado à Anthropic, diretamente ou pela OpenRouter, Inc. (EUA). A Anthropic trata esse conteúdo apenas para fazer a verificação e, segundo seus termos comerciais, não o usa para treinar modelos de IA. Os termos comerciais da Anthropic incluem um acordo de tratamento de dados com as cláusulas contratuais-padrão da Comissão Europeia (art. 46, n.º 2, alínea c, do GDPR); sobre a OpenRouter, veja a lista de prestadores de serviços. Autoridades dos EUA podem acessar dados com base na lei local. Não guardamos as imagens no nosso banco de dados nem no nosso armazenamento de arquivos.",
      purpose:
        "A base legal para o envio, a transferência ao nosso provedor de modelos de IA e a análise do seu documento e dos seus dados de pagamento é o seu consentimento explícito (art. 6, n.º 1, alínea a, do GDPR). Comparar o rosto da selfie com a foto do documento pode ser tratamento de dados biométricos (art. 9, n.º 1, do GDPR); para isso pedimos um consentimento explícito separado (art. 9, n.º 2, alínea a, do GDPR). A decisão automatizada é permitida porque você consente explicitamente com ela (art. 22, n.º 2, alínea c, e n.º 4, do GDPR). Você dá os dois consentimentos marcando duas caixas separadas, que não vêm marcadas; sem os dois, não aceitamos nenhum envio. Registramos qual versão do texto de consentimento você aceitou e quando. Se você não consentir, a única consequência é esperar até os 7 dias terminarem.",
      rights:
        'Você tem o direito de obter intervenção humana, de manifestar seu ponto de vista e de contestar a decisão (art. 22, n.º 3, do GDPR). Se Thea recusar sua verificação, informamos o motivo por e-mail. Você pode então pedir uma revisão na página de chaves de API e explicar por que a decisão está errada: uma pessoa, o operador do serviço, revisa a decisão pessoalmente e envia o resultado por e-mail. Você também pode pedir uma revisão humana por e-mail. Seus demais direitos estão na seção "Seus Direitos de Proteção de Dados".',
      withdrawal:
        "Você pode revogar seus consentimentos a qualquer momento, com efeito para o futuro, por e-mail ou excluindo sua conta. Se ainda não houver decisão, apagamos o e-mail com suas imagens sem analisá-lo. Se a verificação já tiver liberado sua API, a liberação termina e voltam a valer as regras normais: a API é liberada 7 dias após o seu primeiro pagamento com cartão. A revogação não afeta a licitude do tratamento feito antes dela.",
      retention:
        "Logo após a decisão, aprovada ou recusada, apagamos o e-mail com suas imagens de todas as pastas da caixa de verificação. A Anthropic apaga a solicitação de verificação após o prazo de retenção definido nos seus termos comerciais. Guardamos apenas a decisão, o motivo em caso de recusa, o tipo de documento, se havia selfie, as datas de envio, decisão e exclusão, a versão e o horário dos seus consentimentos e um hash SHA-256 do arquivo do documento. O hash não permite reconstruir a imagem; usamos ele apenas para detectar o mesmo arquivo de documento em várias contas. Guardamos esses dados enquanto sua conta existir e os apagamos junto com ela. A base legal para guardá-los, para o limite diário e para manter a prova do seu consentimento (art. 7, n.º 1, do GDPR) é o nosso interesse legítimo em evitar fraudes de pagamento e chargebacks (art. 6, n.º 1, alínea f, do GDPR). Você pode se opor com base no art. 21 do GDPR.",
    },
    guestMedia: {
      title: "Mídia Criada sem Conta",
      description:
        "Imagens, áudios e vídeos gerados sem conta, inclusive no modo anônimo, ficam armazenados em nossos servidores para que possam ser exibidos e baixados. Se você nunca criar uma conta, esses arquivos são excluídos automaticamente após 4 meses.",
    },
    thirdPartySites: {
      title: "Sites de Terceiros",
      description:
        "Nosso serviço pode conter links para sites de terceiros. Não somos responsáveis pelas práticas de privacidade desses sites.",
    },
    children: {
      title: "Crianças e Adolescentes",
      description:
        "Nosso serviço é destinado a pessoas a partir de 13 anos. Não coletamos intencionalmente dados de crianças menores de 13 anos. Se descobrirmos que isso aconteceu, excluímos esses dados.",
      consent:
        "Quando tratamos dados com base em consentimento, por exemplo para a newsletter, o consentimento de uma pessoa menor de 16 anos só é válido se um titular da responsabilidade parental o der ou o aprovar (art. 8 do GDPR).",
      adult:
        "Modelos sem censura são apenas para adultos. Antes do primeiro uso, você confirma uma única vez que tem pelo menos 18 anos. Armazenamos que você confirmou, quando e qual versão do texto de confirmação você aceitou, na sua conta ou, se você não tiver conta, na sessão do seu navegador. Você pode revogar a confirmação nas configurações.",
    },
    changes: {
      title: "Alterações desta Política",
      description:
        "Podemos atualizar esta Política de Privacidade de tempos em tempos. Informaremos você sobre alterações relevantes.",
    },
    controller: {
      description:
        "O controlador responsável pelos seus dados nos termos do GDPR é {{operator}}, {{address}}.",
    },
    gdpr: {
      title: "Conformidade com o GDPR",
      description:
        "Para usuários na União Europeia, respeitamos seus direitos previstos no GDPR. Exporte seus dados a qualquer momento nas Configurações. O que acontece quando você exclui sua conta e por quanto tempo outros dados são guardados está descrito na seção Prazos de Armazenamento e Exclusão. Estatísticas agregadas anônimas são mantidas. Para tudo o que as Configurações não cobrem, fale conosco.",
    },
  },
  post: {
    title: "Política de Privacidade",
    description: "Endpoint da política de privacidade",
    form: {
      title: "Configuração da política de privacidade",
      description: "Configure os parâmetros da política de privacidade",
    },
    response: {
      title: "Resposta",
      description: "Dados de resposta da política de privacidade",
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
