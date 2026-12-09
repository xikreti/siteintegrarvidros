"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { company, whatsappLink } from "@/content/company";
import { trackEvent } from "@/lib/analytics";
import { Icon } from "./icons";

export function QuoteLink({
  variant = "primary",
  label = "Solicitar orçamento",
  message,
  source = "site",
}: {
  variant?: "primary" | "light" | "outline";
  label?: string;
  message?: string;
  source?: string;
}) {
  return (
    <QuoteAction className={`button button--${variant}`} message={message} source={source}>
      <Icon name="chat" size={19} />
      {label}
    </QuoteAction>
  );
}

export function QuoteAction({ children, className, message, source }: {
  children: ReactNode;
  className: string;
  message?: string;
  source: string;
}) {
  const href = whatsappLink(company.whatsapp, message);
  if (!href) {
    return (
      <Link href="/contato/" className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => trackEvent("whatsapp_click", { source })}
    >
      {children}
    </a>
  );
}
