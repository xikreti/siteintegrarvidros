import Link from "next/link";
import { company, whatsappLink } from "@/content/company";
import { Icon } from "./icons";

export function QuoteLink({ variant = "primary" }: { variant?: "primary" | "light" }) {
  const href = whatsappLink(company.whatsapp);
  const className = `button button--${variant}`;

  if (!href) return <Link href="/contato/" className={className}><Icon name="chat" size={19} />Solicitar orçamento</Link>;

  return <a href={href} className={className}><Icon name="chat" size={19} />Solicitar orçamento</a>;
}
