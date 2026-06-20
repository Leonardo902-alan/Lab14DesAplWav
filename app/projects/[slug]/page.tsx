import Link from "next/link";
import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/metadata";
import {
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/lib/projects";

type ProjectDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Proyecto no encontrado" };
  }

  return createPageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
    keywords: project.technologies,
    ogType: "article",
  });
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <section className="container-page py-16">
      <Link
        href="/projects"
        className="text-sm font-medium text-primary-600 hover:text-primary-700"
      >
        ← Volver a proyectos
      </Link>

      <article className="mx-auto mt-8 max-w-3xl">
        <h1 className="section-title">{project.title}</h1>
        <p className="mt-4 text-lg text-slate-600">{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-primary-50 px-3 py-1 text-sm font-medium text-primary-700"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="prose prose-slate mt-10 max-w-none">
          <p className="text-base leading-7 text-slate-700">
            {project.content}
          </p>
        </div>
      </article>
    </section>
  );
}
