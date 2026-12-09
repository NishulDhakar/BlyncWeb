"use client";

import { useState } from "react";
import { Download, Share } from "lucide-react";
import { usePWAInstall } from "@/hooks/usePWAInstall";

/** Quiet "install app" link. Renders nothing where install is not possible. */
export default function HeroInstall() {
  const { canInstall, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled || (!canInstall && !isIOS)) return null;

  return (
    <div className="mt-5">
      <button
        type="button"
        onClick={canInstall ? install : () => setShowIOSGuide((v) => !v)}
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <Download aria-hidden="true" className="size-4" />
        Install the app
      </button>

      {showIOSGuide && isIOS && (
        <div className="mt-2 w-full max-w-sm rounded-xl border border-border bg-card p-4 text-left shadow-sm">
          <p className="text-sm font-semibold text-foreground">Install Blync on your iPhone</p>
          <ol className="mt-2 space-y-1.5 text-sm leading-6 text-muted-foreground">
            <li>
              1. Tap the <Share aria-label="share" className="inline size-4 text-foreground" /> button in Safari.
            </li>
            <li>2. Choose Add to Home Screen.</li>
            <li>3. Tap Add, then open Blync from your home screen.</li>
          </ol>
          <button
            type="button"
            onClick={() => setShowIOSGuide(false)}
            className="mt-2 min-h-11 text-sm font-semibold text-foreground"
          >
            Got it
          </button>
        </div>
      )}
    </div>
  );
}
