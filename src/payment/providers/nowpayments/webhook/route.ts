// oxlint-disable boilerplate/route-pattern -- NOWPayments webhook uses raw Response handlers, cannot use endpointsHandler
/**
 * NOWPayments Webhook Route
 * Handles NOWPayments IPN (Instant Payment Notification) webhook events
 */

import "server-only";

import { coreEnv } from "next-vibe/core/env";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { parseError } from "next-vibe/core/utils/parse-error";
import { Environment } from "next-vibe/env/env-util";
import { describeHttpCaller } from "next-vibe/logger/http-refusal";
import { setHttpSecurityContext } from "next-vibe/logger/security-event";
import { createEndpointLogger } from "next-vibe/logger/server";
import { readEdgeRequestId } from "next-vibe/realtime/core/proxy-timing";
import { headers } from "next-vibe/ui/lib/headers";
import type { NextRequest } from "next-vibe/ui/lib/request";
import { NextResponse } from "next-vibe/ui/lib/request";

import { REQUEST_ID_HEADER_NAME } from "@/env/constants";

import { PaymentProvider } from "../../../enum";
import { PaymentRepository } from "../../../repository";
import { webhookRequestEvidence } from "../../webhook-request-evidence";

// Constants
const ERROR_MISSING_SIGNATURE = "Missing signature";
const ERROR_WEBHOOK_PROCESSING_FAILED = "Webhook processing failed";
const ERROR_INTERNAL_SERVER = "Internal server error";
const ERROR_METHOD_NOT_ALLOWED = "Method not allowed";

/**
 * POST handler for NOWPayments webhooks
 * Processes incoming IPN webhook events from NOWPayments
 */
export async function POST(
  request: NextRequest,
  context: { params: Promise<{ locale: CountryLanguage }> },
): Promise<NextResponse> {
  const { locale } = await context.params;
  const requestId = readEdgeRequestId(
    request.headers.get(REQUEST_ID_HEADER_NAME) ?? undefined,
  );
  const logger = createEndpointLogger(
    coreEnv.NODE_ENV === Environment.DEVELOPMENT,
    locale,
    requestId ? { requestId } : undefined,
  );
  setHttpSecurityContext(logger, request.headers, undefined, request);
  const { ip, ipSource } = describeHttpCaller(request);
  const httpCaller = { ip: ipSource === "ha-edge" ? ip : null, ipSource };

  try {
    logger.debug("payment.webhook.nowpayments.received");

    // Get the raw body
    const body = await request.text();

    // Get the NOWPayments signature from headers
    const headersList = await headers();
    const signature = headersList.get("x-nowpayments-sig");

    if (!signature) {
      logger.error("payment.webhook.nowpayments.signature.missing", {
        httpCaller,
        refusalDetail: webhookRequestEvidence(request.headers, body),
      });
      return NextResponse.json(
        { error: ERROR_MISSING_SIGNATURE },
        { status: 400 },
      );
    }

    // Process the webhook using the payment repository
    const result = await PaymentRepository.handleWebhook(
      body,
      signature,
      locale,
      logger,
      PaymentProvider.NOWPAYMENTS,
    );

    if (!result.success) {
      logger.error("payment.webhook.nowpayments.processing.failed", {
        errorKey: result.errorType.errorKey,
        httpCaller,
        refusalDetail: webhookRequestEvidence(request.headers, body),
      });
      return NextResponse.json(
        { error: ERROR_WEBHOOK_PROCESSING_FAILED },
        { status: 400 },
      );
    }

    logger.debug("payment.webhook.nowpayments.processed.success");
    return NextResponse.json({ received: true });
  } catch (error) {
    logger.error(
      "payment.webhook.nowpayments.handler.error",
      parseError(error),
    );
    return NextResponse.json({ error: ERROR_INTERNAL_SERVER }, { status: 500 });
  }
}

/**
 * GET handler - not allowed for webhooks
 */
export function GET(): NextResponse {
  return NextResponse.json(
    { error: ERROR_METHOD_NOT_ALLOWED },
    { status: 405 },
  );
}
