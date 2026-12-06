import { beforeAll, describe, expect, it, mock } from "bun:test";
import { type CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  type ErrorResponseType,
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";
import type { JSX } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import definition from "./definition";
import { scopedTranslation } from "./i18n";

const locale: CountryLanguage = "en-US";
const logger = createEndpointLogger(false, locale);
let currentResponse:
  | ResponseType<{ message: string; userId?: string; leadId?: string }>
  | ErrorResponseType
  | undefined;
let widgetIsSubmitting = false;

let LoginFormContainer: typeof import("./widget").LoginFormContainer;

beforeAll(async () => {
  const context = {
    ...(await import("next-vibe/unified-ui/_shared/use-widget-context")),
  };
  mock.module("next-vibe/unified-ui/_shared/use-widget-context", () => ({
    ...context,
    useWidgetContext: () => ({
      t: scopedTranslation.scopedT(locale).t,
      endpoint: definition.POST,
    }),
    useWidgetTranslation: () => scopedTranslation.scopedT(locale).t,
    useWidgetLocale: () => locale,
    useWidgetLogger: () => logger,
    useWidgetValue: () =>
      currentResponse?.success ? currentResponse.data : undefined,
    useWidgetDisabled: () => false,
    useWidgetPlatform: () => Platform.NEXT_PAGE,
    useWidgetOnSubmit: () => () => undefined,
    useWidgetIsSubmitting: () => widgetIsSubmitting,
    useWidgetForm: () => ({
      watch: () => "",
      setValue: () => undefined,
    }),
    useWidgetResponse: () => currentResponse,
  }));
  const navigation = { ...(await import("next-vibe/ui/hooks/use-navigation")) };
  mock.module("next-vibe/ui/hooks/use-navigation", () => ({
    ...navigation,
    useSearchParams: () => new URLSearchParams(),
  }));
  mock.module("next-vibe/ui/hooks/use-logger", () => ({
    useLogger: () => logger,
  }));
  mock.module(
    "next-vibe/unified-ui/widgets/form-fields/email-field/widget",
    () => ({
      EmailFieldWidget: (): JSX.Element => <div data-mock="email" />,
    }),
  );
  mock.module(
    "next-vibe/unified-ui/widgets/form-fields/password-field/widget",
    () => ({
      PasswordFieldWidget: (): JSX.Element => <div data-mock="password" />,
    }),
  );
  mock.module(
    "next-vibe/unified-ui/widgets/form-fields/boolean-field/widget",
    () => ({
      BooleanFieldWidget: (): JSX.Element => <div data-mock="rememberMe" />,
    }),
  );
  mock.module(
    "next-vibe/unified-ui/widgets/interactive/form-alert/widget",
    () => ({
      FormAlertWidget: (): JSX.Element => <div data-mock="formAlert" />,
    }),
  );
  ({ LoginFormContainer } = await import("./widget"));
});

describe("LoginFormContainer post-success redirect lock (3e4e9qnqGcdAcT_q)", () => {
  it("enables the submit button before login succeeds", () => {
    widgetIsSubmitting = false;
    currentResponse = undefined;
    const html = renderToStaticMarkup(
      <LoginFormContainer field={definition.POST.fields} />,
    );
    const { t } = scopedTranslation.scopedT(locale);
    expect(html).toContain(t("actions.submit"));
    expect(html).not.toContain('data-testid="endpoint-submit" disabled=""');
    expect(html).not.toContain('disabled="" data-testid="endpoint-submit"');
  });

  it("keeps the submit button disabled in loading state after login succeeds while redirecting", () => {
    widgetIsSubmitting = false;
    currentResponse = success({ message: "Logged in" });
    const html = renderToStaticMarkup(
      <LoginFormContainer field={definition.POST.fields} />,
    );
    const { t } = scopedTranslation.scopedT(locale);
    expect(html).toContain(t("actions.submitting"));
    expect(html).toMatch(
      /<button\b[^>]*data-testid="endpoint-submit"[^>]*\bdisabled\b/,
    );
  });

  it("re-enables the submit button when login fails so the user can retry", () => {
    widgetIsSubmitting = false;
    const { t } = scopedTranslation.scopedT(locale);
    currentResponse = fail({
      message: t("errors.invalid_credentials"),
      errorType: ErrorResponseTypes.UNAUTHORIZED,
    });
    const html = renderToStaticMarkup(
      <LoginFormContainer field={definition.POST.fields} />,
    );
    expect(html).toContain(t("actions.submit"));
    expect(html).not.toMatch(
      /<button\b[^>]*data-testid="endpoint-submit"[^>]*\bdisabled\b/,
    );
  });
});
