import type { CategoryDefinition } from "next-vibe/help-tool/category-types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";

import { USER_ME_ALIAS } from "@/user/private/me/constants";

export const category: CategoryDefinition = {
  key: "publishing",
  job: "grow",
  space: "publishing",
  label: {
    "en-US": "Publishing",
    "de-DE": "Veröffentlichungen",
    "pl-PL": "Publikacje",
    "fr-FR": "Publication",
    "it-IT": "Pubblicazione",
    "es-ES": "Publicaciones",
    "sk-SK": "Publikovanie",
    "hi-IN": "पब्लिशिंग",
    "pt-BR": "Publicações",
    "id-ID": "Publikasi",
    "en-GLOBAL": "Publishing",
  },
  description: {
    "en-US": "Manage forum discussions and search indexing.",
    "de-DE": "Verwalten Sie Forumsbeiträge und die Suchmaschinenindexierung.",
    "pl-PL": "Zarządzaj dyskusjami na forum i indeksowaniem w wyszukiwarkach.",
    "fr-FR": "Gérez les discussions du forum et l’indexation des pages.",
    "it-IT":
      "Gestisca le discussioni del forum e l’indicizzazione delle pagine.",
    "es-ES": "Gestione los debates del foro y la indexación de las páginas.",
    "sk-SK": "Spravujte diskusie vo fóre a indexovanie stránok.",
    "hi-IN": "फ़ोरम चर्चाएँ और सर्च इंडेक्सिंग मैनेज करें।",
    "pt-BR": "Gerencie as discussões do fórum e a indexação nos buscadores.",
    "id-ID": "Kelola diskusi forum dan pengindeksan di mesin pencari.",
    "en-GLOBAL": "Manage forum discussions and search indexing.",
  },
  group: "content",
  icon: "book-open",
  order: 1,
  adminPathPrefixes: ["seo", "vibe/agent/chat/public-feed"],
  landing: {
    summary: { alias: "publishing-summary", scope: "platform" },
    destinations: ["forum-threads", "chat-moderation"],
    destinationDescriptions: {
      "forum-threads": {
        "en-US": "Public threads members shared with the community.",
        "en-GLOBAL": "Public threads members shared with the community.",
        "de-DE":
          "Öffentliche Threads, die Mitglieder mit der Community teilen.",
        "pl-PL": "Publiczne wątki udostępnione społeczności.",
        "fr-FR": "Fils publics partagés avec la communauté.",
        "it-IT": "Conversazioni pubbliche condivise con la community.",
        "es-ES": "Conversaciones públicas compartidas con la comunidad.",
        "sk-SK": "Verejné konverzácie zdieľané s komunitou.",
        "hi-IN": "मेंबर्स के कम्युनिटी के साथ शेयर किए पब्लिक थ्रेड।",
        "pt-BR":
          "Discussões públicas que os membros compartilham com a comunidade.",
        "id-ID": "Utas publik yang dibagikan anggota kepada komunitas.",
      },
      "chat-moderation": {
        "en-US": "Reported and hidden public posts, most urgent first.",
        "en-GLOBAL": "Reported and hidden public posts, most urgent first.",
        "de-DE":
          "Gemeldete und ausgeblendete öffentliche Beiträge, Dringendes zuerst.",
        "pl-PL": "Zgłoszone i ukryte publiczne wpisy, najpilniejsze najpierw.",
        "fr-FR":
          "Publications publiques signalées ou masquées, les plus urgentes d’abord.",
        "it-IT": "Post pubblici segnalati o nascosti, prima i più urgenti.",
        "es-ES":
          "Publicaciones públicas denunciadas u ocultas, primero las más urgentes.",
        "sk-SK":
          "Nahlásené a skryté verejné príspevky, najnaliehavejšie navrchu.",
        "hi-IN": "रिपोर्ट किए और छिपाए गए पब्लिक पोस्ट, सबसे ज़रूरी पहले।",
        "pt-BR":
          "Posts públicos denunciados ou ocultos, com os mais urgentes no topo.",
        "id-ID":
          "Unggahan publik yang dilaporkan atau disembunyikan, dengan kasus paling mendesak di urutan teratas.",
      },
    },
  },
  subcategories: {
    forum: {
      icon: "message-circle",
      order: 0,
      adminPathPrefixes: ["vibe/agent/chat/public-feed"],
      label: {
        "en-US": "Forum",
        "de-DE": "Forum",
        "pl-PL": "Forum",
        "fr-FR": "Forum",
        "it-IT": "Forum",
        "es-ES": "Foro",
        "sk-SK": "Fórum",
        "hi-IN": "फ़ोरम",
        "pt-BR": "Fórum",
        "id-ID": "Forum",
        "en-GLOBAL": "Forum",
      },
    },
    searchVisibility: {
      icon: "search",
      order: 1,
      adminPathPrefixes: ["seo"],
      label: {
        "en-US": "Search indexing",
        "de-DE": "Suchmaschinenindexierung",
        "pl-PL": "Indeksowanie stron",
        "fr-FR": "Indexation",
        "it-IT": "Indicizzazione",
        "es-ES": "Indexación",
        "sk-SK": "Indexovanie stránok",
        "hi-IN": "सर्च इंडेक्सिंग",
        "pt-BR": "Indexação nos buscadores",
        "id-ID": "Pengindeksan di mesin pencari",
        "en-GLOBAL": "Search indexing",
      },
    },
  },
  defaultEntry: {
    [UserPermissionRole.ADMIN]: "forum-threads",
    [UserPermissionRole.CUSTOMER]: USER_ME_ALIAS,
    [UserPermissionRole.PUBLIC]: USER_ME_ALIAS,
  },
};
