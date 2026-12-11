import type { CountryProfile, ProfileCountry } from "../compliance/profiles";
import { FilingKind, type FilingKindDB } from "./enum";

type Kind = (typeof FilingKindDB)[number];
type VatXmlVersion = CountryProfile["vatFilingXmlVersions"][number];

interface Portal {
  name: string;
  url: string;
}

const portals: Partial<Record<ProfileCountry, Portal>> = {
  SK: {
    name: "Finančná správa",
    url: "https://www.financnasprava.sk/sk/elektronicke-sluzby/verejne-sluzby/prihlasenie-na-portal",
  },
  DE: { name: "ELSTER", url: "https://www.elster.de/eportal/start" },
  AT: { name: "FinanzOnline", url: "https://finanzonline.bmf.gv.at/fon/" },
};

const vatForms: Partial<Record<ProfileCountry, string>> = {
  SK: "https://www.financnasprava.sk/sk/elektronicke-sluzby/verejne-sluzby/katalog-danovych-a-colnych/katalog-vzorov-tlaciv",
  DE: "https://www.elster.de/eportal/formulare-leistungen/alleformulare/ustvaeru",
  AT: "https://service.bmf.gv.at/service/anwend/formulare/show_mast.asp?s=U30",
};

const controlForms: Record<VatXmlVersion["id"], string> = {
  // Official form, effective from January/Q1 2025.
  // https://www.financnasprava.sk/sk/pre-media/novinky/archiv-noviniek/detail-novinky/_info-formular-akt
  // https://pfseform.financnasprava.sk/Formulare/eFormVzor/DP/form.607.sk.xsd
  KVDPHv25:
    "https://pfseform.financnasprava.sk/Formulare/eFormVzor/DP/form.607.html",
};

// eDane distinguishes documents submitted from receipts recorded in its inbox.
// https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Elektronicke_sluzby/Elektronicka_komunikacia/Elektronicka_komunikacia_dane/Prirucky_navody/2024/Pouzivatelska_prirucka_eDANE_java.pdf#page=33
// The authorized route depends on the entity. The RÚZ FAQ documents routes
// through Financial Administration as well as separate public-sector routes.
const registerGuide = "https://registeruz.sk/cruz-public/home/faq";

export function filingProfile(
  profile: CountryProfile,
  kind: Kind,
  from: string,
  to: string,
): {
  portal: Portal | null;
  portalGuide: string | null;
  formUrl: string | null;
  version: VatXmlVersion | null;
} {
  const version =
    kind === FilingKind.CONTROL
      ? (profile.vatFilingXmlVersions.find(
          (candidate) =>
            candidate.validFrom <= from &&
            (!candidate.validTo || candidate.validTo >= to),
        ) ?? null)
      : null;
  return {
    portal:
      kind === FilingKind.STATEMENTS
        ? null
        : (portals[profile.country] ?? null),
    portalGuide:
      profile.country === "SK" && kind !== FilingKind.STATEMENTS
        ? "https://servis.financnasprava.sk/servisnastranka/"
        : null,
    formUrl:
      kind === FilingKind.CONTROL
        ? version
          ? controlForms[version.id]
          : null
        : kind === FilingKind.VAT
          ? (vatForms[profile.country] ?? null)
          : profile.country === "SK"
            ? registerGuide
            : null,
    version,
  };
}
