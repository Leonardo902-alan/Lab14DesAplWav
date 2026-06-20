export const siteConfig = {
  name: "Portfolio Dev",
  description:
    "Portafolio profesional de desarrollo web con Next.js, TypeScript y Tailwind CSS.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lab14web.vercel.app",
  author: {
    name: "Tu Nombre",
    email: "tu.email@ejemplo.com",
    linkedin: "https://linkedin.com/in/tu-perfil",
    github: "https://github.com/tu-usuario",
  },
  keywords: [
    "portafolio",
    "desarrollador web",
    "Next.js",
    "TypeScript",
    "React",
    "Tailwind CSS",
  ],
};

export function absoluteUrl(path: string = "/"): string {
  const base = siteConfig.url.replace(/\/$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalizedPath === "/" ? "" : normalizedPath}`;
}
