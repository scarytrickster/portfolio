"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="flex flex-wrap items-center">
      <button
        type="button"
        onClick={copyEmail}
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm border border-divider px-3 text-sm font-medium transition-colors hover:bg-surface motion-reduce:transition-none"
      >
        {status === "copied" ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
        Copy email
      </button>
      <span role="status" className="text-sm text-secondary not-empty:sm:ml-3">
        {status === "copied" && "Email copied."}
        {status === "failed" && "Couldn’t copy. Select and copy the address manually."}
      </span>
    </div>
  );
}
