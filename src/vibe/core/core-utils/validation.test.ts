import { expect, mock, test } from "bun:test";
import { z } from "zod";

import type { EndpointLogger } from "../../logger/types";
import { Platform } from "../../platforms/platforms";
import type { CountryLanguage } from "../i18n/core/config";
import { scopedTranslation as sharedScopedTranslation } from "../i18n/shared";
import { validateData } from "./validation";

const ignoreLog = (): void => undefined;
const logger: EndpointLogger = {
  debug: ignoreLog,
  error: ignoreLog,
  info: ignoreLog,
  isDebugEnabled: false,
  vibe: ignoreLog,
  warn: ignoreLog,
};

test("logs union branch types without including the submitted fields", () => {
  const error = mock<EndpointLogger["error"]>();
  const result = validateData(
    { image: [{ payload: "private-body" }] },
    z.object({ image: z.union([z.instanceof(File), z.array(z.string())]) }),
    { ...logger, error },
    Platform.NEXT_API,
    "fixture/POST",
    "en-US",
  );
  expect(result.success).toBe(false);
  expect(error).toHaveBeenCalledWith(
    "Validation error details",
    expect.objectContaining({
      validationIssueShapes: [
        {
          path: ["image"],
          code: "invalid_union",
          inputType: "array",
          expectedType: null,
        },
      ],
      unionAlternatives: [
        {
          issueIndex: 0,
          branches: [
            ["invalid_type expected=File depth=0"],
            ["invalid_type expected=string depth=1"],
          ],
        },
      ],
    }),
  );
  expect(JSON.stringify(error.mock.calls)).not.toContain("private-body");
});

test("records HTTP enum and length constraints without logging submitted values", () => {
  const error = mock<EndpointLogger["error"]>();
  const result = validateData(
    { status: "enums.status.fixtureSecret", label: "private-label" },
    z.object({
      status: z.enum(["enums.status.active", "enums.status.paused"]),
      label: z.string().max(5),
    }),
    { ...logger, error },
    Platform.NEXT_API,
    "fixture/POST",
    "en-US",
    undefined,
    undefined,
    true,
  );
  expect(result.success).toBe(false);
  expect(error).toHaveBeenCalledWith(
    "Validation error details",
    expect.objectContaining({
      validationIssueShapes: [
        {
          path: ["status"],
          code: "invalid_value",
          inputType: "string",
          expectedType: null,
          receivedStringShape: "dotted",
          allowedValueCount: 2,
        },
        {
          path: ["label"],
          code: "too_big",
          inputType: "string",
          expectedType: null,
          bound: 5,
          inclusive: true,
        },
      ],
    }),
  );
  expect(JSON.stringify(error.mock.calls)).not.toContain("fixtureSecret");
  expect(JSON.stringify(error.mock.calls)).not.toContain("private-label");
  if (!result.success) {
    expect(result.message).toContain("label");
    expect(result.message).toContain("status");
  }
});

test("default Zod issues use the request language without affecting other requests", () => {
  const schema = z.object({ email: z.email() });
  const data = { email: "not-an-email" };
  const cases: readonly { locale: CountryLanguage; expected: string }[] = [
    { locale: "en-US", expected: "Invalid email address" },
    { locale: "sk-SK", expected: "Zadajte platnú e-mailovú adresu." },
    { locale: "sk-GLOBAL", expected: "Zadajte platnú e-mailovú adresu." },
    { locale: "en-US", expected: "Invalid email address" },
  ];

  for (const { locale, expected } of cases) {
    const result = validateData(
      data,
      schema,
      logger,
      Platform.NEXT_API,
      "test",
      locale,
    );
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.message).toContain(expected);
    }
  }
});

test("Slovak CLI validation keeps schema-defined Zod messages", () => {
  const customMessage = "Použite pracovnú e-mailovú adresu.";
  const schema = z.object({
    email: z.email(),
    workEmail: z.email({ error: customMessage }),
    count: z.number(),
  });

  const result = validateData(
    { email: "not-an-email", workEmail: "invalid", count: "invalid" },
    schema,
    logger,
    Platform.CLI,
    "test",
    "sk-SK",
  );

  expect(result.success).toBe(false);
  if (!result.success) {
    expect(result.message).toContain(`--work-email: ${customMessage}`);
    expect(result.message).toContain(
      "--email: Zadajte platnú e-mailovú adresu.",
    );
    expect(result.message).toContain(
      "--count: Neplatný vstup: očakávané číslo",
    );
  }
});

test("Hindi validation uses Hindi Zod defaults and the shared email message", () => {
  const schema = z.object({ email: z.email(), count: z.number() });
  for (const locale of ["hi-IN", "hi-GLOBAL"] as const) {
    const result = validateData(
      { email: "not-an-email", count: "invalid" },
      schema,
      logger,
      Platform.NEXT_API,
      "test",
      locale,
    );
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.message).toContain(
        sharedScopedTranslation.scopedT(locale).t("validation.invalidEmail"),
      );
      expect(result.message).toContain("अमान्य इनपुट");
    }
  }
});

test("Portuguese and Indonesian validation uses localized Zod defaults", () => {
  const schema = z.object({ email: z.email(), count: z.number() });
  const cases: readonly { locale: CountryLanguage; invalidInput: string }[] = [
    { locale: "pt-BR", invalidInput: "Entrada inválida" },
    { locale: "pt-PT", invalidInput: "Entrada inválida" },
    { locale: "id-ID", invalidInput: "Input tidak valid" },
  ];
  for (const { locale, invalidInput } of cases) {
    const result = validateData(
      { email: "not-an-email", count: "invalid" },
      schema,
      logger,
      Platform.NEXT_API,
      "test",
      locale,
    );
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.message).toContain(
        sharedScopedTranslation.scopedT(locale).t("validation.invalidEmail"),
      );
      expect(result.message).toContain(invalidInput);
    }
  }
});
