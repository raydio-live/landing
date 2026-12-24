import type { ReactNode } from "react";
import Link from "next/link";
import { RaydioWordmark } from "./logo";

/** The bar on pages that aren't the home page: the logo, and one way on. */
export function PageHeader({ children }: { children: ReactNode }) {
  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="-m-2 flex items-center rounded-lg p-2" aria-label="Raydio home">
          <RaydioWordmark />
        </Link>
        {children}
      </div>
    </header>
  );
}
