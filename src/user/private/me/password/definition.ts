/**
 * User Password API Endpoint Definition
 * Production-ready endpoint for user password update functionality
 */

import { translatedValueSchema } from "next-vibe/core/definition/common.schema";
import { createEndpoint } from "next-vibe/core/definition/create-i18n";
import {
  EndpointErrorTypes,
  FieldDataType,
  LayoutType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import { UserRole } from "next-vibe/identity/roles/enum";
import { lazyWidget } from "next-vibe/unified-ui/_shared/lazy-widget";
import { customWidgetObject } from "next-vibe/unified-ui/_shared/utils";
import {
  objectField,
  requestField,
  responseField,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { scopedTranslation } from "./i18n";

const PasswordChangeContainer = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.PasswordChangeContainer })),
);

const { POST } = createEndpoint({
  scopedTranslation,
  method: Methods.POST,
  path: ["user", "private", "me", "password"],
  title: "title",
  titleShort: "titleShort",
  description: "description",
  icon: "lock",
  category: "account",
  ui: {
    scope: "self",
    webPage: { path: "user/settings", openToolView: true },
  },
  tags: ["tag"],
  allowedRoles: [
    UserRole.CUSTOMER,
    UserRole.ADMIN,
    UserRole.PARTNER_ADMIN,
    UserRole.PARTNER_EMPLOYEE,
    UserRole.AI_TOOL_OFF,
  ] as const,
  fields: customWidgetObject({
    render: PasswordChangeContainer,
    usage: { request: "data", response: true } as const,
    children: {
      // === CURRENT PASSWORD VERIFICATION ===
      currentCredentials: objectField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        title: "groups.currentCredentials.title",
        description: "groups.currentCredentials.description",
        layoutType: LayoutType.GRID,
        columns: 12,
        usage: { request: "data" },
        children: {
          currentPassword: requestField(scopedTranslation, {
            type: WidgetType.FORM_FIELD,
            fieldType: FieldDataType.PASSWORD,
            label: "currentPassword.label",
            description: "currentPassword.description",
            placeholder: "currentPassword.placeholder",
            columns: 12,
            helpText: "currentPassword.description",
            schema: z.string().min(8, {
              message: "validation.currentPassword.minLength",
            }),
          }),
        },
      }),

      // === NEW PASSWORD SETUP ===
      newCredentials: objectField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        title: "groups.newCredentials.title",
        description: "groups.newCredentials.description",
        layoutType: LayoutType.GRID,
        columns: 12,
        usage: { request: "data" },
        children: {
          newPassword: requestField(scopedTranslation, {
            type: WidgetType.FORM_FIELD,
            fieldType: FieldDataType.PASSWORD,
            label: "newPassword.label",
            description: "newPassword.description",
            placeholder: "newPassword.placeholder",
            columns: 12,
            helpText: "newPassword.description",
            schema: z.string().min(8, {
              message: "validation.newPassword.minLength",
            }),
          }),

          confirmPassword: requestField(scopedTranslation, {
            type: WidgetType.FORM_FIELD,
            fieldType: FieldDataType.PASSWORD,
            label: "confirmPassword.label",
            description: "confirmPassword.description",
            placeholder: "confirmPassword.placeholder",
            columns: 12,
            helpText: "confirmPassword.description",
            schema: z.string().min(8, {
              message: "validation.confirmPassword.minLength",
            }),
          }),
        },
      }),

      // === RESPONSE FIELD ===
      response: objectField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        title: "response.title",
        description: "response.description",
        layoutType: LayoutType.GRID,
        columns: 12,
        usage: { response: true },
        children: {
          success: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            label: "response.success",
            schema: z.boolean(),
          }),
          message: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            label: "response.message",
            schema: translatedValueSchema,
          }),
          securityTip: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            label: "response.securityTip",
            schema: translatedValueSchema.optional(),
          }),
          nextSteps: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            label: "response.nextSteps.item",
            schema: z.array(translatedValueSchema),
          }),
        },
      }),
    },
  }),

  // === ERROR HANDLING ===
  errorTypes: {
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "errors.validation.title",
      description: "errors.validation.description",
    },
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "errors.unauthorized.title",
      description: "errors.unauthorized.description",
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "errors.server.title",
      description: "errors.server.description",
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "errors.unknown.title",
      description: "errors.unknown.description",
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "errors.network.title",
      description: "errors.network.description",
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "errors.forbidden.title",
      description: "errors.forbidden.description",
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "errors.notFound.title",
      description: "errors.notFound.description",
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "errors.unsavedChanges.title",
      description: "errors.unsavedChanges.description",
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "errors.conflict.title",
      description: "errors.conflict.description",
    },
  },

  // === SUCCESS HANDLING ===
  successTypes: {
    title: "success.title",
    description: "success.description",
  },

  // === EXAMPLES ===
  examples: {
    requests: {
      default: {
        currentCredentials: {
          currentPassword: "currentPassword123",
        },
        newCredentials: {
          newPassword: "newPassword456",
          confirmPassword: "newPassword456",
        },
      },
      failed: {
        currentCredentials: {
          currentPassword: "wrongPassword",
        },
        newCredentials: {
          newPassword: "newPassword456",
          confirmPassword: "newPassword456",
        },
      },
      weakPassword: {
        currentCredentials: {
          currentPassword: "currentPassword123",
        },
        newCredentials: {
          newPassword: "weak",
          confirmPassword: "weak",
        },
      },
    },
    responses: {
      default: {
        response: {
          success: true,
          message: "Password changed successfully",
          securityTip:
            "Consider enabling two-factor authentication for additional security",
          nextSteps: [
            "Log out from other devices",
            "Update stored passwords",
            "Enable 2FA if not already active",
          ],
        },
      },
      failed: {
        response: {
          success: false,
          message: "Password change failed. Current password may be incorrect.",
          nextSteps: [
            "Verify your current password",
            "Use password reset if needed",
            "Contact support if issues persist",
          ],
        },
      },
      weakPassword: {
        response: {
          success: false,
          message: "New password does not meet security requirements",
          securityTip:
            "Use a mix of uppercase, lowercase, numbers, and special characters",
          nextSteps: [
            "Choose a stronger password",
            "Consider using a password manager",
          ],
        },
      },
    },
  },
});

// Export types as required by migration guide
export type PasswordPostRequestInput = typeof POST.types.RequestInput;
export type PasswordPostRequestOutput = typeof POST.types.RequestOutput;
export type PasswordPostResponseInput = typeof POST.types.ResponseInput;
export type PasswordPostResponseOutput = typeof POST.types.ResponseOutput;

const passwordEndpoints = { POST };

export default passwordEndpoints;
