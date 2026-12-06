import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Gerenciamento de servidores",
  tags: {
    imagePush: "Publicação de imagem",
  },
  post: {
    title: "Gerar e publicar imagem",
    titleShort: "Publicar imagem",
    description:
      "Gere a imagem Docker de produção e envie ao registro ou diretamente ao servidor por SSH. O servidor de implantação só precisa baixar a imagem se ela ainda não estiver lá.",
    form: {
      title: "Configuração da publicação de imagem",
      description: "Defina o nome, a tag e a plataforma de destino da imagem",
      submit: "Gerar e publicar",
      runAgain: "Executar de novo",
    },
    fields: {
      image: {
        title: "Imagem",
        description:
          "Registro e nome da imagem que será gerada e publicada. Por padrão, usa DOCKER_IMAGE_NAME do seu .env.",
      },
      commit: {
        title: "Commit",
        description:
          "Commit a usar na geração da imagem. Informe um SHA, uma tag ou o nome de uma branch. O padrão é HEAD da branch atual. A imagem inclui apenas o código do commit.",
      },
      tag: {
        title: "Tag",
        description:
          "Tag da imagem. Por padrão, usa o SHA curto do commit. A imagem sempre recebe as tags do SHA curto e de 'latest'.",
      },
      push: {
        title: "Publicar",
        description:
          "Envie ao registro ou ao destino SSH após gerar a imagem. Desative para gerar a imagem só localmente, sem envio ao registro, transferência por SSH ou implantação.",
      },
      platform: {
        title: "Plataforma",
        description:
          "Plataforma de destino para a geração da imagem (docker buildx --platform). Deve corresponder à arquitetura do servidor de implantação, geralmente linux/amd64.",
      },
      sshTarget: {
        title: "Destino SSH",
        description:
          "Informe user@host (por exemplo, root@203.0.113.5) para enviar a imagem direto por SSH, sem passar por um registro. O padrão é SSH_SERVER, se configurado. A conexão tenta a chave SSH_SERVER_KEY primeiro, depois a senha SSH_SERVER_PWD. Se nenhuma estiver definida, usa sua própria chave ou configuração SSH. Deixe em branco para publicar no registro.",
      },
      secondary: {
        title: "Atualizar o servidor 2",
        description:
          "Depois que o servidor 1 estiver no ar e passar na verificação de integridade, atualize também o segundo nó de alta disponibilidade (SSH_SERVER2). Carregue a imagem com a tag SSH_SERVER2_IMAGE_TAG, nunca :latest, sincronize o .env do servidor 1, recrie o contêiner e verifique a integridade. Se houver falha, reverta automaticamente. Durante a atualização, o Caddy de cada servidor encaminha as solicitações ao outro para evitar interrupções. A opção é ignorada se SSH_SERVER2 não estiver definido ou se você passar --sshTarget.",
      },
      primary: {
        title: "Implantar no servidor 1",
        description:
          "Ativado por padrão. Desative se o servidor 1 estiver fora do ar ou isolado após um failover. Esta máquina envia a imagem direto ao servidor 2 (SSH_SERVER2) e atualiza só esse nó, preservando o .env e as configurações de failover dele. O envio é lento porque sai da sua conexão doméstica, sem repasse entre servidores.",
      },
      drain: {
        title: "Drenar conexões antes de reiniciar",
        description:
          "Ativado por padrão nos dois nós de alta disponibilidade. Cada nó sai da rotação primeiro. O Caddy envia novas solicitações ao outro nó e o DNS deixa de apontar para ele. O nó termina as respostas de IA em streaming e as tarefas em andamento, transfere os clientes WebSocket e só então recebe a nova imagem. O servidor 1 atualiza primeiro e volta a receber tráfego enquanto o servidor 2 drena as conexões. Se você desativar, os contêineres são recriados sem esperar, como antes.",
      },
      drainStall: {
        title: "Limite de inatividade da drenagem (segundos)",
        description:
          "O nó espera enquanto o trabalho em andamento progride (tokens de IA, etapas, respostas em streaming). Trabalho parado por esse tempo é considerado travado: o deploy desse nó falha na hora, mostra os IDs travados e mantém o app atual no ar.",
      },
      drainMaxWait: {
        title: "Teto da drenagem (segundos)",
        description:
          "Rede de segurança: o tempo máximo que um nó espera por trabalho que ainda progride. Ao atingir o teto, o deploy desse nó falha e o app atual continua no ar.",
      },
      cleanup: {
        title: "Fazer limpeza local",
        description:
          "Ativado por padrão. Depois de publicar, mantenha a imagem recém-carregada e as imagens usadas por contêineres. Remova as outras tags locais de ghcr.io/techfreaque/next-vibe-app. Mova as demais exportações de commits e seus marcadores para .tmp/todelete/image-build/. Limpe o cache de build do Docker sem uso há pelo menos 24 horas, com meta de 30 GB. Se o sistema de arquivos do Docker tiver menos de 40 GB livres, faça a limpeza também antes do build. Use remoteCleanup nos servidores de produção.",
      },
      remoteCleanup: {
        title: "Limpar servidores de produção",
        description:
          "Ativado por padrão. Depois que um nó receber a implantação e passar na verificação de integridade, mantenha nele só as imagens usadas por contêineres, as tags de rollback (no servidor 1, :latest, :rollback e :prod-current-good. No servidor 2, :unbottled, :unbottled-rollback, :unbottled-prev e a :latest do outro site hospedado nele) e os 3 builds mais recentes de ghcr.io/techfreaque/next-vibe-app. Remova tags antigas com docker rmi sem -f, para que o Docker proteja imagens em uso, e depois limpe as imagens sem tag. Antes de carregar uma imagem, aplique a mesma regra se houver menos de 30 GB livres. Vale apenas para os servidores de alta disponibilidade configurados, nunca para um --sshTarget explícito. Se desativar, o sistema só avisa.",
      },
      skipCheck: {
        title: "Pular verificações de segurança",
        description:
          "Ignore explicitamente as verificações de segurança antes do build (detecção de divergências com vibe gen e análise do repositório inteiro com vibe check). O motivo é obrigatório e fica no log. O marcador de cache .checked não é gravado.",
      },
      checkOnly: {
        title: "Só verificar",
        description:
          "Exporte o commit e rode as verificações de segurança antes do build (detecção de divergências com vibe gen e análise do repositório inteiro com vibe check). Em caso de aprovação, grave o marcador .checked e pare antes de gerar ou publicar a imagem Docker.",
      },
      success: {
        title: "Sucesso",
      },
      output: {
        title: "Saída",
      },
      resolvedImage: {
        title: "Imagem",
      },
      tags: {
        title: "Tags publicadas",
      },
      duration: {
        title: "Duração (ms)",
      },
    },
    errors: {
      validation: {
        title: "Falha na validação",
        description: "Os parâmetros de publicação da imagem são inválidos",
      },
      network: {
        title: "Erro de rede",
        description: "A conexão de rede caiu durante a publicação da imagem",
      },
      unauthorized: {
        title: "Autenticação necessária",
        description: "Entre na sua conta para gerar e publicar a imagem",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Você não tem permissão para gerar e publicar a imagem",
      },
      notFound: {
        title: "Não encontrado",
        description: "Os recursos para publicar a imagem não foram encontrados",
      },
      server: {
        title: "Erro no servidor",
        // Declared errorTypes label - rendered param-free, so no placeholder.
        description: "Falha ao gerar ou publicar a imagem Docker",
      },
      unknown: {
        title: "Erro desconhecido",
        description:
          "Ocorreu um erro desconhecido durante a publicação da imagem",
      },
      conflict: {
        title: "Conflito",
        description: "Foi detectado um conflito na publicação da imagem",
      },
      unsavedChanges: {
        title: "Erro desconhecido",
        description:
          "Ocorreu um erro desconhecido durante a publicação da imagem",
      },
    },
    success: {
      title: "Imagem publicada",
      description: "A imagem Docker foi gerada e publicada",
    },
    repository: {
      messages: {
        buildStart: "🐳 Gerando {{image}}:{{tag}} ...",
        buildSuccess: "✅ Build concluído para {{refs}} (sem publicar)",
        pushSuccess: "🚀 {{refs}} publicada",
        buildMemoryExceeded:
          "O build parou ao atingir o limite de {{gb}} GB de memória.",
        buildExitCode: "docker buildx terminou com o código {{code}}",
        buildKilled: "O sinal {{signal}} encerrou docker buildx",
        dockerBuildFailed: "Falha no build da imagem Docker: {{error}}",
        commitResolveFailed: "Não foi possível localizar o commit '{{ref}}'",
        commitResolveFailedDetail:
          "Não foi possível localizar o commit '{{ref}}': {{error}}",
        commitResolved:
          "📌 Gerando imagem do commit {{sha}} ({{ref}}): {{subject}}",
        dirtyTreeWarning:
          "⚠️ Há {{count}} alterações fora do commit na árvore de trabalho. A imagem usa apenas o commit {{sha}} e deixa essas alterações de fora.",
        deployedShaRecorded:
          "📝 Commit implantado {{sha}} registrado em {{path}}",
        deployedShaRecordFailed:
          "A implantação foi concluída, mas houve falha ao gravar {{path}}: {{error}}",
        exportStart: "📦 Exportando o commit {{sha}} para {{dir}} ...",
        exportReused:
          "📦 Reutilizando a árvore do commit {{sha}} exportada em {{dir}}",
        exportFailed: "Falha ao exportar o commit {{sha}}: {{error}}",
        sshTransferStart: "📡 Enviando {{refs}} para {{target}} por SSH ...",
        sshTransferSuccess: "🚀 {{refs}} enviada para {{target}} por SSH",
        sshTransferFailed: "Falha no envio por SSH para {{target}}: {{error}}",
        scriptSynced:
          "📜 {{script}} do commit {{sha}} sincronizado em {{target}}",
        scriptSyncFailed:
          "Falha ao sincronizar {{script}} em {{target}}. Implantação cancelada: {{error}}",
        scriptMissing: "{{path}} não está no commit {{sha}}",
        scriptSyntaxInvalid:
          "bash -n rejeitou {{path}} do commit {{sha}}. O script em produção continua intacto.",
        pgGuardFailed:
          "A verificação de proteção do Postgres em {{target}} bloqueou a implantação. Nenhuma alteração foi feita: {{error}}",
        pgGuardMissing: "{{path}} não está neste checkout",
        pgGuardPassed:
          "🛡️ {{target}} passou na verificação de proteção do Postgres",
        scriptRemoteExit: "O comando remoto terminou com o código {{code}}",
        secondaryStart:
          "🔁 Servidor 1 no ar. Atualizando o servidor 2 ({{target}}) ...",
        secondarySuccess:
          "🚀 {{refs}} implantada em {{target}} e no servidor 2 ({{secondary}})",
        secondaryOnlyMissing:
          "--primary=false atualiza apenas o servidor 2, mas SSH_SERVER2 não está definido",
        secondaryOnlySuccess:
          "🚀 O servidor 1 ficou de fora. {{refs}} implantada no servidor 2 ({{secondary}})",
        secondaryOnlyFailed:
          "Falha ao atualizar só o servidor 2 ({{secondary}}): {{error}}. O servidor 2 manteve ou restaurou a imagem anterior.",
        secondaryFailed:
          "O servidor 1 ({{target}}) está no ar com a nova imagem, mas a atualização do servidor 2 ({{secondary}}) falhou: {{error}}. O servidor 2 manteve ou restaurou a imagem anterior.",
        drainStart:
          "🚰 Drenando conexões em {{node}}. O outro nó recebe as novas solicitações e o trabalho de IA em andamento termina enquanto progredir (travado após {{stall}}s sem progresso, teto de {{maxWait}}s)",
        drainSwap:
          "🔀 {{from}} está no ar com a nova imagem e voltou a receber tráfego. Drenando conexões em {{to}} (travado após {{stall}}s sem progresso, teto de {{maxWait}}s)",
        drainUndrained: "{{node}} voltou à rotação com a imagem anterior",
        drainLeftDrained:
          "{{node}} continua FORA DA ROTAÇÃO. O outro nó recebe todo o tráfego: {{error}}. Corrija a falha e execute nos dois servidores: bash scripts/ha-node-drain.sh edge-off {{node}}",
        deployScriptFailed:
          "O script de deploy em {{target}} falhou: {{error}}",
        secondaryOnlyMixedBuild:
          "O Servidor 2 mantém o estado de rotação atual: o Servidor 1 serve o build {{primary}} e o Servidor 2 agora roda {{secondary}}. Faça o deploy deste commit no Servidor 1 ou execute nos dois servidores: bash scripts/ha-node-drain.sh edge-off s2",
        secondaryOnlyPrimaryUnreachable:
          "Servidor 1 ({{target}}) inacessível: o Servidor 2 voltou à rotação só no próprio servidor. Quando o Servidor 1 voltar, execute nele: bash scripts/ha-node-drain.sh edge-off s2",
        drainPreflightFailed:
          "A verificação antes da drenagem em {{target}} bloqueou a implantação. Nenhuma alteração foi feita: {{error}}",
        drainScriptMissing:
          "scripts/ha-node-drain.sh não está no commit {{sha}}. Implantando sem drenar conexões",
        drainStepFailed:
          "ha-node-drain.sh {{step}} falhou em {{target}}: {{error}}",
        envSyncFailed:
          "Falha ao copiar o .env do servidor 1 para o servidor 2: {{error}}",
        cleanupSkippedImage:
          "🧹 Limpeza local ignorada: {{image}} é diferente de {{allowed}}",
        cleanupListFailed:
          "Limpeza local ignorada. Não foi possível listar as imagens de {{image}}: {{error}}",
        cleanupCurrentMissing:
          "A limpeza de imagens locais foi ignorada porque o build recém-carregado para {{image}} não foi encontrado.",
        cleanupTagFailed:
          "Não foi possível remover {{ref}} localmente: {{error}}",
        cleanupTagsRemoved:
          "🧹 Referências locais antigas removidas de {{image}}: {{count}} ({{tags}})",
        cleanupCachePruned:
          "🧹 Cache de build do Docker sem uso há pelo menos {{hours}} horas removido ({{reclaimed}} liberados)",
        cleanupCacheCapped:
          "🧹 Cache de build do Docker reduzido com meta de {{size}} GB ({{reclaimed}} liberados)",
        cleanupCacheFailed:
          "Falha ao limpar o cache de build do Docker: {{error}}",
        cleanupExportsParked:
          "🧹 Exportações antigas de builds removidas de {{dir}}: {{count}}",
        cleanupExportFailed:
          "Falha ao mover a exportação antiga do commit {{dir}}: {{error}}",
        diskLow:
          "⚠️ Só há {{free}} GB livres em {{path}} (mínimo de {{min}} GB). Limpando imagens locais antigas e o cache antes do build ...",
        diskLowNoCleanup:
          "⚠️ Só há {{free}} GB livres em {{path}} (mínimo de {{min}} GB). A limpeza está desativada e nada foi removido. O build pode lotar o disco.",
        diskAfterPrune: "💽 {{free}} GB livres em {{path}} após a limpeza",
        diskCheckFailed:
          "Não foi possível verificar o espaço livre em {{path}}: {{error}}",
        remoteDiskOk:
          "💽 {{target}}: {{free}} GB livres antes de carregar a imagem",
        remoteDiskLow:
          "⚠️ {{target}}: só há {{free}} GB livres (mínimo de {{min}} GB). Removendo imagens antigas antes de carregar a nova ...",
        remoteDiskLowNoCleanup:
          "⚠️ {{target}}: só há {{free}} GB livres (mínimo de {{min}} GB). remoteCleanup está desativado e nada foi removido. O carregamento pode lotar o disco.",
        remoteDiskAfter: "💽 {{target}}: {{free}} GB livres após a limpeza",
        remoteListFailed:
          "A limpeza de imagens em {{target}} foi ignorada. Nada foi removido: {{error}}",
        remoteTagFailed:
          "{{target}}: não foi possível remover {{ref}}: {{error}}",
        remoteRetained:
          "🧹 {{target}}: {{count}} referências antigas de imagens removidas. Os {{keep}} builds mais recentes, as tags de rollback e as imagens em uso foram mantidos: {{tags}}. Limpeza de imagens sem tag: {{pruned}}",
        gateSkipped:
          "⚠️ Verificações de segurança IGNORADAS para o commit {{sha}} (--skipCheck): {{reason}}",
        gateCached:
          "✅ O commit {{sha}} já passou nas verificações de segurança (marcador em cache: {{marker}})",
        gateGenStart:
          "🔍 Procurando divergências nos arquivos gerados do commit exportado {{sha}} ...",
        gateGenPassed:
          "✅ Os arquivos gerados do commit {{sha}} estão atualizados",
        gateGenFailed:
          "Implantação bloqueada. A verificação com vibe gen falhou para o commit {{sha}}: {{error}}",
        gateGenStale:
          "Implantação bloqueada. Os arquivos gerados do commit {{sha}} estão desatualizados (vibe gen alterou {{count}} arquivos): {{files}}",
        gateCheckStart:
          "🔍 Executando vibe check em todo o repositório do commit exportado {{sha}} ...",
        gateCheckPassed:
          "✅ O commit {{sha}} passou no vibe check de todo o repositório",
        gateCheckFailed:
          "Implantação bloqueada. vibe check falhou para o commit {{sha}}: {{error}}",
        gateCheckIncomplete:
          "Implantação bloqueada. vibe check não terminou para o commit {{sha}}: {{error}}",
        gateSetupFailed:
          "Implantação bloqueada. Não foi possível preparar o commit exportado {{sha}} para as verificações de segurança: {{error}}",
        gateCleanupWarn:
          "⚠️ Aviso na limpeza das verificações de segurança em {{dir}}: {{error}}",
        gateMarkerWarn:
          "⚠️ {{sha}} passou nas verificações de segurança, mas não foi possível gravar o marcador de cache {{path}}: {{error}}",
        gatePassed: "✅ O commit {{sha}} passou nas verificações de segurança",
        checkOnlySuccess:
          "✅ Verificações de segurança: {{status}} para o commit {{sha}} (--checkOnly pulou o build e a publicação da imagem Docker)",
      },
    },
  },
};
