import "server-only";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import type { EndpointLogger } from "next-vibe/logger/types";

import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";

import { ReferralRepository } from "../../../repository";
import type { ManualPayoutRequest, ManualPayoutResponse } from "./definition";

export class ManualPayoutRepository {
  static async record(
    data: ManualPayoutRequest,
    adminUserId: string,
    locale: CountryLanguage,
    logger: EndpointLogger,
  ): Promise<ResponseType<ManualPayoutResponse>> {
    const { t: creditsT } = creditsScopedTranslation.scopedT(locale);

    return ReferralRepository.recordManualPayout(
      data,
      adminUserId,
      logger,
      creditsT,
      locale,
    );
  }
}
