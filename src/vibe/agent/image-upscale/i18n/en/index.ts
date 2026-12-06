export const translations = {
  tags: {
    image: "Image",
    upscale: "Upscale",
    ai: "AI",
  },
  post: {
    title: "Upscale Image",
    titleShort: "Upscale",
    dynamicTitle: "Upscale {{scale}}x",
    description:
      "Upscale an image to 2x or 4x its resolution and sharpen fine detail without changing the content. Pass inputMediaUrl (an imageUrl returned by generate_image, an absolute HTTP(S) image URL, or a storage or Cortex upload path) and scale (2 or 4, default 2). The input needs at least 256x256 pixels. Returns imageUrl, width, height and creditCost.",
    form: {
      title: "Upscale image",
      description: "Pick an image and a factor",
    },
    inputMediaUrl: {
      label: "Image URL",
      description:
        "The image to upscale: a link to a PNG, JPEG or WebP file, or one of your generated images.",
      placeholder: "https://",
    },
    scale: {
      label: "Upscale factor",
      description:
        "2x doubles width and height. 4x quadruples them; very large images are capped at about 16 megapixels.",
      x2: "2x",
      x4: "4x",
    },
    backButton: {
      label: "Back",
    },
    submitButton: {
      label: "Upscale image",
      loadingText: "Upscaling...",
    },
    response: {
      imageUrl: "Upscaled image",
      creditCost: "Credits used",
      width: "Width in pixels",
      height: "Height in pixels",
    },
    errors: {
      validation_failed: {
        title: "Check your input",
        description: "Add an image URL and choose 2x or 4x.",
      },
      network_error: {
        title: "Network error",
        description: "Could not reach the upscaling service.",
      },
      unauthorized: {
        title: "Sign in required",
        description: "Sign in to upscale images.",
      },
      forbidden: {
        title: "Not allowed",
        description: "You do not have permission to use this tool.",
      },
      not_found: {
        title: "Image not found",
        description: "The image could not be found.",
      },
      server_error: {
        title: "Server error",
        description: "Something broke while upscaling the image.",
      },
      unknown_error: {
        title: "Unknown error",
        description: "The image could not be upscaled.",
      },
      unsaved_changes: {
        title: "Unsaved changes",
        description: "Save your changes first.",
      },
      conflict: {
        title: "Conflict",
        description: "Another request changed this at the same time.",
      },
      providerUnavailable:
        "Upscaling is not available on this server right now.",
      imageUnavailable:
        "The image is not available. It was deleted, or it belongs to a chat you cannot open. Use an image from this chat or upload it again.",
      imageUnreachable:
        "Could not download the image from {{host}} (status {{status}}). Use a direct link to the image file.",
      notAnImage: "This file is not a PNG, JPEG or WebP image.",
      tooSmall:
        "The image is {{width}}x{{height}} pixels. Upscaling needs at least 256x256.",
      tooLarge: "The image file is larger than {{limit}} MB.",
      upscaleFailed: "The image could not be upscaled: {{error}}",
      contentRejected: "The provider refused this image.",
      noImage: "The provider returned no image. You were not charged.",
    },
    success: {
      title: "Image upscaled",
      description: "Your sharper, larger image is ready.",
    },
  },
  widget: {
    perImage: "{{amount}} credits / image",
    size: "{{width}} x {{height}} px",
    download: "Download",
    creating: "Upscaling your image...",
    open: "Open full size",
  },
};
