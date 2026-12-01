"use client";

import Link from "next/link";
import { useRef } from "react";
import styles from "./shell.module.css";

export function MobileNav({ items }: { items: readonly { label: string; href: string }[] }) {
  const menu = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details ref={menu} className={styles.mobileMenu} onKeyDown={(event) => {
      if (event.key !== "Escape" || !menu.current?.open) return;
      closeMenu();
      menu.current?.querySelector("summary")?.focus();
    }}>
      <summary>Menu</summary>
      <nav aria-label="Navegação móvel">
        {items.map(({ href, label }) => <Link key={href} href={href} onClick={closeMenu}>{label}</Link>)}
      </nav>
    </details>
  );
}
