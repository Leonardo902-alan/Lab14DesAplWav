export interface Project {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  content: string;
  updatedAt: string;
}

export const projects: Project[] = [
  {
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    description:
      "Plataforma de comercio electrónico con carrito, pagos y panel administrativo.",
    technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    content:
      "Desarrollo de una plataforma e-commerce completa con autenticación, gestión de inventario y checkout seguro.",
    updatedAt: "2026-03-15",
  },
  {
    slug: "task-manager",
    title: "Task Manager App",
    description:
      "Aplicación de gestión de tareas con tableros Kanban y colaboración en tiempo real.",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
    content:
      "App colaborativa para equipos con drag-and-drop, notificaciones y sincronización en tiempo real.",
    updatedAt: "2026-02-20",
  },
  {
    slug: "weather-dashboard",
    title: "Weather Dashboard",
    description:
      "Dashboard meteorológico con pronósticos, mapas interactivos y alertas personalizadas.",
    technologies: ["Next.js", "Tailwind CSS", "OpenWeather API"],
    content:
      "Visualización de datos climáticos con gráficos interactivos y geolocalización automática.",
    updatedAt: "2026-01-10",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}
