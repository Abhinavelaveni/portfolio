import type { Project } from "@/data/projects";

/** Hide link buttons until a real URL replaces the "#" placeholder in data/projects.ts. */
const hasLink = (url?: string) => !!url && url !== "#";

/** One project as a typographic row: the title is the picture. */
export default function ProjectCard({ project, onOpenDetails }: { project: Project; onOpenDetails: () => void }) {
  return (
    <article className="group py-10 sm:py-14">
      <div className="split">
        <p className="t-small order-2 text-soft lg:order-1">
          {project.year} · {project.status} · {project.category}
        </p>
        <div className="order-1 lg:order-2">
          <h3>
            <button
              type="button"
              onClick={onOpenDetails}
              className="t-head text-left max-w-full break-words text-foreground transition-transform duration-300 ease-out group-hover:translate-x-2"
              aria-label={`View details for ${project.title}`}
            >
              {project.title}
            </button>
          </h3>
          <p className="mt-5 max-w-[52ch]">{project.summary}</p>
          <p className="t-small mt-4 max-w-[52ch] text-soft">{project.stack.join(", ")}</p>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-semibold">
            <button type="button" onClick={onOpenDetails} className="link-ink">
              View details
            </button>
            {hasLink(project.githubUrl) && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="link-ink">
                Code
              </a>
            )}
            {hasLink(project.demoUrl) && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="link-ink">
                Live demo
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
