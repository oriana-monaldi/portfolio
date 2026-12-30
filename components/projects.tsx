"use client";
import { SectionBackgroundText } from "./section-background-text";

import { useLayoutEffect, useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import styles from "./projects.module.css";

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  demo?: string;
}

const projects: Project[] = [
  {
    title: "Taller Altagama",
    description:
      "Sitio del taller mecánico con información sobre sus servicios, horarios de atención y ubicación, además de los datos de contacto para consultas.",
    image: "/desktop.png",
    tags: ["React", "Tailwind CSS"],
    github: "https://github.com/oriana-monaldi/Altagama",
    demo: "https://talleraltagama.com/",
  },
  {
    title: "Claudia Echavarry Estilista",
    description:
      "Agenda digital para que la estilista organice los turnos del día, atienda consultas y administre los datos de sus clientes desde el celular.",
    image: "/claudiaOrgizer.jpeg",
    tags: ["React", "Next.js", "Firebase", "Tailwind CSS"],
    github: "https://github.com/oriana-monaldi/Claudia-Estilista",
  },

  {
    title: "ARQAP - Archivo de Registro y Catalogación Arqueológica Platense",
    description:
      "Catálogo digital del Museo de Ciencias Naturales de La Plata para registrar y clasificar piezas arqueológicas y ubicarlas en un mapa interactivo.",
    image: "/ARQAP.jpeg",
    tags: ["React Native", "Expo", "TypeScript", "Golang", "Docker", "Figma"],
    github: "https://github.com/ARQAP",
    demo: "",
  },

  {
    title: "Altagama Organizer",
    description:
      "Sistema de gestión para el taller mecánico que registra vehículos y muestra los trabajos asignados según el perfil de cada integrante del equipo.",
    image: "/altagamaOrganizer.jpeg",
    tags: ["React", "Next.js", "Firebase", "Tailwind CSS"],
    github: "https://github.com/oriana-monaldi/Claudia-Estilista",
  },
  {
    title: "AmbulanciaYa",
    description:
      "Plataforma web de emergencias para solicitar asistencia médica y coordinar la atención de pacientes con paramédicos, choferes y ambulancias.",
    image: "/ambulanciaYa.png",
    tags: ["React", "Tailwind CSS", "Golang", "PostgreSQL"],
    github: "https://github.com/oriana-monaldi/AmbulanciaYa",
    demo: "https://ambulancia-ya.vercel.app/",
  },
  {
    title: "LINSI-Track",
    description:
      "Los docentes crean trabajos y evaluaciones. Los estudiantes entregan sus tareas, consultan las notas y siguen su promedio, calculado automáticamente.",
    image: "/Linsi.jpeg",
    tags: ["Golang", "Gin", "GORM", "PostgreSQL", "Docker", "Node.js"],
    github: "https://github.com/oriana-monaldi/LINSI",
  },
  {
    title: "Estelar",
    description:
      "Portal educativo sobre el sistema solar que combina información de los planetas con una galería interactiva y un juego de temática espacial.",
    image: "/estelar.jpeg",
    tags: ["React", "CSS", "JavaScript", "DOM Manipulation"],
    github: "#",
    demo: "https://estellar.vercel.app/",
  },
  {
    title: "Hamster Habbits",
    description:
      "Aplicación para iOS y Android que organiza hábitos diarios. Cada usuario puede crear, editar o eliminar actividades de su rutina desde su cuenta.",
    image: "/hamster.jpeg",
    tags: ["React Native", "TypeScript", "Firebase", "Expo"],
    github: "https://github.com/oriana-monaldi/Hamster-habits",
  },
  {
    title: "Heladera Interactiva Manos Libres",
    description:
      "Heladera inteligente que detecta alimentos y responde a consultas por voz sobre ingredientes, recetas personalizadas e información nutricional.",
    image: "/asistente.jpeg",
    tags: [
      "IoT",
      "JavaScript",
      "Asistentes de Voz",
      "React",
      "Reconocimiento por Sensores",
    ],
    github: "https://github.com/oriana-monaldi/Asistente_de_cocina",
  },
  {
    title: "Urufarr Fences",
    description:
      "Sitio en español e inglés para una empresa de cercados de Indiana. Incluye un catálogo de servicios, una galería de trabajos y datos de contacto.",
    image: "/urufarr.png",
    tags: [
      "React",
      "TypeScript",
      "Responsive Design",
      "SEO",
      "UI/UX",
      "Tailwind CSS",
    ],
    github: "https://urufarr-fences.com/about",
    demo: "https://urufarr-fences.com/",
  },
  {
    title: "App TV",
    description:
      "Panel de gestión de televisores para administrar clientes y planes de pago, controlar cuotas y consultar el estado de cada equipo desde el celular.",
    image: "/appTv.png",
    tags: [
      "React",
      "TypeScript",
      "Firebase Authentication",
      "Tailwind CSS",
      "Mobile First",
    ],
    github: "https://urufarr-fences.com/",
  },
  {
    title: "Cortada Roo",
    description:
      "Portal de reservas de departamentos con un panel privado para gestionar huéspedes, consultar el calendario de ocupación y registrar estadías.",
    image: "/cotadaRoo.png",
    tags: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Responsive Design",
      "Resend",
    ],
    demo: "https://www.temporarioscortadaro.com/",
    github: "https://github.com/oriana-monaldi/CortadaRoo",
  },
  {
    title: "Iron Round",
    description:
      "Sitio de un club de boxeo que presenta las disciplinas, las modalidades de entrenamiento y las membresías, con un formulario de consulta sobre clases.",
    image: "/iron.png",
    tags: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Responsive Design",
      "Resend",
    ],
    demo: "https://ironround.vercel.app/",
    github: "https://github.com/oriana-monaldi/Iron-Round",
  },
  {
    title: "Poppi",
    description:
      "Página conceptual de una marca de bebidas que presenta sus productos con animaciones, tipografía dinámica y efectos de profundidad al desplazarse.",
    image: "/poppi.png",
    tags: [
      "React",
      "Vite",
      "UI/UX Design",
      "Web Animations",
      "Scroll Animations",
      "Responsive Design",
    ],
    demo: "https://poppi-steel.vercel.app/",
    github: "https://github.com/oriana-monaldi/Poppi",
  },
  {
    title: "CreationWorks Studio LLC",
    description:
      "Sitio bilingüe de un estudio de tecnología que presenta sus servicios y proyectos con animaciones 3D y permite enviar consultas por WhatsApp.",
    image: "/creation.png",
    tags: [
      "UI/UX Design",
      "3D Animations",
      "Web Animations",
      "Responsive Design",
      "Internationalization",
      "WhatsApp Integration",
    ],
    demo: "https://creation-works-studio-llc.vercel.app/",
    github: "https://github.com/oriana-monaldi/Creation-Works-Studio-LLC",
  },
];

export function Projects() {
  const section = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = section.current!;
    const container = grid.current!;
    const cards = Array.from(container.querySelectorAll("article"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let distance = 0;
    let previous = -1;
    let origins: { x: number; y: number; angle: number; scale: number }[] = [];

    function render() {
      frame = 0;
      if (!distance) return;
      const progress = Math.min(
        1,
        Math.max(0, -root.getBoundingClientRect().top / distance),
      );
      if (progress === previous) return;
      previous = progress;

      cards.forEach((card, index) => {
        const { x, y, angle, scale } = origins[index];
        // The top of the stack opens first. Every pose depends only on scroll.
        const delay = (index % 3) * 0.035 + (index / cards.length) * 0.12;
        const t = Math.min(1, Math.max(0, (progress - delay) / (1 - delay)));
        const folded = 1 - t * t * (3 - 2 * t);
        const lift = Math.sin(t * Math.PI) * 36;
        const zoom = 1 - folded * (1 - scale);
        card.style.transform = folded
          ? `translate3d(${x * folded}px, ${y * folded - lift}px, 0)
             perspective(1100px) rotateX(${folded * 9}deg)
             rotate(${angle * folded}deg) scale(${zoom})`
          : "";
      });
    }

    function measure() {
      const stage = container.parentElement;
      if (!stage) return;
      distance = root.offsetHeight - stage.offsetHeight;
      previous = -1;
      if (reduced.matches || distance <= 0) {
        distance = 0;
        container.style.removeProperty("--backdrop-center");
        cards.forEach((card) => card.style.removeProperty("transform"));
        return;
      }
      const centerX = container.clientWidth / 2;
      const centerY = Math.max(
        120,
        (window.innerHeight - container.offsetTop) / 2,
      );
      container.style.setProperty("--backdrop-center", centerY + "px");
      const stackHeight = Math.min(
        cards[0].offsetHeight * 0.78,
        Math.max(320, centerY * 1.75),
      );
      origins = cards.map((card, i) => ({
        x: centerX - card.offsetLeft - card.offsetWidth / 2,
        y: centerY - card.offsetTop - card.offsetHeight / 2 + i * 2,
        scale: Math.min(0.78, stackHeight / card.offsetHeight) - i * 0.005,
        angle: i === 0 ? -2 : ((i * 7) % 17) - 8,
      }));
      render();
    }

    function schedule() {
      if (!frame && distance) frame = requestAnimationFrame(render);
    }

    function reveal(event: FocusEvent) {
      if (!distance || previous === 1 || !(event.target instanceof HTMLElement))
        return;
      if (!event.target.matches(":focus-visible")) return;
      const card = event.target.closest("article");
      if (!card) return;
      window.scrollBy({
        top: root.getBoundingClientRect().top + distance,
        behavior: "instant",
      });
      render();
      card.scrollIntoView({ block: "center", behavior: "instant" });
    }

    const observer = new ResizeObserver(measure);
    observer.observe(root);
    observer.observe(container);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    reduced.addEventListener("change", measure);
    container.addEventListener("focusin", reveal);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      reduced.removeEventListener("change", measure);
      container.removeEventListener("focusin", reveal);
    };
  }, []);

  return (
    <section
      ref={section}
      id="projects"
      aria-labelledby="projects-title"
      className={`${styles.projects} bg-secondary/30`}
    >
      <div className={styles.stage}>
        <h2
          id="projects-title"
          className="text-4xl md:text-5xl font-bold mb-4 text-balance"
        >
          Proyectos Destacados
        </h2>
        <p className="text-muted-foreground mb-10 text-lg">
          Una selección de mis trabajos más recientes
        </p>
        <div
          ref={grid}
          className="relative isolate grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          <SectionBackgroundText text="PROYECTOS" />
          {projects.map((project, index) => (
            <article
              key={project.title}
              style={{ zIndex: projects.length - index }}
              className="relative flex flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm"
            >
              <img
                src={project.image}
                alt={project.title}
                decoding="async"
                className="aspect-video w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-semibold mb-2 text-balance">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 empty:hidden mt-auto">
                  {project.demo && (
                    <Button size="sm" asChild>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink /> Ver sitio
                      </a>
                    </Button>
                  )}
                  {project.github.startsWith("https://github.com/") && (
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github /> GitHub
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
