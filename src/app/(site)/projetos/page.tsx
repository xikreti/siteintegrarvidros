import Image from "next/image";
import { notFound } from "next/navigation";
import { QuoteBand } from "@/components/quote-band";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/page.module.css";

export const metadata = pageMetadata("Projetos", "Conheça obras realizadas pela Integrar Vidros e Esquadrias.", "/projetos/", {
  hidden: !projects.length,
});

export default function Projects() {
  if (!projects.length) notFound();

  return (
    <>
      <section className={styles.pageHero}>
        <div className="container" data-page-enter>
          <p className="eyebrow">Portfólio</p>
          <h1>Obras <em>realizadas</em></h1>
        </div>
      </section>
      <section aria-label="Galeria de projetos" className={`container ${styles.contentSection} ${styles.detailGrid}`}>
        {projects.map((project) => (
          <article key={project.slug} className={styles.project} data-reveal>
            <Image src={project.image} alt={project.alt} width={project.width} height={project.height} />
            <h2>{project.name}</h2>
            <p>{project.city} · {project.category}</p>
            <p>{project.description}</p>
          </article>
        ))}
      </section>
      <QuoteBand source="projects_page" />
    </>
  );
}
