import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Gestión de servidores",
  tags: {
    imagePush: "Image Push",
  },
  post: {
    title: "Compilar y subir imagen",
    titleShort: "Subir imagen",
    description:
      "Compila la imagen Docker de producción y la envía al registro o directamente a un servidor por SSH, para que el servidor de despliegue solo tenga que descargarla (o ya la tenga) en lugar de compilarla",
    form: {
      title: "Configuración de Image Push",
      description:
        "Configura el nombre de la imagen, la etiqueta y la plataforma de destino",
      submit: "Compilar y subir",
      runAgain: "Ejecutar de nuevo",
    },
    fields: {
      image: {
        title: "Imagen",
        description:
          "Registro y nombre de la imagen a compilar y subir. Por defecto usa DOCKER_IMAGE_NAME de tu .env.",
      },
      commit: {
        title: "Commit",
        description:
          "Commit a compilar: un SHA, una etiqueta o una rama. Por defecto usa HEAD de la rama actual. Solo se despliega código confirmado en git. Los cambios sin confirmar del árbol de trabajo nunca se incluyen.",
      },
      tag: {
        title: "Etiqueta",
        description:
          "Etiqueta de la imagen. Por defecto usa el SHA corto del commit compilado. El SHA corto y 'latest' siempre se etiquetan también.",
      },
      push: {
        title: "Subir",
        description:
          "Sube al registro (o transfiere al destino SSH) tras compilar. Desactívalo para compilar solo en local: sin subida, sin transferencia SSH y sin despliegue.",
      },
      platform: {
        title: "Plataforma",
        description:
          "Plataforma de destino para la compilación (docker buildx --platform). Debe coincidir con la arquitectura del servidor de despliegue, normalmente linux/amd64.",
      },
      sshTarget: {
        title: "Destino SSH",
        description:
          "user@host al que transferir la imagen compilada directamente por SSH en lugar de usar un registro (p. ej., root@203.0.113.5). Por defecto usa SSH_SERVER si está definido. Prueba primero la clave SSH_SERVER_KEY y luego SSH_SERVER_PWD como respaldo por contraseña; si ninguno está definido, usa tu propia clave/configuración SSH. Déjalo vacío para subir al registro.",
      },
      secondary: {
        title: "Desplegar Servidor 2",
        description:
          "Cuando el Servidor 1 esté activo y saludable, despliega también el segundo nodo HA (SSH_SERVER2): carga la imagen bajo SSH_SERVER2_IMAGE_TAG (nunca :latest), sincroniza el .env del Servidor 1, recrea el contenedor, verifica la salud y revierte automáticamente si falla. Mientras tanto, el Caddy de cada servidor atiende el tráfico desde el otro, sin cortes. Se ignora si SSH_SERVER2 no está definido o si se pasa --sshTarget.",
      },
      primary: {
        title: "Desplegar Servidor 1",
        description:
          "Activado por defecto. Desactivado = el Servidor 1 está caído o aislado tras un failover: envía la imagen desde esta máquina directamente al Servidor 2 (SSH_SERVER2) y actualiza solo ese nodo, conservando su propio .env y los ajustes de failover. Más lento (subida local, sin relevo entre servidores).",
      },
      drain: {
        title: "Drenar antes de reiniciar",
        description:
          "Activado por defecto (en ambos nodos HA). Cada nodo sale primero de la rotación (Caddy envía las nuevas peticiones al nodo par y el DNS lo retira), termina sus flujos y tareas de IA en curso, traslada a sus clientes WebSocket y solo entonces recibe la nueva imagen. Primero el Servidor 1; después el Servidor 1 retoma el tráfico mientras se drena el Servidor 2. Desactivado = recrear sin esperar (comportamiento anterior).",
      },
      drainStall: {
        title: "Límite de inactividad del drenaje (segundos)",
        description:
          "El nodo espera mientras su trabajo en curso avance (tokens de IA, pasos, respuestas en streaming). El trabajo que pase este tiempo sin avanzar se considera atascado: el despliegue de ese nodo falla al momento, indica los IDs atascados y deja la app en marcha.",
      },
      drainMaxWait: {
        title: "Tope del drenaje (segundos)",
        description:
          "Red de seguridad: lo máximo que un nodo espera por trabajo que sigue avanzando. Al llegar, el despliegue de ese nodo falla y la app en marcha sigue activa.",
      },
      cleanup: {
        title: "Limpiar en local",
        description:
          "Activado por defecto. Tras una subida correcta, conserva la imagen recién cargada y las imágenes en uso por contenedores. Elimina otras etiquetas locales de ghcr.io/techfreaque/next-vibe-app. Mueve el resto de exportaciones de commits y sus marcadores a .tmp/todelete/image-build/. Purga la caché de compilación de Docker sin usar durante al menos 24 horas con un objetivo de 30 GB. Si hay menos de 40 GB libres en el sistema de archivos de Docker, la limpieza también se ejecuta antes de compilar. Usa remoteCleanup para los servidores de producción.",
      },
      remoteCleanup: {
        title: "Limpiar servidores de producción",
        description:
          "Activado por defecto. Después de que un nodo se despliegue y supere su comprobación de salud, conserva en ese servidor únicamente: la imagen que usa cada contenedor, sus etiquetas de rollback (Servidor 1 :latest, :rollback, :prod-current-good; Servidor 2 :unbottled, :unbottled-rollback, :unbottled-prev y el :latest del sitio cohospedado) y las 3 compilaciones más recientes de ghcr.io/techfreaque/next-vibe-app. Las etiquetas antiguas se eliminan con docker rmi normal (nunca -f; Docker rechaza imágenes en uso) y luego se purgan las imágenes huérfanas. Antes de cada carga, si quedan menos de 30 GB libres, aplica la misma retención. Solo afecta a los servidores HA configurados, nunca a un --sshTarget explícito. Desactivado = solo avisar.",
      },
      skipCheck: {
        title: "Omitir puerta de seguridad",
        description:
          "Vía explícita para omitir la puerta de seguridad previa a la compilación (comprobación de desvío de vibe gen y vibe check completo). Exige un motivo no vacío que queda registrado. No escribe el marcador de caché .checked.",
      },
      checkOnly: {
        title: "Solo verificar",
        description:
          "Exporta el commit, ejecuta la puerta de seguridad previa a la compilación (comprobación de desvío de vibe gen y vibe check completo), escribe el marcador .checked si pasa y se detiene antes de compilar o subir la imagen Docker.",
      },
      success: {
        title: "Éxito",
      },
      output: {
        title: "Salida",
      },
      resolvedImage: {
        title: "Imagen",
      },
      tags: {
        title: "Etiquetas subidas",
      },
      duration: {
        title: "Duración (ms)",
      },
    },
    errors: {
      validation: {
        title: "Validación fallida",
        description:
          "Los parámetros de Image Push proporcionados no son válidos",
      },
      network: {
        title: "Error de red",
        description: "La conexión de red falló durante la subida de la imagen",
      },
      unauthorized: {
        title: "No autorizado",
        description: "Debes iniciar sesión para compilar y subir la imagen",
      },
      forbidden: {
        title: "Prohibido",
        description: "No tienes permiso para compilar y subir la imagen",
      },
      notFound: {
        title: "No encontrado",
        description: "No se encontraron los recursos de Image Push",
      },
      server: {
        title: "Error del servidor",
        // Declared errorTypes label - rendered param-free, so no placeholder.
        description: "Falló la compilación o la subida de Docker",
      },
      unknown: {
        title: "Error desconocido",
        description:
          "Ocurrió un error desconocido durante la subida de la imagen",
      },
      conflict: {
        title: "Conflicto",
        description: "Se detectó un conflicto en Image Push",
      },
      unsavedChanges: {
        title: "Error desconocido",
        description:
          "Ocurrió un error desconocido durante la subida de la imagen",
      },
    },
    success: {
      title: "Imagen subida",
      description: "Imagen Docker compilada y subida correctamente",
    },
    repository: {
      messages: {
        buildStart: "🐳 Compilando {{image}}:{{tag}} ...",
        buildSuccess: "✅ Compilada {{refs}} (sin subir)",
        pushSuccess: "🚀 Subida {{refs}}",
        buildMemoryExceeded:
          "La compilación se detuvo al alcanzar el límite de memoria de {{gb}} GB.",
        buildExitCode: "docker buildx terminó con el código {{code}}",
        buildKilled: "docker buildx fue terminado por la señal {{signal}}",
        dockerBuildFailed: "Falló la compilación de Docker: {{error}}",
        commitResolveFailed: "No se pudo resolver el commit '{{ref}}'",
        commitResolveFailedDetail:
          "No se pudo resolver el commit '{{ref}}': {{error}}",
        commitResolved: "📌 Compilando commit {{sha}} ({{ref}}): {{subject}}",
        dirtyTreeWarning:
          "⚠️ El árbol de trabajo tiene {{count}} cambio(s) sin confirmar. Quedan EXCLUIDOS de la imagen. Solo se compila el commit {{sha}}.",
        deployedShaRecorded:
          "📝 Commit desplegado {{sha}} registrado en {{path}}",
        deployedShaRecordFailed:
          "El despliegue tuvo éxito, pero falló la escritura en {{path}}: {{error}}",
        exportStart: "📦 Exportando commit {{sha}} a {{dir}} ...",
        exportReused:
          "📦 Reutilizando el árbol exportado de {{sha}} en {{dir}}",
        exportFailed: "Falló la exportación del commit {{sha}}: {{error}}",
        sshTransferStart: "📡 Transfiriendo {{refs}} a {{target}} por SSH ...",
        sshTransferSuccess: "🚀 Transferida {{refs}} a {{target}} por SSH",
        sshTransferFailed: "Falló la transferencia SSH a {{target}}: {{error}}",
        scriptSynced:
          "📜 Sincronizado {{script}} en {{target}} desde el commit {{sha}}",
        scriptSyncFailed:
          "Falló la sincronización de {{script}} en {{target}}, despliegue cancelado: {{error}}",
        scriptMissing: "Falta {{path}} en el commit {{sha}}",
        scriptSyntaxInvalid:
          "bash -n rechazó {{path}} del commit {{sha}}. El script en producción no se tocó.",
        pgGuardFailed:
          "La verificación de Postgres en {{target}} rechazó el despliegue, no se cambió nada: {{error}}",
        pgGuardMissing: "Falta {{path}} en esta copia de trabajo",
        pgGuardPassed: "🛡️ Verificación de Postgres superada en {{target}}",
        scriptRemoteExit: "El comando remoto terminó con el código {{code}}",
        secondaryStart:
          "🔁 Servidor 1 activo. Desplegando Servidor 2 ({{target}}) ...",
        secondarySuccess:
          "🚀 Desplegada {{refs}} en {{target}} y en el Servidor 2 ({{secondary}})",
        secondaryOnlyMissing:
          "--primary=false despliega solo el Servidor 2, pero SSH_SERVER2 no está definido",
        secondaryOnlySuccess:
          "🚀 Servidor 1 omitido. Desplegada {{refs}} en el Servidor 2 ({{secondary}})",
        secondaryOnlyFailed:
          "Falló el despliegue exclusivo del Servidor 2 ({{secondary}}): {{error}}. El Servidor 2 conservó o restauró su imagen anterior.",
        secondaryFailed:
          "El Servidor 1 ({{target}}) está ACTIVO con la nueva imagen, pero falló el despliegue del Servidor 2 ({{secondary}}): {{error}}. El Servidor 2 conservó o restauró su imagen anterior.",
        drainStart:
          "🚰 Drenando {{node}}: el tráfico nuevo va al otro nodo. El trabajo de IA en curso termina mientras avance (atascado tras {{stall}} s sin avanzar, tope {{maxWait}} s)",
        drainSwap:
          "🔀 {{from}} ya funciona con la nueva imagen y recupera el tráfico. Drenando {{to}} (atascado tras {{stall}} s sin avanzar, tope {{maxWait}} s)",
        drainUndrained:
          "{{node}} ha vuelto a la rotación con su imagen anterior",
        drainLeftDrained:
          "{{node}} permanece DRENADO (fuera de rotación, el nodo par atiende todo): {{error}}. Corrige el problema y ejecuta en ambos servidores: bash scripts/ha-node-drain.sh edge-off {{node}}",
        deployScriptFailed:
          "El script de despliegue en {{target}} falló: {{error}}",
        secondaryOnlyMixedBuild:
          "El estado de rotación del Servidor 2 no ha cambiado: el Servidor 1 sirve la compilación {{primary}} y el Servidor 2 ya ejecuta {{secondary}}. Despliega este commit en el Servidor 1 o ejecuta en ambos servidores: bash scripts/ha-node-drain.sh edge-off s2",
        secondaryOnlyPrimaryUnreachable:
          "No se puede alcanzar al Servidor 1 ({{target}}): el Servidor 2 ha vuelto a la rotación solo en su propia máquina. Cuando el Servidor 1 vuelva a estar activo, ejecuta allí: bash scripts/ha-node-drain.sh edge-off s2",
        drainPreflightFailed:
          "La comprobación previa de drenaje en {{target}} rechazó el despliegue, no se cambió nada: {{error}}",
        drainScriptMissing:
          "Falta scripts/ha-node-drain.sh en el commit {{sha}}: desplegando sin drenaje",
        drainStepFailed:
          "Falló ha-node-drain.sh {{step}} en {{target}}: {{error}}",
        envSyncFailed:
          "Falló la copia del .env del Servidor 1 al Servidor 2: {{error}}",
        cleanupSkippedImage:
          "🧹 Limpieza local omitida: {{image}} no es {{allowed}}",
        cleanupListFailed:
          "Limpieza local omitida, no se pudieron listar las imágenes de {{image}}: {{error}}",
        cleanupCurrentMissing:
          "Se omitió la limpieza local de imágenes porque no se encontró la compilación recién cargada de {{image}}.",
        cleanupTagFailed: "No se pudo eliminar {{ref}} en local: {{error}}",
        cleanupTagsRemoved:
          "🧹 Eliminadas {{count}} referencias locales antiguas de {{image}} ({{tags}})",
        cleanupCachePruned:
          "🧹 Caché de compilación de Docker sin usar durante al menos {{hours}} horas purgada ({{reclaimed}} recuperados)",
        cleanupCacheCapped:
          "🧹 Caché de compilación de Docker reducida al objetivo de {{size}} GB ({{reclaimed}} recuperados)",
        cleanupCacheFailed:
          "Falló la purga de la caché de compilación de Docker: {{error}}",
        cleanupExportsParked:
          "🧹 Eliminadas {{count}} exportación(es) de compilación antiguas en {{dir}}",
        cleanupExportFailed:
          "Falló al mover la exportación de commit antigua {{dir}}: {{error}}",
        diskLow:
          "⚠️ Solo quedan {{free}} GB libres en {{path}} (mínimo {{min}} GB). Purgando imágenes locales antiguas y caché de compilación antes de compilar ...",
        diskLowNoCleanup:
          "⚠️ Solo quedan {{free}} GB libres en {{path}} (mínimo {{min}} GB). La limpieza está desactivada, no se purgó nada. La compilación podría llenar el disco.",
        diskAfterPrune:
          "💽 {{free}} GB libres en {{path}} después de la limpieza",
        diskCheckFailed:
          "No se pudo leer el espacio libre en {{path}}: {{error}}",
        remoteDiskOk: "💽 {{target}}: {{free}} GB libres antes de la carga",
        remoteDiskLow:
          "⚠️ {{target}}: solo quedan {{free}} GB libres (mínimo {{min}} GB). Eliminando imágenes antiguas antes de la carga ...",
        remoteDiskLowNoCleanup:
          "⚠️ {{target}}: solo quedan {{free}} GB libres (mínimo {{min}} GB). remoteCleanup está desactivado, no se eliminó nada. La carga podría llenar el disco.",
        remoteDiskAfter: "💽 {{target}}: {{free}} GB libres tras la retención",
        remoteListFailed:
          "Retención de imágenes omitida en {{target}}, no se eliminó nada: {{error}}",
        remoteTagFailed: "{{target}}: no se pudo eliminar {{ref}}: {{error}}",
        remoteRetained:
          "🧹 {{target}}: eliminadas {{count}} referencia(s) de imagen antiguas; se conservaron las {{keep}} compilaciones más recientes, las etiquetas de rollback y las imágenes en uso: {{tags}}. Purga de huérfanas: {{pruned}}",
        gateSkipped:
          "⚠️ Puerta de seguridad OMITIDA para el commit {{sha}} (--skipCheck): {{reason}}",
        gateCached:
          "✅ Puerta de seguridad ya aprobada para el commit {{sha}} (marcador en caché: {{marker}})",
        gateGenStart:
          "🔍 Verificando archivos generados en el commit exportado {{sha}} ...",
        gateGenPassed: "✅ Archivos generados al día para el commit {{sha}}",
        gateGenFailed:
          "Despliegue bloqueado: falló la comprobación de vibe gen para el commit {{sha}}: {{error}}",
        gateGenStale:
          "Despliegue bloqueado: los archivos generados están desactualizados en el commit {{sha}} ({{count}} archivo(s) modificados por vibe gen): {{files}}",
        gateCheckStart:
          "🔍 Ejecutando vibe check completo en el commit exportado {{sha}} ...",
        gateCheckPassed:
          "✅ vibe check completo aprobado para el commit {{sha}}",
        gateCheckFailed:
          "Despliegue bloqueado: falló vibe check para el commit {{sha}}: {{error}}",
        gateCheckIncomplete:
          "Despliegue bloqueado: vibe check no se completó para el commit {{sha}}: {{error}}",
        gateSetupFailed:
          "Despliegue bloqueado: no se pudo preparar el commit exportado {{sha}} para la puerta de seguridad: {{error}}",
        gateCleanupWarn:
          "⚠️ Aviso al limpiar la puerta de seguridad en {{dir}}: {{error}}",
        gateMarkerWarn:
          "⚠️ Puerta de seguridad aprobada para {{sha}}, pero falló al escribir el marcador de caché {{path}}: {{error}}",
        gatePassed: "✅ Puerta de seguridad aprobada para el commit {{sha}}",
        checkOnlySuccess:
          "✅ Puerta de seguridad {{status}} para el commit {{sha}} (compilación y subida de Docker omitidas con --checkOnly)",
      },
    },
  },
};
