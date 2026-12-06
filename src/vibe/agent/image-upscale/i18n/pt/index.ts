import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    image: "Imagem",
    upscale: "Ampliar",
    ai: "IA",
  },
  post: {
    title: "Ampliar imagem",
    titleShort: "Ampliar",
    dynamicTitle: "Ampliação {{scale}}x",
    description:
      "Amplia uma imagem para 2x ou 4x a resolução e deixa os detalhes mais nítidos sem mudar o conteúdo. Informe inputMediaUrl (uma imageUrl retornada por generate_image, uma URL HTTP(S) absoluta de imagem ou um caminho de armazenamento ou de upload do Cortex) e scale (2 ou 4, padrão 2). A imagem precisa ter pelo menos 256x256 pixels. Retorna imageUrl, width, height e creditCost.",
    form: {
      title: "Ampliar imagem",
      description: "Escolha uma imagem e um fator",
    },
    inputMediaUrl: {
      label: "URL da imagem",
      description:
        "A imagem que você quer ampliar: um link para um arquivo PNG, JPEG ou WebP, ou uma das suas imagens geradas.",
      placeholder: "https://",
    },
    scale: {
      label: "Fator de ampliação",
      description:
        "2x dobra a largura e a altura. 4x quadruplica; imagens muito grandes param em cerca de 16 megapixels.",
      x2: "2x",
      x4: "4x",
    },
    backButton: {
      label: "Voltar",
    },
    submitButton: {
      label: "Ampliar imagem",
      loadingText: "Ampliando...",
    },
    response: {
      imageUrl: "Imagem ampliada",
      creditCost: "Créditos usados",
      width: "Largura em pixels",
      height: "Altura em pixels",
    },
    errors: {
      validation_failed: {
        title: "Confira os dados",
        description: "Adicione a URL de uma imagem e escolha 2x ou 4x.",
      },
      network_error: {
        title: "Erro de rede",
        description: "Não foi possível acessar o serviço de ampliação.",
      },
      unauthorized: {
        title: "Faça login",
        description: "Entre na sua conta para ampliar imagens.",
      },
      forbidden: {
        title: "Não permitido",
        description: "Você não tem permissão para usar esta ferramenta.",
      },
      not_found: {
        title: "Imagem não encontrada",
        description: "A imagem não foi encontrada.",
      },
      server_error: {
        title: "Erro no servidor",
        description: "Algo deu errado ao ampliar a imagem.",
      },
      unknown_error: {
        title: "Erro desconhecido",
        description: "Não foi possível ampliar a imagem.",
      },
      unsaved_changes: {
        title: "Alterações não salvas",
        description: "Salve suas alterações primeiro.",
      },
      conflict: {
        title: "Conflito",
        description: "Outra solicitação alterou isto ao mesmo tempo.",
      },
      providerUnavailable:
        "A ampliação não está disponível neste servidor agora.",
      imageUnavailable:
        "A imagem não está disponível. Ela foi apagada ou pertence a um chat que você não pode abrir. Use uma imagem deste chat ou envie de novo.",
      imageUnreachable:
        "Não foi possível baixar a imagem de {{host}} (status {{status}}). Use um link direto para o arquivo da imagem.",
      notAnImage: "Este arquivo não é uma imagem PNG, JPEG ou WebP.",
      tooSmall:
        "A imagem tem {{width}}x{{height}} pixels. Para ampliar, ela precisa de pelo menos 256x256.",
      tooLarge: "O arquivo da imagem passa de {{limit}} MB.",
      upscaleFailed: "Não foi possível ampliar a imagem: {{error}}",
      contentRejected: "O provedor recusou esta imagem.",
      noImage: "O provedor não retornou nenhuma imagem. Nada foi cobrado.",
    },
    success: {
      title: "Imagem ampliada",
      description: "Sua imagem maior e mais nítida está pronta.",
    },
  },
  widget: {
    perImage: "{{amount}} créditos / imagem",
    size: "{{width}} x {{height}} px",
    download: "Baixar",
    creating: "Ampliando sua imagem...",
    open: "Abrir no tamanho original",
  },
};
