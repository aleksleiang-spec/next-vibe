"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { Button } from "next-vibe/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "next-vibe/ui/components/dialog";
import { Div } from "next-vibe/ui/components/div";
import { Link } from "next-vibe/ui/components/link";
import { P } from "next-vibe/ui/components/typography";
import type { JSX } from "react";

import { isDefaultFolderId } from "../../../config";
import { scopedTranslation } from "../i18n";
import { getFolderAccessContent } from "./folder-access-content";

interface FolderAccessModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  folderId: string;
  locale: CountryLanguage;
}

export function FolderAccessModal({
  open,
  onOpenChange,
  folderId,
  locale,
}: FolderAccessModalProps): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const { title, explanation, folderName } = isDefaultFolderId(folderId)
    ? getFolderAccessContent(folderId, t)
    : {
        title: t("widget.accessModal.title"),
        explanation: "",
        folderName: t("widget.accessModal.title"),
      };

  // Construct proper locale-aware routes
  const loginUrl: `/${CountryLanguage}/user/login` = `/${locale}/user/login`;
  const signupUrl: `/${CountryLanguage}/user/signup` = `/${locale}/user/signup`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {t("widget.accessModal.requiresAccount", {
              folderName,
            })}
          </DialogDescription>
        </DialogHeader>

        <Div className="py-4">
          <P className="text-sm text-muted-foreground leading-relaxed">
            {explanation}
          </P>
        </Div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="w-full sm:w-auto"
          >
            {t("widget.accessModal.close")}
          </Button>
          <Div className="flex gap-2 w-full sm:w-auto">
            <Link href={loginUrl} className="flex-1 sm:flex-none">
              <Button variant="outline" className="w-full">
                {t("widget.accessModal.loginButton")}
              </Button>
            </Link>
            <Link href={signupUrl} className="flex-1 sm:flex-none">
              <Button className="w-full">
                {t("widget.accessModal.signupButton")}
              </Button>
            </Link>
          </Div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
