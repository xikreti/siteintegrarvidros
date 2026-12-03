"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, type ReactNode } from "react";
import styles from "./services-menu.module.css";

export interface ServiceMenuItem {
  label: string;
  href: string;
}

export function ServicesMenu({
  items,
  summaryClassName,
  children,
  mobile = false,
}: {
  items: readonly ServiceMenuItem[];
  summaryClassName?: string;
  children?: ReactNode;
  mobile?: boolean;
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const pathname = usePathname();

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  function isCurrent(href: string) {
    return pathname?.replace(/\/$/, "") === href.replace(/\/$/, "");
  }

  return (
    <details
      ref={menu}
      className={mobile ? styles.mobile : styles.desktop}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !event.currentTarget.open) return;
        event.preventDefault();
        closeMenu();
        summary.current?.focus();
      }}
    >
      <summary ref={summary} className={[styles.trigger, summaryClassName].filter(Boolean).join(" ")}>
        {children ?? "Serviços"}
        {!mobile && <span className={styles.chevron} aria-hidden="true" />}
      </summary>
      <ul className={styles.panel} aria-label="Serviços da Integrar">
        {items.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} prefetch={false} aria-current={isCurrent(href) ? "page" : undefined} onNavigate={closeMenu}>
              {label}
            </Link>
          </li>
        ))}
        <li className={styles.all}>
          <Link href="/servicos/" aria-current={isCurrent("/servicos/") ? "page" : undefined} onNavigate={closeMenu}>
            Todos os serviços
          </Link>
        </li>
      </ul>
    </details>
  );
}
