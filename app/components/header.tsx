"use client";

import { useEffect, useState } from "react";
import { APP_LABEL } from "../lib/plan";
import { PLAY_STORE_URL } from "../lib/store";
import { RaydioWordmark } from "./logo";
import { ButtonLink } from "./ui/button";
import { Ion } from "./ui/ionicons";

const navLinks = [
  { id: "how-it-works", label: "How it works" },
  { id: "reports", label: "Reports" },
  { id: "ask", label: "Ask" },
  { id: "radio", label: "Radio" },
  { id: "plan", label: "Free plan" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  // Close on Escape or once the full nav is on screen, and hold the page still
  // behind the open menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => desktop.matches && setOpen(false);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#top" className="-m-2 flex items-center rounded-lg p-2" aria-label="Raydio home">
          <RaydioWordmark />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="inline-flex min-h-11 items-center rounded-lg px-4 pt-0.5 text-[1.0625rem] font-medium text-ink transition-colors hover:bg-mist"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href={PLAY_STORE_URL} external size="sm">
            {/* The narrowest phones have no room for the full label. */}
            <span className="min-[24rem]:hidden">Get the app</span>
            <span className="max-[24rem]:hidden">{APP_LABEL}</span>
          </ButtonLink>
          <button
            type="button"
            className="-mr-2 grid size-11 place-items-center rounded-lg text-ink transition-colors hover:bg-mist lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Ion name={open ? "close" : "menu-outline"} size={26} />
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        hidden={!open}
        aria-label="Mobile"
        className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] bg-white lg:hidden"
      >
        <ul className="container-page pt-4">
          {navLinks.map((link) => (
            <li key={link.id} className="border-b border-line">
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="flex min-h-16 items-center justify-between text-h3 font-semibold text-ink"
              >
                {link.label}
                <Ion name="arrow-forward" size={22} className="text-primary" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
