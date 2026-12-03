import Link from "next/link";
import { company, formattedAddress } from "@/content/company";
import { serviceNavigation } from "@/content/services";
import { footerNavigation, navigation } from "@/lib/site";
import { Brand } from "./brand";
import { QuoteLink } from "./quote-link";
import { ServicesMenu } from "./services-menu";
import styles from "./shell.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerInner}`}>
        <Brand />
        <nav aria-label="Navegação principal" className={styles.desktopNav}>
          {navigation.map(({ label, href }) => href === "/servicos/" ? (
            <ServicesMenu key={href} items={serviceNavigation} summaryClassName={styles.desktopLink} />
          ) : (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className={styles.headerQuote}>
          <QuoteLink source="header" />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <Brand />
          <p className={styles.footerTagline}>
            {company.positioning}. Atuando desde {company.foundingYear} em {company.primaryCity} e região.
          </p>
        </div>

        <div className={styles.footerNap}>
          <p className={styles.footerHeading}>Atendimento e endereço</p>
          <address>
            <p>{formattedAddress()}</p>
            <p>
              Telefone comercial:{" "}
              <a href={company.phoneHref}>{company.phoneDisplay}</a>
            </p>
            <p>
              <a href={company.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                Ver localização e rotas no Google Maps
              </a>
            </p>
          </address>
        </div>

        <nav aria-label="Navegação no rodapé" className={styles.footerNav}>
          <p className={styles.footerHeading}>Navegação</p>
          <div className={styles.footerLinks}>
            {footerNavigation.map(({ label, href }) => (
              <Link href={href} key={href}>
                {label}
              </Link>
            ))}
          </div>
        </nav>
      </div>

      <div className={`container ${styles.footerLegal}`}>
        <p>
          © {new Date().getFullYear()} {company.legalName} · CNPJ {company.cnpj}
        </p>
      </div>
    </footer>
  );
}
