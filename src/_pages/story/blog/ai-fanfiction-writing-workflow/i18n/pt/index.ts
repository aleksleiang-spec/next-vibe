import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Fanfic com IA: da bíblia à revisão | {{appName}}",
    description:
      "Escreva fanfic com IA sem fugir do cânone: uma bíblia que o modelo lê a cada turno, checagem de continuidade por capítulo e revisão sob seu controle.",
    category: "Guia de escrita",
    imageAlt:
      "Uma bíblia da história, uma checagem de continuidade e uma revisão para fanfic com IA",
    keywords:
      "fanfic com IA, escrever fanfic com IA, IA para escrever fanfic, gerador de fanfic com IA, IA sem censura para histórias, escritor de histórias com IA sem censura, AI fanfic writer, AI fanfic writer no filter, bíblia da história, continuidade com IA, consistência de história com IA, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia de escrita",
    readTime: "9 min de leitura",
    title: "Fanfic com IA que respeita o cânone: bíblia, checagem, revisão",
    subtitle:
      "Um fluxo de quatro passos para fanfics longas com uma IA de escrita sem censura, mostrado num exemplo original. Todos os prompts prontos para copiar.",
  },
  intro: {
    lead: "Fanfic com IA desanda sempre pelos mesmos motivos. O modelo lembra do cânone pela metade, os personagens perdem a voz e o dia seis acontece antes do dia três. Um prompt de uma linha mais caprichado não resolve isso. Uma bíblia da história, uma checagem de continuidade depois de cada capítulo e uma revisão sob o seu controle resolvem.",
    p2: "Abaixo: o fluxo de quatro passos, aplicado a um mundo original inventado para este guia, com os prompts exatos. Depois, qual dos {{fictionCount}} modelos de ficção do {{appName}} usar em cada passo, o que arquivos de fanfic e a lei de direitos autorais dizem sobre fanfic feita com ajuda de IA, e onde este método ainda falha.",
  },
  problems: {
    title: "Por que fanfic longa com IA desmorona",
    intro: "Quatro falhas, todas resolvíveis com estrutura.",
    canon:
      "Desvio do cânone. A memória do modelo sobre um fandom tem buracos, e ele preenche com invenções ditas com toda a confiança. Uma cor de olho errada no capítulo dois vira ponto da trama no capítulo dez.",
    voice:
      "Personagem fora do tom. Sem um guia de voz escrito, todo personagem acaba soando como o mesmo narrador educado.",
    timeline:
      "Linha do tempo quebrada. Chats longos empurram os primeiros capítulos para fora da memória do modelo. Eventos se repetem ou acontecem na ordem errada.",
    soften:
      "Cânone amaciado. Se a obra original tem guerra, luto ou um vilão brutal, os assistentes mainstream cortam. Um modelo sem censura escreve o cânone tão sombrio quanto ele é.",
  },
  example: {
    title: "O exemplo: um mundo original",
    intro:
      "Usamos uma série inventada para que nada aqui pegue personagens emprestados de ninguém.",
    premise:
      "Tidewater Lanterns é uma série fictícia sobre um farol na ilha de Gullrock. No cânone, a aprendiz de faroleira Wren deixa a ilha depois que a faroleira Maren Hale morre numa tempestade. A nossa fanfic é um universo alternativo: Wren fica e cuida do farol sozinha. Classificação Teen. Luto, tempestades, uma morte fora de cena.",
    note: "Troque pelo seu fandom. A estrutura é a mesma: os fatos do cânone que você não vai quebrar, o ponto em que a sua história se desvia e as regras de cada personagem.",
  },
  workflow: {
    title: "O fluxo em quatro passos",
    intro:
      "Um chat por história. A bíblia entra primeiro, os capítulos vêm depois.",
    branch:
      "Antes de uma cena arriscada, abra o menu de uma mensagem e crie uma ramificação da conversa a partir dali. O fio original fica como estava, e a ramificação testa a outra versão. Para comparar modelos, gere de novo uma única resposta com outro modelo pelo mesmo menu.",
    illustrative:
      "Todos os prompts desta página são entradas de exemplo escritas por nós. Não mostramos respostas de modelo: o resultado varia por modelo e por geração.",
  },
  bible: {
    title: "Escreva a bíblia da história",
    body: "A bíblia é a única fonte de verdade que o modelo lê a cada turno. Ela precisa ser curta o bastante para ir junto toda vez, mais ou menos uma página. Fatos entram como regras, não como prosa.",
    filename: "story-bible.txt",
    template:
      'BÍBLIA DA HISTÓRIA: Tidewater Lanterns, "Manter a luz acesa" (UA)\nFonte: série inventada (exemplo para este guia)\n\nPONTO DE DESVIO\nCânone, temporada 2, episódio 9: Wren deixa Gullrock depois do enterro de Maren.\nEsta história: Wren fica e cuida do farol sozinha.\n\nCLASSIFICAÇÃO: Teen. Luto, tempestades, uma morte fora de cena. Nada explícito.\n\nFATOS DO CÂNONE (nunca mudar)\n- Maren Hale cuidou do farol de Gullrock por 22 anos. Morreu na tempestade de outubro.\n- A lâmpada funciona a óleo. O rádio da ilha está mudo desde o episódio 4.\n- Wren tem 17 anos, é canhota e tem medo do porão.\n\nPERSONAGENS\n- Wren: frases curtas, humor seco, nunca diz "Tô bem".\n  Quer: provar que consegue manter o farol. Segredo: perdeu o aviso de tempestade.\n- Tobias Reed: contrabandista. Educado. Só mente sobre coisas pequenas.\n\nLINHA DO TEMPO\nDia 1 enterro. Dia 3 o barco de suprimentos não chega. Dia 6 Tobias desembarca.\n\nESTILO\nPassado, terceira pessoa próxima de Wren, no máximo 2.500 palavras por capítulo.\n\nFIOS EM ABERTO (não resolver ainda)\n- Quem cortou o cabo do rádio.\n- A última página que falta no diário de bordo de Maren.',
    where:
      "Dois lugares para guardar a bíblia. Cole como primeira mensagem do chat da história. Ou crie uma skill com a bíblia como prompt de sistema e o seu modelo de escrita fixado, assim todo chat novo de capítulo já começa com ela carregada.",
    skillLink: "Como criar uma skill",
  },
  scene: {
    title: "Uma cena por pedido",
    body: "Diga o ponto de vista, o acontecimento da cena, o tamanho e o que precisa continuar em aberto. Pedidos pequenos mantêm a voz firme e deixam a checagem do passo 3 barata.",
    filename: "scene-prompt.txt",
    prompt:
      "Usando a bíblia da história, escreva o capítulo 3, cena 2.\nPonto de vista: Wren.\nAcontecimento: Tobias pede para passar a noite. Wren deixa ele entrar, mas esconde o diário de bordo.\nTamanho: cerca de 900 palavras.\nTermine com uma fala.\nNão resolva o fio do cabo do rádio.",
  },
  check: {
    title: "Faça uma checagem de continuidade",
    body: "Depois de cada capítulo, peça uma lista de problemas, não uma reescrita. A lista mostra o que está errado. A reescrita esconde.",
    filename: "continuity-check.txt",
    prompt:
      "Confira o capítulo abaixo com a bíblia da história. Não reescreva nada.\nListe cada problema neste formato:\ntrecho | linha da bíblia que ele quebra | por quê\nConfira: fatos do cânone, dias da linha do tempo, a voz de cada personagem, fios em aberto resolvidos cedo demais.\nSe não encontrar nada, diga isso.\n\n[cole o capítulo aqui]",
    secondModel:
      "Faça a checagem num modelo diferente do que escreveu o capítulo. Um modelo tende a passar batido pelos próprios erros.",
  },
  revise: {
    title: "Revise em três rodadas",
    body: "Uma preocupação por rodada. Misturar faz o modelo reescrever tudo de uma vez.",
    pass1: "Continuidade: corrija só o que a checagem apontou.",
    pass2: "Voz: cada fala soa como a descrição daquele personagem na bíblia?",
    pass3:
      "Revisão de texto: ritmo, repetição, verbos fracos. A trama não muda.",
    filename: "revision-pass.txt",
    prompt:
      "Rodada 2, só voz.\nMarque cada fala em que Wren não soa como na bíblia da história.\nSugira uma substituição para cada uma.\nMantenha a trama e o tamanho iguais.",
  },
  models: {
    title: "Qual modelo para cada passo",
    intro:
      "{{fictionCount}} modelos sem censura do {{appName}} têm a marcação de ficção. Duas tarefas pesam mais aqui. Dados ao vivo do nosso registro de modelos.",
    longTitle: "Bíblia mais muitos capítulos: {{longestName}}",
    long: "A maior memória entre os modelos de ficção: cerca de {{longestPages}} páginas. Bíblia, roteiro e os capítulos escritos até agora cabem de uma vez. {{longestPrice}} por mensagem de referência.",
    cheapTitle: "Rascunhos e checagens baratos: {{cheapestName}}",
    cheap:
      "O mais barato entre os outros modelos de ficção, com cerca de {{cheapestPages}} páginas de memória. Bom para dez aberturas diferentes ou para uma segunda opinião na checagem de continuidade. {{cheapestPrice}} por mensagem de referência.",
    chatLink: "Escrever com {{model}}",
    ruleFit:
      "Teste de encaixe: a bíblia mais os últimos capítulos precisam caber na memória do modelo. Se não couberem, troque por um modelo com mais páginas ou resuma.",
    ruleSummary:
      "A cada poucos capítulos, peça um resumo dos acontecimentos e acrescente na linha do tempo da bíblia. Depois comece um chat novo com a bíblia atualizada.",
    ruleDark:
      "Cânone com guerra, luto ou crueldade: rascunhe essas cenas num modelo sem censura para nada ser cortado e depois revise normalmente.",
    writerSkill: "Skill Uncensored Writer: ficção sombria sem amaciar",
    storytellerSkill: "Skill Storyteller: estrutura e ritmo para textos longos",
  },
  posting: {
    title: "Publicar fanfic feita com IA: o que as regras dizem",
    intro:
      "Confira as regras do lugar onde você publica. Dois pontos de referência atuais.",
    ao3: "Archive of Our Own: o comunicado de política de 13 de maio de 2023 diz que nada nos Termos de Serviço proíbe fanworks gerados total ou parcialmente com ferramentas de IA, desde que, no resto, se qualifiquem como fanworks.",
    spam: "O mesmo comunicado alerta que obras geradas por IA podem violar as regras antispam, por exemplo muitas obras publicadas em pouco tempo.",
    copyright:
      "US Copyright Office, janeiro de 2025: prompts sozinhos não dão controle suficiente para gerar direito autoral. O seu próprio texto, e a sua seleção, organização e edição criativas do que a IA produziu, podem ser protegidos.",
    canon:
      "Fanfic usa o mundo de outra pessoa. Essa questão existe com ou sem IA, e quem decide é a política do detentor dos direitos. Esta página não é aconselhamento jurídico.",
  },
  limits: {
    title: "Onde este método ainda falha",
    intro: "Estrutura ajuda. Não torna o modelo confiável.",
    invent:
      "O modelo ainda pode inventar cânone. Tudo o que não está escrito na bíblia é chute. Coloque por escrito os fatos que importam para você.",
    miss: "Uma checagem de continuidade pode deixar passar problemas ou apontar problemas falsos. A decisão final é sua.",
    memory:
      "Histórias muito longas estouram qualquer memória. Resumos perdem detalhes. Mantenha a bíblia atualizada em vez de confiar no histórico do chat.",
    privacy:
      "Chats anônimos ficam salvos no seu navegador, não nos nossos servidores. O provedor que roda o modelo ainda vê cada prompt para poder responder.",
    callout:
      "Modelos sem censura pedem uma confirmação única de maioridade (18+). Os nossos termos continuam proibindo conteúdo ilegal e qualquer coisa direcionada a pessoas reais, seja qual for o fandom.",
  },
  faq: {
    title: "Perguntas frequentes",
    best: {
      q: "Qual a melhor IA sem censura para escrever fanfic?",
      a: "Para fics longas, a que segura a sua bíblia e os capítulos recentes ao mesmo tempo: no {{appName}}, é o {{longestName}}, com cerca de {{longestPages}} páginas. Para rascunhos e checagens, um modelo mais barato como o {{cheapestName}} dá conta. Os {{fictionCount}} modelos de ficção são sem censura e rodam no mesmo chat.",
    },
    canon: {
      q: "Como impedir que a IA quebre o cânone?",
      a: "Escreva os fatos do cânone numa bíblia da história e diga ao modelo que nunca os mude. Depois de cada capítulo, rode uma checagem de continuidade que liste os problemas com base na bíblia, em vez de reescrever.",
    },
    length: {
      q: "Até que tamanho uma fanfic com IA aguenta antes de se perder?",
      a: "Enquanto a bíblia mais os capítulos recentes couberem na memória do modelo. O maior modelo de ficção daqui guarda cerca de {{longestPages}} páginas. Passou disso, resuma os capítulos antigos na linha do tempo da bíblia e comece um chat novo.",
    },
    ao3: {
      q: "Posso publicar fanfic feita com ajuda de IA no AO3?",
      a: "O comunicado de política do AO3 de 13 de maio de 2023 diz que nada nos Termos de Serviço proíbe fanworks gerados total ou parcialmente com IA, desde que se qualifiquem como fanworks. Publicar muitas obras em pouco tempo pode contar como spam. Confira as regras atuais antes de publicar.",
    },
    rights: {
      q: "A fanfic feita com IA é minha?",
      a: "No {{appName}}, os direitos sobre o seu texto continuam com você. Segundo a orientação do US Copyright Office de janeiro de 2025, contam o seu próprio texto e as suas edições criativas, prompts sozinhos não. Os personagens continuam pertencendo ao detentor dos direitos.",
    },
    adult: {
      q: "Posso escrever fanfic adulta ou sombria?",
      a: "Sim, depois de uma confirmação única de maioridade (18+). Modelos sem censura escrevem cânone sombrio sem cortar nada. Conteúdo ilegal continua proibido pelos nossos termos, seja qual for o fandom.",
    },
    writerLink: "Escritor de histórias com IA sem censura: modelos e preços",
    roleplayLink: "Roleplay com IA sem censura",
    bestLink: "O melhor LLM sem censura, escolhido por tarefa",
  },
  sources: {
    title: "Fontes",
    intro:
      "Fatos externos desta página, lidos em {{date}}. Nomes de modelos, páginas e preços vêm do nosso registro de modelos.",
    ao3Policy:
      'Archive of Our Own, "AI and Data Scraping on the Archive", 13 de maio de 2023: fanworks gerados por IA permitidos, ressalva sobre spam.',
    ao3Content:
      "Política de Conteúdo do Archive of Our Own, em vigor desde 19 de novembro de 2024: as obras precisam ser fanworks, regras de spam.",
    copyright:
      "US Copyright Office, Copyright and Artificial Intelligence, Part 2: Copyrightability, janeiro de 2025.",
    own: "Do nosso lado: o registro de modelos e as skills Writer e Storyteller integradas, lidos ao vivo quando esta página é renderizada.",
  },
  cta: {
    title: "Escreva a bíblia. Depois escreva a história.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem precisar de conta. Comece pelo modelo que guarda mais páginas.",
    start: "Começar a sua fanfic",
    skills: "Ver skills de escrita",
  },
};
