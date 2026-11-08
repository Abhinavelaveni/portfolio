import { useState } from "react";
import { useOverlayState } from "@heroui/react";
import { projects, type Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import ProjectDetailsModal from "./ProjectDetailsModal";
import Reveal from "./Reveal";

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const modal = useOverlayState({
    onOpenChange: (open) => {
      if (!open) setActive(null);
    },
  });

  const open = (p: Project) => {
    setActive(p);
    modal.open();
  };

  return (
    <section id="projects" className="frame section-gap">
      <Reveal>
        <h2 className="t-head max-w-[16ch]">A closer look at what I&apos;ve shipped.</h2>
      </Reveal>

      <div className="mt-[clamp(48px,7vw,96px)]">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 80}>
            <ProjectCard project={project} onOpenDetails={() => open(project)} />
          </Reveal>
        ))}
      </div>

      <ProjectDetailsModal project={active} state={modal} />
    </section>
  );
}
