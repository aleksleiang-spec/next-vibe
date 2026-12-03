import { expect, test } from "bun:test";

import {
  copyCatalogSearchParams,
  parseToolsInitialState,
  parseToolsShellState,
  readEndpointSearchParams,
  toolAliasFromPathname,
  withEndpointSearchParams,
} from "@/_pages/tools/initial-state";

import { UserPermissionRole } from "../../identity/roles/enum";

test("reads shell and legacy catalog state alongside explicitly bound endpoint arguments", () => {
  const search = new URLSearchParams({
    shell: "library",
    job: "close-month",
    jobView: "coa-profit-loss",
    lens: "accountant",
    palette: "1",
    paletteQuery: "profit",
    catalogCompanyId: "ignored-url-company",
    view: UserPermissionRole.CUSTOMER,
    cat: "accounting",
    sub: "Ledger",
    catalog: "all",
    q: "legacy filter",
    from: "2026-01-01",
    "arg.from": "2026-02-01",
    "arg.shell": "explicit form value",
  });

  expect(parseToolsShellState(search)).toEqual({
    library: true,
    job: "close-month",
    jobView: "coa-profit-loss",
    lens: "accountant",
    paletteOpen: true,
    paletteQuery: "profit",
  });
  expect(parseToolsInitialState(search)).toMatchObject({
    category: "accounting",
    subCategory: "Ledger",
    query: "legacy filter",
    viewAsRole: UserPermissionRole.CUSTOMER,
  });
  expect(readEndpointSearchParams(search)).toEqual({
    from: "2026-02-01",
    shell: "explicit form value",
  });
  expect(parseToolsInitialState(search, false).viewAsRole).toBeUndefined();
  expect(
    parseToolsInitialState(search, false).catalogCompanyId,
  ).toBeUndefined();
});

test("binds a result destination while preserving the previous open palette entry", () => {
  const previous = new URLSearchParams(
    "shell=library&job=close-month&jobView=coa-profit-loss&lens=accountant&palette=1&paletteQuery=profit&arg.companyId=old-company",
  );
  const args = {
    companyId: "selected-company",
    from: "2026-12-01",
  };
  const destination = withEndpointSearchParams(previous, args, true);

  expect(parseToolsShellState(previous).paletteQuery).toBe("profit");
  expect(
    parseToolsShellState(withEndpointSearchParams(previous, args)).paletteQuery,
  ).toBe("profit");
  expect(parseToolsShellState(destination)).toMatchObject({
    library: true,
    job: "close-month",
    jobView: "coa-profit-loss",
    lens: "accountant",
    paletteOpen: false,
    paletteQuery: "",
  });
  expect(readEndpointSearchParams(destination)).toEqual({
    companyId: "selected-company",
    from: "2026-12-01",
  });
  expect(copyCatalogSearchParams(previous).has("arg.companyId")).toBe(false);
});

test("ignores invalid shell selectors and preserves legacy tool route syntax", () => {
  expect(
    parseToolsShellState(
      new URLSearchParams(
        "shell=library&job=constructor&jobView=unrelated&lens=customer&paletteQuery=ignored",
      ),
    ),
  ).toEqual({
    library: true,
    job: undefined,
    jobView: undefined,
    lens: undefined,
    paletteOpen: false,
    paletteQuery: "",
  });
  expect(toolAliasFromPathname("/en-US/tools/coa-profit-loss")).toBe(
    "coa-profit-loss",
  );
  expect(toolAliasFromPathname("/en-US/tools/api-keys/%5Bid%5D/DELETE/")).toBe(
    "api-keys/[id]/DELETE",
  );
});
