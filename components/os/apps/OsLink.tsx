import { type ReactNode } from "react";
import styles from "../PolowaOS.module.css";

interface OsLinkProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "alt" | "blue";
}

export function OsExternalLink({ href, children, variant = "solid" }: OsLinkProps) {
  const cls = [styles.btn, variant === "alt" ? styles.btnAlt : "", variant === "blue" ? styles.btnBlue : ""]
    .filter(Boolean)
    .join(" ");
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
