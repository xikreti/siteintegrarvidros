import styles from "./page.module.css";

export function ArchitecturePhoto() {
  return (
    <figure className={styles.photo}>
      <picture>
        <source media="(max-width: 740px)" srcSet="/imagens/arquitetura-720.webp" />
        {/* A local picture supplies separate, pre-optimized assets for the static export. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/imagens/arquitetura-1440.webp" alt="Casa contemporânea com grandes painéis de vidro e esquadrias escuras voltadas para o jardim." width="1440" height="960" fetchPriority="high" />
      </picture>
      <figcaption>Imagem ilustrativa</figcaption>
    </figure>
  );
}
