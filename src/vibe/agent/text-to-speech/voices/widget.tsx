"use client";

import { Alert, AlertDescription } from "next-vibe/ui/components/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "next-vibe/ui/components/alert-dialog";
import { Audio as AudioPlayer } from "next-vibe/ui/components/audio";
import { Button, buttonVariants } from "next-vibe/ui/components/button";
import { Checkbox } from "next-vibe/ui/components/checkbox";
import { Div } from "next-vibe/ui/components/div";
import { EmptyBlock } from "next-vibe/ui/components/empty-block";
import { ChevronLeft } from "next-vibe/ui/components/icons/ChevronLeft";
import { Mic } from "next-vibe/ui/components/icons/Mic";
import { Plus } from "next-vibe/ui/components/icons/Plus";
import { Trash2 } from "next-vibe/ui/components/icons/Trash2";
import { Input } from "next-vibe/ui/components/input";
import { Label } from "next-vibe/ui/components/label";
import { LoadingBlock } from "next-vibe/ui/components/loading-block";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "next-vibe/ui/components/select";
import { Span } from "next-vibe/ui/components/span";
import { StatusPill } from "next-vibe/ui/components/status-pill";
import { P } from "next-vibe/ui/components/typography";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import {
  useWidgetContext,
  useWidgetForm,
  useWidgetLocale,
  useWidgetLogger,
  useWidgetNavigation,
  useWidgetPlatform,
  useWidgetResponse,
  useWidgetResponseOnly,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { useApiMutation } from "next-vibe/unified-ui/hooks/use-api-mutation";
import { EndpointsPage } from "next-vibe/unified-ui/renderers/web/EndpointsPage";
import { TextFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/text-field/widget";
import { TextareaFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/textarea-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import { type JSX, useId, useState } from "react";

import { formatCreditAmount } from "@/products/credit-money";

import { resolveMediaSrc } from "../../chat/storage/media-src";
import { ModelSelectionType } from "../../skills/enum";
import { DEFAULT_TTS_VOICE_ID } from "../constants";
import type { VoiceModelSelection } from "../models";
import voiceEndpoints from "./[id]/definition";
import {
  VOICE_SAMPLE_ACCEPT,
  VOICE_SAMPLE_MAX_SECONDS,
  VOICE_SAMPLE_MIN_SECONDS,
  VOICES_PER_USER_MAX,
} from "./constants";
import type { CustomVoiceItem } from "./definition";
import voicesEndpoints from "./definition";
import { useMyVoices } from "./hooks";
import { scopedTranslation } from "./i18n";

/** Reads a clip's length in the browser (no upload needed). */
function measureClip(
  file: File,
  onDone: (seconds: number | null) => void,
): void {
  if (typeof Audio === "undefined" || typeof URL === "undefined") {
    onDone(null);
    return;
  }
  const url = URL.createObjectURL(file);
  const probe = new Audio();
  probe.preload = "metadata";
  const finish = (seconds: number | null): void => {
    URL.revokeObjectURL(url);
    onDone(seconds);
  };
  probe.addEventListener("loadedmetadata", () => {
    finish(
      Number.isFinite(probe.duration) && probe.duration > 0
        ? Math.round(probe.duration * 10) / 10
        : null,
    );
  });
  probe.addEventListener("error", () => finish(null));
  probe.src = url;
}

function VoiceRow({
  voice,
  busy,
  onReadAloud,
  onDelete,
}: {
  voice: CustomVoiceItem;
  busy: boolean;
  onReadAloud: () => void;
  onDelete: () => void;
}): JSX.Element {
  const locale = useWidgetLocale();
  const { t } = scopedTranslation.scopedT(locale);
  const src = resolveMediaSrc(voice.sampleUrl);
  return (
    <Div className="flex flex-col gap-2 px-4 py-3" data-voice-id={voice.id}>
      <Div className="flex items-start gap-3">
        <Span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Mic className="h-4 w-4" />
        </Span>
        <Div className="min-w-0 flex-1">
          <Div className="flex flex-wrap items-center gap-2">
            <Span className="truncate text-sm font-medium">{voice.name}</Span>
            {voice.blocked && (
              <StatusPill
                status="blocked"
                variant="danger"
                label={t("widget.blockedBadge")}
              />
            )}
            {voice.readAloud && !voice.blocked && (
              <StatusPill
                status="readAloud"
                variant="success"
                label={t("widget.readAloudBadge")}
              />
            )}
          </Div>
          <Span className="block text-xs text-muted-foreground">
            {`${t("widget.seconds", { seconds: voice.sampleSeconds.toLocaleString(locale) })} · ${t("widget.created", { date: new Date(voice.createdAt).toLocaleDateString(locale) })}`}
          </Span>
          <Span className="block truncate font-mono text-[10px] text-muted-foreground">
            {t("widget.voiceId", { id: voice.id })}
          </Span>
          {voice.blocked && (
            <Span className="block text-xs text-destructive">
              {voice.blockedReason
                ? t("errors.blocked", { reason: voice.blockedReason })
                : t("errors.blockedNoReason")}
            </Span>
          )}
        </Div>
      </Div>
      <AudioPlayer
        src={src}
        controls
        preload="none"
        className="h-9 w-full min-w-0"
      />
      <Div className="flex flex-wrap gap-2">
        {!voice.blocked && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-9"
            disabled={busy}
            onClick={onReadAloud}
          >
            {voice.readAloud
              ? t("widget.stopReadAloud")
              : t("widget.useForReadAloud")}
          </Button>
        )}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="min-h-9 gap-1.5 text-muted-foreground hover:text-destructive"
          disabled={busy}
          aria-label={t("widget.deleteTitle", { name: voice.name })}
          onClick={onDelete}
        >
          <Trash2 className="h-4 w-4" aria-hidden />
          {t("widget.delete")}
        </Button>
      </Div>
    </Div>
  );
}

/** GET: the voice list with add, read-aloud, delete and report actions. */
export function MyVoicesWidget(): JSX.Element {
  const data = useWidgetValue<typeof voicesEndpoints.GET>();
  const response = useWidgetResponse();
  const { endpointMutations } = useWidgetContext();
  const { push: navigate, pop, canGoBack } = useWidgetNavigation();
  const locale = useWidgetLocale();
  const logger = useWidgetLogger();
  const user = useWidgetUser();
  const { t } = scopedTranslation.scopedT(locale);
  const update = useApiMutation(
    voiceEndpoints.PATCH,
    logger,
    user,
    voiceEndpoints.PATCH.options?.mutationOptions,
  );
  const removal = useApiMutation(
    voiceEndpoints.DELETE,
    logger,
    user,
    voiceEndpoints.DELETE.options?.mutationOptions,
  );
  const [pendingDelete, setPendingDelete] = useState<CustomVoiceItem | null>(
    null,
  );
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    failed: boolean;
    message: string;
  } | null>(null);

  const header = (
    <WidgetHeader
      title={t("list.title")}
      backButton={
        canGoBack ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={(): void => {
              pop();
            }}
            className="-ml-1 gap-1.5"
          >
            <ChevronLeft className="h-4 w-4" />
            {t("widget.back")}
          </Button>
        ) : undefined
      }
    />
  );

  if (user.isPublic) {
    return (
      <WidgetShell layout="page">
        {header}
        <EmptyBlock
          icon={<Mic />}
          title={t("widget.signIn")}
          message={t("widget.signInHint")}
        />
      </WidgetShell>
    );
  }

  if (response?.success === false) {
    return (
      <WidgetShell layout="page">
        {header}
        <EmptyBlock
          icon={<Mic />}
          title={t("widget.loadFailed")}
          action={
            endpointMutations?.read
              ? {
                  label: t("widget.retry"),
                  onClick: () => void endpointMutations.read?.refetch(),
                }
              : undefined
          }
        />
      </WidgetShell>
    );
  }

  if (!data) {
    return (
      <WidgetShell layout="page">
        {header}
        <LoadingBlock message={t("widget.loading")} />
      </WidgetShell>
    );
  }

  const full = data.voices.length >= VOICES_PER_USER_MAX;
  const openUpload = (): void => {
    void (async (): Promise<void> => {
      const def = await import("./definition");
      navigate(def.default.POST, {
        renderInModal: true,
        popNavigationOnSuccess: 1,
        onSuccessCallback: () => {
          void endpointMutations?.read?.refetch();
        },
      });
    })();
  };
  const toggleReadAloud = async (voice: CustomVoiceItem): Promise<void> => {
    setBusyId(voice.id);
    setFeedback(null);
    const result = await update.mutateAsync({
      requestData: { readAloud: !voice.readAloud },
      urlPathParams: { id: voice.id },
    });
    setBusyId(null);
    setFeedback({
      failed: !result.success,
      message: result.success ? result.data.message : result.message,
    });
  };
  const confirmDelete = async (): Promise<void> => {
    const voice = pendingDelete;
    setPendingDelete(null);
    if (!voice) {
      return;
    }
    setBusyId(voice.id);
    setFeedback(null);
    const result = await removal.mutateAsync({
      urlPathParams: { id: voice.id },
    });
    setBusyId(null);
    setFeedback({
      failed: !result.success,
      message: result.success ? result.data.message : result.message,
    });
  };

  return (
    <WidgetShell className="gap-4">
      {header}
      <Div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <Div className="flex flex-col">
          <Span className="text-sm text-muted-foreground">
            {t("widget.count", {
              count: data.voices.length,
              max: VOICES_PER_USER_MAX,
            })}
          </Span>
          <Span className="text-xs text-muted-foreground">
            {t("widget.price", {
              credits: formatCreditAmount(
                data.creditsPer1000Characters,
                locale,
              ),
            })}
          </Span>
        </Div>
        <Button
          type="button"
          className="min-h-10 gap-1.5"
          disabled={full}
          onClick={openUpload}
        >
          <Plus className="h-4 w-4" />
          {t("widget.addVoice")}
        </Button>
      </Div>

      {feedback && (
        <Alert variant={feedback.failed ? "destructive" : "success"}>
          <AlertDescription>{feedback.message}</AlertDescription>
        </Alert>
      )}
      {full && (
        <Alert>
          <AlertDescription>
            {t("errors.limitReached", { max: VOICES_PER_USER_MAX })}
          </AlertDescription>
        </Alert>
      )}

      {data.voices.length === 0 ? (
        <EmptyBlock
          icon={<Mic />}
          title={t("widget.emptyTitle")}
          message={t("widget.emptyHint")}
          action={{ label: t("widget.addVoice"), onClick: openUpload }}
        />
      ) : (
        <Div className="flex flex-col divide-y divide-border overflow-hidden rounded-xl border bg-card">
          {data.voices.map((voice) => (
            <VoiceRow
              key={voice.id}
              voice={voice}
              busy={busyId !== null}
              onReadAloud={() => void toggleReadAloud(voice)}
              onDelete={() => setPendingDelete(voice)}
            />
          ))}
        </Div>
      )}

      {data.consent.acceptedAt && (
        <Span className="px-1 text-xs text-muted-foreground">
          {t("widget.consentAccepted", {
            date: new Date(data.consent.acceptedAt).toLocaleDateString(locale),
          })}
        </Span>
      )}

      <AlertDialog
        open={pendingDelete !== null}
        onOpenChange={(open) => {
          if (!open) {
            setPendingDelete(null);
          }
        }}
      >
        <AlertDialogContent className="w-[calc(100%-2rem)] rounded-xl">
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("widget.deleteTitle", { name: pendingDelete?.name ?? "" })}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("widget.deleteDescription")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="min-h-11">
              {t("widget.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              className={cn(
                buttonVariants({ variant: "destructive" }),
                "min-h-11",
              )}
              onClick={() => void confirmDelete()}
            >
              {t("widget.deleteConfirm")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </WidgetShell>
  );
}

/** POST: name, clip (length measured here), optional transcript, consent once. */
export function VoiceUploadWidget({
  field,
}: {
  field: (typeof voicesEndpoints.POST)["fields"];
}): JSX.Element {
  const form = useWidgetForm<typeof voicesEndpoints.POST>();
  const value = useWidgetValue<typeof voicesEndpoints.POST>();
  const responseOnly = useWidgetResponseOnly();
  const locale = useWidgetLocale();
  const logger = useWidgetLogger();
  const user = useWidgetUser();
  const { t } = scopedTranslation.scopedT(locale);
  const { consentAccepted } = useMyVoices(user, logger);
  const fileId = useId();
  const consentId = useId();
  const [measuring, setMeasuring] = useState(false);
  const [clipError, setClipError] = useState<string | null>(null);
  const seconds = form?.watch("sampleSeconds");
  const consent = form?.watch("consent") === true;

  if (responseOnly) {
    return value ? (
      <Alert variant="success">
        <AlertDescription>{t("upload.success.description")}</AlertDescription>
      </Alert>
    ) : (
      <Div />
    );
  }

  const onFile = (picked: File | undefined): void => {
    setClipError(null);
    form?.setValue("fileUpload.files", picked ? [picked] : [], {
      shouldDirty: true,
      shouldValidate: true,
    });
    if (!picked) {
      return;
    }
    if (!form?.getValues("name")) {
      form?.setValue("name", picked.name.replace(/\.[^.]+$/, "").slice(0, 60), {
        shouldDirty: true,
      });
    }
    setMeasuring(true);
    measureClip(picked, (measured) => {
      setMeasuring(false);
      if (measured === null) {
        setClipError(t("widget.durationUnknown"));
        return;
      }
      if (measured < VOICE_SAMPLE_MIN_SECONDS) {
        setClipError(
          t("errors.tooShort", { seconds: VOICE_SAMPLE_MIN_SECONDS }),
        );
      } else if (measured > VOICE_SAMPLE_MAX_SECONDS) {
        setClipError(
          t("errors.tooLong", { seconds: VOICE_SAMPLE_MAX_SECONDS }),
        );
      }
      form?.setValue("sampleSeconds", measured, {
        shouldDirty: true,
        shouldValidate: true,
      });
    });
  };

  const needsConsent = consentAccepted === false;

  return (
    <WidgetShell className="gap-4">
      <TextFieldWidget fieldName="name" field={field.children.name} />
      <Div className="flex flex-col gap-2">
        <Label htmlFor={fileId}>{t("upload.fields.files.label")}</Label>
        <Input
          id={fileId}
          type="file"
          accept={VOICE_SAMPLE_ACCEPT}
          className="h-auto min-h-16 rounded-xl border-dashed bg-muted/30 px-3 py-4 file:mr-3 file:rounded-md file:bg-secondary file:px-2 file:py-1"
          onChange={(event) => onFile(event.target.files?.[0])}
        />
        <Span className="text-xs text-muted-foreground">
          {t("upload.fields.files.description")}
        </Span>
        {measuring && (
          <Span className="text-xs text-muted-foreground">
            {t("widget.measuring")}
          </Span>
        )}
        {!measuring && !!seconds && clipError === null && (
          <Span className="text-xs text-muted-foreground">
            {t("widget.duration", { seconds: seconds.toLocaleString(locale) })}
          </Span>
        )}
        {clipError && (
          <Span className="text-xs text-destructive" role="alert">
            {clipError}
          </Span>
        )}
      </Div>
      <TextareaFieldWidget
        fieldName="transcript"
        field={{ ...field.children.transcript, rows: 3 }}
      />
      {needsConsent && (
        <Div className="flex flex-col gap-2 rounded-xl border bg-muted/30 p-3">
          <Span className="text-sm font-semibold">{t("consent.title")}</Span>
          <P className="m-0 text-sm leading-relaxed">{t("consent.text")}</P>
          <Div className="flex items-center gap-2">
            <Checkbox
              id={consentId}
              checked={consent}
              onCheckedChange={(checked) =>
                form?.setValue("consent", checked === true, {
                  shouldDirty: true,
                })
              }
            />
            <Label htmlFor={consentId} className="text-sm font-medium">
              {t("consent.accept")}
            </Label>
          </Div>
        </Div>
      )}
      <FormAlertWidget field={{}} />
      <SubmitButtonWidget<typeof voicesEndpoints.POST>
        field={{
          text: "widget.save",
          loadingText: "widget.saving",
          icon: "mic",
          variant: "primary",
        }}
      />
    </WidgetShell>
  );
}

const NO_CLONED_VOICE = "stock";

/**
 * Speech studio: pick one of the account's cloned voices (or none) and open
 * "My voices" in place to add, test or delete one.
 */
export function ClonedVoicePicker({
  value,
  onChange,
}: {
  value: string | undefined;
  onChange: (voiceId: string | undefined) => void;
}): JSX.Element | null {
  const locale = useWidgetLocale();
  const logger = useWidgetLogger();
  const user = useWidgetUser();
  const platform = useWidgetPlatform();
  const { t } = scopedTranslation.scopedT(locale);
  const { voices, available, creditsPer1000Characters } = useMyVoices(
    user,
    logger,
  );
  const [managing, setManaging] = useState(false);
  const id = useId();
  if (!available) {
    return null;
  }
  const selected = voices.some((voice) => voice.id === value)
    ? value
    : NO_CLONED_VOICE;
  return (
    <Div className="flex flex-col gap-2" data-testid="cloned-voice-picker">
      <Div className="flex flex-wrap items-end justify-between gap-2">
        <Label htmlFor={id}>{t("picker.label")}</Label>
        <Button
          type="button"
          variant="link"
          size="sm"
          className="h-auto p-0"
          onClick={() => setManaging((open) => !open)}
        >
          {managing ? t("picker.hide") : t("picker.manage")}
        </Button>
      </Div>
      {voices.length > 0 ? (
        <Select
          value={selected}
          onValueChange={(next) =>
            onChange(next === NO_CLONED_VOICE ? undefined : next)
          }
        >
          <SelectTrigger id={id} className="min-h-11 w-full rounded-lg">
            <SelectValue placeholder={t("picker.none")} />
          </SelectTrigger>
          <SelectContent position="popper" className="max-h-72">
            <SelectItem value={NO_CLONED_VOICE}>{t("picker.none")}</SelectItem>
            {voices.map((voice) => (
              <SelectItem key={voice.id} value={voice.id}>
                {voice.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : (
        <Span className="text-xs text-muted-foreground">
          {t("picker.hint")}
        </Span>
      )}
      {selected !== NO_CLONED_VOICE &&
        creditsPer1000Characters !== undefined && (
          <Span className="text-xs text-muted-foreground">
            {t("widget.price", {
              credits: formatCreditAmount(creditsPer1000Characters, locale),
            })}
          </Span>
        )}
      {managing && (
        <Div className="rounded-xl border p-2">
          <EndpointsPage
            logger={logger}
            endpoint={{ GET: voicesEndpoints.GET }}
            locale={locale}
            user={user}
            platform={platform}
          />
        </Div>
      )}
    </Div>
  );
}

/**
 * Skill and favorite editors: speak this skill's replies in one of the
 * account's cloned voices. Stored as `customVoiceId` on the manual voice
 * selection; the stock voice stays as what everyone else hears.
 * Hidden until the account has a cloned voice.
 */
export function ClonedVoiceSelectionPicker({
  selection,
  onChange,
}: {
  selection: VoiceModelSelection | null | undefined;
  onChange: (selection: VoiceModelSelection) => void;
}): JSX.Element | null {
  const logger = useWidgetLogger();
  const user = useWidgetUser();
  const { voices, available } = useMyVoices(user, logger);
  const manual =
    selection?.selectionType === ModelSelectionType.MANUAL
      ? selection
      : undefined;
  if (!available || (voices.length === 0 && !manual?.customVoiceId)) {
    return null;
  }
  return (
    <ClonedVoicePicker
      value={manual?.customVoiceId}
      onChange={(customVoiceId) =>
        onChange({
          ...manual,
          selectionType: ModelSelectionType.MANUAL,
          manualModelId: manual?.manualModelId ?? DEFAULT_TTS_VOICE_ID,
          customVoiceId,
        })
      }
    />
  );
}
