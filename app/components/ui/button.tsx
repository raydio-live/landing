import type { ReactNode } from "react";

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
  children,
}: {
  href: string;
  variant?: "primary" | "secondary" | "light" | "navy";
  size?: "md" | "sm";
  external?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`.trim()}
    >
      {children}
    </a>
  );
}
