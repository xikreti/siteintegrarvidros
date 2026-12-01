import Link from "next/link";
import { company } from "@/content/company";
import { navigation } from "@/lib/site";
import { Brand } from "./brand";
import { MobileNav } from "./mobile-nav";
import { QuoteLink } from "./quote-link";
import styles from "./shell.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerInner}`}>
        <Brand />
        <nav aria-label="Navegação principal" className={styles.desktopNav}>
          {navigation.map(({ label, href }) => <Link href={href} key={href}>{label}</Link>)}
        </nav>
        <div className={styles.headerQuote}><QuoteLink /></div>
        <MobileNav items={navigation} />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        <Brand />
        <nav aria-label="Navegação no rodapé">
          {navigation.map(({ label, href }) => <Link href={href} key={href}>{label}</Link>)}
        </nav>
        <p>© {new Date().getFullYear()} {company.name}</p>
      </div>
    </footer>
  );
}
