"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./mobile-tab-bar.module.css";
import { ServicesMenu, type ServiceMenuItem } from "./services-menu";

interface TabItem {
  id: "home" | "services" | "about" | "faq" | "contact";
  label: string;
  ariaLabel: string;
  href: string;
  match: (pathname: string) => boolean;
}

const TABS: readonly TabItem[] = [
  {
    id: "home",
    label: "Home",
    ariaLabel: "Home — Página inicial Integrar Vidros",
    href: "/",
    match: (p) => p === "/" || p === "",
  },
  {
    id: "services",
    label: "Serviços",
    ariaLabel: "Serviços — Esquadrias de alumínio e vidros",
    href: "/servicos/",
    match: (p) => p.startsWith("/servicos"),
  },
  {
    id: "about",
    label: "Sobre",
    ariaLabel: "Sobre a Integrar Vidros e Esquadrias",
    href: "/sobre/",
    match: (p) => p.startsWith("/sobre"),
  },
  {
    id: "faq",
    label: "FAQ",
    ariaLabel: "Perguntas Frequentes (FAQ)",
    href: "/perguntas-frequentes/",
    match: (p) => p.startsWith("/perguntas-frequentes"),
  },
  {
    id: "contact",
    label: "Contato",
    ariaLabel: "Contato e orçamento Integrar Vidros",
    href: "/contato/",
    match: (p) => p.startsWith("/contato"),
  },
];

function TabIcon({ id, active }: { id: TabItem["id"]; active: boolean }) {
  const strokeWidth = active ? 2 : 1.7;
  const props = {
    width: 21,
    height: 21,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (id) {
    case "home":
      return (
        <svg {...props}>
          <path d="M3.5 10.5L12 3.5L20.5 10.5V19.2C20.5 19.9 19.9 20.5 19.2 20.5H15V14.5H9V20.5H4.8C4.1 20.5 3.5 19.9 3.5 19.2V10.5Z" />
        </svg>
      );
    case "services":
      // Ícone arquitetônico de esquadria/janela envidraçada de alumínio
      return (
        <svg {...props}>
          <rect x="3.5" y="4" width="17" height="16" rx="2.2" />
          <path d="M12 4V20" />
          <path d="M3.5 12H20.5" />
          <path d="M6.8 8.5L8.8 6.5" />
          <path d="M15.2 17.5L17.2 15.5" />
        </svg>
      );
    case "about":
      // Ícone arquitetônico institucional (indústria / prédio envidraçado)
      return (
        <svg {...props}>
          <path d="M4.5 20.5H19.5" />
          <path d="M6 20.5V6.2C6 5.3 6.7 4.5 7.6 4.5H16.4C17.3 4.5 18 5.3 18 6.2V20.5" />
          <path d="M9.5 8.5H10.5M13.5 8.5H14.5M9.5 12.2H10.5M13.5 12.2H14.5" />
          <path d="M10.2 20.5V16.2H13.8V20.5" />
        </svg>
      );
    case "faq":
      return (
        <svg {...props}>
          <path d="M4.5 12C4.5 7.86 7.86 4.5 12 4.5C16.14 4.5 19.5 7.86 19.5 12C19.5 16.14 16.14 19.5 12 19.5H5.5L4.5 19.5V12Z" />
          <path d="M9.8 9.9C10.1 8.8 11 8.2 12.1 8.2C13.3 8.2 14.2 8.9 14.2 9.9C14.2 10.8 13.6 11.3 12.7 11.8C12.2 12.1 12 12.4 12 13" />
          <circle cx="12" cy="15.6" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "contact":
      return (
        <svg {...props}>
          <path d="M5.5 4.5H9L10.8 9L8.6 10.6C9.7 12.8 11.2 14.3 13.4 15.4L15 13.2L19.5 15V18.5C19.5 19.3 18.8 20 18 20C10.5 19.6 4.4 13.5 4 6C4 5.2 4.7 4.5 5.5 4.5Z" />
        </svg>
      );
  }
}

export function MobileTabBar({ hidden = false, serviceLinks }: { hidden?: boolean; serviceLinks: readonly ServiceMenuItem[] }) {
  const pathname = usePathname() || "/";

  return (
    <div className={`${styles.wrapper} ${hidden ? styles.hidden : ""}`}>
      <nav className={styles.dock} aria-label="Navegação inferior do aplicativo">
        {TABS.map((tab) => {
          const active = tab.match(pathname);
          const className = `${styles.tab} ${active ? styles.active : ""}`;
          const content = (
            <>
              <span className={styles.icon}>
                <TabIcon id={tab.id} active={active} />
              </span>
              <span className={styles.label}>{tab.label}</span>
            </>
          );

          if (tab.id === "services") {
            return (
              <ServicesMenu key={tab.id} items={serviceLinks} summaryClassName={className} mobile>
                {content}
              </ServicesMenu>
            );
          }

          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-label={tab.ariaLabel}
              aria-current={active ? "page" : undefined}
              className={className}
            >
              {content}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
