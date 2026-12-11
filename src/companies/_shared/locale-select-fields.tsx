"use client";

import { Div } from "next-vibe/ui/components/div";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "next-vibe/ui/components/form/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "next-vibe/ui/components/select";
import {
  useWidgetDisabled,
  useWidgetForm,
  useWidgetLocale,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { scopedTranslation as unifiedInterfaceScopedTranslation } from "next-vibe/unified-ui/hooks/i18n";
import { type JSX, useMemo } from "react";

const MONTH_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

// Complete ISO 3166-1 alpha-2 country/territory codes so any valid API country (e.g. MX, BR, ZA, SK) is selectable.
const COUNTRY_CODES = [
  "AD",
  "AE",
  "AF",
  "AG",
  "AI",
  "AL",
  "AM",
  "AO",
  "AQ",
  "AR",
  "AS",
  "AT",
  "AU",
  "AW",
  "AX",
  "AZ",
  "BA",
  "BB",
  "BD",
  "BE",
  "BF",
  "BG",
  "BH",
  "BI",
  "BJ",
  "BL",
  "BM",
  "BN",
  "BO",
  "BQ",
  "BR",
  "BS",
  "BT",
  "BV",
  "BW",
  "BY",
  "BZ",
  "CA",
  "CC",
  "CD",
  "CF",
  "CG",
  "CH",
  "CI",
  "CK",
  "CL",
  "CM",
  "CN",
  "CO",
  "CR",
  "CU",
  "CV",
  "CW",
  "CX",
  "CY",
  "CZ",
  "DE",
  "DJ",
  "DK",
  "DM",
  "DO",
  "DZ",
  "EC",
  "EE",
  "EG",
  "EH",
  "ER",
  "ES",
  "ET",
  "FI",
  "FJ",
  "FK",
  "FM",
  "FO",
  "FR",
  "GA",
  "GB",
  "GD",
  "GE",
  "GF",
  "GG",
  "GH",
  "GI",
  "GL",
  "GM",
  "GN",
  "GP",
  "GQ",
  "GR",
  "GS",
  "GT",
  "GU",
  "GW",
  "GY",
  "HK",
  "HM",
  "HN",
  "HR",
  "HT",
  "HU",
  "ID",
  "IE",
  "IL",
  "IM",
  "IN",
  "IO",
  "IQ",
  "IR",
  "IS",
  "IT",
  "JE",
  "JM",
  "JO",
  "JP",
  "KE",
  "KG",
  "KH",
  "KI",
  "KM",
  "KN",
  "KP",
  "KR",
  "KW",
  "KY",
  "KZ",
  "LA",
  "LB",
  "LC",
  "LI",
  "LK",
  "LR",
  "LS",
  "LT",
  "LU",
  "LV",
  "LY",
  "MA",
  "MC",
  "MD",
  "ME",
  "MF",
  "MG",
  "MH",
  "MK",
  "ML",
  "MM",
  "MN",
  "MO",
  "MP",
  "MQ",
  "MR",
  "MS",
  "MT",
  "MU",
  "MV",
  "MW",
  "MX",
  "MY",
  "MZ",
  "NA",
  "NC",
  "NE",
  "NF",
  "NG",
  "NI",
  "NL",
  "NO",
  "NP",
  "NR",
  "NU",
  "NZ",
  "OM",
  "PA",
  "PE",
  "PF",
  "PG",
  "PH",
  "PK",
  "PL",
  "PM",
  "PN",
  "PR",
  "PS",
  "PT",
  "PW",
  "PY",
  "QA",
  "RE",
  "RO",
  "RS",
  "RU",
  "RW",
  "SA",
  "SB",
  "SC",
  "SD",
  "SE",
  "SG",
  "SH",
  "SI",
  "SJ",
  "SK",
  "SL",
  "SM",
  "SN",
  "SO",
  "SR",
  "SS",
  "ST",
  "SV",
  "SX",
  "SY",
  "SZ",
  "TC",
  "TD",
  "TF",
  "TG",
  "TH",
  "TJ",
  "TK",
  "TL",
  "TM",
  "TN",
  "TO",
  "TR",
  "TT",
  "TV",
  "TW",
  "TZ",
  "UA",
  "UG",
  "UM",
  "US",
  "UY",
  "UZ",
  "VA",
  "VC",
  "VE",
  "VG",
  "VI",
  "VN",
  "VU",
  "WF",
  "WS",
  "XK",
  "YE",
  "YT",
  "ZA",
  "ZM",
  "ZW",
] as const;

const FALLBACK_CURRENCY_CODES = [
  "EUR",
  "USD",
  "GBP",
  "CHF",
  "PLN",
  "CZK",
  "HUF",
  "SEK",
  "NOK",
  "DKK",
  "RON",
  "BGN",
  "CAD",
  "AUD",
  "NZD",
  "MXN",
  "BRL",
  "ARS",
  "CLP",
  "COP",
  "PEN",
  "INR",
  "JPY",
  "CNY",
  "KRW",
  "HKD",
  "SGD",
  "TWD",
  "THB",
  "MYR",
  "IDR",
  "PHP",
  "VND",
  "ZAR",
  "TRY",
  "ILS",
  "AED",
  "SAR",
  "UAH",
  "ISK",
] as const;

function getSupportedCurrencyCodes(): readonly string[] {
  try {
    const supported = Intl.supportedValuesOf("currency");
    if (supported.length > 0) {
      return supported;
    }
  } catch {
    // Fallback if runtime lacks Intl.supportedValuesOf("currency").
  }
  return FALLBACK_CURRENCY_CODES;
}

function normalizeLocale(locale: string): string {
  return locale.replace(/-GLOBAL$/u, "");
}

function formatCountryLabel(code: string, locale: string): string {
  try {
    const names = new Intl.DisplayNames([normalizeLocale(locale)], {
      type: "region",
    });
    const name = names.of(code);
    if (name && name !== code) {
      return `${name} (${code})`;
    }
  } catch {
    // Fallback to ISO code if Intl.DisplayNames does not recognize code.
  }
  return code;
}

function formatCurrencyLabel(code: string, locale: string): string {
  try {
    const names = new Intl.DisplayNames([normalizeLocale(locale)], {
      type: "currency",
    });
    const name = names.of(code);
    if (name && name !== code) {
      return `${code} · ${name}`;
    }
  } catch {
    // Fallback to ISO code if Intl.DisplayNames does not recognize code.
  }
  return code;
}

export function CompanyCountrySelect({
  fieldName,
  label,
  placeholder,
}: {
  fieldName: string;
  label: string;
  placeholder: string;
}): JSX.Element {
  const form = useWidgetForm();
  const locale = useWidgetLocale();
  const disabled = useWidgetDisabled();
  const { t: widgetT } = unifiedInterfaceScopedTranslation.scopedT(locale);

  const options = useMemo(
    () =>
      COUNTRY_CODES.map((code) => ({
        value: code,
        label: formatCountryLabel(code, locale),
      })).toSorted((a, b) =>
        a.label.localeCompare(b.label, normalizeLocale(locale)),
      ),
    [locale],
  );

  return (
    <FormField
      control={form.control}
      name={fieldName}
      render={({ field }) => {
        const current =
          typeof field.value === "string" && field.value.trim()
            ? field.value.trim().toUpperCase()
            : "";
        const list =
          current && !options.some((opt) => opt.value === current)
            ? [
                { value: current, label: formatCountryLabel(current, locale) },
                ...options,
              ]
            : options;
        return (
          <FormItem>
            <FormLabel>{label}</FormLabel>
            <FormControl>
              <Select
                value={current}
                disabled={disabled}
                onValueChange={(value) => field.onChange(value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {list.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormControl>
            <FormMessage t={widgetT} />
          </FormItem>
        );
      }}
    />
  );
}

export function CompanyCurrencySelect({
  fieldName,
  label,
  placeholder,
}: {
  fieldName: string;
  label: string;
  placeholder: string;
}): JSX.Element {
  const form = useWidgetForm();
  const locale = useWidgetLocale();
  const disabled = useWidgetDisabled();
  const { t: widgetT } = unifiedInterfaceScopedTranslation.scopedT(locale);

  const options = useMemo(
    () =>
      getSupportedCurrencyCodes()
        .map((code) => ({
          value: code,
          label: formatCurrencyLabel(code, locale),
        }))
        .toSorted((a, b) => a.value.localeCompare(b.value)),
    [locale],
  );

  return (
    <FormField
      control={form.control}
      name={fieldName}
      render={({ field }) => {
        const current =
          typeof field.value === "string" && field.value.trim()
            ? field.value.trim().toUpperCase()
            : "";
        const list =
          current && !options.some((opt) => opt.value === current)
            ? [
                { value: current, label: formatCurrencyLabel(current, locale) },
                ...options,
              ]
            : options;
        return (
          <FormItem>
            <FormLabel>{label}</FormLabel>
            <FormControl>
              <Select
                value={current}
                disabled={disabled}
                onValueChange={(value) => field.onChange(value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {list.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormControl>
            <FormMessage t={widgetT} />
          </FormItem>
        );
      }}
    />
  );
}

export function FiscalYearStartSelect({
  fieldName,
  label,
  placeholder,
}: {
  fieldName: string;
  label: string;
  placeholder: string;
}): JSX.Element {
  const form = useWidgetForm();
  const locale = useWidgetLocale();
  const disabled = useWidgetDisabled();
  const { t: widgetT } = unifiedInterfaceScopedTranslation.scopedT(locale);

  const months = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(normalizeLocale(locale), {
      month: "long",
      timeZone: "UTC",
    });
    return MONTH_NUMBERS.map((month) => ({
      value: String(month),
      label: fmt.format(new Date(Date.UTC(2026, month - 1, 15))),
    }));
  }, [locale]);

  return (
    <FormField
      control={form.control}
      name={fieldName}
      render={({ field }) => {
        const current =
          typeof field.value === "number" && Number.isInteger(field.value)
            ? String(field.value)
            : typeof field.value === "string" && field.value.trim()
              ? field.value.trim()
              : "";
        return (
          <FormItem>
            <FormLabel>{label}</FormLabel>
            <FormControl>
              <Div>
                <Select
                  value={current}
                  disabled={disabled}
                  onValueChange={(value) => field.onChange(Number(value))}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={placeholder} />
                  </SelectTrigger>
                  <SelectContent>
                    {months.map((m) => (
                      <SelectItem key={m.value} value={m.value}>
                        {m.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Div>
            </FormControl>
            <FormMessage t={widgetT} />
          </FormItem>
        );
      }}
    />
  );
}
