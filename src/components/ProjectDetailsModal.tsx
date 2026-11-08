import { Modal, Chip, useOverlayState } from "@heroui/react";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import type { Project } from "@/data/projects";
import LinkButton from "./LinkButton";

export default function ProjectDetailsModal({
  project,
  state,
}: {
  project: Project | null;
  state: ReturnType<typeof useOverlayState>;
}) {
  return (
    <Modal.Root state={state}>
      <Modal.Backdrop>
        <Modal.Container placement="center" size="lg" scroll="inside">
          <Modal.Dialog aria-label={project ? `${project.title} details` : "Project details"}>
            {project && (
              <>
                <Modal.Header className="items-start justify-between gap-4 pb-4">
                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <Chip.Root color="accent" variant="soft" size="sm">
                        <Chip.Label>{project.status}</Chip.Label>
                      </Chip.Root>
                      <span className="text-sm text-foreground/70">{project.year}</span>
                    </div>
                    <Modal.Heading className="font-display text-2xl font-semibold text-foreground">
                      {project.title}
                    </Modal.Heading>
                    <p className="mt-1 text-sm text-foreground/55">{project.category}</p>
                  </div>
                  <Modal.CloseTrigger />
                </Modal.Header>

                <Modal.Body className="space-y-8 py-6">
                  <div
                    className="flex aspect-video items-center justify-center "
                    style={{ background: `${project.accent}26` }}
                  >
                    <span className="font-display text-3xl font-semibold" style={{ color: project.accent }}>
                      {project.title}
                    </span>
                  </div>

                  <Section title="Overview" text={project.overview} />
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Section title="Problem" text={project.problem} />
                    <Section title="Solution" text={project.solution} />
                  </div>

                  <div>
                    <h4 className="mb-3 text-sm font-semibold text-foreground/70">
                      Features
                    </h4>
                    <ul className="space-y-2">
                      {project.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/70">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-3 text-sm font-semibold text-foreground/70">
                      Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((t) => (
                        <Chip.Root key={t} variant="soft" size="sm">
                          <Chip.Label>{t}</Chip.Label>
                        </Chip.Root>
                      ))}
                    </div>
                  </div>

                  <Section title="Challenges" text={project.challenges} />
                  <Section title="Results" text={project.results} />
                </Modal.Body>

                <Modal.Footer className="gap-3 pt-4">
                  {project.githubUrl && (
                    <LinkButton href={project.githubUrl} variant="outline" size="sm" target="_blank" rel="noreferrer">
                      <FiGithub className="mr-1.5 size-4" aria-hidden />
                      Code
                    </LinkButton>
                  )}
                  {project.demoUrl && (
                    <LinkButton href={project.demoUrl} variant="primary" size="sm" target="_blank" rel="noreferrer">
                      <FiExternalLink className="mr-1.5 size-4" aria-hidden />
                      Live demo
                    </LinkButton>
                  )}
                </Modal.Footer>
              </>
            )}
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal.Root>
  );
}

function Section({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h4 className="mb-2 text-sm font-semibold text-foreground/70">{title}</h4>
      <p className="text-sm leading-relaxed text-foreground/70">{text}</p>
    </div>
  );
}
