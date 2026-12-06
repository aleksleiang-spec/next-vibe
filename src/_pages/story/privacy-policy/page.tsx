import type { Metadata } from "next";
import { coreClientEnv as envClient } from "next-vibe/core/env-client";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { parseError } from "next-vibe/core/utils/parse-error";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { FormElement } from "next-vibe/ui/components/form-element";
import { Shield } from "next-vibe/ui/components/icons/Shield";
import { Li } from "next-vibe/ui/components/li";
import { ExternalLink, Link } from "next-vibe/ui/components/link";
import { Span } from "next-vibe/ui/components/span";
import { P } from "next-vibe/ui/components/typography";
import { Ul } from "next-vibe/ui/components/ul";
import type { JSX } from "react";

import { API_ID_CHECK_PRIVACY_ANCHOR } from "@/api-keys/unlock/consent";
import { contactClientRepository } from "@/contact/repository-client";
import { LEAD_ID_COOKIE_NAME } from "@/env/constants";
import { configScopedTranslation } from "@/env/i18n";

import {
  LegalDocument,
  LegalH3,
  LegalList,
  LegalP,
  showBindingNotice,
} from "../_shared/legal";
import { PrintButton } from "../_shared/print-button";
import { scopedTranslation } from "./i18n";
import { isRequestProcessor, PROCESSOR_GROUPS } from "./processors";

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");

  return metadataGenerator(locale, {
    path: "story/privacy-policy",
    title: t("meta.title", { appName }),
    description: t("meta.description", { appName }),
    image: `${envClient.NEXT_PUBLIC_APP_URL}/images/privacy-hero.jpg`,
    category: t("meta.category"),
    imageAlt: t("meta.imageAlt"),
    keywords: [t("meta.keywords", { appName })],
    additionalMetadata: {
      openGraph: {
        title: t("meta.ogTitle", { appName }),
        description: t("meta.ogDescription", { appName }),
        url: `${envClient.NEXT_PUBLIC_APP_URL}/${locale}/story/privacy-policy`,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: t("meta.twitterTitle", { appName }),
        description: t("meta.twitterDescription", { appName }),
      },
    },
  });
}

export interface PrivacyPolicyPageData {
  locale: CountryLanguage;
  supportEmail: string;
  visitMeasurementOff: boolean;
}

export async function tanstackLoader({
  params,
}: Props): Promise<PrivacyPolicyPageData> {
  const { locale } = await params;
  const supportEmail = contactClientRepository.getSupportEmail(locale);
  let visitMeasurementOff = false;
  const { cookies } = await import("next-vibe/ui/lib/headers");
  const leadId = (await cookies()).get(LEAD_ID_COOKIE_NAME)?.value;
  if (leadId) {
    try {
      const { GrowthJourneyRepository } =
        await import("@/leads/growth/repository");
      visitMeasurementOff =
        await GrowthJourneyRepository.isVisitMeasurementOff(leadId);
    } catch (error) {
      createEndpointLogger(false, locale).error(
        "Could not read the visit measurement preference",
        parseError(error),
      );
    }
  }
  return { locale, supportEmail, visitMeasurementOff };
}

export function TanstackPage({
  locale,
  supportEmail,
  visitMeasurementOff,
}: PrivacyPolicyPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");

  return (
    <LegalDocument
      eyebrow={t("meta.category")}
      eyebrowIcon={Shield}
      title={t("title")}
      lastUpdated={t("lastUpdated")}
      tocLabel={t("onThisPage")}
      actions={
        <PrintButton label={t("printButton")} ariaLabel={t("printAriaLabel")} />
      }
      intro={
        <>
          {showBindingNotice(locale) && (
            <LegalP>{t("bindingVersionNotice")}</LegalP>
          )}
          <LegalP>{t("introduction", { appName })}</LegalP>
        </>
      }
      sections={[
        {
          id: "information-we-collect",
          title: t("sections.informationCollect.title"),
          content: (
            <>
              <LegalP>{t("sections.informationCollect.description")}</LegalP>
              <LegalH3>{t("sections.personalData.title")}</LegalH3>
              <LegalP>{t("sections.personalData.description")}</LegalP>
              <LegalList
                items={[
                  t("sections.personalData.items.name"),
                  t("sections.personalData.items.email"),
                  t("sections.personalData.items.phone"),
                  t("sections.personalData.items.company"),
                  t("sections.personalData.items.billing"),
                  t("sections.personalData.items.payment"),
                  t("sections.personalData.items.idDocument"),
                ]}
              />
              <LegalH3>{t("sections.socialMediaData.title")}</LegalH3>
              <LegalP>{t("sections.socialMediaData.description")}</LegalP>
              <LegalH3>{t("sections.derivativeData.title")}</LegalH3>
              <LegalP>{t("sections.derivativeData.description")}</LegalP>
            </>
          ),
        },
        {
          id: "use-of-information",
          title: t("sections.useOfInformation.title"),
          content: (
            <>
              <LegalP>{t("sections.useOfInformation.description")}</LegalP>
              <LegalList
                items={[
                  t("sections.useOfInformation.items.provide"),
                  t("sections.useOfInformation.items.process"),
                  t("sections.useOfInformation.items.send"),
                  t("sections.useOfInformation.items.respond"),
                  t("sections.useOfInformation.items.monitor"),
                  t("sections.useOfInformation.items.personalize"),
                  t("sections.useOfInformation.items.fraud"),
                ]}
              />
            </>
          ),
        },
        {
          id: "hosting",
          title: t("sections.hosting.title"),
          content: (
            <>
              <LegalP>{t("sections.hosting.servers")}</LegalP>
              <LegalP>{t("sections.hosting.replica")}</LegalP>
              <LegalP>{t("sections.hosting.email")}</LegalP>
            </>
          ),
        },
        {
          id: "disclosure",
          title: t("sections.disclosure.title"),
          content: (
            <>
              <LegalP>{t("sections.disclosure.description")}</LegalP>
              <LegalH3>{t("sections.businessTransfers.title")}</LegalH3>
              <LegalP>{t("sections.businessTransfers.description")}</LegalP>
              <LegalH3>{t("sections.legal.title")}</LegalH3>
              <LegalP>{t("sections.legal.description")}</LegalP>
              <LegalList
                items={[
                  t("sections.legal.items.contract"),
                  t("sections.legal.items.consent"),
                  t("sections.legal.items.legalObligation"),
                  t("sections.legal.items.legitimateInterests"),
                  t("sections.legal.items.idCheck"),
                ]}
              />
            </>
          ),
        },
        {
          id: "third-party-services",
          title: t("sections.thirdParty.title"),
          content: (
            <>
              <LegalP>{t("sections.thirdParty.description")}</LegalP>
              <LegalP>{t("sections.thirdParty.aiNotice")}</LegalP>
              <LegalP>{t("sections.thirdParty.transfers")}</LegalP>
              <LegalP>
                {t("sections.thirdParty.transferClauses", {
                  email: supportEmail,
                })}
              </LegalP>
              <LegalP>{t("sections.thirdParty.transferExceptions")}</LegalP>
              {PROCESSOR_GROUPS.map((group) => (
                <Div key={group.id} className="flex flex-col gap-3">
                  <P className="mt-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    {t(`sections.thirdParty.groups.${group.id}`)}
                  </P>
                  <Ul className="flex flex-col gap-3">
                    {group.processors.map((processor) => (
                      <Li
                        key={processor.id}
                        className="rounded-xl border border-border bg-card p-4 text-sm leading-relaxed text-foreground/85"
                      >
                        <Div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <Span className="text-base font-semibold text-foreground">
                            {processor.name}
                          </Span>
                          <Span className="text-muted-foreground">
                            {t(
                              `sections.thirdParty.providers.${processor.id}.location`,
                            )}
                          </Span>
                        </Div>
                        <Div className="mt-2 grid gap-x-4 gap-y-1 sm:grid-cols-[9rem_minmax(0,1fr)]">
                          <Span className="font-medium text-foreground">
                            {t("sections.thirdParty.labels.purpose")}
                          </Span>
                          <Span>
                            {t(
                              `sections.thirdParty.providers.${processor.id}.purpose`,
                            )}
                          </Span>
                          <Span className="font-medium text-foreground">
                            {t("sections.thirdParty.labels.data")}
                          </Span>
                          <Span>
                            {t(
                              `sections.thirdParty.providers.${processor.id}.data`,
                            )}
                          </Span>
                        </Div>
                        {isRequestProcessor(processor.id) && (
                          <Div className="mt-1 grid gap-x-4 gap-y-1 sm:grid-cols-[9rem_minmax(0,1fr)]">
                            <Span className="font-medium text-foreground">
                              {t("sections.thirdParty.labels.training")}
                            </Span>
                            <Span>
                              {t(
                                `sections.thirdParty.providers.${processor.id}.training`,
                              )}
                            </Span>
                          </Div>
                        )}
                        <ExternalLink
                          href={processor.privacyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-block font-medium text-primary underline-offset-4 hover:underline"
                        >
                          {t("sections.thirdParty.labels.privacyPolicy")}
                        </ExternalLink>
                      </Li>
                    ))}
                  </Ul>
                </Div>
              ))}
            </>
          ),
        },
        {
          id: "ai-training",
          title: t("sections.training.title"),
          content: (
            <>
              <LegalP>{t("sections.training.ours")}</LegalP>
              <LegalP>{t("sections.training.providers")}</LegalP>
              <LegalP>{t("sections.training.optOut")}</LegalP>
            </>
          ),
        },
        {
          id: "retention",
          title: t("sections.retention.title"),
          content: (
            <>
              <LegalP>{t("sections.retention.description")}</LegalP>
              <LegalList
                items={[
                  t("sections.retention.items.account"),
                  t("sections.retention.items.idCheck"),
                  t("sections.retention.items.deletion"),
                  t("sections.retention.items.backups"),
                  t("sections.retention.items.guestMedia"),
                  t("sections.retention.items.leads"),
                  t("sections.retention.items.logs"),
                  t("sections.retention.items.billing"),
                ]}
              />
            </>
          ),
        },
        {
          id: "security",
          title: t("sections.security.title"),
          content: (
            <>
              <LegalP>{t("sections.security.description")}</LegalP>
              <LegalP>{t("sections.security.certificates")}</LegalP>
            </>
          ),
        },
        {
          id: "your-rights",
          title: t("sections.rights.title"),
          content: (
            <>
              <LegalP>{t("sections.rights.description")}</LegalP>
              <LegalList
                items={[
                  t("sections.rights.items.access"),
                  t("sections.rights.items.correction"),
                  t("sections.rights.items.deletion"),
                  t("sections.rights.items.restriction"),
                  t("sections.rights.items.portability"),
                  t("sections.rights.items.complaint"),
                ]}
              />
              <LegalP>
                {t("sections.rights.request")}{" "}
                <ExternalLink
                  href={`mailto:${supportEmail}`}
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  {supportEmail}
                </ExternalLink>
              </LegalP>
            </>
          ),
        },
        {
          id: "right-to-object",
          title: t("sections.rights.objectionTitle"),
          content: <LegalP>{t("sections.rights.objection")}</LegalP>,
        },
        {
          id: "business-customers",
          title: t("sections.business.title"),
          content: (
            <>
              <LegalP>{t("sections.business.description", { appName })}</LegalP>
              <LegalP>
                <Link
                  href={`/${locale}/story/dpa`}
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  {t("sections.business.link")}
                </Link>
              </LegalP>
            </>
          ),
        },
        {
          id: "cookies",
          title: t("sections.cookies.title"),
          content: <LegalP>{t("sections.cookies.description")}</LegalP>,
        },
        {
          id: "visit-measurement",
          title: t("sections.visitMeasurement.title"),
          content: (
            <>
              <LegalP>{t("sections.visitMeasurement.details")}</LegalP>
              <LegalP>{t("sections.visitMeasurement.purpose")}</LegalP>
              <LegalP>{t("sections.visitMeasurement.objection")}</LegalP>
              {visitMeasurementOff ? (
                <LegalP>{t("sections.visitMeasurement.saved")}</LegalP>
              ) : (
                <FormElement
                  action={`/${locale}/story/privacy-policy?visit-measurement=stop`}
                  method="post"
                >
                  <Button type="submit" variant="outline">
                    {t("sections.visitMeasurement.action")}
                  </Button>
                </FormElement>
              )}
            </>
          ),
        },
        {
          id: API_ID_CHECK_PRIVACY_ANCHOR,
          title: t("sections.apiIdCheck.title"),
          content: (
            <>
              <LegalP>{t("sections.apiIdCheck.details")}</LegalP>
              <LegalP>{t("sections.apiIdCheck.review")}</LegalP>
              <LegalP>{t("sections.apiIdCheck.aiReview")}</LegalP>
              <LegalP>{t("sections.apiIdCheck.provider")}</LegalP>
              <LegalP>{t("sections.apiIdCheck.purpose")}</LegalP>
              <LegalP>{t("sections.apiIdCheck.rights")}</LegalP>
              <LegalP>{t("sections.apiIdCheck.withdrawal")}</LegalP>
              <LegalP>{t("sections.apiIdCheck.retention")}</LegalP>
            </>
          ),
        },
        {
          id: "guest-media",
          title: t("sections.guestMedia.title"),
          content: <LegalP>{t("sections.guestMedia.description")}</LegalP>,
        },
        {
          id: "third-party-sites",
          title: t("sections.thirdPartySites.title"),
          content: <LegalP>{t("sections.thirdPartySites.description")}</LegalP>,
        },
        {
          id: "children",
          title: t("sections.children.title"),
          content: (
            <>
              <LegalP>{t("sections.children.description")}</LegalP>
              <LegalP>{t("sections.children.consent")}</LegalP>
              <LegalP>{t("sections.children.adult")}</LegalP>
            </>
          ),
        },
        {
          id: "changes",
          title: t("sections.changes.title"),
          content: <LegalP>{t("sections.changes.description")}</LegalP>,
        },
        {
          id: "contact",
          title: configT("group.contact.title"),
          content: (
            <>
              <LegalP>
                {t("sections.controller.description", {
                  operator: configT("group.responsiblePerson.name"),
                  address: configT("group.address.addressIn1Line"),
                })}
              </LegalP>
              <LegalP>
                {configT("group.contact.description")}{" "}
                <ExternalLink
                  href={`mailto:${supportEmail}`}
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  {supportEmail}
                </ExternalLink>
              </LegalP>
            </>
          ),
        },
        {
          id: "gdpr",
          title: t("sections.gdpr.title"),
          content: <LegalP>{t("sections.gdpr.description")}</LegalP>,
        },
      ]}
    />
  );
}

export default async function PrivacyPolicyPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
