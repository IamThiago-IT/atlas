"use client";

import { Share2 } from "lucide-react";
import { useState } from "react";

export function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url =
      typeof window !== "undefined"
        ? window.location.href
        : "https://privacy-atlas.local";
    const nav = navigator as Navigator & {
      share?: (data?: { title?: string; url?: string }) => Promise<void>;
    };

    try {
      if (nav.share) {
        await nav.share({ title: "Privacy Atlas", url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // user dismissed the share sheet / clipboard unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label="Share this document"
      title={copied ? "Link copied!" : "Share this document"}
      className="flex size-8 items-center justify-center rounded-[2px] border border-line/80 bg-white text-ink-soft transition-colors hover:bg-chip/60"
    >
      <Share2 className="size-3" strokeWidth={1.75} />
      {copied ? (
        <span className="sr-only">Link copied!</span>
      ) : null}
    </button>
  );
}
