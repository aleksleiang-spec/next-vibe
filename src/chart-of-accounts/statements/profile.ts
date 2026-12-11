import { getCountryProfile } from "@/tax/compliance/profiles";

import { AccountType } from "../enum";

export const sizeClasses = ["micro", "small", "large"] as const;
export type StatementSize = (typeof sizeClasses)[number];

const catalogue =
  "https://www.financnasprava.sk/sk/elektronicke-sluzby/verejne-sluzby/katalog-danovych-a-colnych/katalog-pouceni";
const forms = "https://pfseform.financnasprava.sk/Formulare/eFormVzor/UV";
const act =
  "https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2002/431/20260601";
const measures =
  "https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Zverejnovanie_dok/Sprievodca/Postupy_uct/2026";

export const statementForms = {
  UZMUJv14: {
    code: "UZMUJv14",
    formUrl: `${forms}/form.301.html`,
    schemaUrl: `${forms}/form.301.sk.xsd`,
    schemaSha256:
      "6374ace416781599298bb5c867698fe719878f429a513eadd66e0faefe58b0db",
    balanceName: "ucMuj1Suvaha",
    incomeName: "ucMuj2VykazZS",
    balanceRows: 45,
    incomeRows: 38,
    legalUrl: `${measures}/2026.01.19_Opatrenie_MFSR_MF_15464_2013_74.pdf`,
  },
  UZPODv14: {
    code: "UZPODv14",
    formUrl: `${forms}/form.302.html`,
    schemaUrl: `${forms}/form.302.sk.xsd`,
    schemaSha256:
      "18e6bd8d8ee50c6cc9d4ab54bfdb57a016d6c953dd6deb1ec380319492284300",
    balanceName: "ucPod1Suvaha",
    incomeName: "ucPod2VykazZS",
    balanceRows: 145,
    incomeRows: 61,
    legalUrl: `${measures}/2026.01.19_Opatrenie_MFSR_23378_2014_74.pdf`,
  },
} as const;

export type FormCode = keyof typeof statementForms;
export type StatementForm = Omit<
  (typeof statementForms)[FormCode],
  "legalUrl"
> & {
  legalUrl: string;
  catalogue: string;
  act: string;
  effectiveFrom: string;
  mappedFrom: string;
  mappedThrough: string;
};

/**
 * Accounting Act 431/2002 §§ 2(5)–(11), 17 and 18. Size class is an accountant
 * determination (including the previous size tests and any micro-to-small
 * election); neither company type nor a single year's revenue decides it.
 * The catalogue dates the v14 forms to 2014-12-31. The mapped subset below is
 * reviewed for 2025–2026 closes only, with comparatives beginning in 2024.
 * A later reporting period requires reviewing the measures again.
 */
export function statementForm(
  country: string | null,
  size: StatementSize | undefined,
  close: string,
): StatementForm | null {
  if (
    getCountryProfile(country).country !== "SK" ||
    !size ||
    close < "2014-12-31"
  ) {
    return null;
  }
  const form = statementForms[size === "micro" ? "UZMUJv14" : "UZPODv14"];
  return {
    ...form,
    legalUrl:
      size === "large"
        ? `${measures}/2026.01.19_Opatrenie_MFSR_23377_2014_74.pdf`
        : form.legalUrl,
    catalogue,
    act,
    effectiveFrom: "2014-12-31",
    mappedFrom: "2025-01-01",
    mappedThrough: "2026-12-31",
  };
}

type Type = (typeof AccountType)[keyof typeof AccountType];

interface Rule {
  type: Type;
  micro: number;
  ordinary: number;
  side: "balance" | "income";
  nonnegative?: boolean;
}

const A = AccountType.ASSET;
const E = AccountType.EQUITY;
const L = AccountType.LIABILITY;
const X = AccountType.EXPENSE;
const R = AccountType.REVENUE;

/**
 * UZMUJv14 form.301 rows 22, 27, 32, 40–41, P&L 02–03, 09–13, 36.
 * MF/15464/2013-74 §§ 2–4: net assets, maturity, whole EUR and BS 33 = P&L 38.
 * UZPODv14 form.302 rows 72–73, 82, 98–99, 131, 133, P&L 03–05, 11–12,
 * 14, 16–20, 58. MF/23378/2014-74 and MF/23377/2014-74 §§ 2–4:
 * gross/correction/net assets, maturity, whole EUR and BS 100 = P&L 61.
 * These are exact chart identities from Slovakia's seeded template. A custom
 * account with a similar name/code, or a differently typed account, needs
 * a separately reviewed mapping. The rules do not infer maturity, related
 * parties, gross/correction amounts, or offsetting from a net balance.
 */
const rules = new Map<string, Rule>();
function bind(
  codes: string[],
  type: Type,
  side: Rule["side"],
  micro: number,
  ordinary: number,
  nonnegative?: boolean,
): void {
  for (const code of codes) {
    rules.set(code, { type, side, micro, ordinary, nonnegative });
  }
}
bind(["211", "213"], A, "balance", 22, 72, true);
bind(["221"], A, "balance", 22, 73, true);
bind(["411"], E, "balance", 27, 82, true);
bind(["428"], E, "balance", 32, 98, true);
bind(["429"], E, "balance", 32, 99);
bind(["331", "333"], L, "balance", 40, 131, true);
bind(["341", "342"], L, "balance", 41, 133, true);
bind(["601"], R, "income", 3, 4);
bind(["602", "606"], R, "income", 3, 5);
bind(["604", "607"], R, "income", 2, 3);
bind(["504", "507"], X, "income", 9, 11);
bind(["501", "502", "503"], X, "income", 10, 12);
bind(["511", "512", "513", "518"], X, "income", 11, 14);
bind(["521", "522"], X, "income", 12, 16);
bind(["523"], X, "income", 12, 17);
bind(["524", "525", "526"], X, "income", 12, 18);
bind(["527", "528"], X, "income", 12, 19);
bind(["531", "532", "538"], X, "income", 13, 20);
bind(["591", "595"], X, "income", 36, 58);

export function statementRule(
  account: {
    code: string;
    type: Type;
    templateCountry: string | null;
    templateCode: string | null;
  },
  code: FormCode,
): { side: Rule["side"]; row: number; nonnegative?: boolean } | null {
  if (
    account.templateCountry !== "SK" ||
    account.code !== account.templateCode
  ) {
    return null;
  }
  const rule = rules.get(account.code);
  return rule?.type === account.type
    ? {
        side: rule.side,
        row: code === "UZMUJv14" ? rule.micro : rule.ordinary,
        nonnegative: rule.nonnegative,
      }
    : null;
}

export function technicalAccount(account: {
  code: string;
  templateCode: string | null;
  templateCountry: string | null;
  system: boolean;
  type: Type;
}): boolean {
  return (
    account.system &&
    account.type === E &&
    account.templateCode === account.code &&
    account.templateCountry === "SK" &&
    ["701", "702", "710"].includes(account.code)
  );
}
