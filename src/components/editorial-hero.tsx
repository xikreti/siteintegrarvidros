import Image from "next/image";
import type { ReactNode } from "react";
import type { MediaAsset } from "@/content/media";
import type { BreadcrumbItem } from "@/lib/schema";
import { Breadcrumbs } from "./breadcrumbs";
import styles from "./editorial.module.css";

export function EditorialHero({
  items,
  label,
  title,
  description,
  media,
  children,
}: {
  items: readonly BreadcrumbItem[];
  label: string;
  title: ReactNode;
  description: ReactNode;
  media: MediaAsset;
  children?: ReactNode;
}) {
  return (
    <section className={styles.hero} data-editorial-hero aria-labelledby="titulo-pagina">
      <div className={styles.heroMedia}>
        <Image src={media.src} alt={media.alt} fill sizes="100vw" fetchPriority="high" />
      </div>
      <div className={`container ${styles.heroInner}`}>
        <Breadcrumbs items={items} />
        <div className={styles.heroCopy} data-page-enter>
          <p className={styles.heroLabel}>{label}</p>
          <h1 id="titulo-pagina">{title}</h1>
          <p className={styles.heroDescription}>{description}</p>
          {children && <div className={styles.heroActions}>{children}</div>}
        </div>
      </div>
    </section>
  );
}
