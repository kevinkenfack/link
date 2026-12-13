import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from "@/components/ui/drawer";
import { getSheetItem, localize, translate, type Language, type SiteLink } from "./site-data";

function DetailLink({
  link,
  language,
  sponsored,
}: {
  link: SiteLink;
  language: Language;
  sponsored: boolean;
}) {
  const [saved, setSaved] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  let host = "";
  try {
    host = new URL(link.url).hostname.replace(/^www\./, "");
  } catch {
    // Le lien relatif de la fiche contact possède déjà son propre détail.
  }

  return (
    <li>
      <Button asChild variant="outline" className="e6-sheet-link e6-card">
        <a
          href={link.url}
          target={link.sameTab ? undefined : "_blank"}
          rel={sponsored ? "noopener sponsored" : "noopener"}
          onClick={() => {
            if (link.done) {
              setSaved(true);
              if (timer.current) clearTimeout(timer.current);
              timer.current = setTimeout(() => setSaved(false), 2600);
            }
          }}
        >
          <span>
            {saved
              ? link.done
              : link.label
                ? localize(link.label, language)
                : translate(language, `link_${link.kind}`)}
          </span>
          <span>{localize(link.detail, language) || host}</span>
        </a>
      </Button>
    </li>
  );
}

export function DetailsDrawer({
  sheetKey,
  open,
  onOpenChange,
  language,
  returnFocus,
}: {
  sheetKey: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  language: Language;
  returnFocus: HTMLElement | null;
}) {
  const item = getSheetItem(sheetKey, language);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setCopied(false);
    setCopyError(false);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [sheetKey, open]);

  const t = (key: string) => translate(language, key);

  async function copy() {
    if (!item?.code) return;
    let success = false;
    try {
      await navigator.clipboard.writeText(item.code);
      success = true;
    } catch {
      const area = document.createElement("textarea");
      area.value = item.code;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        success = document.execCommand("copy");
      } finally {
        area.remove();
      }
    }
    setCopyError(!success);
    setCopied(success);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      direction="bottom"
      onAnimationEnd={(isOpen) => {
        if (!isOpen) returnFocus?.focus();
      }}
    >
      <DrawerContent className="e6-drawer">
        {item && (
          <div className="e6-drawer-scroll">
            <DrawerClose asChild>
              <Button type="button" variant="secondary" size="sm" className="e6-sheet-close">
                {t("close")}
              </Button>
            </DrawerClose>
            <div className="e6-sheet-head">
              <span className="e6-sheet-icon e6-pocket">
                <img src={`/${item.icon}`} alt="" width="64" height="64" />
              </span>
              <div>
                <DrawerTitle className="e6-sheet-title">{item.name}</DrawerTitle>
                <p className="e6-sheet-subtitle">
                  {localize(item.subtitle || item.platforms, language)}
                </p>
              </div>
            </div>
            <DrawerDescription className="e6-sheet-description">
              {localize(item.description, language)}
            </DrawerDescription>
            {item.code && (
              <Button
                type="button"
                variant="outline"
                className="e6-sheet-code e6-key"
                onClick={copy}
                aria-label={`${t("copy")} ${item.code}`}
              >
                <span>{t("code")}</span>
                <strong>{item.code}</strong>
                <span>{t(copied ? "copied" : "copy")}</span>
              </Button>
            )}
            {copyError && (
              <p role="status" className="e6-sheet-error">
                {language === "fr"
                  ? "Copie impossible. Sélectionne le code pour le copier."
                  : "Could not copy. Select the code to copy it."}
              </p>
            )}
            <ul className="e6-sheet-links">
              {item.links.map((link) => (
                <DetailLink
                  key={link.url}
                  link={link}
                  language={language}
                  sponsored={sheetKey?.startsWith("collab:") ?? false}
                />
              ))}
            </ul>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  );
}
