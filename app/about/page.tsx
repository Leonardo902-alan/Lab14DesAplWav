import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Conoce más sobre mi trayectoria, habilidades técnicas y pasión por el desarrollo de software.",
  path: "/about",
  keywords: ["sobre mí", "experiencia", "habilidades", "desarrollador"],
});

const skills = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Git",
  "SEO",
];

export default function AboutPage() {
  return (
    <section className="container-page py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="section-title">About</h1>
        <p className="mt-6 text-lg leading-8 text-slate-600">
          Soy {siteConfig.author.name}, desarrollador web apasionado por crear
          soluciones digitales que combinan rendimiento, diseño y buenas
          prácticas de SEO.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Me enfoco en construir aplicaciones escalables con tecnologías
          modernas, priorizando la experiencia del usuario y la calidad del
          código.
        </p>

        <h2 className="mt-12 text-2xl font-bold text-slate-900">
          Habilidades
        </h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
