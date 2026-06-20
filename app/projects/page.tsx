import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import { projects } from "@/lib/projects";

export const metadata = createPageMetadata({
  title: "Proyectos",
  description:
    "Explora mi portafolio de proyectos web: aplicaciones full stack, dashboards y soluciones con Next.js.",
  path: "/projects",
  keywords: ["proyectos", "portafolio", "aplicaciones web"],
});

export default function ProjectsPage() {
  return (
    <section className="container-page py-16">
      <h1 className="section-title">Proyectos</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-600">
        Una selección de proyectos que demuestran mis habilidades en desarrollo
        web moderno.
      </p>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-primary-200 hover:shadow-md"
          >
            <h2 className="text-xl font-bold text-slate-900 group-hover:text-primary-600">
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </h2>
            <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
            <Link
              href={`/projects/${project.slug}`}
              className="mt-4 text-sm font-semibold text-primary-600 hover:text-primary-700"
            >
              Ver detalle →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
