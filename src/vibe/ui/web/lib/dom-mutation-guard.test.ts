/// <reference path="../../../unified-ui/hooks/jsdom.d.ts" />

import { describe, expect, it, jest } from "bun:test";
import { JSDOM } from "jsdom";

import {
  describeAppendAnchor,
  type DomGuardEvent,
  getDomEnvironmentHints,
  installDomMutationGuard,
  planInsertBefore,
  planRemoveChild,
  setDomGuardReporter,
} from "./dom-mutation-guard";

/** Minimal tree node - the planners only walk `parentNode`. */
interface FakeNode {
  name: string;
  parentNode: FakeNode | null;
}

function node(name: string, parentNode: FakeNode | null = null): FakeNode {
  return { name, parentNode };
}

describe("planInsertBefore", () => {
  it("passes real children through untouched", () => {
    const root = node("div");
    const ref = node("#text", root);
    expect(planInsertBefore(root, ref)).toEqual({
      resolution: null,
      reference: ref,
    });
    expect(planInsertBefore(root, null)).toEqual({
      resolution: null,
      reference: null,
    });
  });

  it("inserts before the translator wrapper that now holds the reference", () => {
    // Google Translate: <div><font><font>#text</font></font></div>
    const root = node("div");
    const outer = node("font", root);
    const inner = node("font", outer);
    const text = node("#text", inner);
    const plan = planInsertBefore(root, text);
    expect(plan.resolution).toBe("insertedBeforeWrapper");
    expect(plan.reference).toBe(outer);
  });

  it("keeps a detached text reference's position at the replacement wrapper", () => {
    const root = node("div");
    const replacement = node("font", root);
    const original = node("#text");
    expect(planInsertBefore(root, original, replacement)).toEqual({
      resolution: "insertedBeforeReplacement",
      reference: replacement,
    });

    const unrelated = node("span");
    expect(planInsertBefore(root, original, unrelated)).toEqual({
      resolution: "appended",
      reference: null,
    });
  });

  it("uses a possible wrapper as a fallback without marking it as verified", () => {
    const root = node("div");
    const replacement = node("font", root);
    const original = node("#text");
    expect(planInsertBefore(root, original, null, replacement)).toEqual({
      resolution: "insertedBeforePossibleReplacement",
      reference: replacement,
    });

    const unrelated = node("span");
    expect(planInsertBefore(root, original, null, unrelated)).toEqual({
      resolution: "appended",
      reference: null,
    });
  });

  it("appends when the reference left the parent entirely", () => {
    const root = node("div");
    const elsewhere = node("section");
    expect(planInsertBefore(root, node("#text", elsewhere))).toEqual({
      resolution: "appended",
      reference: null,
    });
    expect(planInsertBefore(root, node("#text"))).toEqual({
      resolution: "appended",
      reference: null,
    });
  });
});

describe("describeAppendAnchor", () => {
  it("distinguishes a local font replacement from unrelated document-wide markers", () => {
    const button = {
      childNodes: { length: 1 },
      querySelector: (selector: string): { nodeName: string } | null =>
        selector === ':scope > font[style*="vertical-align"]'
          ? { nodeName: "FONT" }
          : null,
    };
    expect(describeAppendAnchor(button, false)).toBe(
      "detached-reference/one-child/direct-font-wrapper",
    );
    expect(describeAppendAnchor({ childNodes: { length: 1 } }, false)).toBe(
      "detached-reference/one-child/no-direct-font-wrapper",
    );
    expect(
      describeAppendAnchor({ ...button, childNodes: { length: 2 } }, true),
    ).toBe("moved-reference/multiple-children/direct-font-wrapper");
    expect(describeAppendAnchor({ childNodes: { length: 0 } }, false)).toBe(
      "detached-reference/empty-parent",
    );
  });
});

describe("planRemoveChild", () => {
  it("passes real children through untouched", () => {
    const root = node("div");
    expect(planRemoveChild(root, node("#text", root))).toEqual({
      resolution: null,
      removeFrom: root,
    });
  });

  it("removes a wrapped child from its real parent", () => {
    const root = node("div");
    const font = node("font", root);
    const plan = planRemoveChild(root, node("#text", font));
    expect(plan.resolution).toBe("removedFromWrapper");
    expect(plan.removeFrom).toBe(font);
  });

  it("removes a child that was moved under a foreign parent", () => {
    const root = node("div");
    const foreign = node("section");
    const plan = planRemoveChild(root, node("#text", foreign));
    expect(plan.resolution).toBe("removedFromForeignParent");
    expect(plan.removeFrom).toBe(foreign);
  });

  it("no-ops an already detached child", () => {
    expect(planRemoveChild(node("div"), node("#text"))).toEqual({
      resolution: "alreadyDetached",
      removeFrom: null,
    });
  });

  it("removes a confirmed replacement only from the original parent", () => {
    const root = node("div");
    const replacement = node("font", root);
    const original = node("#text");
    expect(planRemoveChild(root, original, replacement)).toEqual({
      resolution: "removedReplacement",
      removeFrom: root,
      replacement,
    });
    expect(planRemoveChild(node("div"), original, replacement)).toEqual({
      resolution: "alreadyDetached",
      removeFrom: null,
    });
  });
});

describe("getDomEnvironmentHints", () => {
  it("returns empty hints without a DOM", () => {
    expect(getDomEnvironmentHints()).toEqual({
      htmlLang: null,
      translatedClass: false,
      fontWrapperCount: 0,
      extensionMarkers: "",
      referrer: null,
    });
  });
});

it("keeps uncertain summary details and repairs a verified replacement across observer deliveries", async () => {
  const dom = new JSDOM("<!doctype html><body></body>");
  const globals = {
    window: dom.window,
    document: dom.window.document,
    Node: dom.window.Node,
    Element: dom.window.Element,
    HTMLElement: dom.window.HTMLElement,
    MutationObserver: dom.window.MutationObserver,
  };
  const names = Object.keys(globals);
  const original = names.map((name) =>
    Object.getOwnPropertyDescriptor(globalThis, name),
  );
  jest.useFakeTimers();
  Object.assign(globalThis, globals);
  const events: DomGuardEvent[] = [];
  const stop = setDomGuardReporter((event) => {
    events.push(event);
  });
  try {
    // Pre-existing open shadow root attached before installDomMutationGuard()
    // must also be observed so translator text replacements inside it repair.
    const preExistingHost = document.createElement("div");
    const preExistingShadow = preExistingHost.attachShadow({ mode: "open" });
    const preExistingInner = document.createElement("div");
    const preExistingOriginal = document.createTextNode("Initial");
    preExistingInner.append(preExistingOriginal);
    preExistingShadow.append(preExistingInner);
    document.body.append(preExistingHost);

    installDomMutationGuard();
    for (const attached of [true, false]) {
      for (const siblings of [true, false]) {
        const parent = document.createElement("section");
        const wrapper = document.createElement("span");
        const text = document.createTextNode("fixture");
        wrapper.append(text);
        parent.append(wrapper);
        if (siblings) {
          parent.append(document.createElement("span"));
        }
        if (attached) {
          document.body.append(parent);
        }
        parent.removeChild(text);
        const child = document.createElement("span");
        wrapper.append(child);
        parent.removeChild(child);
      }
    }

    const parent = document.createElement("div");
    document.body.append(parent);
    parent.removeChild(document.createTextNode("fixture"));
    jest.advanceTimersByTime(30_000);
    expect(events).toHaveLength(2);
    expect(events[1]).toMatchObject({
      summary: true,
      outcomeCount: 7,
      uncertainCount: 1,
      domGuardStructure: expect.stringContaining(
        "removeChild:alreadyDetached/connected-parent/text/parentless-target/no-children",
      ),
    });

    const translated = document.createElement("button");
    const unrelated = document.createElement("div");
    const originalText = document.createTextNode("Original");
    const font = document.createElement("font");
    font.style.verticalAlign = "inherit";
    font.textContent = "Übersetzt";
    const retained = document.createElement("span");
    translated.append(originalText, retained);
    document.body.append(translated, unrelated);
    translated.insertBefore(font, originalText);
    await Promise.resolve(); // deliver the insertion to the observer
    unrelated.append("An unrelated update");
    translated.removeChild(originalText);
    await Promise.resolve(); // deliver the removal in a separate batch
    const icon = document.createElement("span");
    translated.insertBefore(icon, originalText);
    expect([...translated.childNodes]).toEqual([icon, font, retained]);
    translated.removeChild(originalText);
    expect([...translated.childNodes]).toEqual([icon, retained]);

    const unmatchedText = document.createTextNode("Unmatched");
    const unmatchedFont = document.createElement("font");
    unmatchedFont.style.verticalAlign = "inherit";
    translated.append(unmatchedText);
    translated.insertBefore(unmatchedFont, unmatchedText);
    await Promise.resolve();
    translated.prepend(document.createElement("span"));
    translated.removeChild(unmatchedText);
    translated.removeChild(unmatchedText);
    expect(unmatchedFont.parentNode).toBe(translated);

    // Safari built-in translation replaces a #text node with another #text node
    // without wrapping in <font>. Both remove-then-insert (even across observer
    // deliveries) and insert-then-remove must resolve to the translated node.
    const safariButton = document.createElement("button");
    const safariOriginal = document.createTextNode("Send");
    const safariTranslated = document.createTextNode("发送");
    const safariSibling = document.createElement("span");
    safariButton.append(safariOriginal, safariSibling);
    document.body.append(safariButton);
    safariButton.removeChild(safariOriginal);
    await Promise.resolve();
    safariButton.insertBefore(safariTranslated, safariSibling);
    await Promise.resolve();
    const safariBadge = document.createElement("span");
    safariButton.insertBefore(safariBadge, safariOriginal);
    expect([...safariButton.childNodes]).toEqual([
      safariBadge,
      safariTranslated,
      safariSibling,
    ]);
    safariButton.removeChild(safariOriginal);
    expect([...safariButton.childNodes]).toEqual([safariBadge, safariSibling]);

    // An unrelated text node replaced after another child mutation stays
    // unmatched so we never delete an unrelated sibling text node.
    const unrelatedParent = document.createElement("div");
    const unrelatedOriginal = document.createTextNode("Old");
    const unrelatedReplacement = document.createTextNode("New");
    unrelatedParent.append(unrelatedOriginal);
    document.body.append(unrelatedParent);
    unrelatedParent.removeChild(unrelatedOriginal);
    await Promise.resolve();
    unrelatedParent.append(document.createElement("span"));
    unrelatedParent.append(unrelatedReplacement);
    await Promise.resolve();
    unrelatedParent.removeChild(unrelatedOriginal);
    expect(unrelatedReplacement.parentNode).toBe(unrelatedParent);

    // Flush the earlier summary so shadow-root + chained assertions inspect
    // their own summary event cleanly.
    jest.advanceTimersByTime(30_000);
    const eventsBeforeShadow = events.length;

    // Pre-existing open shadow root: Safari #text -> #text replacement removes cleanly.
    const preExistingTranslated = document.createTextNode("Початковий");
    preExistingInner.removeChild(preExistingOriginal);
    await Promise.resolve();
    preExistingInner.append(preExistingTranslated);
    await Promise.resolve();
    preExistingInner.removeChild(preExistingOriginal);
    expect([...preExistingInner.childNodes]).toEqual([]);

    // Next.js <next-route-announcer> attaches an open shadow root before
    // appending to document.body and portals route text into
    // div#__next-route-announcer__ (prod RjaFmP1lp2iRyfQV).
    const announcerHost = document.createElement("next-route-announcer");
    const announcerShadow = announcerHost.attachShadow({ mode: "open" });
    const announcerDiv = document.createElement("div");
    announcerDiv.id = "__next-route-announcer__";
    announcerShadow.append(announcerDiv);
    document.body.append(announcerHost);

    const routeOriginal = document.createTextNode("Subscribe | unbottled.ai");
    const routeTranslated = document.createTextNode("Підписатися | unbottled.ai");
    announcerDiv.append(routeOriginal);
    await Promise.resolve();
    announcerDiv.removeChild(routeOriginal);
    await Promise.resolve();
    announcerDiv.append(routeTranslated);
    await Promise.resolve();
    announcerDiv.removeChild(routeOriginal);
    expect([...announcerDiv.childNodes]).toEqual([]);

    // Multi-pass Safari re-translation (text1 -> text2 -> text3) follows the
    // replacement chain to remove the live translated node cleanly.
    const chainedParent = document.createElement("p");
    const chainedV1 = document.createTextNode("Draft");
    const chainedV2 = document.createTextNode("Чернетка");
    const chainedV3 = document.createTextNode("Фінал");
    chainedParent.append(chainedV1);
    document.body.append(chainedParent);
    await Promise.resolve();
    chainedParent.replaceChild(chainedV2, chainedV1);
    await Promise.resolve();
    chainedParent.replaceChild(chainedV3, chainedV2);
    await Promise.resolve();
    chainedParent.removeChild(chainedV1);
    expect([...chainedParent.childNodes]).toEqual([]);

    jest.advanceTimersByTime(30_000);
    expect(events).toHaveLength(eventsBeforeShadow + 1);
    expect(events[eventsBeforeShadow]).toMatchObject({
      summary: true,
      outcomeCount: 3,
      uncertainCount: 0,
      operations: "removeChild:removedReplacement=3",
    });
  } finally {
    stop();
    dom.window.close();
    for (const [index, name] of names.entries()) {
      const descriptor = original[index];
      if (descriptor) {
        Object.defineProperty(globalThis, name, descriptor);
      } else {
        Reflect.deleteProperty(globalThis, name);
      }
    }
    jest.useRealTimers();
  }
});
