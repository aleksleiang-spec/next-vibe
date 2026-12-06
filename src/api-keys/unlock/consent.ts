/**
 * Consents for the ID check (Max 2026-12-04): our AI assistant Thea reviews
 * the document and the selfie and decides automatically, so the user gives
 * two explicit, unticked consents before any upload:
 *  - consent: AI review of the document by our AI model provider and the
 *    automated decision (Art. 6(1)(a), Art. 22(2)(c) GDPR);
 *  - biometricConsent: comparing the face on the selfie with the photo on the
 *    document (possible biometric data, Art. 9(2)(a) GDPR).
 * The server refuses an upload without both and stores the consent version
 * with timestamps on the verification row. Client-safe (no server imports).
 */

/**
 * Version of the consent texts. Bump it whenever the checkbox wording or the
 * privacy policy section "ID check for the API" changes in substance, so each
 * stored consent points at the text the user actually agreed to.
 */
export const API_UNLOCK_CONSENT_VERSION = "2026-12-04" as const;

/** Anchor of the privacy policy section the consent text links to. */
export const API_ID_CHECK_PRIVACY_ANCHOR = "api-id-check" as const;

/** Privacy policy path of that section (relative to /<locale>). */
export const API_ID_CHECK_PRIVACY_PATH =
  `story/privacy-policy#${API_ID_CHECK_PRIVACY_ANCHOR}` as const;

export interface IdCheckConsentInput {
  consent?: boolean;
  biometricConsent?: boolean;
}

export type IdCheckConsentError =
  | "submit.fields.consent.validation.required"
  | "submit.fields.biometricConsent.validation.required";

/** Which required consent is missing (translation key), or null when both are given. */
export function missingIdCheckConsent(
  input: IdCheckConsentInput,
): IdCheckConsentError | null {
  if (input.consent !== true) {
    return "submit.fields.consent.validation.required";
  }
  if (input.biometricConsent !== true) {
    return "submit.fields.biometricConsent.validation.required";
  }
  return null;
}
