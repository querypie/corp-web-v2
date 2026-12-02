"use client";

import { Play, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import type { Locale } from "@/constants/i18n";
import styles from "./AiGatewayIntro.module.css";

const introSrc = "/assets/pages/solutions/ai-gateway/aig-intro.html";
const playerColorTokens = [
  "--color-bg-modal", "--color-bg-hover", "--color-border", "--color-border-strong",
  "--color-fg", "--color-mute", "--color-brand",
];

export default function AiGatewayIntro({ copy, locale }: { copy: { action: string; title: string; close: string }; locale: Locale }) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [open, setOpen] = useState(false);

  function syncPlayerColors() {
    if (!dialogRef.current || !frameRef.current?.contentWindow) return;
    const dialogStyles = getComputedStyle(dialogRef.current);
    const colors = Object.fromEntries(playerColorTokens.map(token => [token, dialogStyles.getPropertyValue(token).trim()]));
    // The sandboxed player has an opaque origin and cannot inherit the dialog's CSS variables.
    frameRef.current.contentWindow.postMessage({ type: "aig-intro:colors", colors }, "*");
  }

  useEffect(() => {
    if (!open) return;
    function dismissFromPlayer(event: MessageEvent) {
      const player = frameRef.current?.contentWindow;
      if (player && event.source === player && event.origin === "null" && event.data === "aig-intro:dismiss") {
        dialogRef.current?.close();
      }
    }
    window.addEventListener("message", dismissFromPlayer);
    return () => window.removeEventListener("message", dismissFromPlayer);
  }, [open]);

  return <>
    <Button
      aria-haspopup="dialog"
      arrow={false}
      onClick={() => { dialogRef.current?.showModal(); setOpen(true); }}
      size="large"
      style="full"
      variant="secondary"
    >
      <Play aria-hidden="true" className="h-4 w-4" />
      {copy.action}
    </Button>
    <dialog
      aria-labelledby={titleId}
      className={`theme-dark ${styles.dialog}`}
      data-lenis-prevent
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      onClose={() => setOpen(false)}
      ref={dialogRef}
    >
      <header className="flex h-12 items-center justify-between gap-2 px-3 sm:px-4">
        <h2 className="m-0 text-sm font-medium" id={titleId}>{copy.title}</h2>
        <Button
          aria-label={copy.close}
          arrow={false}
          className="w-10 shrink-0 !bg-transparent !p-0 hover:!bg-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
          onClick={() => dialogRef.current?.close()}
          style="full"
          variant="secondary"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </Button>
      </header>
      {open && <iframe className={styles.player} onLoad={syncPlayerColors} ref={frameRef} sandbox="allow-scripts" src={`${introSrc}?lang=${locale}`} title={copy.title} />}
    </dialog>
  </>;
}
