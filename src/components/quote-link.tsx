"use client";

import Link from "next/link";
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
  const href = whatsappLink(company.whatsapp, message);
  const className = `button button--${variant}`;

  if (!href) {
    return (
      <Link href="/contato/" className={className}>
        <Icon name="chat" size={19} />
        {label}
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
      <Icon name="chat" size={19} />
      {label}
    </a>
  );
}
