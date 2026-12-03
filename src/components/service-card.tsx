import Image from "next/image";
import Link from "next/link";
import { SERVICE_MEDIA } from "@/content/media";
import type { Service } from "@/content/services";
import styles from "./editorial.module.css";

export function ServiceCard({ service }: { service: Service }) {
  const media = SERVICE_MEDIA[service.slug as keyof typeof SERVICE_MEDIA];

  return (
    <article className={styles.card} data-reveal="card">
      <Link href={`/servicos/${service.slug}/`} className={styles.cardLink}>
        {media && (
          <div className={styles.cardMedia}>
            <Image src={media.src} alt={media.alt} fill sizes="(max-width: 37rem) 92vw, (max-width: 61rem) 46vw, 24rem" />
          </div>
        )}
        <div className={styles.cardBody}>
          <h3>{service.title}</h3>
          <p>{service.summary}</p>
          <span className={styles.cardAction}>Ver detalhes <span aria-hidden="true">↗</span></span>
        </div>
      </Link>
    </article>
  );
}
