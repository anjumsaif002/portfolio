"use client";

import { useState } from "react";
import { Check, Copy } from "./icons";

// Copies text (e.g. the email address) and shows "Copied!" for 2 seconds.
export function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {}
      }}
      className="kicker inline-flex items-center gap-2 border border-line px-6 py-4 transition hover:border-fg"
    >
      {copied ? <Check width={14} height={14} className="text-accent" /> : <Copy width={14} height={14} />}
      {copied ? "Copied!" : label}
    </button>
  );
}
