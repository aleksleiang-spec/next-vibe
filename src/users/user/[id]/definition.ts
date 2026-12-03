/**
 * Individual User API Route Definition
 * Defines endpoints for specific user operations
 */

import { dateSchema } from "next-vibe/core/definition/common.schema";
import { createEndpoint } from "next-vibe/core/definition/create-i18n";
// // leadId schema not needed - using z.uuid() directly // TODO: Remove if not needed
import {
  EndpointErrorTypes,
  FieldDataType,
  LayoutType,
  Methods,
  WidgetType,
} from "next-vibe/core/definition/enums";
import { UserPermissionRole, UserRole } from "next-vibe/identity/roles/enum";
import { lazyWidget } from "next-vibe/unified-ui/_shared/lazy-widget";
import { customWidgetObject } from "next-vibe/unified-ui/_shared/utils";
import {
  backButton,
  objectField,
  requestResponseField,
  requestUrlPathParamsField,
  requestUrlPathParamsResponseField,
  responseArrayField,
  responseField,
  submitButton,
} from "next-vibe/unified-ui/_shared/utils-i18n";
import { z } from "zod";

import { PayerFilter } from "../../list/enum";
import {
  USER_DELETE_ALIAS,
  USER_UPDATE_ALIAS,
  USER_VIEW_ALIAS,
} from "./constants";
import { scopedTranslation } from "./i18n";

const UserDeleteContainer = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.UserDeleteContainer })),
);
const UserDetailContainer = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.UserDetailContainer })),
);
const UserEditContainer = lazyWidget(() =>
  import("./widget").then((m) => ({ default: m.UserEditContainer })),
);

/**
 * Get User Endpoint Definition
 */
const { GET } = createEndpoint({
  scopedTranslation,
  method: Methods.GET,
  path: ["users", "user", "[id]"],
  aliases: [USER_VIEW_ALIAS] as const,
  ui: {
    kind: "record",
    recordOf: "customer",
    scope: "platform",
    answer: { steady: "id.widget.recordAnswer" },
  },
  title: "id.get.title" as const,
  titleShort: "id.get.titleShort" as const,
  description: "id.get.description" as const,
  icon: "user",
  category: "account",
  subCategory: "manageUsers",
  tags: ["tag" as const],
  allowedRoles: [UserRole.ADMIN] as const,

  fields: customWidgetObject({
    render: UserDetailContainer,
    usage: { request: "urlPathParams", response: true } as const,
    children: {
      backButton: backButton(scopedTranslation, {
        usage: { response: true },
      }),
      // === URL PARAMS ===
      id: requestUrlPathParamsField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.ENTITY_PICKER,
        listEndpoint: async () =>
          (await import("@/users/list/definition")).default.GET,
        labelField: "email",
        label: "id.get.id.label" as const,
        description: "id.get.id.description" as const,
        placeholder: "id.get.id.placeholder" as const,
        columns: 12,
        schema: z.guid(),
      }),

      // === USER PROFILE INFORMATION ===
      userProfile: objectField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        title: "id.get.response.userProfile.title" as const,
        description: "id.get.response.userProfile.description" as const,
        layoutType: LayoutType.GRID,
        columns: 2,
        usage: { response: true },
        children: {
          basicInfo: objectField(scopedTranslation, {
            type: WidgetType.CONTAINER,
            title: "id.get.response.userProfile.basicInfo.title" as const,
            description:
              "id.get.response.userProfile.basicInfo.description" as const,
            layoutType: LayoutType.VERTICAL,
            usage: { response: true },
            children: {
              id: responseField(scopedTranslation, {
                type: WidgetType.TEXT,
                content:
                  "id.get.response.userProfile.basicInfo.id.content" as const,
                schema: z.guid().describe("User unique identifier"),
              }),
              email: responseField(scopedTranslation, {
                type: WidgetType.TEXT,
                content:
                  "id.get.response.userProfile.basicInfo.email.content" as const,
                schema: z.email().describe("User's email address"),
              }),
              privateName: responseField(scopedTranslation, {
                type: WidgetType.TEXT,
                content:
                  "id.get.response.userProfile.basicInfo.privateName.content" as const,
                schema: z.string().describe("User's private name"),
              }),
              publicName: responseField(scopedTranslation, {
                type: WidgetType.TEXT,
                content:
                  "id.get.response.userProfile.basicInfo.publicName.content" as const,
                schema: z.string().describe("User's public name"),
              }),
            },
          }),
        },
      }),

      // === ACCOUNT STATUS ===
      accountStatus: objectField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        title: "id.get.response.accountStatus.title" as const,
        description: "id.get.response.accountStatus.description" as const,
        layoutType: LayoutType.GRID,
        columns: 2,
        usage: { response: true },
        children: {
          isActive: responseField(scopedTranslation, {
            type: WidgetType.BADGE,
            text: "id.get.response.accountStatus.isActive.content" as const,
            schema: z.boolean().describe("Account active status"),
          }),
          emailVerified: responseField(scopedTranslation, {
            type: WidgetType.BADGE,
            text: "id.get.response.accountStatus.emailVerified.content" as const,
            schema: z.boolean().describe("Email verification status"),
          }),
          stripeCustomerId: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content:
              "id.get.response.accountStatus.stripeCustomerId.content" as const,
            schema: z.string().nullable().describe("Stripe customer ID"),
          }),
          userRoles: responseArrayField(scopedTranslation, {
            type: WidgetType.CONTAINER,
            child: objectField(scopedTranslation, {
              type: WidgetType.CONTAINER,
              layoutType: LayoutType.HORIZONTAL,
              usage: { response: true },
              children: {
                id: responseField(scopedTranslation, {
                  type: WidgetType.TEXT,
                  content:
                    "id.get.response.accountStatus.userRoles.content" as const,
                  schema: z.uuid().describe("Role ID"),
                }),
                role: responseField(scopedTranslation, {
                  type: WidgetType.BADGE,
                  text: "id.get.response.accountStatus.userRoles.content" as const,
                  schema: z.enum(UserPermissionRole),
                }),
              },
            }),
          }),
        },
      }),

      // === TIMESTAMPS ===
      timestamps: objectField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        title: "id.get.response.timestamps.title" as const,
        description: "id.get.response.timestamps.description" as const,
        layoutType: LayoutType.GRID,
        columns: 2,
        usage: { response: true },
        children: {
          createdAt: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            label: "id.get.response.timestamps.createdAt.content" as const,
            schema: dateSchema.describe("Account creation date"),
          }),
          updatedAt: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            label: "id.get.response.timestamps.updatedAt.content" as const,
            schema: dateSchema.describe("Last update date"),
          }),
        },
      }),

      // === REFERRAL INFO ===
      referralInfo: objectField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        title: "id.get.response.referralInfo.title" as const,
        description: "id.get.response.referralInfo.description" as const,
        layoutType: LayoutType.GRID,
        columns: 2,
        usage: { response: true },
        children: {
          referredByUserId: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content:
              "id.get.response.referralInfo.referredByUserId.content" as const,
            schema: z.string().nullable(),
          }),
          referredByCode: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content:
              "id.get.response.referralInfo.referredByCode.content" as const,
            schema: z.string().nullable(),
          }),
          totalReferrals: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content:
              "id.get.response.referralInfo.totalReferrals.content" as const,
            schema: z.coerce.number(),
          }),
          earningsByUnit: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content: "id.widget.earned" as const,
            schema: z
              .array(
                z.object({
                  unit: z.string(),
                  confirmed: z.number().int(),
                  pending: z.number().int(),
                }),
              )
              .optional(),
          }),
          totalEarnedCents: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content:
              "id.get.response.referralInfo.totalEarnedCents.content" as const,
            schema: z.coerce.number(),
          }),
          confirmedEarnedCents: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content:
              "id.get.response.referralInfo.confirmedEarnedCents.content" as const,
            schema: z.coerce.number(),
          }),
          pendingEarnedCents: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content:
              "id.get.response.referralInfo.pendingEarnedCents.content" as const,
            schema: z.coerce.number(),
          }),
        },
      }),

      // === ENGAGEMENT & CREDITS ===
      engagement: objectField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        title: "id.get.response.engagement.title" as const,
        description: "id.get.response.engagement.description" as const,
        layoutType: LayoutType.GRID,
        columns: 2,
        usage: { response: true },
        children: {
          creditBalance: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content:
              "id.get.response.engagement.creditBalance.content" as const,
            schema: z.coerce.number(),
          }),
          freeAllowance: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content:
              "id.get.response.engagement.freeAllowance.content" as const,
            schema: z.coerce.number(),
          }),
          lifetimeCreditsSpent: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content:
              "id.get.response.engagement.lifetimeCreditsSpent.content" as const,
            schema: z.coerce.number(),
          }),
          favoritesCount: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content:
              "id.get.response.engagement.favoritesCount.content" as const,
            schema: z.coerce.number(),
          }),
          customSkillsCount: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content:
              "id.get.response.engagement.customSkillsCount.content" as const,
            schema: z.coerce.number(),
          }),
          paymentsCount: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content:
              "id.get.response.engagement.paymentsCount.content" as const,
            schema: z.coerce.number(),
          }),
          creditEntriesCount: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content:
              "id.get.response.engagement.creditEntriesCount.content" as const,
            schema: z.coerce.number(),
          }),
          threadsCount: responseField(scopedTranslation, {
            type: WidgetType.TEXT,
            content: "id.get.response.engagement.threadsCount.content" as const,
            schema: z.coerce.number(),
          }),
          newsletterConsent: responseField(scopedTranslation, {
            type: WidgetType.BADGE,
            text: "id.get.response.engagement.newsletterConsent.content" as const,
            schema: z.boolean(),
          }),
          hasConfirmedNewsletter: responseField(scopedTranslation, {
            type: WidgetType.BADGE,
            text: "id.get.response.engagement.hasConfirmedNewsletter.content" as const,
            schema: z.boolean(),
          }),
        },
      }),

      leadId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "id.get.response.leadId.content" as const,
        schema: z.uuid().nullable(),
      }),
      email: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "id.get.response.email.content" as const,
        schema: z.email(),
      }),
      privateName: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "id.get.response.privateName.content" as const,
        schema: z.string(),
      }),
      publicName: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "id.get.response.publicName.content" as const,
        schema: z.string(),
      }),
      emailVerified: responseField(scopedTranslation, {
        type: WidgetType.BADGE,
        text: "id.get.response.emailVerified.content" as const,
        schema: z.boolean(),
      }),
      isActive: responseField(scopedTranslation, {
        type: WidgetType.BADGE,
        text: "id.get.response.isActive.content" as const,
        schema: z.boolean(),
      }),
      stripeCustomerId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "id.get.response.stripeCustomerId.content" as const,
        schema: z.string().nullable(),
      }),
      userRoles: responseArrayField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        child: objectField(scopedTranslation, {
          type: WidgetType.CONTAINER,
          layoutType: LayoutType.HORIZONTAL,
          usage: { response: true },
          children: {
            id: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "id.get.response.userRoles.content" as const,
              schema: z.uuid(),
            }),
            role: responseField(scopedTranslation, {
              type: WidgetType.BADGE,
              text: "id.get.response.userRoles.content" as const,
              schema: z.enum(UserPermissionRole),
            }),
          },
        }),
      }),
      createdAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "id.get.response.createdAt.content" as const,
        schema: dateSchema,
      }),
      updatedAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "id.get.response.updatedAt.content" as const,
        schema: dateSchema,
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "id.get.errors.unauthorized.title" as const,
      description: "id.get.errors.unauthorized.description" as const,
    },
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "id.get.errors.validation.title" as const,
      description: "id.get.errors.validation.description" as const,
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "id.get.errors.forbidden.title" as const,
      description: "id.get.errors.forbidden.description" as const,
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "id.get.errors.notFound.title" as const,
      description: "id.get.errors.notFound.description" as const,
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "id.get.errors.conflict.title" as const,
      description: "id.get.errors.conflict.description" as const,
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "id.get.errors.network.title" as const,
      description: "id.get.errors.network.description" as const,
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "id.get.errors.unsavedChanges.title" as const,
      description: "id.get.errors.unsavedChanges.description" as const,
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "id.get.errors.server.title" as const,
      description: "id.get.errors.server.description" as const,
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "id.get.errors.unknown.title" as const,
      description: "id.get.errors.unknown.description" as const,
    },
  },
  successTypes: {
    title: "id.get.success.title" as const,
    description: "id.get.success.description" as const,
  },

  examples: {
    urlPathParams: {
      default: {
        id: "123e4567-e89b-12d3-a456-426614174000",
      },
    },
    responses: {
      default: {
        userProfile: {
          basicInfo: {
            id: "123e4567-e89b-12d3-a456-426614174000",
            email: "john.doe@example.com",
            privateName: "John Doe",
            publicName: "John D.",
          },
        },
        accountStatus: {
          isActive: true,
          emailVerified: true,
          stripeCustomerId: null,
          userRoles: [
            {
              id: "48649767-c92b-4c41-9d28-e64e3d6c34d6",
              role: UserRole.CUSTOMER,
            },
          ],
        },
        timestamps: {
          createdAt: "2023-01-01T00:00:00.000Z",
          updatedAt: "2023-01-01T00:00:00.000Z",
        },
        referralInfo: {
          referredByUserId: null,
          referredByCode: null,
          totalReferrals: 0,
          totalEarnedCents: 0,
          confirmedEarnedCents: 0,
          pendingEarnedCents: 0,
        },
        engagement: {
          creditBalance: 0,
          freeAllowance: 70,
          lifetimeCreditsSpent: 0,
          favoritesCount: 0,
          customSkillsCount: 0,
          paymentsCount: 0,
          creditEntriesCount: 0,
          threadsCount: 0,
          newsletterConsent: false,
          hasConfirmedNewsletter: false,
        },
        // Backward compatibility fields
        leadId: null,
        email: "john.doe@example.com",
        privateName: "John Doe",
        publicName: "John D.",
        emailVerified: true,
        isActive: true,
        stripeCustomerId: null,
        userRoles: [
          {
            id: "48649767-c92b-4c41-9d28-e64e3d6c34d6",
            role: UserRole.CUSTOMER,
          },
        ],
        createdAt: "2023-01-01T00:00:00.000Z",
        updatedAt: "2023-01-01T00:00:00.000Z",
      },
    },
  },
});

/**
 * Update User Endpoint Definition
 */
const { PUT } = createEndpoint({
  scopedTranslation,
  method: Methods.PUT,
  path: ["users", "user", "[id]"],
  aliases: [USER_UPDATE_ALIAS] as const,
  title: "id.put.title" as const,
  titleShort: "id.put.titleShort" as const,
  description: "id.put.description" as const,
  icon: "user-check" as const,
  category: "account",
  subCategory: "manageUsers",
  tags: ["tag" as const],
  allowedRoles: [UserRole.ADMIN] as const,

  options: {
    mutationOptions: {
      onSuccess: async (data) => {
        const { apiClient } = await import("next-vibe/unified-ui/hooks/store");
        const listDefinition = await import("../../list/definition");

        // Optimistically update user in list
        for (const payer of [undefined, ...Object.values(PayerFilter)]) {
          apiClient.updateEndpointData(
            listDefinition.default.GET,
            data.logger,
            (oldData) => {
              if (!oldData?.success) {
                return oldData;
              }
              return {
                success: true,
                data: {
                  ...oldData.data,
                  users: oldData.data.users.map((u) =>
                    u.id === data.pathParams.id
                      ? {
                          ...u,
                          email: data.responseData.email ?? u.email,
                          privateName:
                            data.responseData.privateName ?? u.privateName,
                          publicName:
                            data.responseData.publicName ?? u.publicName,
                          isActive: data.responseData.isActive ?? u.isActive,
                          emailVerified:
                            data.responseData.emailVerified ?? u.emailVerified,
                          isBanned: data.responseData.isBanned ?? u.isBanned,
                        }
                      : u,
                  ),
                },
              };
            },
            { requestData: { payer } },
          );
        }
        await apiClient.refetchEndpoint(GET, data.logger, {
          urlPathParams: { id: data.pathParams.id },
        });
        // Admin detail view shows ban state, roles and profile: refresh it
        const viewDefinition = await import("../../view/definition");
        await apiClient.refetchEndpoint(viewDefinition.GET, data.logger, {
          requestData: { userId: data.pathParams.id },
        });
      },
    },
  },

  fields: customWidgetObject({
    render: UserEditContainer,
    usage: { request: "data&urlPathParams", response: true } as const,
    children: {
      backButton: backButton(scopedTranslation, {
        usage: { request: "data", response: true },
      }),

      // === URL PARAMS ===
      id: requestUrlPathParamsResponseField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.ENTITY_PICKER,
        listEndpoint: async () =>
          (await import("@/users/list/definition")).default.GET,
        labelField: "email",
        label: "id.put.id.label" as const,
        description: "id.put.id.description" as const,
        placeholder: "id.put.id.placeholder" as const,
        columns: 12,
        schema: z.guid(),
      }),

      // === BASIC INFORMATION ===
      email: requestResponseField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.EMAIL,
        label: "id.put.email.label" as const,
        description: "id.put.email.description" as const,
        placeholder: "id.put.email.placeholder" as const,
        columns: 6,
        schema: z
          .string()
          .email()
          .transform((val) => val.toLowerCase().trim())
          .optional(),
      }),
      privateName: requestResponseField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "id.put.privateName.label" as const,
        description: "id.put.privateName.description" as const,
        columns: 6,
        schema: z
          .string()
          .min(1)
          .max(255)
          .transform((val) => val.trim())
          .optional(),
      }),
      publicName: requestResponseField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "id.put.publicName.label" as const,
        description: "id.put.publicName.description" as const,
        columns: 6,
        schema: z
          .string()
          .min(1)
          .max(255)
          .transform((val) => val.trim())
          .optional(),
      }),

      // === ADMINISTRATIVE SETTINGS ===
      emailVerified: requestResponseField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "id.put.emailVerified.label" as const,
        description: "id.put.emailVerified.description" as const,
        columns: 6,
        schema: z.boolean().optional(),
      }),
      isActive: requestResponseField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "id.put.isActive.label" as const,
        description: "id.put.isActive.description" as const,
        columns: 6,
        schema: z.boolean().optional(),
      }),
      leadId: requestResponseField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.ENTITY_PICKER,
        listEndpoint: async () =>
          (await import("@/leads/list/definition")).default.GET,
        labelField: "email",
        label: "id.put.leadId.label" as const,
        description: "id.put.leadId.description" as const,
        columns: 6,
        schema: z.uuid().nullable().optional(),
      }),

      // === BAN SETTINGS ===
      isBanned: requestResponseField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.BOOLEAN,
        label: "id.put.isBanned.label" as const,
        description: "id.put.isBanned.description" as const,
        columns: 6,
        schema: z.boolean().optional(),
      }),
      bannedReason: requestResponseField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.TEXT,
        label: "id.put.bannedReason.label" as const,
        description: "id.put.bannedReason.description" as const,
        columns: 6,
        schema: z.string().nullable().optional(),
      }),

      // === RESPONSE-ONLY FIELDS ===
      stripeCustomerId: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "id.put.response.stripeCustomerId.content" as const,
        schema: z.string().nullable(),
      }),
      userRoles: responseArrayField(scopedTranslation, {
        type: WidgetType.CONTAINER,
        child: objectField(scopedTranslation, {
          type: WidgetType.CONTAINER,
          layoutType: LayoutType.HORIZONTAL,
          usage: { response: true },
          children: {
            id: responseField(scopedTranslation, {
              type: WidgetType.TEXT,
              label: "id.put.response.userRoles.content" as const,
              schema: z.uuid(),
            }),
            role: responseField(scopedTranslation, {
              type: WidgetType.BADGE,
              text: "id.put.response.userRoles.content" as const,
              schema: z.enum(UserPermissionRole),
            }),
          },
        }),
      }),
      createdAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "id.put.response.createdAt.content" as const,
        schema: dateSchema,
      }),
      updatedAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "id.put.response.updatedAt.content" as const,
        schema: dateSchema,
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "id.put.errors.unauthorized.title" as const,
      description: "id.put.errors.unauthorized.description" as const,
    },
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "id.put.errors.validation.title" as const,
      description: "id.put.errors.validation.description" as const,
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "id.put.errors.forbidden.title" as const,
      description: "id.put.errors.forbidden.description" as const,
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "id.put.errors.notFound.title" as const,
      description: "id.put.errors.notFound.description" as const,
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "id.put.errors.conflict.title" as const,
      description: "id.put.errors.conflict.description" as const,
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "id.put.errors.server.title" as const,
      description: "id.put.errors.server.description" as const,
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "id.put.errors.network.title" as const,
      description: "id.put.errors.network.description" as const,
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "id.put.errors.unsavedChanges.title" as const,
      description: "id.put.errors.unsavedChanges.description" as const,
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "id.put.errors.unknown.title" as const,
      description: "id.put.errors.unknown.description" as const,
    },
  },

  examples: {
    urlPathParams: {
      default: {
        id: "123e4567-e89b-12d3-a456-426614174000",
      },
    },
    requests: {
      default: {
        privateName: "John Doe",
        publicName: "John D.",
        isActive: true,
        isBanned: false,
        bannedReason: null,
      },
    },
    responses: {
      default: {
        id: "123e4567-e89b-12d3-a456-426614174000",
        leadId: null,
        email: "john.doe@example.com",
        privateName: "John Doe",
        publicName: "John D.",
        emailVerified: true,
        isActive: true,
        isBanned: false,
        bannedReason: null,
        stripeCustomerId: null,
        userRoles: [
          {
            id: "48649767-c92b-4c41-9d28-e64e3d6c34d6",
            role: UserRole.CUSTOMER,
          },
        ],
        createdAt: "2023-01-01T00:00:00.000Z",
        updatedAt: "2023-01-01T00:00:00.000Z",
      },
    },
  },
  successTypes: {
    title: "id.put.success.title" as const,
    description: "id.put.success.description" as const,
  },
});

/**
 * Delete User Endpoint Definition
 */
const { DELETE } = createEndpoint({
  scopedTranslation,
  method: Methods.DELETE,
  path: ["users", "user", "[id]"],
  aliases: [USER_DELETE_ALIAS] as const,
  title: "id.delete.title" as const,
  titleShort: "id.delete.titleShort" as const,
  description: "id.delete.description" as const,
  icon: "user-x" as const,
  category: "account",
  subCategory: "manageUsers",
  tags: ["tag" as const],
  allowedRoles: [UserRole.ADMIN] as const,

  options: {
    mutationOptions: {
      onSuccess: async (data) => {
        const { apiClient } = await import("next-vibe/unified-ui/hooks/store");
        const listDefinition = await import("../../list/definition");

        // Optimistically remove deleted user from list
        for (const payer of [undefined, ...Object.values(PayerFilter)]) {
          apiClient.updateEndpointData(
            listDefinition.default.GET,
            data.logger,
            (oldData) => {
              if (!oldData?.success || !oldData.data.users.some((u) => u.id === data.pathParams.id)) {
                return oldData;
              }
              return {
                success: true,
                data: {
                  ...oldData.data,
                  users: oldData.data.users.filter(
                    (u) => u.id !== data.pathParams.id,
                  ),
                  summary: {
                    ...oldData.data.summary,
                    totalCount: Math.max(0, oldData.data.summary.totalCount - 1),
                  },
                },
              };
            },
            { requestData: { payer } },
          );
        }
      },
    },
  },

  fields: customWidgetObject({
    render: UserDeleteContainer,
    usage: { request: "urlPathParams", response: true } as const,
    children: {
      backButton: backButton(scopedTranslation, {
        usage: { response: true },
      }),
      // === URL PARAMS ===
      id: requestUrlPathParamsField(scopedTranslation, {
        type: WidgetType.FORM_FIELD,
        fieldType: FieldDataType.ENTITY_PICKER,
        listEndpoint: async () =>
          (await import("@/users/list/definition")).default.GET,
        labelField: "email",
        label: "id.delete.id.label" as const,
        description: "id.delete.id.description" as const,
        placeholder: "id.delete.id.placeholder" as const,
        helpText: "id.delete.id.helpText" as const,
        columns: 12,
        schema: z.guid(),
      }),

      // === SUBMIT BUTTON ===
      submitButton: submitButton(scopedTranslation, {
        label: "id.delete.submitButton.label" as const,
        loadingText: "id.delete.submitButton.loadingText" as const,
        icon: "trash",
        variant: "destructive",
        usage: { request: "urlPathParams" },
      }),

      // === RESPONSE ===
      success: responseField(scopedTranslation, {
        type: WidgetType.BADGE,
        text: "id.delete.response.deletionResult.success.content" as const,
        schema: z.boolean().describe("Whether the deletion was successful"),
      }),
      message: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "id.delete.response.deletionResult.message.content" as const,
        schema: z.string().describe("Human-readable result message"),
      }),
      deletedAt: responseField(scopedTranslation, {
        type: WidgetType.TEXT,
        label: "id.delete.response.deletionResult.deletedAt.content" as const,
        schema: dateSchema.describe("When the user was deleted"),
      }),
    },
  }),

  errorTypes: {
    [EndpointErrorTypes.UNAUTHORIZED]: {
      title: "id.delete.errors.unauthorized.title" as const,
      description: "id.delete.errors.unauthorized.description" as const,
    },
    [EndpointErrorTypes.VALIDATION_FAILED]: {
      title: "id.delete.errors.validation.title" as const,
      description: "id.delete.errors.validation.description" as const,
    },
    [EndpointErrorTypes.FORBIDDEN]: {
      title: "id.delete.errors.forbidden.title" as const,
      description: "id.delete.errors.forbidden.description" as const,
    },
    [EndpointErrorTypes.NOT_FOUND]: {
      title: "id.delete.errors.notFound.title" as const,
      description: "id.delete.errors.notFound.description" as const,
    },
    [EndpointErrorTypes.CONFLICT]: {
      title: "id.delete.errors.conflict.title" as const,
      description: "id.delete.errors.conflict.description" as const,
    },
    [EndpointErrorTypes.SERVER_ERROR]: {
      title: "id.delete.errors.server.title" as const,
      description: "id.delete.errors.server.description" as const,
    },
    [EndpointErrorTypes.NETWORK_ERROR]: {
      title: "id.delete.errors.network.title" as const,
      description: "id.delete.errors.network.description" as const,
    },
    [EndpointErrorTypes.UNSAVED_CHANGES]: {
      title: "id.delete.errors.unsavedChanges.title" as const,
      description: "id.delete.errors.unsavedChanges.description" as const,
    },
    [EndpointErrorTypes.UNKNOWN_ERROR]: {
      title: "id.delete.errors.unknown.title" as const,
      description: "id.delete.errors.unknown.description" as const,
    },
  },

  examples: {
    urlPathParams: {
      default: {
        id: "123e4567-e89b-12d3-a456-426614174000",
      },
    },
    responses: {
      default: {
        success: true,
        message: "User successfully deleted",
        deletedAt: "2024-01-07T14:30:00.000Z",
      },
    },
  },
  successTypes: {
    title: "id.delete.success.title" as const,
    description: "id.delete.success.description" as const,
  },
});

// Extract types using the new enhanced system

export type UserGetResponseOutput = typeof GET.types.ResponseOutput;
export type UserGetUrlParamsTypeOutput = typeof GET.types.UrlVariablesOutput;

export type UserPutRequestOutput = typeof PUT.types.RequestOutput;
export type UserPutResponseOutput = typeof PUT.types.ResponseOutput;
export type UserPutUrlParamsTypeOutput = typeof PUT.types.UrlVariablesOutput;

export type UserDeleteResponseOutput = typeof DELETE.types.ResponseOutput;
export type UserDeleteUrlParamsTypeOutput =
  typeof DELETE.types.UrlVariablesOutput;

/**
 * Export definitions
 */
const definitions = {
  GET,
  PUT,
  DELETE,
} as const;

export default definitions;
