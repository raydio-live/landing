import Link from "next/link";
import { CONTACT_EMAIL } from "../lib/plan";
import { RaydioWordmark } from "./logo";

const links = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Reports", href: "/#reports" },
  { label: "Ask", href: "/#ask" },
  { label: "Radio", href: "/#radio" },
  { label: "Free plan", href: "/#plan" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Delete account", href: "/delete-account" },
  { label: "For AI assistants", href: "/llms.txt" },
];

export function Footer({ className = "" }: { className?: string }) {
  return (
    <footer className={`bg-white text-foreground ${className}`.trim()}>
      <div className="container-page flex flex-col gap-10 py-14 lg:flex-row lg:justify-between lg:gap-20">
        <div className="shrink-0">
          <Link href="/" className="-m-2 inline-flex rounded-lg p-2" aria-label="Raydio home">
            <RaydioWordmark />
          </Link>
          <p className="mt-3">
            <a href={`mailto:${CONTACT_EMAIL}`} className="link inline-flex min-h-11 items-center text-body">
              {CONTACT_EMAIL}
            </a>
          </p>
          <p className="mt-2 text-caption text-muted">&copy; {new Date().getFullYear()} Raydio</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 sm:grid-cols-3 lg:gap-x-16">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-body text-muted transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
