/**
 * Directory badges shown in the story footer ("Featured on").
 *
 * Several directories list us for free only while their badge or a crawlable
 * link to them stays on the site. Keep each entry's href, rel and image
 * exactly as the directory's official snippet asks; removing one can get the
 * listing dropped.
 */

interface FeaturedOnBase {
  /** Stable key */
  slug: string;
  /** Directory name, used as link title (and label for text links) */
  name: string;
  /** Exact link target from the directory's snippet */
  href: string;
  /** rel the directory requires; most free tiers want a followed link */
  rel: string;
}

interface FeaturedOnImageBadge extends FeaturedOnBase {
  kind: "image";
  /** Hotlinked badge image (light theme, or the only variant) */
  img: string;
  /** Optional dark-theme variant */
  imgDark?: string;
  alt: string;
  /** Skip the dimmed idle opacity (a directory's verifier treats it as hidden) */
  fullOpacity?: boolean;
  /** Small text link under the badge that the directory's snippet requires */
  companion?: { name: string; href: string; rel: string };
  /** Intrinsic size, used for the aspect ratio so the row never shifts */
  width: number;
  height: number;
}

interface FeaturedOnTextLink extends FeaturedOnBase {
  kind: "text";
}

export type FeaturedOnBadge = FeaturedOnImageBadge | FeaturedOnTextLink;

/**
 * Images are self-hosted under /public/badges (copies of each directory's
 * official badge), so visitors never load third-party images from our footer.
 * The directories' checkers look for the link to them, which stays exact.
 * Researched 2026-11-17 and 2026-12-03 (snippets and rules per directory:
 * scratchpad/outreach/badge-directories-1203/REPORT.md). Not added (yet):
 * badges whose href is our listing page, which only exists after submit or
 * approval (TheSaaSDir, Another Directory, EffectHub, neeed, Roozna, Turbo0,
 * toolfame, SaaS.fyi, microsaas.directory), directories that explicitly
 * reject AI companion or NSFW chatbot products (IndexOf.AI, AI Launch Space,
 * AITrustList, DokeyAI, devpages.io), DokeyAI also links a third party,
 * Startup Fast (wants a 150x44 image on every page), Vantaige (rejects
 * uncensored tools).
 */
export const FEATURED_ON_BADGES: readonly FeaturedOnBadge[] = [
  // Already listed
  {
    kind: "image",
    slug: "aitoolscapital",
    name: "AI Tools Capital",
    href: "https://aitoolscapital.com/tools/unbottled-ai?utm_source=badge&utm_medium=referral&utm_campaign=featured_badge",
    rel: "noopener",
    img: "/images/badges/aitoolscapital-light.svg",
    imgDark: "/images/badges/aitoolscapital-dark.svg",
    alt: "Featured on AI Tools Capital",
    width: 260,
    height: 60,
  },
  {
    kind: "text",
    slug: "kisyndikat",
    name: "KI-Syndikat",
    href: "https://www.ki-syndikat.de/",
    rel: "noopener",
  },
  {
    kind: "text",
    slug: "alleki",
    name: "alleKI",
    href: "https://alleki.de/ki-tool/unbottled-ai/",
    rel: "noopener",
  },
  // Free listing requires the badge or a followed link
  {
    kind: "image",
    slug: "opensourcealternatives",
    name: "Open Source Alternatives",
    href: "https://www.opensourcealternatives.to",
    rel: "noopener",
    img: "/images/badges/opensourcealternatives.svg",
    alt: "As seen on Open Source Alternatives",
    width: 378,
    height: 28,
  },
  {
    kind: "image",
    slug: "dang",
    name: "DANG!",
    href: "https://dang.ai",
    rel: "noopener",
    img: "/images/badges/dang-light.png",
    imgDark: "/images/badges/dang-dark.png",
    alt: "Verified on DANG!",
    width: 550,
    height: 198,
  },
  {
    kind: "image",
    slug: "postmake",
    name: "Postmake",
    href: "https://postmake.io/submit",
    rel: "noopener",
    img: "/images/badges/postmake-light.png",
    imgDark: "/images/badges/postmake-dark.png",
    alt: "Featured on the Postmake directory",
    width: 606,
    height: 192,
  },
  {
    // Text link: their SVG badge depends on a web font, so in an <img> the
    // label overlaps the star. A plain followed link is accepted.
    kind: "text",
    slug: "101aitools",
    name: "101 AI Tools",
    href: "https://101aitools.com",
    rel: "noopener",
  },
  {
    kind: "image",
    slug: "bestekitools",
    name: "Beste KI Tools",
    href: "https://bestekitools.com",
    rel: "noopener",
    img: "/images/badges/bestekitools-light.svg",
    imgDark: "/images/badges/bestekitools-dark.svg",
    alt: "Vorgestellt auf Beste KI Tools",
    width: 239,
    height: 64,
  },
  {
    kind: "image",
    slug: "toolpilot",
    name: "ToolPilot",
    href: "https://www.toolpilot.ai",
    rel: "noopener",
    img: "/images/badges/toolpilot-light.png",
    imgDark: "/images/badges/toolpilot-dark.png",
    alt: "Featured on ToolPilot",
    width: 300,
    height: 66,
  },
  {
    kind: "image",
    slug: "whatsthebigdata",
    name: "What's the Big Data",
    href: "https://whatsthebigdata.com/ai-tools/",
    rel: "noopener",
    img: "/images/badges/whatsthebigdata.jpg",
    alt: "Whatsthebigdata AI Tools Directory",
    width: 1024,
    height: 331,
  },
  {
    // Free launch (scheduled week of 2027-03-08) publishes only while this
    // badge link is on the site; their checker fetches https://unbottled.ai.
    kind: "image",
    slug: "scrolllaunch",
    name: "ScrollLaunch",
    href: "https://www.scrolllaunch.com/products/unbottled-ai?ref=badge",
    rel: "noopener",
    img: "/images/badges/scrolllaunch-light.svg",
    imgDark: "/images/badges/scrolllaunch-dark.svg",
    alt: "unbottled.ai - Featured on ScrollLaunch",
    width: 220,
    height: 48,
  },
  {
    // Free listing (submitted 2026-11-26) stays pending until their checker
    // finds this badge link on https://unbottled.ai. Snippet from the AAD
    // dashboard ("Free listing badge").
    kind: "image",
    slug: "aiagentsdirectory",
    name: "AI Agents Directory",
    href: "https://aiagentsdirectory.com",
    rel: "noopener",
    img: "/images/badges/aiagentsdirectory.svg",
    alt: "Featured on AI Agents Directory",
    width: 200,
    height: 50,
  },
  {
    // Free listing (accepted by James 2026-11-27) is verified on
    // https://agenthunter.io/submit by a followed link to agenthunter.io on
    // this site. Href is their official embed link (utm campaign = our name).
    kind: "text",
    slug: "agenthunter",
    name: "AgentHunter",
    href: "https://www.agenthunter.io?utm_source=badge&utm_medium=embed&utm_campaign=unbottled-ai",
    rel: "noopener",
  },
  {
    kind: "text",
    slug: "aitooltrek",
    name: "AI Tool Trek",
    href: "https://aitooltrek.com",
    rel: "noopener",
  },
  {
    kind: "text",
    slug: "t0ai",
    name: "T0AI",
    href: "https://t0ai.com",
    rel: "noopener",
  },
  {
    // launched.tools free listing: their embed is an inline-styled link; a plain
    // link to the listing page is what the badge verifier looks for.
    kind: "text",
    slug: "launchedtools",
    name: "launched.tools",
    href: "https://launched.tools/tools/unbottled-ai",
    rel: "noopener",
  },
  {
    // DevToolLab free listing (submitted 2026-11-28): their verifier flagged
    // the text link as "hidden" (our badge links are rendered at 75% opacity),
    // so this one is their official image badge at full opacity.
    kind: "image",
    slug: "devtoollab",
    name: "DevToolLab",
    href: "https://devtoollab.com/ai-tools",
    rel: "noopener",
    img: "/images/badges/devtoollab.svg",
    alt: "Featured on DevToolLab",
    width: 180,
    height: 56,
    fullOpacity: true,
  },
  {
    // Companaya independent review (live 2026-11-26): requests a followed
    // "Trusted Review Partner" backlink on our site; no official image badge.
    kind: "text",
    slug: "companaya",
    name: "Companaya",
    href: "https://companaya.com/companion/unbottled-ai-review/",
    rel: "noopener",
  },
  // Free listings that require their badge or a followed link (2026-12-03).
  // Href, rel and image follow each directory's official snippet.
  {
    kind: "image",
    slug: "aiwizard",
    name: "aiwizard AI tools directory",
    href: "https://www.aiwizard.ai/",
    rel: "noopener",
    img: "/images/badges/aiwizard-light.svg",
    imgDark: "/images/badges/aiwizard-dark.svg",
    alt: "Featured on aiwizard, the AI tools directory",
    width: 250,
    height: 54,
  },
  {
    kind: "image",
    slug: "nicklaunches",
    name: "Nick Launches",
    href: "https://nicklaunches.com/",
    rel: "noopener",
    img: "/images/badges/nicklaunches-light.png",
    imgDark: "/images/badges/nicklaunches-dark.png",
    alt: "Featured on Nick Launches",
    width: 480,
    height: 112,
  },
  {
    // Their snippet sets rel="dofollow" (not a real rel value, kept as given
    // in case their scanner matches it). Light variant only.
    kind: "image",
    slug: "sumodir",
    name: "SumoDir",
    href: "https://sumodir.com",
    rel: "dofollow",
    img: "/images/badges/sumodir.png",
    alt: "Featured on SumoDir",
    width: 834,
    height: 226,
  },
  {
    kind: "image",
    slug: "dododirectory",
    name: "DodoDirectory",
    href: "https://dododirectory.com",
    rel: "noopener",
    img: "/images/badges/dododirectory-light.png",
    imgDark: "/images/badges/dododirectory-dark.png",
    alt: "Featured on DodoDirectory",
    width: 834,
    height: 226,
  },
  {
    kind: "image",
    slug: "deeplaunch",
    name: "DeepLaunch.io",
    href: "https://deeplaunch.io",
    rel: "noopener",
    img: "/images/badges/deeplaunch-light.svg",
    imgDark: "/images/badges/deeplaunch-dark.svg",
    alt: "Featured on DeepLaunch.io",
    width: 153,
    height: 44,
  },
  {
    kind: "image",
    slug: "superlaunch",
    name: "Super Launch",
    href: "https://super-launch.app",
    rel: "noopener",
    img: "/images/badges/superlaunch-light.svg",
    imgDark: "/images/badges/superlaunch-dark.svg",
    alt: "Featured on Super Launch",
    width: 153,
    height: 44,
  },
  {
    kind: "image",
    slug: "dofollowtools",
    name: "Dofollow.Tools",
    href: "https://dofollow.tools",
    rel: "noopener",
    img: "/images/badges/dofollowtools-light.svg",
    imgDark: "/images/badges/dofollowtools-dark.svg",
    alt: "Featured on Dofollow.Tools",
    width: 153,
    height: 44,
  },
  {
    kind: "image",
    slug: "bestsky",
    name: "BestskyTools",
    href: "https://bestsky.tools/?utm_source=badge",
    rel: "noopener",
    img: "/images/badges/bestsky-light.svg",
    imgDark: "/images/badges/bestsky-dark.svg",
    alt: "Featured on BestskyTools",
    width: 130,
    height: 42,
  },
  {
    kind: "image",
    slug: "bestai",
    name: "Best-AI.org",
    href: "https://best-ai.org",
    rel: "noopener",
    img: "/images/badges/bestai-light.png",
    imgDark: "/images/badges/bestai-dark.png",
    alt: "Listed on Best-AI.org",
    width: 400,
    height: 96,
  },
  {
    // Fazier builds the href from our hostname (launch page).
    kind: "image",
    slug: "fazier",
    name: "Fazier",
    href: "https://fazier.com/launches/unbottled.ai",
    rel: "noopener",
    img: "/images/badges/fazier-light.svg",
    imgDark: "/images/badges/fazier-dark.svg",
    alt: "Fazier badge",
    width: 182,
    height: 43,
  },
  {
    // tools.cafe: light.svg is the cream chip, dark.svg the dark chip; each
    // matches the page theme of the same name.
    kind: "image",
    slug: "toolscafe",
    name: "tools.cafe",
    href: "https://tools.cafe",
    rel: "noopener noreferrer",
    img: "/images/badges/toolscafe-light.svg",
    imgDark: "/images/badges/toolscafe-dark.svg",
    alt: "Listed on tools.cafe",
    width: 256,
    height: 80,
  },
  {
    // Les IA accepts a nofollow badge; their snippet ships with it.
    kind: "image",
    slug: "lesia",
    name: "Les IA",
    href: "https://www.les-ia.fr",
    rel: "noopener noreferrer nofollow",
    img: "/images/badges/lesia-light.svg",
    imgDark: "/images/badges/lesia-dark.svg",
    alt: "Découvrez Les IA",
    width: 160,
    height: 48,
  },
  {
    // Launch Llama free badge (listing live 2026-12-03, nofollow until the
    // badge is on the site): links our listing, plus the small "Launch MCP"
    // companion link their snippet puts under the image. Image is their
    // "dark" variant (colored, transparent corners), downscaled to 300x80.
    kind: "image",
    slug: "launchllama",
    name: "Launch Llama Tools",
    href: "https://tools.launchllama.co/products/unbottled-ai",
    rel: "noopener noreferrer",
    img: "/images/badges/launchllama.png",
    alt: "Launch Llama Tools",
    width: 300,
    height: 80,
    companion: {
      name: "Launch MCP",
      href: "https://launchmcp.co/?utm_source=badge&utm_medium=referral",
      rel: "noopener noreferrer",
    },
  },
  {
    kind: "text",
    slug: "aixlist",
    name: "AIXList",
    href: "https://aixlist.com/",
    rel: "noopener",
  },
  {
    kind: "text",
    slug: "aitoolzdir",
    name: "AI Toolz Dir",
    href: "https://www.aitoolzdir.com",
    rel: "noopener",
  },
  {
    // Twelve Tools allows a plain link instead of their badge.
    kind: "text",
    slug: "twelvetools",
    name: "Twelve Tools",
    href: "https://twelve.tools",
    rel: "noopener",
  },
  {
    kind: "text",
    slug: "unodirectory",
    name: "uno directory",
    href: "https://uno.directory",
    rel: "noopener",
  },
  {
    // DevHub free launch needs this badge verified. Their snippet uses
    // target=_blank with noopener noreferrer.
    kind: "image",
    slug: "devhub",
    name: "DevHub",
    href: "https://devhub.best/projects/unbottled-ai?utm_source=badge",
    rel: "noopener noreferrer",
    img: "/images/badges/devhub.svg",
    alt: "Featured on DevHub",
    width: 150,
    height: 44,
  },
  {
    // FeaturedLane "Check badge and publish" fetches https://unbottled.ai.
    kind: "image",
    slug: "featuredlane",
    name: "FeaturedLane",
    href: "https://www.featuredlane.com/tool/unbottled-uncensored-ai-chat-128-models?ref=badge",
    rel: "noopener",
    img: "/images/badges/featuredlane.svg",
    alt: "FeaturedLane",
    width: 220,
    height: 54,
  },
  {
    // IndieLaunch free listing needs the badge verified on the homepage.
    kind: "image",
    slug: "indielaunch",
    name: "IndieLaunch",
    href: "https://indielaunch.dev/?ref=badge",
    rel: "noopener",
    img: "/images/badges/indielaunch.svg",
    alt: "Featured on IndieLaunch",
    width: 200,
    height: 54,
  },
  {
    // Spot Startups priority tier (free, dofollow) verifies this badge link.
    // Their snippet uses target=_blank and a light SVG (167x44 intrinsic).
    kind: "image",
    slug: "spotstartups",
    name: "Spot Startups",
    href: "https://spotstartups.com",
    rel: "noopener",
    img: "/images/badges/spotstartups.svg",
    alt: "Featured on Spot Startups - A Free Product Hunt Alternative",
    width: 167,
    height: 44,
  },
  {
    // Free DodoLaunch listing: the badge link makes it dofollow (12-04).
    kind: "image",
    slug: "dodolaunch",
    name: "DodoLaunch",
    href: "https://dodolaunch.com/p/unbottled-ai?ref=badge",
    rel: "noopener",
    img: "/images/badges/dodolaunch.svg",
    alt: "unbottled.ai on DodoLaunch",
    width: 200,
    height: 54,
  },
  {
    // Free Supaaah listing: homepage badge moves ahead of non-badge queue
    // and adds +2/day ranking score toward weekly top-3 dofollow (12-05).
    kind: "image",
    slug: "supaaah",
    name: "Supaaah",
    href: "https://supaaah.com/products/unbottled-ai",
    rel: "noopener",
    img: "/images/badges/supaaah.svg",
    alt: "unbottled.ai on Supaaah",
    width: 220,
    height: 56,
  },
  {
    kind: "text",
    slug: "toolsify",
    name: "Toolsify AI Tools Directory",
    href: "https://toolsify.ai/",
    rel: "noopener",
  },
  {
    kind: "text",
    slug: "aiguideshub",
    name: "AI Guides Hub",
    href: "https://aiguideshub.com/",
    rel: "noopener",
  },
  // dir1206: free listings that go live once this dofollow badge is on the site
  {
    kind: "image",
    slug: "theaitoolsdir",
    name: "TheAIToolsDir",
    href: "https://theaitoolsdir.com/product/unbottledai?ref=badge",
    rel: "dofollow",
    img: "/images/badges/theaitoolsdir.svg",
    alt: "Featured on TheAIToolsDir",
    width: 182,
    height: 46,
  },
  {
    kind: "image",
    slug: "indielineup",
    name: "IndieLineup",
    href: "https://indielineup.com/product/unbottledai/",
    rel: "dofollow",
    img: "/images/badges/indielineup.svg",
    alt: "Featured on IndieLineup",
    width: 182,
    height: 46,
  },
  {
    kind: "image",
    slug: "saaslineup",
    name: "SaaSLineup",
    href: "https://saaslineup.com/product/unbottledai/",
    rel: "dofollow",
    img: "/images/badges/saaslineup.svg",
    alt: "Featured on SaaSLineup",
    width: 182,
    height: 46,
  },
  {
    kind: "image",
    slug: "thedevtoolsdir",
    name: "TheDevToolsDir",
    href: "https://thedevtoolsdir.com/product/unbottledai/",
    rel: "dofollow",
    img: "/images/badges/thedevtoolsdir.svg",
    alt: "Featured on TheDevToolsDir",
    width: 182,
    height: 46,
  },
  {
    kind: "image",
    slug: "thedevtoolsindex",
    name: "TheDevToolsIndex",
    href: "https://thedevtoolsindex.com/product/unbottledai/",
    rel: "dofollow",
    img: "/images/badges/thedevtoolsindex.svg",
    alt: "Featured on TheDevToolsIndex",
    width: 182,
    height: 46,
  },
  {
    kind: "image",
    slug: "thedevtoolslist",
    name: "TheDevToolsList",
    href: "https://thedevtoolslist.com/product/unbottledai/",
    rel: "dofollow",
    img: "/images/badges/thedevtoolslist.svg",
    alt: "Featured on TheDevToolsList",
    width: 182,
    height: 46,
  },
  {
    kind: "image",
    slug: "themicrosaasdir",
    name: "TheMicroSaaSDir",
    href: "https://themicrosaasdir.com/product/unbottledai/",
    rel: "dofollow",
    img: "/images/badges/themicrosaasdir.svg",
    alt: "Featured on TheMicroSaaSDir",
    width: 182,
    height: 46,
  },
  // dir1206: Chatbots.org wants a public link to chatbots.org before it lists us
  {
    kind: "text",
    slug: "chatbotsorg",
    name: "Chatbots.org",
    href: "https://chatbots.org",
    rel: "noopener",
  },
];
