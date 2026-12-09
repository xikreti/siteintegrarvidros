import Image from "next/image";
import Link from "next/link";
import { BRAND_MEDIA } from "@/content/media";
import { QuoteAction } from "./quote-link";
import styles from "./mobile-top-bar.module.css";

export function MobileTopBar({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className={`${styles.wrapper} ${hidden ? styles.hidden : ""}`}>
      <header className={styles.bar} aria-label="Barra superior do aplicativo">
        <Link href="/" className={styles.brand} aria-label="Integrar Vidros e Esquadrias — início">
          <Image src={BRAND_MEDIA.logo.src} width={38} height={27} alt="" priority />
          <span className={styles.wordmark} aria-hidden="true">
            <strong>Integrar</strong>
            <small>Vidros e Esquadrias</small>
          </span>
        </Link>

        <QuoteAction source="mobile_header" className={styles.cta}>
          <span className={styles.ctaLong}>Solicitar orçamento</span>
          <span className={styles.ctaShort}>Orçamento</span>
          <svg
            width={15}
            height={15}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17L17 7M17 7H9M17 7V15" />
          </svg>
        </QuoteAction>
      </header>
    </div>
  );
}
