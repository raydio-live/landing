"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { PLAY_STORE_MARKET_URL, PLAY_STORE_PACKAGE, PLAY_STORE_URL } from "../lib/store";
import { CopyButton } from "./ui/copy-button";
import { Ion } from "./ui/ionicons";

const PACKAGE_NAME = PLAY_STORE_PACKAGE;
const APP_SCHEME = "raydio";
/** Matches Android join token rules: URL-safe, 8–64 chars. */
const TOKEN_RE = /^[A-Za-z0-9_-]{8,64}$/;

type Platform = "android" | "ios" | "other";

type JoinInviteProps = {
  token: string;
};

function isValidToken(token: string): boolean {
  return TOKEN_RE.test(token);
}

/**
 * Android intent: open verified App Link in the store package.
 * If the app is not installed, fall through to the Play Store listing.
 */
function androidIntentUrl(token: string): string {
  const path = `www.raydio.live/j/${encodeURIComponent(token)}`;
  const fallback = encodeURIComponent(PLAY_STORE_URL);
  return `intent://${path}#Intent;scheme=https;package=${PACKAGE_NAME};S.browser_fallback_url=${fallback};end`;
}

function customSchemeUrl(token: string): string {
  return `${APP_SCHEME}://j/${encodeURIComponent(token)}`;
}

function httpsAppLink(token: string): string {
  return `https://www.raydio.live/j/${encodeURIComponent(token)}`;
}

function readPlatform(): Platform {
  const ua = navigator.userAgent || "";
  if (/Android/i.test(ua)) return "android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
  return "other";
}

const noSubscribe = () => () => {};

/** The visitor's platform. The server (and first paint) assume "other". */
function usePlatform(): Platform {
  return useSyncExternalStore(noSubscribe, readPlatform, () => "other");
}

/** Same frame as the page's feature tiles: a white card on an 8px rim. */
function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[34rem] rounded-[1.75rem] bg-white p-2 shadow-raised">
      <div className="px-5 pb-6 pt-7 sm:px-8 sm:pb-8 sm:pt-9">{children}</div>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex h-8 items-center gap-2 rounded-full bg-brand-tint px-3.5 text-caption font-medium text-deep">
      <Ion name="radio-outline" size={15} className="text-primary" />
      {children}
    </p>
  );
}

function IphoneNote() {
  return (
    <p className="mt-6 flex gap-3 rounded-2xl bg-mist px-4 py-3.5 text-small text-muted">
      <Ion name="mic-outline" size={18} className="mt-0.5 shrink-0 text-primary" />
      <span>
        <span className="font-semibold text-heading">On iPhone?</span> The
        iPhone app is coming soon. Raydio is on Android today.
      </span>
    </p>
  );
}

export function JoinInvite({ token }: JoinInviteProps) {
  const valid = isValidToken(token);
  const platform = usePlatform();
  const [status, setStatus] = useState<"idle" | "opening" | "waiting">("idle");

  const webUrl = useMemo(() => httpsAppLink(token), [token]);
  const schemeUrl = useMemo(() => customSchemeUrl(token), [token]);

  const openPlayStore = useCallback(() => {
    // Prefer market:// on Android so the Play Store app opens when present.
    if (readPlatform() === "android") {
      window.location.href = PLAY_STORE_MARKET_URL;
      // Safety: if market:// is ignored, land on the HTTPS listing.
      window.setTimeout(() => {
        window.location.href = PLAY_STORE_URL;
      }, 800);
      return;
    }
    window.open(PLAY_STORE_URL, "_blank", "noopener,noreferrer");
  }, []);

  const tryOpenApp = useCallback(() => {
    if (!valid) return;
    setStatus("opening");

    // Verified App Links / Universal Links usually open the app before this
    // page loads; this covers browser and open-in-tab cases.
    if (readPlatform() === "android") {
      // browser_fallback_url → Play Store when the app is not installed.
      window.location.href = androidIntentUrl(token);
    } else {
      window.location.href = schemeUrl;
    }

    // If the app does not take focus, the visitor stays on this page.
    window.setTimeout(() => setStatus("waiting"), 1500);
  }, [schemeUrl, token, valid]);

  // Auto-attempt once on Android so invite links feel instant. Not on iPhone:
  // without the app, Safari answers a custom scheme with an error dialog.
  useEffect(() => {
    if (!valid || readPlatform() !== "android") return;
    // Small delay so the page paints first (better if the app is missing).
    const id = window.setTimeout(() => tryOpenApp(), 350);
    return () => window.clearTimeout(id);
  }, [tryOpenApp, valid]);

  if (!valid) {
    return (
      <Card>
        <Badge>Invite link</Badge>
        <h1 className="mt-6 text-balance text-title-sm font-semibold text-heading">
          This join link doesn&rsquo;t look right
        </h1>
        <p className="mt-4 text-pretty text-body text-muted">
          Invite codes are 8 to 64 characters: letters, numbers,{" "}
          <code className="rounded-md bg-mist px-1.5 py-0.5 font-mono text-[0.875em] text-deep">-</code>{" "}
          and{" "}
          <code className="rounded-md bg-mist px-1.5 py-0.5 font-mono text-[0.875em] text-deep">_</code>.
          Ask your teammate for a fresh link from the Raydio app.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            Go to raydio.live
          </Link>
          {platform !== "ios" && (
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Get it on Google Play
            </a>
          )}
        </div>
        {platform === "ios" && <IphoneNote />}
      </Card>
    );
  }

  return (
    <Card>
      <Badge>Channel invite</Badge>
      <h1 className="mt-6 text-balance text-title-sm font-semibold text-heading">
        You&rsquo;re invited to a Raydio channel
      </h1>
      <p className="mt-4 text-pretty text-body text-muted">
        {platform === "ios"
          ? "Open the link in Raydio to join and start talking."
          : "Open the app to join instantly. Don’t have Raydio yet? Install it from Google Play, then come back to this link."}
      </p>

      <div className="mt-7 rounded-[1.25rem] bg-[linear-gradient(180deg,#eef4ff,#f6f9ff)] p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-caption font-medium text-faint">Invite code</p>
            <p className="mt-1 truncate font-mono text-body font-medium text-heading">{token}</p>
          </div>
          <CopyButton
            text={token}
            label="Copy code"
            status="Invite code copied to clipboard"
            size="lg"
          />
        </div>
        <p className="mt-4 border-t border-line pt-4 text-small text-muted">
          Installed the app? Open it, tap{" "}
          <span className="font-semibold text-heading">Join with code</span> and
          paste this code.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <button type="button" onClick={tryOpenApp} className="btn-primary w-full">
          {status === "opening" ? "Opening Raydio…" : "Open in Raydio"}
        </button>
        {platform !== "ios" && (
          <button type="button" onClick={openPlayStore} className="btn-secondary w-full">
            {platform === "android" ? "Download on Google Play" : "Get it on Google Play"}
          </button>
        )}
      </div>

      {platform === "ios" && <IphoneNote />}

      {status === "waiting" && platform !== "ios" && (
        <div className="mt-6 border-t border-line pt-6" role="status">
          <p className="text-small text-muted">
            Nothing opened? You probably need the app first. Install Raydio from
            Google Play, then open this invite again to join the channel.
          </p>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-1 inline-flex min-h-11 items-center gap-1 text-small font-semibold text-primary"
          >
            Open Play Store listing
            <Ion
              name="arrow-forward"
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </a>
        </div>
      )}

      <p className="mt-8 break-all text-caption text-faint">{webUrl}</p>
    </Card>
  );
}
