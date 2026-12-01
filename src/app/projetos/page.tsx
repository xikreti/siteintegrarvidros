import Image from "next/image";
import { notFound } from "next/navigation";
import { QuoteBand } from "@/components/quote-band";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/page.module.css";

export const metadata = pageMetadata("Projetos", "Conheça projetos da Integrar Vidros e Esquadrias.", "/projetos/", !projects.length);

export default function Projects() {
  if (!projects.length) notFound();

  return <>
    <section className={styles.pageHero}><div className="container"><h1>Projetos</h1></div></section>
    <section aria-label="Galeria de projetos" className={`container ${styles.contentSection} ${styles.detailGrid}`}>
      {projects.map((project) => <article key={project.image} className={styles.project}>
        <Image src={project.image} alt={project.alt} width={project.width} height={project.height} />
        <h2>{project.name}</h2>
        <p>{project.description}</p>
      </article>)}
    </section>
    <QuoteBand />
  </>;
}
