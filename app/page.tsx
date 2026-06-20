import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Inicio",
  description:
    "Bienvenido a mi portafolio profesional. Descubre mis proyectos, experiencia y habilidades en desarrollo web.",
  path: "/",
  keywords: ["inicio", "portafolio personal", "desarrollo web"],
});

export default function HomePage() {
  return (
    <section className="container-page py-16 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary-600">
          Desarrollador Web Full Stack
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
          Construyo experiencias web modernas y optimizadas
        </h1>
        <p className="mt-6 text-lg leading-8 text-slate-600">
          Especializado en Next.js, TypeScript y Tailwind CSS. Creo aplicaciones
          rápidas, accesibles y listas para producción.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/projects" className="btn-primary">
            Ver proyectos
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            Contactar
          </Link>
        </div>
      </div>
    </section>
  );
}
