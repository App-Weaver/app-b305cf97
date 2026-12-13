"use client";

import { useEffect, useState } from "react";
import { RefreshCw, X } from "lucide-react";

const BUILD_VERSION = process.env.NEXT_PUBLIC_APP_VERSION || "";
const CHECK_INTERVAL_MS = 60_000;

export function UpdateNotice() {
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV === "development") return;
    if (!BUILD_VERSION) return;

    let cancelled = false;

    const checkVersion = async () => {
      try {
        const res = await fetch("/api/version", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as { version?: string };
        const serverVersion = typeof data.version === "string" ? data.version.trim() : "";
        if (!cancelled && serverVersion && serverVersion !== BUILD_VERSION) {
          setUpdateAvailable(true);
        }
      } catch {
        // Stay silent when the check fails
      }
    };

    const intervalId = window.setInterval(checkVersion, CHECK_INTERVAL_MS);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        checkVersion();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  if (!updateAvailable || dismissed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-slide-up fixed bottom-4 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-center justify-between gap-2 rounded-2xl border border-[#1C1528]/15 bg-[#1C1528] px-3.5 py-2.5 text-white shadow-xl"
    >
      <span className="text-xs font-semibold">A new update is available.</span>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="btn-tactile inline-flex min-h-[34px] items-center gap-1 rounded-xl bg-[#FF5A36] px-3 py-1 text-xs font-extrabold text-white cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Refresh</span>
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss update notice"
          className="btn-tactile flex h-8 w-8 items-center justify-center rounded-xl text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
