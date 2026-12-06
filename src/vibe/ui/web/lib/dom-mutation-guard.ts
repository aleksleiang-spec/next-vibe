/**
 * DOM mutation guard for page translators and DOM-rewriting extensions.
 *
 * Google Translate (Chrome's built-in translator), Edge's translator,
 * Immersive Translate, Grammarly & co. wrap or replace text nodes that React
 * owns (Google wraps every text node in `<font style="vertical-align:
 * inherit">`). React still holds the ORIGINAL node, so its next commit calls
 * `parent.insertBefore(x, staleRef)` / `parent.removeChild(staleChild)` with a
 * node whose parent is no longer `parent` -> NotFoundError -> the whole route
 * falls into the error boundary (prod: /user/signup, /user/login,
 * /subscription/overview on Chrome 156).
 *
 * `translate="no"` is not an option - users WANT to translate the page. So we
 * make the two mutation primitives tolerant instead (the well-known patch from
 * facebook/react#11538), resolving to the closest correct DOM operation:
 *  - insertBefore: if the reference node was wrapped by a foreign element that
 *    is itself a child of `this`, insert before that wrapper (same visual
 *    position); otherwise append (node stays visible, order may drift).
 *  - removeChild: remove a verified translator replacement, or remove a
 *    re-parented child from its real parent.
 *
 * The guard counts verified repairs and reports uncertain repairs with
 * bounded node and translator evidence.
 *
 * Installed once, before hydration (src/instrumentation-client.ts for Next,
 * src/generated/app-tanstack/client.tsx for TanStack). The reporter is wired
 * by LoggerProvider; events before that are buffered.
 */

import { sanitizeTelemetryUrl } from "../../../core/utils/telemetry-url";

export interface DomEnvironmentHints {
  [key: string]: string | number | boolean | null;
  /** `<html lang>` right now - translators rewrite it to the target language */
  htmlLang: string | null;
  /** Google Translate / Chrome built-in translator marks <html> with these */
  translatedClass: boolean;
  /** Count of Google Translate `<font style="vertical-align: inherit">` wrappers */
  fontWrapperCount: number;
  /** Comma-separated list of detected translator / extension DOM markers */
  extensionMarkers: string;
  /** document.referrer without query/hash */
  referrer: string | null;
}

/** DOM markers left by translators and DOM-rewriting extensions. */
const EXTENSION_MARKERS: readonly (readonly [string, string])[] = [
  ["googleTranslateFrame", "iframe.goog-te-banner-frame, .skiptranslate"],
  ["msTranslator", "[_msttexthash], [_msthash]"],
  [
    "immersiveTranslate",
    "[data-immersive-translate-walked], immersive-translate, .immersive-translate-target-wrapper",
  ],
  ["deepl", "deepl-input-controller, [data-deepl-translated]"],
  ["yandexTranslate", "[data-yandex-translate], .yt-wrapper"],
  ["grammarly", "grammarly-desktop-integration, [data-gr-ext-installed]"],
  ["languageTool", "lt-toolbar, [data-lt-installed]"],
  ["darkReader", "[data-darkreader-mode], [data-darkreader-scheme]"],
  ["lastPass", "[data-lastpass-icon-root], [data-lastpass-root]"],
  ["bitwarden", "[data-bwautofill], bit-notification-bar"],
  ["nordpass", "nordpass-portal"],
];

function isTranslatorFont(node: Node | undefined): node is Element {
  return (
    node instanceof HTMLElement &&
    node.localName === "font" &&
    node.style.verticalAlign === "inherit"
  );
}

function isTextReplacementNode(node: Node | undefined): node is Node {
  return (
    isTranslatorFont(node) ||
    (node !== undefined && node.nodeType === Node.TEXT_NODE)
  );
}

const MAX_TEXT_REPLACEMENT_HOPS = 8;

interface TextReplacementObserver {
  findReplacement: (parent: Node, text: Node) => Node | null;
  observeShadowRoot: (root: ShadowRoot) => void;
}

/**
 * Translators can substitute a `<font>` wrapper (Chrome/Google Translate) or a
 * new `#text` node (Safari built-in translation) for a text node React still
 * owns. Keep the exact replacement and its original parent, including inside
 * open shadow roots (e.g. Next.js `<next-route-announcer>` hosting
 * `div#__next-route-announcer__`, prod `RjaFmP1lp2iRyfQV`). A node elsewhere
 * under the same parent does not establish a match.
 */
function observeTextReplacements(): TextReplacementObserver {
  const replacements = new WeakMap<Node, { parent: Node; replacement: Node }>();
  const pendingInsertions = new WeakMap<Node, MutationRecord>();
  const pendingRemovals = new WeakMap<Node, MutationRecord>();
  const observedRoots = new WeakSet<Node>();

  function observeSubtreeShadowRoots(root: ParentNode): void {
    if (root instanceof Element && root.shadowRoot) {
      observeShadowRoot(root.shadowRoot);
    }
    for (const element of root.querySelectorAll("*")) {
      if (element.shadowRoot) {
        observeShadowRoot(element.shadowRoot);
      }
    }
  }

  function observeShadowRoot(root: ShadowRoot): void {
    if (observedRoots.has(root)) {
      return;
    }
    observedRoots.add(root);
    observer.observe(root, { childList: true, subtree: true });
    observeSubtreeShadowRoots(root);
  }

  function recordReplacements(records: MutationRecord[]): void {
    for (const mutation of records) {
      const { target } = mutation;
      for (const added of mutation.addedNodes) {
        if (added instanceof Element) {
          observeSubtreeShadowRoots(added);
        }
      }
      const insertion = pendingInsertions.get(target);
      const removal = pendingRemovals.get(target);
      pendingInsertions.delete(target);
      pendingRemovals.delete(target);
      for (const removed of mutation.removedNodes) {
        replacements.delete(removed);
      }
      const text = mutation.removedNodes[0];
      const inserted = mutation.addedNodes[0];
      if (
        text?.nodeType === Node.TEXT_NODE &&
        mutation.removedNodes.length === 1
      ) {
        const earlier = insertion?.addedNodes[0];
        if (
          mutation.addedNodes.length === 1 &&
          isTextReplacementNode(inserted)
        ) {
          replacements.set(text, { parent: target, replacement: inserted });
        } else if (mutation.addedNodes.length === 0) {
          if (
            insertion &&
            isTextReplacementNode(earlier) &&
            ((insertion.nextSibling === text &&
              mutation.previousSibling === earlier) ||
              (insertion.previousSibling === text &&
                mutation.nextSibling === earlier))
          ) {
            replacements.set(text, { parent: target, replacement: earlier });
          } else {
            pendingRemovals.set(target, mutation);
          }
        }
      } else if (
        mutation.removedNodes.length === 0 &&
        mutation.addedNodes.length === 1 &&
        isTextReplacementNode(inserted)
      ) {
        const earlierText = removal?.removedNodes[0];
        if (
          removal &&
          earlierText &&
          removal.previousSibling === mutation.previousSibling &&
          removal.nextSibling === mutation.nextSibling
        ) {
          replacements.set(earlierText, {
            parent: target,
            replacement: inserted,
          });
        } else if (
          mutation.previousSibling?.nodeType === Node.TEXT_NODE ||
          mutation.nextSibling?.nodeType === Node.TEXT_NODE
        ) {
          // A translator can yield between inserting the replacement and
          // removing its text sibling. Keep the insertion's exact neighbors
          // until this parent changes, even if the observer has already run.
          pendingInsertions.set(target, mutation);
        }
      }
    }
  }

  const observer = new MutationObserver(recordReplacements);
  observedRoots.add(document);
  observer.observe(document, { childList: true, subtree: true });
  observeSubtreeShadowRoots(document);

  return {
    observeShadowRoot,
    findReplacement: (parent, text) => {
      if (text.nodeType !== Node.TEXT_NODE || text.parentNode !== null) {
        return null;
      }
      recordReplacements(observer.takeRecords());
      let current: Node = text;
      for (let hop = 0; hop < MAX_TEXT_REPLACEMENT_HOPS; hop += 1) {
        const entry = replacements.get(current);
        if (!entry || entry.parent !== parent) {
          return null;
        }
        if (entry.replacement.parentNode === parent) {
          return entry.replacement;
        }
        if (entry.replacement === current) {
          return null;
        }
        current = entry.replacement;
      }
      return null;
    },
  };
}

function getMutationTargetMarkers(target: Node): string {
  const element = target instanceof Element ? target : target.parentElement;
  if (!element) {
    return "";
  }
  const markers = EXTENSION_MARKERS.filter(([, selector]) =>
    element.closest(selector),
  ).map(([name]) => name);
  if (element.closest('font[style*="vertical-align"]')) {
    markers.push("fontWrappers");
  }
  return markers.join(",");
}

function safeCount(selector: string): number {
  try {
    return document.querySelectorAll(selector).length;
  } catch {
    return 0;
  }
}

/**
 * Snapshot of translator / extension evidence in the current document.
 * Safe to call anywhere on the client; returns empty hints without a DOM.
 */
export function getDomEnvironmentHints(): DomEnvironmentHints {
  if (typeof document === "undefined") {
    return {
      htmlLang: null,
      translatedClass: false,
      fontWrapperCount: 0,
      extensionMarkers: "",
      referrer: null,
    };
  }
  const html = document.documentElement;
  const markers = EXTENSION_MARKERS.filter(
    ([, selector]) => safeCount(selector) > 0,
  ).map(([name]) => name);
  // Google Translate always wraps text in <font style="vertical-align: inherit;">
  const fontWrapperCount = safeCount('font[style*="vertical-align"]');
  if (fontWrapperCount > 0) {
    markers.push("fontWrappers");
  }
  return {
    htmlLang: html.getAttribute("lang"),
    translatedClass:
      html.classList.contains("translated-ltr") ||
      html.classList.contains("translated-rtl"),
    fontWrapperCount,
    extensionMarkers: markers.join(","),
    referrer: sanitizeTelemetryUrl(document.referrer),
  };
}

export interface DomGuardEvent {
  [key: string]: string | number | boolean | null;
  operation: "insertBefore" | "removeChild";
  resolution:
    | NonNullable<InsertPlan<Node>["resolution"]>
    | NonNullable<RemovePlan<Node>["resolution"]>;
  parentNode: string;
  targetNode: string;
  targetActualParent: string | null;
  appendAnchorEvidence: string | null;
  targetExtensionMarkers: string | null;
  /** Bounded local structure at mutation time, before the guard changes it. */
  domGuardStructure: string;
  /** 1-based count of guard hits on this page load (summary: total so far) */
  occurrence: number;
  path: string;
  /** Summary of the hits after the first one on this page load */
  summary: boolean;
  outcomeCount: number;
  uncertainCount: number;
  /** Summary only: "operation:resolution=count" list */
  operations: string | null;
  /** Summary only: tags of the expected parent, target, and actual parent. */
  mutationSamples: string | null;
}

export type DomGuardReporter = (
  event: DomGuardEvent,
  hints: DomEnvironmentHints,
) => void;

/**
 * One translation pass fires dozens of hits, each naming a different text
 * node (prod: 30 rows from 3 page loads). The FIRST hit per page load is
 * reported with full context; later hits are counted and sent once as a
 * summary SUMMARY_DELAY_MS after the first.
 */
const MAX_BUFFERED = 1;
const SUMMARY_DELAY_MS = 30_000;
const SUMMARY_SAMPLE_LIMIT = 5;

let installed = false;
let occurrences = 0;
let summaryArmed = false;
let summaryPath: string | undefined;
let firstSummaryMutation:
  | Pick<DomGuardEvent, "operation" | "resolution">
  | undefined;
let confirmedInSummary = 0;
let uncertainInSummary = 0;
const laterOperations = new Map<string, number>();
const laterSamples: string[] = [];
const laterMutationSamples: string[] = [];
const laterTargetMarkers = new Set<string>();
const laterAppendEvidence = new Set<string>();
const laterVerifiedStructures = new Set<string>();
const laterUnverifiedStructures = new Set<string>();
let reporter: DomGuardReporter | null = null;
const buffered: DomGuardEvent[] = [];

function describeNode(node: Node | null): string {
  if (!node) {
    return "null";
  }
  if (node.nodeType === Node.TEXT_NODE) {
    return "#text";
  }
  if (node instanceof Element) {
    const id = node.id ? `#${node.id}` : "";
    const cls =
      typeof node.className === "string" && node.className
        ? `.${node.className.trim().split(/\s+/).slice(0, 3).join(".")}`
        : "";
    return `${node.nodeName.toLowerCase()}${id}${cls}`.slice(0, 120);
  }
  return node.nodeName;
}

export function describeAppendAnchor(
  parent: {
    readonly childNodes: { readonly length: number };
    querySelector?(selector: string): { readonly nodeName: string } | null;
  },
  referenceMoved: boolean,
): string {
  const location = referenceMoved ? "moved-reference" : "detached-reference";
  const count = parent.childNodes.length;
  if (count === 0) {
    return `${location}/empty-parent`;
  }
  const wrapper = parent.querySelector?.(
    ':scope > font[style*="vertical-align"]',
  );
  const children = count === 1 ? "one-child" : "multiple-children";
  return `${location}/${children}/${wrapper ? "direct-font-wrapper" : "no-direct-font-wrapper"}`;
}

/** Local evidence stays useful when the original node has lost all ancestors. */
function mutationStructure(parent: Node, target: Node): string {
  const children = parent.childNodes.length;
  const wrappers: string[] = [];
  if (parent instanceof Element) {
    for (const child of parent.children) {
      const wrapper = child.matches('font[style*="vertical-align"]')
        ? "fontWrappers"
        : EXTENSION_MARKERS.find(([, selector]) =>
            child.matches(selector),
          )?.[0];
      if (wrapper) {
        wrappers.push(wrapper);
        if (wrappers.length === 2) {
          break;
        }
      }
    }
  }
  const targetLocation = target.isConnected
    ? "connected-target"
    : target.parentNode
      ? "detached-tree"
      : "parentless-target";
  return [
    parent.isConnected ? "connected-parent" : "detached-parent",
    target.nodeType === Node.TEXT_NODE ? "text" : "non-text",
    targetLocation,
    children === 0 ? "no-children" : children === 1 ? "one-child" : "siblings",
    wrappers.length === 0
      ? "no-direct-wrapper"
      : wrappers.length === 1
        ? "one-direct-wrapper"
        : "multiple-direct-wrappers",
    wrappers.join("+"),
  ].join("/");
}

function beforeRepair(
  operation: DomGuardEvent["operation"],
  resolution: DomGuardEvent["resolution"],
  parent: Node,
  target: Node,
): () => void {
  // Capture the original tree before touching it. Only a native operation
  // that returned can count as a repair.
  const appendAnchorEvidence =
    resolution === "appended" ||
    resolution === "insertedBeforePossibleReplacement"
      ? describeAppendAnchor(parent, target.parentNode !== null)
      : null;
  const path = sanitizeTelemetryUrl(window.location.pathname) ?? "/";
  const parentNode = describeNode(parent);
  const targetNode = describeNode(target);
  const targetActualParent = target.parentNode
    ? describeNode(target.parentNode)
    : null;
  const targetExtensionMarkers = getMutationTargetMarkers(target);
  const structure = mutationStructure(parent, target);
  const mutation = `${parent.nodeName} > ${target.nodeName} > ${target.parentNode?.nodeName ?? "detached"} @ ${path}`;
  // Fallbacks leave either the reference position or the replacement unknown.
  const confirmed =
    resolution !== "appended" &&
    resolution !== "insertedBeforePossibleReplacement" &&
    resolution !== "alreadyDetached";

  return (): void => {
    occurrences += 1;
    if (occurrences > 1) {
      summaryPath ??= path;
      firstSummaryMutation ??= { operation, resolution };
      if (confirmed) {
        confirmedInSummary += 1;
      } else {
        uncertainInSummary += 1;
      }
      if (appendAnchorEvidence) {
        laterAppendEvidence.add(appendAnchorEvidence);
      }
      const kind = `${operation}:${resolution}`;
      laterOperations.set(kind, (laterOperations.get(kind) ?? 0) + 1);
      const structures = confirmed
        ? laterVerifiedStructures
        : laterUnverifiedStructures;
      if (structures.size < SUMMARY_SAMPLE_LIMIT) {
        structures.add(`${kind}/${structure}`);
      }
      if (laterSamples.length < SUMMARY_SAMPLE_LIMIT) {
        laterSamples.push(targetNode);
        laterMutationSamples.push(`${kind}: ${mutation}`);
        if (targetExtensionMarkers) {
          for (const marker of targetExtensionMarkers.split(",")) {
            laterTargetMarkers.add(marker);
          }
        }
      }
      armSummary();
      return;
    }
    const event: DomGuardEvent = {
      operation,
      resolution,
      parentNode,
      targetNode,
      targetActualParent,
      appendAnchorEvidence,
      targetExtensionMarkers,
      domGuardStructure: structure,
      occurrence: occurrences,
      path,
      summary: false,
      outcomeCount: confirmed ? 1 : 0,
      uncertainCount: confirmed ? 0 : 1,
      operations: null,
      mutationSamples: null,
    };
    if (reporter) {
      reporter(event, getDomEnvironmentHints());
      return;
    }
    // oxlint-disable-next-line no-console -- the client logger is not mounted yet
    console.warn("[dom-guard] foreign DOM mutation handled", event);
    if (buffered.length < MAX_BUFFERED) {
      buffered.push(event);
    }
  };
}

/** Send one summary of the hits after the first on this page load. */
function armSummary(): void {
  if (summaryArmed) {
    return;
  }
  summaryArmed = true;
  setTimeout(() => {
    summaryArmed = false;
    if (!firstSummaryMutation) {
      return;
    }
    const event: DomGuardEvent = {
      ...firstSummaryMutation,
      parentNode: "summary",
      targetNode: laterSamples.join(" | ").slice(0, 300),
      targetActualParent: null,
      appendAnchorEvidence:
        [...laterAppendEvidence].toSorted().join(",") || null,
      targetExtensionMarkers: [...laterTargetMarkers].join(","),
      // A warning needs the evidence for the unverified operations even
      // when the page first filled the sample with successful repairs.
      domGuardStructure: [
        ...laterUnverifiedStructures,
        ...laterVerifiedStructures,
      ]
        .slice(0, SUMMARY_SAMPLE_LIMIT)
        .join(","),
      occurrence: occurrences,
      path: summaryPath ?? "/",
      summary: true,
      outcomeCount: confirmedInSummary,
      uncertainCount: uncertainInSummary,
      operations: [...laterOperations.entries()]
        .map(([kind, count]) => `${kind}=${count}`)
        .join(", "),
      mutationSamples: laterMutationSamples.join(" | ").slice(0, 450),
    };
    laterOperations.clear();
    confirmedInSummary = 0;
    uncertainInSummary = 0;
    summaryPath = undefined;
    firstSummaryMutation = undefined;
    laterSamples.length = 0;
    laterMutationSamples.length = 0;
    laterTargetMarkers.clear();
    laterAppendEvidence.clear();
    laterVerifiedStructures.clear();
    laterUnverifiedStructures.clear();
    if (reporter) {
      reporter(event, getDomEnvironmentHints());
      return;
    }
    if (buffered.length < MAX_BUFFERED + 1) {
      buffered.push(event);
    }
  }, SUMMARY_DELAY_MS);
}

/** Minimal tree shape the planners need - `Node` satisfies it. */
export interface GuardTreeNode<N> {
  readonly parentNode: N | null;
}

/** Closest ancestor of `node` (or `node` itself) whose parent is `parent`. */
function findChildOf<N extends GuardTreeNode<N>>(parent: N, node: N): N | null {
  let current: N | null = node;
  while (current && current.parentNode !== parent) {
    current = current.parentNode;
  }
  return current;
}

export interface InsertPlan<N> {
  /** null = the reference node is a real child, run the native call as-is */
  resolution:
    | "insertedBeforeWrapper"
    | "insertedBeforeReplacement"
    | "insertedBeforePossibleReplacement"
    | "appended"
    | null;
  reference: N | null;
}

/** Decide where `parent.insertBefore(x, reference)` should really insert. */
export function planInsertBefore<N extends GuardTreeNode<N>>(
  parent: N,
  reference: N | null,
  detachedReplacement: NoInfer<N> | null = null,
  possibleReplacement: NoInfer<N> | null = null,
): InsertPlan<N> {
  if (!reference || reference.parentNode === parent) {
    return { resolution: null, reference };
  }
  const wrapper = findChildOf(parent, reference);
  if (wrapper) {
    return { resolution: "insertedBeforeWrapper", reference: wrapper };
  }
  if (
    reference.parentNode === null &&
    detachedReplacement?.parentNode === parent
  ) {
    return {
      resolution: "insertedBeforeReplacement",
      reference: detachedReplacement,
    };
  }
  if (
    reference.parentNode === null &&
    possibleReplacement?.parentNode === parent
  ) {
    return {
      resolution: "insertedBeforePossibleReplacement",
      reference: possibleReplacement,
    };
  }
  return { resolution: "appended", reference: null };
}

export interface RemovePlan<N> {
  /** null = the child is a real child, run the native call as-is */
  resolution:
    | "removedFromWrapper"
    | "removedFromForeignParent"
    | "removedReplacement"
    | "alreadyDetached"
    | null;
  /** Node to call the native removeChild on; null = nothing to remove */
  removeFrom: N | null;
  replacement?: N;
}

/** Decide which parent `parent.removeChild(child)` should really remove from. */
export function planRemoveChild<N extends GuardTreeNode<N>>(
  parent: N,
  child: N,
  detachedReplacement: NoInfer<N> | null = null,
): RemovePlan<N> {
  const realParent = child.parentNode;
  if (realParent === parent) {
    return { resolution: null, removeFrom: parent };
  }
  if (!realParent) {
    if (detachedReplacement?.parentNode === parent) {
      return {
        resolution: "removedReplacement",
        removeFrom: parent,
        replacement: detachedReplacement,
      };
    }
    return { resolution: "alreadyDetached", removeFrom: null };
  }
  // Re-parented (wrapped inside `parent`, or moved elsewhere): React wants the
  // node gone, so remove it from wherever it actually lives.
  return {
    resolution: findChildOf(parent, realParent)
      ? "removedFromWrapper"
      : "removedFromForeignParent",
    removeFrom: realParent,
  };
}

/**
 * Wire the reporter (LoggerProvider). Flushes events buffered before the
 * logger existed. Returns an unregister function.
 */
export function setDomGuardReporter(next: DomGuardReporter): () => void {
  reporter = next;
  if (buffered.length > 0) {
    const hints = getDomEnvironmentHints();
    for (const event of buffered.splice(0)) {
      next(event, hints);
    }
  }
  return (): void => {
    if (reporter === next) {
      reporter = null;
    }
  };
}

export function installDomMutationGuard(): void {
  if (installed || typeof Node === "undefined") {
    return;
  }
  installed = true;

  const originalInsertBefore = Node.prototype.insertBefore;
  const originalRemoveChild = Node.prototype.removeChild;
  const textObserver =
    typeof MutationObserver === "undefined" ? null : observeTextReplacements();

  if (
    textObserver &&
    typeof Element !== "undefined" &&
    typeof Element.prototype.attachShadow === "function"
  ) {
    const originalAttachShadow = Element.prototype.attachShadow;
    Element.prototype.attachShadow = function attachShadow(
      this: Element,
      init: ShadowRootInit,
    ): ShadowRoot {
      const shadow = originalAttachShadow.call(this, init);
      if (init.mode === "open") {
        textObserver.observeShadowRoot(shadow);
      }
      return shadow;
    };
  }

  Node.prototype.insertBefore = function insertBefore<T extends Node>(
    this: Node,
    node: T,
    child: Node | null,
  ): T {
    const replacement = child
      ? textObserver?.findReplacement(this, child)
      : null;
    const possibleReplacement =
      !replacement &&
      child?.nodeType === Node.TEXT_NODE &&
      child.parentNode === null &&
      this instanceof Element &&
      this.childNodes.length === 1
        ? this.querySelector(':scope > font[style*="vertical-align"]')
        : null;
    const plan = planInsertBefore<Node>(
      this,
      child,
      replacement,
      possibleReplacement,
    );
    const report =
      plan.resolution && child
        ? beforeRepair("insertBefore", plan.resolution, this, child)
        : undefined;
    originalInsertBefore.call(this, node, plan.reference);
    report?.();
    return node;
  };

  Node.prototype.removeChild = function removeChild<T extends Node>(
    this: Node,
    child: T,
  ): T {
    const plan = planRemoveChild<Node>(
      this,
      child,
      textObserver?.findReplacement(this, child),
    );
    const report = plan.resolution
      ? beforeRepair("removeChild", plan.resolution, this, child)
      : undefined;
    if (plan.removeFrom) {
      originalRemoveChild.call(plan.removeFrom, plan.replacement ?? child);
    }
    report?.();
    return child;
  };
}
