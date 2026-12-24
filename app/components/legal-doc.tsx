import type { ReactNode } from "react";
import Link from "next/link";
import { Footer } from "./footer";
import { PageHeader } from "./page-header";

type LegalDocProps = {
  title: string;
  lastUpdated: string;
  children: ReactNode;
};

export function LegalDoc({ title, lastUpdated, children }: LegalDocProps) {
  return (
    <div className="bg-white">
      <PageHeader>
        <Link href="/" className="link inline-flex min-h-11 items-center text-small">
          Back to home
        </Link>
      </PageHeader>

      <main className="container-page pb-20 pt-10 sm:pt-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-balance text-title font-bold text-heading">{title}</h1>
          <p className="mt-4 text-body text-muted">Last updated {lastUpdated}</p>
          <div className="legal-prose mt-10 border-t-2 border-mist pt-10">{children}</div>
        </div>
      </main>

      <Footer className="border-t-2 border-mist" />
    </div>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mt-10 border-t-2 border-mist pt-8 first:mt-0 first:border-t-0 first:pt-0">
      <h2 className="text-h3 font-bold text-heading">
        {title}
      </h2>
      <div className="mt-4 space-y-3 text-body text-muted">
        {children}
      </div>
    </section>
  );
}
