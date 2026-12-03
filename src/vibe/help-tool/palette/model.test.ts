import { describe, expect, it } from "bun:test";

import type { LibraryCatalogEntry } from "../library/schema";
import { translations } from "./i18n/en";
import {
  customerMatchRank,
  nextResultId,
  parseSearch,
  rankTools,
  textRank,
} from "./model";
import { paletteRoutes } from "./record-targets";

function entry(
  route: string,
  title: string,
  kind: LibraryCatalogEntry["kind"],
): LibraryCatalogEntry {
  return {
    route,
    title,
    kind,
    description: "Refund and accounting operations",
    job: "get-paid",
    scope: "platform",
    categoryLabel: "Money",
  };
}

const catalog = [
  {
    ...entry("chart-of-accounts/reports/profit-loss/GET", "P&L", "report"),
    aliases: ["coa-profit-loss"],
  },
  entry("refund-settings", "Refund settings", "action"),
  entry(paletteRoutes.saleRefund, "Refund an order", "action"),
  entry(paletteRoutes.payments, "Payment processor", "collection"),
  entry(paletteRoutes.refund, "Process refund", "action"),
  entry(paletteRoutes.billInbox, "Supplier bills inbox", "collection"),
  entry(paletteRoutes.billApproval, "Review bill status", "action"),
];

const rank = (query: string): string[] =>
  rankTools(catalog, parseSearch(query), translations.terms, new Map()).map(
    ({ route }) => route,
  );

describe("palette search", () => {
  it("finds authorized tools by existing route alias", () => {
    expect(rank("coa-profit-loss")[0]).toBe(
      "chart-of-accounts/reports/profit-loss/GET",
    );
  });

  it("puts the payment and till refund actions above general refund tools", () => {
    expect(rank("refund").slice(0, 3)).toEqual([
      paletteRoutes.refund,
      paletteRoutes.saleRefund,
      paletteRoutes.payments,
    ]);
    expect(rank("> refund")).not.toContain(paletteRoutes.payments);
  });

  it("finds the supplier bill action from Rechnung buchen", () => {
    expect(rank("Rechnung buchen").slice(0, 2)).toEqual([
      paletteRoutes.billApproval,
      paletteRoutes.billInbox,
    ]);
  });

  it("keeps people and receipt prefixes out of the tools list", () => {
    expect(parseSearch(" @web ")).toEqual({ mode: "people", text: "web" });
    expect(parseSearch("# K1-20")).toEqual({ mode: "records", text: "K1-20" });
    expect(rank("@web")).toEqual([]);
    expect(rank("# K1-20")).toEqual([]);
  });

  it("ranks name fragments above incidental matches", () => {
    const company = customerMatchRank(
      "Weber Logistik",
      "",
      "company@example.test",
      "web",
    );
    const surname = customerMatchRank(
      "Jonas Weber",
      "",
      "person@example.test",
      "web",
    );
    const email = customerMatchRank(
      "Mia Krause",
      "",
      "mia@webstudio.example.test",
      "web",
    );
    expect(surname).toBe(company);
    expect(company).toBeGreaterThan(email);
    expect(textRank("Chloé Martin", "chloe")).toBeGreaterThan(0);
  });

  it("moves within visible options even when the previous selection disappears", () => {
    const ids = ["payment-refund", "sale-refund", "payments"];
    expect(nextResultId(ids, "payment-refund", "ArrowDown")).toBe(
      "sale-refund",
    );
    expect(nextResultId(ids, "payments", "ArrowDown")).toBe("payments");
    expect(nextResultId(ids, "missing-record", "ArrowUp")).toBe("payments");
    expect(nextResultId(ids, "payments", "Home")).toBe("payment-refund");
    expect(nextResultId([], undefined, "ArrowDown")).toBeUndefined();
  });
});
